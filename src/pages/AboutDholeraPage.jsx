import { useEffect, useRef, useState } from 'react'
import GetMoreInfoSection from '../components/GetMoreInfoSection/GetMoreInfoSection'
import Footer from '../components/Footer/Footer'
import './AboutDholeraPage.css'

const KEY_FIGURES = [
  { target: 920, decimals: 0, suffix: ' sq. km', label: 'Across 22 Villages' },
  { target: 422, decimals: 0, suffix: ' sq. km', label: 'Developable Area' },
  { target: 109, decimals: 0, suffix: ' km', label: 'Expressway Corridor' },
  {
    target: 22.5,
    decimals: 1,
    suffix: ' sq. km',
    label: 'Activation Area Complete',
  },
]

function CountUpFigure({ target, decimals = 0, suffix = '', active }) {
  const [display, setDisplay] = useState(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    return prefersReduced ? target : 0
  })

  useEffect(() => {
    if (!active) return
    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    )?.matches
    if (prefersReduced) return

    let rafId = 0
    const duration = 1200
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = target * eased
      setDisplay(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [active, target, decimals])

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : String(display)

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
      {formatted}
      {suffix}
    </span>
  )
}

const WHY_DHOLERA_ITEMS = [
  {
    title: 'Location',
    text: 'between the industrial cities of Ahmedabad, Vadodara, Rajkot and Bhavnagar.',
  },
  {
    title: 'Planned for growth',
    text: 'about 422 sq. km is developable, and that land is ready for allotment.',
  },
  {
    title: 'Target industries',
    text: 'defence, aviation, electronics, high-tech industries and pharmaceuticals, with a strong semiconductor focus.',
  },
  {
    title: 'Infrastructure',
    text: '72 km internal road network, underground service corridor and 150 MLD water supply.',
  },
  {
    title: 'Self-sustaining design',
    text: 'industry, logistics and utilities combined with education and healthcare.',
  },
]

const CONNECTIVITY_ITEMS = [
  {
    title: 'Expressway',
    text: 'the Ahmedabad-Dholera Expressway is about 109 km long.',
  },
  {
    title: 'Airport',
    text: 'Dholera International Airport is a greenfield project, with operations targeted for 2026.',
  },
  {
    title: 'Rail',
    text: 'a rail link is planned to connect Dholera to the wider network.',
  },
]

const DEVELOPMENT_STATUS_ITEMS = [
  'Phase I covers 153 sq. km (TP1 and TP2).',
  'Construction has started on 2,250 ha of industrial and residential zones.',
  'A Phase I activation area of 22.5 sq. km has completed its trunk infrastructure works.',
  'Semiconductor, renewable energy and defence manufacturing investments are driving momentum.',
]

const PROJECT_HIGHLIGHTS = [
  {
    number: '01',
    title: 'INTERNAL RCC ROADS',
    description:
      'Reinforced concrete avenues engineered for heavy-duty longevity.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-1.webp',
  },
  {
    number: '02',
    title: 'SMART LED LIGHTING',
    description:
      'Energy-efficient street illumination across all internal corridors.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-2.webp',
  },
  {
    number: '03',
    title: 'EV-READY INFRASTRUCTURE',
    description: 'Future-ready power ducting and electric mobility support.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-3.webp',
  },
  {
    number: '04',
    title: 'WATER & POWER PROVISION',
    description:
      'Dedicated underground utility networks for uninterrupted supply.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-4.webp',
  },
  {
    number: '05',
    title: 'RAINWATER HARVESTING',
    description:
      'Sustainable storm-water drainage and groundwater recharge pits.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-5.webp',
  },
  {
    number: '06',
    title: 'SECURITY & SURVEILLANCE',
    description:
      'Gated perimeter monitoring with 24/7 smart surveillance coverage.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-6.webp',
  },
]

/**
 * Dedicated About Dholera page (/about-dholera) presenting Dholera SIR overview,
 * Why Dholera, Connectivity, and Development Status in the site's design system.
 */
