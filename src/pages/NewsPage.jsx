import { useEffect, useState } from 'react'
import GetMoreInfoSection from '../components/GetMoreInfoSection/GetMoreInfoSection'
import Footer from '../components/Footer/Footer'
import './NewsPage.css'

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

/**
 * Full News page displaying all live Dholera articles returned by NewsData.io.
 */
export function NewsPage({ onNavigate }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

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

  return (
    <main className="news-page">
      <section className="news-hero" aria-labelledby="news-hero-heading">
        <div className="news-hero__glow-bg" aria-hidden="true">
          <div className="news-hero__blob news-hero__blob--purple" />
          <div className="news-hero__blob news-hero__blob--white" />
        </div>

        <div className="news-hero__inner">
          <p className="news-hero__eyebrow">LIVE UPDATES</p>
          <h1 id="news-hero-heading" className="news-hero__title">
            Dholera News &amp; Updates
          </h1>
          <p className="news-hero__subtitle">
            All latest live news articles on Dholera Smart City, infrastructure,
            and regional developments.
          </p>
        </div>
      </section>

      <section className="news-list-section" aria-label="Dholera news articles">
        <div className="news-list-container">
          {loading ? (
            <div className="news-grid">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="news-card news-card--skeleton"
                  aria-hidden="true"
                >
                  <div className="news-card__media" />
                  <div className="news-card__body">
                    <div className="news-skeleton-line news-skeleton-line--short" />
                    <div className="news-skeleton-line" />
                    <div className="news-skeleton-line news-skeleton-line--med" />
                  </div>
                </div>
              ))}
            </div>
          ) : error || articles.length === 0 ? (
            <div className="news-empty" role="status">
              Live news updates are temporarily unavailable. Please check back
              shortly.
            </div>
          ) : (
            <div className="news-grid">
              {articles.map((article, idx) => (
                <article
                  key={article.article_id || article.link || `news-${idx}`}
                  className="news-card"
                >
                  <div className="news-card__media">
                    {article.image_url ? (
                      <img
                        src={article.image_url}
                        alt={article.title || 'Dholera news'}
                        className="news-card__img"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    ) : null}
                    <span className="news-card__source-pill">
                      {article.source_name || article.source_id || 'News'}
                    </span>
                  </div>

                  <div className="news-card__body">
                    <time className="news-card__date">
                      {formatNewsDate(article.pubDate)}
                    </time>
                    <h2 className="news-card__title">{article.title}</h2>
                    {article.description ? (
                      <p className="news-card__desc">{article.description}</p>
                    ) : null}
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="news-card__link"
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
      </section>

      <GetMoreInfoSection />
      <Footer onNavigate={onNavigate} />
    </main>
  )
}

export default NewsPage
