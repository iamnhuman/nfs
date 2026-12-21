import {v,patch,tau,sin,cos} from './shop.mjs'

// A stack of rectangular projector cups with radiused corners. The silver
// bezel, recess, convex blue lens and the emitting die shade independently.
// map() places them in either production or race lamp coordinates.
export function matrix(map,objects,width,height,lit=true){
  const {bezel,inside,reflector,crystal,diode}=objects
  const power=(x,p)=>Math.sign(x)*Math.abs(x)**p
  const sweep=(to,section,n=16,exp=.51)=>{
    patch(to,n,section.length-1,(u,k,i,j)=>{
      const [r,d]=section[j]
      return map(width*r*power(cos(tau*u),exp),height*r*power(sin(tau*u),exp),d)
    },v(0,0,-1),null,null,1)
  }
  sweep(inside,[[1.06,-.033],[1.06,-.013],[.99,-.008],[.87,-.009],[.78,-.023]])
  sweep(bezel,[[.971,-.009],[.946,-.006],[.853,-.0058],[.821,-.009]])
  sweep(reflector,[[.832,-.009],[.717,-.017],[.61,-.022],[.302,-.022]],16,.66)
  sweep(crystal,[[.735,-.018],[.71,-.012],[.618,-.008],[.461,-.006],[.039,-.005],[0,-.005]],20,.814)
  if(lit&&objects.flood){
    // A diffusing face plate fills the upper three endurance modules.
    // Keep the perimeter of each polished cup and the lower bank exposed.
    sweep(diode,[[.739,-.009],[.721,-.0057],[.657,-.0044],[.458,-.0036],[.21,-.003],[0,-.0029]],24,.491)
  }else if(lit){
    patch(diode,10,3,(u,k)=>map((u-.5)*width*.973,(k-.5)*height*.386,-.0034-.002*(u-.5)**2),v(0,0,-1))
  }
}
