import type { Game } from '../gameplay/state'
import { footprint } from './decor'
import * as T from 'three'
import { residents } from '../entities/residents'
import { blocks, Traveller } from '../core/motion'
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
  state?: Game
  region = -1
  restore(s: { x: number; z: number; room: string; region: number }) {
    if (this.current) {
      Object.assign(this.player, threshold)
      this.cross()
    }
    this.region = s.region
    if (s.region >= 0) {
      this.outside.removeFromParent()
      this.player = new Traveller([], 'wild')
      if (!blocks(s, [], 'wild')) Object.assign(this.player, { x: s.x, z: s.z })
      return
    }
    this.scene.add(this.outside)
    this.player = new Traveller(this.village.solids)
    const building = buildings.find((b) => b.id === s.room)
    if (building) {
      Object.assign(this.player, door(building))
      this.cross()
    }
    if (
      !blocks(
        s,
        this.room?.solids ?? this.village.solids,
        this.current?.id === 'home' && this.state?.expanded ? 'suite' : !!this.current,
      )
    )
      Object.assign(this.player, { x: s.x, z: s.z })
  }
  get action() {
    if (this.region >= 0) return undefined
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
      const suite = target.id === 'home' && !!this.state?.expanded
      const room = interior(target, suite)
      if (target.id === 'home')
        this.state?.decor.forEach((d, i) => {
          if (d.item) room.solids.push(footprint(i))
        })
      this.greet = residents(room.root, room.solids, target)
      this.current = target
      this.room = room
      this.outside.removeFromParent()
      this.scene.add(room.root)
      this.player = Object.assign(new Traveller(room.solids, suite ? 'suite' : true), landing, {
        heading: Math.PI,
      })
    }
    return true
  }
  animate(time: number, dt: number, position: T.Vector3, camera: T.Camera, yaw: number) {
    if (this.region >= 0) {
      this.speaker = undefined
      return
    }
    this.speaker = this.greet(time, dt, this.player, this.state)
    if (this.room) this.room.animate(time, yaw)
    else this.village.animate(time, dt, position, camera)
  }
}
