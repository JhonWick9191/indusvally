import { useState } from 'react'
import './GetMoreInfoSection.css'

/**
 * Get More Info CTA banner placed between AboutAcreStoneSection and Footer.
 */
export function GetMoreInfoSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section
      id="get-more-info"
      className="get-more-info-section"
      aria-labelledby="get-more-info-heading"
    >
      <div className="get-more-info__inner">
        <div className="get-more-info__text" data-reveal="left">
          <h2 id="get-more-info-heading" className="get-more-info__heading">
            Get More Info
          </h2>
          <p className="get-more-info__desc">
            Stay connected for brochure details, Dholera growth updates, and
            personalized advisory from our team.
          </p>
        </div>

        <form
          className="get-more-info__form"
          data-reveal="right"
          onSubmit={handleSubmit}
        >
          <div className="get-more-info__input-group">
            <label htmlFor="get-more-info-email" className="sr-only">
              Email address
            </label>
            <input
              id="get-more-info-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (submitted) setSubmitted(false)
              }}
              placeholder="Enter your email"
              className="get-more-info__input"
            />
            <button type="submit" className="get-more-info__btn">
              Get in Touch
            </button>
          </div>
          {submitted && (
            <p className="get-more-info__status" role="status">
              Thank you! Our team will reach out to you shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default GetMoreInfoSection
