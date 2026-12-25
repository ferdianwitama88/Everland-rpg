import { type Game, stats, xp, add, demand, work } from '../gameplay/state'
import { regions } from '../config/content'
import { distance } from '../world/plan'
import type { Point } from '../core/motion'
export const spells = ['Fire', 'Water', 'Earth', 'Wind', 'Ice', 'Lightning', 'Light', 'Dark']
export type Move = 'Cut' | 'Heavy' | 'Cast' | 'Dodge' | 'Block'
export const moves: Move[] = ['Cut', 'Heavy', 'Cast', 'Dodge', 'Block']
export function travel(s: Game, i: number) {
  if (i >= 0) {
    const gate = regions[i][5]
    demand(gate < 0 || s.journeys[gate].cleared, 'Clear the previous guardian.')
    const site = s.journeys[i]
    if (!site.visited) xp(s, 'Explorer', 180)
    site.visited = true
    if (i === 3) site.cleared = true
  }
  s.room = ''
  s.region = i
  s.x = 0
  s.z = i < 0 ? 0 : 6
}
export function prize(s: Game, i: number) {
  const site = s.journeys[i]
  demand(site.cleared && !site.claimed, 'No reward ready.')
  if (i === 7) add(s, 'Crown')
  site.claimed = true
  s.gold += 50 + i * 20
  xp(s, 'Explorer', 110)
}
export function seal(s: Game, symbol: number) {
  demand(s.region === 6 && s.puzzle < 3, 'The seal is open.')
  s.puzzle = symbol === [1, 0, 2][s.puzzle] ? s.puzzle + 1 : 0
}
export class Encounter {
  x = 0
  z = -3
  hp = 1
  max = 1
  timer = 0
  cool = 0
  guard = 0
  evade = 0
  freeze = 0
  combo = 0
  chain = 0
  flash = 0
  elapsed = 0
  mode = 'Patrol'
  target = { x: 0, z: 0 }
  title = ''
  boss = false
  constructor(s: Game) {
    const i = s.region
    this.boss = (i === 2 && s.checkpoint === 2) || i >= 6
    this.title =
      i === 2 && !this.boss ? ['Thorn scout', 'Bramble guard'][s.checkpoint] : (regions[i]?.[4] ?? '')
    this.hp = this.max =
      30 + 12 * i + (this.boss ? 65 : 0) + (i === 1 ? s.depth * 10 : 0) + (i === 2 ? s.checkpoint * 10 : 0)
    if (i < 0 || i === 3 || (i === 6 && s.puzzle < 3)) this.hp = 0
  }
  get radius() {
    return this.boss ? (this.hp < this.max / 2 ? 3 : 2.35) : 1.9
  }
  act(s: Game, p: Point, m: Move, roll = Math.random()) {
    demand(this.cool <= 0, 'Recovering…')
    if (m === 'Dodge') {
      work(s, 5)
      this.evade = 0.55
      this.cool = 0.35
      return 'Dodge'
    }
    if (m === 'Block') {
      work(s, 3)
      this.guard = 1
      this.cool = 0.27
      return 'Guard up'
    }
    const magic = m === 'Cast',
      heavy = m === 'Heavy',
      heal = magic && s.spell === 6
    demand(heal || (this.hp > 0 && distance(p, this) <= (magic ? 7 : 2.5)), 'Move closer to the guardian.')
    const a = stats(s)
    if (magic) {
      demand(s.mana >= 10, 'Need 10 mana.')
      s.mana -= 10
      xp(s, 'Mage', 20)
      if ([3, 4].includes(s.spell)) this.freeze = 1.35
      if (s.spell === 2) this.guard = 2
      if (s.spell === 1 || heal) s.hp = Math.min(100, s.hp + (heal ? 36 : 9))
    } else if (heavy) work(s, 6)
    this.cool = magic ? 0.74 : heavy ? 0.8 : 0.32
    if (heal) return 'Healing light'
    this.combo = this.chain > 0 ? (this.combo + 1) % 3 : 0
    this.chain = 1.25
    const crit = roll * 100 < a.luck + a.dexterity
    const power = magic
      ? a.magic + [6, 0, 0, 2, 2, 9, 0, 4][s.spell] + s.skills.Mage * 3
      : a.attack * (heavy ? 2.1 : 1) + s.skills.Warrior * 3
    const hit = Math.max(
      1,
      Math.round(power * (crit ? 1.7 : 1) * (1 + this.combo * 0.15)) - Math.max(0, s.region - 2),
    )
    this.hp = Math.max(0, this.hp - hit)
    this.flash = 0.18
    if (magic && s.spell === 7) s.hp = Math.min(100, s.hp + Math.floor(hit * 0.25))
    if (this.hp) return (crit ? 'Critical ' : '') + '−' + hit
    this.mode = 'Defeated'
    const loot = this.boss ? 'Ember' : s.region >= 4 ? 'Fang' : 'Jelly'
    if (s.bag[loot] < 99) add(s, loot)
    else s.gold += 5
    s.gold += 12 + s.region * 3
    xp(s, 'Warrior', 92)
    if (s.region !== 2 || this.boss) s.journeys[s.region].cleared = true
    return this.title + ' defeated'
  }
  step(s: Game, p: Point, dt: number) {
    for (const k of ['cool', 'flash', 'chain', 'evade', 'guard', 'freeze'] as const)
      this[k] = Math.max(0, this[k] - dt)
    if (!this.hp || this.freeze) return
    this.elapsed += dt
    this.timer -= dt
    const d = distance(this, p),
      rage = this.boss && this.hp < this.max / 2
    if (this.mode === 'Windup') {
      if (this.timer > 0) return
      this.timer = rage ? 0.55 : 1
      this.mode = 'Retreat'
      if (distance(p, this.target) > this.radius || this.evade) return 'Miss'
      const dmg = this.guard ? 1 : Math.max(3, 9 + s.region * 2 + (rage ? 6 : 0) - stats(s).defence)
      s.hp = Math.max(0, s.hp - dmg)
      return s.hp ? '−' + dmg + ' HP' : 'Defeat'
    }
    let dest = p,
      speed = rage ? 2.7 : 1.9
    if (this.mode === 'Retreat' && this.timer > 0) {
      speed = -1
    } else if (d > 7.6) {
      this.mode = this.z > 1 ? 'Return' : 'Patrol'
      dest = { x: Math.sin(this.elapsed * 0.9) * 2, z: -3 }
      speed = 1
    } else if (this.mode === 'Patrol' || this.mode === 'Return') {
      this.mode = 'Alert'
      this.timer = 0.45
      return
    } else if (this.mode === 'Alert' && this.timer > 0) return
    else if (d < 1.7) {
      this.mode = 'Windup'
      this.timer = rage ? 0.55 : 0.95
      this.target = { x: p.x, z: p.z }
      return
    } else this.mode = 'Chase'
    const k = (dt * speed) / Math.max(0.05, distance(dest, this))
    this.x = Math.max(-8, Math.min(8, this.x + (dest.x - this.x) * k))
    this.z = Math.max(-8, Math.min(8, this.z + (dest.z - this.z) * k))
  }
}
