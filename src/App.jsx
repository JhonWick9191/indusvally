import { useCallback, useEffect, useState } from 'react'
import LogoIntro from './components/LogoIntro/LogoIntro'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import AboutDholeraPage from './pages/AboutDholeraPage'
import NewsPage from './pages/NewsPage'
import BlogPage from './pages/BlogPage'
import ContactPage from './pages/ContactPage'
import ScheduleMeetingPage from './pages/ScheduleMeetingPage'
import ChannelPartnerPage from './pages/ChannelPartnerPage'

function normalizePath(pathname) {
  if (pathname === '/about') return '/about'
  if (pathname === '/about-dholera') return '/about-dholera'
  if (pathname === '/news') return '/news'
  if (pathname === '/contact') return '/contact'
  if (pathname === '/schedule-meeting') return '/schedule-meeting'
  if (pathname === '/channel-partner') return '/channel-partner'
  if (pathname === '/blog' || pathname.startsWith('/blog/')) return pathname
  return '/'
}

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  )

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll('[data-reveal="left"], [data-reveal="right"]')
    )
    if (targets.length === 0) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -32px 0px' }
    )

    targets.forEach((el) => {
      el.classList.remove('is-revealed')
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [currentPath])

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll('main h1, main h2'))
    if (headings.length === 0) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') return

    const wrapLetterO = (heading) => {
      if (heading.dataset.oBounceReady === 'true') return
      heading.dataset.oBounceReady = 'true'

      let oIndex = 0
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT)
      const textNodes = []
      let currentNode = walker.nextNode()
      while (currentNode) {
        if (/[oO]/.test(currentNode.nodeValue || '')) {
          textNodes.push(currentNode)
        }
        currentNode = walker.nextNode()
      }

      textNodes.forEach((node) => {
        const text = node.nodeValue || ''
        const parts = text.split(/([oO])/)
        if (parts.length <= 1) return

        const frag = document.createDocumentFragment()
        parts.forEach((part) => {
          if (part === 'o' || part === 'O') {
            const span = document.createElement('span')
            span.className = 'o-bounce-letter'
            span.style.setProperty('--o-delay', `${oIndex * 90}ms`)
            span.textContent = part
            oIndex += 1
            frag.appendChild(span)
          } else if (part) {
            frag.appendChild(document.createTextNode(part))
          }
        })
        node.parentNode?.replaceChild(frag, node)
      })
    }

    const bouncedHeadings = []
    headings.forEach((heading) => {
      if (/[oO]/.test(heading.textContent || '')) {
        wrapLetterO(heading)
        heading.classList.remove('is-o-bouncing')
        bouncedHeadings.push(heading)
      }
    })

    if (bouncedHeadings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-o-bouncing')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.25 }
    )

    bouncedHeadings.forEach((heading) => observer.observe(heading))

    return () => observer.disconnect()
  }, [currentPath])

  const navigate = useCallback((path) => {
    const nextPath = normalizePath(path)
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }
    setCurrentPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <>
      {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />}
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      {currentPath === '/about' ? (
        <AboutPage onNavigate={navigate} />
      ) : currentPath === '/about-dholera' ? (
        <AboutDholeraPage onNavigate={navigate} />
      ) : currentPath === '/news' ? (
        <NewsPage onNavigate={navigate} />
      ) : currentPath === '/contact' ? (
        <ContactPage onNavigate={navigate} />
      ) : currentPath === '/schedule-meeting' ? (
        <ScheduleMeetingPage onNavigate={navigate} />
      ) : currentPath === '/channel-partner' ? (
        <ChannelPartnerPage onNavigate={navigate} />
      ) : currentPath === '/blog' || currentPath.startsWith('/blog/') ? (
        <BlogPage
          slug={
            currentPath.startsWith('/blog/')
              ? currentPath.slice('/blog/'.length)
              : null
          }
          onNavigate={navigate}
        />
      ) : (
        <Home onNavigate={navigate} />
      )}
    </>
  )
}

export default App
