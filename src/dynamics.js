import {gt500} from './vehicles.js'

const clamp = (n, min, max) => Math.max(min, Math.min(n, max))
const damp = (current, target, rate, dt) =>
  current + (target - current) * (1 - Math.exp(-rate * dt))
function smooth(min, max, value) {
  const t = clamp((value - min) / (max - min), 0, 1)
  return t * t * (3 - 2 * t)
}

// Both physics integrators run at 120 Hz. Keep the last complete interval so
// the camera, mirrors, decals and recorded replay can all see the exact same
// in-between pose on displays whose refresh period is not a multiple of it.
const channels=['x','z','heading','vx','vz','speed','rpm','yawRate','slip','drift',
  'accel','lateralAccel','steerAngle','wheelSpin','boost','jet','overrun','pulse']
export class DisplayPose {
  constructor(car){
    this.car=car
    this.previous={}
    this.visible={}
    this.reset()
  }
  reset(){
    this.beforeStep()
    this.at(1)
  }
  beforeStep(){
    for(const k of channels)this.previous[k]=this.car[k]
  }
  at(fraction){
    const {car,visible,previous}=this
    // Heading accumulates without wrapping in CarDynamics.
    for(const k of channels)visible[k]=previous[k]+(car[k]-previous[k])*fraction
    visible.spec=car.spec
    visible.gear=car.gear
    visible.boosting=car.boosting
    return visible
  }
}

// Metres, seconds, radians. Forward is -Z and positive steering turns left.
// The travel direction and the body yaw evolve separately. Steering sets
// the curvature of the path, while throttle and handbrake set the yaw bias.
export class CarDynamics {
  constructor(spec=gt500) {
    this.spec=spec
    this.reset()
  }

  reset(x = 0, z = 0, heading = 0) {
    this.x = x
    this.z = z
    this.heading = heading
    this.vx = this.vz = this.speed = 0
    this.steerAngle = this.yawRate = this.slip = this.drift = 0
    this.accel = this.lateralAccel = this.wheelSpin = 0
    this.gear = 1
    this.rpm = this.spec.tune.idle
    this.boost = 1
    this.jet = this.overrun = this.pulse = 0
    this.boosting = this._empty = false
    this._steering = this._kick = this._swing = this._reverseDelay = 0
  }

