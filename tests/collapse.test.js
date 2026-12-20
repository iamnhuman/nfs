import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {QuayDust,landings} from '../src/ash.js'
import {splash,waterEntries,wavelets} from '../src/breaker.js'
import {Conditions} from '../src/conditions.js'
import {impactData,animationPalette} from '../src/impact.js'
import {leadIn,rigidFPS,dimensions} from '../src/fracture-plan.js'
import {targets} from '../src/harbour.js'
import {steps} from '../src/leviathan.js'

const bytes=Uint8Array.from(readFileSync('public/assets/collapse.bin')).buffer
const events=targets()
const plans=impactData(bytes,events)

test('all Voronoi cells close against the next cell or the outer deck edge',()=>{
  const {x:W,z:D}=dimensions
  const xy=p=>p.map(n=>n.toFixed(5)).join(',')
  for(const {parts,levels} of plans){
    for(let k=0;k<levels;k++){
      let signed=0
      const edges=new Set()
      const cells=parts.filter(p=>p.kind==='slab'&&p.level===k)
      assert.equal(cells.length,7)
      for(const {polygon,center} of cells){
        const ring=polygon.map(([x,z])=>[x+center[0],z+center[2]])
        for(let i=0;i<ring.length;i++){
          const a=ring[i],b=ring[(i+1)%ring.length]
          signed+=a[1]*b[0]-a[0]*b[1]
          assert.ok(Math.abs(a[0])<=W+.0001&&Math.abs(a[1])<=D+.0001)
          if(Math.abs(a[0]+b[0])>=2*W-.00001||Math.abs(a[1]+b[1])>=2*D-.00001)continue
          if(!edges.delete(xy(b)+'-'+xy(a)))edges.add(xy(a)+'-'+xy(b))
        }
      }
      assert.equal(edges.size,0)
      assert.ok(Math.abs(signed*.5-4*W*D)<1e-5)
    }
  }
})

test('post-strike motion stays local and preserves orientation, including the piece that enters the water',t=>{
  const entries=waterEntries(plans,events)
  const fallen=new Set(entries.map(h=>h.part))
  let count=0
  for(const [k,{parts,values:v}] of plans.entries()){
    let high=0,distance=0,low=100
    for(const p of parts){
      let j=p.offset
      const start=Math.hypot(...p.center.map((n,i)=>n-v[j+i]/256))
      assert.ok(start<=.0035)
      for(let f=p.begin;f<=p.end;f++,j+=7){
        count++
        const norm=Math.hypot(v[j+3],v[j+4],v[j+5],v[j+6])/32767
        assert.ok(Math.abs(norm-1)<.00004)
        if(f>p.begin){
          const dot=v[j+3]*v[j-4]+v[j+4]*v[j-3]+v[j+5]*v[j-2]+v[j+6]*v[j-1]
          assert.ok(dot>0,'quaternion changed hemisphere')
          assert.ok(Math.hypot(v[j]-v[j-7],v[j+1]-v[j-6],v[j+2]-v[j-5])*rigidFPS/256<45)
        }
        const y=v[j+1]/256
        high=Math.max(high,y-p.center[1])
        distance=Math.max(distance,Math.hypot(v[j]/256,v[j+2]/256))
        low=Math.min(low,y)
        if(y< -5)assert.ok(fallen.has(p.id)&&v[j+2]/256>38.5)
      }
    }
    assert.ok(high<20&&distance<56&&low> -23)
    t.diagnostic('Tower '+k+', max rise '+high.toFixed(2)+' m, max horizontal radius '+distance.toFixed(2)+' m')
  }
  assert.ok(count>200000)
})

