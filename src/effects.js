import {
  AdditiveBlending, DataTexture, DoubleSide, InstancedBufferGeometry, InstancedInterleavedBuffer,
  InterleavedBufferAttribute, LinearFilter, LinearMipmapLinearFilter, Mesh, NormalBlending,
  PlaneGeometry, RedFormat, ShaderMaterial, DynamicDrawUsage, Vector3,
} from 'three'

import {axle as gtAxle,stopLamp} from './rolling.js'
import {TireFlow,heatContact} from './plume.js'
import {seeded} from './structure.js'

const random = Math.random
const saturate = x => Math.max(0, Math.min(1, x))

// Warped value noise gives rolling puffs a broken, feathered edge.
function smokeTexture() {
  const random=seeded(68901)
  const size = 128
  const pixels = new Uint8Array(size * size)
  const grid = Float32Array.from({ length: 64 * 64 }, random)
  const sample = (x, y) => grid[(y & 63) * 64 + (x & 63)]
  function noise(x, y) {
    const i = Math.floor(x), j = Math.floor(y)
    const u = x - i, v = y - j
    const sx = u * u * (3 - 2 * u), sy = v * v * (3 - 2 * v)
    const a = (1 - sx) * sample(i, j) + sx * sample(i + 1, j)
    const b = (1 - sx) * sample(i, j + 1) + sx * sample(i + 1, j + 1)
    return a + (b - a) * sy
  }
  for (let i = 0; i < pixels.length; i++) {
    const x = ((i % size) + 0.5) * 2 / size - 1
    const y = (Math.floor(i / size) + 0.5) * 2 / size - 1
    const u = 2.7 * x + noise(4 * x, 4 * y)
    const v = 2.7 * y + noise(4 * x + 9, 4 * y)
    let n = 0
    for (let f = 1; f <= 16; f *= 2) n += (noise(f * u, f * v) - 0.5) / f
    const edge = saturate(1 - x * x - y * y)
    pixels[i] = 255 * saturate(edge * (edge + n * 1.2))
  }
  const texture = new DataTexture(pixels, size, size, RedFormat)
  texture.generateMipmaps = true
  texture.minFilter = LinearMipmapLinearFilter
  texture.magFilter = LinearFilter
  texture.needsUpdate = true
  return texture
}

