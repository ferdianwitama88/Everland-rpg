import { type Item, type Trade } from '../config/content'
import { type Game, demand, take, xp, level } from './state'
export const contracts: [string, Item, number, Trade, number, string][] = [
  ['Mira’s tea garden', 'Herb', 2, 'Explorer', 38, 'Gather near the village sign and in the woods.'],
  ['Wren’s new roost', 'Wood', 3, 'Lumberjack', 62, 'Equip the axe and look west of the bridge.'],
  ['The spring basket', 'Turnip', 3, 'Farmer', 115, 'Sow before the end of spring in the west garden.'],
  ['Basil’s supper', 'Carp', 2, 'Fisherman', 74, 'Fish from the bank of Lily Pond.'],
  ['The lost bell', 'Ingot', 2, 'Blacksmith', 154, 'Smelt copper and stone at the blacksmith.'],
  ['Sky glass', 'Sapphire', 1, 'Miner', 146, 'Visit the third level of Ironstone.'],
  ['A light in the ice', 'Frostbloom', 2, 'Mage', 175, 'Gather from the slope at Frostpeak.'],
  ['The broken crown', 'Ember', 2, 'Warrior', 298, 'Guardians of the hollow and ruins drop embers.'],
  ['A wedding table', 'Pie', 2, 'Chef', 180, 'Cook with eggs and apples at Rosehip Kitchen.'],
  ['The last shipment', 'Wool', 3, 'Merchant', 115, 'Raise sheep in Clover Barn.'],
]
export function advance(s: Game, i: number) {
  const [, k, n, t, gold] = contracts[i]
  switch (s.contracts[i]) {
    case 0:
      s.contracts[i] = 1
      break
    case 1:
      take(s, k, n)
      s.contracts[i] = 2
      break
    case 2:
      s.gold += gold
      xp(s, t, 180)
      s.contracts[i] = 3
      break
    default:
      throw Error('Already rewarded.')
  }
}
export function specialize(s: Game, t: Trade, path: number) {
  demand(
    !s.focus[t] && level(s, t) >= 5 && s.skills[t] >= 1 && [1, 2].includes(path),
    'Train once and reach Lv 5.',
  )
  s.focus[t] = path
}
