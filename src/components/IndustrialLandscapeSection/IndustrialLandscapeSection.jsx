import { useEffect, useRef, useState } from 'react'
import './IndustrialLandscapeSection.css'

const SLIDE_1_IMAGE =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/Futuristic%20Clean%20Energy%20Tech%20Campus.png'
const SLIDE_2_IMAGE =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/Background%20image.png'
const SLIDE_3_IMAGE = SLIDE_2_IMAGE
const SLIDE_4_IMAGE = SLIDE_2_IMAGE
const SLIDE_5_IMAGE = SLIDE_2_IMAGE

const CORE_INDUSTRIES = [
  { id: 'electronics', label: 'Electronics', icon: 'chip' },
  { id: 'general-mfg', label: 'General Manufacturing', icon: 'robot' },
  { id: 'aviation', label: 'Aviation', icon: 'aviation' },
  { id: 'defence', label: 'Defence', icon: 'defence' },
]

const RENEWABLE_PILLARS = [
  { id: 'cleaner', label: 'Cleaner Energy', icon: 'plug' },
  { id: 'sustainable', label: 'Sustainable Tomorrow', icon: 'sprout' },
  { id: 'stronger', label: 'Stronger India', icon: 'bolt' },
  { id: 'global', label: 'Global Impact', icon: 'globe' },
]

const RENEWABLE_INVESTMENTS = [
  {
    id: 'renew',
    company: 'ReNew',
    brandColor: '#15803d',
    amount: 3800,
    descParts: [{ type: 'text', value: 'Solar' }],
  },
  {
    id: 'tata',
    company: 'TATA POWER',
    brandColor: '#1d4ed8',
    amount: 3800,
    descParts: [
      { type: 'count', value: 300 },
      { type: 'text', value: 'MW (2 plants) + ' },
      { type: 'count', value: 1000 },
      { type: 'text', value: 'MW (1 plant)' },
    ],
  },
  {
    id: 'essar',
    company: 'ESSAR',
    brandColor: '#0f172a',
    amount: 3000,
    descParts: [{ type: 'text', value: 'Solar' }],
  },
  {
    id: 'suzlon',
    company: 'SUZLON',
    brandColor: '#1e3a8a',
    amount: 6000,
    descParts: [{ type: 'text', value: 'Wind Power' }],
  },
  {
    id: 'torrent',
    company: 'torrent POWER',
    brandColor: '#d97706',
    amount: 1200,
    descParts: [
      { type: 'count', value: 425 },
      { type: 'text', value: 'MW Plant' },
    ],
  },
]

const AEROSPACE_INVESTMENTS = [
  {
    id: 'airbus',
    company: 'AIRBUS',
    brandColor: '#00205b',
    description: 'Semiconductor Fabrication',
  },
  {
    id: 'lockheed',
    company: 'LOCKHEED MARTIN',
    brandColor: '#1e3a8a',
    description: 'Semiconductor Plant',
  },
  {
    id: 'tata-advanced',
    company: 'TATA ADVANCED SYSTEMS',
    brandColor: '#1d4ed8',
    description: 'Semiconductor Equipment',
  },
]

const REAL_ESTATE_INVESTMENTS = [
  {
    id: 'mahindra',
    company: 'mahindra LIFESPACES',
    brandColor: '#be123c',
    amount: 2000,
    description: 'Real Estate Development',
  },
  {
    id: 'adani',
    company: 'adani',
    brandColor: '#1d4ed8',
    amount: 80000,
    description: 'Infra, Energy, Logistics (Multi-Sector)',
  },
  {
    id: 'taiwan-nextgen',
    company: 'TAIWAN NEXTGEN FOUNDATION',
    brandColor: '#0369a1',
    amount: 10000,
    description: 'Tech & Infrastructure (Multi-Sector)',
  },
]

