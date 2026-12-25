import { advance, contracts, specialize } from '../gameplay/contracts'
import { type Game, level, stats, add, take, spend, demand, use, rare, xp } from '../gameplay/state'
import {
  specialties,
  business,
  tomorrow,
  improve,
  social,
  events,
  festival,
  season,
  farm,
  adopt,
  tend,
  furnish,
} from '../gameplay/life'
import {
  trials,
  promote,
  perks,
  rank,
  recipes,
  craft,
  buyPrice,
  sellPrice,
  trade,
  royal,
  store,
  fish,
} from '../gameplay/guild'
import {
  items,
  fit,
  food,
  prices,
  type Item,
  neighbours,
  species,
  crops,
  trades,
  rules,
  regions,
} from '../config/content'
import { travel, seal, prize, spells, type Encounter } from '../combat/encounter'
import { areas, buildings, distance } from '../world/plan'

export type Page = {
  s: Game
  enemy: Encounter
  friend?: string
  area: HTMLElement
  heading: (label: string) => void
  line: (label: string) => void
  btn: (label: string, run: () => void, style?: string) => HTMLButtonElement
  act: (label: string, run: (s: Game) => void, go?: boolean) => void
  show: (page: string) => void
}
export const site = (s: Game) =>
  s.region >= 0
    ? regions[s.region][0]
    : s.room
      ? buildings.find((b) => b.id === s.room)!.name
      : (areas.find((a) => distance(a, s) < 4)?.name ?? 'Greenvale')
