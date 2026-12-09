import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import './CounterSection.css'

const COUNTERS = [
  {
    id: 'acres',
    target: 100,
    suffix: '',
    label: 'Nearly Acres of Premium Residential Plotted Estate',
    direction: 'left',
  },
  {
    id: 'luxuries',
    target: 40,
    suffix: '+',
    label: 'Lifestyle Luxuries',
    direction: 'bottom',
  },
  {
    id: 'plots',
    target: 500,
    suffix: '+',
    label: 'Plots Designed for Visionary Investors',
    direction: 'top',
  },
  {
    id: 'amenities',
    target: 40,
    suffix: '+',
    label: 'Amenities',
    direction: 'right',
  },
]

const LUXURY_EASE = [0.22, 1, 0.36, 1]
const COUNT_DURATION_MS = 1600

function getInitialOffset(direction, shouldReduceMotion) {
  if (shouldReduceMotion) return { opacity: 1, x: 0, y: 0 }
  switch (direction) {
    case 'left':
      return { opacity: 0, x: -56, y: 0 }
    case 'bottom':
      return { opacity: 0, x: 0, y: 56 }
    case 'top':
      return { opacity: 0, x: 0, y: -56 }
    case 'right':
      return { opacity: 0, x: 56, y: 0 }
    default:
      return { opacity: 0, x: 0, y: 0 }
  }
}

/**
 * Four-circle counter showcase positioned immediately above AmenitiesSection.
 * Circles enter from distinct directions; numbers count up once on first hover.
 */
export function CounterSection() {
  const shouldReduceMotion = useReducedMotion()
  const [hasHovered, setHasHovered] = useState(false)
  const [values, setValues] = useState(() =>
    shouldReduceMotion ? COUNTERS.map((c) => c.target) : COUNTERS.map(() => 0)
  )
  const rafRef = useRef(null)

  const handleMouseEnter = () => {
    if (hasHovered) return
    setHasHovered(true)
  }

  useEffect(() => {
    if (!hasHovered || shouldReduceMotion) return undefined

    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / COUNT_DURATION_MS)
      const eased = 1 - Math.pow(1 - progress, 3)

      setValues(COUNTERS.map((c) => Math.round(c.target * eased)))

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(tick)
      }
    }

    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [hasHovered, shouldReduceMotion])

  return (
    <section
      className="counter-section"
      aria-labelledby="counter-heading"
      onMouseEnter={handleMouseEnter}
    >
      <div className="counter-section__container">
        <header className="counter-section__header">
          <p className="counter-section__eyebrow">By The Numbers</p>
          <h2 id="counter-heading" className="counter-section__heading">
            Indus Valley at a Glance
          </h2>
        </header>

        <div className="counter-section__grid">
          {COUNTERS.map((item, index) => (
            <motion.article
              key={item.id}
              className="counter-circle"
              initial={getInitialOffset(item.direction, shouldReduceMotion)}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.85,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: LUXURY_EASE,
              }}
            >
              <div className="counter-circle__inner">
                <span className="counter-circle__number">
                  {values[index]}
                  {item.suffix}
                </span>
                <p className="counter-circle__label">{item.label}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CounterSection
