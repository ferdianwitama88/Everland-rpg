import { tune } from '../config/tuning'
import type { Point, Box } from '../core/motion'

export const buildings = [
  { id: 'home', name: 'Your cottage', x: -4.556, z: -5.16, color: '#df5330' },
  { id: 'barn', name: 'Clover Barn', x: -19, z: -5.2, color: '#535c77' },
  { id: 'store', name: 'General Store', x: 10.84, z: -5.44, color: '#209488' },
  { id: 'inn', name: 'Rosehip Kitchen', x: 19.5, z: -5.44, color: '#bf405a' },
  { id: 'hall', name: 'Town Hall', x: -0.85, z: -17, color: '#2f76a0' },
  { id: 'clinic', name: 'Meadow Clinic', x: -10, z: -17, color: '#57a56a' },
  { id: 'guild', name: 'Adventurer Guild', x: 10.9, z: -17, color: '#6a4994' },
  { id: 'forge', name: 'Blacksmith', x: 19.5, z: -17, color: '#46556c' },
  { id: 'cabin', name: 'Pip’s cottage', x: -5.5, z: 10, color: '#87a03b' },
  { id: 'lodge', name: 'Iris’s lodge', x: 10.8, z: 10, color: '#d78126' },
] as const
export type Building = (typeof buildings)[number]
export const door = (b: Building) => ({ x: b.x, z: b.z + 3.25 })
export const bridges = [tune.bridgeZ, tune.northBridge]
export const roads: Box[] = []
function lane(x: number, z: number, u: number, v: number, width = 2.2) {
  roads.push({ x: (x + u) / 2, z: (z + v) / 2, w: Math.abs(u - x) + width, d: Math.abs(v - z) + width })
}
for (const z of bridges) {
  lane(-20, z, 1.65, z, 2.72)
  lane(8.36, z, 21, z, 2.72)
}
lane(0, -13, 0, 17)
lane(-15.28, -12, -15.28, 6, 1.65)
lane(15.3, -11, 15.3, 15)
lane(-10, 15, 20, 15)
lane(-4.55, -0.66, 0, -0.66, 1.9)
for (const b of buildings) {
  const z = b.z < -12 ? tune.northBridge : b.z < 0 ? tune.bridgeZ : 15
  lane(b.x, b.z + 2.74, b.x, z, 1.85)
}
export const areas = [
  { name: 'Kitchen garden', x: -11.6, z: -4.8 },
  { name: 'Clover paddock', x: -19, z: -11.7 },
  { name: 'Lily Pond', x: -9.6, z: 12 },
  { name: 'Market Lane', x: 15.3, z: 6.5 },
  { name: 'Festival Green', x: 17.7, z: 17.1 },
]
export const distance = (p: Point, q: Point) => Math.hypot(p.x - q.x, p.z - q.z)
export const proximity = (p: Point, box: Box) =>
  Math.max(Math.abs(p.x - box.x) - box.w / 2, Math.abs(p.z - box.z) - box.d / 2)
export const roadDistance = (x: number, z: number) =>
  roads.reduce((d, b) => Math.min(d, proximity({ x, z }, b)), Infinity)
