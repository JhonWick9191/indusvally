import './Hero.css'

// Note: Google Drive share/download URLs block cross-origin HTML5 <video> via
// CORP same-site and CORS policies, so a verified direct MP4 stream is used.
const DEFAULT_HERO_VIDEO_URL =
  'https://assets.mixkit.co/videos/4339/4339-1080.mp4'
const DEFAULT_HERO_POSTER_URL =
  'https://assets.mixkit.co/videos/4339/4339-thumb-720-0.jpg'

/**
 * Full-viewport hero section supporting a responsive muted looping background
 * video with a subtle overlay for transparent navbar readability.
 */
export function Hero({
  videoSrc = DEFAULT_HERO_VIDEO_URL,
  poster = DEFAULT_HERO_POSTER_URL,
}) {
  return (
    <section id="home" className="hero" aria-label="Hero">
      {videoSrc && (
        <video
          className="hero__video"
          src={videoSrc}
          poster={poster || undefined}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__content">
        <h1 className="hero__heading">Indus Valley</h1>
        <p className="hero__tagline">
          Inspired by Heritage,
          <br />
          Built for Tomorrow
        </p>
      </div>
    </section>
  )
}

export default Hero
