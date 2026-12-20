'use client'

import { useGame } from '../GameProvider'
import { CoinIcon, ETHIcon } from './icons'

export function TokenPicker() {
  const { asset, toggleAsset } = useGame()

  return (
    <div className="choose" role="group" aria-label="Token">
      <button
        id="btc"
        aria-pressed={asset === 'btc'}
        onClick={() => toggleAsset()}
      >
        <CoinIcon size={22} /> BTC
      </button>
      <button
        id="eth"
        aria-pressed={asset === 'eth'}
        onClick={() => toggleAsset()}
      >
        <ETHIcon size={22} /> ETH
      </button>
    </div>
  )
}
