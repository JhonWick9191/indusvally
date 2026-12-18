import { useEffect, useRef } from 'react'
import Hero from '../components/Hero/Hero'
import ExpandingSection from '../components/ExpandingSection/ExpandingSection'
import CounterSection from '../components/CounterSection/CounterSection'
import AmenitiesSection from '../components/AmenitiesSection/AmenitiesSection'
import ConnectivitySection from '../components/ConnectivitySection/ConnectivitySection'
import DholeraMapSection from '../components/DholeraMapSection/DholeraMapSection'
import IndustrialLandscapeSection from '../components/IndustrialLandscapeSection/IndustrialLandscapeSection'
import JourneySection from '../components/JourneySection/JourneySection'
import JewerToDholeraSection from '../components/JewerToDholeraSection/JewerToDholeraSection'
import AboutAcreStoneSection from '../components/AboutAcreStoneSection/AboutAcreStoneSection'
import LiveUpdatesSection from '../components/LiveUpdatesSection/LiveUpdatesSection'
import GetMoreInfoSection from '../components/GetMoreInfoSection/GetMoreInfoSection'
import Footer from '../components/Footer/Footer'
import './Home.css'

/**
 * Main website homepage container.
 * Pins the Hero video and ExpandingSection inside a sticky scroll stage so
 * the Hero video stays stationary while the expanding section rises over it,
 * then hands control back to normal scrolling once fully expanded.
 */
export function Home({ onNavigate }) {
  const stageRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reducedMotion) {
      stage.style.setProperty('--expand-progress', '1')
      stage.style.setProperty('--content-progress', '1')
      return undefined
    }

    let rafId = null

    const updateProgress = () => {
      rafId = null
      const rect = stage.getBoundingClientRect()
      const maxScroll = Math.max(stage.offsetHeight - window.innerHeight, 1)
      const scrolled = Math.min(maxScroll, Math.max(0, -rect.top))
      const raw = scrolled / maxScroll
      // Smooth ease-in-out curve for controlled, unhurried expansion
      const progress = raw * raw * (3 - 2 * raw)
      const contentProgress = Math.min(1, Math.max(0, (progress - 0.16) / 0.54))

      stage.style.setProperty('--expand-progress', progress.toFixed(4))
      stage.style.setProperty('--content-progress', contentProgress.toFixed(4))
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  return (
    <main className="home-page">
      <div ref={stageRef} className="hero-expand-stage">
        <div className="hero-expand-stage__sticky">
          <Hero />
          <ExpandingSection />
        </div>
      </div>
      <CounterSection />
      <AmenitiesSection />
      <ConnectivitySection />
      <DholeraMapSection />
      <IndustrialLandscapeSection />
      <JourneySection />
      <JewerToDholeraSection />
      <AboutAcreStoneSection />
      <LiveUpdatesSection onNavigate={onNavigate} />
      <GetMoreInfoSection />
      <Footer onNavigate={onNavigate} />
    </main>
  )
}

export default Home
