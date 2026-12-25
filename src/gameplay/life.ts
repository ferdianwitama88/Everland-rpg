import { blocks } from '../core/motion'
import { footprint } from '../world/decor'
import { rules, crops, products, items, prices, neighbours, type Item } from '../config/content'
import { type Game, add, take, work, xp, demand, spend, level } from './state'
export const season = (s: Game) => Math.floor((s.day - 1) / rules.seasonDays) % 4
export const rainy = (s: Game) => [2, 3].includes(s.weather)
export const festival = (s: Game) => s.day % 30 === 15
export const events = ['Blossom Fair', 'River Cup', 'Harvest Feast', 'Lantern Night']
export function farm(s: Game, i: number, feed = false) {
  const p = s.plots[i]
  demand(i < (s.farm ? 8 : 4), 'Extend the field first.')
  if (feed) {
    demand(!p.fed && p.stage < 3 && p.tilled, 'Till first. Fertilize once before ripening.')
    take(s, 'Manure')
    p.fed = true
    return
  }
  if (!p.tilled) {
    demand(s.bag.Hoe, 'Bring a hoe.')
    work(s)
    p.tilled = true
  } else if (p.crop === -1) {
    take(s, 'Seed')
    p.crop = season(s)
    p.wet = rainy(s) || s.sprinkler
  } else if (p.stage === 3) {
    const quality = level(s, 'Farmer') + (p.fed ? 12 : 0) + s.skills.Farmer * 2
    add(s, crops[p.crop], quality >= 10 ? 2 : 1)
    if (quality >= 10) add(s, 'Prime')
    if (++s.harvests % 10 === 0 || (p.fed && s.weather === 3)) add(s, 'Sunfruit')
    Object.assign(p, { crop: -1, stage: 0, wet: false, fed: false, tilled: false })
    xp(s, 'Farmer', 65)
  } else {
    demand(!p.wet, 'Already watered.')
    work(s, 2)
    p.wet = true
  }
  xp(s, 'Farmer', 8)
}
export function adopt(s: Game, i: number, breed = false) {
  const slot = s.herd.slice(0, s.barn ? 10 : 4).find((a) => a.species < 0)
  demand(slot, 'No free stalls.')
  if (breed) {
    const parents = s.herd.filter((a) => a.species === i && a.joy >= 65 && a.age >= 3 && a.hp >= 60)
    demand(parents.length >= 2, 'Requires two healthy, happy adults of this species.')
    for (const a of parents.slice(0, 2)) a.joy -= 40
    slot.rare = s.day % 4 === 0
  } else spend(s, rules.animalCosts[i])
  slot.species = i
}
export function tend(s: Game, i: number) {
  const a = s.herd[i]
  if (a.ready) {
    add(s, products[a.species], a.rare ? 2 : 1)
    a.ready = false
  } else if (!a.fed) {
    take(s, 'Feed')
    a.fed = true
  } else {
    demand(!a.pet, 'Happy for today.')
    a.pet = true
    a.joy = Math.min(100, a.joy + 12)
  }
  xp(s, 'Farmer', 16)
}
export const business = ['General store', 'Farm shop', 'Restaurant', 'Smithy', 'Potion shop', 'Fish shop']
export const specialties: Item[][] = [
  ['Wood', 'Herb', 'Apple'],
  [...crops, 'Milk', 'Wool', 'Egg'],
  ['Soup', 'Pie'],
  ['Ingot', 'Mail', 'Sabre'],
  ['Tonic', 'Crystal'],
  ['Carp', 'Trout', 'Moonfin'],
]
export function tomorrow(s: Game) {
  s.day++
  s.minutes = 360
  s.hp = s.energy = 100
  s.mana = 60
  for (const p of s.plots)
    if (p.crop >= 0) {
      if (p.wet && (season(s) === p.crop || s.glass)) p.stage = Math.min(3, p.stage + 1)
    }
  s.weather = (s.day * 7 + Math.floor(s.day / 5)) % 5
  if (season(s) === 3 && rainy(s)) s.weather = 5
  for (const p of s.plots) p.wet = p.crop >= 0 && (rainy(s) || s.sprinkler)
  for (const a of s.herd)
    if (a.species >= 0) {
      a.hp = Math.min(100, Math.max(1, a.hp + (a.fed ? 10 : -12)))
      a.joy = Math.max(0, Math.min(100, a.joy + (a.fed ? 12 : -15)))
      a.age++
      if (a.hp >= 50 && a.fed && a.joy >= 20) a.ready = true
      a.fed = a.pet = false
    }
  s.income = 0
  let customers = s.market
    ? Math.max(1, 2 * s.shopLevel + Math.floor(s.reputation / 10) - Math.floor((s.price - 100) / 16))
    : 0
  for (const k of items) {
    s.sold[k] = 0
    if (!s.stock[k] || !customers) continue
    const amount = Math.min(s.stock[k], customers, 1 + ((s.day + prices[k]) % 3))
    s.stock[k] -= amount
    customers -= amount
    s.income += Math.floor((amount * prices[k] * s.price) / 100)
    s.reputation = Math.min(50, s.reputation + amount)
    xp(s, 'Merchant', 20 * amount)
  }
  s.gold += s.income
}
export function timeStep(s: Game, dt: number) {
  s.minutes += (dt * rules.dayMinutes) / rules.secondsPerDay
  if (s.minutes >= 1440) tomorrow(s)
}
export function social(s: Game, name: string, gift = false) {
  const b = s.bonds[name],
    i = neighbours.indexOf(name)
  if (gift) {
    demand(b.gift !== s.day, 'One gift each day.')
    take(s, i % 2 ? 'Apple' : 'Herb')
    b.gift = s.day
  } else {
    demand(b.talk !== s.day, 'Come back tomorrow.')
    b.talk = s.day
  }
  const love = b.love
  b.love = Math.min(100, love + (gift ? 12 : 5) + (s.day % 30 === i + 1 ? 12 : 0))
  if (love < 40 && b.love >= 40) {
    add(s, 'Seed', 3)
    s.gold += 20
  }
}
export function improve(s: Game, k: 'barn' | 'farm' | 'expanded' | 'glass' | 'sprinkler') {
  demand(!s[k], 'Already built.')
  spend(
    s,
    { barn: rules.barnCost, farm: rules.farmCost, expanded: rules.homeCost, glass: 150, sprinkler: 180 }[k],
  )
  s[k] = true
}
export function furnish(s: Game, i: number, k: 'Lamp' | 'Chair', rotation: number) {
  demand(i < (s.expanded ? 8 : 4) && !s.decor[i].item, 'Occupied or outside the floor plan.')
  demand(!blocks(s, [footprint(i)], s.expanded ? 'suite' : true), 'Move away from this spot before placing.')
  take(s, k)
  s.decor[i] = { item: k, rotation }
}
