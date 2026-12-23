import { useMemo, useState } from 'react';
import { SITE_DATA } from '../data/siteData';

export default function MenuSection() {
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    const base =
      activeCat === 'all'
        ? SITE_DATA.menuCategories
        : SITE_DATA.menuCategories.filter((c) => c.id === activeCat);

    if (!trimmedQuery) return base;

    return base
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) =>
          item.name.toLowerCase().includes(trimmedQuery)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCat, trimmedQuery]);

  const totalMatches = visibleCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  const isSingleView = activeCat !== 'all' || visibleCategories.length === 1;

  return (
    <section id="menu" className="section band-white" aria-labelledby="menu-heading">
      <div className="container">
        <div className="menu-header-bar">
          <div>
            <h2 id="menu-heading" className="section-title">
              Cafe Menu
            </h2>
            <p className="block-sub">
              100% vegetarian food, fresh coffee, thick shakes &amp; late-night favorites.
            </p>
          </div>
          <label className="menu-search" aria-label="Search menu items">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pizza, coffee, maggi..."
            />
          </label>
        </div>

        <div className="badge-strip" role="list" aria-label="Menu highlights">
          {SITE_DATA.menuBadges.map((badge) => (
            <span key={badge} className="info-badge" role="listitem">
              {badge}
            </span>
          ))}
        </div>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCat === 'all'}
            className={activeCat === 'all' ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveCat('all')}
          >
            All Items
          </button>
          {SITE_DATA.menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="tab"
              role="tab"
              aria-selected={activeCat === cat.id}
              className={activeCat === cat.id ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setActiveCat(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {totalMatches === 0 ? (
          <p className="menu-empty">
            No items matched “{query}”. Try clearing the search or choosing another category.
          </p>
        ) : (
          <div className={isSingleView ? 'menu-single' : 'menu-masonry'}>
            {visibleCategories.map((cat) => (
              <article key={cat.id} className="menu-card">
                <header className="menu-card-head">
                  <h3>{cat.name}</h3>
                  <span className="menu-count">{cat.items.length}</span>
                </header>
                <ul className="price-list">
                  {cat.items.map((item) => (
                    <li key={item.name} className="price-row">
                      <span className="item-name">{item.name}</span>
                      <span className="price-dots" aria-hidden="true" />
                      <span className="item-price">₹{item.price}</span>
                    </li>
                  ))}
                </ul>
                {cat.note && <p className="group-note">{cat.note}</p>}
              </article>
            ))}
          </div>
        )}

        <div className="menu-footer-note">
          <strong>Also Available:</strong> Havmor Ice Cream &amp; Ice Cream Cakes · Seasonal
          Farali items during festivals · All dishes prepared with Amul cheese &amp; butter.
        </div>
      </div>
    </section>
  );
}
