// Shared between the offline tracer and WebGL. The atlas is periodic along
// the road. Its leftmost 64 texels cover the deck and both concrete barriers.
export const LIGHT = Object.freeze({
  rows:4096, road:56, width:128, curb:4,
  probeCols:12,probeRows:1024,probeHeights:[.58,2.55],
  lateral:10.4,probeSpan:9.75,
  sun:[.53,.18,-1],
  hall:{lo:102,hi:206,side:13.6,bay:8},
})
export const charts=[
  // Atlas row, origin, U, V, normal. All vectors are in metres.
  [0,[-13.57,0,206],[0,0,-104],[0,14,0],[1,0,0]],
  [512,[13.57,0,102],[0,0,104],[0,14,0],[-1,0,0]],
  [1024,[-13.6,11.8,206],[0,0,-104],[13.6,4.7,0],[.327,-.945,0]],
  [1536,[13.6,11.8,102],[0,0,104],[-13.6,4.7,0],[-.327,-.945,0]],
  [2048,[-13.6,.04,206],[0,0,-104],[4,0,0],[0,1,0]],
  [2560,[13.6,.04,102],[0,0,104],[-4,0,0],[0,1,0]],
]
export const CHART_ROWS=512
// Physical extent of the volume, including the approach to the last corner.
// 256 is also the portable WebGL2 floor for the maximum 3D texture dimension.
export const AIR=Object.freeze({shape:[256,12,256],base:[-464,0,-296],span:[512,18,640]})
// Luminaires are exported separately from their visible geometry, so even
// sub-pixel neon and fluorescent tubes contribute without fireflies.
export function source(scene,pos,color,power,radius,normal=[0,-1,0]){
  const list=scene.userData.sources??=[]
  list.push([...pos,...color.map(v=>v*power),radius,...normal])
}
