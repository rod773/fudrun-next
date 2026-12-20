/**
 * Player physics for FUD RUN.
 * The runner moves across 3 lanes, can jump, and takes damage on collision.
 */

export const LANES = [-1, 0, 1] // left, center, right
export const LANE_X: Record<number, number> = { '-1': -80, '0': 0, '1': 80 }

export interface RunnerState {
  x: number // current lane index (-1, 0, 1)
  targetX: number // target lane
  y: number // vertical position (0 = ground)
  vy: number // vertical velocity
  onGround: boolean
  laneChanging: boolean
  invincible: number // ms of invincibility remaining
  dead: boolean
  stride: number // run-cycle phase 0..1 (drives the sprite sheet frame)
  airTime: number // ms spent airborne during the current jump
  landing: number // ms of landing animation remaining
}

export const INITIAL_RUNNER: RunnerState = {
  x: 0,
  targetX: 0,
  y: 0,
  vy: 0,
  onGround: true,
  laneChanging: false,
  invincible: 0,
  dead: false,
  stride: 0,
  airTime: 0,
  landing: 0,
}

const GRAVITY = 0.0018 // per ms^2
// Tuned to the reference jump: ~150 px apex and ~0.82 s of airtime, which is
// what the back.webp jump frames are keyed to.
const JUMP_FORCE = -0.735
const LANE_SPEED = 0.0012 // per ms

export function updateRunner(
  runner: RunnerState,
  dt: number,
  input: { left: boolean; right: boolean; jump: boolean },
  powerActive: boolean,
  speed = 10
): RunnerState {
  let r = { ...runner }

  if (r.dead) return r

  // Invincibility timer
  if (r.invincible > 0) {
    r.invincible = Math.max(0, r.invincible - dt)
  }

  // Run-cycle phase — same rate as the reference (dt in seconds, speed-scaled).
  r.stride = (r.stride + (dt / 1000) * (1.55 + speed * 0.032)) % 1
  if (!r.onGround) r.airTime += dt
  if (r.landing > 0) r.landing = Math.max(0, r.landing - dt)

  // Lane change input
  if (!r.laneChanging && r.onGround) {
    if (input.left && r.x > -1) {
      r.targetX = r.x - 1
      r.laneChanging = true
    } else if (input.right && r.x < 1) {
      r.targetX = r.x + 1
      r.laneChanging = true
    }
  }

  // Jump input
  if (input.jump && r.onGround) {
    r.vy = JUMP_FORCE
    r.onGround = false
  }

  // Move toward target lane
  if (r.laneChanging) {
    const dir = r.targetX > r.x ? 1 : -1
    r.x += dir * LANE_SPEED * dt
    if ((dir > 0 && r.x >= r.targetX) || (dir < 0 && r.x <= r.targetX)) {
      r.x = r.targetX
      r.laneChanging = false
    }
  }

  // Apply gravity
  r.vy += GRAVITY * dt
  r.y += r.vy * dt

  // Ground collision
  if (r.y > 0) {
    r.y = 0
    r.vy = 0
    if (!r.onGround) {
      // Touchdown: restart the run cycle and play the landing frames,
      // exactly like the reference's touchdown().
      r.landing = 193 // ms (reference: .193s)
      r.stride = 0
      r.airTime = 0
    }
    r.onGround = true
  }

  return r
}

export function getRunnerScreenX(runner: RunnerState): number {
  return LANE_X[runner.x as keyof typeof LANE_X] ?? 0
}

export function collideWith(runner: RunnerState, obstacle: { x: number; y: number; w: number; h: number; lane: number }): boolean {
  const rx = getRunnerScreenX(runner)
  const ry = runner.y
  const rw = 40
  const rh = 50

  const ox = LANE_X[obstacle.lane as keyof typeof LANE_X] ?? 0
  const oy = obstacle.y

  const dx = Math.abs(rx - ox)
  const dy = Math.abs(ry - oy)

  return dx < (rw / 2 + obstacle.w / 2 - 10) && dy < (rh / 2 + obstacle.h / 2 - 10)
}
