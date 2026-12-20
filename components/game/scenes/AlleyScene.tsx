'use client'

import { useEffect, useRef, useCallback } from 'react'
import { useGame } from '../GameProvider'
import { tr } from '@/lib/i18n'

export function AlleyScene() {
  const { scene, setScene, lang } = useGame()

  if (scene !== 'alley') return null

  const videoRef = useRef<HTMLVideoElement>(null)

  const skip = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.src = ''
      videoRef.current.load()
    }
    setScene('play')
  }, [setScene])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onEnded = () => {
      video.pause()
      video.src = ''
      video.load()
      setScene('play')
    }

    const onSkip = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Escape') skip()
    }

    video.play().catch(() => {})
    video.addEventListener('ended', onEnded)
    window.addEventListener('keydown', onSkip)

    return () => {
      video.removeEventListener('ended', onEnded)
      window.removeEventListener('keydown', onSkip)
      video.pause()
      video.src = ''
      video.load()
    }
  }, [setScene, skip])

  return (
    <div id="alley">
      <video
        ref={videoRef}
        id="walk"
        playsInline
        muted
        disablePictureInPicture
        preload="auto"
        poster="/film/again.jpg"
        src="/film/again.mp4"
        aria-hidden="true"
      />
      <img id="street" src="/film/again.webp" alt="" hidden />
      <span id="line" lang={lang}>
        {lang === 'fr' ? 'Ah mince, on y retourne.' : 'Ah shit, here we go again.'}
      </span>
      <button id="skipWalk" type="button" onClick={skip} data-t="skip">
        {tr('skip', lang)}
      </button>
    </div>
  )
}
