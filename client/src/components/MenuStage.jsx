import { useState, useMemo } from 'react';
import { SITE_DATA } from '../data/siteData';

export default function MenuStage() {
  const [selectedId, setSelectedId] = useState(SITE_DATA.menuCategories[0].id);
  const [search, setSearch] = useState('');

  const trimmed = search.trim().toLowerCase();

  const activeCategory =
    SITE_DATA.menuCategories.find((c) => c.id === selectedId) || SITE_DATA.menuCategories[0];

  const searchResults = useMemo(() => {
    if (!trimmed) return [];
    const hits = [];
    for (const cat of SITE_DATA.menuCategories) {
      for (const item of cat.items) {
        if (item.name.toLowerCase().includes(trimmed)) {
          hits.push({ ...item, category: cat.name, color: cat.color });
        }
      }
    }
    return hits;
  }, [trimmed]);

  return (
    <section id="menu" className="cream-band" aria-labelledby="menu-heading">
      <div className="container">
        <div className="stage-top">
          <div>
            <p className="band-eyebrow">100% Pure Vegetarian</p>
            <h2 id="menu-heading" className="band-title">
              Pick Your Craving.
            </h2>
          </div>

          <input
            type="search"
            className="stage-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pizza, coffee, maggi..."
            aria-label="Search menu"
          />
        </div>

        <div className="menu-badges">
          {SITE_DATA.menuBadges.map((b) => (
            <span key={b} className="mini-badge">{b}</span>
          ))}
        </div>

        {/* Playful color-coded category pills (eatoutskg.gr cuisines__tag style) */}
        <div className="cuisines-list" role="tablist" aria-label="Menu categories">
          {SITE_DATA.menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={!trimmed && cat.id === selectedId}
              className={`c-tag c-tag--${cat.color} ${!trimmed && cat.id === selectedId ? 'active' : ''}`}
              onClick={() => {
                setSearch('');
                setSelectedId(cat.id);
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Live Color-Matched Menu Stage Board */}
        <div className={`cuisines-stage stage--${trimmed ? 'yellow' : activeCategory.color}`}>
          {trimmed ? (
            <>
              <div className="stage-head">
                <h3>Search: “{search}”</h3>
                <span>{searchResults.length} found</span>
              </div>
              {searchResults.length === 0 ? (
                <p className="empty-msg">No dishes matched. Try another word or tap a pill above.</p>
              ) : (
                <ul className="stage-items">
                  {searchResults.map((item) => (
                    <li key={`${item.category}-${item.name}`}>
                      <span className="item-n">
                        {item.name}
                        <small>{item.category}</small>
                      </span>
                      <span className="item-dots" aria-hidden="true" />
                      <strong>₹{item.price}</strong>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <>
              <div className="stage-head">
                <h3>{activeCategory.name}</h3>
                <span>{activeCategory.items.length} items</span>
              </div>
              <ul className="stage-items">
                {activeCategory.items.map((item) => (
                  <li key={item.name}>
                    <span className="item-n">{item.name}</span>
                    <span className="item-dots" aria-hidden="true" />
                    <strong>₹{item.price}</strong>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
