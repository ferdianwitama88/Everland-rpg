import * as T from 'three'
import { residents } from '../entities/residents'
import { Traveller } from '../core/motion'
import { buildings, door, distance, type Building } from './plan'
import { village } from './village'
import { interior, landing, threshold } from './room'

export class Zones {
  private outside = new T.Scene()
  readonly village = village(this.outside)
  private neighbours = residents(this.outside, this.village.solids)
  private greet = this.neighbours
  speaker?: { name: string; line: string }
  private room?: ReturnType<typeof interior>
  current?: Building
  player = new Traveller(this.village.solids)
  constructor(private scene: T.Scene) {
    scene.add(this.outside)
  }
  get action() {
    if (this.current) return distance(this.player, threshold) < 1.28 ? 'Leave' : undefined
    return buildings.find((b) => distance(this.player, door(b)) < 1.58)
  }
  cross() {
    const target = this.action
    if (!target) return false
    if (target === 'Leave') {
      const spawn = door(this.current!)
      this.greet = this.neighbours
      this.room!.dispose()
      this.room = undefined
      this.current = undefined
      this.scene.add(this.outside)
      this.player = Object.assign(new Traveller(this.village.solids), spawn, { heading: 0 })
    } else {
      const room = interior(target)
      this.greet = residents(room.root, room.solids, target)
      this.current = target
      this.room = room
      this.outside.removeFromParent()
      this.scene.add(room.root)
      this.player = Object.assign(new Traveller(room.solids, true), landing, { heading: Math.PI })
    }
    return true
  }
  animate(time: number, dt: number, position: T.Vector3, camera: T.Camera, yaw: number) {
    this.speaker = this.greet(time, dt, this.player)
    if (this.room) this.room.animate(time, yaw)
    else this.village.animate(time, dt, position, camera)
  }
}
