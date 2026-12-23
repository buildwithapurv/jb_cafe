import { useMemo, useState } from 'react';
import { SITE_DATA } from '../data/siteData';

export default function MenuSection() {
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    const base =
      activeCat === 'all'
        ? SITE_DATA.menuCategories
        : SITE_DATA.menuCategories.filter((c) => c.id === activeCat);

    if (!trimmed) return base;

    return base
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((i) => i.name.toLowerCase().includes(trimmed)),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCat, trimmed]);

  const totalMatches = filteredCategories.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <section id="menu" className="section menu-section" aria-labelledby="menu-heading">
      <div className="container">
        <div className="menu-intro-grid">
          <div className="menu-intro-copy">
            <p className="eyebrow">Signature Menu</p>
            <h2 id="menu-heading" className="section-title">
              Crafted fresh, 100% vegetarian.
            </h2>
            <p className="body-lead">
              From cold coffees and thick shakes to pizzas, grilled sandwiches, and
              late-night Maggi — every dish is prepared with Amul cheese &amp; butter.
            </p>
            <div className="menu-badges-row">
              {SITE_DATA.menuBadges.map((badge) => (
                <span key={badge} className="soft-tag">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="menu-intro-media">
            <img
              src={SITE_DATA.media.vegSpread}
              alt="Fresh vegetarian Margherita pizza, golden French fries, and iced cold coffee on a wooden cafe table"
              className="menu-feature-photo"
              loading="lazy"
              decoding="async"
              width="960"
              height="720"
            />
          </div>
        </div>

        <div className="sig-grid">
          {SITE_DATA.signatureMenu.map((group) => (
            <article key={group.category} className="sig-card">
              <h3>{group.category}</h3>
              <p className="sig-desc">{group.description}</p>
              <ul className="sig-list">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    <strong>₹{item.price}</strong>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="menu-toggle-bar">
          <button
            type="button"
            className="btn btn-dark"
            aria-expanded={showFullMenu}
            onClick={() => setShowFullMenu((prev) => !prev)}
          >
            {showFullMenu ? 'Hide Full Menu' : 'Browse Full Menu (15 Categories)'}
          </button>
          <p className="menu-small-note">
            Havmor Ice Cream &amp; Cakes · Festival Farali Specials Available
          </p>
        </div>

        {showFullMenu && (
          <div className="full-menu-panel">
            <div className="full-menu-toolbar">
              <div className="menu-tabs" role="tablist" aria-label="Menu categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCat === 'all'}
                  className={activeCat === 'all' ? 'pill-tab active' : 'pill-tab'}
                  onClick={() => setActiveCat('all')}
                >
                  All
                </button>
                {SITE_DATA.menuCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCat === cat.id}
                    className={activeCat === cat.id ? 'pill-tab active' : 'pill-tab'}
                    onClick={() => setActiveCat(cat.id)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="menu-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any dish..."
                aria-label="Search full menu"
              />
            </div>

            {totalMatches === 0 ? (
              <p className="menu-empty">No dishes matched “{query}”.</p>
            ) : (
              <div className={activeCat !== 'all' || filteredCategories.length === 1 ? 'full-menu-single' : 'full-menu-masonry'}>
                {filteredCategories.map((cat) => (
                  <div key={cat.id} className="full-cat">
                    <div className="full-cat-head">
                      <h4>{cat.name}</h4>
                      <span>{cat.items.length}</span>
                    </div>
                    <ul>
                      {cat.items.map((item) => (
                        <li key={item.name}>
                          <span>{item.name}</span>
                          <span className="dots" aria-hidden="true" />
                          <strong>₹{item.price}</strong>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