export function local(p: Page) {
  const { s, heading: h, line: l, act: a, show, btn, enemy } = p
  const place = site(s)
  h(place)
  const i = s.region
  if (i >= 0) {
    const j = s.journeys[i]
    if (i === 6 && s.puzzle < 3) {
      l('The altar reads “Moon before leaf, then the rising sun.” · ' + s.puzzle + '/3')
      ;['Leaf', 'Moon', 'Sun'].forEach((k, n) => a(k, (d) => seal(d, n), s.puzzle === 2 && n === 2))
    } else if (i !== 3) {
      l(
        enemy.hp
          ? enemy.title + ' · approach to fight. Step out of the red ring or dodge.'
          : 'The path is clear.',
      )
      if (i === 2) {
        l('Briar Hollow · chamber ' + (s.checkpoint + 1) + '/3')
        if (!enemy.hp && s.checkpoint < 2)
          a(
            'Enter next chamber',
            (d) => {
              d.checkpoint++
              travel(d, 2)
            },
            true,
          )
      }
      if (i === 1)
        for (let n = 1; n <= 3; n++)
          if (n !== s.depth)
            a(
              'Mine level ' + n,
              (d) => {
                d.depth = n
                travel(d, 1)
              },
              true,
            )
    }
    if (j.cleared && !j.chest)
      a('Open trail chest', (d) => {
        add(d, i >= 2 ? 'Relic' : 'Crystal')
        d.journeys[i].chest = true
      })
    if (j.cleared && !j.claimed) a('Claim guild reward', (d) => prize(d, i))
    a('Return to Greenvale', (d) => travel(d, -1), true)
  }
  if (!s.room && i < 0) {
    l('Gather at gold markers. Walk into the garden west of your red roof, or visit the pond to fish.')
    btn('Travel routes', () => show('Travel'))
  }
  if (place === 'Kitchen garden') {
    l('Each watered night adds one stage. Use the cottage to sleep. Seeds follow the season.')
    s.plots.slice(0, s.farm ? 8 : 4).forEach((plot, n) => {
      const name = plot.crop < 0 ? 'Soil' : crops[plot.crop] + ' ' + plot.stage + '/3'
      a(
        n +
          1 +
          ' · ' +
          name +
          ' · ' +
          (!plot.tilled
            ? 'Till'
            : plot.crop < 0
              ? 'Sow'
              : plot.stage === 3
                ? 'Harvest'
                : plot.wet
                  ? 'Watered'
                  : 'Water'),
        (d) => farm(d, n),
      )
      if (plot.tilled && !plot.fed && plot.stage < 3) a('Fertilize ' + (n + 1), (d) => farm(d, n, true))
      if (plot.crop !== -1 && plot.crop !== season(s) && !s.glass)
        a('Clear old crop ' + (n + 1), (d) => {
          if (confirm('Remove this crop?'))
            Object.assign(d.plots[n], { crop: -1, stage: 0, wet: false, fed: false, tilled: false })
        })
    })
    if (!s.farm) a('Four new beds · 110 G', (d) => improve(d, 'farm'))
    if (!s.glass) a('Greenhouse · 150 G', (d) => improve(d, 'glass'))
    if (!s.sprinkler) a('Sprinklers · 180 G', (d) => improve(d, 'sprinkler'))
  }
  if (place === 'Clover paddock' || s.room === 'barn') {
    l('Feed and pet each day. Two happy adults can breed after three nights.')
    s.herd.forEach((pet, n) => {
      if (pet.species < 0) return
      a(
        (pet.rare ? 'Golden ' : '') +
          species[pet.species] +
          ' #' +
          (n + 1) +
          ' · ' +
          pet.hp +
          ' HP · ♥ ' +
          pet.joy +
          ' · ' +
          (pet.ready ? 'Collect' : !pet.fed ? 'Feed' : !pet.pet ? 'Pet' : 'Resting'),
        (d) => tend(d, n),
      )
    })
    h('Clover market')
    species.forEach((k, n) => {
      a(k + ' · ' + rules.animalCosts[n] + ' G', (d) => adopt(d, n))
      if (s.herd.filter((m) => m.species === n).length >= 2) a('Breed ' + k, (d) => adopt(d, n, true))
    })
    if (!s.barn) a('Six new stalls · 160 G', (d) => improve(d, 'barn'))
  }
  if (place === 'Lily Pond' || i === 4) a('Fish · 7 energy', (d) => fish(d))
  if (s.room === 'home') {
    a('Sleep until dawn', (d) => tomorrow(d))
    btn('Cottage & storage', () => show('Home'))
  }
  if (s.room === 'clinic')
    a('Recover · 5 G', (d) => {
      spend(d, 5)
      d.hp = d.energy = 100
      d.mana = 60
    })
  if (s.room === 'guild') btn('Guild expeditions', () => show('Travel'))
  if (place === 'Festival Green') {
    l(events[season(s)] + ' · day 15')
    if (festival(s) && s.festival !== s.day)
      a('Enter with an apple', (d) => {
        take(d, 'Apple')
        d.festival = d.day
        d.gold += 65
        add(d, 'Crystal')
      })
  }
  if (s.room === 'store' || place === 'Market Lane' || i === 3) {
    h('Market · ' + s.gold + ' G')
    if (i !== 3 && (s.minutes < 360 || s.minutes >= 1200)) l('Closed until 06:00.')
    else {
      for (const k of i === 3 ? royal : store)
        a('Buy ' + k + ' · ' + buyPrice(k) + ' G', (d) => trade(d, k, true))
      h('Sell from bag')
      for (const k of items)
        if (s.bag[k] && !s.locked[k] && !s.favorite[k] && !Object.values(s.equip).includes(k))
          a(k + ' ×' + s.bag[k] + ' · +' + sellPrice(s, k) + ' G', (d) => {
            if (!rare(k) || confirm('Sell one ' + k + '?')) trade(d, k, false)
          })
    }
    btn('Manage stall', () => show('Business'))
  }
  for (const rec of recipes.filter((r) => r[1] === s.room)) {
    const [k, , t, n, c] = rec
    l(
      t +
        ' Lv ' +
        n +
        ' · ' +
        Object.entries(c)
          .map(([id, q]) => id + ' ' + s.bag[id as Item] + '/' + q)
          .join(' · '),
    )
    a('Make ' + k, (d) => craft(d, rec))
  }
  const name = p.friend
  if (name) {
    const b = s.bonds[name],
      index = neighbours.indexOf(name)
    h(name + ' · ♥ ' + b.love)
    const off = s.minutes < 360 || s.minutes >= 1200
    l(
      off
        ? 'Let’s meet in the morning.'
        : festival(s)
          ? 'Happy fair day! Meet me at Festival Green.'
          : b.love >= 40
            ? 'It feels like home when you visit.'
            : 'Have you seen the lights by the river?',
    )
    if (!off) {
      if (b.talk !== s.day) a('Talk', (d) => social(d, name))
      if (b.gift !== s.day) a('Give ' + (index % 2 ? 'Apple' : 'Herb'), (d) => social(d, name, true))
      if (['Mira', 'Toma', 'Iris', 'Basil'].includes(name) && !s.spouse && b.love === 100 && s.expanded)
        a('Propose to ' + name, (d) => {
          if (confirm('Start a family with ' + name + '?')) d.spouse = name
        })
    }
  }
}
export function inventory(p: Page) {
  const { s, heading: h, area, btn, act: a, line: l } = p
  h(s.name + ' · ' + s.gold + ' G')
  l(
    Object.entries(stats(s))
      .map(([k, v]) => k + ' ' + v)
      .join('  ·  '),
  )
  const q = document.createElement('input')
  q.placeholder = 'Search your bag'
  q.type = 'search'
  area.append(q)
  const grid = document.createElement('div')
  grid.className = 'grid'
  area.append(grid)
  const choices: HTMLButtonElement[] = []
  for (const k of items
    .filter((k) => s.bag[k])
    .sort((u, v) => Number(s.favorite[v]) - Number(s.favorite[u]) || u.localeCompare(v))) {
    const equipped = Object.values(s.equip).includes(k)
    const b = btn(
      (equipped ? '◆ ' : '') + (s.locked[k] ? '▣ ' : '') + (s.favorite[k] ? '★ ' : '') + k + ' ×' + s.bag[k],
      () => {
        for (const el of Array.from(area.children).slice(Array.from(area.children).indexOf(grid) + 1))
          el.remove()
        h(k + ' · ' + (fit[k] ?? (food[k] ? 'Food' : 'Goods')) + ' · ' + prices[k] + ' G')
        if (fit[k] || food[k]) {
          a(fit[k] ? (equipped ? 'Unequip' : 'Equip') : 'Use', (d) => use(d, k))
          s.hot.forEach((_, n) =>
            a('Quick ' + (n + 1), (d) => {
              d.hot[n] = k
            }),
          )
        }
        a(s.locked[k] ? 'Unlock' : 'Lock', (d) => {
          d.locked[k] = !d.locked[k]
        })
        a(s.favorite[k] ? 'Unstar' : 'Favorite', (d) => {
          d.favorite[k] = !d.favorite[k]
        })
        if (!s.favorite[k] && !s.locked[k] && !equipped && !rare(k) && !fit[k])
          a('Drop one', (d) => {
            if (confirm('Drop ' + k + '?')) take(d, k)
          })
        area.lastElementChild?.scrollIntoView({ block: 'nearest' })
      },
      rare(k) ? 'rare' : '',
    )
    grid.append(b)
    choices.push(b)
  }
  q.oninput = () =>
    choices.forEach((b) => (b.hidden = !b.textContent?.toLowerCase().includes(q.value.toLowerCase())))
}
export function routes(p: Page) {
  const { s, line: l, act: a, heading: h } = p
  h('Wayfarer routes')
  l('Travel from outdoors. Guardians guard the next road. Return anytime through Actions.')
  if (s.room) {
    l('Leave the building first.')
    return
  }
  if (s.region < 0) {
    h('Village waypoints')
    l('Choose a destination for a direction and distance on your compass.')
    ;[...buildings, ...areas].forEach((b, n) =>
      a((s.waypoint === n ? '✓ ' : '') + b.name, (d) => {
        d.waypoint = d.waypoint === n ? -1 : n
      }),
    )
    h('Beyond the valley')
  }
  if (s.region >= 0) a('Greenvale Village', (d) => travel(d, -1), true)
  regions.forEach(([name, , , , , gate], i) => {
    const j = s.journeys[i]
    if (gate !== -1 && !s.journeys[gate].cleared) {
      l('◇ Unknown · clear ' + regions[gate][0])
      return
    }
    if (i !== s.region) a((j.cleared ? '✓ ' : j.visited ? '◆ ' : '◇ ') + name, (d) => travel(d, i), true)
    if (j.cleared && !j.claimed) a('Reward · ' + name, (d) => prize(d, i))
  })
}
export function professions({ s, line: l, heading: h, act: a }: Page) {
  for (const t of trades) {
    const n = level(s, t),
      stage = s.skills[t]
    h(t + ' · ' + rank(n) + ' ' + n)
    l(s.xp[t] + ' XP · ' + perks[t] + ' +' + stage)
    if (!s.master[t])
      a(
        stage === 3 ? 'Master trial · Lv 76 · deliver ' + trials[t] : 'Train · Lv ' + [2, 11, 26][stage],
        (d) => promote(d, t),
      )
    else l('★ Master of the ' + t + ' guild')
    if (!s.focus[t] && n >= 5 && stage > 0) {
      l('Choose one permanent specialty.')
      for (const [i, name] of ['Scholar · +25% XP', 'Patron · 25 G per level'].entries())
        a(name, (d) => {
          if (confirm('Choose ' + name + ' for ' + t + '?')) specialize(d, t, i + 1)
        })
    } else if (s.focus[t]) l(s.focus[t] === 1 ? 'Scholar · +25% XP' : 'Patron · 25 G per level')
  }
  h('Active magic · ' + spells[s.spell])
  spells.forEach((k, i) =>
    a(k, (d) => {
      d.spell = i
    }),
  )
}
export function journal({ s, line: l, heading: h, act: a }: Page) {
  h('Field notes')
  if (!s.tutorial) {
    l('First steps · gather the herb by the village sign.')
    if (s.seen.Herb)
      a('Collect welcome gift', (d) => {
        d.tutorial = true
        d.gold += 20
        xp(d, 'Explorer', 70)
      })
  }
  l(
    'Clear Whispering Forest, then face the three guardians of Briar Hollow. The last road leads to the Night Sovereign.',
  )
  for (const [i, j] of s.journeys.entries())
    if (j.visited)
      l(
        regions[i][0] +
          ' · ' +
          (j.claimed ? 'Reward received' : j.cleared ? 'Claim in Travel' : 'In progress'),
      )
  if (s.journeys[7].claimed) h('★ Keeper of the Vale')
  const count = items.filter((k) => s.seen[k]).length
  h('Discoveries · ' + count + '/' + items.length)
  l(items.map((k) => (s.seen[k] ? k : '◇')).join(' · '))
  if (count >= 30 && !s.collection)
    a('30 discoveries · claim Relic', (d) => {
      add(d, 'Relic')
      d.collection = true
    })
  h('Requests')
  contracts.forEach(([name, k, n, t, gold, hint], i) => {
    const phase = s.contracts[i]
    l(name + ' · ' + t + ' · ' + k + ' ' + s.bag[k] + '/' + n + ' · ' + gold + ' G')
    if (phase === 1) l(hint)
    if (phase < 3) a(['Accept', 'Deliver', 'Claim'][phase] + ' · ' + name, (d) => advance(d, i))
    else l('✓ Reward collected')
  })
  h('Neighbours')
  for (const [n, b] of Object.entries(s.bonds))
    l(
      n +
        ' · ♥ ' +
        b.love +
        ' · birthday ' +
        (neighbours.indexOf(n) + 1) +
        (s.spouse === n ? ' · spouse' : ''),
    )
  h('Recipe stations')
  for (const [k, station, t, n] of recipes)
    l(k + ' · ' + buildings.find((b) => b.id === station)?.name + ' · ' + t + ' Lv ' + n)
}
export function home({ s, line: l, heading: h, btn, act: a, area }: Page) {
  h('Your cottage')
  if (s.room !== 'home') {
    l('Go inside your cottage to arrange furniture, sleep or store goods.')
    return
  }
  if (!s.expanded) a('Expand living space · 200 G', (d) => improve(d, 'expanded'))
  if (s.spouse) {
    l('At home with ' + s.spouse)
    if (!s.child)
      a('Welcome a child', (d) => {
        if (confirm('Grow your household?')) d.child = true
      })
    else l('A new little voice fills the cottage.')
  }
  h('Furniture')
  l('Select a free space to preview. Select a filled space to recover furniture.')
  const preview = document.createElement('div')
  preview.className = 'layout'
  let selected = -1,
    k: 'Lamp' | 'Chair' = 'Chair',
    rot = 0
  function paint() {
    preview.replaceChildren()
    s.decor.slice(0, s.expanded ? 8 : 4).forEach((cell, i) => {
      const b = btn(
        cell.item || (selected === i ? k : '＋'),
        () => {
          selected = i
          paint()
        },
        selected === i ? 'rare' : '',
      )
      b.style.transform = 'rotate(' + (cell.item ? cell.rotation : selected === i ? rot : 0) * 90 + 'deg)'
      preview.append(b)
    })
  }
  area.append(preview)
  paint()
  for (const id of ['Lamp', 'Chair'] as const)
    btn(id + ' ×' + s.bag[id], () => {
      k = id
      paint()
    })
  btn('Rotate', () => {
    rot = (rot + 1) % 4
    paint()
  })
  btn('Cancel', () => {
    selected = -1
    paint()
  })
  a('Confirm placement', (d) => {
    demand(selected >= 0, 'Select a space first.')
    furnish(d, selected, k, rot)
  })
  a('Recover', (d) => {
    const id = d.decor[selected]?.item
    demand(id, 'Choose furniture first.')
    add(d, id as Item)
    d.decor[selected].item = ''
  })
  h('Chest')
  for (const id of items) {
    if (s.bag[id])
      a('Store ' + id, (d) => {
        demand(d.chest[id] < 99, 'Stack full')
        take(d, id)
        d.chest[id]++
      })
    if (s.chest[id])
      a('Retrieve ' + id + ' ×' + s.chest[id], (d) => {
        add(d, id)
        d.chest[id]--
      })
  }
}
export function merchant({ s, line: l, heading: h, act: a }: Page) {
  h('Market stall · ' + s.gold + ' G')
  if (!s.market) {
    l('Merchant Lv 2 · ' + rules.shopCost + ' G')
    business.forEach((name, n) =>
      a(name, (d) => {
        demand(level(d, 'Merchant') >= 2, 'Trade with a shop first.')
        spend(d, rules.shopCost)
        d.market = n + 1
        d.shopLevel = 1
      }),
    )
    return
  }
  l(business[s.market - 1] + ' · reputation ' + s.reputation + ' · yesterday ' + s.income + ' G')
  for (const v of [80, 100, 120, 150])
    a((v === s.price ? '✓ ' : '') + v + '%', (d) => {
      d.price = v
    })
  if (s.shopLevel < 3)
    a('Upgrade · 150 G', (d) => {
      spend(d, 150)
      d.shopLevel++
    })
  for (const k of specialties[s.market - 1])
    a(k + ' · stocked ' + s.stock[k] + ' · add one', (d) => {
      demand(d.stock[k] < 99, 'Full')
      take(d, k)
      d.stock[k]++
    })
}
