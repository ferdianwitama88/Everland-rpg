import * as T from 'three'
import { Encounter, travel } from '../combat/encounter'
import { openStore } from '../save/store'
import { fresh, stats } from './state'
import { timeStep } from './life'
import { homestead } from '../world/homestead'
import { expedition } from '../world/expedition'
import type { Zones } from '../world/zones'
import { book } from '../ui/book'
import { sound } from '../audio/sound'
import { effects } from '../engine/effects'
export async function session(
  world: Zones,
  scene: T.Scene,
  hero: T.Group,
  sun: T.DirectionalLight,
  ambient: T.HemisphereLight,
  stop: () => void,
  onScene: () => void,
  ready: () => boolean,
) {
  const store = await openStore().catch(() => null)
  const s = store?.game ?? fresh(),
    audio = sound(s),
    fx = effects(scene, hero, s, sun, ambient),
    farm = homestead(scene, s)
  world.state = s
  let layout = ''
  let enemy = new Encounter(s),
    out: ReturnType<typeof expedition> | undefined
  let elapsed = 0,
    saveAge = 0,
    dirty = true,
    first = true
  function sync() {
    s.x = world.player.x
    s.z = world.player.z
    s.room = world.current?.id ?? ''
  }
  function save() {
    sync()
    if (!store) return Promise.reject(Error('Storage unavailable · export your progress.'))
    return store.save(s)
  }
  function auto() {
    saveAge = 0
    try {
      void save().catch((e) => view.message(e.message))
    } catch {
      view.message('Could not save · export before leaving.')
    }
  }
  function restore() {
    out?.dispose()
    out = undefined
    world.restore(s)
    sync()
    enemy = new Encounter(s)
    if (s.region >= 0) out = expedition(s, enemy, scene)
    onScene()
  }
  function change(go = false) {
    const plan = JSON.stringify([s.expanded, s.decor])
    if (go || (s.room === 'home' && layout !== plan)) restore()
    layout = plan
    audio.hit()
    dirty = true
    auto()
  }
  const view = book(s, {
    stop,
    ready,
    save,
    change,
    enemy: () => enemy,
    friend: () => world.speaker?.name,
    fight: (m) => {
      if (!ready()) return ''
      const result = enemy.act(s, world.player, m)
      if (enemy.hp > 0 || enemy.mode === 'Defeated')
        world.player.heading = Math.atan2(enemy.x - s.x, enemy.z - s.z)
      audio.hit(true)
      auto()
      return result
    },
  })
  restore()
  layout = JSON.stringify([s.expanded, s.decor])
  if (!store) view.message('Storage unavailable · export your progress')
  if (store?.recovered) view.message('Recovered your backup')
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) auto()
  })
  window.addEventListener('pagehide', auto)
  return {
    s,
    view,
    change,
    sync,
    speed: () => stats(s).speed * (enemy.evade ? 2 : 1),
    step(dt: number) {
      const day = s.day
      timeStep(s, dt)
      sync()
      s.energy = Math.min(100, s.energy + dt * 0.22)
      s.mana = Math.min(60, s.mana + dt * 0.75)
      const event = enemy.step(s, world.player, dt)
      if (event === 'Defeat') {
        s.hp = 50
        travel(s, -1)
        change(true)
        view.message('Mira brought you home. Your bag is safe.')
      } else if (event) {
        view.message(event)
        audio.hit(true)
        auto()
      }
      if (day !== s.day) change()
    },
    frame(dt: number, yaw: number) {
      elapsed += dt
      saveAge += dt
      if (saveAge > 12) auto()
      audio.tick(dt)
      farm(elapsed, dirty)
      dirty = false
      out?.animate(elapsed)
      fx(dt, enemy)
      view.update(yaw)
      if (first) {
        first = false
        if (!s.created && location.search !== '?audit') view.show('Welcome')
      }
    },
  }
}
