import './Footer.css'

const FOOTER_LOGO_URL =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/image.png'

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

const PAGE_LINKS = [
  { id: 'home', label: 'Home', href: '/', route: '/' },
  {
    id: 'about-dholera',
    label: 'About Dholera',
    href: '/about-dholera',
    route: '/about-dholera',
  },
  { id: 'about-us', label: 'About Us', href: '/about', route: '/about' },
  {
    id: 'schedule-meeting',
    label: 'Schedule Meeting',
    href: '/schedule-meeting',
    route: '/schedule-meeting',
  },
  { id: 'contact', label: 'Contact Us', href: '/contact', route: '/contact' },
  {
    id: 'channel-partner',
    label: 'Become A Channel Partner',
    href: '/channel-partner',
    route: '/channel-partner',
  },
]

/**
 * Website Footer section with watermark background image, brand identity,
 * social media links, quick page links, and contact details.
 */
export function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        {/* LEFT COLUMN: LOGO + BRAND NAME + SOCIAL ICONS */}
        <div className="site-footer__brand">
          <img
            src={FOOTER_LOGO_URL}
            alt="Indus Valley The Rise logo"
            className="site-footer__logo"
            loading="lazy"
            decoding="async"
          />
          <p className="site-footer__brand-name">Indus Valley The Rise</p>

          <div className="site-footer__socials" aria-label="Social Media Links">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-link"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* MIDDLE COLUMN: PAGES */}
        <nav className="site-footer__col" aria-label="Footer Navigation">
          <h3 className="site-footer__heading">Pages</h3>
          <ul className="site-footer__list">
            {PAGE_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="site-footer__link"
                  onClick={(e) => {
                    if (link.route && onNavigate) {
                      e.preventDefault()
                      onNavigate(link.route)
                    }
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* RIGHT COLUMN: FOR ANY QUERIES */}
        <div id="for-any-queries" className="site-footer__col">
          <h3 className="site-footer__heading">For Any Queries</h3>
          <ul className="site-footer__contact-list">
            <li className="site-footer__contact-item">
              <span className="site-footer__contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className="site-footer__address-stack">
                <p>
                  <strong>Site address:</strong> Opp. Kamiyala Temple, Pipli
                  Fedra Highway Dholera, Gujarat - 382465
                </p>
                <p>
                  <strong>Office/Corporate Address:</strong> A-153, Pride
                  Corporate Park, Sector - 136, Noida
                </p>
              </div>
            </li>

            <li className="site-footer__contact-item">
              <span className="site-footer__contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <a href="tel:+919667400401" className="site-footer__link">
                +919667400401
              </a>
            </li>

            <li className="site-footer__contact-item">
              <span className="site-footer__contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <a
                href="mailto:info@indusvalleytherise.com"
                className="site-footer__link"
              >
                info@indusvalleytherise.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__copyright">
          © {new Date().getFullYear()} Indus Valley The Rise. All rights
          reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
