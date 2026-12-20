'use client'

import { useState } from 'react'
import { useGame } from '../GameProvider'
import { PlayIcon, BookIcon, TrophyIcon } from '../ui/icons'
import { TokenPicker } from '../ui/TokenPicker'
import { ControlsHints } from '../ui/ControlsHints'
import { TipDialog } from '../ui/TipDialog'
import { tr } from '@/lib/i18n'

export function MenuScene() {
  const { scene, setScene, lang } = useGame()
  const [tipOpen, setTipOpen] = useState(false)

  if (scene !== 'menu') return null

  return (
    <>
      <section id="intro" aria-label="FUD RUN">
        <div className="introText">
          <h1>
            <img id="wordmark" src="/fudrun.svg" width="574" height="423" alt="FUD RUN" />
          </h1>
          <p className="tagline" data-t="tagline">
            {tr('tagline', lang)}
          </p>
          <div className="chooseRow">
            <TokenPicker />
            <button id="openDaily" type="button" onClick={() => setScene('daily')}>
              <TrophyIcon size={22} />
              <span data-t="daily">{tr('daily', lang)}</span>
            </button>
          </div>
          <div className="playrow">
            <button id="start" className="primary" onClick={() => setScene('play')}>
              <span>
                <PlayIcon size={32} />
                <b data-t="start">{tr('start', lang)}</b>
              </span>
            </button>
            <div className="more">
              <button id="help" className="secondary" onClick={() => setScene('help')}>
                <BookIcon size={26} />
                <span data-t="help">{tr('help', lang)}</span>
              </button>
            </div>
          </div>
        </div>
        <div className="credit">
          <button
            type="button"
            id="openGas"
            aria-haspopup="dialog"
            aria-controls="gasDialog"
            onClick={() => setTipOpen(true)}
          >
            <svg aria-hidden="true"><use href="#ethicon" /></svg>
            <span data-t="tipGas">{tr('tipGas', lang)}</span>
          </button>
        </div>
        <img id="playArt" src="/play.jpg" alt="" aria-hidden="true" />
        <ControlsHints />
      </section>
      <TipDialog open={tipOpen} onClose={() => setTipOpen(false)} />
    </>
  )
}
