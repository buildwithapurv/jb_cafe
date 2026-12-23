import { useState, useEffect } from 'react';
import { SITE_DATA } from '../data/siteData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navItems = [
    { href: '#menu', label: 'Menu' },
    { href: '#facilities', label: 'Facilities' },
    { href: '#media', label: 'Photos & Videos' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#visit', label: 'Visit' },
  ];

  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>{SITE_DATA.areaLine.toUpperCase()}</span>
          <span className="strip-hide-mobile">{SITE_DATA.hours.short.toUpperCase()}</span>
          <a href={SITE_DATA.contact.phoneHref}>{SITE_DATA.contact.phoneDisplay}</a>
        </div>
      </div>

      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="JB Pavilion & Cafe home">
          <img
            src={SITE_DATA.logo}
            alt="JB Pavilion — 360° Cricket Box & Cafe"
            className="nav-logo"
            width="160"
            height="68"
          />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a href="#inquire" className="btn btn-crimson btn-sm">
            Book a Slot
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={menuOpen ? 'bar open-top' : 'bar'} />
          <span className={menuOpen ? 'bar open-mid' : 'bar'} />
          <span className={menuOpen ? 'bar open-bot' : 'bar'} />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          <div className="container mobile-nav-inner">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#inquire"
              className="btn btn-crimson btn-block"
              onClick={() => setMenuOpen(false)}
            >
              Book a Slot
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
