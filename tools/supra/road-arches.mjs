import {axle,classic} from './road-profile.mjs'
import {v,X,Y,PI,tau,cos,sin,patch,part,material,nodes,mix,lathe,hose,tube,levels,sides,fair,billet} from './shop.mjs'
import {steel,trim,carbon,grLabel} from './road-materials.mjs'

// Chassis pieces stay with the sprung shell. The dust shields and the
// caliper faces steer with the upright, but must never spin with the tyre.
const felt=material('ArchFelt',0x111115,.96)
const liner=part('Arch_Liners',felt)
function tub(s,front){
  const hub=front?axle.front:axle.rear
  const r=front?axle.frontRadius:axle.radius,inside=front?.409:.551
  const c=v(inside*s,r,hub)
  const gap=front?.043:.038
  // A semi-elliptic crown with straight returns to the sill. Terminate
  // under the fender, keeping the rolled edge of the donor exposed.
  const edge=u=>{
    const a=PI*u
    return v(s*inside,r+(r+gap)*sin(a),hub-(r+.058)*cos(a))
  }
  const axis=v(s,0,0)
  const wall=(u,t)=>{
    const a=edge(u)
    return a.addScaledVector(axis,t*(.792-inside-.045*cos(u*PI)**2))
  }
  patch(liner,44,7,(u,t)=>c.clone().lerp(edge(u),t),axis)
  patch(liner,44,7,wall,Y.clone().negate())
  patch(liner,26,4,(u,t)=>v(s*inside,mix(.173,r,t),mix(edge(0).z,edge(1).z,u)),axis)
  for(const k of [0,1]){
    patch(liner,8,4,(u,t)=>{
      const q=wall(k,u)
      q.y=mix(.173,r,t)
      return q
    },v(0,0,1-2*k))
  }

  // Lower control arms and the inboard spring mounting. The connections
  // terminate inside the hub behind the backing plate.
  const ball=v(s*(axle.halfTrack-.106),r-.058,hub)
  for(const fore of sides){
    const pin=v(s*(inside-.021),r-.085,hub+fore*.155)
    tube(carbon,pin,ball,.0145,9,true)
  }
  const low=ball.clone().add(v(-s*.052,.018,0))
  const high=v(.442*s,r+.272,hub+.034)
  tube(steel,low,high,.024,14,true)
  hose(trim,levels(.27,.93,88).map(u=>{
    const a=u*tau*10
    return low.clone().lerp(high,u).add(v(.037*cos(a),.012*cos(a)*s,.037*sin(a)))
  }),.0055,6)
}

// The donor cabins have an open bottom below the engine and the rear
// cradle. Fit the trays in road coordinates, after setting the ride height.
// The narrow sections follow the envelope swept by the tyres at full lock.
function floorPan(){
  const {front,rear}=axle
  const belly=part('Engine_Covers',material('MouldedPan',0x17181a,.796,.084))
  const clearance=classic?.117:.126
  // Along the car, track half-width, height from road and return height.
  const stations=[
    [-2.049, .362,classic?.165:.192,.064],
    [-1.893, .545,clearance+.024,.084],
    [front-.442,.588,clearance+.006,.085],
    [front-.379,.395,clearance,.091],
    [front-.21,.377,clearance+.002,.105],
    [front+.221,.377,clearance+.005,.099],
    [front+.39,.395,clearance+.011,.087],
    [front+.476,.639,clearance+.016,.074],
    [front+.59,.716,clearance+.022,.071],
    [.587,.717,clearance+.026,.069],
    [rear-.413,.683,clearance+.018,.088],
    [rear-.356,.55,clearance+.017,.095],
    [rear+.352,.541,clearance+.017,.096],
    [rear+.45,.613,clearance+.047,.076],
    [1.858,.643,classic?.208:.223,.075],
    [1.967,.394,classic?.238:.249,.062]
  ]
  const profile=fair(stations)
  const length=stations.slice(1).flatMap(([z],i)=>levels(stations[i][0],z,5).slice(0,-1))
  length.push(stations.at(-1)[0])
  const section=[
    [-1,.86],[-1,.28],[-.987,.085],[-.954,.033],[-.896,.018],
    [-.712,.006],[-.679,.034],[-.584,.034],[-.555,.003],[-.275,0],
    [-.192,.072],[0,.096]
  ]
  section.push(...section.slice(0,-1).reverse().map(([x,y])=>[-x,y]),[.96,1.02],[-.96,1.02],section[0])
  const at=(z,i)=>{
    const [x,h]=section[i]
    return v(profile(z)*x,profile(z,2)+h*profile(z,3),z)
  }
  patch(belly,section.length-1,length,(u,z,i)=>at(z,i),1,null,null,1)
  for(const sign of sides){
    const z=length[sign<0?0:length.length-1]
    const c=v(0,profile(z,2)+.48*profile(z,3),z)
    patch(belly,section.length-1,1,(u,t,i)=>at(z,i).lerp(c,t),sign,null,null,1)
    // Crossmember, carrier and bolt heads behind the bumper.
    billet(belly,v(0,clearance+.092,sign<0?front:rear),[.863,.109,.159],.021)
    for(const z of [front-.213,front+.19,front+.569,.416,rear-.242,rear+.263]){
      const centre=v(sign*profile(z)*.813,profile(z,2),z)
      lathe(steel,centre,Y,[[-.008,.0001],[-.008,.009],[-.003,.01],[-.003,.016],[0,.016]],8)
    }
    // The longitudinal rails stop short of both wheel wells.
    billet(belly,v(sign*.694,.196,-.057),[.087,.093,1.351],.013)
  }
  // A shallow pressed inspection cover at the sump.
  billet(belly,v(0,clearance+.008,front+.037),[.241,.026,.322],.009)
}

export function wheelhouses(){
  floorPan()
  for(const front of [true,false])for(const s of sides){
    tub(s,front)
    const name=(front?'F':'R')+(s<0?'L':'R')+'_Caliper'
    const anchor=nodes.get(name)
    const shield=part(name+'_Shield',felt,anchor)
    const r=axle.rim-.025
    const axis=X.clone().multiplyScalar(s)
    lathe(shield,v(),axis,[[-.047,.015],[-.044,r-.016],[-.039,r-.011],[-.04,r],
      [-.036,r],[-.034,r-.025],[-.032,r-.032],[-.031,.045],[-.043,.009]],64)
    if(!classic){
      const logo=part(name+'_Mark',materialForPlate,anchor)
      patch(logo,6,3,(u,t)=>v(s*(.042+.001*sin(PI*u)),.007+s*(u-.5)*.066,
        .142+.031*(t-.5)),axis,grLabel)
    }
  }
}
const materialForPlate=material('BrakeEnamel',0xe9e9e9,.367,.166,'Road markings')
