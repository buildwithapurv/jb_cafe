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
    { href: '#about', label: 'Story' },
    { href: '#menu', label: 'Menu' },
    { href: '#spaces', label: 'Spaces' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#visit', label: 'Visit' },
  ];

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="JB Pavilion & Cafe home">
          <img
            src={SITE_DATA.logo}
            alt="JB Pavilion & Cafe"
            className="nav-logo"
            width="136"
            height="58"
          />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <a href="#inquire" className="btn btn-dark btn-sm">
            Book a Slot
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={menuOpen ? 'line top open' : 'line top'} />
            <span className={menuOpen ? 'line bot open' : 'line bot'} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-drawer" className="mobile-drawer" aria-label="Mobile navigation">
          <div className="container drawer-inner">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={SITE_DATA.contact.phoneHref}
              className="btn btn-dark btn-block"
              onClick={() => setMenuOpen(false)}
            >
              Call {SITE_DATA.contact.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
