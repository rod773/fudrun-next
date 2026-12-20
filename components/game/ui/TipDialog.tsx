'use client'

import { useEffect, useRef, useState } from 'react'
import { XIcon, ETHIcon } from './icons'

export function TipDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const address = '0x9C38D5D4dB5fE914fAf8b44FC16165756866Be92'

  // A <dialog> is invisible until showModal() puts it in the top layer
  // (this is also what gives us the ::backdrop dim + blur).
  useEffect(() => {
    const el = dialogRef.current
    if (open && el && !el.open) el.showModal()
  }, [open])

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback
      const ta = document.createElement('textarea')
      ta.value = address
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!open) return null

  return (
    <dialog
      ref={dialogRef}
      id="gasDialog"
      aria-labelledby="gasTitle"
      aria-describedby="gasText"
      onClose={onClose}
    >
      <div className="gasBody">
        <button id="closeGas" className="chip" type="button" aria-label="Close" autoFocus onClick={onClose}>
          <XIcon size={20} />
        </button>
        <div className="gasWho">FUD RUN</div>
        <h2 id="gasTitle">Spare some gas?</h2>
        <p id="gasText">Send a tip in ETH.</p>
        <div className="gasChain">
          <ETHIcon size={20} /> Ethereum Mainnet
        </div>
        <img
          id="gasQR"
          width="186"
          height="186"
          src="/eth-tips.svg"
          alt="QR code · ETH"
        />
        <code id="gasAddress">{address}</code>
        <button id="copyGas" type="button" onClick={copyAddress}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
          </svg>
          <span>{copied ? 'Copied!' : 'Copy address'}</span>
        </button>
        <div id="gasStatus" role="status"></div>
      </div>
    </dialog>
  )
}
