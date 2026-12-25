import { expect, it } from 'vitest'
import { fresh, take } from '../src/gameplay/state'
import { trade } from '../src/gameplay/guild'
import { farm, tend, tomorrow, adopt } from '../src/gameplay/life'
import { crops } from '../src/config/content'
import { validate } from '../src/save/store'

it('reconciles a four-season farm, animal feed, sales and save snapshots at every dawn', () => {
  let s = fresh()
  adopt(s, 0)
  // Isolate operating costs from permanent building costs in this mature farm scenario.
  s.glass = true
  s.market = 2
  s.shopLevel = 1
  let deposited = 0, purchased = 0, receipts = 0, sold = 0
  const start = s.gold
  for (let day = 0; day < 120; day++) {
    if (s.herd[0].ready) tend(s, 0)
    if (!s.bag.Feed) {
      const before = s.gold
      trade(s, 'Feed', true)
      purchased += before - s.gold
    }
    tend(s, 0)
    tend(s, 0)
    if (s.bag.Egg) {
      take(s, 'Egg')
      s.stock.Egg++
      deposited++
    }
    const plot = s.plots[0]
    if (plot.stage === 3) {
      const harvest = crops[plot.crop]
      farm(s, 0)
      while (s.bag[harvest]) {
        take(s, harvest)
        s.stock[harvest]++
        deposited++
      }
    }
    if (!plot.tilled) farm(s, 0)
    if (plot.crop < 0) {
      if (!s.bag.Seed) {
        const before = s.gold
        trade(s, 'Seed', true)
        purchased += before - s.gold
      }
      farm(s, 0)
    }
    if (!plot.wet) farm(s, 0)
    const stock = () => Object.values(s.stock).reduce((a, b) => a + b, 0)
    const before = stock()
    tomorrow(s)
    sold += before - stock()
    receipts += s.income
    expect(s.gold).toBe(start + receipts - purchased)
    expect(sold + stock()).toBe(deposited)
    s = validate(s)
  }
  expect(s.harvests).toBe(39)
  expect(s.day).toBe(121)
  console.info({ deposited, purchased, receipts, sold, gold: s.gold })
})
