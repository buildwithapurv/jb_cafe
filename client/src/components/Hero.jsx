import { SITE_DATA } from '../data/siteData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">Budhel Bypass · Bhavnagar</p>
          <h1 className="hero-title">
            Good coffee.
            <br />
            Late-night cricket.
            <br />
            <em>Better company.</em>
          </h1>
          <p className="hero-desc">
            Bhavnagar&apos;s first 360° floodlit cricket box &amp; 100% vegetarian
            cafe — a warm evening hangout with garden and rooftop seating, games
            for every group, and space for kids to play.
          </p>

          <div className="hero-cta-row">
            <a href="#menu" className="btn btn-dark">
              Explore Menu
            </a>
            <a href="#inquire" className="btn btn-soft">
              Reserve a Slot
            </a>
          </div>

          <div className="hero-meta">
            <span>{SITE_DATA.hours.short}</span>
            <span className="dot" aria-hidden="true">•</span>
            <a href={SITE_DATA.contact.phoneHref}>{SITE_DATA.contact.phoneDisplay}</a>
          </div>
        </div>

        <div className="hero-media">
          <img
            src={SITE_DATA.media.heroCoffee}
            alt="Iced cold coffee and hot cappuccino served at dusk under warm string lights"
            className="hero-photo"
            width="720"
            height="960"
            fetchPriority="high"
          />
          <div className="hero-photo-caption">
            <strong>Evenings from 6:00 PM</strong>
            <span>Coffee · Comfort Food · 360° Turf</span>
          </div>
        </div>
      </div>
    </section>
  );
}
