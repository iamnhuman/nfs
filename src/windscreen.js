import {a90Ride} from './vehicles.js'

// Local coordinates along the rake and normal of each windscreen. Rows
// hold a least-squares fit to glass vertices and surface samples. The two
// road cars have different cowl positions, rakes and compound curvature.
// Generate the rain shader from the same coefficients as the physical arms.
export const windscreens={
  gt500:{code:0,origin:[.675,-.893],hand:1,bow:[
    [-.000312,.077261,-.013906,-.170696,.090085],
    [-.029526,.024929,.056257],
    [.053811,-.212873,-.139187],
    [-.040377,.103164,.084563]
  ]},
  a90:{code:1,origin:[.859+a90Ride,-.610],hand:1,bow:[
    [-.0011987,-.0252381,-.0485745,-.0448493,.0462773],
    [-.022514,.0205696,-.037339,.0078643],
    [-.1409177,.2097538,.027494],
    [.0448721,-.2642244,.013193],
    [.0271591,.0927874]
  ]},
  a80:{code:2,origin:[.894,-.699],hand:-1,bow:[
    [-.0030948,-.0381838,-.180584,.360837,-.2708579],
    [-.051963,.0553694,-.0444269,.0183034],
    [-.0655107,.1218073,-.1700832],
    [.061655,-.1252939,.1676858],
    [-.0349716,.0067716]
  ]}
}
export const wipe={low:.125,range:1.427,rate:5.62,axes:[[-.043,.053],[.493,.094]],start:.107,end:.59}
export function glassPoint(point,x,s,h=0,pane=windscreens.gt500){
  const q=(x/(.726-.138*s))**2,rows=pane.bow
  let n=0
  for(let i=rows.length-1;i>=0;i--){
    let y=0
    for(let j=rows[i].length-1;j>=0;j--)y=y*s+rows[i][j]
    n=n*q+y
  }
  const offset=n+h
  return point.set(x,pane.origin[0]+.5*s+Math.sqrt(.75)*offset,pane.origin[1]+Math.sqrt(.75)*s-.5*offset)
}

const polynomial=(coeff,t)=>coeff.reduceRight((v,c)=>'('+c+'+'+t+'*'+v+')','0.')
const formula=({bow})=>polynomial(bow.map(row=>polynomial(row,'s')),'q')
export const glassProfile=Object.values(windscreens).map(pane=>
  'if(paneModel=='+pane.code+')return '+formula(pane)+';'
).join('\n')
