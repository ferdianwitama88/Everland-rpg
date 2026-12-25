import * as T from 'three'
import { Batch, oak, bark, timber, stone, cream } from './palette'
import type { Building } from './plan'
import type { Box } from '../core/motion'
import { flowers } from './props'

const gold = '#ecad3d',
  plank = '#ac5e37',
  coal = '#302532'
export const threshold = { x: 0, z: 3.15 }
export const landing = { x: 0, z: 1.45 }
function hearth(b: Batch, x: number) {
  b.box('#985242', x, 1.84, -3.58, 2.02, 3.7, 0.66)
  for (let i = 0; i < 9; i++)
    for (let k = 0; k < 3; k++)
      b.box(i % 2 ? '#af6143' : '#bd7650', x + (k - 1) * 0.6, 0.19 + i * 0.39, -3.212, 0.574, 0.358, 0.129)
  b.box(bark, x, 1.68, -3.035, 2.4, 0.2, 0.791)
  b.box(coal, x, 0.78, -3.09, 1.321, 1.43, 0.213)
  b.box(stone, x, 0.128, -2.936, 2.16, 0.25, 0.994)
  for (const i of [-1, 0, 1]) {
    b.tube('#ff6b1e', x + 0.26 * i, 0.672, -2.817, 0, 0.243, 0.966 - 0.24 * Math.abs(i), 7, -i * 0.32)
    b.tube('#ffdc4e', x + 0.23 * i, 0.521, -2.655, 0, 0.162, 0.53, 6)
  }
  for (const i of [-1, 1]) b.box('#733e36', x + i * 0.106, 0.31, -2.593, 0.89, 0.16, 0.211, 0, i * 0.55)
}
function bed(b: Batch, x: number, z: number, color: string) {
  b.box(timber, x, 0.332, z, 1.831, 0.441, 2.747)
  b.box(cream, x, 0.662, z, 1.712, 0.272, 2.567)
  b.box(color, x, 0.757, z + 0.407, 1.79, 0.267, 1.863)
  b.box(cream, x, 0.91, z + 0.981, 1.797, 0.045, 0.13)
  b.box(cream, x, 0.91, z + 0.735, 1.797, 0.045, 0.064)
  b.rock('#fff3da', x, 0.885, z - 0.905, 0.813, 0.16, 0.351)
  for (const a of [-1, 1]) {
    b.box(oak, x, 0.739, z + 1.349 * a, 1.881, a === 1 ? 0.563 : 1.092, 0.136)
    for (const s of [-1, 1]) {
      b.box(bark, x + s * 0.837, 0.654, z + a * 1.336, 0.144, 1.336, 0.144)
      b.rock(gold, x + s * 0.837, 1.365, z + a * 1.336, 0.106)
    }
  }
}
function table(b: Batch, x: number, z: number, w: number, d: number, h: number) {
  for (const a of [-1, 1])
    for (const s of [-1, 1])
      b.box(bark, x + a * (w / 2 - 0.135), h / 2, z + s * (d / 2 - 0.135), 0.148, h, 0.148)
  b.box(oak, x, h - 0.067, z, w, 0.134, d)
}
function shelf(b: Batch, x: number, id: Building['id']) {
  b.box(bark, x, 1.434, -3.514, 2.304, 2.811, 0.52)
  for (let i = 0; i < 4; i++) {
    const y = 0.31 + i * 0.602
    b.box(oak, x, y, -3.342, 2.297, 0.123, 0.673)
    for (let k = 0; k < 6; k++) {
      const u = x - 0.878 + k * 0.352
      const color = ['#397368', '#dc7d3d', '#84324b', '#d4b573', '#6075a4'][(i + k) % 5]
      if (id === 'clinic' || id === 'inn' || id === 'store') {
        b.tube(color, u, y + 0.211, -3.251, 0.127, 0.146, 0.307)
        b.tube(gold, u, y + 0.418, -3.251, 0.081, 0.081, 0.14)
        b.tube(cream, u, y + 0.201, -3.251, 0.15, 0.15, 0.098)
      } else {
        b.box(color, u, y + 0.278, -3.272, 0.321, 0.438 + 0.024 * (k % 3), 0.406)
        b.box(gold, u, y + 0.173, -3.06, 0.283, 0.044, 0.017)
      }
    }
  }
}
export function interior(site: Building, suite = false) {
  const root = new T.Group(),
    solids: Box[] = []
  const block = (x: number, z: number, w: number, d: number) => solids.push({ x, z, w, d })
  const { id, color } = site,
    b = new Batch()
  b.box('#683933', 0, -0.289, 0, 10.31, 0.471, 8.277)
  for (let i = 0; i < 19; i++)
    b.box([oak, '#c98451', '#c67a46'][i % 3], 0, -0.041, -3.872 + i * 0.43, 10.014, 0.081, 0.422)
  for (const s of [-1, 1]) {
    b.box(bark, suite && s > 0 ? 8.967 : 4.967 * s, 0.189, 0, 0.21, 0.574, 8.124)
    b.box(timber, 3.023 * s, 0.163, 3.989, 3.99, 0.329, 0.223)
    b.box(oak, s * 1.042, 0.524, 3.981, 0.287, 1.072, 0.291)
    b.rock(gold, s * 1.042, 1.13, 3.981, 0.177)
    b.box(cream, s * 1.042, 1.452, 3.981, 0.125, 0.173, 0.124)
  }
  b.box(color, 0, 0.008, 0, 4.033, 0.012, 5.32)
  for (const s of [-1, 1]) {
    b.box(gold, s * 1.869, 0.017, 0, 0.084, 0.006, 5.1)
    b.box(gold, 0, 0.017, s * 2.51, 3.81, 0.006, 0.089)
    for (let j = -3; j <= 3; j++) b.box(cream, s * 1.59, 0.022, j * 0.621, 0.183, 0.004, 0.183, 0, 0.785)
  }
  b.box('#204f51', 0, 0.011, 3.267, 1.778, 0.018, 1.034)
  for (const s of [-1, 1]) b.box(gold, s * 0.149, 0.024, 3.25, 0.42, 0.008, 0.071, 0, s * 0.661)
  const wall = new Batch()
  wall.box('#ffe1ab', 0, 1.892, -3.992, 10.063, 3.813, 0.21)
  for (const y of [0.307, 1.206, 3.789]) wall.box(timber, 0, y, -3.82, 10.24, 0.185, 0.21)
  for (const x of [-4.888, -1.45, 1.45, 4.888]) wall.box(oak, x, 1.894, -3.819, 0.209, 3.805, 0.212)
  wall.box('#fff7c1', 0, 2.402, -3.816, 2.365, 2.104, 0.14)
  for (const u of [-1.184, 0, 1.184]) wall.box(timber, u, 2.372, -3.708, 0.103, 2.231, 0.176)
  for (const h of [1.3, 2.663, 3.477]) wall.box(timber, 0, h, -3.698, 2.534, 0.103, 0.189)
  for (const s of [-1, 1]) wall.box(color, s * 1.053, 2.331, -3.549, 0.389, 2.177, 0.125, 0, 0, -s * 0.117)
  if (suite) {
    b.box('#683933', 7, -0.289, 0, 4, 0.471, 8.277)
    for (let i = 0; i < 19; i++) b.box(i % 2 ? oak : '#c98451', 7, -0.041, -3.872 + i * 0.43, 4, 0.081, 0.422)
    b.box('#298183', 6.68, 0.01, 0.2, 2.92, 0.021, 5.6)
    b.box(timber, 7, 0.163, 3.989, 4, 0.329, 0.223)
    wall.box('#f4d2a4', 7, 1.892, -3.992, 4, 3.813, 0.21)
    for (const y of [0.307, 1.206, 3.789]) wall.box(timber, 7, y, -3.82, 4, 0.185, 0.21)
    wall.box(oak, 8.88, 1.894, -3.819, 0.209, 3.805, 0.212)
    shelf(b, 7, 'home')
    block(7, -3.45, 2.32, 1)
  }
  const backdrop = wall.mesh()
  root.add(backdrop)
  // Dedicated furnishings share only the room envelope and safe central aisle.
  const home = ['home', 'cabin', 'lodge'].includes(id)
  const fire = home || id === 'inn' || id === 'forge'
  if (fire) {
    hearth(b, 3.14)
    block(3.14, -3, 2.25, 1.43)
  } else {
    shelf(b, 3.11, id)
    block(3.11, -3.45, 2.32, 1)
  }
  if (home || id === 'clinic') {
    bed(b, -3.269, -1.929, home ? '#398b8d' : cream)
    block(-3.269, -1.929, 1.91, 2.843)
    table(b, 3.118, 0.28, 2.19, 1.459, 0.91)
    block(3.118, 0.28, 2.19, 1.459)
    b.tube('#268976', 3.43, 1.119, 0.071, 0.222, 0.163, 0.424)
    flowers(b, 3.43, 1.437, 0.071)
    b.box('#754139', 2.67, 0.976, 0.42, 0.618, 0.119, 0.46, 0, -0.22)
    b.box(cream, 2.67, 1.045, 0.42, 0.575, 0.039, 0.426, 0, -0.22)
    if (home) {
      b.box(timber, -3.534, 0.452, 1.31, 1.783, 0.844, 1.162)
      b.box(oak, -3.534, 0.968, 1.31, 1.825, 0.253, 1.194)
      for (const i of [-1, 1]) b.box(bark, -3.534 + 0.508 * i, 0.593, 1.31, 0.114, 1.153, 1.231)
      b.box(gold, -3.534, 0.807, 1.927, 0.228, 0.271, 0.054)
      block(-3.534, 1.31, 1.825, 1.231)
    } else {
      bed(b, -3.269, 1.894, '#7fb5a1')
      block(-3.269, 1.894, 1.91, 2.842)
    }
  } else if (id === 'barn') {
    for (const x of [-3.47, 3.47]) {
      for (let j = 0; j < 3; j++) {
        b.box(timber, x, 0.533, -2 + j * 1.8, 2.57, 1.059, 0.15)
        b.box(oak, x, 0.575, -2 + j * 1.8, 2.647, 0.124, 0.211)
      }
      for (const z of [-1.21, 0.694]) {
        b.box('#db9c37', x, 0.283, z, 2.298, 0.56, 1.542)
        for (let k = 0; k < 7; k++)
          b.box('#f4c767', x - 1 + k * 0.316, 0.574, z, 0.101, 0.044, 1.13, 0, 0.13 * k)
      }
      block(x, -0.174, 2.66, 3.828)
    }
  } else {
    shelf(b, -3.1, id)
    block(-3.1, -3.45, 2.32, 1.08)
    table(b, 0, -0.81, 4.942, 1.042, 1.057)
    b.box(plank, 0, 0.51, -0.81, 4.559, 0.977, 0.875)
    b.box(color, 0, 0.61, -0.353, 2.273, 0.67, 0.056)
    b.box(gold, 0, 0.619, -0.311, 0.387, 0.387, 0.051, 0, 0, 0.785)
    block(0, -0.81, 4.95, 1.052)
    if (id === 'inn' || id === 'store') {
      for (const a of [-1, 0, 1]) {
        b.tube(cream, 1.594 * a, 1.1, -0.824, 0.404, 0.343, 0.08)
        for (let k = -1; k <= 1; k++)
          b.rock(a === 1 ? '#ca362c' : '#f3b04d', a * 1.594 + k * 0.204, 1.261, -0.824, 0.171, 0.14, 0.192)
      }
      for (const u of [-3.331, 3.331]) {
        table(b, u, 1.924, 1.512, 1.305, 0.898)
        block(u, 1.924, 1.512, 1.305)
        b.tube('#a85e35', u, 1.038, 1.924, 0.176, 0.164, 0.28)
      }
    } else if (id === 'forge' || id === 'guild') {
      for (const u of [-1.422, 1.422]) {
        b.box(coal, u, 1.235, -0.803, 0.777, 0.349, 0.521)
        b.box(stone, u, 1.467, -0.803, 1.177, 0.157, 0.556)
        b.box(oak, u, 1.878, -0.803, 0.082, 0.88, 0.091, 0, 0, 0.28)
        b.box(coal, u - 0.121, 2.238, -0.803, 0.516, 0.255, 0.244, 0, 0, 0.28)
      }
    } else {
      for (let i = -2; i <= 2; i++) b.box(cream, i * 0.684, 1.089, -0.771, 0.556, 0.044, 0.652, 0, i * 0.086)
    }
  }
  const furniture = b.mesh()
  root.add(furniture)
  const flame = new T.PointLight(fire ? '#ff992b' : '#ffde9b', fire ? 12 : 7, 6, 2)
  flame.position.set(fire ? 3.1 : 0, 1.71, -1.95)
  root.add(flame)
  return {
    root,
    solids,
    animate(t: number, yaw: number) {
      flame.intensity = fire ? 12 + Math.sin(t * 7) + 0.6 * Math.sin(t * 13) : 7
      backdrop.visible = Math.cos(yaw) > -0.1
    },
    dispose() {
      root.removeFromParent()
      root.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose()
          obj.material.dispose()
        }
      })
      root.clear()
    },
  }
}
