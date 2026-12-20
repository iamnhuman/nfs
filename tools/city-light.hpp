// Precompute three-bounce skylight and finite-area sun visibility on the
// static window walls. Dynamic demolition sections have no chart of their own.
static void bakeCity(istream& in,const char* path,const World& world,int spp,int threads){
    uint32_t header[6]{};
    in.read((char*)header,5*sizeof(uint32_t));
    const int dim=header[1],faces=header[2];
    if(header[0]!=0x38364342u||dim!=1024||faces<1||faces>dim*dim)
        throw runtime_error("Unexpected city light format");
    header[5]=spp;
    struct Facade {float x,y,w,h; V p,u,v;};
    vector<Facade> wall;
    readVec(in,wall,faces);
    vector<uint8_t> seen(dim*dim),atlas(dim*dim*4);
    int total=0;
    for(const auto& f:wall){
        if(f.x<0||f.y<1||f.w<2||f.h<2||f.x+f.w>dim||f.y+f.h>dim)
            throw runtime_error("Invalid city UV chart");
        for(int j=0;j<f.h;j++)for(int i=0;i<f.w;i++){
            if(seen[(int(f.y)+j)*dim+int(f.x)+i]++)throw runtime_error("Overlapping city UVs");
            total++;
        }
    }
    if(total!=int(header[3]))throw runtime_error("Incomplete city UVs");
    const Tangent solar(world.sun);
    const int sunSteps=6;
    parallel(faces,threads,[&](int face){
        const auto& f=wall[face];
        const int w=int(f.w),h=int(f.h);
        const V n=unit(cross(f.u,f.v));
        const Tangent tangent(n);
        const V origin=f.p+n*.059f;
        const float insetU=min(.24f,.061f/sqrtf(dot(f.u,f.u)));
        const float insetV=min(.24f,.061f/sqrtf(dot(f.v,f.v)));
        auto point=[&](float x,float y){
            return origin+f.u*clamp(x/(w-1),insetU,1-insetU)+f.v*clamp(y/(h-1),insetV,1-insetV);
        };
        vector<V> indirect(w*h);
        vector<float> sunlit(w*h);
        for(int j=0;j<h;j++)for(int i=0;i<w;i++){
            const int index=j*w+i;
            Random rng(face*13001u+index);
            const float offset=rng.next()*2*PI;
            float sky=0;
            for(int k=0;k<spp;k++){
                const V d=tangent.cosine((k+.5f)/spp,offset+2.39996323f*k);
                // Stratify origins over part of a texel as well as rays
                // over the hemisphere. Rooftop rails should not blacken a
                // complete floor if one sample starts inside a beam.
                const V p=point(i+(rng.next()-.5f)*.71f,j+(rng.next()-.5f)*.71f);
                indirect[index]+=world.bounce(p,d,rng,sky,3).day;
            }
            indirect[index]=indirect[index]*(1.f/spp);
            if(dot(n,world.sun)>.0f){
                for(int k=0;k<sunSteps*sunSteps;k++){
                    const float r=sqrtf((k+.5f)/(sunSteps*sunSteps))*.00465f;
                    const float a=k*2.39996323f+offset;
                    const V d=world.sun+solar.u*(r*cosf(a))+solar.v*(r*sinf(a));
                    const V q=point(i+(k%sunSteps+.5f)/sunSteps-.5f,j+(k/sunSteps+.5f)/sunSteps-.5f);
                    if(world.bvh.clear(q,d,1200))sunlit[index]+=1.f/(sunSteps*sunSteps);
                }
            }
        }
        // Filter only indirect radiance, strictly within this one building.
        for(int j=0;j<h;j++)for(int i=0;i<w;i++){
            V avg{};
            float sum=0;
            for(int dy=max(-1,-j);dy<=min(1,h-1-j);dy++)
              for(int dx=max(-1,-i);dx<=min(1,w-1-i);dx++){
                const int k=(j+dy)*w+i+dx;
                const float a=(dx==0?2.f:1.f)*(dy==0?2.f:1.f);
                avg+=indirect[k]*a;sum+=a;
            }
            const int texel=(int(f.y)+j)*dim+int(f.x)+i;
            encode(&atlas[texel*4],avg*(1.f/sum),sunlit[j*w+i]);
        }
    });
    ofstream out(path,ios::binary);out.exceptions(ios::badbit|ios::failbit);
    out.write((const char*)header,sizeof(header));
    out.write((const char*)atlas.data(),atlas.size());
    cout<<total<<" city texels at "<<spp<<" spp, "<<seconds()<<" s"<<endl;
}
