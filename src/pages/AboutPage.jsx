import { useEffect, useRef, useState } from 'react'
import GetMoreInfoSection from '../components/GetMoreInfoSection/GetMoreInfoSection'
import Footer from '../components/Footer/Footer'
import './AboutPage.css'

const METRICS = [
  { id: 'founded', target: 2018, suffix: '', label: 'Year founded', useComma: false },
  { id: 'families', target: 4000, suffix: '+', label: 'Investors & Families', useComma: true },
  { id: 'acres', target: 150, suffix: '+', label: 'Acres Planned', useComma: false },
  { id: 'rating', display: '4.9/5', label: 'Client Trust' },
]

const SPLIT_IMAGE =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/Futuristic%20Clean%20Energy%20Tech%20Campus.png'
const BENTO_LEFT_IMAGE =
  'https://www.indusvalleytherise.com/images/AboutUs.jpg'
const BENTO_RIGHT_IMAGE =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/Background%20image.png'
const FOUNDER_AVATAR =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/astrolog.png'

const TRUST_BADGES = [
  'Dholera SIR',
  'AcreStone',
  'AWG Estates',
  'Shubhnivesh',
  'Smart Infra',
  'Green Living',
]

function RollingCounter({ target, suffix = '', useComma = false, active }) {
  const [val, setVal] = useState(() =>
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? target : 0
  )

  useEffect(() => {
    if (!active) return undefined
    const reduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
    if (reduced) return undefined

    let rafId = null
    const duration = 1600
    const start = performance.now()

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(target * eased))
      if (p < 1) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [active, target])

  return (
    <>
      {useComma ? val.toLocaleString('en-IN') : val}
      {suffix}
    </>
  )
}

/**
 * About Us page modeled on pitch.com/about while preserving Indus Valley's
 * typography, navbar, GetMoreInfoSection, and footer.
 */
