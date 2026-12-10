import { useCallback, useEffect, useRef, useState } from 'react'
import './AmenitiesSection.css'

const AMENITIES = [
  {
    id: 'swimming-pool',
    number: '01',
    name: 'Swimming Pool',
    description:
      'Resort-style poolside retreat designed for tranquil mornings and effortless relaxation.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-2.webp',
  },
  {
    id: 'club-house',
    number: '02',
    name: 'Club House',
    description:
      'Architectural social hub crafted for community gatherings, lounges, and private events.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-1.webp',
  },
  {
    id: 'multipurpose-hall',
    number: '03',
    name: 'Multipurpose Hall',
    description:
      'Expansive, adaptable venue tailored for celebrations, cultural evenings, and milestones.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-3.webp',
  },
  {
    id: 'indoor-games',
    number: '04',
    name: 'Indoor Games',
    description:
      'Dedicated recreation lounge equipped for year-round leisure and friendly competition.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-4.webp',
  },
  {
    id: 'meditation-garden',
    number: '05',
    name: 'Meditation Garden',
    description:
      'Lush, quiet landscaped sanctuary curated for mindfulness and daily restoration.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-5.webp',
  },
  {
    id: 'joggers-park',
    number: '06',
    name: 'Joggers Park',
    description:
      'Tree-lined fitness trail weaving through open greens for energising morning runs.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-6.webp',
  },
  {
    id: 'kids-play-area',
    number: '07',
    name: "Kids' Play Area",
    description:
      'Safe, thoughtfully planned outdoor zone encouraging active play and imagination.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-7.webp',
  },
  {
    id: 'senior-seating',
    number: '08',
    name: 'Senior Seating',
    description:
      'Shaded, comfortable garden alcoves offering peaceful spaces to connect and unwind.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-8.webp',
  },
  {
    id: 'temple',
    number: '09',
    name: 'Temple',
    description:
      'Serene spiritual pavilion rooted in heritage, calm architecture, and reflection.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-9.webp',
  },
  {
    id: 'commercial-frontage',
    number: '10',
    name: 'Commercial Frontage',
    description:
      'Prime boulevard-facing frontage bringing everyday convenience and vibrant retail close to home.',
    image:
      'https://propacity-landingpages.in/indus-valley/images/amenities/amenities-10.webp',
  },
]

const CARD_THEMES = ['light', 'dark']

/**
 * Interactive horizontal drag-to-advance amenities showcase inspired by
 * Pitch.com's "How to / How the professionals make AI slides" carousel.
 */
