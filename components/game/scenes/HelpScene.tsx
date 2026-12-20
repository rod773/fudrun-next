'use client'

import { useGame } from '../GameProvider'
import { XIcon, CoinIcon, ShieldIcon } from '../ui/icons'
import { tr } from '@/lib/i18n'

/**
 * "How to play" card — mirrors the reference's #veil / #card / #guide markup.
 * Opened from the menu (#help), closed with the X, the backdrop, or GOT IT.
 */
export function HelpScene() {
  const { scene, setScene, lang } = useGame()

  if (scene !== 'help') return null

  return (
    <div
      id="veil"
      onClick={(e) => {
        if (e.target === e.currentTarget) setScene('menu')
      }}
    >
      <section role="dialog" id="card" aria-modal="true" aria-labelledby="heading">
        <button id="close" className="chip" aria-label="Close" onClick={() => setScene('menu')}>
          <XIcon size={20} />
        </button>
        <div id="kicker">FUD RUN</div>
        <h2 id="heading">{lang === 'fr' ? 'COMMENT JOUER' : 'HOW TO PLAY'}</h2>
        <div id="guide">
          <div>
            <span className="tipart post"><b>FUD</b></span>
            <p>{tr('tip1', lang)}</p>
          </div>
          <div>
            <span className="tipart hurdle"><b>REKT</b></span>
            <p>{tr('tip2', lang)}</p>
          </div>
          <div>
            <span className="tipart rooftop"><b>2D</b></span>
            <p>{tr('tip5', lang)}</p>
          </div>
          <div>
            <span className="tipart liq"><b>100x</b></span>
            <p>{tr('tip6', lang)}</p>
          </div>
          <div>
            <span className="tipart bitcoin"><CoinIcon size={35} /></span>
            <p>{tr('tip3', lang)}</p>
          </div>
          <div>
            <span className="tipart gem"><ShieldIcon size={35} /></span>
            <p>{tr('tip4', lang)}</p>
          </div>
        </div>
        <div className="options">
          <button id="mainAction" className="primary" onClick={() => setScene('menu')}>
            <span>
              <b>{lang === 'fr' ? 'COMPRIS' : 'GOT IT'}</b>
            </span>
          </button>
        </div>
      </section>
    </div>
  )
}
