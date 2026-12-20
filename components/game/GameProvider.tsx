'use client'

import { createContext, useContext, useCallback, useMemo, useRef, useState, useEffect } from 'react'
import { get, put } from '@/lib/storage'
import { tr, type Lang } from '@/lib/i18n'
import { setMuted, playSound } from '@/components/game/engine/audio'
import { INITIAL_SCORE, type ScoreState, updateScore, cruise } from '@/components/game/engine/score'
import { INITIAL_RUNNER, type RunnerState, updateRunner } from '@/components/game/engine/runner'
import { generateObstacles, updateObstacles, type Obstacle, collideWith } from '@/components/game/engine/obstacles'

type Scene = 'menu' | 'alley' | 'play' | 'over' | 'help' | 'decision' | 'daily'

type GameContextType = {
  scene: Scene
  lang: Lang
  muted: boolean
  asset: 'btc' | 'eth'
  best: number
  score: ScoreState
  runner: RunnerState
  obstacles: Obstacle[]
  renderTick: number
  paused: boolean
  fullscreen: boolean
  camera: 'front' | 'side' | null
  auto: 'stunt' | 'return' | null
  reel: boolean
  powerCharge: number
  powerActive: boolean
  setScene: (s: Scene) => void
  setLang: (l: Lang) => void
  toggleMuted: () => void
  toggleAsset: () => void
  startGame: () => void
  handleInput: (key: string, down: boolean) => void
  handleTouch: (dir: 'left' | 'right' | 'up' | 'tap') => void
  restart: () => void
  togglePause: () => void
  toggleFullscreen: () => void
  setCamera: (c: 'front' | 'side' | null) => void
  setAuto: (a: 'stunt' | 'return' | null) => void
  setReel: (r: boolean) => void
  usePower: () => void
}

