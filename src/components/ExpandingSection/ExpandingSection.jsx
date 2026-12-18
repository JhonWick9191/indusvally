import { useEffect, useRef } from 'react'
import './ExpandingSection.css'

const ABOUT_IMAGE_URL = 'https://www.indusvalleytherise.com/images/AboutUs.jpg'

const HEADING_WORDS = 'A Vision Beyond Boundaries'.split(' ')

const DESCRIPTION_WORDS = (
  'At Indus Valley, we believe in creating more than just spaces. We ' +
  'envision thoughtfully planned destinations that bring together modern ' +
  'infrastructure, sustainable growth, and future-ready opportunities. ' +
  'Inspired by heritage and built for tomorrow, our vision is to shape ' +
  'places where people, businesses, and communities can grow together.'
).split(' ')

const SUPPORTING_WORDS = "Building tomorrow's opportunities, today.".split(' ')

const TOTAL_WORDS =
  HEADING_WORDS.length + DESCRIPTION_WORDS.length + SUPPORTING_WORDS.length

/**
 * Scroll-driven foreground panel that rises from below the stationary Hero
 * video, transforms from a centered circular arch into a full-width rectangle,
 * and reveals its vision copy word-by-word on scroll.
 */
export function ExpandingSection() {
  const sectionRef = useRef(null)
  const wordRefs = useRef([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false

    const applyReveal = (progress) => {
      const clamped = Math.min(1, Math.max(0, progress))
      const windowSpan = 0.14
      const travel = 1 - windowSpan

      wordRefs.current.forEach((el, idx) => {
        if (!el) return
        const start = (idx / Math.max(TOTAL_WORDS - 1, 1)) * travel
        const local = Math.min(
          1,
          Math.max(0, (clamped - start) / windowSpan)
        )
        const opacity = 0.14 + 0.86 * local
        el.style.opacity = opacity.toFixed(3)
      })
    }

    if (reducedMotion) {
      applyReveal(1)
      return undefined
    }

    const stage = section.closest('.hero-expand-stage')
    let rafId = null

    const updateWords = () => {
      rafId = null
      let progress

      if (stage) {
        const rect = stage.getBoundingClientRect()
        const maxScroll = Math.max(stage.offsetHeight - window.innerHeight, 1)
        const scrolled = Math.min(maxScroll, Math.max(0, -rect.top))
        const raw = scrolled / maxScroll
        // Start revealing words once the panel has risen into view, finish by ~92% of stage scroll
        progress = (raw - 0.34) / 0.58
      } else {
        const rect = section.getBoundingClientRect()
        const vh = window.innerHeight || 800
        progress = (vh * 0.85 - rect.top) / (vh * 0.55)
      }

      applyReveal(progress)
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateWords)
    }

    updateWords()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="expanding-section"
      aria-labelledby="vision-heading"
    >
      <div className="expanding-section__panel">
        <div className="expanding-section__inner">
          <div className="expanding-section__media" data-reveal="left">
            <img
              src={ABOUT_IMAGE_URL}
              alt="Indus Valley heritage interior"
              className="expanding-section__image"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="expanding-section__content" data-reveal="right">
            <h2 id="vision-heading" className="expanding-section__heading">
              {HEADING_WORDS.map((word, idx) => (
                <span key={idx}>
                  <span
                    ref={(el) => {
                      wordRefs.current[idx] = el
                    }}
                    className="expanding-section__word"
                  >
                    {word}
                  </span>
                  {idx < HEADING_WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h2>
            <p className="expanding-section__description">
              {DESCRIPTION_WORDS.map((word, idx) => {
                const globalIdx = HEADING_WORDS.length + idx
                return (
                  <span key={idx}>
                    <span
                      ref={(el) => {
                        wordRefs.current[globalIdx] = el
                      }}
                      className="expanding-section__word"
                    >
                      {word}
                    </span>
                    {idx < DESCRIPTION_WORDS.length - 1 ? ' ' : ''}
                  </span>
                )
              })}
            </p>
            <p className="expanding-section__supporting">
              {SUPPORTING_WORDS.map((word, idx) => {
                const globalIdx =
                  HEADING_WORDS.length + DESCRIPTION_WORDS.length + idx
                return (
                  <span key={idx}>
                    <span
                      ref={(el) => {
                        wordRefs.current[globalIdx] = el
                      }}
                      className="expanding-section__word"
                    >
                      {word}
                    </span>
                    {idx < SUPPORTING_WORDS.length - 1 ? ' ' : ''}
                  </span>
                )
              })}
            </p>
            <div className="expanding-section__cta">
              <button type="button" className="expanding-section__button">
                <span className="expanding-section__button-label">
                  Explore More
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExpandingSection
