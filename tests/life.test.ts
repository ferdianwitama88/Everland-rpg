import { expect, it } from 'vitest'
import { fresh, add, commit, use, stats, take } from '../src/gameplay/state'
import { validate } from '../src/save/store'
it('prevents removal of equipped gear and partial swaps', () => {
  const s = fresh()
  expect(stats(s).attack).toBe(15)
  expect(() => take(s, 'Sword')).toThrow()
  use(s, 'Sword')
  expect(stats(s).attack).toBe(5)
  expect(() =>
    commit(s, (d) => {
      take(d, 'Sword')
      add(d, 'Herb', 100)
    }),
  ).toThrow()
  expect(s.bag.Sword).toBe(1)
})
it('migrates prior settings and rejects corrupted inventory', () => {
  const s = fresh()
  const { ambience, ...prior } = s
  expect(validate({ ...prior, version: 1 }).ambience).toBe(ambience)
  s.bag.Sword = 0
  expect(() => validate(s)).toThrow()
  s.bag.Sword = 1
  s.bag.Apple = -1
  expect(() => validate(s)).toThrow()
})
import { farm, tomorrow, adopt, tend, improve, furnish, timeStep, social } from '../src/gameplay/life'
it('grows only watered seasonal plants and rewards care', () => {
  const s = fresh()
  farm(s, 0)
  farm(s, 0)
  tomorrow(s)
  expect(s.plots[0].stage).toBe(0)
  add(s, 'Manure')
  farm(s, 0, true)
  for (let i = 0; i < 3; i++) {
    if (!s.plots[0].wet) farm(s, 0)
    tomorrow(s)
  }
  farm(s, 0)
  expect(s.bag.Prime).toBe(1)
  expect(s.bag.Turnip).toBe(2)
  s.day = 30
  farm(s, 1)
  farm(s, 1)
  s.plots[1].wet = true
  tomorrow(s)
  expect(s.plots[1].stage).toBe(0)
})
it('supports five species, breeding and one-time barn costs', () => {
  const s = fresh()
  s.gold = 700
  improve(s, 'barn')
  expect(() => improve(s, 'barn')).toThrow()
  for (let i = 0; i < 5; i++) adopt(s, i)
  adopt(s, 0)
  add(s, 'Feed', 30)
  for (let d = 0; d < 3; d++) {
    for (let i = 0; i < 6; i++) {
      if (s.herd[i].ready) tend(s, i)
      tend(s, i)
      tend(s, i)
    }
    tomorrow(s)
  }
  adopt(s, 0, true)
  expect(s.herd[6].species).toBe(0)
  expect(s.bag.Wool).toBe(2)
})
it('settles stock once per day, prevents overlapping furniture and duplicate gifts', () => {
  const s = fresh()
  s.market = 1
  s.shopLevel = 1
  s.stock.Herb = 2
  s.minutes = 1439
  timeStep(s, 1)
  const g = s.gold
  timeStep(s, 1)
  expect(g).toBeGreaterThan(120)
  expect(s.gold).toBe(g)
  add(s, 'Lamp')
  furnish(s, 0, 'Lamp', 2)
  expect(() => furnish(s, 0, 'Lamp', 0)).toThrow()
  social(s, 'Toma', true)
  expect(() => social(s, 'Toma', true)).toThrow()
})
