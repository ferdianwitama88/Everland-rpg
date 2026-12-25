import { expect, it } from 'vitest'
import { fresh } from '../src/gameplay/state'
import { Encounter, travel, prize, seal } from '../src/combat/encounter'
it('requires range, charges mana, dodges telegraphs, prevents repeated loot', () => {
  const s = fresh()
  travel(s, 0)
  const e = new Encounter(s)
  expect(() => e.act(s, s, 'Cut')).toThrow()
  s.z = -2
  e.step(s, s, 0.1)
  expect(e.mode).toBe('Alert')
  e.step(s, s, 0.5)
  expect(e.mode).toBe('Windup')
  e.step(s, s, 0.7)
  e.act(s, s, 'Dodge')
  expect(e.step(s, s, 0.31)).toBe('Miss')
  e.step(s, s, 0.5)
  e.act(s, s, 'Cast', 1)
  expect(s.mana).toBe(50)
  expect(() => e.act(s, s, 'Cut')).toThrow()
  e.step(s, s, 1)
  e.act(s, s, 'Heavy')
  expect(s.bag.Jelly).toBe(1)
  e.step(s, s, 1)
  expect(() => e.act(s, s, 'Heavy')).toThrow()
  prize(s, 0)
  expect(() => prize(s, 0)).toThrow()
})
it('locks the realm and requires the sequence before the oracle wakes', () => {
  const s = fresh()
  expect(() => travel(s, 7)).toThrow()
  s.journeys[5].cleared = true
  travel(s, 6)
  expect(new Encounter(s).hp).toBe(0)
  for (const n of [0, 1, 0, 2]) seal(s, n)
  expect(new Encounter(s).hp).toBeGreaterThan(0)
})
import { trades, items } from '../src/config/content'
import { add, commit, level, xp } from '../src/gameplay/state'
import { promote, trials, recipes, craft, sellPrice, buyPrice, gather, trade } from '../src/gameplay/guild'
it('caps all jobs and awards titles once', () => {
  const s = fresh()
  for (const t of trades) {
    expect(() => promote(s, t)).toThrow()
    xp(s, t, 12000)
    add(s, trials[t])
    for (let j = 0; j < 4; j++) promote(s, t)
    expect(level(s, t)).toBe(100)
    expect(() => promote(s, t)).toThrow()
  }
  for (const k of items) expect(sellPrice(s, k)).toBeLessThan(buyPrice(k))
})
it('keeps stock, materials and durability consistent', () => {
  const s = fresh()
  s.room = 'forge'
  add(s, 'Copper', 2)
  expect(() => commit(s, (d) => craft(d, recipes[5]))).toThrow()
  expect(s.bag.Copper).toBe(2)
  gather(s, 2, 1)
  expect(s.bag.Stone).toBe(0)
  gather(s, 2, 1)
  expect(() => gather(s, 2)).toThrow()
  s.minutes += 36
  craft(s, recipes[5])
  expect(s.bag.Ingot).toBe(1)
  for (let i = 0; i < 12; i++) trade(s, 'Seed', true)
  expect(() => trade(s, 'Seed', true)).toThrow()
})
import { advance, specialize } from '../src/gameplay/contracts'
it('requires delivery, rejects duplicate contracts and mutually exclusive specialties', () => {
  const s = fresh()
  advance(s, 0)
  expect(() => advance(s, 0)).toThrow()
  add(s, 'Herb', 2)
  advance(s, 0)
  advance(s, 0)
  expect(s.gold).toBe(158)
  expect(() => advance(s, 0)).toThrow()
  xp(s, 'Explorer', 250)
  promote(s, 'Explorer')
  specialize(s, 'Explorer', 2)
  expect(() => specialize(s, 'Explorer', 1)).toThrow()
  xp(s, 'Explorer', 100)
  expect(s.gold).toBe(183)
})
