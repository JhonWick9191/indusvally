import { useState } from 'react'
import Footer from '../components/Footer/Footer'
import './ChannelPartnerPage.css'

const WHY_DHOLERA_POINTS = [
  'A ₹91,000 crore Tata-PSMC semiconductor fabrication plant',
  'The Ahmedabad-Dholera Expressway',
  'A greenfield international airport',
  'A Western Dedicated Freight Corridor rail link',
  'A 4,400 MW ultra-mega solar park',
]

const PRODUCT_POINTS = [
  'Wide 18m / 12m / 9m road hierarchy and a designed arrival experience',
  'Clubhouse, pool, landscaped spaces, play areas, wellness zones and a temple',
  '40+ planned amenities across wellness, recreation and community',
  'A clear-title, fully demarcated community',
]

const PARTNER_SUPPORT = [
  {
    title: 'Product and Dholera training',
    detail:
      'Know the region, the project and the numbers, so you can answer client questions credibly.',
  },
  {
    title: 'Verified pricing and inventory updates',
    detail: 'Sell from current, accurate information.',
  },
  {
    title: 'Digital brochure and presentation kit',
    detail: 'Professional material ready to share with clients.',
  },
  {
    title: 'Marketing creatives and social content',
    detail: 'Ready-to-post content for your channels.',
  },
  {
    title: 'Site-visit coordination',
    detail: 'We help organise visits so clients see the project first-hand.',
  },
  {
    title: 'Sales closing and documentation support',
    detail: 'Our team supports you through booking and paperwork.',
  },
  {
    title: 'Dedicated relationship manager',
    detail: 'One point of contact for you.',
  },
  {
    title: 'Partner WhatsApp support group',
    detail: 'Quick answers and real-time updates.',
  },
  {
    title: 'Weekly sales updates',
    detail: 'Stay informed on availability and developments.',
  },
  {
    title: 'Customer query resolution',
    detail: 'We handle detailed client questions alongside you.',
  },
  {
    title: 'CRM and lead tracking',
    detail: 'Track your leads and their status where available.',
  },
]

const WHO_SHOULD_PARTNER = [
  'Real estate brokers and consultants',
  'Investment and wealth advisors',
  'Independent agents and freelancers',
  'Real estate agencies and channel firms',
  'NRI-focused advisors and community networks',
]

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Register',
    description: 'Fill in the short partner form.',
  },
  {
    step: '02',
    title: 'Get onboarded',
    description:
      'Meet your relationship manager and receive your partner kit and training.',
  },
  {
    step: '03',
    title: 'Share and promote',
    description:
      'Use our creatives, brochures and verified inventory details with your clients.',
  },
  {
    step: '04',
    title: 'Visit the site',
    description: 'We coordinate site visits for your clients.',
  },
  {
    step: '05',
    title: 'Close and earn',
    description:
      'We support documentation and booking, with transparent commission structures and payout timelines.',
  },
]

const TRANSPARENCY_POINTS = [
  'Verify project registration and approvals',
  'Review title documents, ownership history and plot-specific records',
  'Request complete commercial, layout and payment details',
  'Have agreements and transaction documents reviewed before signing',
]

const FAQS = [
  {
    q: 'Who can become a channel partner?',
    a: 'Brokers, advisors, agencies and independent agents who want to offer premium plotted opportunities in Dholera.',
  },
  {
    q: 'Is there a joining fee?',
    a: 'No joining fee is required to register. Our partner team shares complete onboarding terms during your induction call.',
  },
  {
    q: 'How and when is commission paid?',
    a: 'Commission percentages, milestone triggers, and payout timelines are clearly outlined in your partner agreement upon onboarding.',
  },
  {
    q: 'Do I need Dholera experience?',
    a: 'No. We train you on the region, the project and how to present it responsibly.',
  },
  {
    q: 'Can I get help with site visits?',
    a: 'Yes. Our team coordinates site visits for your clients.',
  },
  {
    q: 'Will I get marketing material?',
    a: 'Yes: a digital brochure, presentation kit, creatives and social content.',
  },
  {
    q: 'Do I need to be RERA registered?',
    a: 'Partner eligibility and applicable RERA registration requirements are confirmed with you during onboarding.',
  },
]

const INITIAL_FORM = {
  fullName: '',
  company: '',
  mobile: '',
  email: '',
  city: '',
  experience: '',
  clientType: 'Investors',
  message: '',
}

/**
 * Become a Channel Partner page (/channel-partner) for Indus Valley, The Rise.
 */
