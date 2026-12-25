import { it, expect } from 'vitest'
import { Scene } from 'three'
import { fresh, add, commit } from '../src/gameplay/state'
import { travel, seal, prize, Encounter } from '../src/combat/encounter'
import { validate } from '../src/save/store'
import { expedition } from '../src/world/expedition'
import { Zones } from '../src/world/zones'
import { furnish, improve, season, tomorrow } from '../src/gameplay/life'
import { buyPrice, gather, trade } from '../src/gameplay/guild'
import { store, royal } from '../src/gameplay/guild'
import { specialties } from '../src/gameplay/life'
import { prices } from '../src/config/content'
it('plays the route graph from initial gear to the final crown with no repeated claim', () => {
  const s = fresh(),
    scene = new Scene()
  for (const i of [0, 1, 2, 3, 4, 5, 6, 7]) {
    travel(s, i)
    if (i === 6) for (const symbol of [1, 0, 2]) seal(s, symbol)
    for (let room = 0; room < (i === 2 ? 3 : 1); room++) {
      const e = new Encounter(s),
        art = expedition(s, e, scene)
      art.animate(0)
      s.z = -1.6
      for (let tick = 0; e.hp && tick < 2000; tick++) {
        if (!e.cool) e.act(s, s, 'Cut', 1)
        e.step(s, s, 1 / 60)
        expect(s.hp).toBeGreaterThan(0)
      }
      expect(e.hp).toBe(0)
      art.dispose()
      expect(scene.children).toHaveLength(0)
      if (i === 2 && room < 2) {
        expect(s.journeys[i].cleared).toBe(false)
        s.checkpoint++
      }
    }
    prize(s, i)
    expect(() => prize(s, i)).toThrow()
    validate(s)
    travel(s, -1)
    tomorrow(s)
  }
  expect(s.bag.Crown).toBe(1)
})
it('opens a usable wing, rejects collisions and restores room position', () => {
  const s = fresh(),
    z = new Zones(new Scene())
  s.gold = 300
  s.room = 'home'
  s.z = 1.45
  z.state = s
  improve(s, 'expanded')
  add(s, 'Lamp')
  s.x = 6.61
  s.z = -1.5
  expect(() => furnish(s, 4, 'Lamp', 0)).toThrow()
  s.z = 2.9
  furnish(s, 4, 'Lamp', 1)
  z.restore(validate(s))
  expect(z.player.x).toBe(6.61)
  for (let j = 0; j < 100; j++) z.player.step({ x: 0, z: -1, fast: false }, 0)
  expect(z.player.z).toBeGreaterThan(-1)
}, 30000)
it('covers every weather and season in a full year and prevents shop arbitrage', () => {
  const s = fresh(),
    weather = new Set(),
    seasons = new Set()
  for (let i = 0; i < 120; i++) {
    weather.add(s.weather)
    seasons.add(season(s))
    tomorrow(s)
  }
  expect(weather.size).toBe(6)
  expect(seasons.size).toBe(4)
  for (const k of [...store, ...royal])
    if (specialties.flat().includes(k)) expect(prices[k] * 1.5).toBeLessThan(buyPrice(k))
  s.gold = 0
  expect(() => commit(s, (d) => trade(d, 'Apple', true))).toThrow()
  expect(s.bag.Apple).toBe(3)
})
it('isolates mine depth nodes and checks restoration after depletion', () => {
  const s = fresh()
  travel(s, 1)
  s.equip.Hand = 'Pick'
  for (const n of [1, 2, 3]) {
    s.depth = n
    gather(s, 0, 1)
  }
  expect(s.bag.Iron + s.bag.Copper + s.bag.Goldstone).toBe(3)
  expect(() => gather(s, 0)).toThrow()
  s.minutes += 36
  gather(s, 0, 1)
  expect(s.bag.Goldstone).toBe(2)
})
