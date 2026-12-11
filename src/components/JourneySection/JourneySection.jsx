import { useCallback, useEffect, useRef, useState } from 'react'
import './JourneySection.css'

const AUTO_ADVANCE_MS = 5000

const PROJECT_HIGHLIGHTS = [
  {
    id: 'highlight-01',
    number: '01',
    title: 'INTERNAL RCC ROADS',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-1.webp',
  },
  {
    id: 'highlight-02',
    number: '02',
    title: 'SMART LED LIGHTING',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-2.webp',
  },
  {
    id: 'highlight-03',
    number: '03',
    title: 'EV-READY INFRASTRUCTURE',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-3.webp',
  },
  {
    id: 'highlight-04',
    number: '04',
    title: 'WATER & POWER PROVISION',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-4.webp',
  },
  {
    id: 'highlight-05',
    number: '05',
    title: 'RAINWATER HARVESTING',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-5.webp',
  },
  {
    id: 'highlight-06',
    number: '06',
    title: 'SECURITY & SURVEILLANCE',
    image:
      'https://propacity-landingpages.in/indus-valley/images/project-info/project-info-6.webp',
  },
]

/**
 * Project Highlights section with synchronized timeline animation:
 * 50/50 split stage with left frosted-glass overlay, animated 5s progress bar,
 * sliding 01–06 milestones (active number scales up with delayed title fade-in,
 * upcoming numbers shift right), cross-fading full-bleed photos, click-to-jump,
 * and horizontal drag/swipe support.
 */
export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [cycleKey, setCycleKey] = useState(0)
  const dragStartXRef = useRef(null)
  const total = PROJECT_HIGHLIGHTS.length

  const goToSlide = useCallback(
    (nextIndex) => {
      const normalized = ((nextIndex % total) + total) % total
      setActiveIndex(normalized)
      setCycleKey((k) => k + 1)
    },
    [total]
  )

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
      setCycleKey((k) => k + 1)
    }, AUTO_ADVANCE_MS)

    return () => window.clearInterval(timer)
  }, [total, cycleKey])

  const handlePointerDown = (e) => {
    dragStartXRef.current = e.clientX
  }

  const handlePointerUp = (e) => {
    if (dragStartXRef.current === null) return
    const deltaX = e.clientX - dragStartXRef.current
    dragStartXRef.current = null
    if (Math.abs(deltaX) < 42) return
    if (deltaX < 0) {
      goToSlide(activeIndex + 1)
    } else {
      goToSlide(activeIndex - 1)
    }
  }

  return (
    <section
      id="project-highlights"
      className="journey-section"
      aria-labelledby="project-highlights-heading"
    >
      <div
        className="journey-wrap"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {/* Full-bleed cross-fading background photography */}
        <div className="journey-bg-swiper" aria-hidden="true">
          {PROJECT_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.id}
              className={`journey-bg-slide${
                idx === activeIndex ? ' is-active' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="journey-bg-img"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {/* Left 50% frosted glass overlay */}
        <div className="journey-glass" aria-hidden="true" />

        {/* Left 50% foreground content & synchronized timeline */}
        <div className="journey-content">
          <h2 id="project-highlights-heading" className="journey-title">
            Project Highlights
          </h2>
          <p className="journey-desc">
            Thoughtfully engineered infrastructure designed for reliability,
            safety, and future-ready urban living.
          </p>

          <div className="journey-timeline">
            {/* 5s animated horizontal progress bar */}
            <div className="journey-line">
              <div
                key={cycleKey}
                className="journey-line-active is-anim"
              />
            </div>

            {/* Sliding 01-06 timeline + delayed title fade-in */}
            <div className="journey-year-swiper">
              <div
                className="journey-year-wrapper"
                style={{ '--active-idx': activeIndex }}
              >
                {PROJECT_HIGHLIGHTS.map((item, idx) => {
                  const isActive = idx === activeIndex
                  const isPast = idx < activeIndex
                  const isUpcoming = idx > activeIndex
                  return (
                    <div
                      key={item.id}
                      className={`journey-year-slide${
                        isActive ? ' is-active' : ''
                      }${isPast ? ' is-past' : ''}${
                        isUpcoming ? ' is-upcoming' : ''
                      }`}
                    >
                      <button
                        type="button"
                        className="journey-year-btn"
                        onClick={() => goToSlide(idx)}
                        aria-current={isActive ? 'step' : undefined}
                      >
                        <span className="journey-year">{item.number}</span>
                      </button>
                      <p className="journey-caption">{item.title}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default JourneySection
