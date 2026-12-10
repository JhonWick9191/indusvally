import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
// import { Globe3D } from './Globe3D'
import './AmenitiesSection.css'

const AMENITY_IMAGE_URL =
  'https://images.unsplash.com/photo-1779766342185-677b42fd175d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'

const AMENITIES = [
  { id: 'swimming-pool', number: '01', name: 'Swimming Pool', theme: 'light' },
  { id: 'club-house', number: '02', name: 'Club House', theme: 'dark' },
  { id: 'multipurpose-hall', number: '03', name: 'Multipurpose Hall', theme: 'light' },
  { id: 'indoor-games', number: '04', name: 'Indoor Games', theme: 'dark' },
  { id: 'meditation-garden', number: '05', name: 'Meditation Garden', theme: 'light' },
  { id: 'joggers-park', number: '06', name: 'Joggers Park', theme: 'dark' },
  { id: 'kids-play-area', number: '07', name: "Kids' Play Area", theme: 'light' },
  { id: 'senior-seating', number: '08', name: 'Senior Seating', theme: 'dark' },
  { id: 'temple', number: '09', name: 'Temple', theme: 'light' },
  { id: 'commercial-frontage', number: '10', name: 'Commercial Frontage', theme: 'dark' },
]

const LUXURY_EASE = [0.22, 1, 0.36, 1]

/**
 * Curated luxury amenities showcase positioned immediately below the
 * ExpandingSection on the Indus Valley homepage.
 */
export function AmenitiesSection() {
  const stageRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  // Hold on Swimming Pool briefly so the section settles at its target position before animating
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (shouldReduceMotion) return
    const INITIAL_SETTLE = 0.08
    if (latest <= INITIAL_SETTLE) {
      setActiveIndex((prev) => (prev === 0 ? prev : 0))
      return
    }
    const normalized = Math.min(
      0.9999,
      Math.max(0, (latest - INITIAL_SETTLE) / (1 - INITIAL_SETTLE))
    )
    const nextIndex = Math.min(
      AMENITIES.length - 1,
      Math.floor(normalized * AMENITIES.length)
    )
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex))
  })

  const handleSelectAmenity = (index) => {
    setActiveIndex(index)
    const stage = stageRef.current
    if (!stage || shouldReduceMotion) return

    const INITIAL_SETTLE = 0.08
    const stageTop = stage.getBoundingClientRect().top + window.scrollY
    const scrollable = Math.max(stage.offsetHeight - window.innerHeight, 1)
    const targetProgress =
      index === 0
        ? 0
        : INITIAL_SETTLE + ((index + 0.35) / AMENITIES.length) * (1 - INITIAL_SETTLE)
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
          <img
            src="https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/image.png"
            alt=""
            className="amenities-showcase__rail-diamond"
            decoding="async"
          />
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
      {/* <div className="amenities-showcase__globe-col">
        <Globe3D />
      </div> */}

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

  const SectionBody = (
    <div className="amenities-section__container">
      <motion.header
        className="amenities-section__header"
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.75, ease: LUXURY_EASE }}
      >
        <p className="amenities-section__eyebrow">Curated Lifestyle</p>
        <h2 id="amenities-heading" className="amenities-section__heading">
          Our Amenities at Indus Valley
        </h2>
      </motion.header>

      {ShowcaseContent}
    </div>
  )

  return (
    <section
      id="amenities"
      className={`amenities-section${
        activeAmenity.theme === 'dark' ? ' amenities-section--dark' : ''
      }`}
      aria-labelledby="amenities-heading"
    >
      {shouldReduceMotion ? (
        <div className="amenities-reduced-wrap">{SectionBody}</div>
      ) : (
        <div ref={stageRef} className="amenities-stage">
          <div className="amenities-sticky">{SectionBody}</div>
        </div>
      )}
    </section>
  )
}

export default AmenitiesSection
