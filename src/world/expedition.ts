import * as T from 'three'
import { Batch, bark, oak, cream, random } from './palette'
import { flowers, lantern } from './props'
import { regions } from '../config/content'
import type { Game } from '../gameplay/state'
import type { Encounter } from '../combat/encounter'

export function dispose(root: T.Group) {
  root.traverse((m) => {
    if (m instanceof T.Mesh) {
      m.geometry.dispose()
      m.material.dispose()
    }
  })
  root.clear()
  root.removeFromParent()
}
function landscape(s: Game) {
  const b = new Batch(),
    i = s.region,
    [, color, ground] = regions[i],
    rng = random(50 + i + 13 * s.checkpoint + s.depth)
  const lake = i === 4,
    city = i === 3,
    ice = i === 5,
    rock = i === 1 || i === 7
  b.box(lake ? '#319ea9' : color, 0, -1, 0, 70, 1.3, 70)
  b.box(ground, 0, -0.36, 0, 19, 0.72, 19)
  // A different trail and landmark silhouette for each district.
  const hue = ice
    ? '#b1ccdc'
    : city
      ? '#f7d79e'
      : rock
        ? '#4d4059'
        : i === 2
          ? '#775742'
          : i === 6
            ? '#d9aa77'
            : '#d3b172'
  for (let j = -17; j <= 18; j++) {
    const z = j * 0.5,
      x = Math.sin(z * 0.65 + s.checkpoint) * 0.64
    b.box(hue, x, 0.009, z, city ? 4 : 2.35, 0.018, 0.63)
    for (const sign of [-1, 1]) {
      b.rock(j % 2 ? hue : ground, x + sign * (1.12 + rng() * 0.28), 0.011, z, 0.31, 0.036, 0.41)
      if (j % 3 === 0) b.rock(cream, x + rng() - 0.5, 0.028, z, 0.131, 0.025, 0.073)
    }
  }
  for (const sign of [-1, 1]) {
    for (let n = 0; n < 6; n++) {
      const x = (4.85 + rng() * 2.3) * sign,
        z = -7 + n * 2.8
      if (rock || i === 6) {
        b.rock(color, x, 0.1, z, 0.83, 0.58, 0.86)
        for (let j = -1; j <= 1; j++)
          b.tube(
            i === 7 ? '#d588dd' : '#6bc9c6',
            x + 0.24 * j,
            0.55,
            z,
            0.032,
            0.223,
            0.82 + rng(),
            5,
            -j * 0.29,
          )
      } else if (city) {
        b.box(oak, x, 0.51, z, 2, 0.96, 1.04)
        for (let j = -2; j <= 2; j++) {
          b.box(
            j % 2 ? cream : sign > 0 ? '#ae4143' : '#318577',
            x + j * 0.43,
            1.58,
            z,
            0.434,
            0.08,
            1.36,
            0.16,
          )
          b.rock(j % 2 ? '#db5639' : '#84ad43', x + j * 0.35, 1.09, z + 0.42, 0.145)
        }
      } else {
        b.rock(ice ? cream : color, x, 0.1, z, 0.88, 0.549, 0.76)
        for (let j = 0; j < 4; j++) flowers(b, x + rng() - 0.4, 0.32, z + 0.42)
      }
    }
  }
  if (lake) {
    for (let j = -8; j <= 8; j++)
      for (const side of [-1, 1]) b.box('#52b6b9', side * 8.33, 0.011, j, 2.1, 0.023, 1.02)
  }
  for (let n = 0; n < 120; n++) {
    const x = rng() * 18 - 9,
      z = rng() * 18 - 9
    if (Math.abs(x) < 1.55) continue
    if (city || i === 6) b.box(n % 2 ? '#dcba91' : '#ae876f', x, 0.01, z, 0.85, 0.03, 0.86)
    else if (n % 4 === 0 && !rock) flowers(b, x, 0.04, z)
    else b.rock(n % 3 ? color : cream, x, 0, z, 0.05 + rng() * 0.23, 0.07, 0.16)
  }
  for (let n = 0; n < 60; n++) {
    const a = (n / 60) * Math.PI * 2,
      r = 11.1 + rng() * 3,
      x = Math.sin(a) * r,
      z = Math.cos(a) * r,
      h = (2 + rng() * 4) * (z > 6 ? 0.28 : 1)
    if (lake && n % 3) continue
    if (city || i === 6) {
      b.tube(i === 6 ? '#bb9c82' : cream, x, h / 2, z, 1, 1.25, h, city ? 8 : 5)
      b.tube(rock ? cream : '#8e5746', x, h, z, 1.23, 1.26, 0.32)
      if (city) b.tube(n % 2 ? '#44738f' : '#b54239', x, h + 1, z, 0, 1.43, 2)
    } else if (rock) {
      b.rock(n % 2 ? '#52445d' : color, x, 0, z, 1.8, h, 1.85)
      if (n % 3 === 0)
        b.tube(i === 7 ? '#e687fc' : '#80d5dc', x * 0.86, h * 0.38, z * 0.86, 0.02, 0.48, h * 0.8, 5, 0.3)
    } else {
      b.tube(bark, x, h * 0.31, z, 0.21, 0.36, h * 0.62)
      for (let l = 0; l < 3; l++)
        b.tube(
          ice && l > 0 ? '#e8fbff' : l === 0 ? '#235c52' : l === 1 ? color : '#9bbb47',
          x,
          h * (0.56 + l * 0.19),
          z,
          0.07,
          1.93 - l * 0.39,
          h * 0.58,
          8,
        )
    }
  }
  for (const sign of [-1, 1]) {
    lantern(b, sign * 2, 7.7)
    b.tube(bark, sign * 2.1, 1.9, -8, 0.32, 0.44, 3.8)
    b.tube('#e69d41', sign * 2.1, 3.81, -8, 0.48, 0.48, 0.24)
    b.box(color, sign * 1.62, 2.52, -8, 0.76, 1.88, 0.09)
  }
  b.box(oak, 0, 4.03, -8, 5.8, 0.4, 0.65)
  b.box(cream, 0, 4.28, -8, 6, 0.12, 0.85)
  for (let j = 0; j < 5; j++) b.tube('#f8c369', 0, 3.59, -7.6, 0.4, 0.4, 0.15, 4, j * 0.4)
  return b.mesh()
}
function monster(s: Game, boss: boolean) {
  const b = new Batch(),
    fur = ['#469c6c', '#b65a3c', '#753856', '#dfa348', '#378cc1', '#7896c3', '#b16e38', '#642997'][s.region]
  b.rock(fur, 0, 0.76, 0, 0.86, 0.84, 0.74)
  for (const sign of [-1, 1]) {
    b.rock('#312539', sign * 0.42, 0.22, 0.34, 0.31, 0.23, 0.4)
    b.rock(fur, sign * 0.77, 0.66, 0.18, 0.25, 0.31, 0.29)
    b.tube('#382739', sign * 0.48, 1.45, 0, 0.02, 0.27, 0.83, 5, -sign * 0.38)
    b.rock(cream, sign * 0.25, 0.94, 0.649, 0.148, 0.183, 0.05)
    b.rock('#2c2230', sign * 0.25, 0.94, 0.704, 0.073, 0.116, 0.032)
    if (boss)
      for (let j = 0; j < 3; j++)
        b.rock('#352044', sign * (0.9 + 0.24 * j), 1 + 0.18 * j, -0.31, 0.22, 0.65, 0.18, -sign * 0.49)
  }
  b.rock('#55233c', 0, 0.62, 0.692, 0.19, 0.054, 0.042)
  if (boss) {
    b.tube('#f9ad34', 0, 1.62, 0, 0.4, 0.32, 0.34, 6)
    b.rock('#f44f45', 0, 1.62, 0.345, 0.1)
  }
  return b.mesh()
}
export function expedition(s: Game, e: Encounter, scene: T.Scene) {
  const root = new T.Group()
  const foe = monster(s, e.boss)
  const ring = new T.Mesh(
    new T.RingGeometry(0.88, 1, 44),
    new T.MeshBasicMaterial({ color: '#ff4027', side: T.DoubleSide, transparent: true, opacity: 0.88 }),
  )
  ring.rotation.x = -Math.PI / 2
  root.add(landscape(s), foe, ring)
  scene.add(root)
  return {
    dispose: () => dispose(root),
    animate(t: number) {
      foe.visible = e.hp > 0
      foe.position.set(e.x, 0.07 + 0.085 * Math.sin(t * 5), e.z)
      foe.rotation.y = Math.atan2(s.x - e.x, s.z - e.z)
      foe.scale.setScalar(e.boss ? 1.43 : 1)
      foe.material.color.set(e.flash ? '#ff6a43' : e.freeze ? '#63e9ff' : '#fff')
      ring.visible = e.mode === 'Windup'
      ring.position.set(e.target.x, 0.12, e.target.z)
      ring.scale.setScalar(e.radius)
    },
  }
}
