'use client'

import { useGame } from '../GameProvider'
import {
  TrophyIcon,
  SoundIcon,
  MuteIcon,
  ExpandIcon,
  CompressIcon,
  PauseIcon,
} from './icons'
import { tr } from '@/lib/i18n'

export function TopBar() {
  const { scene, best, muted, lang, setLang, toggleMuted, togglePause, toggleFullscreen, fullscreen } = useGame()

  if (scene === 'over') return null

  return (
    <div id="bar">
      <div className="brand">
        <img src="/icon.svg" width="40" height="40" alt="" />
        <span>KLINTOSHI</span>
        <small>#3776</small>
      </div>
      <div className="tools">
        <div className="best">
          <TrophyIcon size={13} />
          <span>{tr('best', lang)}</span>
          <strong id="record">{best.toLocaleString()} m</strong>
        </div>
        <button
          className="chip"
          id="lang"
          aria-label={lang === 'en' ? 'Switch to French' : 'Switch to English'}
          onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
        >
          {lang.toUpperCase()}
        </button>
        <button
          className="chip"
          id="sound"
          aria-label={muted ? 'Unmute' : 'Mute'}
          onClick={toggleMuted}
        >
          {muted ? <MuteIcon size={22} /> : <SoundIcon size={22} />}
        </button>
        <button className="chip" id="full" aria-label="Fullscreen" onClick={toggleFullscreen}>
          {fullscreen ? <CompressIcon size={22} /> : <ExpandIcon size={22} />}
        </button>
        <button className="chip" id="pause" aria-label="Pause" onClick={togglePause}>
          <PauseIcon size={22} />
        </button>
      </div>
    </div>
  )
}
