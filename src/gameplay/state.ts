import {
  items,
  slots,
  trades,
  dict,
  list,
  neighbours,
  regions,
  rules,
  fit,
  food,
  prices,
  type Item,
  type Trade,
} from '../config/content'
export function fresh() {
  const counts = () => dict(items, () => 0)
  const bag = Object.assign(counts(), {
    Sword: 1,
    Hoe: 1,
    Axe: 1,
    Pick: 1,
    Rod: 1,
    Apple: 3,
    Seed: 8,
    Feed: 5,
  })
  return {
    version: 3,
    name: 'Rowan',
    outfit: 0,
    created: false,
    x: 0,
    z: 0,
    room: '',
    region: -1,
    day: 1,
    minutes: 420,
    weather: 0,
    gold: 120,
    hp: 100,
    energy: 100,
    mana: 60,
    bag,
    chest: counts(),
    seen: dict(items, (k) => bag[k] > 0),
    locked: dict(items, () => false),
    favorite: dict(items, () => false),
    equip: dict(slots, (k) => (k === 'Hand' ? 'Sword' : '') as Item | ''),
    hot: ['Sword', 'Pick', 'Axe', 'Apple'] as Item[],
    waypoint: -1,
    contracts: list(10, () => 0),
    focus: dict(trades, () => 0),
    xp: dict(trades, () => 0),
    skills: dict(trades, () => 0),
    master: dict(trades, () => false),
    plots: list(rules.plots, () => ({ crop: -1, stage: 0, wet: false, fed: false, tilled: false })),
    farm: false,
    barn: false,
    glass: false,
    sprinkler: false,
    harvests: 0,
    herd: list(rules.animalSlots, () => ({
      species: -1,
      hp: 100,
      joy: 0,
      age: 0,
      fed: false,
      pet: false,
      ready: false,
      rare: false,
    })),
    bonds: dict(neighbours, () => ({ love: 0, talk: 0, gift: 0 })),
    spouse: '',
    child: false,
    festival: 0,
    journeys: regions.map(() => ({ visited: false, cleared: false, claimed: false, chest: false })),
    depth: 1,
    puzzle: 0,
    checkpoint: 0,
    nodes: list(40, () => ({ ready: 0, hits: 0 })),
    fish: 0,
    expanded: false,
    decor: list(8, () => ({ item: '', rotation: 0 })),
    stock: counts(),
    sold: counts(),
    market: 0,
    price: 110,
    reputation: 0,
    income: 0,
    shopLevel: 0,
    tutorial: false,
    collection: false,
    quality: 1,
    music: 20,
    effects: 60,
    ambience: 24,
    spell: 0,
  }
}
export type Game = ReturnType<typeof fresh>
export const level = (s: Game, t: Trade) => Math.min(rules.cap, 1 + Math.floor(s.xp[t] / 100))
export function xp(s: Game, t: Trade, n = 32) {
  const prior = level(s, t)
  s.xp[t] = Math.min(rules.xpCap, s.xp[t] + Math.round(n * (s.focus[t] === 1 ? 1.25 : 1)))
  if (s.focus[t] === 2) s.gold += 25 * (level(s, t) - prior)
}
export function stats(s: Game) {
  const e = s.equip
  const strength = 5 + Math.floor(level(s, 'Warrior') / 3),
    intellect = 5 + Math.floor(level(s, 'Mage') / 3)
  return {
    strength,
    intellect,
    vitality: 5 + (e.Body ? 4 : 0),
    dexterity: 5 + (e.Hand === 'Sabre' ? 4 : 0),
    luck: 5 + (e.Ring ? 10 : 0),
    attack:
      strength +
      (({ Sword: 10, Blade: 38, Sabre: 23, Axe: 8, Staff: 6 } as Partial<Record<Item, number>>)[
        e.Hand || 'Hoe'
      ] ?? 0),
    defence: (e.Body ? 5 : 0) + (e.Shield ? 4 : 0) + (e.Legs ? 2 : 0) + (e.Head ? 8 : 0),
    magic: intellect * 2 + (e.Hand === 'Staff' ? 24 : 8),
    speed: e.Feet ? 1.12 : 1,
    gather: 1 + (e.Hands ? 1 : 0),
  }
}
export function demand(ok: unknown, why: string): asserts ok {
  if (!ok) throw Error(why)
}
export function add(s: Game, k: Item, n = 1) {
  demand(
    Number.isInteger(n) && s.bag[k] + n >= 0 && s.bag[k] + n <= rules.stack,
    'Check your supplies or free stack space.',
  )
  s.bag[k] += n
  if (n > 0) s.seen[k] = true
}
export function take(s: Game, k: Item, n = 1) {
  demand(!s.locked[k] && !Object.values(s.equip).includes(k), 'Unlock or unequip first.')
  add(s, k, -n)
}
export function spend(s: Game, cost: number) {
  demand(s.gold >= cost, 'More gold needed.')
  s.gold -= cost
}
export function work(s: Game, n = 4) {
  demand(s.energy >= n, 'Have a snack or rest at home.')
  s.energy -= n
}
export function use(s: Game, k: Item) {
  demand(s.bag[k], 'Out of ' + k)
  const slot = fit[k]
  if (slot) {
    s.equip[slot] = s.equip[slot] === k ? '' : k
    return
  }
  const n = food[k]
  demand(n, 'Select equipment or food.')
  take(s, k)
  s.hp = Math.min(100, s.hp + n)
  s.energy = Math.min(100, s.energy + n)
  s.mana = Math.min(60, s.mana + n / 2)
}
export function rare(k: Item) {
  return prices[k] >= 70 || ['Lotus', 'Rune', 'Frostbloom', 'Ember'].includes(k)
}
// Menus mutate a private copy. A failed precondition cannot consume a partial cost.
export function commit(s: Game, action: (draft: Game) => void) {
  const next = structuredClone(s)
  action(next)
  Object.assign(s, next)
}
