import * as T from 'three'
import type { Box } from '../core/motion'
import { Batch, timber, oak, bark, stone, leaf, random, cream } from './palette'
import { flowers, cottage, tree, lantern } from './props'
import { districts } from './districts'
import { buildings, bridges, roadDistance, roads } from './plan'
import { tune } from '../config/tuning'

export function village(scene: T.Scene) {
  const r = random(784)
  const solids: Box[] = [],
    tall: { mesh: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>; bounds: T.Box3 }[] = []
  const block = (x: number, z: number, w: number, d: number) => solids.push({ x, z, w, d })
  const ground = new Batch(9),
    props = new Batch(9),
    water = new Batch(),
    foam = new Batch()
  const { riverX: x, riverWidth: w, bridgeWidth: d } = tune
  for (const i of [-1, 1]) {
    ground.box('#96c94b', x + i * (w / 2 + 26), -0.54, 0, 52, 1.08, 85)
    ground.box('#b98a54', x + i * (w / 2 + 0.06), -0.432, 0, 0.21, 0.75, 85)
    for (let j = -35; j < 35; j++) {
      const size = 0.16 + r() * 0.49
      const offset = 0.25 * r()
      if (bridges.every((z) => Math.abs(j - z) > d / 2 + 0.45))
        props.rock(
          j % 3 ? stone : '#867d68',
          x + i * (w / 2 - 0.05),
          -0.214,
          j + offset,
          size,
          size * 0.71,
          size,
        )
      ground.box('#64cbb1', x + i * 1.644, -0.327, j, 0.6 + r() * 0.6, 0.045, 1.03)
      if (r() < 0.6 && bridges.every((z) => Math.abs(j - z) > d / 2 + 0.4))
        flowers(props, x + i * 2.18, 0.071, j)
    }
  }
  water.box('#27adbf', x, -0.403, 0, w, 0.119, 85)
  for (let j = 0; j < 240; j++) {
    const u = x + (r() - 0.5) * 3.62,
      v = (r() - 0.5) * 62
    foam.box(j % 3 ? '#8ce3d6' : '#e5fff6', u, -0.279, v, 0.022 + r() * 0.054, 0.01, 0.12 + r() * 0.652)
  }
  const ripples = foam.mesh()
  ripples.castShadow = false
  scene.add(water.mesh(), ripples)
  for (const z of bridges) {
    for (let j = -8; j <= 8; j++) {
      const u = x + j * 0.309
      props.box([oak, '#ce9456', '#c9894b'][Math.abs(j % 3)], u, -0.072, z, 0.294, 0.196, d)
      for (const a of [-1, 1]) {
        props.tube(bark, u, 0.035, z + a * 1.436, 0.03, 0.03, 0.023)
        if (j % 4 === 0) {
          props.box(timber, u, 0.375, z + a * 1.62, 0.188, 1.198, 0.209)
          props.box('#edb75c', u, 1.001, z + a * 1.62, 0.22, 0.114, 0.236)
        }
      }
    }
    for (const a of [-1, 1]) {
      for (const y of [0.355, 0.773]) props.box(timber, x, y, z + a * 1.62, 5.189, 0.124, 0.128)
      block(x, z + a * 1.62, 5.15, 0.193)
    }
  }
  function fadeable(batch: Batch) {
    const mesh = batch.mesh()
    scene.add(mesh)
    tall.push({ mesh, bounds: new T.Box3().setFromObject(mesh) })
  }
  for (const batch of districts(ground, props, solids)) fadeable(batch)
  const glints = new Batch()
  for (let i = 0; i < 27; i++) {
    const a = i * 2.4,
      radius = 3.32 * Math.sqrt(i / 27)
    glints.box(
      '#9adeda',
      tune.pond.x + radius * Math.cos(a),
      0.05,
      tune.pond.z + radius * Math.sin(a),
      0.179 + (i % 5) * 0.089,
      0.005,
      0.026,
    )
  }
  const rippled = glints.mesh()
  rippled.castShadow = false
  scene.add(rippled)
  const sand = '#edc17b'
  for (const lane of roads) ground.box(sand, lane.x, -0.013, lane.z, lane.w, 0.058, lane.d)
  const scenery = (u: number, v: number) =>
    Math.hypot(u + 15, v - 12) < 5.5 || (u > 12 && u < 23 && v > 9) || (u < -8 && v < 0 && v > -9)
  for (let i = 0; i < 7100; i++) {
    const u = (r() - 0.5) * 44,
      v = (r() - 0.5) * 44
    if (scenery(u, v) || Math.abs(u - x) < w / 2 + 0.12) continue
    const h = roadDistance(u, v)
    if (h < 0.19) {
      if (h > -0.14 || r() < 0.22)
        ground.tube(
          h > -0.14 ? sand : r() < 0.5 ? '#daa865' : '#ffda98',
          u,
          0.021 + (0.003 * (i % 17)) / 17,
          v,
          0.077 + r() * 0.165,
          0.2,
          0.015,
          6,
        )
    } else if (i < 3200) {
      const c = r() < 0.6 ? '#83b53e' : '#acda57'
      ground.tube(c, u, 0.002, v, 0.116 + r() * 0.457, 0.12, 0.011, 7)
      if (i % 2)
        for (const a of [-1, 1])
          props.tube(
            i % 5 ? '#689f32' : '#f3db64',
            u + 0.069 * a,
            0.092,
            v,
            0.002,
            0.058,
            0.113 + r() * 0.219,
            3,
            -a * 0.45,
          )
      if (i % 11 === 0) props.rock(['#fff8cd', '#ffa631', '#ffa1ac'][i % 3], u, 0.155, v, 0.082)
    }
  }
  function place(
    mesh: ReturnType<Batch['mesh']>,
    u: number,
    v: number,
    scale: number,
    width: number,
    depth: number,
    angle = 0,
  ) {
    mesh.position.set(u, 0, v)
    mesh.scale.setScalar(scale)
    mesh.rotation.y = angle
    scene.add(mesh)
    block(u, v, width * scale, depth * scale)
    tall.push({ mesh, bounds: new T.Box3().setFromObject(mesh) })
  }
  for (const b of buildings) place(cottage(b), b.x, b.z, 1, 5.36, 4.959)
  for (let i = -7; i <= 7; i++)
    for (let j = -7; j <= 7; j++) {
      const u = i * 4.667 + r() * 1.56,
        v = j * 4.785 + r() * 1.935
      if (
        scenery(u, v) ||
        Math.abs(u - x) < 2.58 ||
        roadDistance(u, v) < 2.2 ||
        Math.hypot(u, v) < 8 ||
        (u > 7 && v > 3) ||
        (u < -15 && v < -8 && v > -21) ||
        solids.some((b) => Math.abs(u - b.x) < b.w / 2 + 2 && Math.abs(v - b.z) < b.d / 2 + 2)
      )
        continue
      place(tree(r() < 0.49, Math.floor(r() * 3)), u, v, 0.724 + r() * 0.613, 0.59, 0.592)
    }
  for (const [u, v] of [
    [-7.91, -3.45],
    [-7.45, 5.94],
    [2.39, -7.482],
    [8.69, 6.66],
    [-2.21, 8.13],
    [9.42, 17.84],
    [1.81, 12],
    [-19, 6.4],
  ]) {
    place(tree(false, u > 0 ? 1 : 0), u, v, 0.978, 0.631, 0.632)
  }
  for (const side of [-1, 1])
    for (let i = -22; i <= 22; i += 2) {
      for (const [u, v] of [
        [i, 23.83 * side],
        [23.83 * side, i],
      ]) {
        if (Math.abs(u - x) < 2) continue
        props.rock(i % 3 ? '#507939' : '#7d9f45', u, 0.332, v, 1.353, 0.74 + r() * 0.69, 1.25)
      }
    }
  function fence(start: number, v: number, count: number) {
    for (let j = 0; j <= count; j++) {
      const u = start + j * 1.263
      props.box(oak, u, 0.469, v, 0.161, 0.945, 0.179)
      props.tube('#f4be73', u, 0.99, v, 0.026, 0.147, 0.139, 4)
      if (j < count) {
        for (const y of [0.319, 0.697]) props.box('#ae6431', u + 0.631, y, v, 1.261, 0.139, 0.125)
        flowers(props, u + 0.566, 0.102, v + 0.18)
      }
    }
    block(start + count * 0.6315, v, count * 1.263 + 0.166, 0.184)
  }
  fence(-8.32, -0.381, 2)
  fence(-7.142, 4.725, 4)
  fence(8.051, -1.16, 1)
  fence(11.984, -1.16, 3)
  for (const [u, v] of [
    [2.03, 0.572],
    [7.989, 4.438],
    [-5.807, -1.593],
    [-2.142, 4.767],
    [-1.995, -8.691],
    [1.99, -12.22],
    [8.26, -8.16],
    [13, -12.42],
    [-13.26, -12.66],
    [-8.61, 14],
    [12.39, 14.11],
    [1.47, 14.05],
    [-16.95, 4.54],
    [12.5, -1.962],
  ]) {
    const lamp = new Batch()
    lantern(lamp, u, v)
    fadeable(lamp)
    block(u, v, 0.386, 0.386)
  }
  for (const [u, v] of [
    [-2.5, -2.12],
    [1.893, -3.292],
    [-6.9, 0.408],
    [2.152, 5.787],
    [9.41, 4.778],
  ]) {
    for (let j = 0; j < 6; j++)
      props.rock(
        j % 3 ? leaf : '#88b427',
        u + r() - 0.5,
        0.174,
        v + r() - 0.5,
        0.399,
        0.33 + r() * 0.351,
        0.413,
      )
    flowers(props, u, 0.236, v + 0.5)
    block(u, v, 0.949, 0.925)
  }
  // Painted crossroads marker
  props.box(timber, -2.2, 0.85, 0.537, 0.173, 1.7, 0.16)
  for (const a of [-1, 1]) {
    props.box(
      a === 1 ? '#298784' : oak,
      -2.2 + 0.082 * a,
      1.268 + 0.202 * a,
      0.68,
      1.176,
      0.327,
      0.134,
      0,
      0,
      a * 0.059,
    )
    for (const s of [-1, 1])
      props.box(
        cream,
        -2.2 + 0.468 * a,
        1.268 + 0.202 * a + 0.044 * s,
        0.756,
        0.183,
        0.054,
        0.02,
        0,
        0,
        -a * s * 0.61,
      )
  }
  block(-2.2, 0.537, 1.14, 0.26)
  // Paths disappear into wooded foothills beyond the traversal boundary.
  for (let i = 0; i < 40; i++) {
    const a = i * 2.4
    ground.rock(i % 2 ? '#80b59a' : '#6e9d8b', 38 * Math.sin(a), 0, 38 * Math.cos(a), 6, 3 + r() * 7, 6)
  }
  for (const land of ground.tiles()) {
    land.castShadow = false
    scene.add(land)
  }
  for (const tile of props.tiles()) scene.add(tile)
  const ray = new T.Ray()
  return {
    solids,
    animate(time: number, dt: number, player: T.Vector3, camera: T.Camera) {
      rippled.position.x = 0.26 * Math.sin(time * 1.68)
      rippled.position.z = 0.17 * Math.cos(time * 1.26)
      ripples.position.z = Math.sin(time * 0.24) * 2.5
      ripples.position.x = Math.sin(time * 1.4) * 0.085
      ray.origin.copy(player)
      ray.origin.y += 0.9
      camera.getWorldDirection(ray.direction).negate()
      for (const { mesh, bounds } of tall) {
        const fade = ray.intersectsBox(bounds)
        ray.origin.y += 0.79
        const coversHead = ray.intersectsBox(bounds)
        ray.origin.y -= 0.79
        const mat = mesh.material
        mat.opacity = T.MathUtils.damp(mat.opacity, fade || coversHead ? 0.135 : 1, 18, dt)
        const transparent = mat.opacity < 0.99
        if (mat.transparent !== transparent) {
          mat.transparent = transparent
          mat.depthWrite = !transparent
          mat.needsUpdate = true
        }
      }
    },
  }
}