export function ChannelPartnerPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (
      !formData.fullName.trim() ||
      !formData.mobile.trim() ||
      !formData.email.trim() ||
      !formData.city.trim() ||
      !formData.experience.trim()
    ) {
      return
    }
    setSubmitted(true)
    setFormData(INITIAL_FORM)
  }

  return (
    <main className="partner-page">
      {/* 1. Hero */}
      <section className="partner-hero" aria-labelledby="partner-hero-heading">
        <div className="partner-hero__glow-bg" aria-hidden="true">
          <div className="partner-hero__blob partner-hero__blob--purple" />
          <div className="partner-hero__blob partner-hero__blob--white" />
        </div>

        <div className="partner-hero__inner">
          <p className="partner-hero__eyebrow">
            INDUS VALLEY · CHANNEL PARTNER NETWORK
          </p>
          <h1 id="partner-hero-heading" className="partner-hero__title">
            Become a Channel Partner: Indus Valley, The Rise
          </h1>
          <p className="partner-hero__tagline">Sell Dholera with confidence</p>
          <p className="partner-hero__subtitle">
            Join Indus Valley&apos;s channel partner network and offer your
            clients Indus Valley, The Rise: a 50+ acre premium plotted community
            in Dholera, India&apos;s first greenfield smart city. Every partner
            gets training, verified inventory and dedicated support.
          </p>
          <a
            href="#partner-registration-form"
            className="partner-hero__cta"
            onClick={(e) => {
              const target = document.getElementById('partner-registration-form')
              if (target) {
                e.preventDefault()
                target.scrollIntoView({ behavior: 'smooth' })
              }
            }}
          >
            <span>Register as a Partner</span>
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </section>

      {/* 2. Why Dholera, Why Now & The Product */}
      <section
        className="partner-split"
        aria-label="Why Dholera and project overview"
      >
        <div className="partner-container">
          <div className="partner-split__grid">
            <article
              className="partner-card partner-card--white"
              data-reveal="left"
            >
              <p className="partner-card__eyebrow">THE OPPORTUNITY</p>
              <h2 className="partner-card__title">Why Dholera, why now</h2>
              <p className="partner-card__desc">
                Dholera is a 920 sq km Special Investment Region in Gujarat,
                developed under the Delhi-Mumbai Industrial Corridor. It is
                moving from planning into construction and industrial
                deployment, supported by:
              </p>
              <ul className="partner-card__list">
                {WHY_DHOLERA_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="partner-card__foot">
                Industrial activity creates jobs, and jobs create demand for
                planned housing. That gives you a story built on infrastructure
                and end-user demand, not only land trading.
              </p>
            </article>

            <article
              className="partner-card partner-card--lavender"
              data-reveal="right"
            >
              <p className="partner-card__eyebrow">THE PRODUCT</p>
              <h2 className="partner-card__title">
                The product you will be selling
              </h2>
              <p className="partner-card__desc">
                Indus Valley, The Rise is a 50+ acre premium residential plotted
                community in Dholera, positioned around trust and execution.
              </p>
              <ul className="partner-card__list">
                {PRODUCT_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 3. What You Get as an Indus Valley Channel Partner */}
      <section
        className="partner-support"
        aria-labelledby="partner-support-heading"
      >
        <div className="partner-container">
          <div className="partner-section-head">
            <p className="partner-section-eyebrow">PARTNER ENABLEMENT</p>
            <h2 id="partner-support-heading" className="partner-section-heading">
              What you get as an Indus Valley channel partner
            </h2>
            <p className="partner-section-sub">
              Every partner is supported from first conversation to booking.
            </p>
          </div>

          <div className="partner-support__grid">
            {PARTNER_SUPPORT.map((item, idx) => (
              <article key={item.title} className="partner-support-card">
                <span className="partner-support-card__num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="partner-support-card__title">{item.title}</h3>
                <p className="partner-support-card__detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Who Should Partner & How It Works */}
      <section
        className="partner-process"
        aria-label="Partner eligibility and onboarding steps"
      >
        <div className="partner-container">
          <div className="partner-process__grid">
            {/* LEFT: Who should partner + Why Indus Valley + Transparency */}
            <div className="partner-process__left" data-reveal="left">
              <div className="partner-block-card">
                <p className="partner-card__eyebrow">ELIGIBILITY</p>
                <h2 className="partner-card__title">Who should partner with us</h2>
                <ul className="partner-card__list">
                  {WHO_SHOULD_PARTNER.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>
              </div>

              <div className="partner-block-card partner-block-card--soft">
                <p className="partner-card__eyebrow">TRUST &amp; EXECUTION</p>
                <h2 className="partner-card__title">
                  Why partners choose Indus Valley
                </h2>
                <p className="partner-card__desc">
                  The Dholera market is crowded with aggressive marketing,
                  unclear titles and uneven execution. Indus Valley, The Rise is
                  built to be the opposite: clear-title, realistically sized,
                  well-connected and fully demarcated. When you recommend a
                  project, your reputation goes with it, so we focus on
                  transparency, verified information and responsive support.
                </p>
              </div>

              <div className="partner-block-card">
                <p className="partner-card__eyebrow">DUE DILIGENCE</p>
                <h2 className="partner-card__title">
                  Our commitment to transparency
                </h2>
                <p className="partner-card__desc">
                  We encourage every partner and buyer to:
                </p>
                <ul className="partner-card__list">
                  {TRANSPARENCY_POINTS.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="partner-card__foot">
                  Our team will help you with each of these.
                </p>
              </div>
            </div>

            {/* RIGHT: How it works */}
            <div className="partner-steps-card" data-reveal="right">
              <p className="partner-card__eyebrow">ONBOARDING</p>
              <h2 className="partner-card__title">How it works</h2>
              <ol className="partner-steps-list">
                {HOW_IT_WORKS.map((item) => (
                  <li key={item.step} className="partner-step-item">
                    <span className="partner-step-item__num">{item.step}</span>
                    <div className="partner-step-item__body">
                      <h3 className="partner-step-item__title">{item.title}</h3>
                      <p className="partner-step-item__desc">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section className="partner-faq" aria-labelledby="partner-faq-heading">
        <div className="partner-container partner-faq__inner">
          <div className="partner-section-head">
            <p className="partner-section-eyebrow">FAQ</p>
            <h2 id="partner-faq-heading" className="partner-section-heading">
              Frequently asked questions
            </h2>
          </div>

          <div className="partner-faq__list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className={`partner-faq__item${isOpen ? ' is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="partner-faq__trigger"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <svg
                      className="partner-faq__chevron"
                      viewBox="0 0 16 16"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </button>
                  {isOpen && <p className="partner-faq__answer">{faq.a}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Partner Registration Form */}
      <section
        id="partner-registration-form"
        className="partner-register"
        aria-labelledby="partner-form-heading"
      >
        <div className="partner-container">
          <div className="partner-register__grid">
            <div className="partner-register__info" data-reveal="left">
              <p className="partner-card__eyebrow">JOIN THE NETWORK</p>
              <h2 id="partner-form-heading" className="partner-register__heading">
                Partner registration form
              </h2>
              <p className="partner-register__desc">
                Complete your registration to connect with our Indus Valley
                partner onboarding desk, receive your digital sales kit, and
                start presenting Indus Valley, The Rise with confidence.
              </p>
              <div className="partner-register__office">
                <span className="partner-register__office-label">
                  Corporate Office
                </span>
                <p className="partner-register__office-text">
                  Indus Valley, A-153, 7th Floor, Pride Tower, Sector 136,
                  Noida, U.P.
                </p>
              </div>
            </div>

            <form
              className="partner-form-card"
              data-reveal="right"
              onSubmit={handleSubmit}
            >
              <div className="partner-form__row">
                <div className="partner-form__field">
                  <label htmlFor="partner-full-name" className="partner-form__label">
                    Full name
                  </label>
                  <input
                    id="partner-full-name"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="partner-form__input"
                  />
                </div>

                <div className="partner-form__field">
                  <label htmlFor="partner-company" className="partner-form__label">
                    Company or firm name (optional)
                  </label>
                  <input
                    id="partner-company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    className="partner-form__input"
                  />
                </div>
              </div>

              <div className="partner-form__row">
                <div className="partner-form__field">
                  <label htmlFor="partner-mobile" className="partner-form__label">
                    Mobile number
                  </label>
                  <input
                    id="partner-mobile"
                    name="mobile"
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                    className="partner-form__input"
                  />
                </div>

                <div className="partner-form__field">
                  <label htmlFor="partner-email" className="partner-form__label">
                    Email
                  </label>
                  <input
                    id="partner-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="partner-form__input"
                  />
                </div>
              </div>

              <div className="partner-form__row">
                <div className="partner-form__field">
                  <label htmlFor="partner-city" className="partner-form__label">
                    City
                  </label>
                  <input
                    id="partner-city"
                    name="city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="partner-form__input"
                  />
                </div>

                <div className="partner-form__field">
                  <label htmlFor="partner-exp" className="partner-form__label">
                    Years of experience in real estate
                  </label>
                  <input
                    id="partner-exp"
                    name="experience"
                    type="text"
                    required
                    value={formData.experience}
                    onChange={handleChange}
                    className="partner-form__input"
                  />
                </div>
              </div>

              <div className="partner-form__field">
                <label htmlFor="partner-client-type" className="partner-form__label">
                  Primary client type
                </label>
                <select
                  id="partner-client-type"
                  name="clientType"
                  value={formData.clientType}
                  onChange={handleChange}
                  className="partner-form__input"
                >
                  <option value="Investors">Investors</option>
                  <option value="End-users">End-users</option>
                  <option value="NRIs">NRIs</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>

              <div className="partner-form__field">
                <label htmlFor="partner-message" className="partner-form__label">
                  Message (optional)
                </label>
                <textarea
                  id="partner-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  className="partner-form__input partner-form__textarea"
                />
              </div>

              <button type="submit" className="partner-form__submit">
                <span>Submit and join the network</span>
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>

              {submitted && (
                <p className="partner-form__status" role="status">
                  Thank you. Our partner team will contact you within 24–48
                  hours.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 7. Disclaimer */}
      <section className="partner-disclaimer" aria-label="Disclaimer">
        <div className="partner-container">
          <p className="partner-disclaimer__text">
            <strong>Disclaimer:</strong> Information is provided for general
            purposes and does not constitute investment advice or a guarantee of
            returns. Projected developments, timelines and investment figures
            are based on publicly cited plans and third-party reports and are
            subject to change. Renderings are illustrative. Prospective buyers
            and partners should independently verify project registration,
            approvals, title and all terms before making any decision.
          </p>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </main>
  )
}

export default ChannelPartnerPage
