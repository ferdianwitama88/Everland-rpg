import type { Building } from './plan'
import { Batch, bark, cream, timber, oak, stone } from './palette'

const gold = '#ffc651',
  slate = '#334457'
export function facade(b: Batch, { id, color }: Building) {
  const shop = id === 'store' || id === 'inn'
  if (shop) {
    for (let j = -6; j <= 6; j++) {
      const fabric = j % 2 ? cream : color
      b.box(fabric, j * 0.443, 2.73, 2.58, 0.447, 0.106, 1.36, 0.26)
      b.box(fabric, j * 0.443, 2.45, 3.21, 0.447, 0.233, 0.084)
      b.rock(fabric, j * 0.443, 2.35, 3.21, 0.226, 0.141, 0.052)
    }
  }
  if (id === 'hall' || id === 'guild' || id === 'barn') {
    b.box(cream, 0, 5.44, -0.61, 1.55, 2.32, 1.56)
    for (const s of [-1, 1]) {
      b.box(timber, 0.758 * s, 5.6, 0.17, 0.12, 2, 0.106)
      b.box(color, s * 2.34, 2.09, 2.276, 0.467, 2.15, 0.071)
      b.box(gold, s * 2.34, 1.58, 2.332, 0.24, 0.24, 0.038, 0, 0, 0.785)
    }
    b.box(bark, 0, 6.61, -0.61, 2.01, 0.17, 2.01)
    b.tube(color, 0, 7.54, -0.61, 0.034, 1.56, 1.81, 4)
    b.rock(gold, 0, 8.42, -0.61, 0.183)
    b.box(timber, 0, 8.9, -0.61, 0.06, 1, 0.06)
    b.box(id === 'barn' ? '#cc4335' : color, 0.507, 9.09, -0.61, 1, 0.61, 0.076)
    b.box(gold, 0.3, 9.09, -0.553, 0.26, 0.26, 0.06, 0, 0, 0.78)
    b.rock(bark, 0, 5.97, 0.182, 0.549, 0.549, 0.12)
    b.rock(cream, 0, 5.97, 0.252, 0.459, 0.459, 0.117)
    b.box(slate, 0, 6.102, 0.378, 0.055, 0.323, 0.052)
    b.box(slate, 0.101, 5.902, 0.378, 0.263, 0.048, 0.052, 0, 0, -0.62)
  }
  if (id === 'forge') {
    for (const x of [-1.5, 1.45]) {
      b.box('#795048', x, 4.21, -0.5, 0.91, 4.818, 0.94)
      for (const y of [4.82, 5.32, 5.82, 6.51]) b.box(slate, x, y, -0.5, 1.006, 0.13, 1.01)
      b.box('#e77133', x, 6.623, -0.5, 0.695, 0.038, 0.652)
    }
  }
  if (id === 'barn') {
    for (const s of [-1, 1]) {
      b.box('#a93726', s * 0.642, 1.421, 2.41, 1.265, 2.542, 0.128)
      b.box(cream, s * 0.642, 1.421, 2.495, 0.107, 2.766, 0.066, 0, 0, s * 0.44)
      b.box(cream, s * 1.31, 1.45, 2.504, 0.151, 2.858, 0.155)
    }
  }
  // Hand-painted gable medallions
  if (id === 'home' || id === 'cabin' || id === 'lodge') return
  b.rock(bark, 0, 3.9, 2.362, 0.812, 0.793, 0.142)
  b.rock(color, 0, 3.9, 2.461, 0.69, 0.689, 0.123)
  const stamp = (x: number, y: number, w: number, h: number, tilt = 0, c = cream) =>
    b.box(c, x, 3.9 + y, 2.61, w, h, 0.049, 0, 0, tilt)
  if (id === 'clinic') {
    stamp(0, 0, 0.24, 0.89)
    stamp(0, 0, 0.89, 0.24)
  }
  if (id === 'forge') {
    stamp(-0.08, -0.09, 0.139, 0.611, -0.53, oak)
    stamp(0.1, 0.195, 0.694, 0.301, -0.53, stone)
  }
  if (id === 'guild')
    for (const i of [-1, 1]) {
      stamp(0, 0, 0.097, 1, i * 0.74)
      stamp(0.19 * i, -0.21, 0.356, 0.098, i * 0.74, gold)
    }
  if (id === 'store') {
    stamp(0, -0.132, 0.68, 0.413)
    stamp(0, 0.14, 0.394, 0.354, 0, gold)
    stamp(0, 0.14, 0.236, 0.204, 0, color)
  }
  if (id === 'inn') {
    stamp(0, -0.07, 0.77, 0.243)
    for (const i of [-1, 0, 1]) stamp(0.19 * i, 0.225, 0.066, 0.188, 0.23)
  }
  if (id === 'hall' || id === 'barn')
    for (const i of [-1, 0, 1]) stamp(i * 0.186, 0, 0.11, 0.68 - Math.abs(i) * 0.14, -i * 0.45, gold)
}
