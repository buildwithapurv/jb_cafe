import { SITE_DATA } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-mega">{SITE_DATA.name.toUpperCase()}</div>
        <div className="footer-meta">
          <span>{SITE_DATA.address.full}</span>
          <nav className="footer-links" aria-label="Footer">
            <a href={SITE_DATA.contact.phoneHref}>{SITE_DATA.contact.phoneDisplay}</a>
            <a href={SITE_DATA.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={SITE_DATA.links.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={SITE_DATA.links.googleMaps} target="_blank" rel="noopener noreferrer">Maps</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {year} {SITE_DATA.name}</span>
          <span>Open daily from 6:00 PM · Budhel, Bhavnagar</span>
        </div>
      </div>
    </footer>
  );
}
