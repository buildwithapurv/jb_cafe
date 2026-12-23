import { SITE_DATA } from '../data/siteData';

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="section band-paper" aria-labelledby="facilities-heading">
      <div className="container">
        <div className="section-top-row">
          <div>
            <h2 id="facilities-heading" className="section-title">
              Sports, Facilities &amp; Access
            </h2>
            <p className="block-sub">
              Everything waiting for you at JB Pavilion — box cricket, outdoor games, family seating &amp; free parking.
            </p>
          </div>
          <a href={SITE_DATA.contact.phoneHref} className="btn btn-navy btn-sm">
            Call for Slot Rates
          </a>
        </div>

        <div className="activity-strip" aria-label="On-site sports and spaces">
          {SITE_DATA.activities.map((activity) => (
            <div key={activity} className="activity-tile">
              {activity}
            </div>
          ))}
        </div>

        <div className="amenity-grid">
          {SITE_DATA.amenityGroups.map((group) => (
            <div key={group.title} className="amenity-card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
