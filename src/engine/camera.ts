import { MathUtils, OrthographicCamera, Vector3 } from 'three'
import { tune } from '../config/tuning'
import { clamp } from '../core/motion'
export class CameraRig {
  readonly camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  private outside?: { yaw: number; zoom: number }
  switchZone(inside: boolean, x: number, z: number) {
    if (inside) {
      this.outside = { yaw: this.desired, zoom: this.zoom }
      this.desired = 0.19
      this.zoom = 1.25
    } else if (this.outside) {
      this.desired = this.outside.yaw
      this.zoom = this.outside.zoom
      this.outside = undefined
    }
    this.yaw = this.desired
    this.camera.zoom = this.zoom
    this.target.set(x, 0.96, z)
  }
  private target = new Vector3(0, 0.96, 0)
  yaw: number = tune.yaw
  desired = this.yaw
  zoom = 1
  resize(w: number, h: number) {
    const aspect = w / h
    const height = clamp(22 / aspect, 11.85, 17.75)
    this.camera.top = height / 2
    this.camera.bottom = -height / 2
    this.camera.right = (height * aspect) / 2
    this.camera.left = -this.camera.right
    this.camera.updateProjectionMatrix()
  }
  reset() {
    this.desired = tune.yaw + Math.round((this.yaw - tune.yaw) / (2 * Math.PI)) * 2 * Math.PI
    this.zoom = 1
  }
  magnify(factor: number) {
    this.zoom = clamp(this.zoom * factor, tune.zoomMin, tune.zoomMax)
  }
  update(p: Vector3, dt: number) {
    this.yaw = MathUtils.damp(this.yaw, this.desired, 11, dt)
    const cam = this.camera
    this.target.x = MathUtils.damp(this.target.x, p.x, tune.follow, dt)
    this.target.z = MathUtils.damp(this.target.z, p.z, tune.follow, dt)
    cam.position.setFromSphericalCoords(36, Math.PI / 2 - tune.elevation, this.yaw).add(this.target)
    cam.lookAt(this.target)
    cam.zoom = MathUtils.damp(cam.zoom, this.zoom, 12, dt)
    cam.updateProjectionMatrix()
  }
}
