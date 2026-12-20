'use client'

import { useGame } from '../GameProvider'
import { XIcon } from '../ui/icons'
import { tr } from '@/lib/i18n'

export function DecisionScene() {
  const { scene, setScene, lang, score, restart } = useGame()

  if (scene !== 'decision') return null

  const cycle = score.cycle
  const distance = Math.floor(score.distance)
  const sats = Math.floor(score.sats)
  const banked = Math.floor(sats / 2)
  const nextMult = (score.multiplier + 0.5).toFixed(1)

  const takeProfits = () => {
    const s = score
    const newScore = {
      ...s,
      sats: s.sats - banked,
      best: Math.max(s.best, Math.floor(s.distance)),
    }
    // We can't mutate refs directly from here; just restart to menu
    restart()
    setScene('menu')
  }

  const hold = () => {
    setScene('play')
  }

  return (
    <div id="veil">
      <section role="dialog" id="card" aria-modal="true" aria-labelledby="heading">
        <button id="close" className="chip" aria-label="Close" onClick={() => setScene('menu')}>
          <XIcon size={20} />
        </button>
        <div id="kicker">CYCLE {cycle} COMPLETE</div>
        <h2 id="heading">CASH OUT OR HODL?</h2>
        <div id="decision">
          <div className="banked">
            <div id="bankSum">{sats}</div>
            <span id="bankUnit">SATS</span>
          </div>
          <div id="bossRecap">Market Maker is watching your position.</div>
          <div className="riskRoute">
            <button id="secure" onClick={takeProfits}>
              <strong>TAKE PROFITS</strong>
              <span id="secureInfo">Bank {banked} sats, keep running</span>
            </button>
            <button id="hold" onClick={hold}>
              <strong>HODL <em id="nextMult">{nextMult}x</em></strong>
              <span id="riskInfo">Risk half for {nextMult}x multiplier</span>
            </button>
          </div>
          <div id="holdHelp">Every 1,600 m you can cash out or risk half your stack for a faster cycle.</div>
        </div>
        <div className="options">
          <button id="mainAction" className="primary" onClick={() => setScene('menu')}>
            <span><b>MENU</b></span>
          </button>
        </div>
      </section>
    </div>
  )
}
