import './JewerToDholeraSection.css'

const JEWER_TO_DHOLERA_IMAGE =
  'https://pub-a6172406c2584d22816331e795468127.r2.dev/blogs/blogs/blogs/AWG%20to%20Dholera.png'

/**
 * Home page visual section placed between Project Highlights (JourneySection)
 * and AboutAcreStoneSection.
 */
export function JewerToDholeraSection() {
  return (
    <section
      id="jewer-to-dholera"
      className="jewer-dholera-section"
      aria-labelledby="jewer-to-dholera-heading"
    >
      <div className="jewer-dholera-section__container">
        <div className="jewer-dholera-section__header">
          <h2
            id="jewer-to-dholera-heading"
            className="jewer-dholera-section__heading"
          >
            Jewer to Dholera
          </h2>
        </div>

        <div className="jewer-dholera-section__media">
          <img
            src={JEWER_TO_DHOLERA_IMAGE}
            alt="Jewer to Dholera"
            className="jewer-dholera-section__image"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}

export default JewerToDholeraSection
