import type { Game } from '../gameplay/state'
export function sound(s: Game) {
  let ctx: AudioContext | undefined,
    beat = 0,
    wait = 0
  function tone(hz: number, volume: number, duration: number, triangle = false) {
    if (!ctx || ctx.state !== 'running' || !volume) return
    const t = ctx.currentTime,
      o = ctx.createOscillator(),
      g = ctx.createGain()
    o.type = triangle ? 'triangle' : 'sine'
    o.frequency.value = hz
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(volume * 0.001, t + 0.025)
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    o.connect(g).connect(ctx.destination)
    o.start()
    o.stop(t + duration)
  }
  function unlock() {
    if (!window.AudioContext) return
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
  }
  window.addEventListener('pointerdown', unlock)
  window.addEventListener('keydown', unlock)
  return {
    hit: (low = false) => tone(low ? 138 : 698, s.effects, 0.19, true),
    tick(dt: number) {
      if (!ctx) return
      wait -= dt
      if (wait > 0) return
      wait = s.region < 0 ? 0.63 : 0.45
      const n = [0, 7, 14, 19, 16, 14, 7, 12, 5, 9, 12, 21, 16, 12, 9, 7][beat % 16]
      const root = (s.minutes > 1100 ? 130.81 : 164.81) * 2 ** ((s.region + 1) / 12)
      if (beat % 8 !== 7) tone(root * 2 ** (n / 12), s.music, 0.94)
      if (beat % 4 === 0) tone(root / 2, s.ambience, 2.5, true)
      beat++
    },
  }
}
