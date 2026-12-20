/**
 * Scoring logic for FUD RUN.
 * Pure functions for distance, stash, multiplier, and best-score tracking.
 */

export interface ScoreState {
  distance: number // meters run
  sats: number // collected stack
  best: number // best distance ever
  multiplier: number // current score multiplier
  cycle: number // current cycle (1-based)
  stage: string // e.g. 'CRYPTO WINTER'
  lives: number // conviction hearts (0-3)
  powerCharge: number // 0-1 charge for Diamond Hands
  powerActive: boolean
  powerTimeLeft: number
}

export const INITIAL_SCORE: ScoreState = {
  distance: 0,
  sats: 0,
  best: 0,
  multiplier: 1,
  cycle: 1,
  stage: 'CRYPTO WINTER',
  lives: 3,
  powerCharge: 0,
  powerActive: false,
  powerTimeLeft: 0,
}

const STAGES = ['CRYPTO WINTER', 'BEAR MARKET', 'ACCUMULATION', 'BULL RUN', 'EUPHORIA']
const STAGE_INTERVAL = 800 // meters per stage change

export function getStage(distance: number): string {
  const idx = Math.floor(distance / STAGE_INTERVAL) % STAGES.length
  return STAGES[idx]
}

export function getCycle(distance: number): number {
  return Math.floor(distance / 1600) + 1
}

/**
 * Forward speed in m/s — the reference's cruise(): starts at 10, ramps to
 * 16.7 over the first lap, then eases toward ~29.5 in endless play.
 */
export function cruise(distance: number): number {
  const lap = distance / 1600
  return 10 + 6.7 * Math.min(1, lap) + 12.8 * (1 - Math.exp(-0.22 * Math.max(0, lap - 1)))
}

export function updateScore(
  state: ScoreState,
  dt: number,
  collectedCoin: boolean,
  hitObstacle: boolean,
  usePower: boolean
): ScoreState {
  let s = { ...state }

  // Distance increases over time at the reference's cruise speed.
  s.distance += (cruise(s.distance) * dt) / 1000

  // Collect coin
  if (collectedCoin) {
    s.sats += 10 * s.multiplier
  }

  // Hit obstacle
  if (hitObstacle) {
    s.lives = Math.max(0, s.lives - 1)
  }

  // Stage
  s.stage = getStage(s.distance)
  s.cycle = getCycle(s.distance)

  // Power charge
  if (s.powerActive) {
    s.powerTimeLeft -= dt
    if (s.powerTimeLeft <= 0) {
      s.powerActive = false
      s.powerTimeLeft = 0
    }
  } else if (s.powerCharge < 1) {
    s.powerCharge = Math.min(1, s.powerCharge + dt / 4000) // charge over 4 seconds
  }

  // Use power
  if (usePower && s.powerCharge >= 1 && !s.powerActive) {
    s.powerActive = true
    s.powerTimeLeft = 5500 // 5.5 seconds
    s.powerCharge = 0
  }

  // Best distance
  if (s.distance > s.best) {
    s.best = Math.floor(s.distance)
  }

  return s
}

export function formatDistance(m: number): string {
  return Math.floor(m).toString()
}

export function formatSats(s: number): string {
  return Math.floor(s).toLocaleString()
}
