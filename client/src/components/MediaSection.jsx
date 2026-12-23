import { SITE_DATA } from '../data/siteData';

export default function MediaSection() {
  const hasPhotos = SITE_DATA.galleryPhotos.length > 0;
  const hasVideo = Boolean(SITE_DATA.featuredVideo);

  return (
    <section id="media" className="section band-white" aria-labelledby="media-heading">
      <div className="container">
        <div className="section-top-row">
          <div>
            <h2 id="media-heading" className="section-title">
              Photos &amp; Videos
            </h2>
            <p className="block-sub">
              Real shots and match clips from Instagram, Facebook, and Google Maps.
            </p>
          </div>
          <a
            href={SITE_DATA.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-link"
          >
            Follow {SITE_DATA.links.instagramHandle} →
          </a>
        </div>

        {hasVideo && (
          <div className="featured-video-box">
            {SITE_DATA.featuredVideo.type === 'mp4' ? (
              <video
                className="media-video"
                controls
                preload="none"
                poster={SITE_DATA.featuredVideo.poster || undefined}
              >
                <source src={SITE_DATA.featuredVideo.src} type="video/mp4" />
              </video>
            ) : (
              <a
                href={SITE_DATA.featuredVideo.src}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-crimson"
              >
                Watch Video
              </a>
            )}
          </div>
        )}

        {hasPhotos && (
          <div className="photo-grid">
            {SITE_DATA.galleryPhotos.map((photo) => (
              <figure key={photo.src} className="photo-frame">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                />
                {photo.caption && <figcaption>{photo.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {/* Official source cards — fast on low-end phones, zero hotlink failures, zero stock fakes */}
        <div className="channel-grid">
          {SITE_DATA.mediaChannels.map((channel) => (
            <a
              key={channel.source}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card"
            >
              <div className="channel-head">
                <span className={channel.kind === 'video' ? 'channel-badge badge-red' : 'channel-badge'}>
                  {channel.kind === 'video' ? 'VIDEO / REELS' : 'PHOTOS'}
                </span>
                <span className="channel-arrow" aria-hidden="true">↗</span>
              </div>
              <h3 className="channel-title">{channel.source}</h3>
              <p className="channel-handle">{channel.handle}</p>
              <p className="channel-note">{channel.note}</p>
              <span className="channel-cta">{channel.cta}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
