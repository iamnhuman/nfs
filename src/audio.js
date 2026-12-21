const clamp = x => Math.max(0, Math.min(1, x))
const random = () => 2 * Math.random() - 1
const TAU = 2 * Math.PI

// First arrivals correspond to round trips between the floor, gantries and
// side walls. Later scattered reflections roll off above a few kHz.
export function shedResponse(ctx) {
  const fs = ctx.sampleRate
  const ir = ctx.createBuffer(2, Math.ceil(fs * 1.38), fs)
  for (let ear = 0; ear < 2; ear++) {
    const p = ir.getChannelData(ear)
    for (const [d, level] of [[6.12,.33],[12,.23],[18.4,.19],[22.1,-.28],[27.2,.38],[41.1,-.15],[55.7,.13]]) {
      const tap = Math.round((d + ear * (.07 + d * .011)) / 343 * fs)
      p[tap] += level
      p[tap + 1] += level * .27
    }
    let low = 0
    for (let i = Math.floor(fs * .033); i < p.length; i++) {
      const t = i / fs
      low += (random() - low) * (.42 - .19 * t)
      p[i] += low * .025 * Math.exp(-4.73 * t) * Math.sqrt(48000 / fs)
    }
  }
  return ir
}

// Bake 32 four-stroke cycles at 3600 RPM. Each exhaust pulse rings past the
// following ignition, including across the loop seam. The twin intake banks
// reinforce the half-order harmonics, particularly under load.
function engineBuffers(ctx, cylinders) {
  const samples = Math.round(ctx.sampleRate * 32 / 30)
  const exhaust = ctx.createBuffer(1, samples, ctx.sampleRate)
  const intake = ctx.createBuffer(1, samples, ctx.sampleRate)
  const out = exhaust.getChannelData(0)
  const air = intake.getChannelData(0)
  const interval = samples / (32 * cylinders)
  const strength = Array.from({ length: cylinders }, () => 1 + 0.07 * random())
  for (let j = 0; j < 32 * cylinders; j++) {
    const start = Math.round((j + 0.02 * random()) * interval) + samples
    const power = strength[j % cylinders] * (1 + 0.08 * random())
    const bank = j % 2 ? 0.6 : 1
    for (let k = 0; k < 3 * interval; k++) {
      const t = k / interval
      const i = (start + k) % samples
      const a = TAU * t
      const onset = power * (1 - Math.exp(-50 * t))
      out[i] += onset * Math.exp(-2.7 * t) * (
        Math.sin(a) + 0.6 * Math.sin(2.15 * a) + 0.42 * Math.sin(4.1 * a) + 0.35 * random()
      )
      air[i] += bank * onset * Math.exp(-1.6 * t) * (
        Math.sin(0.51 * a) + 0.47 * Math.sin(1.52 * a) + 0.26 * Math.sin(3.2 * a)
      )
    }
  }
  for (const data of [out, air]) {
    const mean = data.reduce((s, x) => s + x, 0) / samples
    for (let i = 0; i < samples; i++) data[i] = Math.tanh((data[i] - mean) * 1.85)
  }
  return [exhaust, intake]
}

export class DriveAudio {
  constructor(cylinders = 4) {
    this.cylinders = cylinders
    this.muted = this.paused = false
    this.spool = this.throttle = this.cut = this.nextHit = 0
  }

