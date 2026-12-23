import { SITE_DATA } from '../data/siteData';

export default function IntroBand() {
  return (
    <section id="intro" className="pink-band" aria-labelledby="intro-heading">
      <div className="container intro-inner">
        <p className="band-eyebrow">The Whole Hangout</p>
        <h2 id="intro-heading" className="intro-title">
          A table for everyone, from sunset matches to late-night bites.
        </h2>

        <div className="stat-stickers">
          {SITE_DATA.introStats.map((stat) => (
            <div key={stat.label} className="stat-sticker">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <a href="#sports" className="btn-pill btn-ink">
          See Sports &amp; Spaces ↓
        </a>
      </div>
    </section>
  );
}
