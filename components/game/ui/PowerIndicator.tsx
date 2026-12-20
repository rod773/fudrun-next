'use client'

import { useEffect, useRef } from 'react'
import { useGame } from '../GameProvider'
import { ShieldIcon } from './icons'
import { tr } from '@/lib/i18n'

export function PowerIndicator() {
  const { scene, powerCharge, powerActive, usePower, lang } = useGame()
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const el = btnRef.current
    if (!el) return
    if (scene === 'play' && powerCharge >= 1 && !powerActive && !el.hidden) {
      el.hidden = false
      el.style.animation = 'none'
      el.offsetHeight
      el.style.animation = 'powerArrive .32s cubic-bezier(.22,.82,.42,1.46) both,powerShake 2.75s .32s infinite'
    } else if ((scene !== 'play' || powerActive || powerCharge < 1) && !el.hidden) {
      el.hidden = true
    }
  }, [scene, powerCharge, powerActive])

  if (scene !== 'play') return null

  const ready = powerCharge >= 1 && !powerActive

  return (
    <>
      <button
        ref={btnRef}
        id="prePower"
        type="button"
        hidden={!ready}
        onClick={usePower}
      >
        <ShieldIcon size={18} />
        <span>{tr('dodge', lang)}</span>
        {powerActive ? <kbd>E</kbd> : null}
      </button>
      <div id="power" hidden={!powerActive && powerCharge === 0}>
        <ShieldIcon size={20} />
        <span id="powerVal">{powerActive ? 'DIAMOND HANDS' : 'POWER READY'}</span>
      </div>
    </>
  )
}
