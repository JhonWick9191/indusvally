import { useEffect, useRef, useState } from 'react'
import './AboutAcreStoneSection.css'

const BACKDROP_IMAGE_URL =
  'https://propacity-landingpages.in/indus-valley/images/sky.jpg'
const TOP_LOGO_URL =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/astrolog.png'

const ACRESTONE_PILLARS = [
  {
    id: 'indus-valley',
    icon: 'https://propacity-landingpages.in/indus-valley/images/a3.png',
    title: 'Indus Valley',
    description: 'Dholera’s most premium plotted residential estate',
  },
  {
    id: 'awg',
    icon: 'https://propacity-landingpages.in/indus-valley/images/a1.png',
    title: 'AWG',
    description: 'Nature-led luxury farmhouses',
  },
  {
    id: 'shubhnivesh',
    icon: 'https://propacity-landingpages.in/indus-valley/images/a2.png',
    title: 'Shubhnivesh Propmart',
    description: 'Noida’s trusted sales arm',
  },
  {
    id: 'land-advisory',
    icon: 'https://propacity-landingpages.in/indus-valley/images/a4.png',
    title: 'Land Advisory',
    description: 'Strategic muafza & abadi acquisitions',
  },
]

/**
 * About Acer Stone section placed directly above Footer.
 * Modeled on plgroup.com/real-estate (.re-sec-3 + .re-sec-4):
 * aerial backdrop blending into deep navy (#0e2043), scroll-reveal editorial
 * typography, and a seamless 4-column hairline-divided vertical feature grid.
 */
export function AboutAcreStoneSection() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)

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
      { threshold: 0.14 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about-acrestone"
      className={`acrestone-section${inView ? ' is-in-view' : ''}`}
      aria-labelledby="about-acrestone-heading"
    >
      {/* Poster Banner with Left Poster Card (sky.jpg + logo) & Right Content */}
      <div className="acrestone-hero">
        <div className="acrestone-hero__grid">
          <div
            className="acrestone-logo-wrap acrestone-fade"
            data-reveal="left"
            style={{ '--acrestone-bg-url': `url("${BACKDROP_IMAGE_URL}")` }}
          >
            <img
              src={TOP_LOGO_URL}
              alt="AcreStone Group logo"
              className="acrestone-top-logo"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="acrestone-hero__inner" data-reveal="right">
            <p className="acrestone-eyebrow acrestone-fade">About Acer Stone</p>
            <h2
              id="about-acrestone-heading"
              className="acrestone-heading acrestone-fade"
            >
              The Visionaries
              <br />
              Behind Indus Valley
            </h2>

            <div className="acrestone-copy acrestone-fade acrestone-fade--delay">
              <p>
                AcreStone Group is an integrated real estate development and
                wealth creation company shaping the future of modern living and
                smart investments. Blending innovation, sustainability, and
                financial foresight, AcreStone delivers enduring value across
                residential, commercial, and lifestyle projects.
              </p>
              <p>
                AcreStone has grown into a diversified powerhouse in land
                advisory, farm estates, real estate, and smart city development —
                driven by a deep sense of care for investors and a commitment to
                lasting growth.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom White Feature Strip with Hairline Dividers (matches poster bottom strip) */}
      <div className="acrestone-strip-wrap">
        <div className="acrestone-strip">
          {ACRESTONE_PILLARS.map((item) => (
            <div key={item.id} className="acrestone-strip__item">
              <img
                src={item.icon}
                alt={item.title}
                className="acrestone-strip__icon"
                loading="lazy"
                decoding="async"
              />
              <div className="acrestone-strip__text">
                <h3 className="acrestone-strip__title">{item.title}</h3>
                <p className="acrestone-strip__desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutAcreStoneSection
