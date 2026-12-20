// Diffuse transport, contact accessibility and filtered direct visibility on
// curved/ruled steel plates. Each cell has a local tangent, even on the bow.
static void bakeYard(const char* dst,const World& world,int spp,int threads){
    ifstream in(".cache/yard-charts.bin",ios::binary);in.exceptions(ios::badbit|ios::failbit);
    uint32_t header[8]{};
    in.read((char*)header,6*sizeof(uint32_t));
    int width=header[1],height=header[2],count=header[3];
    if(header[0]!=0x31594142u||width!=1024||height<1||height>2048||count<1||count>width*height)
        throw runtime_error("Unknown quay layout");
    header[6]=spp;
    struct Sheet {float x,y,w,h; V a,b,c,d;};
    vector<Sheet> plates;
    readVec(in,plates,count);
    const int area=width*height;
    vector<uint8_t> used(area),atlas(area*8);
    int total=0;
    for(const auto& f:plates){
        if(f.x<0||f.y<0||f.w<1||f.h<1||f.x+f.w>width||f.y+f.h>height)
            throw runtime_error("Quay chart out of bounds");
        for(int j=0;j<int(f.h);j++)for(int i=0;i<int(f.w);i++){
            if(used[int(f.x)+i+(int(f.y)+j)*width]++)throw runtime_error("Overlapping quay charts");
            total++;
        }
    }
    if(total!=int(header[4]))throw runtime_error("Incomplete quay charts");
    Tangent solar(world.sun);
    parallel(count,threads,[&](int id){
        const auto& f=plates[id];
        const int w=f.w,h=f.h;
        vector<Pixel> patch(w*h);
        auto uv=[](float s,int n){return n==1?.5f+.68f*s:clamp(s/(n-1),.001f,.999f);};
        const V U=f.b-f.a,W=f.d-f.a,twist=f.a+f.c-f.b-f.d;
        for(int j=0;j<h;j++)for(int i=0;i<w;i++){
            Pixel& cell=patch[j*w+i];
            const V du=U+twist*uv(j,h),dv=W+twist*uv(i,w);
            V n=unit(cross(du,dv));
            if(dot(n,n)<.25f)n=unit(cross(U+twist*.5f,W+twist*.5f));
            Tangent hemi(n);
            const float fu=min(.23f,.033f/max(.001f,sqrtf(dot(du,du))));
            const float fv=min(.23f,.033f/max(.001f,sqrtf(dot(dv,dv))));
            auto at=[&](float x,float y){
                float u=clamp(uv(x,w),fu,1-fu),v=clamp(uv(y,h),fv,1-fv);
                return f.a+U*u+W*v+twist*(u*v)+n*.012f;
            };
            Random rng(id*15617u+j*w+i);
            const float phi=rng.next()*2*PI;
            const int rays=w*h<3?min(112,spp):spp;
            for(int s=0;s<rays;s++){
                const V p=at(i+.89f*(rng.next()-.5f),j+.89f*(rng.next()-.5f));
                V d=hemi.cosine((s+.5f)/rays,phi+s*2.39996323f);
                cell.light+=world.bounce(p,d,rng,cell.sky,3);
                if(s<12)cell.light.electric+=world.localLight(p,n)*(rays/float(min(12,rays)));
            }
            cell.light=cell.light*(1.f/rays);cell.sky/=rays;
            if(dot(n,world.sun)>-.12f)for(int s=0;s<36;s++){
                const float r=sqrtf((s+.5f)/36)*.00465f,angle=phi+s*2.39996323f;
                V d=world.sun+solar.u*(r*cosf(angle))+solar.v*(r*sinf(angle));
                V p=at(i+(s%6+.5f)/6-.5f,j+(s/6+.5f)/6-.5f);
                if(world.bvh.clear(p,d,1100))cell.sun+=1.f/36;
            }
        }
        // Preserve penumbrae and contact seams. De-noise only the two
        // indirect channels, never mixing opposite sides of thin plates.
        for(int j=0;j<h;j++)for(int i=0;i<w;i++){
            const auto& c=patch[j*w+i];
            Pair light;float sum=0;
            for(int v=max(0,j-1);v<=min(h-1,j+1);v++)for(int u=max(0,i-1);u<=min(w-1,i+1);u++){
                const auto& b=patch[v*w+u];
                float weight=(u==i?2.f:1.f)*(v==j?2.f:1.f)/(1+6*fabsf(c.sky-b.sky)+2*fabsf(c.sun-b.sun));
                light+=b.light*weight;sum+=weight;
            }
            const int p=(int(f.y)+j)*width+int(f.x)+i;
            encode(&atlas[4*p],light.day*(1.f/sum),c.sky);
            encode(&atlas[4*(p+area)],light.electric*(1.f/sum),c.sun);
        }
    });
    ofstream out(dst,ios::binary);out.exceptions(ios::badbit|ios::failbit);
    out.write((const char*)header,sizeof(header));
    out.write((const char*)atlas.data(),atlas.size());
    cout<<count<<" yard panels, "<<total<<" texels, "<<spp<<" spp, "<<seconds()<<" s"<<endl;
}
