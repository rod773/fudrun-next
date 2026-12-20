'use client'

import { MenuScene } from './scenes/MenuScene'
import { AlleyScene } from './scenes/AlleyScene'
import { PlayScene } from './scenes/PlayScene'
import { ResultScene } from './scenes/ResultScene'
import { HelpScene } from './scenes/HelpScene'
import { DecisionScene } from './scenes/DecisionScene'
import { DailyScene } from './scenes/DailyScene'
import { TopBar } from './ui/TopBar'
import { IconDefs } from './ui/icons'

export function GameScene() {
  return (
    <div id="game">
      <IconDefs />
      <video id="take" playsInline muted disablePictureInPicture preload="auto" aria-hidden="true" hidden />
      <div id="glow" />
      <TopBar />
      <MenuScene />
      <AlleyScene />
      <PlayScene />
      <ResultScene />
      <HelpScene />
      <DecisionScene />
      <DailyScene />
      <div id="boss" hidden><span></span><i></i></div>
      <div id="hint"></div>
    </div>
  )
}
