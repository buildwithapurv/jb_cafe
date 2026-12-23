import { useState, useEffect } from 'react';
import { SITE_DATA } from '../data/siteData';

const GALLERY_PHOTOS = [
  {
    src: SITE_DATA.photos.umbrellas,
    alt: "Glowing umbrella lights, cafe counter, outdoor seating, and children's play area at JB Pavilion & Cafe",
    caption: 'Umbrella Cafe Garden & Kids Zone',
  },
  {
    src: SITE_DATA.photos.aerial,
    alt: 'Night drone view of JB Pavilion & Cafe complex',
    caption: 'Aerial View · Full Complex',
  },
  {
    src: SITE_DATA.photos.entrance,
    alt: 'Lit JB Pavilion & Cafe entrance arch',
    caption: 'Night Entrance',
    pos: 'center 15%',
  },
  {
    src: SITE_DATA.photos.crowd,
    alt: 'Evening crowd dining at JB Pavilion & Cafe',
    caption: 'Evening Seating',
    pos: 'center 58%',
  },
  {
    src: SITE_DATA.photos.overview,
    alt: '360° Box Cricket, Pickleball and Cafe overview',
    caption: 'Turf · Pickleball · Cafe',
    pos: 'center top',
  },
];

export default function SportsBand() {
  const [showAmenities, setShowAmenities] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % GALLERY_PHOTOS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  const featured = GALLERY_PHOTOS[0];
  const gridPhotos = GALLERY_PHOTOS.slice(1);
  const current = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="sports" className="green-band" aria-labelledby="sports-heading">
      <div className="container">
        <div className="sports-grid">
          <div>
            <p className="band-eyebrow">Sports &amp; Spaces</p>
            <h2 id="sports-heading" className="band-title">
              Play, Lounge &amp; Bring the Family.
            </h2>
            <p className="band-lead">
              Cricket box, pickleball, volleyball, pool table, rooftop &amp; garden seating,
              kids&apos; play area, wheelchair access, and plenty of free parking.
            </p>

            <ul className="activity-grid">
              {SITE_DATA.activities.map((a) => (
                <li key={a.name} className="activity-card">
                  <strong>{a.name}</strong>
                  <span>{a.note}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn-pill btn-ink"
              aria-expanded={showAmenities}
              onClick={() => setShowAmenities((v) => !v)}
            >
              {showAmenities ? 'Hide All Facilities ↑' : 'See All Facilities & Access +'}
            </button>
          </div>

          <figure className="green-photo-frame">
            <button
              type="button"
              className="photo-trigger"
              onClick={() => setActiveIndex(0)}
              aria-label={`Enlarge photo: ${featured.caption}`}
            >
              <img
                src={featured.src}
                alt={featured.alt}
                loading="lazy"
                decoding="async"
              />
            </button>
            <figcaption>
              <span>{featured.caption}</span>
              <span className="zoom-hint" aria-hidden="true">Tap to zoom</span>
            </figcaption>
          </figure>
        </div>

        <div className="real-gallery-grid" aria-label="Real venue photos">
          {gridPhotos.map((photo, idx) => (
            <figure key={photo.src} className="gal-card">
              <button
                type="button"
                className="photo-trigger"
                onClick={() => setActiveIndex(idx + 1)}
                aria-label={`Enlarge photo: ${photo.caption}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  style={photo.pos ? { objectPosition: photo.pos } : undefined}
                />
              </button>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

        {showAmenities && (
          <div className="amenity-sheet">
            {SITE_DATA.amenityGroups.map((g) => (
              <div key={g.title} className="amenity-col">
                <h4>{g.title}</h4>
                <ul>
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {current && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="lightbox-frame">
            <div className="lightbox-bar">
              <div>
                <strong>{current.caption}</strong>
                <span className="lb-count">
                  {activeIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
              </div>
              <button
                type="button"
                className="lb-close"
                aria-label="Close enlarged photo"
                onClick={() => setActiveIndex(null)}
              >
                ✕
              </button>
            </div>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lb-nav lb-prev"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveIndex((i) => (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                }
              >
                ←
              </button>
              <img src={current.src} alt={current.alt} className="lightbox-img" />
              <button
                type="button"
                className="lb-nav lb-next"
                aria-label="Next photo"
                onClick={() => setActiveIndex((i) => (i + 1) % GALLERY_PHOTOS.length)}
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