export function AmenitiesSection() {
  const viewportRef = useRef(null)
  const firstCardRef = useRef(null)
  const cursorRef = useRef(null)
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    startTime: 0,
    pointerId: null,
  })

  const [activeIndex, setActiveIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [stepWidth, setStepWidth] = useState(985)
  const [isCursorVisible, setIsCursorVisible] = useState(false)

  // Measure card width + gap dynamically for exact snap offsets across breakpoints
  useEffect(() => {
    const measure = () => {
      const cardEl = firstCardRef.current
      if (!cardEl) return
      const trackEl = cardEl.parentElement
      const computedGap = trackEl
        ? parseFloat(window.getComputedStyle(trackEl).columnGap || '32') || 32
        : 32
      setStepWidth(cardEl.offsetWidth + computedGap)
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    if (viewportRef.current) resizeObserver.observe(viewportRef.current)
    if (firstCardRef.current) resizeObserver.observe(firstCardRef.current)
    window.addEventListener('resize', measure, { passive: true })

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const clampIndex = useCallback(
    (idx) => Math.max(0, Math.min(AMENITIES.length - 1, idx)),
    []
  )

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startTime: performance.now(),
      pointerId: e.pointerId,
    }
    setIsDragging(true)
    setDragOffset(0)
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ignore if pointer capture is unavailable
    }
  }

  const handlePointerMove = (e) => {
    if (e.pointerType === 'mouse' && cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
    }

    if (!dragStateRef.current.isDown) return
    const delta = e.clientX - dragStateRef.current.startX

    // Gentle rubber-band resistance at the first and last cards
    const atStart = activeIndex === 0 && delta > 0
    const atEnd = activeIndex === AMENITIES.length - 1 && delta < 0
    const adjusted = atStart || atEnd ? delta * 0.35 : delta
    setDragOffset(adjusted)
  }

  const finishDrag = (e) => {
    if (!dragStateRef.current.isDown) return
    const delta = e.clientX - dragStateRef.current.startX
    const elapsed = Math.max(1, performance.now() - dragStateRef.current.startTime)
    const velocity = Math.abs(delta) / elapsed

    dragStateRef.current.isDown = false
    setIsDragging(false)
    setDragOffset(0)

    const distanceThreshold = Math.min(90, stepWidth * 0.14)
    const isFlick = velocity > 0.45 && Math.abs(delta) > 24

    if (delta < -distanceThreshold || (isFlick && delta < 0)) {
      setActiveIndex((prev) => clampIndex(prev + 1))
    } else if (delta > distanceThreshold || (isFlick && delta > 0)) {
      setActiveIndex((prev) => clampIndex(prev - 1))
    }
  }

  const handleCardClick = (index) => {
    if (Math.abs(dragOffset) > 6) return
    if (index !== activeIndex) {
      setActiveIndex(clampIndex(index))
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveIndex((prev) => clampIndex(prev + 1))
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveIndex((prev) => clampIndex(prev - 1))
    }
  }

  const trackTranslateX = -(activeIndex * stepWidth) + dragOffset

  return (
    <section
      id="amenities"
      className="amenities-section"
      aria-labelledby="amenities-heading"
    >
      <div className="amenities-section__container">
        <header className="amenities-section__header">
          <p className="amenities-section__eyebrow">Curated Lifestyle</p>
          <h2 id="amenities-heading" className="amenities-section__heading">
            Our Amenities at Indus Valley
          </h2>
        </header>

        <div
          ref={viewportRef}
          className={`amenities-carousel${isDragging ? ' is-dragging' : ''}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Indus Valley Amenities"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsCursorVisible(true)
          }}
          onPointerLeave={(e) => {
            setIsCursorVisible(false)
            if (dragStateRef.current.isDown) finishDrag(e)
          }}
        >
          <div
            className="amenities-carousel__track"
            style={{
              transform: `translate3d(${trackTranslateX}px, 0, 0)`,
              transition: isDragging
                ? 'none'
                : 'transform 440ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {AMENITIES.map((amenity, index) => {
              const theme = CARD_THEMES[index % CARD_THEMES.length]
              const delta = index - activeIndex
              const tiltDeg = delta === 0 ? 0 : delta > 0 ? 3 : -3
              const isInactive = delta !== 0

              return (
                <article
                  key={amenity.id}
                  ref={index === 0 ? firstCardRef : undefined}
                  className={`amenities-slide amenities-slide--${theme}${
                    isInactive ? ' is-inactive' : ' is-active'
                  }`}
                  style={{
                    transform: `rotate(${tiltDeg}deg)`,
                  }}
                  onClick={() => handleCardClick(index)}
                >
                  <div className="amenities-slide__top">
                    <div className="amenities-slide__title-row">
                      <span className="amenities-slide__number">
                        ({amenity.number})
                      </span>
                      <h3 className="amenities-slide__title">{amenity.name}</h3>
                    </div>
                  </div>

                  <div className="amenities-slide__media">
                    <img
                      src={amenity.image}
                      alt={amenity.name}
                      className="amenities-slide__image"
                      loading={index < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                    />
                  </div>

                  <div className="amenities-slide__footer">
                    <span className="amenities-slide__arrow" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 7l10 10" />
                        <path d="M17 7v10H7" />
                      </svg>
                    </span>
                    <div className="amenities-slide__copy">
                      <p className="amenities-slide__caption-title">
                        {amenity.name}
                      </p>
                      <p className="amenities-slide__caption-desc">
                        {amenity.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`amenities-slide__overlay amenities-slide__overlay--${theme}${
                      isInactive ? ' is-visible' : ''
                    }`}
                    aria-hidden="true"
                  />
                </article>
              )
            })}
          </div>
        </div>
      </div>

      {/* Floating Pitch-style Drag Cursor on Desktop */}
      <div
        ref={cursorRef}
        className={`amenities-drag-cursor${isCursorVisible ? ' is-visible' : ''}${
          isDragging ? ' is-dragging' : ''
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v0" />
          <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
          <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </svg>
        <span>Drag</span>
      </div>
    </section>
  )
}

export default AmenitiesSection
