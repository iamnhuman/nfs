// Sightline counts only. Trace through foliage cuts, including surfaces obscured
// behind buildings or the bridge. No framebuffer or renderer is involved.
static void survey(World& world, const vector<Curve>& route, int threads) {
    ifstream groups(".cache/part-ends.bin",ios::binary|ios::ate);
    groups.exceptions(ios::failbit|ios::badbit);
    int count=groups.tellg()/sizeof(uint32_t);
    groups.seekg(0);
    vector<uint32_t> ends;
    readVec(groups,ends,count);
    if(!count||ends.back()!=world.bvh.tris.size())throw runtime_error("Part list and triangles disagree");
    for(uint32_t i=0,id=0;i<world.bvh.tris.size();i++){
        while(i>=ends[id])id++;
        // The BVH compacts and reorders triangles. Carry the source part with them.
        world.bvh.tris[i].albedo.x=float(id);
    }
    world.bvh.init();
    constexpr int stride=8, directions=180, pitch=23;
    const int stations=int(route.size())/stride, jobs=stations*3;
    struct Sample{int total=0,approach=0,reverse=0,peak=0,station=0;};
    vector<Sample> table(count);
    vector<vector<pair<int,Sample>>> buckets(jobs);
    parallel(jobs,threads,[&](int id){
        Curve c=route[(id/3)*stride];
        float offset=(id%3-1)*6.8f;
        V eye={c.x+offset*c.nx,2.04f,c.z+offset*c.nz};
        vector<Sample> touched(count);
        vector<int> visible;
        for(int j=0;j<directions;j++){
            float az=(j+.13f)*2*PI/directions;
            V flat={c.nz*cosf(az)+c.nx*sinf(az),0,-c.nx*cosf(az)+c.nz*sinf(az)};
            for(int k=0;k<pitch;k++){
                float el=(-6.33f+k*2)*PI/180;
                V dir=flat*cosf(el)+V{0,sinf(el),0};
                float t=630;
                auto* hit=world.bvh.intersect({eye,dir},t);
                if(!hit)continue;
                int g=int(hit->albedo.x);
                Sample& s=touched[g];
                if(!s.total)visible.push_back(g);
                s.total++;s.approach+=cosf(az)>.743f;s.reverse+=cosf(az)<-.743f;
            }
        }
        for(int g:visible)buckets[id].emplace_back(g,touched[g]);
    });
    for(int i=0;i<jobs;i++)for(auto& pair:buckets[i]){
        Sample& s=table[pair.first];
        const auto& b=pair.second;
        s.total+=b.total;s.approach+=b.approach;s.reverse+=b.reverse;
        if(b.total>s.peak){s.peak=b.total;s.station=i/3;}
    }
    ofstream out(".cache/sightlines.bin",ios::binary);
    out.exceptions(ios::badbit|ios::failbit);
    int header[]={stations,jobs*directions*pitch};
    out.write((const char*)header,sizeof(header));
    out.write((const char*)table.data(),table.size()*sizeof(Sample));
    cout<<"Static geometry, "<<jobs*directions*pitch<<" sightlines at "<<stations<<" cross sections, "<<seconds()<<" s"<<endl;
}
