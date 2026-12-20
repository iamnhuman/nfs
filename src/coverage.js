// Pixel integrals for two repeating architectural features. Work in local
// phase before subtracting the endpoints to keep distant floors precise.
export const periodicCoverage=/*glsl*/`
  vec2 seamIntegral(vec2 p,float area){
    return floor(p)*area+min(fract(p),vec2(area));
  }
  float jointGrid(vec2 uv,vec2 dp,float width,float penumbra){
    vec2 x=fract(uv)+.5*width;
    vec2 span=max(dp,vec2(penumbra));
    vec2 coverage=(seamIntegral(x+.5*span,width)-seamIntegral(x-.5*span,width))/span;
    return 1.-(1.-coverage.x)*(1.-coverage.y);
  }
  // Integral of 1-smoothstep(.01,.27,fract(x)), including whole periods.
  float lintelIntegral(float x){
    float f=fract(x);
    float t=clamp((f-.01)/.26,0.,1.);
    return floor(x)*.14+min(f,.01)+.26*t*(1.-t*t*(1.-.5*t));
  }
  float lintelCoverage(float phase,float dp){
    float p=fract(phase),span=max(dp,.001);
    return (lintelIntegral(p+.5*span)-lintelIntegral(p-.5*span))/span;
  }
`
