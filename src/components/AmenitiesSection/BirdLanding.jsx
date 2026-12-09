import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const BIRD_GIF_URL =
  'https://pub-5de578725ccc40eaaa56bbc9181721df.r2.dev/clouds/Bird%20Landing%20GIF%20by%20Flow%20Productions.gif'

// GIF metadata: 480x270, 31 frames, 2560ms total duration
const GIF_WIDTH = 480
const GIF_HEIGHT = 270
const LANDING_FREEZE_MS = 2460

/**
 * One-time decorative bird landing animation anchored to the final "y"
 * of "Valley" in the Amenities section heading.
 * Plays once when mounted (on first viewport entry) and freezes on its
 * final resting frame.
 */
export function BirdLanding() {
  const shouldReduceMotion = useReducedMotion()
  const [phase, setPhase] = useState(() =>
    shouldReduceMotion ? 'landed' : 'flying'
  )
  const imgRef = useRef(null)
  const canvasRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleGifLoad = () => {
    if (phase !== 'flying' || timerRef.current) return

    timerRef.current = window.setTimeout(() => {
      const img = imgRef.current
      const canvas = canvasRef.current
      if (img && canvas) {
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.clearRect(0, 0, GIF_WIDTH, GIF_HEIGHT)
          ctx.drawImage(img, 0, 0, GIF_WIDTH, GIF_HEIGHT)
        }
      }
      setPhase('landed')
    }, LANDING_FREEZE_MS)
  }

  return (
    <motion.span
      className="amenities-bird"
      aria-hidden="true"
      initial={
        shouldReduceMotion
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, x: 160, y: -95, scale: 0.72 }
      }
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 1.75,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <canvas
        ref={canvasRef}
        width={GIF_WIDTH}
        height={GIF_HEIGHT}
        className={`amenities-bird__media${
          phase === 'landed' ? ' amenities-bird__media--visible' : ''
        }`}
      />
      {phase === 'flying' && (
        <img
          ref={imgRef}
          src={BIRD_GIF_URL}
          alt=""
          onLoad={handleGifLoad}
          className="amenities-bird__media amenities-bird__media--visible"
          decoding="async"
        />
      )}
    </motion.span>
  )
}

export default BirdLanding
