import { useEffect, useRef, useState } from 'react'
import './JourneySection.css'

const SECTION_BG_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80'

const PROJECT_HIGHLIGHTS = [
  {
    id: 'highlight-01',
    number: '01',
    title: 'INTERNAL RCC ROADS',
    subtitle: 'Reinforced concrete avenues engineered for heavy-duty longevity.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-1.webp',
  },
  {
    id: 'highlight-02',
    number: '02',
    title: 'SMART LED LIGHTING',
    subtitle: 'Energy-efficient street illumination across all internal corridors.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-2.webp',
  },
  {
    id: 'highlight-03',
    number: '03',
    title: 'EV-READY INFRASTRUCTURE',
    subtitle: 'Future-ready power ducting and electric mobility support.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-3.webp',
  },
  {
    id: 'highlight-04',
    number: '04',
    title: 'WATER & POWER PROVISION',
    subtitle: 'Dedicated underground utility networks for uninterrupted supply.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-4.webp',
  },
  {
    id: 'highlight-05',
    number: '05',
    title: 'RAINWATER HARVESTING',
    subtitle: 'Sustainable storm-water drainage and groundwater recharge pits.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-5.webp',
  },
  {
    id: 'highlight-06',
    number: '06',
    title: 'SECURITY & SURVEILLANCE',
    subtitle: 'Gated perimeter monitoring with 24/7 smart surveillance coverage.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-6.webp',
  },
]

function DiagonalArrowSvg() {
  return (
    <svg viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path
        d="M3.5 11.5L11.5 3.5M11.5 3.5H5M11.5 3.5V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Project Highlights section modeled on plgroup.com's
 * "Our Government Mandates at a glance" section with a soft horizontal
 * card slider (< > controls on both sides).
 */
export function JourneySection() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [slidePage, setSlidePage] = useState(0)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 767 : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const updateMobile = () => {
      setIsMobile(mq.matches)
      setSlidePage(0)
    }
    updateMobile()
    mq.addEventListener('change', updateMobile)
    return () => mq.removeEventListener('change', updateMobile)
  }, [])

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
      { threshold: 0.12 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const totalPages = isMobile
    ? PROJECT_HIGHLIGHTS.length
    : Math.ceil(PROJECT_HIGHLIGHTS.length / 2)

  const handlePrev = () =>
    setSlidePage((prev) => (prev - 1 + totalPages) % totalPages)
  const handleNext = () =>
    setSlidePage((prev) => (prev + 1) % totalPages)

  return (
    <section
      ref={sectionRef}
      id="project-highlights"
      className={`mandates-section${inView ? ' is-in-view' : ''}`}
      style={{ '--mandates-bg-url': `url("${SECTION_BG_IMAGE}")` }}
      aria-labelledby="project-highlights-heading"
    >
      {/* Centered Header */}
      <div className="mandates-header">
        <h2
          id="project-highlights-heading"
          className="mandates-title mandates-fade"
        >
          Project Highlights
        </h2>
        <p className="mandates-desc mandates-fade mandates-fade--delay">
          Thoughtfully engineered infrastructure designed for reliability,
          safety, and future-ready urban living.
        </p>
      </div>

      {/* Horizontal Card Slider with Left / Right Buttons */}
      <div className="mandates-slider-shell">
        <button
          type="button"
          className="mandates-nav-btn mandates-nav-btn--prev"
          onClick={handlePrev}
          aria-label="Previous highlights"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className="mandates-slider-viewport">
          <div
            className="mandates-slider-track"
            style={{ '--slide-page': slidePage }}
          >
            {PROJECT_HIGHLIGHTS.map((item) => (
              <article key={item.id} className="mandates-card">
                <img
                  src={item.image}
                  alt={item.title}
                  className="mandates-card__img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="mandates-card__ctn">
                  <div className="mandates-card__bar">
                    <div className="mandates-card__label mandates-fade mandates-fade--delay">
                      {item.title}
                    </div>
                    <div className="mandates-card__sub mandates-fade mandates-fade--delay">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="mandates-nav-btn mandates-nav-btn--next"
          onClick={handleNext}
          aria-label="Next highlights"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Centered Learn More CTA Button */}
      <div className="mandates-cta-wrap">
        <a href="#amenities" className="mandates-btn">
          <span>Learn More</span>
          <span className="mandates-btn__icon-wrap" aria-hidden="true">
            <span className="mandates-btn__icon-grid">
              <span className="mandates-btn__empty" />
              <span className="mandates-btn__empty" />
              <span className="mandates-btn__arrow">
                <DiagonalArrowSvg />
              </span>
              <span className="mandates-btn__empty" />
              <span className="mandates-btn__empty" />
              <span className="mandates-btn__empty" />
              <span className="mandates-btn__arrow">
                <DiagonalArrowSvg />
              </span>
              <span className="mandates-btn__empty" />
              <span className="mandates-btn__empty" />
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}

export default JourneySection
