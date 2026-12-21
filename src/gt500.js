// Chassis coordinates in metres. The midpoint between the axles is the origin,
// X is right, Y up, Z towards the rear. Published 2026 GR Supra GT500 envelope
// and wheelbase: https://toyotagazooracing.com/jp/supergt/cars/2026/
// Wheel offsets, optics, cockpit and setup are specific to this drift build.
export const body=Object.freeze({
  name:'GR Supra GT500',length:4.955,width:1.95,height:1.15,wheelbase:2.75,
  halfLength:4.955/2,halfWidth:1.95/2
})
export const axle=Object.freeze({
  halfTrack:.799,front:-body.wheelbase/2,rear:body.wheelbase/2,
  radius:.35,height:.35,frontWidth:.302,rearWidth:.322,rim:.2286,spokes:10
})
export const exhaust=Object.freeze({x:.962,y:.158,z:.555,radius:.048,sweep:.156})
export const lights=Object.freeze({
  front:[.622,.510,-2.303],rear:[.607,.651,2.235]
})
export const cockpitFrame=Object.freeze({
  headroom:.157,eye:[.325,.935,.388],steering:[.325,.598,-.005],cluster:[.325,.733,-.403],
  mirror:[-.073,.934,-.262],tilt:-.263
})