const ELECTRONICS_INVESTMENTS = [
  {
    id: 'tata-psmc',
    company: 'TATA ELECTRONICS · PSMC · Himax',
    brandColor: '#1d4ed8',
    amount: 91000,
    description: 'Semiconductor Fabrication',
  },
  {
    id: 'adaniconnex',
    company: 'adani connex',
    brandColor: '#0f172a',
    amount: 300000,
    description: 'AI / Data Centre',
  },
  {
    id: 'foxconn-vedanta',
    company: 'FOXCONN · vedanta',
    brandColor: '#1e3a8a',
    amount: 1876,
    description: 'Semiconductor Plant',
  },
  {
    id: 'lam-research',
    company: 'Lam RESEARCH',
    brandColor: '#18181b',
    amount: 120,
    description: 'Semiconductor Equipment',
  },
  {
    id: 'polycab',
    company: 'POLYCAB',
    brandColor: '#dc2626',
    amount: 1000,
    description: 'Electronic Equipment',
  },
  {
    id: 'dholera-electronics',
    company: 'Electronics Partner',
    brandColor: '#0284c7',
    amount: 1000,
    description: 'Electronics Manufacturing',
  },
]

const COUNT_DURATION_MS = 3200

function CountUpNumber({ target, active, useComma = true }) {
  const [val, setVal] = useState(() =>
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? target : 0
  )

  useEffect(() => {
    if (!active) return undefined
    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
    if (reducedMotion) return undefined

    let rafId = null
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / COUNT_DURATION_MS)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(target * eased))

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [active, target])

  return <>{useComma ? val.toLocaleString('en-IN') : val}</>
}

function IndustryIcon({ type }) {
  switch (type) {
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
    case 'plug':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="7" />
          <path d="M10 9v3a2 2 0 0 0 4 0V9M10 7v2M14 7v2M12 14v3" />
        </svg>
      )
    case 'sprout':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20v-9" />
          <path d="M12 11c-3.5 0-5.5-2.5-5.5-6 3.5 0 5.5 2.5 5.5 6z" />
          <path d="M12 11c3.5 0 5.5-2.5 5.5-6-3.5 0-5.5 2.5-5.5 6z" />
          <path d="M7 20h10" />
        </svg>
      )
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M13 7l-4 5h4l-2 5 5-6h-4l1-4z" />
        </svg>
      )
    case 'globe':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      )
    case 'building':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 9v12M15 9v12" />
        </svg>
      )
    default:
      return null
  }
}

/**
 * The Industrial Landscape & Renewable Energy Investments showcase section.
 * Features left/right slide navigation that switches both the panoramic image
 * and its bottom content, with slow count-up animations on all numeric metrics.
 */