// The GPU integrates ballistic spray and sparks. The pressure solver supplies
// current world positions for hot smoke through the same instance buffer.
class Batch {
  constructor(scene, clock, capacity, vertex, fragment, order, texture) {
    this.capacity = capacity
    this.clock = clock
    this.track=order===1
    this.limit=this.track?24:order===2?3.45:2.5
    this.logSize=this.track?12288:order===2?3072:4608
    this.log=new Float32Array(this.logSize*12)
    this.selected=new Uint16Array(capacity)
    const geometry = new InstancedBufferGeometry()
    const plane = new PlaneGeometry()
    geometry.index = plane.index
    geometry.setAttribute('position', plane.attributes.position)
    this.buffer = new InstancedInterleavedBuffer(new Float32Array(capacity * 12), 12)
    this.buffer.setUsage(DynamicDrawUsage)
    for (const [i, name] of ['a', 'b', 'c'].entries()) {
      geometry.setAttribute(name, new InterleavedBufferAttribute(this.buffer, 4, i * 4))
    }
    const material = new ShaderMaterial({
      uniforms: { clock, cloud: { value: texture }, ambientMist:{value:new Vector3(1,1,1)} },
      transparent: true, depthWrite: false, side: DoubleSide,
      blending: order === 3 ? AdditiveBlending : NormalBlending,
      vertexShader: `
        uniform float clock;
        uniform vec3 ambientMist;
        attribute vec4 a, b, c;
        varying vec2 coord;
        varying vec4 tint;
        void main() {
          float age = clock - c.w;
          coord = position.xy + 0.5;
          ${vertex}
        }`,
      fragmentShader: `
        uniform sampler2D cloud;
        varying vec2 coord;
        varying vec4 tint;
        void main() {
          ${fragment}
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    material.forceSinglePass = true
    this.mesh = new Mesh(geometry, material)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = order
    scene.add(this.mesh)
    this.reset()
  }

  reset() {
    this.logIndex=this.count=0
    this.snapshot=null
    this.head = this.mesh.geometry.instanceCount = 0
    this.until = 0
    this.mesh.visible = false
    this.buffer.clearUpdateRanges()
  }

  emit(life, x, y, z, w, vx, vy, vz, vw, p, q, r, at=this.clock.value) {
    const data = this.buffer.array
    const i = this.head * 12
    data[i] = x; data[i+1] = y; data[i+2] = z; data[i+3] = w
    data[i+4] = vx; data[i+5] = vy; data[i+6] = vz; data[i+7] = vw
    data[i+8] = p; data[i+9] = q; data[i+10] = r; data[i+11] = at
    for(let j=0;j<12;j++)this.log[this.logIndex*12+j]=data[i+j]
    this.born?.(this.head,this.logIndex)
    this.logIndex=(this.logIndex+1)%this.logSize
    this.count=Math.min(this.logSize,this.count+1)
    this.buffer.addUpdateRange(i, 12)
    this.buffer.needsUpdate = true
    this.head = (this.head + 1) % this.capacity
    const geometry = this.mesh.geometry
    geometry.instanceCount = Math.min(geometry.instanceCount + 1, this.capacity)
    this.until = Math.max(this.until, at + life)
    this.mesh.visible = true
  }

  // Rewind the actual emission packets, including their random seeds. Keep
  // live instance order for immediate restoration when returning to driving.
  seek(){
    const {buffer,mesh,selected,log,logSize,clock}=this
    this.snapshot??={data:buffer.array.slice(),count:mesh.geometry.instanceCount,visible:mesh.visible}
    let count=0
    for(let n=0;n<this.count&&count<this.capacity;n++){
      const index=(this.logIndex+logSize-1-n)%logSize
      const base=index*12,age=clock.value-log[base+11]
      if(age>this.limit)break
      if(age>=-.0001&&(this.track||age<log[base+7]))selected[count++]=index
    }
    for(let i=0;i<count;i++){
      const start=selected[count-1-i]*12
      for(let j=0;j<12;j++)buffer.array[i*12+j]=log[start+j]
    }
    mesh.geometry.instanceCount=count;mesh.visible=count>0
    buffer.clearUpdateRanges()
    if(count)buffer.addUpdateRange(0,12*count)
    buffer.needsUpdate=true
  }
  resume(){
    if(!this.snapshot)return
    this.buffer.array.set(this.snapshot.data)
    this.buffer.clearUpdateRanges();this.buffer.needsUpdate=true
    this.mesh.geometry.instanceCount=this.snapshot.count
    this.mesh.visible=this.snapshot.visible
    this.snapshot=null
  }
}

const puffVertex = `
  float t = age / b.w;
  if (t >= 1.0) { gl_Position = vec4(2.,2.,2.,1.); return; }
  bool mist = a.w < 0.0;
  float spin = c.y + age * sin(5.7 * c.y);
  vec3 pos = a.xyz;
  if(mist){
    pos+=b.xyz*(1.-exp(-1.9*age))/1.9;
    pos.y+=.04*age;
    pos.xz+=vec2(sin(spin),cos(spin))*age*.3;
  }
  float size = abs(a.w) * (1.0 + (mist ? 1.35 : 4.27) * sqrt(max(t,0.0)));
  vec2 offset = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * position.xy * size;
  offset.y *= mist ? 0.35 : 0.81;
  vec4 eye = modelViewMatrix * vec4(pos, 1.0);
  eye.xy += offset;
  gl_Position = projectionMatrix * eye;
  // Thin out particles between the camera and the car. Soften the road seam.
  float height = pos.y + dot(viewMatrix[1].xy, offset);
  float alpha = c.x * (1.0 - t) * smoothstep(1.1, 4.1, -eye.z)
              * smoothstep(-0.02, 0.14, height);
  vec3 light = mix(vec3(0.20,0.255,0.32), vec3(0.58,0.66,0.76), 0.55 + offset.y / size);
  // The nearby volume carries most of the opacity. The billboards provide
  // wisps, mirror detail and the distant trail after it leaves the local grid.
  alpha *= mix(.29,1.,smoothstep(8.,21.,-eye.z));
  light *= ambientMist;
  light += vec3(0.42, 0.032, 0.009) * c.z * exp(-age * 6.0);
  tint = vec4(light, alpha);
`
const puffFragment = `
  float density = texture2D(cloud, coord).r;
  gl_FragColor = vec4(tint.rgb * (0.83 + density * 0.27), tint.a * density);
`

const streakVertex = `
  float t = age / b.w;
  bool spark = a.w > 0.0;
  float gravity = 17.5;
  float hit = (b.y + sqrt(b.y*b.y + 2.0 * gravity * a.y)) / gravity;
  float bounce = spark ? 0.42 * (gravity * hit - b.y) : 0.0;
  if (t >= 1.0 || age > hit + 2.0 * bounce / gravity) {
    gl_Position = vec4(2.,2.,2.,1.); return;
  }
  vec3 pos = a.xyz + age * b.xyz;
  pos.y -= 0.5 * gravity * age * age;
  float vy = b.y - gravity * age;
  if (age > hit) {
    float u = age - hit;
    pos.y = bounce * u - 0.5 * gravity * u * u;
    vy = bounce - gravity * u;
  }
  vec3 velocity = vec3(b.x, vy, b.z);
  vec4 head = modelViewMatrix * vec4(pos, 1.);
  vec4 tail = modelViewMatrix * vec4(pos - c.y * velocity, 1.);
  vec2 dir = normalize(tail.xy * head.z - head.xy * tail.z + vec2(0.00001,0.));
  vec4 eye = mix(tail, head, coord.x);
  eye.xy += vec2(-dir.y, dir.x) * position.y * abs(a.w);
  gl_Position = projectionMatrix * eye;
  vec3 color = spark ? mix(vec3(4.0,0.45,0.04), vec3(9.0,4.3,0.9), c.z*(1.0-t))
                     : vec3(0.32,0.47,0.63);
  tint = vec4(color, c.x * (1.0 - t*t) * smoothstep(0.7, 2.8, -eye.z));
`
const streakFragment = `
  float falloff = 1.0 - abs(2.0 * coord.y - 1.0);
  gl_FragColor = vec4(tint.rgb, tint.a * falloff * smoothstep(0.,0.9,coord.x));
`

const trackVertex = `
  if (age >= 24.0) { gl_Position = vec4(2.,2.,2.,1.); return; }
  vec4 edge = mix(a, b, coord.y);
  vec2 p = edge.xy + edge.zw * position.x * 2.0;
  vec4 eye = modelViewMatrix * vec4(p.x, 0.012, p.y, 1.);
  gl_Position = projectionMatrix * eye;
  coord.y = mix(c.x, c.y, coord.y);
  float fade = (1.0 - smoothstep(15.0, 24.0, age)) * (1.0 - smoothstep(25., 72., -eye.z));
  tint = vec4(0.005,0.008,0.012,c.z * fade);
`
const trackFragment = `
  float x = coord.x;
  float outer = smoothstep(0.,0.09,min(x, 1.0-x));
  float grooves = smoothstep(0.06,0.17,abs(fract(x*4.0 + 0.5) - 0.5));
  float rubber = 0.8 + 0.1*sin(93.0*x) + 0.1*sin(68.0*coord.y + abs(x-0.5)*12.0);
  gl_FragColor = vec4(tint.rgb, tint.a * outer * rubber * (0.52 + 0.48*grooves));
`

export class TireEffects {
  constructor(scene,small=false,seed=713) {
    this.clock = { value: 0 }
    this.tracks = new Batch(scene, this.clock, 3072, trackVertex, trackFragment, 1)
    this.clouds = new Batch(scene, this.clock, 544, puffVertex, puffFragment, 2, smokeTexture())
    this.flow=new TireFlow(this.clouds,small)
    this.seed=seed
    this.streaks = new Batch(scene, this.clock, 256, streakVertex, streakFragment, 3)
    this.wheels = [{ side: -1 }, { side: 1 }]
    this.reset()
  }

  reset() {
    this.liveTime=null
    this.clock.value = 0
    this.tracks.reset()
    this.clouds.reset()
    this.flow.reset()
    this.smokeRandom=seeded(this.seed)
    this.streaks.reset()
    for (const wheel of this.wheels) {
      wheel.mark = false
      wheel.temperature=24
      wheel.load=wheel.slip=wheel.scrub=wheel.spin=wheel.rate=0
      wheel.smoke = wheel.drops = wheel.mist = wheel.length = 0
    }
  }

  rewind(seconds){
    this.liveTime??=this.clock.value
    this.clock.value=this.liveTime-seconds
    for(const batch of [this.tracks,this.clouds,this.streaks])batch.seek()
    this.flow.present(this.clock.value,true)
  }

  resume(){
    if(this.liveTime==null)return
    this.clock.value=this.liveTime;this.liveTime=null
    for(const batch of [this.tracks,this.clouds,this.streaks])batch.resume()
    this.flow.present(this.clock.value,false)
  }

  impact(x, z, vx, vz, impactSpeedMps) {
    const strength = saturate(impactSpeedMps / 18)
    for (let i = 0; i < 70 * strength; i++) {
      const angle = random() * Math.PI * 2
      const speed = 1 + random() * (3 + 8 * strength)
      const carry = 0.12 + random() * 0.44
      const life = 0.15 + random() * 0.53
      this.streaks.emit(life, x, 0.13 + random() * 0.26, z, 0.018 + random() * 0.032,
        vx * carry + Math.cos(angle) * speed, random() * 4.8, vz * carry + Math.sin(angle) * speed,
        life, 1, 0.009 + random() * 0.026, random())
    }
  }

  update(car, input, dt, weather,road) {
    if(dt<=0)return
    const axle=car.spec?.axle??gtAxle
    this.clock.value += dt
    if(weather){
      const daylight=weather.day*(1-.71*weather.shelter)
      this.clouds.mesh.material.uniforms.ambientMist.value.set(
        .058+daylight*1.05,.09+daylight*.96,.134+daylight*.85)
    }
    for (const batch of [this.clouds, this.streaks, this.tracks]) {
      if (this.clock.value >= batch.until) batch.mesh.visible = false
    }
    const sin = Math.sin(car.heading), cos = Math.cos(car.heading)
    const travel = car.heading - car.slip
    const rolling = saturate((car.speed - 3) / 24)
    const wet = rolling * (weather ? (weather.wetness + .47*weather.rain) * (1-.58*weather.shelter) : 1)
    const skid = Math.max(car.drift, (input.handbrake || 0) * rolling * 0.74)
    const width = (0.098 + 0.046 * skid)*axle.rearWidth/gtAxle.rearWidth
    const nx = width * Math.cos(travel), nz = -width * Math.sin(travel)
    const tail=.28+.72*stopLamp(car,input)
    const step = Math.min(dt, 0.092)
    const wetFilm=weather?saturate(.28*weather.wetness+.72*weather.rain)*(1-.92*weather.shelter):0
    const rand=this.smokeRandom
    for (const wheel of this.wheels) {
      const side = wheel.side
      const x = car.x + sin*axle.rear+cos*side*axle.halfTrack
      const z = car.z + cos*axle.rear-sin*side*axle.halfTrack
      const distance = wheel.mark ? Math.hypot(x - wheel.x, z - wheel.z) : 0
      if (skid < 0.09) wheel.mark = false
      else if (!wheel.mark || distance > 0.32) {
        if (wheel.mark && distance < 5) {
          this.tracks.emit(24, wheel.x, wheel.z, wheel.nx, wheel.nz, x, z, nx, nz,
            wheel.length, wheel.length + distance, 0.72 * skid)
          wheel.length = (wheel.length + distance) % 1000
        }
        Object.assign(wheel, { mark: true, x, z, nx, nz })
      }

      const smoke=heatContact(wheel,car,sin,cos,dt,wetFilm)
      wheel.rate=Math.min(62,(23+car.speed*1.08)*smoke)
      wheel.smoke+=step*wheel.rate
      const vxWheel=car.vx+car.yawRate*(z-car.z),vzWheel=car.vz-car.yawRate*(x-car.x)
      while(wheel.smoke>=1){
        wheel.smoke--
        const offset=wheel.smoke/wheel.rate
        const born=this.clock.value-offset
        const lateral=side*(.84+rand()*1.14)-.14*wheel.scrub
        const speed=.13*wheel.spin+.43+rand()*.56
        const carry=.16+.17*rand()
        const vx=vxWheel*carry+sin*speed+cos*lateral
        const vz=vzWheel*carry+cos*speed-sin*lateral
        const size=(.76+rand()*.39)*(.79+.29*smoke)
        const life=(2.09+rand()*.93)*(1-.16*wetFilm)
        // Interpolate the two tyre contact paths independently within this
        // frame, including angular velocity during a fast change of lock.
        const px=x-vxWheel*offset+sin*.094+cos*side*.058
        const pz=z-vzWheel*offset+cos*.094-sin*side*.058
        this.clouds.emit(life,px,.115+rand()*.067,pz,size,vx,.46+rand()*.74,vz,
          life,.56*smoke,rand()*6.283,tail,born)
      }
      wheel.mist += step * 22 * wet
      wheel.drops += step * 105 * wet
      while (wheel.mist >= 1 || wheel.drops >= 1) {
        // Scatter births over the frame's travel to avoid gaps at low frame rates.
        const offset = random() * step
        const px = x - car.vx * offset
        const pz = z - car.vz * offset
        const droplet = wheel.drops >= 1
        const spread = side * (random() + 0.2) * (droplet ? 2.4 : 1.35)
        const carry = droplet ? 0.28 + random() * 0.53 : 0.12 + random() * 0.22
        const vx = car.vx * carry + cos * spread
        const vz = car.vz * carry - sin * spread
        if (droplet) {
          wheel.drops--
          const life = 0.12 + random() * 0.25
          this.streaks.emit(life, px, 0.09, pz, -0.014, vx, random()*2.1, vz,
            life, wet * 0.44, 0.006 + random() * 0.009, 0)
        } else {
          wheel.mist--
          const life=.25+random()*.24
          this.clouds.emit(life,px,.12,pz,-.82*(.84+random()*.62),vx,random(),vz,
            life,.18*wet,random()*6.28,tail,this.clock.value-offset)
        }
      }
    }
    this.flow.advance(this.clock.value,car,weather,road)
  }
}
