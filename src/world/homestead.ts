import { locationOf } from './decor'
import * as T from 'three'
import { Batch, bark, oak, cream } from './palette'
import { dispose } from './expedition'
import type { Game } from '../gameplay/state'
import { sources, nodeIndex, now } from '../gameplay/guild'
import { distance } from './plan'
import { season } from '../gameplay/life'
export const spots = [
  { x: -1.43, z: 1.25 },
  { x: -6, z: 2.6 },
  { x: 0.8, z: 5.8 },
  { x: -5.74, z: 8 },
]
export const wild = [
  { x: -2, z: 4 },
  { x: 3, z: 3 },
  { x: 4, z: -4 },
]
export const nearby = (s: Game) => (s.region < 0 ? spots : wild).findIndex((p) => distance(p, s) < 2.4)
function animal(k: number, rare: boolean) {
  const b = new Batch(),
    skin = rare ? '#edb13b' : [cream, '#ede1cb', '#fff8e2', '#ce9666', '#955039'][k],
    leg = k === 0 ? '#d68728' : bark
  b.rock(skin, 0, 0.63, 0, 0.454, 0.416, 0.615)
  b.rock(k === 2 ? bark : skin, 0, 1, 0.442, 0.346, 0.342, 0.342)
  for (const f of [-1, 1]) {
    b.rock(bark, f * 0.159, 1.061, 0.733, 0.044)
    if (k > 0)
      b.tube(
        k === 3 ? cream : leg,
        f * 0.21,
        1.332,
        0.381,
        0.012,
        0.099,
        k === 3 ? 0.511 : 0.222,
        5,
        -0.35 * f,
      )
    for (const j of [-1, 1]) b.tube(leg, f * 0.216, 0.24, j * 0.323, 0.078, 0.071, 0.476)
    if (k === 1) b.rock(bark, f * 0.36, 0.743, 0.072, 0.132, 0.222, 0.21)
  }
  if (k === 0) b.rock('#d93730', 0, 1.33, 0.46, 0.12, 0.16, 0.19)
  b.rock(k === 0 ? '#ffb031' : '#db9983', 0, 0.946, 0.768, 0.175, 0.109, 0.102)
  return b.mesh()
}
export function homestead(scene: T.Scene, s: Game) {
  const root = new T.Group(),
    critters: T.Mesh[] = []
  let token = ''
  function rebuild() {
    dispose(root)
    scene.add(root)
    critters.length = 0
    const b = new Batch()
    if (!s.room) {
      const nodes = sources(s)
      for (const [i, p] of (s.region < 0 ? spots : wild).entries()) {
        if (s.nodes[nodeIndex(s, i)].ready > now(s)) continue
        const { x, z } = p,
          k = nodes[i]
        b.tube('#fdd45c', x, 0.035, z, 0.48, 0.48, 0.013, 12)
        for (let j = -1; j < 2; j++) {
          if (k === 'Wood') b.box(oak, x + j * 0.21, 0.177, z, 0.199, 0.241, 0.712, 0, 0.24)
          else if (['Herb', 'Apple', 'Mushroom', 'Lotus'].includes(k))
            b.rock(j ? '#45914a' : '#ce4542', x + j * 0.18, 0.294, z, 0.15, 0.315, 0.173, -j * 0.52)
          else
            b.tube(
              k === 'Stone' ? '#817780' : '#7bd3e6',
              x + 0.16 * j,
              0.357,
              z,
              0.02,
              0.223,
              0.67,
              5,
              -j * 0.35,
            )
        }
        b.rock('#ffe88a', x, 1.01, z, 0.105, 0.178, 0.105)
      }
      if (s.region === -1) {
        s.plots.forEach((p, i) => {
          const x = -13.46 + (i % 2) * 1.06,
            z = -7.25 + Math.floor(i / 2) * 1.29
          b.box(!p.tilled ? '#997247' : p.wet ? '#663932' : '#b86336', x, 0.09, z, 0.987, 0.06, 1.17)
          if (p.crop < 0) return
          const r = 0.069 + p.stage * 0.081
          b.rock([cream, '#cb3928', '#eb9234', '#a2cb48'][p.crop], x, 0.15 + r * 0.7, z, r, r, r)
          for (const j of [-1, 1])
            b.rock('#7cbc38', x + j * r * 0.7, 0.18 + r * 1.5, z, r * 0.51, r, 0.082, -j * 0.55)
        })
        s.herd.forEach((a, i) => {
          if (a.species < 0) return
          const m = animal(a.species, a.rare)
          m.position.set(-21 + (i % 3) * 1.48, 0, -16 + Math.floor(i / 3) * 2)
          m.scale.setScalar(a.species === 0 ? 0.59 : a.species === 4 ? 1.11 : 0.91)
          critters.push(m)
          root.add(m)
        })
        if (season(s) > 1)
          for (let j = 0; j < 150; j++)
            b.rock(
              season(s) === 3 ? cream : '#d87733',
              Math.sin(j * 5) * 20,
              0.032,
              Math.cos(j * 12) * 19,
              0.18,
              0.022,
              0.1,
            )
      }
    } else if (s.room === 'home') {
      s.decor.forEach(({ item, rotation }, i) => {
        if (!item) return
        const { x, z } = locationOf(i),
          a = (rotation * Math.PI) / 2
        if (item === 'Lamp') {
          b.tube(bark, x, 0.6, z, 0.074, 0.138, 1.2)
          b.tube('#ffc340', x, 1.22, z, 0.19, 0.416, 0.43)
          b.rock(cream, x, 1.38, z, 0.17)
        } else {
          b.box(oak, x, 0.58, z, 0.71, 0.14, 0.71)
          b.box(bark, x - 0.31 * Math.sin(a), 0.97, z - 0.31 * Math.cos(a), 0.647, 0.74, 0.107, 0, a)
          b.tube(bark, x, 0.27, z, 0.129, 0.222, 0.54)
        }
      })
    }
    root.add(b.mesh())
  }
  return (t: number, dirty = false) => {
    const next = [
      s.room,
      s.region,
      s.depth,
      season(s),
      ...sources(s).map((_, i) => Number(s.nodes[nodeIndex(s, i)].ready > now(s))),
    ].join('/')
    if (dirty || token !== next) {
      rebuild()
      token = next
    }
    critters.forEach((m, i) => {
      m.rotation.y = Math.sin(t * 0.82 + i)
      m.rotation.x = 0.12 * Math.sin(t * 3 + i)
      m.position.y = 0.039 * Math.abs(Math.sin(t * 2 + i))
    })
  }
}
