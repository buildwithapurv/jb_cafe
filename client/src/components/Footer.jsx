import { SITE_DATA } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <strong className="footer-brand">{SITE_DATA.name.toUpperCase()}</strong>
          <p className="footer-addr">{SITE_DATA.address.full}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <a href={SITE_DATA.contact.phoneHref}>{SITE_DATA.contact.phoneDisplay}</a>
          <a href={SITE_DATA.links.googleMaps} target="_blank" rel="noopener noreferrer">Google Maps</a>
          <a href={SITE_DATA.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={SITE_DATA.links.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </nav>
      </div>

      <div className="container footer-bottom">
        <span>© {year} {SITE_DATA.name}</span>
        <span>Budhel Bypass · Bhavnagar, Gujarat</span>
      </div>
    </footer>
  );
}
