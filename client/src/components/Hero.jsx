import { SITE_DATA } from '../data/siteData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-left">
          <p className="hero-kicker">BHAVNAGAR&apos;S 1ST · 360° CRICKET BOX &amp; CAFE</p>
          <h1 className="hero-title">
            PLAY LATE.
            <br />
            <span className="hero-accent">EAT WELL.</span>
          </h1>
          <p className="hero-lead">
            Box cricket, pickleball, volleyball, pool table, rooftop &amp; garden
            seating, children&apos;s play area, and a 100% vegetarian late-night
            cafe on Budhel Bypass.
          </p>

          <div className="hero-actions">
            <a href="#inquire" className="btn btn-crimson">
              Book Turf / Table
            </a>
            <a href="#menu" className="btn btn-navy-outline">
              See Full Menu
            </a>
          </div>

          <p className="hero-address-line">
            {SITE_DATA.address.line1} · {SITE_DATA.address.line2}
          </p>
        </div>

        <aside className="logo-board" aria-label="JB Pavilion & Cafe official emblem and summary">
          <div className="logo-frame">
            <img
              src={SITE_DATA.logo}
              alt="JB Pavilion — Bhavnagar 1st 360° Cricket Box & Cafe official logo"
              className="official-logo"
              width="640"
              height="270"
            />
          </div>

          <div className="scoreboard-grid">
            {SITE_DATA.scoreboard.map((item) => (
              <div key={item.label} className="board-cell">
                <span className="board-label">{item.label}</span>
                <strong className="board-value">{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="scoreboard-foot">
            <span>DIRECT LINE · GOOGLE PAY ACCEPTED</span>
            <a href={SITE_DATA.contact.phoneHref}>{SITE_DATA.contact.phoneDisplay}</a>
          </div>
        </aside>
      </div>

      <div className="ticker-strip" aria-label="Activities at JB Pavilion">
        <div className="container ticker-inner">
          {SITE_DATA.activities.map((item, idx) => (
            <span key={item} className="ticker-item">
              {idx > 0 && <span className="ticker-sep" aria-hidden="true">/</span>}
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
