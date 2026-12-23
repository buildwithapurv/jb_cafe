import { useState } from 'react';
import { SITE_DATA } from '../data/siteData';

export default function SpacesSection() {
  const [showAmenities, setShowAmenities] = useState(false);

  return (
    <section id="spaces" className="section spaces-section" aria-labelledby="spaces-heading">
      <div className="container">
        <div className="section-center-head">
          <p className="eyebrow">Experience</p>
          <h2 id="spaces-heading" className="section-title">
            More than a cafe. Built for evenings together.
          </h2>
        </div>

        <div className="spaces-grid">
          {SITE_DATA.spaces.map((space) => (
            <article key={space.title} className="space-card">
              <span className="space-sub">{space.subtitle}</span>
              <h3>{space.title}</h3>
              <p>{space.text}</p>
              <div className="tag-list">
                {space.tags.map((tag) => (
                  <span key={tag} className="soft-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="amenities-toggle-wrap">
          <button
            type="button"
            className="text-toggle"
            aria-expanded={showAmenities}
            onClick={() => setShowAmenities((v) => !v)}
          >
            {showAmenities ? 'Hide full facilities & accessibility list ↑' : 'View full facilities, parking & accessibility list ↓'}
          </button>
        </div>

        {showAmenities && (
          <div className="amenity-drawer">
            {SITE_DATA.amenityGroups.map((group) => (
              <div key={group.title} className="amenity-col">
                <h4>{group.title}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
