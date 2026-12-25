import type { CameraRig } from './camera'
import { text } from '../ui/strings'
import type { villageUI } from '../ui/village'
export function controls(
  canvas: HTMLCanvasElement,
  rig: CameraRig,
  ui: ReturnType<typeof villageUI>,
  cross: () => void,
) {
  const key = new Set<string>(),
    points = new Map<number, PointerEvent>()
  const id = (s: string) => document.getElementById(s)!
  const stick = id('stick'),
    knob = stick.firstElementChild as HTMLElement,
    run = id('run')
  const dialog = document.querySelector('dialog')!
  const axis = { x: 0, z: 0 }
  let joystick = -1,
    sprint = -1
  function stop() {
    key.clear()
    points.clear()
    joystick = sprint = -1
    axis.x = axis.z = 0
    knob.style.transform = ''
    run.classList.remove('active')
  }
  function pause() {
    stop()
    if (dialog.open) dialog.close()
    else {
      id('guide').textContent = getComputedStyle(stick).display === 'none' ? text.guide : text.touch
      id('resume').textContent = text.resume
      dialog.showModal()
    }
  }
  id('pause').onclick = id('resume').onclick = pause
  id('reset').onclick = () => rig.reset()
  id('plus').onclick = () => rig.magnify(1.18)
  id('minus').onclick = () => rig.magnify(1 / 1.18)
  ui.mapBtn.onclick = () => {
    stop()
    ui.show()
  }
  ui.button.onclick = () => {
    stop()
    cross()
  }
  window.addEventListener('blur', stop)
  document.addEventListener('visibilitychange', stop)
  window.addEventListener('keydown', (e) => {
    if (document.querySelector("#book[open]") || e.repeat || dialog.open || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.code === 'KeyM') {
      stop()
      ui.show()
      return
    }
    if (ui.map.open) return
    if (e.code === 'KeyE' || e.code === 'Space') {
      if (!ui.button.hidden) {
        e.preventDefault()
        stop()
        cross()
      }
      return
    }
    if (e.code === 'Escape') return pause()
    if (e.code === 'KeyQ') rig.desired -= Math.PI / 4
    if (e.code === 'KeyR') rig.desired += Math.PI / 4
    if (e.code === 'Home') rig.reset()
    key.add(e.code)
  })
  window.addEventListener('keyup', (e) => key.delete(e.code))
  canvas.onwheel = (e) => {
    e.preventDefault()
    rig.magnify(Math.exp(-e.deltaY * 0.0015))
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    points.set(e.pointerId, e)
  }
  canvas.onlostpointercapture = (e) => points.delete(e.pointerId)
  canvas.onpointermove = (e) => {
    const old = points.get(e.pointerId)
    if (!old) return
    if (points.size === 1) rig.desired -= (e.clientX - old.clientX) * 0.008
    if (points.size === 2) {
      const b = [...points.values()].find((p) => p.pointerId !== e.pointerId)!
      const distance = (p: PointerEvent) =>
        Math.max(12, Math.hypot(b.clientX - p.clientX, b.clientY - p.clientY))
      rig.magnify(distance(e) / distance(old))
    }
    points.set(e.pointerId, e)
  }
  function drag(e: PointerEvent) {
    if (e.pointerId !== joystick) return
    const box = stick.getBoundingClientRect(),
      x = e.clientX - box.left - box.width / 2,
      z = e.clientY - box.top - box.height / 2
    const radius = box.width * 0.33,
      scale = Math.max(radius, Math.hypot(x, z))
    axis.x = x / scale
    axis.z = z / scale
    knob.style.transform = 'translate(' + axis.x * radius + 'px,' + axis.z * radius + 'px)'
  }
  stick.onpointerdown = (e) => {
    if (joystick !== -1) return
    joystick = e.pointerId
    stick.setPointerCapture(joystick)
    drag(e)
  }
  stick.onpointermove = drag
  stick.onlostpointercapture = () => {
    joystick = -1
    axis.x = axis.z = 0
    knob.style.transform = ''
  }
  run.onpointerdown = (e) => {
    sprint = e.pointerId
    run.setPointerCapture(sprint)
    run.classList.add('active')
  }
  run.onlostpointercapture = () => {
    sprint = -1
    run.classList.remove('active')
  }
  const held = (a: string, b: string) => Number(key.has(a) || key.has(b))
  return {
    stop,
    get paused() {
      return !!document.querySelector("#book[open]") || dialog.open || ui.map.open || document.hidden
    },
    sample: () => ({
      x: axis.x + held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft'),
      z: axis.z + held('KeyS', 'ArrowDown') - held('KeyW', 'ArrowUp'),
      fast: sprint !== -1 || !!held('ShiftLeft', 'ShiftRight'),
    }),
  }
}
