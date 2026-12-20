/**
 * Web Audio API sound effects for FUD RUN.
 * Ported from the original game's audio system.
 */

let ac: AudioContext | null = null
let master: GainNode | null = null
let muted = false

function ensure() {
  if (muted) return
  if (!ac) {
    const Ctx = window.AudioContext || (window as any).webkitAudioContext
    if (!Ctx) return
    ac = new Ctx()
    master = ac.createGain()
    if (master) {
      master.gain.value = 0.35
      master.connect(ac.destination)
    }
  }
  if (ac.state === 'suspended') {
    ac.resume().catch(() => {})
  }
  if (master) master.gain.setTargetAtTime(0.35, ac.currentTime, 0.02)
}

export function setMuted(m: boolean) {
  muted = m
  if (m && master && ac) {
    master.gain.setTargetAtTime(0, ac.currentTime, 0.02)
  } else if (!m) {
    ensure()
  }
}

export function isMuted(): boolean {
  return muted
}

function tone(f0: number, f1: number, time: number, len: number, vol: number, wave: OscillatorType = 'sine') {
  if (!ac || muted || !master) return
  const t = ac.currentTime + time
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = wave
  osc.frequency.setValueAtTime(f0, t)
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + len * 0.83)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.007)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len)
  osc.connect(gain)
  gain.connect(master)
  osc.start(t)
  osc.stop(t + len + 0.02)
}

function sweep(freq: number, dest: number, span: number, amount: number) {
  if (!ac || muted) return
  const n = Math.floor(ac.sampleRate * span)
  const b = ac.createBuffer(1, n, ac.sampleRate)
  const d = b.getChannelData(0)
  for (let j = 0; j < n; j++) d[j] = (Math.random() * 2 - 1) * Math.sin((j / n) * Math.PI)
  const src = ac.createBufferSource()
  const filter = ac.createBiquadFilter()
  const g = ac.createGain()
  src.buffer = b
  filter.type = 'bandpass'
  filter.Q.value = 2.4
  filter.frequency.value = freq
  filter.frequency.exponentialRampToValueAtTime(dest, ac.currentTime + span)
  g.gain.value = amount
  src.connect(filter)
  filter.connect(g)
  if (master) g.connect(master)
  src.start()
}

export function playSound(name: string) {
  ensure()
  let t = ac ? ac.currentTime : 0

  switch (name) {
    case 'coin':
      tone(920, 1060, t, 0.088, 0.24)
      tone(1350, 1480, t + 0.051, 0.18, 0.13)
      break
    case 'jump':
      tone(150, 450, t, 0.22, 0.2, 'triangle')
      break
    case 'move':
      tone(425, 215, t, 0.086, 0.09, 'triangle')
      break
    case 'gravel':
      sweep(2200, 320, 0.15, 0.3)
      tone(137, 48, t, 0.18, 0.22)
      tone(77, 42, t + 0.042, 0.16, 0.14)
      break
    case 'alley':
      sweep(830, 315, 3.63, 0.045)
      tone(852, 1186, t + 0.52, 0.179, 0.042)
      tone(820, 1276, t + 0.76, 0.197, 0.035)
      break
    case 'land':
      tone(90, 41, t, 0.1, 0.19)
      break
    case 'hit':
    case 'death':
      tone(155, 30, t, 0.42, 0.29, 'sawtooth')
      tone(92, 33, t, 0.27, 0.37)
      break
    case 'death':
      [261, 207, 196, 131].forEach((f, i) => tone(f, f * 0.88, t + 0.14 * i, 0.54, 0.23, 'triangle'))
      break
    case 'stage':
    case 'clear':
    case 'power':
    case 'start':
      [330, 494, 660, 784, 988].forEach((f, i) => tone(f, f, t + 0.068 * i, 0.26, 0.15, 'triangle'))
      break
    case 'wind':
      sweep(3600, 90, 0.53, 0.64)
      tone(190, 33, t, 0.41, 0.35)
      break
    case 'strike':
      sweep(2550, 90, 0.26, 0.62)
      tone(95, 34, t, 0.25, 0.64)
      tone(877, 110, t, 0.21, 0.13, 'triangle')
      break
    case 'spin':
      sweep(131, 4000, 0.72, 0.55)
      tone(72, 359, t, 0.59, 0.13, 'triangle')
      break
    case 'focus':
      tone(620, 62, t, 0.31, 0.19, 'triangle')
      tone(93, 240, t + 0.15, 0.24, 0.18)
      break
    case 'snap':
      tone(251, 38, t, 0.34, 0.66)
      tone(824, 99, t, 0.12, 0.18, 'triangle')
      break
    case 'cut':
      tone(118, 30, t, 0.39, 0.61)
      tone(2010, 166, t, 0.09, 0.15, 'triangle')
      break
    case 'alarm':
      tone(408, 494, t, 0.12, 0.073, 'triangle')
      tone(408, 494, t + 0.115, 0.15, 0.06, 'triangle')
      break
    case 'liquidated':
      tone(196, 39, t, 0.21, 0.36)
      tone(650, 55, t, 0.14, 0.092, 'sawtooth')
      break
    case 'rescue':
      tone(495, 990, t, 0.26, 0.25)
      tone(741, 1482, t + 0.093, 0.26, 0.16)
      break
    case 'smash':
      tone(675, 100, t, 0.15, 0.15, 'sawtooth')
      break
  }
}
