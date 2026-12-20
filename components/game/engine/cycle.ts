/**
 * Market cycle logic for FUD RUN.
 * Determines stage, difficulty, and power-up availability based on distance.
 */

export const CYCLE_STAGES = [
  { name: 'CRYPTO WINTER', color: '#412277', threshold: 0 },
  { name: 'BEAR MARKET', color: '#2d1b4a', threshold: 800 },
  { name: 'ACCUMULATION', color: '#1a2a3a', threshold: 1600 },
  { name: 'BULL RUN', color: '#0b3d2e', threshold: 3200 },
  { name: 'EUPHORIA', color: '#3d0b1e', threshold: 6400 },
] as const

export type CycleStage = (typeof CYCLE_STAGES)[number]

export function getStageForDistance(distance: number): CycleStage {
  let stage: CycleStage = CYCLE_STAGES[0]
  for (const s of CYCLE_STAGES) {
    if (distance >= s.threshold) stage = s
  }
  return stage
}

export function getSpeedMultiplier(cycle: number): number {
  return 1 + (cycle - 1) * 0.15
}

export function isPowerUnlockDistance(distance: number): boolean {
  return distance >= 1600
}
