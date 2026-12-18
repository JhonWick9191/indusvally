import { useState } from 'react'
import Footer from '../components/Footer/Footer'
import './ContactPage.css'

const SOCIAL_LINKS = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/',
    icon: (
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4l11.733 16h4.267l-11.733-16z" />
        <path d="M4 20l6.768-6.768m2.46-2.46l6.772-6.772" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/919667400401',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
]

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  inquiryType: 'Plot Inquiry',
  message: '',
}

/**
 * Contact Us page (/contact) matching the site's visual design system.
 * Left column displays site/corporate addresses, phone, email, and social links;
 * right column provides an interactive contact form.
 */
export function ContactPage({ onNavigate }) {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      return
    }
    setSubmitted(true)
    setFormData(INITIAL_FORM)
  }

  return (
    <main className="contact-page">
      {/* 1. Hero */}
      <section className="contact-hero" aria-labelledby="contact-hero-heading">
        <div className="contact-hero__glow-bg" aria-hidden="true">
          <div className="contact-hero__blob contact-hero__blob--purple" />
          <div className="contact-hero__blob contact-hero__blob--white" />
        </div>

        <div className="contact-hero__inner">
          <p className="contact-hero__eyebrow">CONTACT US</p>
          <h1 id="contact-hero-heading" className="contact-hero__title">
            Get in Touch
          </h1>
          <p className="contact-hero__subtitle">
            Have questions about Indus Valley – The Rise, Dholera SIR plots, or
            investment opportunities? Reach out to our advisory team.
          </p>
        </div>
      </section>

      {/* 2. Two-Column Contact Section: Left Details, Right Form */}
      <section className="contact-main" aria-label="Contact details and form">
        <div className="contact-container">
          <div className="contact-grid">
            {/* LEFT COLUMN: Address, Phone, Email & Socials from Footer */}
            <aside className="contact-info-card" data-reveal="left">
              <p className="contact-info-card__eyebrow">FOR ANY QUERIES</p>
              <h2 className="contact-info-card__heading">
                Indus Valley The Rise
              </h2>
              <p className="contact-info-card__lead">
                Connect with our team for site visits, plot availability,
                master-plan walkthroughs, and channel partner inquiries.
              </p>

              <ul className="contact-info-list">
                <li className="contact-info-item">
                  <span className="contact-info-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="contact-info-item__body">
                    <span className="contact-info-item__label">
                      Site Address
                    </span>
                    <p className="contact-info-item__text">
                      Opp. Kamiyala Temple, Pipli Fedra Highway Dholera, Gujarat
                      - 382465
                    </p>
                  </div>
                </li>

                <li className="contact-info-item">
                  <span className="contact-info-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M9 21V9h6v12" />
                      <path d="M7 7h.01M17 7h.01M7 11h.01M17 11h.01" />
                    </svg>
                  </span>
                  <div className="contact-info-item__body">
                    <span className="contact-info-item__label">
                      Office / Corporate Address
                    </span>
                    <p className="contact-info-item__text">
                      A-153, Pride Corporate Park, Sector - 136, Noida
                    </p>
                  </div>
                </li>

                <li className="contact-info-item">
                  <span className="contact-info-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <div className="contact-info-item__body">
                    <span className="contact-info-item__label">Phone</span>
                    <a
                      href="tel:+919667400401"
                      className="contact-info-item__link"
                    >
                      +919667400401
                    </a>
                  </div>
                </li>

                <li className="contact-info-item">
                  <span className="contact-info-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <div className="contact-info-item__body">
                    <span className="contact-info-item__label">Email</span>
                    <a
                      href="mailto:info@indusvalleytherise.com"
                      className="contact-info-item__link"
                    >
                      info@indusvalleytherise.com
                    </a>
                  </div>
                </li>
              </ul>

              <div className="contact-info-card__socials-wrap">
                <span className="contact-info-item__label">Follow Us</span>
                <div
                  className="contact-info-socials"
                  aria-label="Social Media Links"
                >
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-social-link"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            {/* RIGHT COLUMN: Contact Form */}
            <div className="contact-form-card" data-reveal="right">
              <p className="contact-form-card__eyebrow">SEND A MESSAGE</p>
              <h2 className="contact-form-card__heading">
                Request a Consultation
              </h2>
              <p className="contact-form-card__sub">
                Fill out the form below and our advisor will get back to you
                shortly.
              </p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="contact-name" className="contact-form__label">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="contact-form__input"
                    />
                  </div>

                  <div className="contact-form__field">
                    <label
                      htmlFor="contact-phone"
                      className="contact-form__label"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="contact-form__input"
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label
                      htmlFor="contact-email"
                      className="contact-form__label"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="contact-form__input"
                    />
                  </div>

                  <div className="contact-form__field">
                    <label
                      htmlFor="contact-inquiry"
                      className="contact-form__label"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-inquiry"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="contact-form__input contact-form__select"
                    >
                      <option value="Plot Inquiry">Plot Inquiry</option>
                      <option value="Site Visit">Schedule a Site Visit</option>
                      <option value="Channel Partner">
                        Become A Channel Partner
                      </option>
                      <option value="General Query">General Query</option>
                    </select>
                  </div>
                </div>

                <div className="contact-form__field">
                  <label
                    htmlFor="contact-message"
                    className="contact-form__label"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="contact-form__input contact-form__textarea"
                  />
                </div>

                <div className="contact-form__actions">
                  <button type="submit" className="contact-form__submit">
                    <span>Send Message</span>
                    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </button>
                </div>

                {submitted && (
                  <p className="contact-form__status" role="status">
                    Thank you for reaching out! Our advisory team will contact
                    you shortly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </main>
  )
}

export default ContactPage
