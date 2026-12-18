import { useEffect, useState } from 'react'
import './LiveUpdatesSection.css'

const NEWSDATA_BASE_URL = 'https://newsdata.io/api/1/latest'

function formatNewsDate(pubDate) {
  if (!pubDate || typeof pubDate !== 'string') return 'Recent'
  const date = new Date(pubDate.replace(' ', 'T'))
  if (Number.isNaN(date.getTime())) return 'Recent'
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function getVisibleCount(width) {
  if (width >= 1024) return 3
  if (width >= 640) return 2
  return 1
}

/**
 * Live Updates section placed directly above GetMoreInfoSection.
 * Fetches live Dholera news from NewsData.io using VITE_NEWSDATA_API_KEY
 * and renders a responsive card slider (3 cards on laptop/desktop, 2 on tablet, 1 on mobile).
 */
export function LiveUpdatesSection({ onNavigate }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' ? getVisibleCount(window.innerWidth) : 3
  )
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCount(window.innerWidth)
      setVisibleCount(nextCount)
      setCurrentIndex((prev) =>
        Math.min(prev, Math.max(0, articles.length - nextCount))
      )
    }

    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [articles.length])

  useEffect(() => {
    const controller = new AbortController()
    const apiKey = 'pub_c3a870b1155a460aa19a4af3bc4b1d74'

    const fetchNews = async () => {
      if (!apiKey) {
        setError(true)
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(false)
        const params = new URLSearchParams({
          apikey: apiKey,
          q: 'Dholera',
          country: 'in',
          language: 'en',
        })
        const response = await fetch(`${NEWSDATA_BASE_URL}?${params}`, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data = await response.json()
        const list = Array.isArray(data?.results) ? data.results : []
        setArticles(list)
        setCurrentIndex(0)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchNews()
    return () => controller.abort()
  }, [])

  const maxIndex = Math.max(0, articles.length - visibleCount)
  const safeIndex = Math.min(currentIndex, maxIndex)

  const handlePrev = () => {
    if (maxIndex === 0) return
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    if (maxIndex === 0) return
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  return (
    <section
      id="live-updates"
      className="live-updates-section"
      aria-labelledby="live-updates-heading"
    >
      <header className="live-updates-header">
        <p className="live-updates-eyebrow">
          <span className="live-updates-dot" aria-hidden="true" />
          Live Updates
        </p>
        <h2 id="live-updates-heading" className="live-updates-heading">
          Dholera in the News
        </h2>
        <p className="live-updates-desc">
          Latest developments, infrastructure milestones, and investment news
          shaping Dholera Smart City.
        </p>
      </header>

      <div className="live-updates-shell">
        <button
          type="button"
          className="live-updates-nav live-updates-nav--prev"
          onClick={handlePrev}
          disabled={loading || maxIndex === 0}
          aria-label="Previous news cards"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div
          className="live-updates-viewport"
          style={{ '--visible-cards': visibleCount }}
        >
          {loading ? (
            <div className="live-updates-track">
              {Array.from({ length: visibleCount }).map((_, idx) => (
                <div
                  key={idx}
                  className="live-updates-card live-updates-card--skeleton"
                  aria-hidden="true"
                >
                  <div className="live-updates-card__media" />
                  <div className="live-updates-card__body">
                    <div className="live-updates-skeleton-line live-updates-skeleton-line--short" />
                    <div className="live-updates-skeleton-line" />
                    <div className="live-updates-skeleton-line live-updates-skeleton-line--med" />
                  </div>
                </div>
              ))}
            </div>
          ) : error || articles.length === 0 ? (
            <div className="live-updates-empty" role="status">
              Live news updates are temporarily unavailable. Please check back
              shortly.
            </div>
          ) : (
            <div
              className="live-updates-track"
              style={{ '--slide-index': safeIndex }}
            >
              {articles.map((article, idx) => (
                <article
                  key={article.article_id || article.link || `news-${idx}`}
                  className="live-updates-card"
                >
                  <div className="live-updates-card__media">
                    {article.image_url ? (
                      <img
                        src={article.image_url}
                        alt={article.title || 'Dholera news'}
                        className="live-updates-card__img"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    ) : null}
                    <span className="live-updates-card__source-pill">
                      {article.source_name || article.source_id || 'News'}
                    </span>
                  </div>

                  <div className="live-updates-card__body">
                    <time className="live-updates-card__date">
                      {formatNewsDate(article.pubDate)}
                    </time>
                    <h3 className="live-updates-card__title">
                      {article.title}
                    </h3>
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="live-updates-card__link"
                    >
                      Read Full Story
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 12L12 4M12 4H6M12 4V10" />
                      </svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="live-updates-nav live-updates-nav--next"
          onClick={handleNext}
          disabled={loading || maxIndex === 0}
          aria-label="Next news cards"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="live-updates-footer">
        <a
          href="/news"
          className="live-updates-more-btn"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault()
              onNavigate('/news')
            }
          }}
        >
          <span>Read More</span>
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </section>
  )
}

export default LiveUpdatesSection
