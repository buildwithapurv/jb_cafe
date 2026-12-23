import { SITE_DATA } from '../data/siteData';

export default function GalleryAndReviews() {
  return (
    <section id="gallery" className="section gallery-section" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="gallery-top">
          <div>
            <p className="eyebrow">Community &amp; Reviews</p>
            <h2 id="gallery-heading" className="section-title">
              Loved by Bhavnagar.
            </h2>
            <p className="body-sub left">
              See real match-night clips, visitor photos, and reviews across our channels.
            </p>
          </div>

          <div className="rating-pills">
            {SITE_DATA.ratings.map((r) => (
              <a
                key={r.source}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rating-pill"
              >
                <strong>
                  {r.score}
                  <small>{r.outOf}</small>
                </strong>
                <span>
                  {r.source} · {r.count}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="social-strip">
          {SITE_DATA.socialLinks.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
            >
              <div>
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </div>
              <span className="arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
