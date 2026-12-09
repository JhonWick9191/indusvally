import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { Globe3D } from './Globe3D'
import { BirdLanding } from './BirdLanding'
import './AmenitiesSection.css'

const AMENITY_IMAGE_URL =
  'https://images.unsplash.com/photo-1779766342185-677b42fd175d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'

const AMENITIES = [
  { id: 'swimming-pool', number: '01', name: 'Swimming Pool' },
  { id: 'club-house', number: '02', name: 'Club House' },
  { id: 'multipurpose-hall', number: '03', name: 'Multipurpose Hall' },
  { id: 'indoor-games', number: '04', name: 'Indoor Games' },
  { id: 'meditation-garden', number: '05', name: 'Meditation Garden' },
  { id: 'joggers-park', number: '06', name: 'Joggers Park' },
  { id: 'kids-play-area', number: '07', name: "Kids' Play Area" },
  { id: 'senior-seating', number: '08', name: 'Senior Seating' },
  { id: 'temple', number: '09', name: 'Temple' },
  { id: 'commercial-frontage', number: '10', name: 'Commercial Frontage' },
]

const LUXURY_EASE = [0.22, 1, 0.36, 1]

/**
 * Curated luxury amenities showcase positioned immediately below the
 * ExpandingSection on the Indus Valley homepage.
 */
export function AmenitiesSection() {
  const headerRef = useRef(null)
  const stageRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [hasBirdTriggered, setHasBirdTriggered] = useState(false)

  useEffect(() => {
    const header = headerRef.current
    if (!header || hasBirdTriggered) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasBirdTriggered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )

    observer.observe(header)
    return () => observer.disconnect()
  }, [hasBirdTriggered])

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  // Update activeIndex only when the discrete amenity step changes
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (shouldReduceMotion) return
    const clamped = Math.min(0.9999, Math.max(0, latest))
    const nextIndex = Math.min(
      AMENITIES.length - 1,
      Math.floor(clamped * AMENITIES.length)
    )
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex))
  })

  const handleSelectAmenity = (index) => {
    setActiveIndex(index)
    const stage = stageRef.current
    if (!stage || shouldReduceMotion) return

    const stageTop = stage.getBoundingClientRect().top + window.scrollY
    const scrollable = Math.max(stage.offsetHeight - window.innerHeight, 1)
    const targetProgress = (index + 0.35) / AMENITIES.length
    const targetY = stageTop + scrollable * targetProgress

    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  const activeAmenity = AMENITIES[activeIndex]

  const ShowcaseContent = (
    <div className="amenities-showcase">
      {/* LEFT COLUMN: Vertical gold hairline + 10-item bold serif list */}
      <nav
        className="amenities-showcase__list-col"
        aria-label="Indus Valley Amenities List"
      >
        <div className="amenities-showcase__rail" aria-hidden="true">
          <span className="amenities-showcase__rail-line" />
          <span className="amenities-showcase__rail-diamond" />
          <span className="amenities-showcase__rail-line" />
        </div>

        <ul className="amenities-showcase__list">
          {AMENITIES.map((amenity, index) => {
            const isActive = index === activeIndex
            return (
              <li key={amenity.id} className="amenities-showcase__item">
                <button
                  type="button"
                  onClick={() => handleSelectAmenity(index)}
                  className={`amenities-showcase__btn${
                    isActive ? ' amenities-showcase__btn--active' : ''
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {amenity.name}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* CENTER COLUMN: Realistic Interactive 3D Earth Globe with Gujarat Pin */}
      <div className="amenities-showcase__globe-col">
        <Globe3D />
      </div>

      {/* RIGHT COLUMN: Amenity Image Only */}
      <div className="amenities-showcase__card-col">
        <div className="amenities-card">
          <div className="amenities-card__media">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeAmenity.id}
                src={AMENITY_IMAGE_URL}
                alt={activeAmenity.name}
                className="amenities-card__image"
                loading="eager"
                decoding="async"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 1.05 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.98 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.48,
                  ease: LUXURY_EASE,
                }}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section
      id="amenities"
      className="amenities-section"
      aria-labelledby="amenities-heading"
    >
      <div className="amenities-section__container">
        <motion.header
          ref={headerRef}
          className="amenities-section__header"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.75, ease: LUXURY_EASE }}
        >
          <p className="amenities-section__eyebrow">Curated Lifestyle</p>
          <h2 id="amenities-heading" className="amenities-section__heading">
            Our Amenities at Indus Valle
            <span className="amenities-heading__target-y">
              y{hasBirdTriggered && <BirdLanding />}
            </span>
          </h2>
        </motion.header>
      </div>

      {shouldReduceMotion ? (
        <div className="amenities-reduced-wrap">{ShowcaseContent}</div>
      ) : (
        <div ref={stageRef} className="amenities-stage">
          <div className="amenities-sticky">{ShowcaseContent}</div>
        </div>
      )}
    </section>
  )
}

export default AmenitiesSection
