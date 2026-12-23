'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TOFFEETOWNS } from '@/content/toffeetowns';
import { CARAMEL_COVE_STARCAST } from '@/content/caramel-cove-starcast';
import { MediaExpandButton, MediaImage } from '@/components/MediaViewer';

/* Real portrait lookup for characters who already have dedicated illustrations */
const PORTRAIT_BY_NAME = new Map(
  CARAMEL_COVE_STARCAST.map((person) => [person.name.toLowerCase(), person.image])
);

const CARD_ACCENTS = [
  '#e6534a',
  '#4d76c8',
  '#e9823b',
  '#8c5a3e',
  '#d4a02c',
  '#b64e3f',
  '#6a64b8',
  '#2f8b7c',
  '#c9773b',
  '#4e8a55',
];

function initialsOf(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/* Frame one beloved lead character from each town as a collectible storybook card */
const FEATURED_CHARACTERS = TOFFEETOWNS.map((town, index) => {
  const lead = town.heroes[0] || town.supporting[0];
  const partner = town.heroes[1] || town.supporting[1] || null;
  const portrait = PORTRAIT_BY_NAME.get(lead.name.toLowerCase()) || null;
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
  return {
    id: `${town.id}-${lead.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: lead.name,
    role: lead.role,
    initials: initialsOf(lead.name),
    portrait,
    partner,
    town,
    accent,
    index,
  };
});

export default function TownExplorer() {
  const [selectedId, setSelectedId] = useState(FEATURED_CHARACTERS[0].id);
  const selected =
    FEATURED_CHARACTERS.find((entry) => entry.id === selectedId) || FEATURED_CHARACTERS[0];

  return (
    <section className="tt-section tt-towns tt-cast-showcase" id="tt-towns">
      <div className="tt-section-heading">
        <div>
          <span className="tt-kicker"><i></i> Meet the heart of every town</span>
          <h2>Which hero feels <em>like you?</em></h2>
          <p>
            Every corner of ToffeeTowns has a young explorer, maker or dreamer leading the way.
            Tap a framed character card to hear their story and visit their home town.
          </p>
        </div>
        <span className="tt-section-stamp"><b>10</b><small>storybook heroes<br />to befriend</small></span>
      </div>

      <div className="tt-cast-grid">
        {FEATURED_CHARACTERS.map((entry) => {
          const isSelected = entry.id === selected.id;
          return (
            <button
              className={`tt-cast-card${isSelected ? ' is-selected' : ''}`}
              key={entry.id}
              type="button"
              style={{ '--cast-accent': entry.accent }}
              onClick={() => setSelectedId(entry.id)}
              aria-pressed={isSelected}
              aria-label={`Meet ${entry.name}, ${entry.role} from ${entry.town.name}`}
            >
              <span className="tt-cast-frame">
                <span className="tt-cast-bg" aria-hidden="true">
                  <MediaImage
                    src={entry.portrait || entry.town.image}
                    alt=""
                    loading="lazy"
                    placeholderTitle={`${entry.name} portrait`}
                  />
                </span>
                <span className="tt-cast-mat" aria-hidden="true" />
                {entry.portrait ? (
                  <img
                    className="tt-cast-portrait-img"
                    src={entry.portrait}
                    alt=""
                    loading="lazy"
                  />
                ) : (
                  <span className="tt-cast-medallion" aria-hidden="true">
                    <span className="tt-cast-ring">
                      <b>{entry.initials}</b>
                    </span>
                    <small>{entry.town.name}</small>
                  </span>
                )}
                <span className="tt-cast-num">{String(entry.index + 1).padStart(2, '0')}</span>
                <span className="tt-cast-town-pill">{entry.town.name}</span>
              </span>
              <span className="tt-cast-copy">
                <strong className="tt-cast-name">{entry.name}</strong>
                <span className="tt-cast-role">{entry.role}</span>
                <span className="tt-cast-treat">✦ {entry.town.treat}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="tt-cast-spotlight" style={{ '--cast-accent': selected.accent }} aria-live="polite">
        <div className="tt-cast-spotlight-art">
          <MediaImage
            src={selected.portrait || selected.town.image}
            alt={selected.portrait ? selected.name : `${selected.town.name} illustrated town`}
            loading="lazy"
            placeholderTitle={`${selected.name} artwork is being prepared`}
          />
          <MediaExpandButton
            src={selected.portrait || selected.town.image}
            alt={selected.portrait ? selected.name : `${selected.town.name} illustrated town`}
            label={`${selected.name} · ${selected.town.name}`}
            className="tt-town-image-expand"
          />
          <span className="tt-feature-pin">{selected.town.name.toUpperCase()}</span>
        </div>
        <div className="tt-cast-spotlight-copy">
          <span className="tt-kicker"><i></i> Character card · {selected.town.name}</span>
          <h3>{selected.name}</h3>
          <p className="tt-cast-spotlight-role">{selected.role}</p>
          <p>{selected.town.description}</p>
          <div className="tt-cast-facts">
            <div>
              <small>Signature treat</small>
              <strong>{selected.town.treat}</strong>
            </div>
            <div>
              <small>Favourite landmark</small>
              <strong>{selected.town.landmark}</strong>
            </div>
            {selected.partner ? (
              <div>
                <small>Adventure partner</small>
                <strong>{selected.partner.name} · {selected.partner.role}</strong>
              </div>
            ) : null}
          </div>
          <div className="tt-cast-actions">
            <Link className="tt-button tt-button-primary" href={`/town-playhouse?townId=${selected.town.id}`}>
              Read {selected.name.split(' ')[0]}&apos;s stories <span aria-hidden="true">↗</span>
            </Link>
            <Link className="tt-button tt-button-quiet" href={`/towns/${selected.town.id}`}>
              Visit {selected.town.name}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
