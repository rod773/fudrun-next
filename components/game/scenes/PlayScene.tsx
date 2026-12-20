'use client'

import { useEffect, useRef, useCallback } from 'react'
import { useGame } from '../GameProvider'
import { paintSky, drawScene, zoneAt, type SceneRun } from '../art/ref/scene'
import { coin, halo } from '../art/ref/art'
import { preloadRunnerSprites } from '../art/spriteRunner'
import { preloadIdle, disposeIdle, drawIdle } from '../art/idle'
import { cruise } from '../engine/score'
import { HUD } from '../ui/HUD'
import { PowerIndicator } from '../ui/PowerIndicator'

/**
 * Gameplay scene. The canvases mirror the reference's #sky/#track pair:
 * #sky holds the static backdrop (city + ground), #track is fully repainted
 * each tick by drawScene() — a port of Road.scene().
 *
 * The canvases are always mounted (like the reference) so the menu shows a
 * live backdrop with a demo runner and coins behind the intro overlay.
 */
export function PlayScene() {
  const { scene, runner, obstacles, score, handleInput, handleTouch } = useGame()

  const skyCanvasRef = useRef<HTMLCanvasElement>(null)
  const trackCanvasRef = useRef<HTMLCanvasElement>(null)
  const sizeRef = useRef({ w: 0, h: 0 })

  // Keep the canvases matched to the viewport (reference Road.size()).
  useEffect(() => {
    preloadRunnerSprites()
    const skyCanvas = skyCanvasRef.current
    const trackCanvas = trackCanvasRef.current
    if (!skyCanvas || !trackCanvas) return

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const pr = Math.min(window.devicePixelRatio || 1, 1.8, 2300 / Math.max(w, h))
      sizeRef.current = { w, h }
      for (const q of [skyCanvas, trackCanvas]) {
        q.width = Math.round(w * pr)
        q.height = Math.round(h * pr)
        q.style.width = w + 'px'
        q.style.height = h + 'px'
        q.getContext('2d')?.setTransform(pr, 0, 0, pr, 0, 0)
      }
      const skyCtx = skyCanvas.getContext('2d')
      if (skyCtx) paintSky(skyCtx, w, h)
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // Menu hero: the reference's standing Klintoshi on a glowing ring platform
  // (idle.js) — the body breathes from bodies.webp while the head tracks the
  // pointer. Layout mirrors Road.home() so the hero sits where it does on the
  // reference landing page.
  useEffect(() => {
    if (scene !== 'menu') return
    const canvas = trackCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (!sizeRef.current.w || !sizeRef.current.h) return

    preloadIdle()
    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf: number | null = null
    let t = 0
    let last = performance.now()

    const drawDemo = (now: number) => {
      const { w, h } = sizeRef.current
      if (w && h) {
        const dt = Math.min(0.085, (now - last) / 1000)
        last = now
        if (motion) t += dt

        const small = w / h <= 0.9
        const mid = small ? w * 0.59 : w / 2 + Math.min(w * 0.181, h * 0.295)
        const personH = small
          ? Math.min(h * 0.617, w * 1.284)
          : Math.min(h * 0.926, w * 0.703)
        const personX = small ? w * 0.719 : mid
        const personY = small ? h * 0.453 : h * 0.519
        const shadowY = personY + personH * 0.432

        ctx.clearRect(0, 0, w, h)
        halo(ctx, personX, shadowY, personH * 0.21, '#020313e8', 0.18)
        drawIdle(ctx, t, personX, shadowY, personH * 0.875)

        // Coins drifting around the hero.
        for (let i = 0; i < 3; i++) {
          const a = t * 1.6 + i * 2
          const cx = personX + Math.cos(a) * personH * 0.17
          const cy = shadowY - personH * 0.34 + Math.sin(a * 1.3) * personH * 0.03
          coin(ctx, cx, cy, personH * 0.05, a, 0)
        }
      }

      raf = requestAnimationFrame(drawDemo)
    }

    raf = requestAnimationFrame(drawDemo)
    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
      disposeIdle()
    }
  }, [scene])

  // Gameplay repaint each tick.
  useEffect(() => {
    if (scene !== 'play') return
    const canvas = trackCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const { w, h } = sizeRef.current
    if (!w || !h) return

    const { zone, base, edge } = zoneAt(score.distance)
    const run: SceneRun = {
      d: score.distance,
      t: performance.now() / 1000,
      zone,
      base,
      edge,
      x: runner.x,
      y: runner.y,
      power: score.powerActive,
      flash: runner.invincible > 0 ? runner.invincible / 1200 : 0,
      speed: cruise(score.distance),
      anim: runner,
      lean: runner.laneChanging ? Math.sign(runner.targetX - runner.x) : 0,
    }
    drawScene(ctx, w, h, run, obstacles)
  }, [scene, runner, obstacles, score.distance, score.powerActive])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => handleInput(e.key, true)
    const onKeyUp = (e: KeyboardEvent) => handleInput(e.key, false)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [handleInput])

  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLCanvasElement>) => {
      const touch = e.touches[0]
      const cx = window.innerWidth / 2
      if (touch.clientX < cx - 40) handleTouch('left')
      else if (touch.clientX > cx + 40) handleTouch('right')
      else handleTouch('tap')
    },
    [handleTouch]
  )

  return (
    <>
      <canvas id="sky" ref={skyCanvasRef} aria-hidden="true" />
      <canvas id="track" ref={trackCanvasRef} aria-label="Klintoshi's course" onTouchStart={handleTouchStart} />
      {scene === 'play' && <HUD />}
      {scene === 'play' && <PowerIndicator />}
    </>
  )
}
