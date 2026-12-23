import { SITE_DATA } from '../data/siteData';

export default function ReviewsSection() {
  const hasQuotes = SITE_DATA.verifiedQuotes.length > 0;

  return (
    <section id="reviews" className="section band-dark" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="section-top-row">
          <div>
            <h2 id="reviews-heading" className="section-title on-dark">
              What People Say
            </h2>
            <p className="block-sub on-dark-muted">
              Rated by guests across Justdial, Restaurant Guru &amp; Google Maps.
            </p>
          </div>
          <div className="review-actions">
            <a
              href={SITE_DATA.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white-outline btn-sm"
            >
              Google Maps Reviews
            </a>
            <a
              href={SITE_DATA.links.justdial}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-crimson btn-sm"
            >
              Justdial (120+ Ratings)
            </a>
          </div>
        </div>

        <div className="ratings-bar">
          {SITE_DATA.ratings.map((item) => (
            <div key={item.source} className="rating-block">
              <div className="rating-num">
                <strong>{item.score}</strong>
                <span>{item.outOf}</span>
              </div>
              <div className="rating-meta">
                <strong>{item.source}</strong>
                <span>{item.count}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="highlights-grid">
          {SITE_DATA.reviewHighlights.map((item) => (
            <article key={item.topic} className="highlight-item">
              <h3>{item.topic}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>

        {hasQuotes && (
          <div className="quotes-grid">
            {SITE_DATA.verifiedQuotes.map((q, idx) => (
              <blockquote key={`${q.author}-${idx}`} className="quote-card">
                <p>“{q.text}”</p>
                <footer>
                  <strong>{q.author}</strong> · {q.rating}/5 on {q.source}
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
