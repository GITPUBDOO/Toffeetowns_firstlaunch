'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/town_filter_dropdown.jsx
   Reusable colorful Luckiest Guy town selector bar dropped on
   every product page (/town-bytes, /town-faction,
   /town-anecdotes, /town-puzzles).
   ============================================================ */
import DevsDeskDropdown from '@/components/towns/devs_desk_dropdown';
import { TOWN_CATALOG_10 } from '@/content/town-catalog-10';

const TOWN_PALETTE = [
  { color: '#d97706', icon: '⚓' },
  { color: '#7c3aed', icon: '🏛️' },
  { color: '#16a34a', icon: '🚂' },
  { color: '#dc2626', icon: '🏜️' },
  { color: '#0284c7', icon: '❄️' },
  { color: '#ea580c', icon: '🛤️' },
  { color: '#0d9488', icon: '⛵' },
  { color: '#db2777', icon: '📡' },
  { color: '#65a30d', icon: '🥜' },
  { color: '#15803d', icon: '🌲' },
];

export default function TownFilterDropdown({
  id = 'tt-page-town-filter',
  value,
  onChange,
  includeAll = true,
  liveTownIds = ['caramel-cove'],
  heading = 'Choose a',
  accent = 'Town',
  hint = 'Pick a Commonwealth town to filter stories, characters, and surprises.',
  allLabel = 'All 10 Towns',
}) {
  const options = [
    ...(includeAll
      ? [{ value: 'all', label: allLabel, icon: '🌍', color: '#1d4ed8', badge: 'ALL TOWNS' }]
      : []),
    ...TOWN_CATALOG_10.map((t, i) => {
      const style = TOWN_PALETTE[i % TOWN_PALETTE.length];
      const isLive = liveTownIds.includes(t.townId);
      return {
        value: t.townId,
        label: t.townName,
        icon: style.icon,
        color: style.color,
        badge: isLive ? 'LIVE' : t.side.toUpperCase(),
      };
    }),
  ];

  return (
    <div className="tt-tbar" role="region" aria-label="Choose a town">
      <div className="tt-tbar-copy">
        <label htmlFor={id} className="tt-tbar-title">
          {heading} <em>{accent}</em>
        </label>
        <small>{hint}</small>
      </div>
      <div className="tt-tbar-drop">
        <DevsDeskDropdown
          id={id}
          value={value}
          onChange={onChange}
          options={options}
          ariaLabel={`${heading} ${accent}`}
        />
      </div>
    </div>
  );
}