export function AboutDholeraPage({ onNavigate }) {
  const metricsRef = useRef(null)
  const [metricsInView, setMetricsInView] = useState(false)

  useEffect(() => {
    const el = metricsRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <main className="dholera-page">
      {/* 1. Hero */}
      <section className="dholera-hero" aria-labelledby="dholera-hero-heading">
        <div className="dholera-hero__glow-bg" aria-hidden="true">
          <div className="dholera-hero__blob dholera-hero__blob--purple" />
          <div className="dholera-hero__blob dholera-hero__blob--white" />
        </div>

        <div className="dholera-hero__inner">
          <p className="dholera-hero__eyebrow">ABOUT DHOLERA</p>
          <h1 id="dholera-hero-heading" className="dholera-hero__title">
            Dholera: India&apos;s Greenfield Smart City
          </h1>
          <p className="dholera-hero__subtitle">
            Dholera Special Investment Region (DSIR) is a planned greenfield
            industrial city about 100 km southwest of Ahmedabad, Gujarat. It
            covers roughly 920 sq. km across 22 villages and is the largest node
            on the Delhi-Mumbai Industrial Corridor.
          </p>
        </div>
      </section>

      {/* 2. Key Figures Strip */}
      <section
        ref={metricsRef}
        className="dholera-metrics"
        aria-label="Dholera key metrics"
      >
        <div className="dholera-container">
          <div className="dholera-metrics__grid">
            {KEY_FIGURES.map((item) => (
              <div key={item.label} className="dholera-metric">
                <div className="dholera-metric__value">
                  <CountUpFigure
                    target={item.target}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    active={metricsInView}
                  />
                </div>
                <div className="dholera-metric__label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Dholera */}
      <section className="dholera-why" aria-labelledby="why-dholera-heading">
        <div className="dholera-container">
          <div className="dholera-section-head">
            <p className="dholera-eyebrow">ADVANTAGE DHOLERA</p>
            <h2 id="why-dholera-heading" className="dholera-heading">
              Why Dholera
            </h2>
          </div>

          <div className="dholera-why__grid">
            {WHY_DHOLERA_ITEMS.map((item, idx) => (
              <article key={item.title} className="dholera-why-card">
                <span className="dholera-why-card__num">
                  0{idx + 1}
                </span>
                <h3 className="dholera-why-card__title">{item.title}</h3>
                <p className="dholera-why-card__text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Connectivity & Development Status */}
      <section className="dholera-bento" aria-label="Connectivity and Development Status">
        <div className="dholera-container">
          <div className="dholera-bento__grid">
            <article
              className="dholera-bento-card dholera-bento-card--white"
              data-reveal="left"
            >
              <h2 className="dholera-bento-card__title">Connectivity</h2>
              <ul className="dholera-bento-card__list">
                {CONNECTIVITY_ITEMS.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}:</strong> {item.text}
                  </li>
                ))}
              </ul>
            </article>

            <article
              className="dholera-bento-card dholera-bento-card--lavender"
              data-reveal="right"
            >
              <h2 className="dholera-bento-card__title">Development Status</h2>
              <ul className="dholera-bento-card__list">
                {DEVELOPMENT_STATUS_ITEMS.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Project Highlights (matched to About Dholera design) */}
      <section
        className="dholera-highlights"
        aria-labelledby="dholera-highlights-heading"
      >
        <div className="dholera-container">
          <div className="dholera-section-head">
            <p className="dholera-eyebrow">INFRASTRUCTURE &amp; LIVING</p>
            <h2 id="dholera-highlights-heading" className="dholera-heading">
              Project Highlights
            </h2>
            <p className="dholera-highlights__sub">
              Thoughtfully engineered infrastructure designed for reliability,
              safety, and future-ready urban living.
            </p>
          </div>

          <div className="dholera-highlights__grid">
            {PROJECT_HIGHLIGHTS.map((item) => (
              <article key={item.number} className="dholera-highlight-card">
                <div className="dholera-highlight-card__media">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="dholera-highlight-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="dholera-highlight-card__badge">
                    {item.number}
                  </span>
                </div>
                <div className="dholera-highlight-card__body">
                  <h3 className="dholera-highlight-card__title">
                    {item.title}
                  </h3>
                  <p className="dholera-highlight-card__desc">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Headline Banner */}
      <section className="dholera-banner-sec">
        <div className="dholera-container">
          <div className="dholera-banner-card">
            <div className="dholera-banner-card__content" data-reveal="left">
              <h2 className="dholera-banner-card__heading">
                Dholera SIR: Where India&apos;s Next Industrial City Is Taking
                Shape
              </h2>
              <p className="dholera-banner-card__sub">
                Planned infrastructure, industrial investment and strong
                connectivity in one of Gujarat&apos;s largest development zones.
              </p>
            </div>
            <a
              href="#get-more-info"
              className="dholera-banner-card__btn"
              data-reveal="right"
              onClick={(e) => {
                const target = document.getElementById('get-more-info')
                if (target) {
                  e.preventDefault()
                  target.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              <span>Get in Touch</span>
              <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <GetMoreInfoSection />
      <Footer onNavigate={onNavigate} />
    </main>
  )
}

export default AboutDholeraPage