export function IndustrialLandscapeSection() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const totalSlides = 5
  const handlePrev = () =>
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  const handleNext = () =>
    setSlideIndex((prev) => (prev + 1) % totalSlides)

  return (
    <section
      ref={sectionRef}
      id="industrial-landscape"
      className="industrial-section"
      aria-labelledby="industrial-heading"
    >
      {/* TOP CENTERED HEADER */}
      <header key={`header-${slideIndex}`} className="industrial-header industrial-fade-soft">
        {slideIndex === 0 && (
          <>
            <p className="industrial-content__eyebrow">
              The Industrial Landscape
            </p>
            <h2 id="industrial-heading" className="industrial-content__heading">
              When industry arrives, land starts speaking.
            </h2>
            <p className="industrial-content__description">
              Dholera&apos;s industrial ecosystem is taking shape, with{' '}
              <span className="industrial-content__counter">
                ₹<CountUpNumber target={91000} active={inView} /> crore+
              </span>{' '}
              in reported investment activity across key sectors.
            </p>
          </>
        )}
        {slideIndex === 1 && (
          <>
            <p className="industrial-content__eyebrow">Powering the Future</p>
            <h2 id="industrial-heading" className="industrial-content__heading">
              Renewable Energy Investments.
            </h2>
            <p className="industrial-content__description">
              Leading players driving the green revolution in Dholera.
            </p>
          </>
        )}
        {slideIndex === 2 && (
          <>
            <p className="industrial-content__eyebrow">Taking Off:</p>
            <h2 id="industrial-heading" className="industrial-content__heading">
              Aerospace &amp; Defence Investments.
            </h2>
            <p className="industrial-content__description">
              Global aerospace giants choosing Dholera.
            </p>
          </>
        )}
        {slideIndex === 3 && (
          <>
            <p className="industrial-content__eyebrow">Transforming Landscapes</p>
            <h2 id="industrial-heading" className="industrial-content__heading">
              Real Estate &amp; Mega Investments.
            </h2>
            <p className="industrial-content__description">
              Real estate pioneers and diversified giants shaping the future.
            </p>
          </>
        )}
        {slideIndex === 4 && (
          <>
            <p className="industrial-content__eyebrow">A Hotbed for</p>
            <h2 id="industrial-heading" className="industrial-content__heading">
              Electronic Manufacturing.
            </h2>
            <p className="industrial-content__description">
              India&apos;s Semiconductor &amp; Electronics Hub Emerges.
            </p>
          </>
        )}
      </header>

      {/* WIDE PANORAMIC VISUAL WITH SOFT CROSS-FADE & LEFT / RIGHT BUTTONS */}
      <div className="industrial-stage">
        <img
          src={SLIDE_1_IMAGE}
          alt="Dholera Industrial Landscape"
          className={`industrial-stage__bg industrial-stage__bg--base${
            slideIndex === 0 ? ' is-active' : ''
          }`}
          loading="lazy"
          decoding="async"
        />
        <img
          src={SLIDE_2_IMAGE}
          alt="Dholera Renewable Energy Tech Campus"
          className={`industrial-stage__bg industrial-stage__bg--overlay${
            slideIndex === 1 ? ' is-active' : ''
          }`}
          loading="lazy"
          decoding="async"
        />
        <img
          src={SLIDE_3_IMAGE}
          alt="Dholera Aerospace and Defence Hub"
          className={`industrial-stage__bg industrial-stage__bg--overlay${
            slideIndex === 2 ? ' is-active' : ''
          }`}
          loading="lazy"
          decoding="async"
        />
        <img
          src={SLIDE_4_IMAGE}
          alt="Dholera Real Estate and Mega Investments"
          className={`industrial-stage__bg industrial-stage__bg--overlay${
            slideIndex === 3 ? ' is-active' : ''
          }`}
          loading="lazy"
          decoding="async"
        />
        <img
          src={SLIDE_5_IMAGE}
          alt="Dholera Electronic Manufacturing Hub"
          className={`industrial-stage__bg industrial-stage__bg--overlay${
            slideIndex === 4 ? ' is-active' : ''
          }`}
          loading="lazy"
          decoding="async"
        />

        {/* Slide 2 Overlay: Renewable Energy Investments Table on top of poster */}
        {slideIndex === 1 && (
          <div className="industrial-table-card industrial-table-card--overlay">
            <table className="industrial-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Investment</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {RENEWABLE_INVESTMENTS.map((row) => (
                  <tr key={row.id}>
                    <td
                      className="industrial-table__company"
                      style={{ color: row.brandColor }}
                    >
                      {row.company}
                    </td>
                    <td className="industrial-table__amount">
                      ₹<CountUpNumber target={row.amount} active={inView} /> Cr.
                    </td>
                    <td className="industrial-table__desc">
                      {row.descParts.map((part, idx) =>
                        part.type === 'count' ? (
                          <span key={idx} className="industrial-table__desc-num">
                            <CountUpNumber
                              target={part.value}
                              active={inView}
                              useComma={false}
                            />
                          </span>
                        ) : (
                          <span key={idx}>{part.value}</span>
                        )
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Slide 3 Overlay: Aerospace & Defence Investments Table on top of poster */}
        {slideIndex === 2 && (
          <div className="industrial-table-card industrial-table-card--overlay">
            <table className="industrial-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {AEROSPACE_INVESTMENTS.map((row) => (
                  <tr key={row.id}>
                    <td
                      className="industrial-table__company"
                      style={{ color: row.brandColor }}
                    >
                      {row.company}
                    </td>
                    <td className="industrial-table__desc">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Slide 4 Overlay: Real Estate & Mega Investments Table on top of poster */}
        {slideIndex === 3 && (
          <div className="industrial-table-card industrial-table-card--overlay">
            <table className="industrial-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Investment</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {REAL_ESTATE_INVESTMENTS.map((row) => (
                  <tr key={row.id}>
                    <td
                      className="industrial-table__company"
                      style={{ color: row.brandColor }}
                    >
                      {row.company}
                    </td>
                    <td className="industrial-table__amount">
                      ₹<CountUpNumber target={row.amount} active={inView} /> Cr.
                    </td>
                    <td className="industrial-table__desc">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Slide 5 Overlay: Electronic Manufacturing Table on top of poster */}
        {slideIndex === 4 && (
          <div className="industrial-table-card industrial-table-card--overlay">
            <table className="industrial-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Investment</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {ELECTRONICS_INVESTMENTS.map((row) => (
                  <tr key={row.id}>
                    <td
                      className="industrial-table__company"
                      style={{ color: row.brandColor }}
                    >
                      {row.company}
                    </td>
                    <td className="industrial-table__amount">
                      ₹<CountUpNumber target={row.amount} active={inView} /> Cr.
                    </td>
                    <td className="industrial-table__desc">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          type="button"
          className="industrial-nav-btn industrial-nav-btn--prev"
          onClick={handlePrev}
          aria-label="Previous slide"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          className="industrial-nav-btn industrial-nav-btn--next"
          onClick={handleNext}
          aria-label="Next slide"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* BOTTOM CONTENT (SWITCHES WITH SLIDE) */}
      {slideIndex === 0 && (
        <div
          key="strip-0"
          className="industrial-strip industrial-fade-soft"
          aria-label="Key industrial sectors"
        >
          <div className="industrial-strip__brand">
            <svg
              className="industrial-strip__brand-icon"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 20h20" />
              <path d="M4 20V10l5 3V10l5 3V6h6v14" />
            </svg>
            <span className="industrial-strip__brand-title">CORE INDUSTRIES</span>
          </div>

          <div className="industrial-strip__items">
            {CORE_INDUSTRIES.map((item) => (
              <div key={item.id} className="industrial-strip__item">
                <span className="industrial-strip__item-icon">
                  <IndustryIcon type={item.icon} />
                </span>
                <span className="industrial-strip__item-label">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {slideIndex === 1 && (
        <div key="strip-1" className="industrial-energy-wrap industrial-fade-soft">
          {/* 4 Clean Energy Pillars */}
          <div className="industrial-strip industrial-strip--energy">
            <div className="industrial-strip__items">
              {RENEWABLE_PILLARS.map((pillar) => (
                <div key={pillar.id} className="industrial-strip__item">
                  <span className="industrial-strip__item-icon">
                    <IndustryIcon type={pillar.icon} />
                  </span>
                  <span className="industrial-strip__item-label">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {slideIndex === 2 && (
        <div key="strip-2" className="industrial-energy-wrap industrial-fade-soft">
          <div className="industrial-strip industrial-strip--energy">
            <div className="industrial-strip__items industrial-strip__items--three">
              {AEROSPACE_INVESTMENTS.map((company) => (
                <div key={company.id} className="industrial-strip__item">
                  <span className="industrial-strip__item-icon">
                    <IndustryIcon type="aviation" />
                  </span>
                  <span className="industrial-strip__item-label">
                    {company.company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {slideIndex === 3 && (
        <div key="strip-3" className="industrial-energy-wrap industrial-fade-soft">
          <div className="industrial-strip industrial-strip--energy">
            <div className="industrial-strip__items industrial-strip__items--three">
              {REAL_ESTATE_INVESTMENTS.map((company) => (
                <div key={company.id} className="industrial-strip__item">
                  <span className="industrial-strip__item-icon">
                    <IndustryIcon type="building" />
                  </span>
                  <span className="industrial-strip__item-label">
                    {company.company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {slideIndex === 4 && (
        <div key="strip-4" className="industrial-energy-wrap industrial-fade-soft">
          <div className="industrial-strip industrial-strip--energy">
            <div className="industrial-strip__items industrial-strip__items--three">
              {ELECTRONICS_INVESTMENTS.map((company) => (
                <div key={company.id} className="industrial-strip__item">
                  <span className="industrial-strip__item-icon">
                    <IndustryIcon type="chip" />
                  </span>
                  <span className="industrial-strip__item-label">
                    {company.company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default IndustrialLandscapeSection
