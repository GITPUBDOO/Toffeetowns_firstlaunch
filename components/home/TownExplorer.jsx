'use client';

import { useState } from 'react';
import { TOFFEETOWNS } from '@/content/toffeetowns';

export default function TownExplorer() {
  const [selectedId, setSelectedId] = useState('caramel-cove');
  const selectedTown = TOFFEETOWNS.find((town) => town.id === selectedId) || TOFFEETOWNS[0];

  return (
    <section className="tt-section tt-towns" id="tt-towns">
      <div className="tt-section-heading">
        <div>
          <span className="tt-kicker"><i></i> Choose your next stop</span>
          <h2>Which town feels <em>like you?</em></h2>
          <p>Every place has its own pace, people and little surprises. Tap a postcard to take a closer look.</p>
        </div>
        <span className="tt-section-stamp"><b>10</b><small>little worlds<br />to wander</small></span>
      </div>
      <div className="tt-town-grid">
        {TOFFEETOWNS.map((town, index) => (
          <button
            className={`tt-town-card${selectedId === town.id ? ' is-selected' : ''}`}
            key={town.id}
            type="button"
            onClick={() => setSelectedId(town.id)}
            aria-pressed={selectedId === town.id}
          >
            <span className="tt-town-image">
              <img src={town.image} alt="" loading="lazy" />
              <span className="tt-town-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="tt-town-card-arrow" aria-hidden="true">↗</span>
            </span>
            <span className="tt-town-name">{town.name}</span>
            <span className="tt-town-mood">{town.mood}</span>
          </button>
        ))}
      </div>
      <div className="tt-town-feature" aria-live="polite">
        <div className="tt-town-feature-image">
          <img src={selectedTown.image} alt="" loading="lazy" />
          <span className="tt-feature-pin">YOUR NEXT STOP</span>
        </div>
        <div className="tt-town-feature-copy">
          <span className="tt-kicker"><i></i> A little look around</span>
          <h3>{selectedTown.name}</h3>
          <p>{selectedTown.description}</p>
          <a href={`/towns/${selectedTown.id}`}>
            Explore {selectedTown.name}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
