import { useEffect, useRef, useState } from 'react'
import './LogoIntro.css'

const LOGO_URL =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/logo.png'
const INTRO_DURATION_MS = 2000
const FADE_DURATION_MS = 120
const LOAD_TIMEOUT_MS = 1500

/**
 * Full-screen website intro that displays the centered brand logo for 2
 * seconds on load/refresh before transitioning cleanly to reveal the website.
 */
export function LogoIntro({ onComplete }) {
  const imgRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  const [isLogoReady, setIsLogoReady] = useState(false)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (imgRef.current?.complete) {
      setIsLogoReady(true)
      return undefined
    }

    // Fallback so a stalled network request never blocks access to the site.
    const fallbackTimer = window.setTimeout(() => {
      setIsLogoReady(true)
    }, LOAD_TIMEOUT_MS)

    return () => {
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  useEffect(() => {
    if (!isLogoReady) return undefined

    let fadeTimer = null
    const holdTimer = window.setTimeout(() => {
      setIsFading(true)
      fadeTimer = window.setTimeout(() => {
        onCompleteRef.current?.()
      }, FADE_DURATION_MS)
    }, INTRO_DURATION_MS)

    return () => {
      window.clearTimeout(holdTimer)
      if (fadeTimer !== null) {
        window.clearTimeout(fadeTimer)
      }
    }
  }, [isLogoReady])

  const handleLogoReady = () => {
    setIsLogoReady(true)
  }

  return (
    <div
      className={`logo-intro${isFading ? ' logo-intro--fading' : ''}`}
      role="presentation"
    >
      <img
        ref={imgRef}
        src={LOGO_URL}
        alt="Indus Valley"
        width={484}
        height={160}
        className="logo-intro__image"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        onLoad={handleLogoReady}
        onError={handleLogoReady}
      />
    </div>
  )
}

export default LogoIntro
