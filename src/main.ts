import { session } from './gameplay/session'
import { tune } from './config/tuning'
import * as T from 'three'
import './ui/style.css'
import { text } from './ui/strings'
import { CameraRig } from './engine/camera'
import { controls } from './engine/input'
import { Clock } from './core/motion'
import { loadHero } from './entities/hero'
import { Zones } from './world/zones'
import { villageUI } from './ui/village'
import './ui/village.css'
import './ui/book.css'

const loading = document.querySelector<HTMLElement>('#loading')!
async function start() {
  const canvas = document.querySelector('canvas')!
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const scene = new T.Scene(),
    rig = new CameraRig()
  const sky = (scene.background = new T.Color('#bfe8db'))
  scene.fog = new T.Fog('#cfe6d1', 42, 67)
  const mobile = matchMedia('(pointer:coarse)').matches
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const sun = new T.DirectionalLight('#fff0ce', 2.05)
  sun.position.set(-22, 38, 16)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(2048)
  Object.assign(sun.shadow.camera, { left: -34, right: 34, bottom: -34, top: 34, near: 0.1, far: 99 })
  sun.shadow.normalBias = 0.032
  sun.shadow.bias = -0.00024
  const ambient = new T.HemisphereLight('#fff8f2', '#c4accb', 1.83)
  scene.add(sun, ambient)
  let quality = 1
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, quality === 0 ? 1 : quality === 2 ? 2 : mobile ? 1.45 : 1.8),
    )
    renderer.setSize(w, h, false)
    rig.resize(w, h)
  }
  resize()
  window.addEventListener('resize', resize)
  const hero = await loadHero()
  const world = new Zones(scene),
    ui = villageUI(world)
  scene.add(hero.scene)
  const veil = document.getElementById('veil')!
  let transitioning = false
  const clock = new Clock(),
    input = controls(canvas, rig, ui, () => {
      if (transitioning || !world.action) return
      transitioning = true
      veil.classList.add('on')
      window.setTimeout(() => {
        world.cross()
        game.sync()
        game.change()
        const inside = !!world.current
        rig.switchZone(inside, world.player.x, world.player.z)
        sky.set(inside ? '#3c3844' : '#bfe8db')
        ambient.intensity = inside ? 1.56 : 1.83
        sun.intensity = inside ? 1.41 : 2.05
        const extent = inside ? 8 : 34
        Object.assign(sun.shadow.camera, { left: -extent, right: extent, bottom: -extent, top: extent })
        sun.shadow.camera.updateProjectionMatrix()
        renderer.shadowMap.needsUpdate = true
        input.stop()
        ui.update()
        requestAnimationFrame(() => {
          veil.classList.remove('on')
          window.setTimeout(() => (transitioning = false), 180)
        })
      }, 190)
    })
  const game = await session(
    world,
    scene,
    hero.scene,
    sun,
    ambient,
    input.stop,
    () => {
      rig.switchZone(!!world.current, world.player.x, world.player.z)
      sky.set(world.current ? '#3c3844' : '#bfe8db')
      const extent = world.current ? 8 : 34
      Object.assign(sun.shadow.camera, { left: -extent, right: extent, bottom: -extent, top: extent })
      sun.shadow.camera.updateProjectionMatrix()
      renderer.shadowMap.needsUpdate = true
    },
    () => !transitioning,
  )
  ui.mapBtn.addEventListener('click', () => {
    if (world.region >= 0) {
      ui.map.close()
      game.view.show('Travel')
    }
  })
  const needle = document.getElementById('needle')!
  let last = performance.now(),
    time = 0
  document.addEventListener('visibilitychange', () => (last = performance.now()))
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.1, Math.max(0, (now - last) * 0.001))
    last = now
    if (input.paused) return
    if (quality !== game.s.quality) {
      quality = game.s.quality
      resize()
      renderer.shadowMap.enabled = quality > 0
      renderer.shadowMap.needsUpdate = true
    }
    time += dt
    const player = world.player
    const cmd = transitioning ? { x: 0, z: 0, fast: false } : input.sample()
    clock.advance(dt, () => {
      world.player.step(cmd, rig.yaw, game.speed())
      game.step(tune.step)
    })
    hero.update(world.player, dt)
    rig.update(hero.scene.position, dt)
    needle.style.transform = 'rotate(' + rig.yaw + 'rad)'
    world.animate(time, dt, hero.scene.position, rig.camera, rig.yaw)
    ui.update()
    game.frame(dt, rig.yaw)
    renderer.render(scene, rig.camera)
    if (loading.isConnected) loading.remove()
    if (import.meta.env.DEV || location.search === '?audit') {
      canvas.dataset.frame = JSON.stringify({
        zone: world.current?.id ?? (world.region < 0 ? 'village' : 'route' + world.region),
        transitioning,
        geometries: renderer.info.memory.geometries,
        x: player.x,
        z: player.z,
        gait: player.gait,
        yaw: rig.yaw,
        zoom: rig.camera.zoom,
        time,
        ...renderer.info.render,
      })
    }
  })
}
start().catch((e) => {
  loading.textContent = text.error
  console.error(e)
})
