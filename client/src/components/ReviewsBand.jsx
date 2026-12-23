import { SITE_DATA } from '../data/siteData';

export default function ReviewsBand() {
  return (
    <section id="reviews" className="orange-band" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="reviews-head">
          <div>
            <p className="band-eyebrow light">Photos, Reels &amp; Reviews</p>
            <h2 id="reviews-heading" className="band-title light">
              See Real Nights Online.
            </h2>
          </div>

          <div className="rating-chips">
            {SITE_DATA.ratings.map((r) => (
              <a
                key={r.source}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rating-chip"
              >
                <strong>{r.score}</strong>
                <span>{r.source} · {r.meta}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="social-row">
          {SITE_DATA.socialLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-box"
            >
              <div>
                <strong>{link.title}</strong>
                <span>{link.meta}</span>
              </div>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