test('seeking the palette gives rigid transforms and correct power cuts',()=>{
  for(const plan of plans){
    const {texture,update}=animationPalette(plan)
    const data=texture.image.data
    const original=data.slice()
    const read=new T.Matrix4()
    for(const frame of [302.54,9.5,97.25,32.89,2,17.04,9.5]){
      update((frame-leadIn)/rigidFPS)
      for(const p of plan.parts){
        const i=16*p.id
        if(frame<=p.phase-1)assert.equal(data[i+7],0)
        if(frame>=p.phase+2.49)assert.equal(data[i+7],1)
        if(frame>=p.phase+10)assert.equal(data[i+3],1)
        read.fromArray(data,i)
        read.elements[3]=read.elements[7]=0
        assert.ok(Math.abs(read.determinant()-1)<.000002)
      }
    }
    update(-Infinity)
    assert.deepEqual(data,original)
    const version=texture.version
    update(-1)
    assert.equal(texture.version,version)
  }
})

test('an old or incomplete rigid-body cache cannot silently drive the new towers',()=>{
  const corrupt=(n,v)=>{const b=bytes.slice(0);new Uint32Array(b)[n]=v;return b}
  assert.throws(()=>impactData(corrupt(0,0),events),/зданий/)
  assert.throws(()=>impactData(corrupt(5,0),events),/зданием/)
  assert.throws(()=>impactData(corrupt(8,0),events),/столкновения/)
  assert.throws(()=>impactData(bytes.slice(0,-18),events))
  assert.throws(()=>impactData(bytes,[events[1],events[0]]))
})

test('impact dust self-shadows, settles, reacts to rain and reconstructs exactly after a seek',()=>{
  for(const [k,plan] of plans.entries()){
    const hits=landings(events[k],plan)
    assert.ok(hits.length>110)
    for(const hit of hits){
      assert.ok(hit.power>0&&hit.power<=1&&hit.at>events[k].at)
      assert.equal(plan.parts[hit.id].id,hit.id)
    }
  }
  for(const compact of [false,true]){
    const weather=new Conditions()
    const field=new QuayDust(compact)
    field.bind(new T.Scene(),events,plans,steps,weather)
    const {ashGrid,ashLive}=field.uniforms
    const texture=ashGrid.value
    const frame=events[1].at+.57
    field.update(frame)
    assert.ok(ashLive.value)
    const saved=texture.image.data.slice(),version=texture.version
    const totals=data=>{
      const sum=[0,0,0,0]
      for(let j=0;j<data.length;j++)sum[j%4]+=data[j]
      return sum
    }
    assert.ok(totals(saved).every(x=>x>2000))
    field.update(frame)
    assert.equal(texture.version,version)
    weather.rain=1
    field.update(frame)
    assert.ok(totals(texture.image.data)[0]<totals(saved)[0])
    weather.rain=0
    field.update(0)
    assert.ok(!ashLive.value)
    field.update(frame+2.6)
    field.update(frame)
    assert.deepEqual(texture.image.data,saved)
    field.update(99)
    assert.ok(!ashLive.value&&!field.secondary.visible)
  }
})

test('the first corner reaches the channel before the slab centre, with deterministic wave packets',()=>{
  const hits=waterEntries(plans,events)
  assert.equal(hits.length,4)
  assert.equal(new Set(hits.map(h=>h.part)).size,1)
  const h=hits[0]
  assert.ok(h.at>13&&h.at<13.6)
  assert.ok(hits.every(e=>e.z>-290&&e.z< -280))
  const f=Math.floor((h.at-events[1].at)*rigidFPS)+leadIn
  const slab=plans[1].parts[h.part]
  assert.ok(plans[1].values[slab.offset+7*(f-slab.begin)+1]/256> -7.5)
  const entries=wavelets(),scene=new T.Scene()
  const update=splash(scene,plans,events,new Conditions(),false,entries)
  update(h.at-.02)
  assert.equal(scene.children[0].visible,false)
  update(h.at+.01)
  assert.equal(entries.filter(v=>v.w>0).length,1)
  update(15)
  const original=entries.map(v=>v.toArray())
  assert.ok(entries.every(v=>v.w>0&&v.z>0))
  update(18)
  assert.equal(scene.children[0].visible,false)
  assert.ok(entries.every(v=>v.w>0))
  update(-Infinity)
  assert.ok(entries.every(v=>!v.w))
  update(15)
  assert.deepEqual(entries.map(v=>v.toArray()),original)
})
