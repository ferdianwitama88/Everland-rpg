import { type Item, type Trade, prices, regions } from '../config/content'
import { type Game, level, add, take, xp, work, demand, spend, stats } from './state'
import { rainy } from './life'
export const rank = (l: number) =>
  l > 75 ? 'Grandmaster' : l > 50 ? 'Master' : l > 25 ? 'Expert' : l > 10 ? 'Apprentice' : 'Novice'
export const perks: Record<Trade, string> = {
  Warrior: 'Sword damage',
  Farmer: 'Crop quality',
  Miner: 'Ore yield',
  Blacksmith: 'Recycled ingots',
  Mage: 'Spell damage',
  Fisherman: 'Better catches',
  Merchant: 'Sale premium',
  Explorer: 'Forage yield',
  Chef: 'Extra portions',
  Lumberjack: 'Timber yield',
}
export const trials: Record<Trade, Item> = {
  Warrior: 'Ember',
  Farmer: 'Sunfruit',
  Miner: 'Silver',
  Blacksmith: 'Mail',
  Mage: 'Crystal',
  Fisherman: 'Moonfin',
  Merchant: 'Prime',
  Explorer: 'Relic',
  Chef: 'Pie',
  Lumberjack: 'Chair',
}
export function promote(s: Game, t: Trade) {
  const stage = s.skills[t]
  demand(!s.master[t] && level(s, t) >= [2, 11, 26, 76][stage], 'Earn the required rank first.')
  if (stage < 3) s.skills[t]++
  else {
    take(s, trials[t])
    s.master[t] = true
    s.gold += 500
    xp(s, t, 800)
  }
}
type Recipe = [Item, string, Trade, number, Partial<Record<Item, number>>]
export const recipes: Recipe[] = [
  ['Chair', 'home', 'Lumberjack', 1, { Wood: 3 }],
  ['Lamp', 'home', 'Explorer', 1, { Wood: 1, Copper: 2 }],
  ['Soup', 'inn', 'Chef', 1, { Herb: 1, Carp: 1 }],
  ['Pie', 'inn', 'Chef', 2, { Apple: 2, Egg: 1 }],
  ['Tonic', 'clinic', 'Mage', 1, { Herb: 2 }],
  ['Ingot', 'forge', 'Blacksmith', 1, { Copper: 2, Stone: 1 }],
  ['Sabre', 'forge', 'Blacksmith', 2, { Ingot: 2, Wood: 1 }],
  ['Staff', 'forge', 'Mage', 2, { Crystal: 1, Wood: 2 }],
  ['Aegis', 'forge', 'Blacksmith', 3, { Iron: 2, Wood: 2 }],
  ['Mail', 'forge', 'Blacksmith', 3, { Ingot: 2, Iron: 2 }],
  ['Charm', 'clinic', 'Mage', 3, { Lotus: 1, Crystal: 1 }],
  ['Blade', 'forge', 'Blacksmith', 11, { Starsteel: 1, Ember: 1, Silver: 2 }],
]
export function craft(s: Game, [k, station, t, l, cost]: Recipe) {
  demand(s.room === station && level(s, t) >= l, 'Check station and level.')
  for (const [id, n] of Object.entries(cost)) take(s, id as Item, n)
  add(s, k, t === 'Chef' && s.skills.Chef > 0 ? 2 : 1)
  if (t === 'Blacksmith' && cost.Ingot && s.skills.Blacksmith) add(s, 'Ingot')
  xp(s, t, 55)
}
export const store: Item[] = [
  'Apple',
  'Feed',
  'Seed',
  'Manure',
  'Herb',
  'Tonic',
  'Boots',
  'Trousers',
  'Gloves',
  'Pack',
  'Hoe',
  'Sword',
  'Rod',
  'Pick',
  'Axe',
]
export const royal: Item[] = [
  'Iron',
  'Copper',
  'Crystal',
  'Ingot',
  'Staff',
  'Mail',
  'Aegis',
  'Sabre',
  'Charm',
]
export const buyPrice = (k: Item) => prices[k] * 2
export const sellPrice = (s: Game, k: Item) => Math.floor(prices[k] * (1 + 0.08 * s.skills.Merchant))
export function trade(s: Game, k: Item, buy: boolean) {
  demand(s.region === 3 || (s.minutes >= 360 && s.minutes < 1200), 'Shop hours 06–20.')
  if (buy) {
    demand((s.region === 3 ? royal : store).includes(k) && s.sold[k] < 12, 'Out of stock until tomorrow.')
    spend(s, buyPrice(k))
    add(s, k)
    s.sold[k]++
  } else {
    take(s, k)
    s.gold += sellPrice(s, k)
  }
  xp(s, 'Merchant', 14)
}
export const now = (s: Game) => (s.day - 1) * 1440 + s.minutes
export function sources(s: Game): Item[] {
  if (s.region === -1) return ['Herb', 'Wood', 'Stone', 'Apple']
  if (s.region === 1)
    return s.depth === 1
      ? ['Copper', 'Stone', 'Copper']
      : s.depth === 2
        ? ['Iron', 'Copper', 'Crystal']
        : ['Goldstone', 'Silver', 'Sapphire']
  return [regions[s.region][3], s.region === 0 ? 'Mushroom' : 'Herb', s.region >= 5 ? 'Crystal' : 'Stone']
}
export const nodeIndex = (s: Game, i: number) =>
  s.region < 0 ? i : s.region === 1 ? 28 + (s.depth - 1) * 3 + i : 4 + s.region * 3 + i
export function gather(s: Game, i: number, roll = Math.random()) {
  const k = sources(s)[i],
    node = s.nodes[nodeIndex(s, i)]
  demand(k && node.ready <= now(s), 'This patch needs more time.')
  const mining = s.region === 1 || k === 'Stone' || k === 'Crystal'
  const t = mining ? 'Miner' : k === 'Wood' ? 'Lumberjack' : 'Explorer'
  const tool = mining ? 'Pick' : k === 'Wood' ? 'Axe' : null
  demand(!tool || s.bag[tool], 'Bring your ' + tool)
  work(s, 3)
  node.hits += tool && s.equip.Hand !== tool ? 1 : 2
  if (node.hits < 2) return
  node.hits = 0
  node.ready = now(s) + 35
  add(s, k, stats(s).gather + s.skills[t])
  xp(s, t, 55)
  if (roll < 0.04 + s.region * 0.006) add(s, mining ? 'Crystal' : 'Mushroom')
}
export function fish(s: Game) {
  demand(s.bag.Rod, 'Bring a rod.')
  work(s, 7)
  s.fish++
  const lake = s.region === 4
  const k =
    lake && (s.fish % 5 === 0 || rainy(s) || s.minutes >= 1080)
      ? 'Moonfin'
      : lake || s.fish % 3 === 0 || s.skills.Fisherman
        ? 'Trout'
        : 'Carp'
  add(s, k)
  xp(s, 'Fisherman', 48)
}
