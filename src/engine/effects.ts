import * as T from 'three'
import type { Game } from '../gameplay/state'
import { Batch, oak } from '../world/palette'
import { dispose } from '../world/expedition'
import { rainy } from '../gameplay/life'
import type { Encounter } from '../combat/encounter'
export function effects(
  scene: T.Scene,
  hero: T.Group,
  s: Game,
  sun: T.DirectionalLight,
  ambient: T.HemisphereLight,
) {
  const gear = new T.Group(),
    positions = new Float32Array(450)
  for (let i = 0; i < 450; i++) positions[i] = Math.random() * 19 - 9.5
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(positions, 3))
  const flakes = new T.Points(
    g,
    new T.PointsMaterial({ color: 0xe8ffff, size: 0.067, transparent: true, opacity: 0.81 }),
  )
  scene.add(flakes)
  const shirt: number[] = []
  const mesh = hero.getObjectByName('Rowan') as T.Mesh | undefined
  const c = mesh?.geometry?.getAttribute('color')
  if (c)
    for (let i = 0; i < c.count; i++)
      if (c.getX(i) < 0.016 && Math.abs(c.getY(i) - 0.255) < 0.025 && Math.abs(c.getZ(i) - 0.22) < 0.03)
        shirt.push(i)
  let signature = ''
  function equip() {
    const next = s.outfit + JSON.stringify(s.equip)
    if (next === signature) return
    signature = next
    if (c) {
      const color = new T.Color(['#168980', '#d37b2e', '#934776', '#4376bc'][s.outfit])
      for (const i of shirt) c.setXYZ(i, color.r, color.g, color.b)
      c.needsUpdate = true
    }
    dispose(gear)
    hero.add(gear)
    const b = new Batch(),
      k = s.equip.Hand
    if (k) {
      b.tube(oak, 0.465, 0.78, 0.31, 0.033, 0.046, 0.91, 6)
      if (k === 'Sword' || k === 'Blade' || k === 'Sabre') {
        b.tube(k === 'Blade' ? '#e8a9ff' : '#d6edff', 0.465, 1.1, 0.31, 0.02, 0.104, 0.82, 4)
        b.box('#edaf42', 0.465, 0.71, 0.31, 0.321, 0.067, 0.086)
      } else if (k === 'Staff' || k === 'Rod') b.rock('#5cdeff', 0.465, 1.29, 0.31, 0.11, 0.19, 0.113)
      else b.box('#989aaa', 0.465, 1.18, 0.31, 0.08, k === 'Axe' ? 0.22 : 0.092, 0.39)
    }
    if (s.equip.Head) b.tube('#f8c139', 0, 2.044, 0, 0.411, 0.38, 0.22, 8)
    if (s.equip.Shield) b.rock('#7091a2', -0.45, 0.72, 0.25, 0.33, 0.42, 0.1)
    if (k || s.equip.Head || s.equip.Shield) gear.add(b.mesh())
  }
  return (dt: number, e: Encounter) => {
    equip()
    gear.rotation.x = e.cool > 0 ? Math.sin(Math.min(1, e.cool / 0.35) * Math.PI) * 0.86 : 0
    gear.rotation.z = e.guard ? -0.28 : 0
    const light = 0.5 + 0.5 * Math.cos(((s.minutes - 760) * Math.PI) / 720)
    const target = s.room ? 1.41 : (0.36 + 1.69 * light) * (rainy(s) ? 0.6 : 1)
    sun.intensity = T.MathUtils.damp(sun.intensity, target, 3, dt)
    sun.color.set(s.minutes > 1040 || s.minutes < 360 ? '#a7bfff' : s.minutes > 925 ? '#ffb886' : '#fff0ce')
    ambient.intensity = s.room ? 1.56 : 1.01 + light * 0.82
    if (scene.fog instanceof T.Fog)
      scene.fog.far = T.MathUtils.damp(scene.fog.far, s.weather === 4 ? 48 : 67, 2, dt)
    flakes.visible = !s.room && (rainy(s) || s.weather === 5)
    if (flakes.visible) {
      flakes.position.copy(hero.position)
      flakes.material.size = s.weather === 5 ? 0.115 : 0.054
      for (let i = 1; i < 450; i += 3) {
        positions[i] -= dt * (s.weather === 5 ? 1.6 : 8)
        if (positions[i] < 0) positions[i] += 10
      }
      g.attributes.position.needsUpdate = true
    }
  }
}
