import { useEffect, useRef, useState } from 'react'
import './IndustrialLandscapeSection.css'

/**
 * Replace this with your industrial landscape background image URL or local import.
 */
const INDUSTRIAL_BG_IMAGE_URL =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/Background%20image.png'

const CORE_INDUSTRIES = [
  { id: 'high-tech', label: 'High-Tech Emerging Technologies', icon: 'tech' },
  { id: 'pharma', label: 'Pharmaceuticals & Biotechnology', icon: 'pharma' },
  { id: 'auto', label: 'Auto & Auto Ancillary', icon: 'auto' },
  { id: 'agro', label: 'Agro & Food Processing', icon: 'agro' },
  { id: 'aviation', label: 'Aviation', icon: 'aviation' },
  { id: 'defence', label: 'Defence', icon: 'defence' },
  { id: 'heavy-eng', label: 'Heavy Engineering', icon: 'gear' },
  { id: 'electronics', label: 'Electronics', icon: 'chip' },
  { id: 'general-mfg', label: 'General Manufacturing', icon: 'robot' },
  { id: 'metals', label: 'Metals & Metallurgical Products', icon: 'metals' },
]

function IndustryIcon({ type }) {
  switch (type) {
    case 'tech':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a7 7 0 0 0-7 7c0 2.5 1.3 4.7 3.3 5.9V19h7.4v-3.1A7 7 0 0 0 12 3z" />
          <path d="M9.5 22h5M12 7v4m-2-2h4" />
        </svg>
      )
    case 'pharma':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M10.5 7.5h3M12 6v3M10.5 13.5h.01M13.5 13.5h.01M10.5 16.5h.01M13.5 16.5h.01" />
        </svg>
      )
    case 'auto':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 11l2-5h10l2 5" />
          <rect x="3" y="11" width="18" height="6" rx="2" />
          <path d="M6.5 17v2M17.5 17v2M7 14h.01M17 14h.01" />
        </svg>
      )
    case 'agro':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21V7" />
          <path d="M12 10c-3 0-5-2-5-5 3 0 5 2 5 5z" />
          <path d="M12 10c3 0 5-2 5-5-3 0-5 2-5 5z" />
          <path d="M12 15c-3 0-5-2-5-5 3 0 5 2 5 5z" />
          <path d="M12 15c3 0 5-2 5-5-3 0-5 2-5 5z" />
        </svg>
      )
    case 'aviation':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
      )
    case 'defence':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
          <path d="M9.5 12l2 2 3.5-4" />
        </svg>
      )
    case 'gear':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      )
    case 'chip':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      )
    case 'robot':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20h8M7 20v-7l5-5 4 4" />
          <circle cx="12" cy="8" r="1.5" />
          <path d="M16 12l2 2M16 12l-1 3" />
        </svg>
      )
    case 'metals':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="8" width="10" height="10" rx="1" />
          <path d="M8 8V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-3" />
          <path d="M7 12h4M7 15h4" />
        </svg>
      )
    default:
      return null
  }
}

const TARGET_INVESTMENT = 91000
const COUNT_DURATION_MS = 3400

/**
 * The Industrial Landscape section positioned at the bottom of the homepage.
 * Features a continuous circular orbit of Core Industries around the central hub.
 */
export function IndustrialLandscapeSection({
  backgroundImage = INDUSTRIAL_BG_IMAGE_URL,
}) {
  const sectionRef = useRef(null)
  const [hasStarted, setHasStarted] = useState(false)
  const [displayAmount, setDisplayAmount] = useState(() =>
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
      ? TARGET_INVESTMENT
      : 0
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
    if (reducedMotion) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!hasStarted) return undefined

    let rafId = null
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / COUNT_DURATION_MS)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayAmount(Math.round(TARGET_INVESTMENT * eased))

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [hasStarted])

  return (
    <section
      ref={sectionRef}
      id="industrial-landscape"
      className="industrial-section"
      aria-labelledby="industrial-heading"
    >
      <div className="industrial-section__container">
        {/* LEFT SIDE – Editorial Content */}
        <div className="industrial-content">
          <p className="industrial-content__eyebrow">The Industrial Landscape</p>
          <h2 id="industrial-heading" className="industrial-content__heading">
            When industry
            <br />
            arrives,
            <br />
            land starts
            <br />
            speaking.
          </h2>
          <p className="industrial-content__description">
            Dholera&apos;s industrial ecosystem is taking shape, with{' '}
            <span className="industrial-content__counter">
              ₹{displayAmount.toLocaleString('en-IN')} crore+
            </span>{' '}
            in reported investment activity across key sectors.
          </p>
        </div>

        {/* RIGHT SIDE – Visual Frame with Orbiting Core Industries */}
        <div className="industrial-stage">
          {backgroundImage ? (
            <img
              src={backgroundImage}
              alt="Dholera Industrial Landscape"
              className="industrial-stage__bg"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="industrial-stage__placeholder" aria-hidden="true" />
          )}

          <div className="industrial-orbit-system">
            {/* Gold Orbit Ring */}
            <div className="industrial-orbit-ring" aria-hidden="true" />

            {/* Stationary Center Hub */}
            <div className="industrial-core-hub">
              <svg
                className="industrial-core-hub__icon"
                viewBox="0 0 24 24"
                width="30"
                height="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 20h20" />
                <path d="M4 20V10l5 3V10l5 3V6h6v14" />
                <path d="M8 20v-3M12 20v-3M17 11h1M17 14h1" />
              </svg>
              <span className="industrial-core-hub__title">
                CORE
                <br />
                INDUSTRIES
              </span>
            </div>

            {/* Revolving Orbit Track */}
            <div className="industrial-orbit-track">
              {CORE_INDUSTRIES.map((item, idx) => {
                const angleDeg = (idx / CORE_INDUSTRIES.length) * 360 - 90
                return (
                  <div
                    key={item.id}
                    className="industrial-orbit-slot"
                    style={{ '--slot-angle': `${angleDeg}deg` }}
                  >
                    <div className="industrial-orbit-upright">
                      <div className="industrial-pill">
                        <span className="industrial-pill__icon">
                          <IndustryIcon type={item.icon} />
                        </span>
                        <span className="industrial-pill__label">
                          {item.label}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IndustrialLandscapeSection
