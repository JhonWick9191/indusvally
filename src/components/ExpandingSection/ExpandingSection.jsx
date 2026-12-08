import './ExpandingSection.css'

const ABOUT_IMAGE_URL = 'https://www.indusvalleytherise.com/images/AboutUs.jpg'

/**
 * Scroll-driven foreground panel that rises from below the stationary Hero
 * video, transforms from a centered circular arch into a full-width rectangle,
 * and settles into normal page flow once expanded.
 */
export function ExpandingSection() {
  return (
    <section
      className="expanding-section"
      aria-labelledby="vision-heading"
    >
      <div className="expanding-section__panel">
        <div className="expanding-section__inner">
          <div className="expanding-section__media">
            <img
              src={ABOUT_IMAGE_URL}
              alt="Indus Valley heritage interior"
              className="expanding-section__image"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="expanding-section__content">
            <h2 id="vision-heading" className="expanding-section__heading">
              A Vision Beyond Boundaries
            </h2>
            <p className="expanding-section__description">
              At Indus Valley, we believe in creating more than just spaces. We
              envision thoughtfully planned destinations that bring together modern
              infrastructure, sustainable growth, and future-ready opportunities.
              Inspired by heritage and built for tomorrow, our vision is to shape
              places where people, businesses, and communities can grow together.
            </p>
            <p className="expanding-section__supporting">
              Building tomorrow&apos;s opportunities, today.
            </p>
            <div className="expanding-section__cta">
              <button type="button" className="expanding-section__button">
                <span className="expanding-section__button-label">
                  Explore More
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExpandingSection
