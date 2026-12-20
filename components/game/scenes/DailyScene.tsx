'use client'

import { useGame } from '../GameProvider'
import { XIcon, TrophyIcon } from '../ui/icons'
import { tr } from '@/lib/i18n'

export function DailyScene() {
  const { scene, setScene, lang, best } = useGame()

  if (scene !== 'daily') return null

  const runs = [
    { rank: 1, name: '@degen', distance: 8420, net: 12400 },
    { rank: 2, name: '@hodler', distance: 7180, net: 9800 },
    { rank: 3, name: '@bear', distance: 6900, net: 8100 },
  ]

  return (
    <div id="veil">
      <section role="dialog" id="card" aria-modal="true" aria-labelledby="heading">
        <button id="close" className="chip" aria-label="Close" onClick={() => setScene('menu')}>
          <XIcon size={20} />
        </button>
        <div id="kicker">DAILY CHALLENGE</div>
        <h2 id="heading">TODAY'S COURSE</h2>
        <div id="sessionTitle">
          <TrophyIcon size={14} />
          <span>FUD RUN DAILY</span>
        </div>
        <p className="raceInfo">{tr('format', lang)}</p>
        <div id="boardWrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>{tr('trader', lang)}</th>
                <th>{tr('distance', lang)}</th>
                <th>{tr('net', lang)}</th>
              </tr>
            </thead>
            <tbody id="board">
              {runs.map((r) => (
                <tr key={r.rank} className={r.rank === 1 ? 'myRun' : ''}>
                  <td>{r.rank}</td>
                  <td>{r.name}</td>
                  <td>{r.distance.toLocaleString()} m</td>
                  <td>{r.net.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p id="standings">Your best: {best.toLocaleString()} m</p>
        </div>
        <div className="options">
          <button id="mainAction" className="primary" onClick={() => setScene('menu')}>
            <span><b>{tr('menu', lang)}</b></span>
          </button>
        </div>
      </section>
    </div>
  )
}
