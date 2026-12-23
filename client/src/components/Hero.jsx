import { SITE_DATA } from '../data/siteData';

export default function Hero() {
  return (
    <section id="top" className="hero-band">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">{SITE_DATA.area} · {SITE_DATA.hours.short}</p>
          <h1 className="hero-title">
            PLAY HARD.
            <br />
            EAT WELL.
          </h1>
          <p className="hero-sub">
            Bhavnagar&apos;s 1st 360° floodlit cricket box &amp; 100% vegetarian cafe.
          </p>
          <div className="hero-btns">
            <a href="#menu" className="btn-pill btn-ink btn-lg">
              Explore Menu +
            </a>
            <a href="#inquire" className="btn-pill btn-cream btn-lg">
              Reserve a Slot →
            </a>
          </div>
        </div>

        {/* Sticker-style framed real photography collage inspired by eatoutskg.gr */}
        <div className="hero-stickers">
          <figure className="sticker sticker-main">
            <img
              src={SITE_DATA.photos.aerial}
              alt="Aerial night view of JB Pavilion & Cafe showing the circular 360° box cricket turf, two pickleball courts, and illuminated cafe seating"
              fetchPriority="high"
            />
            <figcaption>360° Turf · Pickleball · Cafe</figcaption>
          </figure>
          <div className="sticker-sub-row">
            <figure className="sticker sticker-sub">
              <img
                src={SITE_DATA.photos.entrance}
                alt="Illuminated JB Pavilion & Cafe entrance light tunnel at night"
              />
              <figcaption>Entrance Tunnel</figcaption>
            </figure>
            <figure className="sticker sticker-sub">
              <img
                src={SITE_DATA.photos.crowd}
                alt="Guests enjoying outdoor evening seating at JB Pavilion & Cafe"
              />
              <figcaption>Live Evening Vibe</figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Playful Ink Marquee */}
      <div className="marquee" aria-label="Highlights">
        <div className="marquee-track">
          {[...SITE_DATA.marqueeItems, ...SITE_DATA.marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`} className="marquee-item">
              <span className="m-star" aria-hidden="true">★</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
