import type { Box } from '../core/motion'
export const locationOf = (i: number) => ({ x: i < 4 ? -1.56 : 6.61, z: -1.5 + (i % 4) * 1.15 })
export const footprint = (i: number): Box => ({ ...locationOf(i), w: 0.78, d: 0.78 })
