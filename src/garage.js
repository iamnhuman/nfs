import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {FileLoader} from 'three'
import {cars,gt500,vehicle} from './vehicles.js'
import {installVehicleLight} from './vehicle-light.js'
import {installDetail} from './lod.js'
import {tuneCar} from './supra.js'
import {rearMirror} from './mirror.js'
import {get} from './hud.js'

// Migrating an existing lap must keep it with the GT500. Sanitise each
// model independently, including settings from a partially written save.
export function garageProfile(prefs,paintCount,search=''){
  const data=prefs.garage??{}
  const requested=new URLSearchParams(search).get('car')
  // A bare link always opens the cover car, including for returning players.
  // Saved paint and scores still belong to the car that earned them.
  const spec=vehicle(requested)
  const number=n=>Number.isFinite(n)&&n>0?n:0
  const profile={selected:spec.id}
  for(const item of cars){
    const p=data[item.id]??(item===gt500?prefs:{})
    profile[item.id]={
      paint:Number.isInteger(p.paint)&&p.paint>=0&&p.paint<paintCount?p.paint:item.paint,
      record:number(p.record),lap:number(p.lap),pairBest:number(p.pairBest)
    }
  }
  return profile
}

// Load a self-consistent set on demand. The existing rig remains usable
// until all three resources and every index range have been checked.
export async function loadCar(spec,tick=x=>x){
  const url='/assets/'+spec.asset
  const binary=suffix=>new FileLoader().setResponseType('arraybuffer').loadAsync(url+suffix+'.bin').then(tick)
  const [car,lod,visibility]=await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url+'.glb').then(tick),
    binary('-lod'),binary('-light')
  ])
  const footprint=installVehicleLight(car.scene,visibility)
  return {model:car.scene,lod,footprint}
}

// Cache each assembled chassis once. Detach inactive roots entirely so their
// lights, cockpit mirrors and wheel shadows never enter another car's pass.
export function garageSlots(camera,probe,weather,small,type,field){
  const slots=new Map()
  return async (spec,initial)=>{
    if(slots.has(spec))return slots.get(spec)
    const {model,lod,footprint}=initial??await loadCar(spec)
    // Preserve the unloaded suspension pose for inspection. All three
    // instances use the same buffers, including visibility and full indices.
    const template=model.clone(true)
    template.traverse(o=>{if(o.isMesh)o.material=o.material.clone()})
    const detail=installDetail(model,lod,camera)
    const toyota=tuneCar(null,model,probe,weather,false,spec)
    const rear=rearMirror(toyota,probe,small,type,spec)
    field.apply(toyota.rig,'vehicle')
    const slot={detail,toyota,rear,template,footprint,partner:null,
      createPartner(light){
        if(!slot.partner){
          const partnerModel=template.clone(true)
          partnerModel.traverse(o=>{if(o.isMesh)o.material=o.material.clone()})
          installDetail(partnerModel,lod,camera)(true)
          slot.partner=tuneCar(null,partnerModel,probe,weather,true,spec)
          light.apply(slot.partner.rig,'vehicle')
        }
        return slot.partner
      }}
    slots.set(spec,slot)
    return slot
  }
}

export function labelGarage(spec,loading=null,failed=false){
  for(const car of cars){
    for(const key of ['start','menu']){
      const button=get(key+car.id)
      button.setAttribute('aria-pressed',String(car===spec))
      button.classList.toggle('selected',car===spec)
      button.disabled=!!loading
    }
  }
  const text=loading?'Загрузка '+loading.name+'…':failed?'Не удалось загрузить машину':spec.description
  get('engineName').textContent=text
  get('selection').textContent=loading||failed?text:spec.name
}
