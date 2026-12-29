'use client';

import { useEffect, useRef } from 'react';
import { I } from '@/components/Icons';
import { CARAMEL_COVE_STARCAST } from '@/content/caramel-cove-starcast';
import { useUI } from '@/store/useUIStore';

export default function CaramelCoveStarcast() {
  const activeId = useUI((s) => s.starcastId);
  const openStarcast = useUI((s) => s.openStarcast);
  const closeStarcast = useUI((s) => s.closeStarcast);
  const closeButton = useRef(null);
  const triggerButton = useRef(null);
  const profileCopy = useRef(null);
  const profileIndex = CARAMEL_COVE_STARCAST.findIndex((person) => person.id === activeId);
  const profile = profileIndex >= 0 ? CARAMEL_COVE_STARCAST[profileIndex] : null;

  useEffect(() => {
    if (!profile) {
      triggerButton.current?.focus();
      return undefined;
    }
    closeButton.current?.focus();
    if (profileCopy.current) profileCopy.current.scrollTop = 0;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeStarcast();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        openStarcast(CARAMEL_COVE_STARCAST[(profileIndex + 1) % CARAMEL_COVE_STARCAST.length].id);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const previousIndex = (profileIndex - 1 + CARAMEL_COVE_STARCAST.length) % CARAMEL_COVE_STARCAST.length;
        openStarcast(CARAMEL_COVE_STARCAST[previousIndex].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeStarcast, openStarcast, profile, profileIndex]);

  const visit = (offset) => {
    const nextIndex = (profileIndex + offset + CARAMEL_COVE_STARCAST.length) % CARAMEL_COVE_STARCAST.length;
    openStarcast(CARAMEL_COVE_STARCAST[nextIndex].id);
  };

  return (
    <section className="section cc-starcast" id="starcast">
      <div className="section-inner">
        <div className="section-top">
          <div className="section-head">
            <span className="eyebrow">Caramel Cove · meet the neighbours</span>
            <h2>Caramel Cove <em>Starcast</em></h2>
            <p>Meet the makers, keepers, healers and young adventurers who give this little harbour town its heart.</p>
          </div>
          <div className="cc-starcast-intro">
            <span className="cc-starcast-count">13</span>
            <span>characters to meet</span>
            <span className="cc-starcast-hint">Choose a portrait to open their story</span>
          </div>
        </div>

        <div className="cc-starcast-grid">
          {CARAMEL_COVE_STARCAST.map((person, index) => (
            <button
              className="cc-star-card"
              key={person.id}
              type="button"
              onClick={(event) => {
                triggerButton.current = event.currentTarget;
                openStarcast(person.id);
              }}
              aria-haspopup="dialog"
              aria-label={`Meet ${person.name}, ${person.role}`}
            >
              <span className="cc-star-card-image">
                <img src={person.image} alt="" loading="lazy" />
                <span className="cc-star-card-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="cc-star-card-open" aria-hidden="true">{I.arrow({ width: 15, height: 15 })}</span>
              </span>
              <span className="cc-star-card-copy">
                <span className="cc-star-card-name">{person.name}</span>
                <span className="cc-star-card-role">{person.role}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {profile && (
        <div className="cc-profile-backdrop" onClick={closeStarcast}>
          <section
            className="cc-profile-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cc-profile-name"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cc-profile-art">
              <img src={profile.image} alt={profile.name} />
              <span className="cc-profile-art-caption">Caramel Cove · {String(profileIndex + 1).padStart(2, '0')}</span>
            </div>
            <div className="cc-profile-details">
              <header className="cc-profile-header">
                <span className="eyebrow">The Starcast · Caramel Cove</span>
                <button className="cc-profile-close" type="button" onClick={closeStarcast} ref={closeButton} aria-label="Close character story">
                  {I.close({ width: 17, height: 17 })}
                </button>
              </header>
              <div className="cc-profile-copy" ref={profileCopy} key={profile.id}>
                <span className="cc-profile-role">{profile.role}</span>
                <h3 id="cc-profile-name">{profile.name}</h3>
                <span className="cc-profile-rule" aria-hidden="true"></span>
                <p>{profile.bio}</p>
                <div className="cc-profile-stats" aria-label={`${profile.name} character DNA stats`}>
                  <span className="cc-profile-stats-label">Character DNA · reference stats</span>
                  {profile.stats.map((stat) => (
                    <div className="cc-profile-stat" key={stat.label}>
                      <div><span>{stat.label}</span><b>{stat.value}</b></div>
                      <span className="cc-profile-stat-track" aria-hidden="true">
                        <span style={{ width: `${stat.value}%` }}></span>
                      </span>
                    </div>
                  ))}
                </div>
                <p className="cc-profile-note">Roles, details and scores follow the local Town DNA and character profiles; visiting officials are labelled as guests.</p>
              </div>
              <footer className="cc-profile-controls">
                <button type="button" onClick={() => visit(-1)} aria-label="Previous character">
                  {I.arrowLeft({ width: 16, height: 16 })}
                  <span>Previous</span>
                </button>
                <span>{String(profileIndex + 1).padStart(2, '0')} <i>/</i> {String(CARAMEL_COVE_STARCAST.length).padStart(2, '0')}</span>
                <button type="button" onClick={() => visit(1)} aria-label="Next character">
                  <span>Next</span>
                  {I.arrow({ width: 16, height: 16 })}
                </button>
              </footer>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
