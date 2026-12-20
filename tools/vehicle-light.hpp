// Self visibility for the moving Toyota. Reuse the same ray traversal,
// coordinate system (metres) and cosine sampler as the static light baker.
// Points on spinning parts see only the other parts on their own axle.
// An imprint from a caliper or fender would rotate with the tyre.
static int bakeVehicle(const char* input,const char* output,int spp,int threads,bool creature=false){
    ifstream in(input,ios::binary);in.exceptions(ios::badbit|ios::failbit);
    uint32_t counts[2];
    in.read((char*)counts,sizeof(counts));
    const int points=counts[0],triangles=counts[1];
    if(points<1||points>2000000||triangles<1||triangles>2000000)
        throw runtime_error("Invalid vehicle dimensions");
    struct Sample {V position,normal;float group;};
    struct Panel {V a,b,c;float group;};
    vector<Sample> samples;
    vector<Panel> surface;
    readVec(in,samples,points);
    readVec(in,surface,triangles);
    array<BVH,5> lookup;
    for(const auto& s:surface){
        Triangle t{s.a,s.b,s.c,{},{},-1};
        lookup[0].tris.push_back(t);
        if(s.group>0)lookup.at(int(s.group)).tris.push_back(t);
    }
    for(auto& tree:lookup){
        if(creature&&tree.tris.empty())continue;
        if(tree.tris.empty())throw runtime_error("Missing vehicle parts");
        tree.init();
    }
    for(const auto& s:samples)
        if(s.group<0||s.group>4||dot(s.normal,s.normal)<.5f)
            throw runtime_error("Invalid local frame");
    const float range=creature?3.87f:1.85f;
    cout<<(creature?"Creature ":"Vehicle ")<<triangles<<" triangles, "<<points<<" vertices, "<<spp<<" samples per vertex"<<endl;
    struct Response {V axis;float visibility;};
    vector<Response> response(points);
    parallel((points+63)/64,threads,[&](int batch){
        for(int j=batch*64;j<min(points,(batch+1)*64);j++){
            const auto& s=samples[j];
            const auto& tree=lookup[int(s.group)];
            V n=unit(s.normal),p=s.position+n*.0016f;
            Tangent tangent(n);
            V sum{};
            float visible=0;
            // Fixed quadrature on seams. Duplicate vertices get the same
            // hemisphere even across independent material and UV islands.
            for(int k=0;k<spp;k++){
                V d=tangent.cosine((k+.5f)/spp,2.39996323f*k+.7135f);
                float distance=range;
                const bool blocked=tree.intersect({p,d},distance)!=nullptr;
                // Short contacts block the whole sample. Remote panels retain
                // part of the fill, especially across the opposite footwell.
                float f=sat(distance/range);
                float w=blocked?f*(2.f-f):1.f;
                visible+=w;
                sum+=d*w;
            }
            response[j]={unit(sum+n*(.032f*spp)),visible/spp};
        }
    });
    ofstream out(output,ios::binary);out.exceptions(ios::badbit|ios::failbit);
    out.write((const char*)response.data(),response.size()*sizeof(Response));
    cout<<"Bent normals and accessibility, "<<seconds()<<" s"<<endl;
    return 0;
}
