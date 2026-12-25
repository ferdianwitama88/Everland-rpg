import { tune as t } from '../config/tuning'

export type Point = { x: number; z: number }
export type Box = Point & { w: number; d: number }
export type Command = Point & { fast: boolean }
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(x, b))
export function blocks({ x, z }: Point, boxes: Box[], indoors: boolean | 'wild' | 'suite' = false) {
  if (indoors === 'wild') {
    if (Math.max(Math.abs(x), Math.abs(z)) > 8.7) return true
  } else if (indoors) {
    if (x < -4.58 || x > (indoors === 'suite' ? 8.6 : 4.58) || Math.abs(z) > 3.52) return true
  } else {
    if (Math.max(Math.abs(x), Math.abs(z)) > t.bounds) return true
    if (
      Math.abs(x - t.riverX) < t.riverWidth / 2 + t.radius &&
      Math.min(Math.abs(z - t.bridgeZ), Math.abs(z - t.northBridge)) > t.bridgeWidth / 2 - t.radius - 0.13
    )
      return true
    if (Math.hypot(x - t.pond.x, z - t.pond.z) < t.pond.r + t.radius) return true
  }
  return boxes.some((b) => {
    const dx = Math.max(0, Math.abs(x - b.x) - b.w / 2)
    const dz = Math.max(0, Math.abs(z - b.z) - b.d / 2)
    return dx * dx + dz * dz < t.radius * t.radius
  })
}
export class Traveller {
  x = 0
  z = 0
  heading = t.yaw as number
  gait = 'Idle'
  constructor(
    private boxes: Box[],
    private indoors: boolean | 'wild' | 'suite' = false,
  ) {}
  step({ x, z, fast }: Command, yaw: number, speed = 1) {
    const scale = (speed * ((fast ? t.sprint : t.walk) * t.step)) / Math.max(1, Math.hypot(x, z))
    const dx = (x * Math.cos(yaw) + z * Math.sin(yaw)) * scale
    const dz = (z * Math.cos(yaw) - x * Math.sin(yaw)) * scale
    const beforeX = this.x,
      beforeZ = this.z
    if (!blocks({ x: this.x + dx, z: this.z }, this.boxes, this.indoors)) this.x += dx
    if (!blocks({ x: this.x, z: this.z + dz }, this.boxes, this.indoors)) this.z += dz
    if (Math.hypot(this.x - beforeX, this.z - beforeZ) < 0.00001) {
      this.gait = 'Idle'
      return
    }
    this.heading = Math.atan2(dx, dz)
    this.gait = fast ? 'Sprint' : 'Walk'
  }
}
export class Clock {
  private left = 0
  advance(seconds: number, update: () => void) {
    this.left += clamp(seconds, 0, t.maxFrame)
    while (this.left + 1e-10 >= t.step) {
      update()
      this.left -= t.step
    }
  }
}
