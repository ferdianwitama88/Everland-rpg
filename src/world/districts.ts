import { Batch, oak, bark, stone, cream, timber, random } from './palette'
import { flowers } from './props'
import { tune } from '../config/tuning'
import type { Box } from '../core/motion'

export function districts(land: Batch, b: Batch, solids: Box[]) {
  const rng = random(319)
  const occluders: Batch[] = []
  const block = (x: number, z: number, w: number, d: number) => solids.push({ x, z, w, d })
  function rail(x: number, z: number, n: number, vertical = false) {
    for (let j = 0; j <= n; j++) {
      const u = x + (vertical ? 0 : j),
        v = z + (vertical ? j : 0)
      b.box(oak, u, 0.52, v, 0.16, 1.04, 0.16)
      b.tube('#efb766', u, 1.093, v, 0.047, 0.138, 0.114, 4)
      if (j < n)
        for (const h of [0.36, 0.793])
          b.box(
            timber,
            u + (vertical ? 0 : 0.5),
            h,
            v + (vertical ? 0.5 : 0),
            vertical ? 0.092 : 1,
            0.129,
            vertical ? 1 : 0.092,
          )
    }
    block(
      x + (vertical ? 0 : n / 2),
      z + (vertical ? n / 2 : 0),
      vertical ? 0.16 : n + 0.16,
      vertical ? n + 0.16 : 0.16,
    )
  }
  // Field and open-gate pasture
  rail(-14.3, -8.3, 6)
  rail(-14.3, -8.3, 7, true)
  rail(-8.3, -8.3, 7, true)
  rail(-14.3, -1.3, 2)
  rail(-10.3, -1.3, 2)
  rail(-22, -17.5, 5)
  rail(-22, -17.5, 9, true)
  rail(-17, -17.5, 6, true)
  rail(-22, -8.5, 5)
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 5; j++) {
      const u = -13.55 + 1.126 * i + (i > 1 ? 1.12 : 0),
        v = -7.46 + 1.184 * j
      land.box('#894028', u, 0.007, v, 1.097, 0.042, 1.142)
      for (const s of [-1, 0, 1]) land.box('#b06238', u + 0.338 * s, 0.037, v, 0.279, 0.06, 1.046)
      if (i === 2 || (i === 3 && j > 2)) continue
      for (const s of [-1, 1]) {
        const q = u + 0.244 * s
        if (i === 1) b.rock('#ff9d27', q, 0.157, v, 0.18, 0.168, 0.18)
        for (let k = -1; k < 2; k++)
          b.rock(
            k ? '#458338' : '#a3c73c',
            q + k * 0.086,
            0.194 + 0.05 * i,
            v,
            0.093,
            0.189 + 0.05 * i,
            0.104,
            -k * 0.619,
          )
      }
    }
  // Straw guardian, hay bales and trough
  block(-10.19, -6.28, 0.51, 0.41)
  b.box(timber, -10.19, 0.882, -6.28, 0.131, 1.793, 0.136)
  b.box('#27747a', -10.19, 1.232, -6.28, 1.37, 0.146, 0.208)
  b.tube('#3a8a89', -10.19, 1.073, -6.28, 0.206, 0.341, 0.682)
  b.rock('#ffa659', -10.19, 1.63, -6.28, 0.332)
  b.tube('#deb351', -10.19, 1.909, -6.28, 0.361, 0.543, 0.089)
  b.tube('#edbe61', -10.19, 2.041, -6.28, 0.173, 0.309, 0.269)
  for (const u of [-0.124, 0.124]) b.rock(bark, -10.19 + u, 1.667, -5.997, 0.045)
  for (const [u, v] of [
    [-20.9, -1.73],
    [-21, -16.6],
    [-20, -16.6],
    [-20.8, -15.59],
  ]) {
    b.box('#e7ae49', u, 0.418, v, 0.968, 0.825, 0.978)
    for (const a of [-1, 1]) b.box('#936035', u + 0.26 * a, 0.422, v, 0.069, 0.843, 0.989)
    block(u, v, 0.96, 0.96)
  }
  b.box(timber, -21.23, 0.286, -12.21, 0.883, 0.571, 2.29)
  b.box('#65c3c7', -21.23, 0.58, -12.21, 0.737, 0.06, 2.101)
  block(-21.23, -12.21, 0.86, 2.27)
  // Reflective shallows, water lilies and rushes
  const p = tune.pond
  for (let i = 0; i < 3; i++)
    land.tube(
      ['#dac08a', '#79ceb2', '#3baeb1'][i],
      p.x,
      0.019 + i * 0.009,
      p.z,
      p.r + 0.24 - i * 0.48,
      p.r,
      0.008,
      40,
    )
  for (let j = 0; j < 52; j++) {
    const a = (2 * Math.PI * j) / 52,
      u = p.x + Math.sin(a) * p.r,
      v = p.z + Math.cos(a) * p.r
    if (j % 3 === 0) b.rock(stone, u, 0.051, v, 0.26 + rng() * 0.21, 0.23, 0.373)
    if (j % 7 === 1) {
      for (let k = 0; k < 4; k++) {
        const h = 0.45 + rng() * 0.6
        b.tube('#72802c', u + 0.087 * k, h * 0.5, v, 0.024, 0.041, h, 5)
        b.tube('#ac5f27', u + 0.087 * k, h, v, 0.057, 0.063, 0.242, 6)
      }
    }
    if (j % 4 === 1) {
      const x = p.x + Math.sin(a) * (3.7 - rng()),
        z = p.z + Math.cos(a) * 3.28
      b.tube('#518943', x, 0.056, z, 0.391, 0.391, 0.01)
      for (const i of [-1, 0, 1])
        b.rock(i ? '#f4a0ad' : '#fff4ce', x + 0.082 * i, 0.152, z, 0.089, 0.126, 0.077, -i * 0.6)
    }
  }
  // Produce stalls
  for (const [x, z, c] of [
    [11.3, 5.5, '#d34837'],
    [18.91, 5.5, '#188780'],
    [21, 9.71, '#ad5383'],
  ] as const) {
    const b = new Batch()
    occluders.push(b)
    block(x, z, 3.09, 1.683)
    b.box(oak, x, 0.491, z, 3.06, 0.972, 1.55)
    for (const s of [-1, 1]) {
      b.box(timber, x + 1.441 * s, 1.259, z, 0.106, 2.531, 0.121)
      b.box(bark, x, s * 0.356 + 0.481, z + 0.785, 3.077, 0.104, 0.074)
    }
    for (let j = -4; j <= 4; j++) {
      const u = x + j * 0.382,
        f = j % 2 ? cream : c
      b.box(f, u, 2.396, z, 0.382, 0.126, 2.138, 0.184)
      b.box(f, u, 2.065, z + 1.021, 0.381, 0.289, 0.114)
      b.rock(f, u, 1.942, z + 1.026, 0.199, 0.129, 0.059)
      for (let k = -1; k <= 1; k++)
        b.rock(j < -1 ? '#ca302b' : j > 1 ? '#89b840' : '#ffa92d', u, 1.076, z + k * 0.358, 0.176)
    }
    for (let j = 0; j < 4; j++) b.box(timber, x - 1.519 + j * 1.016, 1.069, z, 0.061, 0.208, 1.626)
  }
  // Festival plaza with a stepped fountain, garlands and benches
  const x = 17.76,
    z = 14.58
  land.tube('#c99567', x, 0.031, z, 4.76, 4.76, 0.011, 24)
  land.tube('#f3d294', x, 0.04, z, 4.45, 4.45, 0.011, 24)
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12
    land.box(
      i % 2 ? '#ce9256' : '#fff0b3',
      x + Math.sin(a) * 4,
      0.051,
      z + Math.cos(a) * 4,
      0.42,
      0.01,
      0.42,
      0,
      a + 0.785,
    )
  }
  for (const [h, r, c] of [
    [0.141, 1.84, stone],
    [0.32, 1.64, '#c49268'],
    [0.557, 1.748, cream],
    [0.58, 1.544, '#2fb5c1'],
    [1.079, 0.319, stone],
    [1.6, 0.824, cream],
    [1.657, 0.721, '#65dada'],
    [2, 0.166, stone],
  ] as const)
    b.tube(c, x, h / 2 + 0.054, z, r, r, h, 12)
  b.rock('#ffb332', x, 2.164, z, 0.304, 0.491, 0.304)
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4
    const u = x + Math.sin(a) * 1.323,
      v = z + Math.cos(a) * 1.323
    block(u, v, 0.772, 0.772)
    for (let k = 0; k < 7; k++) {
      const d = 0.694 + k * 0.064
      b.rock(
        '#98e9ea',
        x + Math.sin(a) * d,
        1.761 - k * k * 0.027,
        z + Math.cos(a) * d,
        0.071,
        0.077 + k * 0.021,
        0.071,
      )
    }
  }
  block(x, z, 1.87, 1.87)
  for (const s of [-1, 1]) {
    const v = z + s * 3.27
    for (const t of [-1, 1]) {
      const u = x + t * 3.49
      b.box(timber, u, 1.996, v, 0.161, 4, 0.161)
      b.rock('#ffbe46', u, 4.068, v, 0.194)
      block(u, v, 0.176, 0.176)
      flowers(b, u, 0.122, v + 0.21)
    }
    const flags = new Batch()
    occluders.push(flags)
    for (let j = -8; j <= 8; j++) {
      const u = x + j * 0.41,
        h = 3.52 + j * j * 0.006
      flags.box(bark, u, h, v, 0.42, 0.031, 0.034, 0, 0, j * 0.026)
      flags.tube(['#e05941', '#ffbe43', '#22877d', cream][(j + 8) % 4], u, h - 0.231, v, 0.22, 0, 0.462, 4)
    }
    const u = x + s * 3.33
    b.box(oak, u, 0.511, z, 0.621, 0.134, 2.21)
    b.box(timber, u + s * 0.312, 0.91, z, 0.11, 0.59, 2.21)
    for (const t of [-1, 1]) b.box(bark, u, 0.264, z + 0.845 * t, 0.46, 0.49, 0.166)
    block(u, z, 0.744, 2.206)
  }
  return occluders
}
