'use client';
/* ============================================================
   TOFFEETOWNS · components/common/IncidentPrismCard.jsx
   Interactive "1 Incident → 5 Lenses" Story Engine Preview!
   Proves why adapting one world incident across 5 products
   feels FRESH (5 different genres & payoffs!), NOT repetitive:
     • Anecdotes (FREE)  → The Rumor
     • Duos (75 CC)      → The Buddy Comedy
     • Sparks (50 CC)    → The Council Clash
     • Airwaves (100 CC) → The Cinematic Truth
     • Mysteries (150 CC)→ The Playable Investigation
   ============================================================ */
import { useState } from 'react';
import { WORLD_INCIDENTS } from '@/content/commonwealth-operating-model';

const LENSES = [
  { key: 'anecdote', icon: '📰', name: 'Town Anecdotes', price: 'FREE', lens: 'The Rumor', color: '#4ade80' },
  { key: 'duo', icon: '🤝', name: 'Town Duos', price: '75 CC', lens: 'The Buddy Comedy', color: '#facc15' },
  { key: 'spark', icon: '⚖️', name: 'Town Sparks', price: '75 CC', lens: 'The Council Clash', color: '#60a5fa' },
  { key: 'airwaves', icon: '🎭', name: 'Town Airwaves', price: '100 CC', lens: 'The Cinematic Truth', color: '#f472b6' },
  { key: 'mystery', icon: '🔍', name: 'Town Mysteries', price: '150 CC', lens: 'You Solve It', color: '#fb923c' },
];

export default function IncidentPrismCard() {
  const [idx, setIdx] = useState(0);
  const [lensKey, setLensKey] = useState('anecdote');

  const incident = WORLD_INCIDENTS[idx] || WORLD_INCIDENTS[0];
  const activeLens = LENSES.find((l) => l.key === lensKey) || LENSES[0];

  return (
    <div
      style={{
        padding: '18px 20px',
        borderRadius: 18,
        background: 'linear-gradient(155deg, rgba(15, 23, 42, 0.94), rgba(10, 18, 36, 0.92))',
        border: '1.5px solid rgba(250, 204, 21, 0.42)',
        marginBottom: 18,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 10.5, fontWeight: 800, color: '#fde047', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            ✦ Interactive Story Prism · 1 Incident → 5 Different Genres
          </div>
          <h4 style={{ margin: '4px 0 0', fontSize: 16, color: '#fff' }}>{incident.title}</h4>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {WORLD_INCIDENTS.map((inc, i) => (
            <button
              key={inc.id}
              type="button"
              onClick={() => setIdx(i)}
              style={{
                padding: '5px 11px',
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 700,
                cursor: 'pointer',
                border: `1.5px solid ${i === idx ? '#facc15' : 'rgba(255,255,255,0.2)'}`,
                background: i === idx ? 'rgba(250, 204, 21, 0.2)' : 'rgba(255,255,255,0.06)',
                color: i === idx ? '#fde047' : '#cbd5e1',
              }}
            >
              {inc.townName}
            </button>
          ))}
        </div>
      </div>

      {/* 5 Lens Switcher */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: 8, marginBottom: 14 }}>
        {LENSES.map((l) => {
          const active = l.key === lensKey;
          return (
            <button
              key={l.key}
              type="button"
              onClick={() => setLensKey(l.key)}
              style={{
                padding: '10px 10px',
                borderRadius: 12,
                textAlign: 'left',
                cursor: 'pointer',
                border: `1.5px solid ${active ? l.color : 'rgba(255,255,255,0.14)'}`,
                background: active ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.25)',
                transition: 'transform 160ms ease, border-color 160ms ease',
                transform: active ? 'translateY(-2px)' : 'none',
              }}
            >
              <div style={{ fontSize: 18, lineHeight: 1 }}>{l.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', marginTop: 4 }}>{l.name}</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: l.color, marginTop: 2 }}>{l.lens} · {l.price}</div>
            </button>
          );
        })}
      </div>

      {/* Active Lens Output */}
      <div
        style={{
          padding: '14px 16px',
          borderRadius: 14,
          background: 'rgba(0, 0, 0, 0.36)',
          borderLeft: `4px solid ${activeLens.color}`,
        }}
      >
        <div style={{ fontSize: 10.5, fontWeight: 800, color: activeLens.color, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {activeLens.icon} {activeLens.name} · {activeLens.lens} ({activeLens.price})
        </div>
        <p style={{ margin: '6px 0 0', fontSize: 13.5, lineHeight: 1.55, color: '#f8fafc' }}>
          {incident.formats[activeLens.key]}
        </p>
      </div>
    </div>
  );
}

