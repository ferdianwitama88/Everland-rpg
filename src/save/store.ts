import { fresh, demand, type Game } from '../gameplay/state'
import { items, fit, slots, rules, trades } from '../config/content'
import { buildings } from '../world/plan'
function shape(template: unknown, v: unknown) {
  demand(typeof template === typeof v && v !== null, 'Invalid save field')
  if (typeof template === 'object') {
    demand(
      Array.isArray(v) === Array.isArray(template) &&
        Object.keys(v as object).length === Object.keys(template!).length,
      'Invalid structure',
    )
    for (const [k, child] of Object.entries(template!)) {
      demand(Object.hasOwn(v as object, k), 'Missing field')
      shape(child, (v as Record<string, unknown>)[k])
    }
  } else if (typeof v === 'number') demand(Number.isFinite(v) && Math.abs(v) < 1e9, 'Invalid number')
}
export function validate(raw: unknown): Game {
  const v = structuredClone(raw) as Game
  if (v?.version === 1) {
    v.version = 2
    v.ambience = 24
  }
  if (v?.version === 2) {
    v.version = 3
    v.contracts = fresh().contracts
    v.focus = fresh().focus
    v.waypoint = -1
  }
  shape(fresh(), v)
  const range = (n: number, max: number, min = 0) =>
    demand(Number.isInteger(n) && n >= min && n <= max, 'Value out of bounds')
  demand(
    v.version === 3 && /^[\p{L}\p{N} _-]{1,16}$/u.test(v.name) && v.name.trim(),
    'Unknown save or invalid name',
  )
  range(v.waypoint, 14, -1)
  for (const n of v.contracts) range(n, 3)
  for (const t of trades) range(v.focus[t], 2)
  range(v.region, 7, -1)
  range(v.day, 1e6, 1)
  range(v.weather, 5)
  range(v.depth, 3, 1)
  range(v.outfit, 3)
  range(v.puzzle, 3)
  range(v.checkpoint, 2)
  demand(!v.room || (v.region === -1 && buildings.some((b) => b.id === v.room)), 'Invalid room')
  demand(
    Math.max(Math.abs(v.x), Math.abs(v.z)) <= 23 && v.minutes >= 0 && v.minutes < 1440,
    'Invalid location or time',
  )
  for (const n of [v.hp, v.energy, v.mana]) demand(n >= 0 && n <= 100, 'Invalid stats')
  range(v.gold, 999999999)
  range(v.price, 150, 80)
  range(v.market, 6)
  range(v.shopLevel, 3)
  range(v.quality, 2)
  range(v.spell, 7)
  for (const n of [v.music, v.ambience, v.effects]) range(n, 100)
  for (const k of items) for (const m of [v.bag, v.chest, v.sold, v.stock]) range(m[k], rules.stack)
  for (const slot of slots) {
    const k = v.equip[slot]
    demand(!k || (fit[k] === slot && v.bag[k] > 0), 'Invalid loadout')
  }
  for (const k of v.hot) demand(items.includes(k), 'Unknown shortcut')
  for (const t of trades) {
    range(v.xp[t], rules.xpCap)
    range(v.skills[t], 3)
  }
  for (const p of v.plots) {
    range(p.crop, 3, -1)
    range(p.stage, 3)
  }
  for (const a of v.herd) {
    range(a.species, 4, -1)
    range(a.joy, 100)
    range(a.hp, 100)
    range(a.age, 1e6)
  }
  for (const c of v.decor) {
    range(c.rotation, 3)
    demand(['', 'Chair', 'Lamp'].includes(c.item), 'Invalid furniture')
  }
  for (const node of v.nodes) {
    range(node.hits, 3)
    demand(node.ready >= 0, 'Invalid resource')
  }
  demand(!v.spouse || ['Mira', 'Toma', 'Iris', 'Basil'].includes(v.spouse), 'Invalid household')
  for (const b of Object.values(v.bonds)) {
    range(b.love, 100)
    range(b.talk, 1e6)
    range(b.gift, 1e6)
  }
  return v
}
export async function openStore() {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open('everland-greenvale', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('world')
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  const read = (key: string) =>
    new Promise<unknown>((resolve, reject) => {
      const q = db.transaction('world').objectStore('world').get(key)
      q.onsuccess = () => resolve(q.result)
      q.onerror = () => reject(q.error)
    })
  let head = await read('current'),
    game = fresh(),
    recovered = false
  if (head !== undefined)
    try {
      game = validate(head)
    } catch {
      game = validate(await read('backup'))
      recovered = true
    }
  let queue = Promise.resolve()
  function save(s: Game) {
    const snap = validate(s)
    const task = queue.then(
      () =>
        new Promise<void>((resolve, reject) => {
          const tx = db.transaction('world', 'readwrite'),
            store = tx.objectStore('world')
          const check = store.get('current')
          check.onsuccess = () => {
            if (JSON.stringify(check.result) !== JSON.stringify(head)) {
              tx.abort()
              return
            }
            if (head !== undefined && !recovered) store.put(head, 'backup')
            store.put(snap, 'current')
          }
          tx.oncomplete = () => {
            head = snap
            recovered = false
            resolve()
          }
          tx.onabort = () =>
            reject(Error('Save failed. Check storage or another open tab. Export before refreshing.'))
        }),
    )
    queue = task.catch(() => {})
    return task
  }
  return { game, save, recovered }
}