  // Fixed simulation step, normally 1/120 s. Read back the world velocity
  // each step so impulses from collisions carry through into the next turn.
  step(dt, { throttle = 0, brake = 0, steer = 0, handbrake = 0, boost = 0 }, rain = 0) {
    const {body,axle,tune}=this.spec
    const shiftSpeed=tune.gears
    const turningRadius=body.wheelbase/Math.tan(.465)
    const wet = clamp(rain, 0, 1)
    const sin = Math.sin(this.heading)
    const cos = Math.cos(this.heading)
    const forward = -sin * this.vx - cos * this.vz
    const left = -cos * this.vx + sin * this.vz
    const speed = Math.hypot(this.vx, this.vz)
    const reverse = forward < 0 || (speed === 0 && brake > 0 && !throttle && !this._reverseDelay)
    const sign = reverse ? -1 : 1
    const slip = Math.atan2(-left * sign, Math.max(0.001, Math.abs(forward)))
    this._reverseDelay = forward > 0 ? 0.23 : Math.max(0, this._reverseDelay - dt)

    // A short steering ramp keeps keyboard nudges useful on straights.
    this._steering = damp(this._steering, steer, steer ? 9 : 14, dt)
    const lock = Math.abs(this._steering)
    const slide = reverse ? 0 : smooth(5, 13, speed)
    const powerSlide = throttle * smooth(0.48-.13*wet, 0.96, lock) * smooth(9, 17, speed)
    // A tap breaks rear traction. It returns progressively as the tyres hook up.
    this._kick = slide ? Math.max(handbrake, this._kick - dt * (0.64-.1*wet)) : 0
    const yawBias = Math.max((tune.slide+.079*wet) * powerSlide, 0.86 * this._kick)
    const target = this._steering * slide * (0.055 + yawBias)
    const catching = slip * target >= 0 && Math.abs(target) < Math.abs(slip)
    const response = catching ? 3.6 - 2 * handbrake : 6.4
    const swing = clamp((target - slip) * response, -2.1, 2.1)
    this._swing = damp(this._swing, swing, 18, dt)

    // Combine steering geometry at parking speeds with a lateral acceleration
    // cap at racing speeds. Carry some of the turn through a countersteer.
    const skid = slide * smooth(0.11, 0.56, Math.abs(slip))
    const memory = 0.24 * skid
    const turn = this._steering * (1 - memory) + clamp(slip / 0.5, -1, 1) * memory
    const downforce=tune.aero*smooth(26,59,speed)*(1-.54*skid)
    const cornerLimit = (tune.grip + 3.5 * skid + 2 * handbrake + downforce)*(1-.125*wet)
    const omega = sign * turn * Math.min(speed / turningRadius, 1.42, cornerLimit / Math.max(1, speed))
    this.lateralAccel = sign * speed * omega
    this.yawRate = omega + this._swing * slide
    this.heading += this.yawRate * dt

    if (!boost) this._empty = false
    this.boosting = !!(boost && throttle && !reverse && !handbrake && !brake && !this._empty && this.boost > 0)
    if (this.boosting) {
      this.boost = Math.max(0, this.boost - dt * 0.30)
      if (!this.boost) this._empty = true
    } else {
      this.boost = Math.min(1, this.boost + dt * (0.035 * slide + 0.24 * skid))
    }

    const drive = reverse ? brake : throttle
    const pedal = reverse ? throttle : brake
    // Low gears are grip limited. As speed rises a fixed power budget
    // takes over. Slip consumes rear tyre capacity during a sustained slide.
    const traction=tune.traction-wet*1.65
    const pull=reverse?6.5*Math.max(0,1-speed/13):Math.min(traction,tune.power/(speed+6))
    const drag = 0.31 + .00076 * speed * speed + (1 - drive) * 1.67
    const scrub = turn * turn * (1.1 + 0.002 * speed * speed)
      + Math.abs(slip) * (0.5 + 0.012 * speed * speed) + .016 * (slip*speed)**2
    const rearBrake = handbrake * (12 - 8 * skid * throttle)
    const thrust = drive * pull + (this.boosting ? 8 * boost : 0)
    const next = clamp(speed + dt * (thrust - drag - scrub - (17.2-2.6*wet)*pedal - rearBrake), 0, 84)
    this.accel = sign * (next - speed) / dt
    this.speed = next

    // As the car stops, align the tyres with the body without rotating in place.
    this.slip = (slip + this._swing * dt) * smooth(0, 2, next)
    this.drift = reverse ? 0 : smooth(6, 13, next) * smooth(0.13, 0.55, Math.abs(this.slip))
    const course = this.heading - this.slip
    this.vx = -sign * next * Math.sin(course)
    this.vz = -sign * next * Math.cos(course)
    this.x += this.vx * dt
    this.z += this.vz * dt

    // Front wheels countersteer into the slide. Rear wheels can spin under power.
    const rack = Math.atan(body.wheelbase * turn / Math.max(turningRadius, speed * speed / cornerLimit))
    this.steerAngle = clamp(rack - this.slip * 0.78, -0.64, 0.64)
    this.wheelSpin = sign * next / axle.radius * (1 + 0.23 * this.drift * throttle) * (1 - handbrake)
    const previousGear = this.gear
    if (reverse) this.gear = -1
    else {
      this.gear = Math.max(1, this.gear)
      while (this.gear < 6 && next > shiftSpeed[this.gear]) this.gear++
      while (this.gear > 1 && next < shiftSpeed[this.gear - 1] * 0.84) this.gear--
    }
    // Drive the exhaust from the powertrain clock. A shift under load
    // ignites residual fuel briefly. Boost produces a steadier blue core.
    this.pulse += dt * (9 + this.rpm * .006)
    this.jet = damp(this.jet, this.boosting ? boost : 0, this.boosting ? 34 : 19, dt)
    const shift = previousGear > 0 && this.gear > previousGear && this.rpm > 5000
    this.overrun = shift ? throttle : Math.max(0, this.overrun - dt * 7.5)
    const engine = (tune.redline-230) * next / (reverse ? 15 : shiftSpeed[this.gear])
    const revs = Math.max(tune.idle + 2050 * drive, engine + 1250 * this.drift * throttle)
    this.rpm = damp(this.rpm, Math.min(tune.redline, revs), 13, dt)
  }
}
