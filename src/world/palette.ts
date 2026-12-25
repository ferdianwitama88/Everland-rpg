import * as T from 'three'

// These immutable unit positions are shared across builds. No GPU resources are
// allocated for the templates. Only the resulting spatial batches are uploaded.
function vertices(g: T.BufferGeometry) {
  const data = g.index ? g.toNonIndexed() : g
  return data.attributes.position.array
}
const cube = vertices(new T.BoxGeometry())
const pebble = vertices(new T.IcosahedronGeometry(1))
const stonework = vertices(new T.DodecahedronGeometry(1))
const rings = new Map<number, ReturnType<typeof vertices>>()
function ring(sides: number, disk: boolean) {
  const key = disk ? -sides : sides
  if (!rings.has(key))
    rings.set(
      key,
      vertices(
        disk ? new T.CircleGeometry(1, sides).rotateX(-Math.PI / 2) : new T.CylinderGeometry(1, 1, 1, sides),
      ),
    )
  return rings.get(key)!
}
export class Batch {
  private cells = new Map<string, Batch>()
  constructor(private cellSize = 0) {}
  *tiles() {
    for (const cell of this.cells.values()) yield cell.mesh()
  }
  private positions: number[] = []
  private colors: number[] = []
  private color = new T.Color()
  private add(
    points: ReturnType<typeof vertices>,
    c: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    rx = 0,
    ry = 0,
    rz = 0,
    top = w,
  ) {
    if (this.cellSize) {
      const id = Math.floor(x / this.cellSize) + ',' + Math.floor(z / this.cellSize)
      if (!this.cells.has(id)) this.cells.set(id, new Batch())
      this.cells.get(id)!.add(points, c, x, y, z, w, h, d, rx, ry, rz, top)
      return
    }
    const { r, g, b } = this.color.set(c)
    const sx = Math.sin(rx),
      cx = Math.cos(rx),
      sy = Math.sin(ry),
      cy = Math.cos(ry),
      sz = Math.sin(rz),
      cz = Math.cos(rz)
    // Match the prop builder's X, Z, Y rotation order.
    for (let i = 0; i < points.length; i += 3) {
      const high = top !== w && points[i + 1] > 0
      const u = points[i] * (high ? top : w),
        v = points[i + 1] * h,
        l = points[i + 2] * (high ? top : d)
      const a = cx * v - sx * l,
        k = sx * v + cx * l,
        j = cz * u - sz * a
      this.positions.push(x + cy * j + sy * k, y + sz * u + cz * a, z - sy * j + cy * k)
      this.colors.push(r, g, b)
    }
  }
  box(c: string, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0, ry = 0, rz = 0) {
    this.add(cube, c, x, y, z, w, h, d, rx, ry, rz)
  }
  rock(c: string, x: number, y: number, z: number, w: number, h = w, d = w, tilt = 0) {
    this.add(w < 0.22 ? pebble : stonework, c, x, y, z, w, h, d, 0, x + z, tilt)
  }
  tube(c: string, x: number, y: number, z: number, top: number, r: number, h: number, n = 8, rz = 0) {
    if (h < 0.017) this.add(ring(n, true), c, x, y + h / 2, z, top, 1, top)
    else this.add(ring(n, false), c, x, y, z, r, h, r, 0, 0, rz, top)
  }
  mesh() {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    g.computeVertexNormals()
    const mesh = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, flatShading: true }))
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
}
export const timber = '#804630',
  bark = '#563335',
  oak = '#be7542',
  stone = '#afa794',
  cream = '#ffedbe',
  leaf = '#598932'
export function random(seed: number) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
