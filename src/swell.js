// One set of travelling Gerstner components for the animated surface and
// floating objects. x/z are horizontal, y is height above mean sea level.
// Directions, wavelength (m), amplitude (m), orbital factor, initial phase.
const swell=[
  [.964, .266,25.4, .128,.73, .18],
  [.621,-.784,13.71,.061,.64,6.11],
  [.338, .941, 8.38,.044,.56,1.92],
  [.821, .571, 4.70,.024,.44,3.77]
].map(([dx,dz,length,A,Q,phase])=>{
  const k=2*Math.PI/length,n=Math.hypot(dx,dz)
  return {x:dx/n,z:dz/n,length,A,Q,phase,k,omega:Math.sqrt(9.81*k)}
})

export function surfacePoint(x,z,time,rain,out){
  const wind=.69+.57*rain
  let u=x,v=z,h=0
  for(const w of swell){
    const a=w.k*(w.x*x+w.z*z)-time*w.omega+w.phase
    const drift=wind*w.A*w.Q*Math.cos(a)
    u+=drift*w.x;v+=drift*w.z;h+=wind*w.A*Math.sin(a)
  }
  return out.set(u,h,v)
}

const vector=key=>'vec4('+swell.map(w=>w[key].toFixed(9)).join(',')+')'
export const wavePhase=/* glsl */`
  uniform float time;
  const vec4 waveX=${vector('x')},waveZ=${vector('z')};
  const vec4 waveLength=${vector('length')},waveK=${vector('k')};
  const vec4 orbit=${vector('Q')},height=${vector('A')};
  vec4 swell(vec2 p){
    return waveK*(waveX*p.x+waveZ*p.y)-time*${vector('omega')}+${vector('phase')};
  }
`
