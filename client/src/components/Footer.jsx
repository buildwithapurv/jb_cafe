import { SITE_DATA } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong className="footer-name">{SITE_DATA.name}</strong>
          <p className="footer-sub">{SITE_DATA.subtitle} · {SITE_DATA.areaLine}</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href={SITE_DATA.contact.phoneHref}>{SITE_DATA.contact.phoneDisplay}</a>
          <a href={SITE_DATA.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={SITE_DATA.links.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={SITE_DATA.links.googleMaps} target="_blank" rel="noopener noreferrer">Google Maps</a>
        </nav>
      </div>
      <div className="container footer-copy">
        <span>© {year} {SITE_DATA.name}</span>
        <span>Open daily from 6:00 PM · Budhel, Bhavnagar</span>
      </div>
    </footer>
  );
}