  unlock() {
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext
    if (!Audio||this.disabled) return
    try {
      if (!this.ctx) this.setup(new Audio())
      if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {})
    } catch(error) {
      // An unavailable output device must never take steering with it.
      this.ctx?.close?.()?.catch(()=>{})
      this.ctx=null;this.disabled=true
      console.warn('Звук недоступен',error)
    }
  }

  selectEngine(spec) {
    this.classic=spec.id==='a80'
    this.gear=1
    this.spool=this.throttle=this.cut=this.nextHit=0
    if(this.cylinders===spec.cylinders)return
    this.cylinders=spec.cylinders
    if(!this.ctx)return
    const [exhaust,intake]=engineBuffers(this.ctx,this.cylinders)
    for(const loop of [this.engine,this.secondEngine,this.intake])loop.close()
    this.engine=this.layer('lowpass',.72,exhaust,this.ownPan)
    this.secondEngine=this.layer('lowpass',.67,exhaust,this.partnerPan)
    this.intake=this.layer('lowpass',1.2,intake,this.ownPan)
  }

  setMuted(muted) {
    this.muted = muted
    this.volume()
  }

  setPaused(paused) {
    this.paused = paused
    this.volume()
  }

  volume() {
    if (!this.ctx) return
    this.master.gain.setTargetAtTime(this.muted || this.paused ? 0 : 0.61, this.ctx.currentTime, 0.015)
  }

  setup(ctx) {
    this.ctx = ctx
    this.bus = ctx.createGain()
    this.master = ctx.createGain()
    this.master.gain.value = 0
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -12
    limiter.knee.value = 8
    limiter.ratio.value = 8
    limiter.attack.value = 0.002
    limiter.release.value = 0.12
    this.cabin = ctx.createBiquadFilter()
    this.cabin.type = 'lowpass'
    this.cabin.frequency.value = Math.min(17400, ctx.sampleRate * .45)
    this.cabin.Q.value = -.65
    this.bus.connect(limiter).connect(this.cabin).connect(this.master).connect(ctx.destination)
    const walls = ctx.createConvolver()
    walls.normalize = false
    walls.buffer = shedResponse(ctx)
    this.room = ctx.createGain()
    this.room.gain.value = 0
    this.bus.connect(walls).connect(this.room).connect(limiter)

    // Two differently spaced roadside reflections give the mono motor width.
    const stereo = ctx.createChannelMerger(2)
    const reflection = ctx.createGain()
    reflection.gain.value = 0.15
    this.bus.connect(reflection)
    for (let i = 0; i < 2; i++) {
      const delay = ctx.createDelay(0.1)
      delay.delayTime.value = i ? 0.049 : 0.031
      reflection.connect(delay).connect(stereo, 0, i)
    }
    stereo.connect(limiter)

    this.noise = ctx.createBuffer(1, 3 * ctx.sampleRate, ctx.sampleRate)
    const samples = this.noise.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = random()
    const [exhaust, intake] = engineBuffers(ctx, this.cylinders)
    this.ownPan=ctx.createStereoPanner()
    this.ownGain=ctx.createGain()
    this.ownPan.connect(this.ownGain).connect(this.bus)
    this.engine = this.layer('lowpass', 0.72, exhaust,this.ownPan)
    this.partnerPan = ctx.createStereoPanner()
    this.partnerPan.connect(this.bus)
    this.secondEngine = this.layer('lowpass', .67, exhaust, this.partnerPan)
    this.intake = this.layer('lowpass', 1.2, intake,this.ownPan)
    this.combustion = this.layer('bandpass', 0.85, this.noise,this.ownPan)
    this.turbo = this.layer('bandpass', 4, this.noise,this.ownPan)
    this.road = this.layer('lowpass', 0.55)
    this.rain = this.layer('bandpass', .52)
    this.spray = this.layer('highpass', .51)
    this.trainPan = ctx.createStereoPanner()
    this.trainPan.connect(this.bus)
    this.flange = this.layer('bandpass', 7.2, this.noise, this.trainPan)
    this.rail = this.layer('lowpass', .71, this.noise, this.trainPan)
    this.rubber = this.layer('bandpass', 10, this.noise,this.ownPan)
    this.squeal = this.layer('bandpass', 19, this.noise,this.ownPan)
    this.whistle = ctx.createOscillator()
    this.whistleGain = ctx.createGain()
    this.whistleGain.gain.value = 0
    this.whistle.connect(this.whistleGain).connect(this.ownPan)
    this.whistle.start()
    this.volume()
  }

  layer(type, resonance, buffer = this.noise, destination = this.bus) {
    const source = this.ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    const filter = this.ctx.createBiquadFilter()
    filter.type = type
    filter.Q.value = resonance
    const gain = this.ctx.createGain()
    gain.gain.value = 0
    source.connect(filter).connect(gain).connect(destination)
    source.start(0, buffer === this.noise ? Math.random() * buffer.duration : 0)
    const play = (time, hz, level, rate) => {
      if (rate) source.playbackRate.setTargetAtTime(rate, time, 0.023)
      filter.frequency.setTargetAtTime(hz, time, 0.035)
      gain.gain.setTargetAtTime(level, time, 0.02)
    }
    play.close=()=>{
      const t=this.ctx.currentTime
      gain.gain.setTargetAtTime(0,t,.009)
      source.onended=()=>{source.disconnect?.();filter.disconnect?.();gain.disconnect?.()}
      source.stop(t+.06)
    }
    return play
  }

  // Short pitch sweeps for the dump valve, exhaust crackle and impacts.
  burst(time, from, to, duration, level, tone = false) {
    const ctx = this.ctx
    const source = tone ? ctx.createOscillator() : ctx.createBufferSource()
    const gain = ctx.createGain()
    let filter = source
    if (!tone) {
      source.buffer = this.noise
      filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.Q.value = 0.9
      source.connect(filter)
    }
    filter.frequency.setValueAtTime(from, time)
    filter.frequency.exponentialRampToValueAtTime(to, time + duration)
    gain.gain.setValueAtTime(0, time)
    gain.gain.linearRampToValueAtTime(level, time + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)
    filter.connect(gain).connect(this.bus)
    source.start(time)
    source.stop(time + duration)
  }

  crash(impactSpeedMps) {
    if (!this.ctx || this.paused || this.muted || impactSpeedMps < 1) return
    const t = this.ctx.currentTime
    if (t < this.nextHit) return
    this.nextHit = t + 0.15
    const force = clamp(impactSpeedMps / 14)
    this.burst(t, 170, 38, 0.27, 0.52 * force, true)
    this.burst(t, 1900, 140, 0.64, 1.8 * force)
    this.burst(t + 0.04, 3800, 850, 0.4, 0.57 * force)
  }

  warning() {
    if(!this.ctx||this.paused||this.muted)return
    const t=this.ctx.currentTime
    this.burst(t,176,83,.39,.19,true)
    this.burst(t+.12,264,131,.47,.13,true)
    this.burst(t+.02,967,167,.45,.39)
  }

  footfall(volume,water=false) {
    if(!this.ctx||this.paused||this.muted)return
    const t=this.ctx.currentTime
    if(water){
      // Low pressure front, spray, then the delayed wash of falling water.
      this.burst(t,58,29,.95,.15*volume,true)
      this.burst(t+.02,440,104,1.21,1.46*volume)
      this.burst(t+.19,3800,645,1.45,.45*volume)
    }else{
      this.burst(t,76,32,1.34,.27*volume,true)
      this.burst(t+.024,206,49,1.73,1.79*volume)
      this.burst(t+.061,1370,109,.43,.55*volume)
    }
  }

  bellow(volume,release=false) {
    if (!this.ctx || this.paused || this.muted) return
    const t = this.ctx.currentTime
    if(release){
      this.burst(t,64,27,2.52,.43*volume,true)
      this.burst(t+.046,830,148,2.2,2.84*volume)
      this.burst(t+.16,118,43,1.98,.26*volume,true)
      this.burst(t+.37,414,62,1.94,1.5*volume)
      return
    }
    // A broad resonant throat with detuned lower partials.
    for (const [delay, pitch, gain] of [[0,89,.16],[.062,102,.105],[.18,156,.059]]) {
      this.burst(t+delay,pitch,pitch*.48,2.61,.76*gain*volume,true)
      this.burst(t+delay,pitch*4.1,pitch*1.27,2.39,1.82*volume)
    }
  }

  collapse(volume) {
    if (!this.ctx || this.paused || this.muted) return
    const t = this.ctx.currentTime
    this.burst(t,101,29,1.97,.49*volume,true)
    this.burst(t,1230,72,2.41,3.18*volume)
    this.burst(t+.18,161,54,2.84,4.61*volume)
    for(let i=0;i<8;i++){
      const p=i/8
      this.burst(t+.04+p*p*1.78,2160-980*p,213+70*p,.81,.5*(1-p*.46)*volume)
    }
  }

  update(car, { throttle = 0, brake = 0, handbrake = 0 }, dt, weather, inside, train, tandem,listener) {
    if (!this.ctx || this.paused || this.muted || this.ctx.state !== 'running') return
    const t = this.ctx.currentTime
    const room = weather?.shelter || 0, rain = weather?.rain || 0
    this.room.gain.setTargetAtTime(.42*room, t, .108)
    this.cabin.frequency.setTargetAtTime(inside ? 3550 : Math.min(17400,this.ctx.sampleRate*.45),t,.055)
    const rpm = Math.max(650, car.rpm)
    const rev = clamp(rpm / ((car.spec?.tune.redline??7800)+200))
    const speed = clamp(car.speed / 65)
    const nitro = car.boosting ? 1 : 0
    const shift = car.gear > this.gear && this.gear > 0
    const lift = this.throttle > 0.65 && throttle < 0.35
    if (shift) this.cut = t + 0.095
    if ((shift || lift) && this.spool > 0.32) {
      this.burst(t, 5200, 1200, 0.5, 0.74 * this.spool)
      for (let i = 0; i < (shift ? 1 : 3); i++) {
        const at = t + 0.045 + i * (0.085 + 0.022 * random())
        const power = this.spool / (i + 1)
        this.burst(at, 175, 44, 0.12, 0.3 * power, true)
        this.burst(at, 2900, 280, 0.15, 1.15 * power)
      }
      this.spool *= 0.52
    }
    this.gear = car.gear
    this.throttle = throttle
    const load = t < this.cut ? 0 : car.gear === -1 ? brake : throttle
    this.spool += (load * clamp((rev - 0.18) * 1.7) - this.spool) * (1 - Math.exp(-dt * (this.classic?3.27:5)))

    const origin=listener?.position||car
    const viewYaw=listener?.heading??car.heading
    const pitchScale=Math.sqrt(listener?.rate??1)
    const pan=(x,z,d)=>Math.max(-1,Math.min(1,(x*Math.cos(viewYaw)-z*Math.sin(viewYaw))/d))
    let doppler=1,gain=1,stereo=0
    if(listener){
      const dx=car.x-origin.x,dz=car.z-origin.z,d=Math.max(1,Math.hypot(dx,dz))
      gain=clamp(7/d)**.83
      stereo=pan(dx,dz,d)
      if(listener.fixed){
        const radial=(car.vx*dx+car.vz*dz)/d
        doppler=343/(343+Math.min(85,Math.max(-85,radial)))
      }
    }
    this.ownPan.pan.setTargetAtTime(stereo,t,.055)
    this.ownGain.gain.setTargetAtTime(gain,t,.055)
    const rate = rpm / 3600 * (1 + (0.015 - 0.012 * rev) * Math.sin(17 * t))*doppler*pitchScale
    this.engine(t, 340 + (this.classic?1340:1680) * rev + 550 * load, 0.2 + 0.19 * load + 0.07 * rev, rate)
    this.intake(t, 230 + 640 * rev, 0.08 + 0.23 * load, rate)
    this.combustion(t, 440 + 1170 * rev, 0.05 + 0.34 * rev * load + 0.25 * nitro)
    this.turbo(t, 1500 + 2300 * this.spool, 0.14 * this.spool + 0.46 * nitro)
    this.whistle.frequency.setTargetAtTime((this.classic?697:920) + (this.classic?1680:2070) * this.spool, t, 0.09)
    this.whistleGain.gain.setTargetAtTime(0.012 * this.spool, t, 0.08)
    this.road(t, 370 + speed * 1100, 0.43 * speed + 0.22 * nitro)
    this.rain(t, inside ? 1870 : 3520, (.096-.065*room)*rain)
    this.spray(t, 2800+910*speed, (.066+.122*rain)*speed*(1-.56*room))
    if(tandem?.active){
      const other=tandem.car, dx=other.x-origin.x, dz=other.z-origin.z
      const distance=Math.max(1,Math.hypot(dx,dz))
      const gain=clamp(7/distance)*(.17+.095*tandem.input.throttle)
      const velocity=(((listener?.fixed?0:car.vx)-other.vx)*dx+((listener?.fixed?0:car.vz)-other.vz)*dz)/distance
      const pitch=343/(343-Math.min(86,Math.max(-86,velocity)))
      this.partnerPan.pan.setTargetAtTime(pan(dx,dz,distance),t,.046)
      this.secondEngine(t,342+other.rpm*.219,gain,other.rpm/3600*pitch*pitchScale)
    }else this.secondEngine(t,380,0)
    if (train) {
      const dx=train.x-origin.x, dz=train.z-origin.z
      const distance=Math.hypot(dx,dz,train.y)
      const approach=(this.lastTrain-distance)/Math.max(.01,dt)
      const pitch=this.lastTrain ? 343/(343-Math.max(-65,Math.min(65,approach))) : 1
      this.lastTrain=distance
      const volume=clamp((103-distance)/91)**2*clamp((train.speed??12)/8)
      this.trainPan.pan.setTargetAtTime(pan(dx,dz,distance),t,.057)
      this.flange(t,1623*pitch,.125*volume,pitch)
      this.rail(t,367*pitch,.76*volume*(.77+.23*Math.cos(49*t)),pitch)
    }

    const skid = Math.max(car.drift, handbrake * 0.68 * clamp(car.speed / 10))
    this.rubber(t, 850 + 260 * skid + 83 * Math.sin(t * 13), 1.35 * skid)
    this.squeal(t, 1880 - 270 * skid + 110 * Math.sin(t * 21), 0.87 * skid)
  }
}
