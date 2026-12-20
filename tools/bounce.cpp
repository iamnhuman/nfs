// Offline diffuse transport for the elevated circuit. All lengths in metres.
// We store E/pi, in scene-linear RGB, split by solar and electric illumination.
// The sun's unoccluded direct term is evaluated by the WebGL BRDF, never baked
// into diffuse. The static sun visibility channel is used past the shadow camera.
#include <algorithm>
#include <array>
#include <atomic>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <functional>
#include <iostream>
#include <limits>
#include <thread>
#include <vector>
#include <chrono>
#include <stdexcept>
using namespace std;
constexpr float PI=3.14159265358979f, INF=1.e8f;
struct V{
    float x=0,y=0,z=0;
    float operator[](int i) const {return i==0?x:i==1?y:z;}
    V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
    V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
    V operator*(V b)const{return {x*b.x,y*b.y,z*b.z};}
    V operator*(float k)const{return {x*k,y*k,z*k};}
    V& operator+=(V b){return *this=*this+b;}
    float peak()const{return max(x,max(y,z));}
    float luma()const{return x*.2126f+y*.7152f+z*.0722f;}
};
V vmin(V a,V b){return {min(a.x,b.x),min(a.y,b.y),min(a.z,b.z)};}
V vmax(V a,V b){return {max(a.x,b.x),max(a.y,b.y),max(a.z,b.z)};}
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
V cross(V a,V b){return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
V unit(V a){return a*(1.f/sqrtf(max(dot(a,a),1.e-20f)));}
float sat(float x){return clamp(x,0.f,1.f);}
V capped(V a,float hi){return a*(hi/max(hi,a.peak()));}
struct Random {
    uint32_t s;
    explicit Random(uint32_t i):s(17439u^((i+7)*2986401989u)){next();next();}
    float next(){s^=s<<13;s^=s>>17;s^=s<<5;return float(s>>8)*(1.f/16777216.f);}
};
struct Tangent {
    V u,v,w;
    explicit Tangent(V n):w(n){
        u=unit(cross(fabsf(n.y)<.9f?V{0,1,0}:V{1,0,0},n));v=cross(n,u);
    }
    V cosine(float r2,float phi) const{
        return (u*cosf(phi)+v*sinf(phi))*sqrtf(r2)+w*sqrtf(max(0.f,1-r2));
    }
};
struct Ray {
    V o,d,inv;
    Ray(V p,V dir):o(p),d(dir){
        auto r=[](float x){return fabsf(x)<1.e-12f?1.e12f:1.f/x;};
        inv={r(d.x),r(d.y),r(d.z)};
    }
};
struct Box {
    V lo{INF,INF,INF},hi{-INF,-INF,-INF};
    void add(V p){lo=vmin(lo,p);hi=vmax(hi,p);}
    void add(const Box& b){lo=vmin(lo,b.lo);hi=vmax(hi,b.hi);}
    float area()const{
        V d=hi-lo;
        return d.x*d.y+d.y*d.z+d.z*d.x;
    }
    bool hit(const Ray& r,float t)const{
        V a=(lo-r.o)*r.inv,b=(hi-r.o)*r.inv;
        V near=vmin(a,b),far=vmax(a,b);
        return max(0.f,near.peak())<=min(t,min(far.x,min(far.y,far.z)));
    }
};
// The same texture cutouts must admit skylight, direct sun and secondary
// paths. Only leaf triangles have UVs, keeping opaque primitives at 64 bytes.
struct Foliage {
    struct Coords { float ax,ay,bx,by,cx,cy; };
    vector<Coords> coords;
    int width=0,height=0,threshold=0;
    vector<uint8_t> alpha;
    bool visible(int i,float u,float v)const{
        const auto& t=coords[i];
        const float a=1.f-u-v;
        const int x=int(width*sat(a*t.ax+u*t.bx+v*t.cx));
        const int y=int(height*sat(1.f-a*t.ay-u*t.by-v*t.cy));
        return alpha[min(y,height-1)*width+min(x,width-1)]>=threshold;
    }
};
struct Triangle {
    V a,b,c,albedo,emit;
    float mask;
    float hit(const Ray& r,const Foliage& leaves)const{
        const V p=cross(r.d,c);
        const float det=dot(b,p);
        if(fabsf(det)<1.e-9f)return INF;
        const V delta=r.o-a;
        const float inv=1.f/det,u=dot(delta,p)*inv;
        if(u<0||u>1)return INF;
        const V q=cross(delta,b);
        const float v=dot(r.d,q)*inv;
        if(v<0||u+v>1)return INF;
        const float t=dot(c,q)*inv;
        if(t<=.002f)return INF;
        return mask<0.f||leaves.visible(int(mask),u,v)?t:INF;
    }
};
struct Node {Box bounds;int first,count,left,right,axis;};
struct Lit {V p,rgb;float radius;V normal;};
struct Curve {float x,z,nx,nz;};
struct Chart {float row;V p,u,v,n;};
struct BVH {
    Foliage leaves;
    vector<Triangle> tris;
    vector<Node> nodes;
    struct Prim {Box box;V center;int index;};
    static constexpr int NS=12;
    int build(Prim* a,int count,int first){
        const int id=nodes.size();
        nodes.emplace_back();
        Node& n=nodes[id];n.first=first;n.count=count;
        Box centers;
        for(int i=0;i<count;i++){n.bounds.add(a[i].box);centers.add(a[i].center);}
        if(count<=5)return id;
        float best=n.bounds.area()*(count-.5f),split=0;
        int axis=-1;
        for(int k=0;k<3;k++){
            const float extent=centers.hi[k]-centers.lo[k],base=centers.lo[k];
            if(extent<1.e-4f)continue;
            const float scale=NS/extent;
            array<Box,NS> boxes{};
            int sizes[NS]={};
            for(int i=0;i<count;i++){
                const int j=min(NS-1,int((a[i].center[k]-base)*scale));
                boxes[j].add(a[i].box);sizes[j]++;
            }
            Box lo,hi;float cost[NS]={};
            int l=0,h=0;
            for(int j=0;j<NS-1;j++){
                if(sizes[j])lo.add(boxes[j]);
                l+=sizes[j];cost[j]+=l*lo.area();
                if(sizes[NS-j-1])hi.add(boxes[NS-j-1]);
                h+=sizes[NS-j-1];cost[NS-2-j]+=h*hi.area();
            }
            for(int j=0;j<NS-1;j++)if(cost[j]<best){
                axis=k;split=base+(j+1)/scale;best=cost[j];
            }
        }
        if(axis<0)return id;
        const int mid=partition(a,a+count,[&](const Prim& t){return t.center[axis]<split;})-a;
        if(mid==0||mid==count)return id;
        n.axis=axis;n.count=0;
        n.left=build(a,mid,first);
        n.right=build(a+mid,count-mid,first+mid);
        return id;
    }
    void init(){
        vector<Prim> prims;
        for(int i=0;i<int(tris.size());i++){
            auto& t=tris[i];
            Prim p{};p.box.add(t.a);p.box.add(t.b);p.box.add(t.c);
            p.center=(t.a+t.b+t.c)*(1.f/3);
            p.index=i;t.b=t.b-t.a;t.c=t.c-t.a;
            if(dot(cross(t.b,t.c),cross(t.b,t.c))>1.e-12f)prims.push_back(p);
        }
        nodes.reserve(2*prims.size());build(prims.data(),prims.size(),0);
        vector<Triangle> sorted;sorted.reserve(prims.size());
        for(auto& p:prims)sorted.push_back(tris[p.index]);
        swap(sorted,tris);
    }
    template<bool any=false>
    const Triangle* intersect(const Ray& r,float& t)const{
        const Triangle* result=nullptr;
        int stack[96];int size=1;
        stack[0]=0;
        while(size){
            const Node& n=nodes[stack[--size]];
            if(!n.bounds.hit(r,t))continue;
            if(n.count){
                for(int i=n.first;i<n.first+n.count;i++){
                    const auto& tr=tris[i];
                    const float d=tr.hit(r,leaves);
                    if(d<t){
                        if(any)return &tr;
                        t=d;result=&tr;
                    }
                }
            }else{
                const bool pos=r.d[n.axis]>0;
                stack[size++]=pos?n.right:n.left;
                stack[size++]=pos?n.left:n.right;
            }
        }
        return result;
    }
    bool clear(V o,V d,float t=180.f)const{return !intersect<true>({o,d},t);}
};

struct Pair {
    V day,electric;
    Pair& operator+=(Pair a){day+=a.day;electric+=a.electric;return *this;}
    Pair operator*(float k)const{return {day*k,electric*k};}
};
static constexpr int GX=72,GZ=80;
struct World {
    BVH bvh;
    V sun;
    vector<V> hdr;
    vector<Lit> sources;
    vector<int> tiles[GX*GZ];
    float skyRot;
    int cellX(float x)const{return clamp(int(floorf((x+512)/8)),0,GX-1);}
    int cellZ(float z)const{return clamp(int(floorf((z+304)/8)),0,GZ-1);}
    void prepare(){
        bvh.init();
        skyRot=.687f-atan2f(sun.z,sun.x);
        for(int i=0;i<int(sources.size());i++){
            auto& l=sources[i];l.normal=unit(l.normal);
            float r=min(32.f,sqrtf(l.rgb.peak()*50));
            for(int k=cellZ(l.p.z-r);k<=cellZ(l.p.z+r);k++)
              for(int j=cellX(l.p.x-r);j<=cellX(l.p.x+r);j++)tiles[k*GX+j].push_back(i);
        }
    }
    V sky(V d)const{
        if(d.y<0)return {.033f,.049f,.075f};
        int col=int(512*(1.5f+(atan2f(d.z,d.x)+skyRot)*(.5f/PI)))%512;
        const int row=clamp(int(128-256*asinf(sat(d.y))/PI),0,127);
        const float warmth=powf(sat(dot(d,sun)),7.f);
        // Remove the solar disc: next-event estimation samples it separately.
        V L=hdr[row*512+col]*(V{.118f,.183f,.315f}+V{.18f,.022f,-.169f}*warmth);
        return capped(L,1.32f);
    }
    template<class F>
    void nearby(V p,F accept)const{
        const auto& cell=tiles[cellZ(p.z)*GX+cellX(p.x)];
        for(int index:cell){
            const Lit& l=sources[index];
            V d=l.p-p;
            const float d2=dot(d,d);
            if(d2>min(1024.f,50*l.rgb.peak())||d2<1.e-7f)continue;
            const float dist=sqrtf(d2);
            const V dir=d*(1.f/dist);
            float beam=max(0.f,-dot(dir,l.normal));
            if(beam<.005f)continue;
            const float cutoff=sat(1-d2/min(1024.f,50*l.rgb.peak()));
            const V energy=l.rgb*(beam*cutoff*cutoff/(d2+l.radius*l.radius));
            accept(dir,dist-.13f,energy);
        }
    }
    V localLight(V p,V normal)const{
        V E;
        nearby(p,[&](V dir,float t,V energy){
            const float cosine=dot(normal,dir);
            if(cosine>0 && bvh.clear(p,dir,t))E+=energy*(cosine/PI);
        });
        return E;
    }
    Pair bounce(V p,V dir,Random& rng,float& skyVisible,int bounces)const{
        V weight{1,1,1};
        Pair radiance;
        for(int j=0;j<=bounces;j++){
            float t=220;
            const auto* hit=bvh.intersect({p,dir},t);
            if(!hit){
                if(j==0)skyVisible++;
                radiance.day+=weight*sky(dir);
                break;
            }
            radiance.electric+=weight*capped(hit->emit,2.4f);
            if(j==bounces)break;
            V n=unit(cross(hit->b,hit->c));
            if(dot(n,dir)>0)n=n*-1;
            p=p+dir*t+n*.009f;
            weight=weight*hit->albedo;
            const float cosine=dot(n,sun);
            if(cosine>0 && bvh.clear(p,sun)){
                radiance.day+=weight*V{8.6f,4.48f,1.85f}*(cosine/PI);
            }
            radiance.electric+=weight*localLight(p,n);
            if(weight.peak()<.008f)break;
            const float u=rng.next(),phi=2*PI*rng.next();
            dir=Tangent(n).cosine(u,phi);
        }
        return radiance;
    }
};
constexpr int order=9;
using SH=array<Pair,order>;
void project(SH& sh,V v,Pair value){
    // Real SH with orthonormality under dOmega / 4pi. The Lambert kernel
    // eigenvalues for radiance -> E/pi are 1, 2/3 and 1/4 in bands 0,1,2.
    float b[order]={1,1.1547005f*v.x,1.1547005f*v.y,1.1547005f*v.z,
        .9682458f*v.x*v.y,.9682458f*v.y*v.z,.2795085f*(3*v.y*v.y-1),
        .9682458f*v.z*v.x,.4841229f*(v.x*v.x-v.z*v.z)};
    for(int i=0;i<order;i++)sh[i]+=value*b[i];
}
struct Pixel {Pair light;float sky=0,sun=0;};
static uint8_t u8(float f){return uint8_t(sat(f)*255+.5f);}
void encode(uint8_t* dst,V c,float alpha){
    for(int i=0;i<3;i++)dst[i]=u8(sqrtf(max(c[i],0.f))*.5f);
    dst[3]=u8(alpha);
}
template<typename T> void readVec(istream& in,vector<T>& data,int n){
    data.resize(n);in.read((char*)data.data(),n*sizeof(T));
}
static auto start=chrono::steady_clock::now();
float seconds(){return chrono::duration<float>(chrono::steady_clock::now()-start).count();}
template<class F>void parallel(int jobs,int threads,F fun){
    atomic<int> next{0};vector<thread> pool;
    for(int i=0;i<threads;i++)pool.emplace_back([&]{
        int k;
        while((k=next++)<jobs)fun(k);
    });
    for(auto& w:pool)w.join();
}
#include "vehicle-light.hpp"
#include "city-light.hpp"
#include "sightlines.hpp"
#include "yard-light.hpp"

int main(int argc,char** argv){
    if(argc==6&&string(argv[1])=="--creature")
        return bakeVehicle(argv[2],argv[3],max(1,atoi(argv[4])),max(1,atoi(argv[5])),true);
    if(argc==6&&string(argv[1])=="--vehicle")
        return bakeVehicle(argv[2],argv[3],max(1,atoi(argv[4])),max(1,atoi(argv[5])));
    if(argc!=5)throw runtime_error("usage: bounce scene.bin out.bin samples threads");
    const int spp=max(1,atoi(argv[3])),threads=max(1,atoi(argv[4]));
    ifstream in(argv[1],ios::binary);in.exceptions(ios::badbit|ios::failbit);
    auto get=[&](){float f;in.read((char*)&f,4);return f;};
    const int triangles=get(),lights=get(),w=get(),h=get(),road=get(),nx=get(),nz=get(),ny=get(),numCharts=get();
    const float limit=get(),lateral=get();
    World world;
    world.sun=unit({get(),get(),get()});
    vector<float> heights;readVec(in,heights,ny);
    const int ax=get(),ay=get(),az=get();
    const V airBase{get(),get(),get()},airSpan{get(),get(),get()};
    vector<Curve> center,rail;
    vector<Chart> charts;
    readVec(in,center,h);readVec(in,rail,nz);readVec(in,charts,numCharts);
    readVec(in,world.sources,lights);readVec(in,world.hdr,512*128);readVec(in,world.bvh.tris,triangles);
    auto& leaves=world.bvh.leaves;
    const int mapped=get();
    leaves.width=get();leaves.height=get();leaves.threshold=get();
    if(mapped<0||mapped>triangles||leaves.width<1||leaves.width>8192||
       leaves.height<1||leaves.height>8192)throw runtime_error("Bad leaf atlas");
    readVec(in,leaves.coords,mapped);
    readVec(in,leaves.alpha,leaves.width*leaves.height);
    for(const auto& t:world.bvh.tris)
        if(t.mask>=mapped)throw runtime_error("Unknown leaf UV index");
    const int firstRow=numCharts*512;
    const int sections=get();
    struct Surface { V p,n; };
    vector<Surface> girders(w*(h-firstRow));
    for(int i=0;i<sections;i++){
        const int index=int(get())-firstRow*w;
        if(index<0||index>=int(girders.size())||index%w<64)
            throw runtime_error("Invalid steel chart address");
        auto& s=girders[index];
        if(dot(s.n,s.n)>.1f)throw runtime_error("Overlapping steel chart");
        s.p={get(),get(),get()};s.n={get(),get(),get()};
    }
    if(getenv("SURVEY_ROUTE")){survey(world,center,threads);return 0;}
    world.prepare();
    cout<<"BVH with "<<world.bvh.nodes.size()<<" nodes, "<<lights<<" sources, "<<seconds()<<" s"<<endl;
    if(const char* path=getenv("YARD_FILE")){
        const char* samples=getenv("YARD_SAMPLES");
        bakeYard(path,world,samples?max(1,atoi(samples)):spp,threads);
        if(getenv("ONLY_YARD"))return 0;
    }
    if(const char* path=getenv("CITY_FILE")){
        const char* samples=getenv("CITY_SAMPLES");
        bakeCity(in,path,world,samples?max(1,atoi(samples)):384,threads);
        if(getenv("ONLY_CITY"))return 0;
    }
    if(const char* path=getenv("AIR_FILE")){
        // A low frequency cache of unweighted incident irradiance in empty
        // space. Integrate the lights before the view-dependent phase function.
        vector<uint8_t> volume(ax*ay*az*4);
        parallel(az,threads,[&](int z){
            for(int y=0;y<ay;y++)for(int x=0;x<ax;x++){
                const int id=(z*ay+y)*ax+x;
                const V p=airBase+airSpan*V{(x+.5f)/ax,(y+.5f)/ay,(z+.5f)/az};
                V electric;float vis=0;
                // Stratify within the voxel to soften undersampled beams.
                for(int k=0;k<4;k++){
                    V q=p+V{(k&1)?.45f:-.45f,(k%3-1)*.22f,(k&2)?.57f:-.57f};
                    vis+=world.bvh.clear(q,world.sun)?.25f:0.f;
                    world.nearby(q,[&](V d,float t,V energy){
                        if(world.bvh.clear(q,d,t))electric+=energy*.25f;
                    });
                }
                encode(volume.data()+4*id,electric*.25f,vis);
            }
        });
        ofstream out(path,ios::binary);
        out.exceptions(ios::badbit|ios::failbit);
        out.write((const char*)volume.data(),volume.size());
        out.close();
        cout<<ax*ay*az<<" scattering samples, "<<seconds()<<" s"<<endl;
        if(getenv("ONLY_AIR"))return 0;
    }
    if(getenv("SUN_STUDY")){
        for(int a=22;a<=61;a++)for(int h=11;h<=35;h++){
            V sun=unit({a*.01f,h*.01f,-1});
            float car=0,deck=0,view=0,glow=0;
            for(int i=0;i<40;i++){
                float t=(i+.5f)/40;
                V p{-2.08f-.49f*t,1.19f,190.82f};
                if(world.bvh.clear(p,sun,870))view++;
                for(int j=0;j<24;j++){
                    float y=(j+.5f)/24;
                    if(world.bvh.clear({t*1.7f-.85f,.71f+y*.41f,188.f-4*y},sun))car++;
                    if(world.bvh.clear({t*17.f-8.5f,.04f,190.f-35*y},sun))deck++;
                    if(world.bvh.clear({t*3.f-1.5f,1.2f+4*y,177.f-27*t},sun))glow++;
                }
            }
            printf("%d %d %.3f %.3f %.3f %.3f\n",a,h,car/960,deck/960,view/40,glow/960);
        }
        return 0;
    }
    vector<Pixel> map(w*h);
    const int side=(64-road)/2;
    parallel(h,threads,[&](int j){
        const Curve c=center[j];
        for(int i=0;i<w;i++){
            const V across{c.nx,0,c.nz};
            V p,n;
            if(i<64){
                if(i<road){
                    n={0,1,0};p=V{c.x,.022f,c.z}+across*((2.f*(i+.5f)/road-1.f)*limit);
                }else{
                    float sign=i<road+side?-1:1;
                    float y=.78f*((i-road)%side+.5f)/side;
                    p=V{c.x,y,c.z}+across*(sign*(limit-.015f+sat((y-.19f)/.48f)*.23f));
                    n=across*(-sign);
                }
            }else if(j>=firstRow){
                const auto& s=girders[(j-firstRow)*w+i];
                if(dot(s.n,s.n)<.5f)continue;
                p=s.p;n=s.n;
            }else{
                const Chart& ch=charts[j/512];
                p=ch.p+ch.u*((j-ch.row+.5f)/512)+ch.v*((i-64+.5f)/float(w-64));
                n=unit(ch.n);p+=n*.026f;
            }
            Pixel& pixel=map[j*w+i];
            Random rng(j*w+i);
            const float shift=rng.next()*2*PI;
            Tangent tangent(n);
            for(int k=0;k<spp;k++){
                const float r2=(float(k)+.5f)/spp;
                V dir=tangent.cosine(r2,shift+2.39996323f*k);
                pixel.light+=world.bounce(p,dir,rng,pixel.sky,3);
            }
            pixel.light=pixel.light*(1.f/spp);
            pixel.sky/=spp;
            pixel.light.electric+=world.localLight(p,n);
            pixel.sun=world.bvh.clear(p,world.sun)?1:0;
        }
    });
    cout<<"Irradiance atlas "<<w<<" x "<<h<<" at "<<spp<<" spp, "<<seconds()<<" s"<<endl;
    vector<uint8_t> bytes(w*h*8);
    for(int j=0;j<h;j++)for(int i=0;i<w;i++){
        // Edge-aware filtering within the same UV chart only.
        const Pixel& center=map[j*w+i];
        Pair c{};float total=0;
        const int start=i<road?0:i<road+side?road:i<64?road+side:64;
        const int stop=start==0?road:start<64?start+side:w;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
            const int s=i+x,t=(j+y+h)%h;
            if(s<start||s>=stop||(start>=64&&t/512!=j/512))continue;
            // Adjacent faces can refer to entirely different supports.
            // Interpolate along the strip only during rendering.
            if(i>=64&&j>=firstRow&&(x||y))continue;
            const auto& other=map[t*w+s];
            float weight=(x?.45f:1.f)*(y?.45f:1.f)*expf(-fabsf(center.sky-other.sky)*8);
            c+=other.light*weight;total+=weight;
        }
        encode(bytes.data()+(j*w+i)*4,c.day*(1/total),center.sky);
        encode(bytes.data()+(j*w+i+w*h)*4,c.electric*(1/total),center.sun);
    }
    const int directions=max(96,spp*4);
    vector<SH> probes(nx*ny*nz);
    parallel(nz,threads,[&](int j){
        const Curve c=rail[j];
        for(int k=0;k<ny;k++)for(int i=0;i<nx;i++){
            const float u=(2.f*i/(nx-1)-1.f)*lateral;
            V p{c.x+c.nx*u,heights[k],c.z+c.nz*u};
            const int index=(k*nz+j)*nx+i;
            auto& sh=probes[index];
            Random rng(index+143819);
            float offset=2*PI*rng.next(),sky=0;
            for(int s=0;s<directions;s++){
                const float y=2*(s+.5f)/directions-1,r=sqrtf(1-y*y);
                const float angle=offset+s*2.39996323f;
                V dir{r*cosf(angle),y,r*sinf(angle)};
                project(sh,dir,world.bounce(p,dir,rng,sky,3)*(1.f/directions));
            }
            world.nearby(p,[&](V dir,float dist,V rgb){
                if(world.bvh.clear(p,dir,dist))project(sh,dir,{{},rgb*.25f});
            });
        }
    });
    cout<<probes.size()<<" SH probes, "<<directions<<" directions, "<<seconds()<<" s"<<endl;
    ofstream out(argv[2],ios::binary);
    out.exceptions(ios::badbit|ios::failbit);
    const uint32_t head[8]={0x38364749,1u,uint32_t(w),uint32_t(h),uint32_t(nx),uint32_t(nz),uint32_t(ny),uint32_t(spp)};
    out.write((const char*)head,sizeof(head));
    out.write((const char*)bytes.data(),bytes.size());
    // Signed square-root coding preserves dim coloured bounce coefficients.
    for(auto& probe:probes)for(auto& b:probe)for(auto c:{b.day,b.electric}){
        for(int k=0;k<3;k++){
            float f=clamp(c[k],-8.f,8.f);
            int16_t encoded=(int16_t)roundf(copysignf(sqrtf(abs(f)/8)*32767,f));
            out.write((char*)&encoded,sizeof(encoded));
        }
    }
    out.close();
}
