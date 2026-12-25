import { Batch, oak, timber, bark, stone, cream, leaf, random } from './palette'
import type { Building } from './plan'
import { facade } from './facade'
import { Color } from 'three'
export function flowers(b: Batch, x: number, y: number, z: number) {
  const rng = random(Math.floor(1000 * x + z * 713))
  for (let i = 0; i < 6; i++) {
    const u = x + rng() * 0.7 - 0.35,
      v = z + rng() * 0.32 - 0.16
    b.rock(leaf, u, y, v, 0.18, 0.155, 0.17)
    b.rock(['#ff6951', '#fff4db', '#ffc638'][i % 3], u, y + 0.145, v, 0.094)
  }
}
export function cottage(building: Building) {
  const teal = building.id !== 'home'
  const rng = random(building.x * 2018)
  const shades = [0.42, 0.77, 1, 1.27].map(
    (v) => '#' + new Color(building.color).multiplyScalar(v).getHexString(),
  )
  const b = new Batch()
  const roof = teal ? shades : ['#a43727', '#d84b2d', '#ed6037', '#f17940']
  b.box(stone, 0, 0.23, 0, 5.29, 0.51, 4.1)
  for (let i = -4; i <= 4; i++) b.box(i % 2 ? stone : '#928475', i * 0.57, 0.24, 2.073, 0.53, 0.37, 0.17)
  b.box(building.id === 'barn' ? '#b64734' : cream, 0, 1.73, 0, 5, 2.63, 3.96)
  for (const s of [-1, 1]) {
    for (const x of [-2.46, -0.79, 0.79, 2.46]) b.box(timber, x, 1.72, s * 1.982, 0.148, 2.7, 0.14)
    for (const z of [-1, 0, 1]) b.box(timber, s * 2.49, 1.74, z, 0.15, 2.68, 0.122)
    for (const h of [0.56, 2.72, 3.06]) b.box(timber, 0, h, 0, 5.22, 0.15, 4.19)
    b.box(oak, 0, 4.01, s * 2, 0.17, 2.15, 0.16)
    // Gable infill follows the roof pitch
    for (let i = 0; i < 18; i++) b.box(cream, 0, 3.08 + i * 0.104, s * 1.91, 5.05 - i * 0.278, 0.113, 0.155)
    for (const x of [-1.6, 1.6]) {
      b.box(bark, x, 1.705, s * 2.04, 1.17, 1.38, 0.124)
      b.box('#ffbd54', x, 1.73, s * 2.105, 0.94, 1.096, 0.053)
      b.box(timber, x, 1.74, s * 2.15, 0.088, 1.11, 0.068)
      b.box(timber, x, 1.79, s * 2.15, 1.02, 0.091, 0.068)
      b.box(oak, x, 1.149, s * 2.2, 1.28, 0.258, 0.4)
      flowers(b, x, 1.343, s * 2.25)
      b.box(timber, x, 2.483, s * 2.17, 1.32, 0.12, 0.33)
    }
    b.box(timber, s * 1.451, 3.923, 0, 3.94, 0.23, 5.22, 0, 0, -s * 0.653)
    for (let i = 0; i < 7; i++) {
      const r = 0.2 + i * 0.439
      for (let j = 0; j < 9; j++) {
        b.box(
          roof[1 + Math.floor(rng() * 3)],
          s * r,
          5.215 - r * 0.763,
          -2.296 + j * 0.574,
          0.646,
          0.148,
          0.569,
          0,
          0,
          -s * 0.59,
        )
      }
    }
    for (const j of [-1, 1]) {
      b.box(roof[0], s * 1.53, 4.046, j * 2.61, 4.032, 0.244, 0.174, 0, 0, -s * 0.653)
      b.box(timber, s * 1.557, 3.524, j * 2.043, 0.132, 1.79, 0.14, 0, 0, -s * 0.874)
    }
    b.box(bark, s * 3.084, 2.844, 0, 0.174, 0.246, 5.32)
    for (const v of [-1.52, 1.52]) {
      b.box(oak, s * 2.6, 2.36, v, 0.159, 0.735, 0.158, 0, 0, -s * 0.78)
    }
  }
  for (let i = 0; i < 11; i++) b.tube(roof[0], 0, 5.23, -2.52 + i * 0.5, 0.22, 0.22, 0.49, 8) // ridge caps
  b.box(roof[0], 0, 5.2, 0, 0.37, 0.239, 5.34)
  b.box(stone, 1.693, 4.399, -0.972, 0.639, 2.389, 0.672)
  for (let j = 0; j < 4; j++)
    b.box(j === 3 ? bark : '#c08d6c', 1.693, 4.96 + j * 0.203, -0.972, 0.751, 0.096, 0.772)
  b.box(bark, 0, 1.299, 2.075, 1.446, 2.303, 0.209)
  for (let j = 0; j < 6; j++)
    b.box(teal ? oak : '#247276', -0.503 + 0.201 * j, 1.302, 2.194, 0.19, 2.057, 0.112)
  for (const y of [0.61, 1.92]) b.box(teal ? timber : '#184453', 0, y, 2.27, 1.176, 0.12, 0.078)
  b.rock('#ffd255', 0.413, 1.178, 2.387, 0.094)
  for (let j = 0; j < 2; j++)
    b.box(stone, 0, 0.096 + j * 0.12, 2.541 - j * 0.214, 1.738 - j * 0.119, 0.189, 0.755)
  b.box(timber, 0, 2.65, 2.282, 1.926, 0.154, 0.944, 0.17)
  for (const v of [-1, 1]) {
    b.rock(timber, 0, 3.88, v * 2.105, 0.518, 0.518, 0.129)
    b.rock('#ffb549', 0, 3.88, v * 2.181, 0.349, 0.349, 0.134)
    b.box(timber, 0, 3.88, v * 2.302, 0.068, 0.738, 0.064)
    b.box(timber, 0, 3.88, v * 2.302, 0.738, 0.068, 0.064)
  }
  facade(b, building)
  return b.mesh()
}
export function tree(pine: boolean, hue: number) {
  const rng = random(hue * 27)
  const b = new Batch()
  b.tube(timber, 0, 1.25, 0, 0.145, 0.338, 2.5, 7)
  for (const s of [-1, 1]) b.tube(timber, 0.4 * s, 1.635, 0, 0.085, 0.152, 1.315, 6, -s * 0.81)
  if (pine) {
    for (let i = 0; i < 4; i++)
      b.tube(
        ['#1d594c', '#26715a', '#378764', '#68ab67'][i],
        0,
        1.956 + i * 0.845,
        0,
        0.014,
        1.497 - 0.222 * i,
        2.41,
        9,
      )
  } else {
    const colors = [
      ['#508434', '#79ac38', '#accf45'],
      ['#317449', '#539935', '#8fbe38'],
      ['#c46232', '#ee9330', '#ffbe41'],
    ][hue]
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4,
        k = i < 4 ? 0 : 1
      b.rock(
        colors[k],
        Math.cos(a) * (0.94 - 0.32 * k),
        2.245 + 0.67 * k + rng() * 0.444,
        Math.sin(a) * (0.94 - 0.32 * k),
        1.155,
        1.127,
        1.103,
      )
    }
    b.rock(colors[2], -0.16, 3.844, 0, 1.294, 1.029, 1.216)
  }
  return b.mesh()
}
export function lantern(b: Batch, x: number, z: number) {
  b.tube(bark, x, 1.166, z, 0.083, 0.138, 2.337)
  b.tube(stone, x, 0.194, z, 0.223, 0.289, 0.399)
  b.box('#ffcf59', x, 2.573, z, 0.388, 0.47, 0.391)
  for (const s of [-1, 1])
    for (const t of [-1, 1]) b.box(bark, x + 0.2 * s, 2.573, z + 0.2 * t, 0.052, 0.504, 0.052)
  b.tube('#334854', x, 2.991, z, 0.04, 0.473, 0.38, 4)
  b.tube(bark, x, 2.318, z, 0.385, 0.227, 0.183, 4)
  b.rock('#edac48', x, 3.221, z, 0.087)
}
