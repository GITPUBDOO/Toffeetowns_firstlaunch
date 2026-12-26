'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/devs_desk_cast.jsx
   Reusable Section Container 2 for Dev's Desk:
   👥 TOWN STARCAST (renders ONLY the selected town's cast!)
   - Shows verified WebP portraits in a crisp 4×4 grid when ready
     (Caramel Cove · Cocoa Canyon 16/16 · Banoffee Valley 16/16)
   - Gracefully lists planned canon heroes & supporting residents
     for towns whose portraits aren't generated yet!
   ============================================================ */
import { useState } from 'react';
import { CARAMEL_COVE_STARCAST } from '@/content/caramel-cove-starcast';
import { COCOA_CANYON_STARCAST } from '@/content/cocoa-canyon-starcast';
import { BANOFFEE_VALLEY_STARCAST } from '@/content/banoffee-valley-starcast';

const CAST_BY_TOWN = {
  'caramel-cove': { ready: true, label: 'WebP Verified', members: CARAMEL_COVE_STARCAST },
  'cocoa-canyon': { ready: true, label: '16/16 WebP · ~0.6 MB', members: COCOA_CANYON_STARCAST },
  'banoffee-valley': { ready: true, label: '16/16 WebP · 0.49 MB', members: BANOFFEE_VALLEY_STARCAST },
};

export default function DevsDeskCast({ townId, townRecord }) {
  const [openAcc, setOpenAcc] = useState('portraits');
  const normId = townId === 'eclairs-square' ? 'eclair-square' : townId;
  const pack = CAST_BY_TOWN[normId];
  const townName = townRecord?.name || 'Selected Town';

  const plannedHeroes = townRecord?.heroes || [];
  const plannedSupport = townRecord?.supporting || [];

  return (
    <section className="tt-dd-card" aria-labelledby="dd-sec-cast">
      <div className="tt-dd-card-head">
        <span className="tt-dd-sec-kicker">SECTION 2 · TOWN STARCAST</span>
        <h2 id="dd-sec-cast">
          <em>{townName}</em> · Residents &amp; Portraits
        </h2>
        <p>
          Single source of truth for character names, roles, family ties, and verified WebP
          portraits used across story scenes and dialogue bubbles.
        </p>
      </div>

      <div className="tt-dd-accordions">
        <div className={`tt-dd-acc${openAcc === 'portraits' ? ' is-open' : ''}`}>
          <button
            type="button"
            className="tt-dd-acc-head"
            aria-expanded={openAcc === 'portraits'}
            onClick={() => setOpenAcc(openAcc === 'portraits' ? '' : 'portraits')}
          >
            <strong>
              {pack
                ? `👥 Verified Starcast (${pack.members.length} WebP Portraits)`
                : `📋 Planned Canon Roster (${plannedHeroes.length + plannedSupport.length} Characters)`}
            </strong>
            <span className="tt-dd-acc-meta">
              {pack ? pack.label : 'Portraits Pending'} {openAcc === 'portraits' ? '▲' : '▼'}
            </span>
          </button>

          {openAcc === 'portraits' && (
            <div className="tt-dd-acc-body">
              {pack ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
                  {pack.members.map((c) => (
                    <div
                      key={c.id}
                      style={{
                        padding: 8,
                        borderRadius: 14,
                        background: '#fffdf8',
                        border: '1.5px solid #e7c56a',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                      }}
                    >
                      <img
                        src={c.image}
                        alt={c.name}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: 120,
                          objectFit: 'cover',
                          objectPosition: 'center 15%',
                          borderRadius: 10,
                          border: '1.5px solid #c9921a',
                        }}
                      />
                      <strong style={{ fontSize: 12.5, color: '#172b4d' }}>{c.name}</strong>
                      <small style={{ fontSize: 11, color: '#5b4339', lineHeight: 1.3 }}>{c.role}</small>
                      {c.family && (
                        <small style={{ fontSize: 10.5, fontWeight: 800, color: '#7c3aed' }}>
                          {c.family}
                        </small>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
                  {[...plannedHeroes.map((h) => ({ ...h, badge: 'HERO DUO' })), ...plannedSupport.map((s) => ({ ...s, badge: 'RESIDENT' }))].map((c) => (
                    <div
                      key={c.name}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 12,
                        background: '#fff8e6',
                        border: '1.5px solid #e7c56a',
                      }}
                    >
                      <small style={{ display: 'block', fontSize: 10, fontWeight: 800, color: c.badge === 'HERO DUO' ? '#2563eb' : '#78552b' }}>
                        {c.badge}
                      </small>
                      <strong style={{ display: 'block', fontSize: 13.5, color: '#172b4d' }}>{c.name}</strong>
                      <span style={{ fontSize: 12, color: '#5b4339' }}>{c.role}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

