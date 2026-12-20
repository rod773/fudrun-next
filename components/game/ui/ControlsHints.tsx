'use client'

import { useGame } from '../GameProvider'
import { LeftArrowIcon, RightArrowIcon, UpArrowIcon } from './icons'
import { tr } from '@/lib/i18n'

export function ControlsHints() {
  const { lang } = useGame()

  return (
    <div className="controls">
      <div className="desktop">
        <kbd><LeftArrowIcon size={18} /></kbd>
        <kbd><RightArrowIcon size={18} /></kbd>
        <span>{tr('dodge', lang)}</span>
      </div>
      <div className="desktop">
        <kbd data-t="space">{tr('space', lang)}</kbd>
        <span>{tr('jump', lang)}</span>
      </div>
      <div className="touch">
        <LeftArrowIcon size={15} />
        <RightArrowIcon size={15} />
        <span>{tr('swipe', lang)}</span>
      </div>
      <div className="touch">
        <UpArrowIcon size={15} />
        <span>{tr('tap', lang)}</span>
      </div>
    </div>
  )
}
