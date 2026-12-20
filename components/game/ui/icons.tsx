'use client'

import { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

export function CoinIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <g transform="rotate(13 12 12)" stroke="#8a3903" strokeWidth="1.8">
        <path d="M8 7.3h5.9a2.3 2.3 0 1 1 0 4.6h-4m.2-4.2v9m-2 .1h6a2.45 2.45 0 1 0 0-4.9M11 5.5V7m3-1.5V7m-3 10v1.5m3-1.5v1.5" />
      </g>
    </svg>
  )
}

export function ETHIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M12 1 5 12l7 4 7-4zm0 17-7-4 7 9 7-9z" fill="currentColor" />
      <path d="M12 1v15l7-4zm0 17v5l7-9z" fill="#201755" opacity="0.4" />
    </svg>
  )
}

export function TrophyIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M7 4H3v2c0 4 2 6 5 6m9-8h4v2c0 4-2 6-5 6M12 15v4m-4 2h8m-6-1h4" />
      <path d="M6.6 2.5h10.8v4.7c0 5-2.4 8-5.4 8s-5.4-3-5.4-8z" fill="currentColor" />
    </svg>
  )
}

export function PlayIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M6 3.7c0-1 .9-1.6 1.9-1L21 11c.9.5.9 1.4 0 2L7.9 21.3c-1 .6-1.9 0-1.9-1z" fill="currentColor" />
    </svg>
  )
}

export function PauseIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M8 5v14m8-14v14" strokeWidth="4" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function ExpandIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function SoundIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.7 5a10 10 0 0 1 0 14" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function XIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="m6 6 12 12m0-12L6 18" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function LeftArrowIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M20 12H4m7-7-7 7 7 7" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function RightArrowIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M4 12h16m-7-7 7 7-7 7" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function UpArrowIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M12 20V4m-7 7 7-7 7 7" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function ShieldIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M2 9l5-6h10l5 6-10 12L2 9zm0 0h20m-10 12L8 9l4-6 4 6-4 12" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function BookIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M9 5H7a4 4 0 0 0-4 3L1.5 16c-.6 3.8 2.6 4.4 4.8 2l2.5-3h6.4l2.5 3c2.2 2.4 5.4 1.8 4.8-2L21 8a4 4 0 0 0-4-3H9Z" />
      <path d="M6 10h4M8 8v4m7-1h.1M18 9h.1" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function MuteIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
      <path d="m16 9 6 6m-6 0 6-6" stroke="currentColor" fill="none" />
    </svg>
  )
}

export function CompressIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5" stroke="currentColor" fill="none" />
    </svg>
  )
}

/**
 * The reference site inlines this symbol sheet once so any element can use
 * `<use href="#coinicon" />` etc. Rendered at 0×0 (styled by `svg.defs`).
 */
export function IconDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="defs" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="soundicon" viewBox="0 0 24 24">
          <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7M18.7 5a10 10 0 0 1 0 14" />
        </symbol>
        <symbol id="muteicon" viewBox="0 0 24 24">
          <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
          <path d="m16 9 6 6m-6 0 6-6" />
        </symbol>
        <symbol id="expand" viewBox="0 0 24 24">
          <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />
        </symbol>
        <symbol id="compress" viewBox="0 0 24 24">
          <path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5" />
        </symbol>
        <symbol id="trophy" viewBox="0 0 24 24">
          <path d="M7 4H3v2c0 4 2 6 5 6m9-8h4v2c0 4-2 6-5 6M12 15v4m-4 2h8m-6-1h4" />
          <path d="M6.6 2.5h10.8v4.7c0 5-2.4 8-5.4 8s-5.4-3-5.4-8z" fill="currentColor" stroke="none" />
        </symbol>
        <symbol id="play" viewBox="0 0 24 24">
          <path d="M6 3.7c0-1 .9-1.6 1.9-1L21 11c.9.5.9 1.4 0 2L7.9 21.3c-1 .6-1.9 0-1.9-1z" fill="currentColor" stroke="none" />
        </symbol>
        <symbol id="pauseicon" viewBox="0 0 24 24">
          <path d="M8 5v14m8-14v14" strokeWidth="4" />
        </symbol>
        <symbol id="ethicon" viewBox="0 0 24 24">
          <path d="M12 1 5 12l7 4 7-4zm0 17-7-4 7 9 7-9z" fill="currentColor" stroke="none" />
          <path d="M12 1v15l7-4zm0 17v5l7-9z" fill="#201755" opacity="0.4" stroke="none" />
        </symbol>
        <symbol id="book" viewBox="0 0 24 24">
          <path d="M9 5H7a4 4 0 0 0-4 3L1.5 16c-.6 3.8 2.6 4.4 4.8 2l2.5-3h6.4l2.5 3c2.2 2.4 5.4 1.8 4.8-2L21 8a4 4 0 0 0-4-3H9Z" />
          <path d="M6 10h4M8 8v4m7-1h.1M18 9h.1" />
        </symbol>
        <symbol id="x" viewBox="0 0 24 24">
          <path d="m6 6 12 12m0-12L6 18" />
        </symbol>
        <symbol id="retry" viewBox="0 0 24 24">
          <path d="M4.5 9A8 8 0 1 1 4 15M4 4v6h6" strokeWidth="2.7" />
        </symbol>
        <symbol id="left" viewBox="0 0 24 24">
          <path d="M20 12H4m7-7-7 7 7 7" />
        </symbol>
        <symbol id="right" viewBox="0 0 24 24">
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </symbol>
        <symbol id="up" viewBox="0 0 24 24">
          <path d="M12 20V4m-7 7 7-7 7 7" />
        </symbol>
        <symbol id="shieldicon" viewBox="0 0 24 24">
          <path d="M2 9l5-6h10l5 6-10 12L2 9zm0 0h20m-10 12L8 9l4-6 4 6-4 12" />
        </symbol>
        <symbol id="coinicon" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
          <g transform="rotate(13 12 12)" stroke="#8a3903" strokeWidth="1.8">
            <path d="M8 7.3h5.9a2.3 2.3 0 1 1 0 4.6h-4m.2-4.2v9m-2 .1h6a2.45 2.45 0 1 0 0-4.9M11 5.5V7m3-1.5V7m-3 10v1.5m3-1.5v1.5" />
          </g>
        </symbol>
      </defs>
    </svg>
  )
}
