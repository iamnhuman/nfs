import * as gt from './gt500.js'

// The axle midpoint is the physics origin. Dimensions in metres. Gear
// thresholds, wheel offsets and grip are arcade tunes for the wet circuit.
// Length is the only scale calibration. Set the A90 on its road suspension
// by moving the complete sprung assembly vertically, including the cabin.
// Both tyres use a 19" bead diameter with 35% sidewalls, in metres.
// A90: https://toyotagazooracing.com/pressrelease/2024/1128-01/
// A80: https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60006850/
const fixed=value=>{
  for(const item of Object.values(value))if(item&&typeof item==='object')fixed(item)
  return Object.freeze(value)
}
function roadCar(data,dimensions,wheels,cabin){
  const [length,width,height,wheelbase]=dimensions
  const [halfTrack,radius,frontWidth,rearWidth,rim,spokes,frontRadius=radius]=wheels
  const {glazing,...seat}=cabin
  return fixed({
    ...data,cylinders:6,glazing,
    body:{name:data.name,length,width,height,wheelbase,halfLength:length/2,halfWidth:width/2},
    axle:{halfTrack,front:-wheelbase/2,rear:wheelbase/2,radius,frontRadius,height:radius,frontWidth,rearWidth,rim,spokes},
    cockpitFrame:seat
  })
}
export const gt500=fixed({
  ...gt,id:'gt500',asset:'supra',name:gt.body.name,description:'GT500  /  2.0 Turbo',
  cylinders:4,glazing:[0,0],paint:0,
  tune:{traction:10.1,power:342,grip:16,aero:1.4,slide:.48,idle:1320,redline:7800,
    gears:[0,20,30.5,41,53,67,82]}
})
export const a90Ride=.0625
const bead=19*.0254/2
export const a90=roadCar({
  ride:a90Ride,
  id:'a90',asset:'a90',name:'GR Supra A90',description:'Mk V  /  B58  ·  3.0 Turbo',paint:4,
  lights:{front:[.594,.58+a90Ride,-1.89],rear:[.592,.709+a90Ride,1.971]},
  exhaust:{x:.512,y:.26+a90Ride,z:2.088,radius:.054,sweep:.015,dual:true},
  tune:{traction:8.98,power:272,grip:15.43,aero:.42,slide:.505,idle:915,redline:7270,
    gears:[0,17.8,28.7,39.3,50.9,63.6,77]}
},[4.38,1.865,1.2324+a90Ride,2.47],[.765,bead+.275*.35,.255,.275,bead,10,bead+.255*.35],{
  glazing:[.116+a90Ride,.16],headroom:.093,eye:[.397,1.034+a90Ride,.433],steering:[.40366,.78311+a90Ride,.0445],
  cluster:[.397,.862+a90Ride,-.172],mirror:[-.025,1.055+a90Ride,.062],tilt:-.315
})
export const a80=roadCar({
  id:'a80',asset:'a80',name:'Supra Mk4 A80',description:'Mk IV  /  2JZ-GTE  ·  3.0 Twin Turbo',paint:0,
  lights:{front:[.544,.62,-2.023],rear:[.479,.819,2.116]},
  exhaust:{x:-.555,y:.317,z:2.205,radius:.061,sweep:-.031,dual:false},
  tune:{traction:8.52,power:253,grip:14.86,aero:.29,slide:.539,idle:972,redline:7110,
    gears:[0,19.4,29.4,40.1,51,62.7,76]}
},[4.52,1.81,1.275,2.55],[.756,.325,.255,.275,.2413,10],{
  glazing:[.141,.092],headroom:.157,eye:[-.345,1.064,.314],steering:[-.34497,.79093,-.10221],
  cluster:[-.341,.824,-.332],mirror:[-.012,1.118,-.002],tilt:-.295
})

export const cars=Object.freeze([gt500,a90,a80])
export const vehicle=id=>cars.find(c=>c.id===id)??a90
