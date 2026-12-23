import { SITE_DATA } from '../data/siteData';

export default function AboutSection() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <img
              src={SITE_DATA.media.arenaTurf}
              alt="Floodlit 360 degree box cricket turf beside warm outdoor cafe patio seating"
              className="about-photo"
              loading="lazy"
              decoding="async"
              width="1120"
              height="630"
            />
          </div>

          <div className="about-copy">
            <p className="eyebrow">Our Space</p>
            <h2 id="about-heading" className="section-title">
              Where a late match turns into dinner.
            </h2>
            <p className="body-lead">
              Set along the Bhavnagar–Somnath Highway on Budhel Bypass, JB Pavilion
              brings sport and cafe culture under one calm evening sky. Come for an
              hour of box cricket or pickleball, then unwind over cold coffee, pizza,
              and crispy snacks in the garden or rooftop seating area.
            </p>
            <div className="stats-row">
              {SITE_DATA.stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
