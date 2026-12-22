'use client';

import { CARAMEL_COVE_PLACES } from '@/content/toffeetowns';

export default function CovePlaces() {
  return (
    <section className="tt-section tt-places" id="tt-places">
      <div className="tt-section-heading">
        <div>
          <span className="tt-kicker"><i></i> Little details, big stories</span>
          <h2>Postcards from <em>the Cove</em></h2>
          <p>Take a slow wander through the places that make Caramel Cove feel like home.</p>
        </div>
        <a className="tt-text-link" href="#starcast">Meet the neighbours <span aria-hidden="true">↗</span></a>
      </div>
      <div className="tt-place-grid">
        {CARAMEL_COVE_PLACES.map((place, index) => (
          <figure className={`tt-place-card tt-place-card-${index + 1}`} key={place.id}>
            <img src={place.image} alt={place.name} loading="lazy" />
            <figcaption>
              <span>{place.name}</span>
              <small>{place.note}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
