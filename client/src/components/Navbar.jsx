import { useState, useEffect } from 'react';
import { SITE_DATA } from '../data/siteData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const items = [
    { href: '#intro', label: 'The Vibe', bg: '#FFC6CE' },
    { href: '#menu', label: 'Menu Stage', bg: '#FBEB4E' },
    { href: '#sports', label: 'Sports & Spaces', bg: '#44CA8B' },
    { href: '#reviews', label: 'Photos & Reviews', bg: '#FE5A2D' },
    { href: '#visit', label: 'Visit & Book', bg: '#FEFCEB' },
  ];

  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand-chip" aria-label="JB Pavilion & Cafe home">
            <img
              src={SITE_DATA.logo}
              alt="JB Pavilion & Cafe"
              className="nav-logo"
              width="126"
              height="54"
            />
          </a>

          <div className="nav-actions">
            <a href="#inquire" className="btn-pill btn-orange">
              Book Slot +
            </a>
            <button
              type="button"
              className="btn-pill btn-ink"
              aria-expanded={menuOpen}
              aria-controls="site-menu-overlay"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? 'Close ×' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div id="site-menu-overlay" className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div className="container overlay-inner">
            <ul className="overlay-list">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="overlay-link"
                    style={{ '--hover-bg': item.bg }}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="overlay-foot">
              <a href={SITE_DATA.contact.phoneHref}>{SITE_DATA.contact.phoneDisplay}</a>
              <span>{SITE_DATA.hours.short}</span>
              <span>{SITE_DATA.area}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
