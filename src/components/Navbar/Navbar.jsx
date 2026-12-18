import { useEffect, useState } from 'react'
import './Navbar.css'

const INITIAL_LOGO_URL =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/image.png'
const SCROLLED_LOGO_URL =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/logo.png'
const DHOLERA_PREVIEW_IMAGE =
  'https://pub-b88455fc17c04e63a0f32324fc1620df.r2.dev/animations/Futuristic%20Clean%20Energy%20Tech%20Campus.png'
const SCROLL_THRESHOLD = 24

function ChevronDownIcon({ isOpen }) {
  return (
    <svg
      className={`navbar__chevron${isOpen ? ' navbar__chevron--open' : ''}`}
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 1L5 5L9 1"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MenuIcon({ isOpen }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {isOpen ? (
        <path
          d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M3 6H17M3 10H17M3 14H17"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

function NavbarContent({
  logoSrc,
  isDholeraOpen,
  onOpenDholera,
  onCloseDholera,
  onToggleDholera,
  isMobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
}) {
  const handleNavClick = (e, path, sectionId) => {
    if (!onNavigate) return
    e.preventDefault()
    onCloseDholera()
    onNavigate(path)
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    }
  }

  return (
    <div className="navbar__inner">
      <div className="navbar__left">
        <button
          type="button"
          className="navbar__menu-toggle"
          onClick={onToggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <MenuIcon isOpen={isMobileMenuOpen} />
        </button>

        <ul className="navbar__list navbar__list--desktop">
          <li>
            <a
              href="/"
              className="navbar__link"
              onClick={(e) => handleNavClick(e, '/')}
            >
              Home
            </a>
          </li>
          
          <li
            className="navbar__dropdown-wrap"
            onMouseEnter={onOpenDholera}
            onMouseLeave={onCloseDholera}
          >
            <button
              type="button"
              className="navbar__link navbar__dropdown-trigger"
              onClick={onToggleDholera}
              aria-haspopup="true"
              aria-expanded={isDholeraOpen}
            >
              <span>Explore Dholera</span>
              <ChevronDownIcon isOpen={isDholeraOpen} />
            </button>

            <div
              className={`navbar__dropdown-menu${
                isDholeraOpen ? ' is-open' : ''
              }`}
              role="menu"
            >
              <span className="navbar__dropdown-caret" aria-hidden="true" />
              <div className="navbar__dropdown-popover">
                <a
                  href="/about-dholera"
                  className="navbar__dropdown-feature"
                  onClick={(e) => handleNavClick(e, '/about-dholera')}
                >
                  <div className="navbar__dropdown-feature-head">
                    <span className="navbar__dropdown-feature-title">
                      Dholera SIR Overview
                    </span>
                    <span className="navbar__dropdown-feature-sub">
                      Explore India&apos;s smart city vision
                    </span>
                  </div>
                  <div className="navbar__dropdown-feature-media">
                    <img
                      src={DHOLERA_PREVIEW_IMAGE}
                      alt="Dholera Smart City"
                      className="navbar__dropdown-feature-img"
                    />
                  </div>
                </a>

                <div className="navbar__dropdown-divider" aria-hidden="true" />

                <div className="navbar__dropdown-links">
                  <span className="navbar__dropdown-eyebrow">
                    EXPLORE DHOLERA
                  </span>
                  <a
                    href="/about-dholera"
                    role="menuitem"
                    className="navbar__dropdown-item"
                    onClick={(e) => handleNavClick(e, '/about-dholera')}
                  >
                    About Dholera
                  </a>
                  <a
                    href="/news"
                    role="menuitem"
                    className="navbar__dropdown-item"
                    onClick={(e) => handleNavClick(e, '/news')}
                  >
                    Live News
                  </a>
                  <a
                    href="/blog"
                    role="menuitem"
                    className="navbar__dropdown-item"
                    onClick={(e) => handleNavClick(e, '/blog')}
                  >
                    Blogs
                  </a>
                </div>
              </div>
            </div>
          </li>
          <li>
            <button
              type="button"
              className="navbar__button"
              onClick={(e) => handleNavClick(e, '/about')}
            >
              About Us
            </button>
          </li>
        </ul>
      </div>

      <a
        href="/"
        className="navbar__logo-link"
        aria-label="Indus Valley Home"
        onClick={(e) => handleNavClick(e, '/')}
      >
        <img
          src={logoSrc}
          alt="Indus Valley"
          className="navbar__logo"
        />
      </a>

      <div className="navbar__right">
        <ul className="navbar__list navbar__list--desktop">
          <li>
            <a
              href="/channel-partner"
              className="navbar__link"
              onClick={(e) => handleNavClick(e, '/channel-partner')}
            >
              Become Our Channel Partner
            </a>
          </li>
          <li>
            <a
              href="/schedule-meeting"
              className="navbar__link"
              onClick={(e) => handleNavClick(e, '/schedule-meeting')}
            >
              Schedule Meeting
            </a>
          </li>
          <li>
            <a
              href="/contact"
              className="navbar__link"
              onClick={(e) => handleNavClick(e, '/contact')}
            >
              Contact Us
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}

/**
 * Dual-state site navbar:
 * - Initial: completely transparent over the hero video.
 * - Scrolled: sticky dark blurred bar that slides smoothly down from top.
 */
export function Navbar({ onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDholeraOpen, setIsDholeraOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const openDholera = () => setIsDholeraOpen(true)
  const closeDholera = () => setIsDholeraOpen(false)
  const toggleDholera = () => setIsDholeraOpen((prev) => !prev)
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev)
  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <header className="site-header">
      <nav
        className={`navbar navbar--initial${isScrolled ? ' navbar--initial-hidden' : ''}`}
        aria-label="Primary navigation"
        aria-hidden={isScrolled}
        inert={isScrolled}
      >
        <NavbarContent
          logoSrc={INITIAL_LOGO_URL}
          isDholeraOpen={isDholeraOpen}
          onOpenDholera={openDholera}
          onCloseDholera={closeDholera}
          onToggleDholera={toggleDholera}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={toggleMobileMenu}
          onNavigate={onNavigate}
        />
      </nav>

      <nav
        className={`navbar navbar--sticky${isScrolled ? ' navbar--sticky-visible' : ''}`}
        aria-label="Sticky navigation"
        aria-hidden={!isScrolled}
        inert={!isScrolled}
      >
        <NavbarContent
          logoSrc={SCROLLED_LOGO_URL}
          isDholeraOpen={isDholeraOpen}
          onOpenDholera={openDholera}
          onCloseDholera={closeDholera}
          onToggleDholera={toggleDholera}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={toggleMobileMenu}
          onNavigate={onNavigate}
        />
      </nav>

      <div
        className={`navbar__mobile-drawer${isMobileMenuOpen ? ' navbar__mobile-drawer--open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <ul className="navbar__mobile-list">
          <li>
            <a
              href="/"
              className="navbar__mobile-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('/')
                }
                closeMobileMenu()
              }}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="/about"
              className="navbar__mobile-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('/about')
                }
                closeMobileMenu()
              }}
            >
              About
            </a>
          </li>
          <li>
            <button
              type="button"
              className="navbar__mobile-link navbar__dropdown-trigger"
              onClick={toggleDholera}
              aria-haspopup="true"
              aria-expanded={isDholeraOpen}
            >
              <span>Explore Dholera</span>
              <ChevronDownIcon isOpen={isDholeraOpen} />
            </button>
            {isDholeraOpen && (
              <div className="navbar__mobile-submenu">
                <a
                  href="/about-dholera"
                  className="navbar__mobile-sublink"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('/about-dholera')
                    }
                    closeMobileMenu()
                  }}
                >
                  About Dholera
                </a>
                <a
                  href="/news"
                  className="navbar__mobile-sublink"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('/news')
                    }
                    closeMobileMenu()
                  }}
                >
                  Live News
                </a>
                <a
                  href="/blog"
                  className="navbar__mobile-sublink"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('/blog')
                    }
                    closeMobileMenu()
                  }}
                >
                  Blogs
                </a>
              </div>
            )}
          </li>
          <li>
            <button
              type="button"
              className="navbar__button navbar__mobile-button"
              onClick={() => {
                if (onNavigate) onNavigate('/about')
                closeMobileMenu()
              }}
            >
              About Us
            </button>
          </li>
          <li>
            <a
              href="/channel-partner"
              className="navbar__mobile-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('/channel-partner')
                }
                closeMobileMenu()
              }}
            >
              Become Our Channel Partner
            </a>
          </li>
          <li>
            <a
              href="/schedule-meeting"
              className="navbar__mobile-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('/schedule-meeting')
                }
                closeMobileMenu()
              }}
            >
              Schedule Meeting
            </a>
          </li>
          <li>
            <a
              href="/contact"
              className="navbar__mobile-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('/contact')
                }
                closeMobileMenu()
              }}
            >
              Contact Us
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
