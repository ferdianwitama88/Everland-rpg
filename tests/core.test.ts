import { it, expect } from 'vitest'
import { Clock, Traveller, blocks } from '../src/core/motion'
import { tune as t } from '../src/config/tuning'
const right = { x: 1, z: 0, fast: false }
it('preserves travel distance at 30, 60, 120 Hz and diagonally', () => {
  for (const rate of [30, 60, 120])
    for (const z of [0, 1]) {
      const clock = new Clock(),
        p = new Traveller([])
      for (let i = 0; i < rate; i++) clock.advance(1 / rate, () => p.step({ ...right, x: -1, z }, 0))
      expect(Math.hypot(p.x, p.z)).toBeCloseTo(t.walk)
    }
})
it('caps suspended frames', () => {
  let n = 0
  new Clock().advance(30, () => n++)
  expect(n).toBe(6)
})
it('turns controls with the view and sprints', () => {
  const p = new Traveller([])
  p.step({ ...right, fast: true }, Math.PI / 2)
  expect(p.z).toBeCloseTo(-t.sprint / 60)
  expect(p.gait).toBe('Sprint')
})
it('slides alongside a wall and stops against it', () => {
  const p = new Traveller([{ x: 1, z: 0, w: 0.5, d: 10 }])
  for (let i = 0; i < 40; i++) p.step({ ...right, z: 1 }, 0)
  expect(p.x).toBeLessThan(0.45)
  expect(p.z).toBeGreaterThan(1)
  for (let i = 0; i < 4; i++) p.step(right, 0)
  expect(p.gait).toBe('Idle')
})
it('allows crossing only at the bridge, confines player to the map', () => {
  expect(blocks({ x: t.riverX, z: 0 }, [])).toBe(true)
  const p = new Traveller([])
  p.z = t.bridgeZ
  for (let i = 0; i < 300; i++) p.step({ ...right, fast: true }, 0)
  expect(p.x).toBeGreaterThan(14)
  expect(p.x).toBeLessThanOrEqual(t.bounds)
})

import { readFileSync } from 'node:fs'
import { Scene } from 'three'

it('ships a skinned GLB with all movement clips', () => {
  const glb = readFileSync('public/assets/rowan.glb')
  expect(glb.toString('ascii', 0, 4)).toBe('glTF')
  expect(glb.readUInt32LE(8)).toBe(glb.length)
  const json = JSON.parse(glb.toString('utf8', 20, 20 + glb.readUInt32LE(12)))
  expect(json.skins[0].joints.length).toBeGreaterThanOrEqual(6)
  expect(json.animations.map((a: { name: string }) => a.name).sort()).toEqual(['Idle', 'Sprint', 'Walk'])
})
it('matches the authored village to the route from spawn across the bridge', () => {
  const { solids } = new Zones(new Scene()).village
  const p = new Traveller(solids)
  expect(blocks(p, solids)).toBe(false)
  for (let i = 0; i < 45; i++) p.step({ x: 0, z: 1, fast: false }, 0)
  for (let i = 0; i < 185; i++) p.step(right, 0)
  expect(p.x).toBeGreaterThan(10)
  expect(blocks({ x: -4.55, z: -5.16 }, solids)).toBe(true)
  expect(blocks({ x: 2.03, z: 0.57 }, solids)).toBe(true)
}, 20000)

import { areas, buildings, door, roadDistance, bridges } from '../src/world/plan'
import type { Point } from '../src/core/motion'
function flood(allowed: (p: Point) => boolean) {
  const open = [{ x: 0, z: 0 }],
    seen = new Set<string>(['0,0'])
  for (let i = 0; i < open.length; i++)
    for (const [dx, dz] of [
      [0.25, 0],
      [-0.25, 0],
      [0, 0.25],
      [0, -0.25],
    ]) {
      const x = open[i].x + dx,
        z = open[i].z + dz,
        key = x + ',' + z
      if (!seen.has(key) && allowed({ x, z })) {
        seen.add(key)
        open.push({ x, z })
      }
    }
  return (p: Point) => seen.has(Math.round(p.x * 4) / 4 + ',' + Math.round(p.z * 4) / 4)
}
it('connects every entrance by road and each outdoor district by foot', () => {
  const { solids } = new Zones(new Scene()).village
  const free = (p: Point) => !blocks(p, solids)
  const route = flood(
    (p) =>
      free(p) &&
      (roadDistance(p.x, p.z) < 0 ||
        (Math.abs(p.x - t.riverX) < 3 && bridges.some((z) => Math.abs(z - p.z) < 1))),
  )
  for (const b of buildings) {
    expect(free(door(b)), b.id).toBe(true)
    expect(route(door(b)), b.id).toBe(true)
  }
  const walk = flood(free)
  for (const a of areas) expect(walk(a), a.name).toBe(true)
  for (const z of bridges) expect(route({ x: t.riverX, z })).toBe(true)
  expect(free(t.pond)).toBe(false)
}, 30000)

import { Zones } from '../src/world/zones'
import { threshold } from '../src/world/room'
it('round-trips all buildings twice without orphan rooms or blocked exits', () => {
  const scene = new Scene(),
    world = new Zones(scene)
  const outside = scene.children[0]
  expect(world.cross()).toBe(false)
  for (let i = 0; i < 2; i++)
    for (const site of buildings) {
      Object.assign(world.player, door(site))
      expect(world.cross(), site.id).toBe(true)
      expect(world.current?.id).toBe(site.id)
      expect(scene.children.length).toBe(1)
      expect(world.cross()).toBe(false)
      const room = scene.children[0]
      let released = 0,
        count = 0
      room.traverse((obj) => {
        if ('geometry' in obj && obj.geometry instanceof BufferGeometry) {
          count++
          obj.geometry.addEventListener('dispose', () => released++)
        }
      })
      for (let j = 0; j < 29; j++) world.player.step({ x: 0, z: 1, fast: false }, 0)
      expect(world.player.z).toBeCloseTo(threshold.z, 0)
      expect(world.cross()).toBe(true)
      expect(count).toBeGreaterThan(1)
      expect(released).toBe(count)
      expect(room.children).toHaveLength(0)
      expect(scene.children[0] === outside).toBe(true)
      expect(blocks(world.player, world.village.solids)).toBe(false)
      expect(world.player.x).toBe(site.x)
    }
}, 45000)
import { BufferGeometry } from 'three'

import { OrthographicCamera, Vector3 } from 'three'
it('greets the newcomer and clears exterior greetings indoors', () => {
  const zones = new Zones(new Scene()),
    cam = new OrthographicCamera()
  const greet = () => {
    const { x, z } = zones.player
    zones.animate(1, 1 / 60, new Vector3(x, 0, z), cam, 0)
    return zones.speaker?.name
  }
  expect(greet()).toBe('Mira')
  Object.assign(zones.player, door(buildings[0]))
  expect(zones.cross()).toBe(true)
  expect(greet()).toBeUndefined()
  Object.assign(zones.player, threshold)
  zones.cross()
  const inn = buildings.find((b) => b.id === 'inn')!
  Object.assign(zones.player, door(inn))
  zones.cross()
  zones.player.z = 0.1
  expect(greet()).toBe('Basil')
}, 30000)
