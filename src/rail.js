import * as T from 'three'

// A commuter train shuttles between the west shore and the refinery.
export function commuter(scene) {
  const train=new T.Group()
  const cube=new T.BoxGeometry()
  const shell=new T.MeshStandardMaterial({color:0xc5c7cc,roughness:.38,metalness:.57})
  const belt=new T.MeshStandardMaterial({color:0x1e2a33,roughness:.58})
  const stripe=new T.MeshStandardMaterial({color:0xcc421a})
  const lit=new T.MeshBasicMaterial({color:new T.Color(1.54,1.28,.91)})
  const batches=new Map()
  function block(mat,x,y,z,w,h,d) {
    if(!batches.has(mat))batches.set(mat,[])
    batches.get(mat).push(new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z))
  }
  for(let i=-1;i<=1;i++){
    const x=i*19.4
    block(belt,x,.46,0,19.46,.82,2.38)
    block(shell,x,2,0,19,2.78,2.98)
    block(shell,x,3.53,0,16.8,.23,2.54)
    block(belt,x,2.32,0,19.02,1.18,3.03)
    block(stripe,x,1.48,0,19.03,.33,3.05)
    for(const side of [-1,1]){
      for(let w=0;w<12;w++){
        const offset=(w-5.5)*1.47
        block(lit,x+offset,2.34,side*1.524,1.27,.92,.032)
        block(belt,x+offset+.09,2.22,side*1.548,.046,.72,.025)
      }
      for(let j=-1;j<=1;j++){
        block(shell,x+6.02*j,1.83,side*1.568,1.83,2.33,.04)
        block(belt,x+6.02*j,2.31,side*1.6,1.38,.94,.04)
        block(lit,x+6.02*j,2.31,side*1.63,1.14,.83,.04)
      }
      block(lit,x+9.52*side,1.3,0,.05,.22,1.8)
    }
  }
  for(const [mat,matrices] of batches){
    const mesh=new T.InstancedMesh(cube,mat,matrices.length)
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m))
    train.add(mesh)
  }
  scene.add(train)
  return t=>train.position.set(-312+243*Math.sin(t*.107),12,5)
}
