import type { Game } from '../gameplay/state'
import { Group, MathUtils, Object3D } from 'three'
import type { Box, Point } from '../core/motion'
import { Batch, bark, cream, oak } from '../world/palette'
import { distance, type Building } from '../world/plan'

interface Resident extends Point {
  name: string
  line: string
  hat: 'straw' | 'cap' | 'bun' | 'chef'
  color: string
}
const locals: Record<Exclude<Building['id'], 'home'>, [string, string, Resident['hat']]> = {
  barn: ['Wren', 'The trough is full. All we need now is a herd.', 'straw'],
  store: ['Finn', 'We hang striped canvas out on market days.', 'cap'],
  inn: ['Basil', 'I let the bread rise beside the hearth.', 'chef'],
  guild: ['Rune', 'Two ways across the river. Take the north bridge for Town Hall.', 'cap'],
  forge: ['Cora', 'Hear that ring? Good iron sings.', 'bun'],
  clinic: ['Sage', 'The mint by Lily Pond is good for a long walk.', 'bun'],
  hall: ['Alba', 'We raise the festival flags on the east bank.', 'cap'],
  cabin: ['Pip', 'Iris has the golden roof across the creek.', 'straw'],
  lodge: ['Iris', 'The market sets up just north of my cottage.', 'bun'],
}
const outdoors: Resident[] = [
  {
    name: 'Mira',
    line: 'Welcome! Your cottage has a red roof and a teal door.',
    x: 1.76,
    z: -0.97,
    hat: 'bun',
    color: '#be4352',
  },
  {
    name: 'Toma',
    line: 'See the straw hat? That’s our very best scarecrow.',
    x: -12.58,
    z: -0.54,
    hat: 'straw',
    color: '#267765',
  },
  {
    name: 'Nell',
    line: 'The lilies open first on the sunny bank.',
    x: -9.28,
    z: 10.59,
    hat: 'cap',
    color: '#416698',
  },
  {
    name: 'Kit',
    line: 'Try the apples from the west bank!',
    x: 13.45,
    z: 6.51,
    hat: 'straw',
    color: '#d57726',
  },
  {
    name: 'Sol',
    line: 'A coin in the fountain for a bright spring.',
    x: 16.17,
    z: 16.88,
    hat: 'cap',
    color: '#865782',
  },
]
function person(person: Resident, index: number) {
  const b = new Batch(),
    { color, hat } = person
  const skin = ['#e89c65', '#995536', '#ffd3a3', '#c2764b'][index % 4],
    hair = ['#6e3525', '#392a39', '#d67538', '#653333'][index % 4]
  for (const s of [-1, 1]) {
    b.rock(bark, s * 0.14, 0.168, 0.023, 0.127, 0.17, 0.178)
    b.rock('#344355', s * 0.14, 0.391, 0, 0.119, 0.21, 0.114)
    b.rock(color, s * 0.333, 0.793, 0, 0.128, 0.239, 0.145, s * 0.21)
    b.rock(skin, s * 0.37, 0.566, 0.07, 0.097, 0.121, 0.113)
  }
  b.tube(color, 0, 0.737, 0, 0.248, 0.344, 0.649, 10)
  b.tube(bark, 0, 0.687, 0, 0.301, 0.312, 0.088, 10)
  b.tube(cream, 0, 1.06, 0, 0.227, 0.314, 0.126, 10)
  b.rock(hair, 0, 1.519, -0.044, 0.487, 0.471, 0.45)
  b.rock(skin, 0, 1.409, 0.116, 0.436, 0.398, 0.391)
  for (const s of [-1, 1]) {
    b.rock('#282637', 0.171 * s, 1.389, 0.465, 0.04, 0.075, 0.035)
    b.rock(hair, s * 0.368, 1.579, 0.22, 0.119, 0.214, 0.139, s * 0.361)
    b.rock(hair, s * 0.19, 1.71, 0.33, 0.211, 0.124, 0.137, s * 0.284)
    b.rock('#ff9a71', s * 0.269, 1.315, 0.417, 0.06, 0.019, 0.026)
  }
  if (hat === 'bun') {
    b.rock(hair, 0, 1.941, -0.207, 0.27, 0.29, 0.28)
    b.rock('#ffc753', 0.28, 1.819, 0.288, 0.104)
  } else if (hat === 'chef') {
    b.tube(cream, 0, 1.885, 0, 0.414, 0.409, 0.249)
    for (const x of [-0.25, 0, 0.25]) b.rock(cream, x, 2.067, 0, 0.31, 0.29, 0.327)
  } else {
    b.tube(
      hat === 'straw' ? '#ffc369' : color,
      0,
      1.823,
      0,
      0.427,
      hat === 'straw' ? 0.685 : 0.469,
      0.112,
      13,
    )
    b.tube(hat === 'straw' ? '#f2b655' : color, 0, 1.987, 0, 0.281, 0.401, 0.263, 12)
    b.tube(hat === 'straw' ? color : oak, 0, 1.915, 0, 0.397, 0.416, 0.083, 12)
  }
  const mesh = b.mesh()
  mesh.castShadow = false
  mesh.position.set(person.x, 0.042, person.z)
  return mesh
}
export function residents(root: Object3D, solids: Box[], site?: Building) {
  const group = new Group()
  root.add(group)
  let people = outdoors
  if (site) {
    people = []
    if (site.id !== 'home') {
      const [name, line, hat] = locals[site.id]
      const counter = ['store', 'inn', 'guild', 'forge', 'hall'].includes(site.id)
      people.push({ name, line, hat, color: site.color, x: counter ? 0 : 1.196, z: counter ? -1.88 : -1.12 })
    }
  }
  const start = solids.length
  const figures = people.map((p, i) => {
    const model = person(p, site ? site.id.length : i)
    model.rotation.y = !site && p.x < 0 ? 1 : 0
    solids.push({ x: p.x, z: p.z, w: 0.5, d: 0.5 })
    group.add(model)
    return model
  })
  return (time: number, dt: number, player: Point, state?: Game) => {
    let speaker: Resident | undefined
    figures.forEach((f, i) => {
      const local = people[i],
        collider = solids[start + i]
      const morning = state?.minutes ?? 420
      const wet = state && [2, 3, 5].includes(state.weather)
      const shift = site ? 0 : wet ? -0.44 : morning >= 840 ? 0.42 : 0
      const rest = morning < 360 || morning >= 1200
      f.visible = !rest
      if (rest) {
        collider.x = 100
        return
      }
      const next = local.x + shift
      if (Math.hypot(player.x - next, player.z - local.z) > 0.71) {
        f.position.x = MathUtils.damp(f.position.x, next, 1.4, dt)
        collider.x = f.position.x
      }
      const p = { ...local, x: f.position.x },
        d = distance(player, p)
      if (d < 2.19) speaker = p
      const yaw = d < 3.65 ? Math.atan2(player.x - p.x, player.z - p.z) : Math.sin(time * 0.58 + i) * 0.244
      const delta = yaw - f.rotation.y
      f.rotation.y += Math.atan2(Math.sin(delta), Math.cos(delta)) * MathUtils.damp(0, 1, 6, dt)
      f.scale.y = 1 + Math.sin(3 * time + i) * 0.013
    })
    return speaker
  }
}
