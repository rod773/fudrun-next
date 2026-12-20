/**
 * Obstacle generation for FUD RUN.
 * Procedurally generates FUD posts, barriers, beams, and whale waves.
 */

import { cruise } from './score'

export type ObstacleType = 'fud' | 'barrier' | 'beam' | 'wave' | 'coin'

export interface Obstacle {
  id: number
  type: ObstacleType
  lane: number // -1, 0, 1
  x: number // world x (distance-based)
  y: number // screen y offset
  w: number
  h: number
  passed: boolean
}

let nextId = 0

export function newObstacle(type: ObstacleType, lane: number, x: number): Obstacle {
  const baseW = type === 'beam' ? 600 : type === 'wave' ? 400 : 50
  const baseH = type === 'beam' ? 40 : type === 'wave' ? 20 : 60
  return {
    id: nextId++,
    type,
    lane,
    x,
    y: type === 'beam' ? 0 : type === 'wave' ? 30 : 0,
    w: baseW,
    h: baseH,
    passed: false,
  }
}

const TYPE_WEIGHTS: Record<ObstacleType, number> = {
  fud: 40,
  barrier: 25,
  beam: 15,
  wave: 10,
  coin: 30,
}

function pickType(): ObstacleType {
  const r = Math.random() * 100
  let acc = 0
  for (const [type, w] of Object.entries(TYPE_WEIGHTS) as [ObstacleType, number][]) {
    acc += w
    if (r < acc) return type
  }
  return 'fud'
}

export function generateObstacles(
  distance: number,
  cycle: number,
  existing: Obstacle[],
  spawnAhead: number
): Obstacle[] {
  let lastX = distance
  if (existing.length > 0) {
    lastX = Math.max(distance, ...existing.map((o) => o.x))
  }

  // Remove obstacles the camera has already passed.
  const filtered = existing.filter((o) => o.x > distance - 10)

  // Spawn new ones ahead — reference cadence: max(18.65, v·1.025) + rand·1.97.
  const speed = cruise(distance)
  while (lastX < distance + spawnAhead) {
    const nextX = lastX + Math.max(18.65, speed * 1.025) + Math.random() * 1.97
    const type = pickType()
    const lane = [-1, 0, 1][Math.floor(Math.random() * 3)]

    if (type === 'coin' && Math.random() < 0.5) {
      for (let i = 0; i < 3; i++) {
        filtered.push(newObstacle('coin', lane, nextX + i * 3.7))
      }
      lastX = nextX + 2 * 3.7
    } else {
      filtered.push(newObstacle(type, lane, nextX))
      lastX = nextX
    }
  }

  return filtered
}

/** Obstacles are fixed in the world — the runner's distance advances past them. */
export function updateObstacles(obstacles: Obstacle[], _dt: number, _speed: number): Obstacle[] {
  return obstacles
}

export function collideWith(
  runner: { x: number; y: number },
  obstacle: { x: number; y: number; w: number; h: number; lane: number },
  distance: number
): boolean {
  // Reference collision band: the item hits the player between ~0.3 and 6.5 m
  // ahead (where the lane widths line up under the perspective projection).
  const z = obstacle.x - distance
  if (z < 0.3 || z > 6.5) return false

  // Gates and waves span every lane — they are cleared by jumping.
  const wide = obstacle.w > 200
  if (wide) return Math.abs(runner.y - obstacle.y) < 60

  // Posts and liquidation columns: lane dodge only, taller than the jump.
  return Math.abs(runner.x - obstacle.lane) <= 0.55
}