export function AboutPage({ onNavigate }) {
  const metricsRef = useRef(null)
  const [metricsVisible, setMetricsVisible] = useState(false)

  useEffect(() => {
    const el = metricsRef.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMetricsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <main className="about-page">
      {/* 1. SimpleHero (Indigo #270e62 + blurred radial glows + bottom white mask) */}
      <section className="about-hero" aria-labelledby="about-hero-heading">
        <div className="about-hero__glow-bg" aria-hidden="true">
          <div className="about-hero__blob about-hero__blob--purple" />
          <div className="about-hero__blob about-hero__blob--white" />
          <div className="about-hero__blob about-hero__blob--bottom" />
        </div>

        <div className="about-hero__inner">
          <p className="about-hero__eyebrow">ABOUT</p>
          <h1 id="about-hero-heading" className="about-hero__title">
            Our Story
          </h1>
        </div>
      </section>

      {/* 2. Intro Lead Statement */}
      <section className="about-lead">
        <div className="about-container about-lead__inner">
          <p className="about-lead__text">
            Indus Valley is a thoughtfully planned plotted development built for
            families and investors who believe in lasting value. We create
            future-ready destinations designed with clarity, order, and purpose.
          </p>
        </div>
      </section>

      {/* 3. Feature + Media Split */}
      <section className="about-split">
        <div className="about-split__blur" aria-hidden="true" />
        <div className="about-container about-split__inner">
          <div className="about-split__text" data-reveal="left">
            <h2 className="about-split__heading">Better together</h2>
            <p className="about-split__body">
              Great communities are built on shared vision, transparent
              planning, and enduring infrastructure. From wide internal roads
              to green leisure zones, every detail at Indus Valley is crafted
              for people, businesses, and future generations to grow together.
            </p>
          </div>

          <div className="about-split__media" data-reveal="right">
            <img
              src={SPLIT_IMAGE}
              alt="Indus Valley master planned development"
              className="about-split__img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 4. Animated Metrics Strip */}
      <section ref={metricsRef} className="about-metrics" aria-label="Key milestones">
        <div className="about-container about-metrics__inner">
          <div className="about-metrics__grid">
            {METRICS.map((item) => (
              <div key={item.id} className="about-metric">
                <div className="about-metric__value">
                  {item.display ? (
                    item.display
                  ) : (
                    <RollingCounter
                      target={item.target}
                      suffix={item.suffix}
                      useComma={item.useComma}
                      active={metricsVisible}
                    />
                  )}
                </div>
                <div className="about-metric__label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Two Bento Cards */}
      <section className="about-bento">
        <div className="about-bento__ambient" aria-hidden="true" />
        <div className="about-container about-bento__inner">
          <h2 className="about-bento__heading">
            Rooted in Heritage. Built for Tomorrow.
          </h2>

          <div className="about-bento__cards">
            {/* Card 1: White surface, text top, photo bottom */}
            <article
              className="about-bento-card about-bento-card--white"
              data-reveal="left"
            >
              <div className="about-bento-card__text">
                <h3 className="about-bento-card__title">Crafted with care</h3>
                <p className="about-bento-card__desc">
                  Every plot, avenue, and green pocket is designed around
                  livability, long-term appreciation, and seamless everyday
                  experience.
                </p>
              </div>
              <div className="about-bento-card__media">
                <img
                  src={BENTO_LEFT_IMAGE}
                  alt="Indus Valley community architecture"
                  className="about-bento-card__img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>

            {/* Card 2: Lavender #ebe3fe surface, photo top, text bottom */}
            <article
              className="about-bento-card about-bento-card--lavender"
              data-reveal="right"
            >
              <div className="about-bento-card__media">
                <img
                  src={BENTO_RIGHT_IMAGE}
                  alt="Dholera smart city connectivity and growth"
                  className="about-bento-card__img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="about-bento-card__text">
                <h3 className="about-bento-card__title">Trusted by the best</h3>
                <p className="about-bento-card__desc">
                  Backed by AcreStone Group&apos;s deep expertise across land
                  advisory, farm estates, and smart-city infrastructure in
                  Dholera SIR.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. Founder Quote Card */}
      <section className="about-quote-sec">
        <div className="about-container about-quote-sec__inner">
          <div className="about-quote-card">
            <blockquote className="about-quote-card__quote">
              AcreStone Group is a visionary real estate development and wealth
              creation enterprise, transforming possibilities into opportunities
              and land into landmarks. Rooted in trust and guided by foresight,
              we redefine real estate through innovation, excellence and
              strategic investments. With expertise spanning land advisory, farm
              estates development and premium residential project in emerging
              smart cities. We create destinations that inspire and assets that
              endure. Driven by a commitment to transparency, sustainable growth
              and investor prosperity, we turn aspirations into achievements and
              investments into lasting value.
            </blockquote>

            <div className="about-quote-pill">
              <img
                src={FOUNDER_AVATAR}
                alt="AcreStone Leadership"
                className="about-quote-pill__avatar"
                loading="lazy"
                decoding="async"
              />
              <div className="about-quote-pill__meta">
                <span className="about-quote-pill__name">AcreStone Group</span>
                <span className="about-quote-pill__role">
                  Visionaries Behind Indus Valley
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Vision & Mission Section */}
      <section className="about-mission" aria-labelledby="about-vision-mission-heading">
        <div className="about-container about-mission__inner">
          <p className="about-mission__eyebrow">What drives us</p>
          <h2 id="about-vision-mission-heading" className="about-mission__heading">
            Our Vision &amp; Mission
          </h2>

          <div className="about-vm-grid">
            <article
              className="about-vm-card about-vm-card--white"
              data-reveal="left"
            >
              <div className="about-vm-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="about-vm-card__title">Vision</h3>
              <p className="about-vm-card__body">
                To create world-class, sustainable and future-ready developments
                that transform the way people live, work and invest. Building
                thriving communities and landmarks that create value for
                generations to come based on integrity, trust and long lasting
                relationship.
              </p>
            </article>

            <article
              className="about-vm-card about-vm-card--lavender"
              data-reveal="right"
            >
              <div className="about-vm-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.5" />
                </svg>
              </div>
              <h3 className="about-vm-card__title">Mission</h3>
              <p className="about-vm-card__body">
                To deliver premium residential, commercial and land development
                solutions backed by quality, transparency and legal compliance.
                Also to provide secure, rewarding and value-driven investment
                opportunities through customer-focused services and ethical
                business practices.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 8. Bottom Conversion CTA Banner (#ebe3fe card) */}
      <section className="about-cta-sec">
        <div className="about-container about-cta-sec__inner">
          <div className="about-cta-card">
            <div className="about-cta-card__left" data-reveal="left">
              <h2 className="about-cta-card__heading">
                Join families &amp; investors building their future at Indus
                Valley
              </h2>
              <a
                href="#get-more-info"
                className="about-cta-card__btn"
                onClick={(e) => {
                  const target = document.getElementById('get-more-info')
                  if (target) {
                    e.preventDefault()
                    target.scrollIntoView({ behavior: 'smooth' })
                  } else if (onNavigate) {
                    e.preventDefault()
                    onNavigate('/')
                  }
                }}
              >
                <span>Get in Touch</span>
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </div>

            <div
              className="about-cta-card__right"
              data-reveal="right"
              aria-hidden="true"
            >
              <div className="about-cta-collage">
                <div className="about-cta-bubble">
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div className="about-cta-pills">
                  {TRUST_BADGES.map((badge) => (
                    <span key={badge} className="about-cta-pill">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GetMoreInfoSection />
      <Footer onNavigate={onNavigate} />
    </main>
  )
}

export default AboutPage
