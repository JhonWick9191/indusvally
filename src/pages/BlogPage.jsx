import GetMoreInfoSection from '../components/GetMoreInfoSection/GetMoreInfoSection'
import Footer from '../components/Footer/Footer'
import { BLOG_POSTS } from './blogData'
import './BlogPage.css'

/**
 * Blog Page:
 * - At /blog: displays all 8 Dholera & Indus Valley blog cards.
 * - At /blog/<slug>: displays the full structured article with headings, lists, and tables.
 */
export function BlogPage({ slug, onNavigate }) {
  const activePost = slug
    ? BLOG_POSTS.find((post) => post.slug === slug) || null
    : null

  const goTo = (e, path) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(path)
  }

  if (activePost) {
    return (
      <main className="blog-page">
        <section className="blog-hero" aria-labelledby="blog-article-title">
          <div className="blog-hero__glow-bg" aria-hidden="true">
            <div className="blog-hero__blob blog-hero__blob--purple" />
            <div className="blog-hero__blob blog-hero__blob--white" />
          </div>

          <div className="blog-hero__inner blog-hero__inner--article">
            <a
              href="/blog"
              className="blog-back-link"
              onClick={(e) => goTo(e, '/blog')}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
              All Blogs
            </a>

            <div className="blog-article-meta">
              <span className="blog-article-badge">{activePost.category}</span>
              <span className="blog-article-readtime">{activePost.readTime}</span>
            </div>

            <h1 id="blog-article-title" className="blog-hero__title blog-hero__title--article">
              {activePost.seoTitle}
            </h1>
            <p className="blog-hero__subtitle">{activePost.metaDescription}</p>
          </div>
        </section>

        <article className="blog-article-section">
          <div className="blog-article-container">
            <div className="blog-article-cover">
              <img
                src={activePost.image}
                alt={activePost.seoTitle}
                className="blog-article-cover__img"
              />
            </div>

            <div className="blog-article-body">
              {activePost.blocks.map((block, idx) => {
                if (block.type === 'h2') {
                  return (
                    <h2 key={idx} className="blog-article-h2">
                      {block.text}
                    </h2>
                  )
                }
                if (block.type === 'ul') {
                  return (
                    <ul key={idx} className="blog-article-ul">
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  )
                }
                if (block.type === 'table') {
                  return (
                    <div key={idx} className="blog-article-table-wrap">
                      <table className="blog-article-table">
                        <thead>
                          <tr>
                            {block.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                }
                return (
                  <p key={idx} className="blog-article-p">
                    {block.text}
                  </p>
                )
              })}
            </div>
          </div>
        </article>

        <GetMoreInfoSection />
        <Footer onNavigate={onNavigate} />
      </main>
    )
  }

  return (
    <main className="blog-page">
      <section className="blog-hero" aria-labelledby="blog-hero-heading">
        <div className="blog-hero__glow-bg" aria-hidden="true">
          <div className="blog-hero__blob blog-hero__blob--purple" />
          <div className="blog-hero__blob blog-hero__blob--white" />
        </div>

        <div className="blog-hero__inner">
          <p className="blog-hero__eyebrow">BLOGS &amp; INSIGHTS</p>
          <h1 id="blog-hero-heading" className="blog-hero__title">
            Dholera Knowledge Hub
          </h1>
          <p className="blog-hero__subtitle">
            In-depth guides on Dholera SIR master planning, connectivity,
            trunk infrastructure, industrial anchors, and plotted land
            investing.
          </p>
        </div>
      </section>

      <section className="blog-list-section" aria-label="Blog articles">
        <div className="blog-list-container">
          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="blog-card">
                <a
                  href={`/blog/${post.slug}`}
                  className="blog-card__media"
                  onClick={(e) => goTo(e, `/blog/${post.slug}`)}
                >
                  <img
                    src={post.image}
                    alt={post.seoTitle}
                    className="blog-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="blog-card__category">{post.category}</span>
                </a>

                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span>{post.primaryKeyword}</span>
                  </div>
                  <h2 className="blog-card__title">
                    <a
                      href={`/blog/${post.slug}`}
                      className="blog-card__title-link"
                      onClick={(e) => goTo(e, `/blog/${post.slug}`)}
                    >
                      {post.seoTitle}
                    </a>
                  </h2>
                  <p className="blog-card__desc">{post.metaDescription}</p>
                  <a
                    href={`/blog/${post.slug}`}
                    className="blog-card__link"
                    onClick={(e) => goTo(e, `/blog/${post.slug}`)}
                  >
                    Read Article
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GetMoreInfoSection />
      <Footer onNavigate={onNavigate} />
    </main>
  )
}

export default BlogPage