const GameContext = createContext<GameContextType | null>(null)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [scene, setScene] = useState<Scene>('menu')
  const [lang, setLangState] = useState<Lang>('en')
  const [muted, setMutedState] = useState(false)
  const [asset, setAssetState] = useState<'btc' | 'eth'>('btc')
  const [best, setBest] = useState(0)
  const [renderTick, setRenderTick] = useState(0)
  const [paused, setPausedState] = useState(false)
  const [fullscreen, setFullscreenState] = useState(false)
  const [camera, setCameraState] = useState<'front' | 'side' | null>(null)
  const [auto, setAutoState] = useState<'stunt' | 'return' | null>(null)
  const [reel, setReelState] = useState(false)

  const scoreRef = useRef<ScoreState>(INITIAL_SCORE)
  const runnerRef = useRef<RunnerState>(INITIAL_RUNNER)
  const obstaclesRef = useRef<Obstacle[]>([])
  const inputRef = useRef({ left: false, right: false, jump: false })
  const rafRef = useRef<number | null>(null)
  const frameTickRef = useRef(0)
  const pauseRef = useRef(false)
  const lastCycleRef = useRef(0)

  useEffect(() => {
    const storedLang = (get('lang') as Lang) || 'en'
    const storedMuted = get('mute') === '1'
    const storedAsset = (get('asset') as 'btc' | 'eth') || 'btc'
    const storedBest = Math.max(0, Number(get('best')) || 0)

    setLangState(storedLang)
    setMutedState(storedMuted)
    setAssetState(storedAsset)
    setBest(storedBest)
    setMuted(storedMuted)
  }, [])

  useEffect(() => {
    document.body.dataset.scene = scene
  }, [scene])

  useEffect(() => {
    document.body.dataset.asset = asset.toUpperCase()
  }, [asset])

  useEffect(() => {
    document.body.dataset.paused = String(paused)
  }, [paused])

  useEffect(() => {
    document.body.dataset.fullscreen = String(fullscreen)
  }, [fullscreen])

  useEffect(() => {
    document.body.dataset.camera = camera ?? ''
  }, [camera])

  useEffect(() => {
    document.body.dataset.auto = auto ?? ''
  }, [auto])

  useEffect(() => {
    document.body.dataset.reel = String(reel)
  }, [reel])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    put('lang', l)
  }, [])

  const toggleMuted = useCallback(() => {
    const next = !muted
    setMutedState(next)
    put('mute', next ? 1 : 0)
    setMuted(next)
  }, [muted])

  const toggleAsset = useCallback(() => {
    const next: 'btc' | 'eth' = asset === 'btc' ? 'eth' : 'btc'
    setAssetState(next)
    put('asset', next)
  }, [asset])

  const resetGame = useCallback(() => {
    scoreRef.current = INITIAL_SCORE
    runnerRef.current = INITIAL_RUNNER
    obstaclesRef.current = []
    inputRef.current = { left: false, right: false, jump: false }
    lastCycleRef.current = 0
  }, [])

  const startGame = useCallback(() => {
    resetGame()
    setScene('alley')
    playSound('start')
  }, [resetGame])

  const restart = useCallback(() => {
    startGame()
  }, [startGame])

  const togglePause = useCallback(() => {
    if (scene !== 'play') return
    const next = !paused
    setPausedState(next)
    pauseRef.current = next
    if (next) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    } else {
      rafRef.current = requestAnimationFrame(tickLoop)
    }
  }, [scene, paused])

  const toggleFullscreen = useCallback(() => {
    const el = document.documentElement
    if (!fullscreen) {
      el.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [fullscreen])

  const setCamera = useCallback((c: 'front' | 'side' | null) => {
    setCameraState(c)
  }, [])

  const setAuto = useCallback((a: 'stunt' | 'return' | null) => {
    setAutoState(a)
  }, [])

  const setReel = useCallback((r: boolean) => {
    setReelState(r)
  }, [])

  const usePower = useCallback(() => {
    const s = scoreRef.current
    if (s.powerCharge >= 1 && !s.powerActive) {
      scoreRef.current = { ...s, powerActive: true, powerTimeLeft: 5500, powerCharge: 0 }
      setRenderTick((t) => t + 1)
      playSound('power')
    }
  }, [])

  const handleInput = useCallback((key: string, down: boolean) => {
    if (paused) return
    const k = key.toLowerCase()
    if (k === 'arrowleft' || k === 'a') inputRef.current.left = down
    if (k === 'arrowright' || k === 'd') inputRef.current.right = down
    if (k === ' ' || k === 'arrowup' || k === 'w') inputRef.current.jump = down
    if (k === 'e' && down) {
      const s = scoreRef.current
      if (s.powerCharge >= 1 && !s.powerActive) {
        scoreRef.current = { ...s, powerActive: true, powerTimeLeft: 5500, powerCharge: 0 }
        setRenderTick((t) => t + 1)
        playSound('power')
      }
    }
  }, [muted, paused])

  const handleTouch = useCallback((dir: 'left' | 'right' | 'up' | 'tap') => {
    if (paused) return
    if (dir === 'left') {
      inputRef.current.left = true
      setTimeout(() => (inputRef.current.left = false), 150)
    }
    if (dir === 'right') {
      inputRef.current.right = true
      setTimeout(() => (inputRef.current.right = false), 150)
    }
    if (dir === 'up' || dir === 'tap') {
      inputRef.current.jump = true
      setTimeout(() => (inputRef.current.jump = false), 150)
    }
  }, [paused])

  function tickLoop(now: number) {
    if (pauseRef.current || scene !== 'play') return
    let last = performance.now()
    const STEP = 1 / 120
    let acc = 0

    function tick(n: number) {
      if (pauseRef.current || scene !== 'play') return
      const dt = Math.min((n - last) / 1000, 0.05)
      last = n
      acc += dt

      let stepped = false
      while (acc >= STEP) {
        acc -= STEP
        const stepMs = STEP * 1000

        const speed = cruise(scoreRef.current.distance)
        runnerRef.current = updateRunner(runnerRef.current, stepMs, inputRef.current, scoreRef.current.powerActive, speed)
        scoreRef.current = updateScore(scoreRef.current, stepMs, false, false, false)

        let obs = updateObstacles(obstaclesRef.current, stepMs, speed)
        obs = generateObstacles(scoreRef.current.distance, scoreRef.current.cycle, obs, 95)
        obstaclesRef.current = obs

        const runner = runnerRef.current
        if (!runner.dead && runner.invincible <= 0) {
          for (const o of obs) {
            if (collideWith(runner, o, scoreRef.current.distance)) {
              playSound('hit')
              runnerRef.current = { ...runner, invincible: 1200 }
              scoreRef.current = {
                ...scoreRef.current,
                lives: Math.max(0, scoreRef.current.lives - 1),
              }
              break
            }
          }
        }

        if (scoreRef.current.lives <= 0) {
          runnerRef.current = { ...runnerRef.current, dead: true }
        }

        let collected = false
        obstaclesRef.current = obs.filter((o) => {
          if (o.type === 'coin' && !o.passed) {
            const laneGap = Math.abs(runnerRef.current.x - o.lane) * 80
            const dy = Math.abs(runnerRef.current.y - o.y)
            const z = o.x - scoreRef.current.distance
            if (z > -1 && z < 6.5 && laneGap < 40 && dy < 60) {
              collected = true
              return false
            }
          }
          return true
        })
        if (collected) {
          const s = scoreRef.current
          scoreRef.current = { ...s, sats: s.sats + 10 * s.multiplier }
          playSound('coin')
        }

        const s = scoreRef.current
        if (s.powerActive) {
          s.powerTimeLeft -= stepMs
          if (s.powerTimeLeft <= 0) {
            s.powerActive = false
            s.powerTimeLeft = 0
          }
        } else if (s.powerCharge < 1) {
          s.powerCharge = Math.min(1, s.powerCharge + stepMs / 4000)
        }

        frameTickRef.current += 1
        stepped = true
      }

      if (stepped) {
        setRenderTick((t) => t + 1)
        if (scoreRef.current.lives <= 0) {
          setScene('over')
        } else {
          const curCycle = Math.floor(scoreRef.current.distance / 1600)
          if (curCycle > lastCycleRef.current && curCycle > 0) {
            lastCycleRef.current = curCycle
            pauseRef.current = true
            if (rafRef.current !== null) {
              cancelAnimationFrame(rafRef.current)
              rafRef.current = null
            }
            setScene('decision')
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
  }

  useEffect(() => {
    if (scene !== 'play') {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      return
    }
    rafRef.current = requestAnimationFrame(tickLoop)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [scene])

  const score = scoreRef.current
  const runner = runnerRef.current
  const obstacles = obstaclesRef.current
  const powerCharge = score.powerCharge
  const powerActive = score.powerActive

  const value = useMemo(
    () => ({
      scene,
      lang,
      muted,
      asset,
      best,
      score,
      runner,
      obstacles,
      renderTick,
      paused,
      fullscreen,
      camera,
      auto,
      reel,
      powerCharge,
      powerActive,
      setScene,
      setLang,
      toggleMuted,
      toggleAsset,
      startGame,
      handleInput,
      handleTouch,
      restart,
      togglePause,
      toggleFullscreen,
      setCamera,
      setAuto,
      setReel,
      usePower,
    }),
    [scene, lang, muted, asset, best, score, runner, obstacles, renderTick, paused, fullscreen, camera, auto, reel, powerCharge, powerActive, setScene, setLang, toggleMuted, toggleAsset, startGame, handleInput, handleTouch, restart, togglePause, toggleFullscreen, setCamera, setAuto, setReel, usePower]
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
