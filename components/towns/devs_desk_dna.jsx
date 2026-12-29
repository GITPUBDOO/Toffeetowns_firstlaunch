'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/devs_desk_dna.jsx
   Reusable Section Container 3 for Dev's Desk:
   🧬 TOWN DNA, TRADE, ECONOMY & TRANSPORT (scoped to 1 town!)
   Accordions:
     1) Trade, Exports, Signature Treat & Partner Town
     2) Identity, Landmark, Festival & Rollout Wave
     3) Transport & Bosses vs. Rebels Conflict Hook
     4) Clean-Energy Standard & 6 Transport Tiers (Reference)
   ============================================================ */
import { useState } from 'react';
import {
  getTownTransport,
  COMMONWEALTH_TRANSPORT_DYNAMIC,
  CLEAN_ENERGY_STANDARD,
  COMMONWEALTH_TRANSPORT_TIERS,
} from '@/content/transport-matrix';
import { LAUNCH_ROLLOUT_PLAN } from '@/content/news-engine';

export default function DevsDeskDna({ townId, townRecord }) {
  const [openAcc, setOpenAcc] = useState('economy');
  const normId = townId === 'eclairs-square' ? 'eclair-square' : townId;
  const transport = getTownTransport(normId);
  const townName = townRecord?.name || transport?.townName || 'Selected Town';
  const wave = LAUNCH_ROLLOUT_PLAN.find((w) => w.towns.includes(normId));

  return (
    <section className="tt-dd-card" aria-labelledby="dd-sec-dna">
      <div className="tt-dd-card-head">
        <span className="tt-dd-sec-kicker">SECTION 3 · TOWN DNA &amp; ECONOMY</span>
        <h2 id="dd-sec-dna">
          <em>{townName}</em> · World Blueprint
        </h2>
        <p>
          Quick developer reference for what {townName} produces, exports, celebrates, how residents
          move around, and the exact Bosses vs. Rebels story hook.
        </p>
      </div>

      <div className="tt-dd-accordions">
        {/* 1. Economy & Trade */}
        <div className={`tt-dd-acc${openAcc === 'economy' ? ' is-open' : ''}`}>
          <button
            type="button"
            className="tt-dd-acc-head"
            aria-expanded={openAcc === 'economy'}
            onClick={() => setOpenAcc(openAcc === 'economy' ? '' : 'economy')}
          >
            <strong>📦 Trade, Exports &amp; Signature Treat</strong>
            <span className="tt-dd-acc-meta">Economy DNA {openAcc === 'economy' ? '▲' : '▼'}</span>
          </button>
          {openAcc === 'economy' && (
            <div className="tt-dd-acc-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                <div className="tt-dd-dna-tile">
                  <small>Core Ingredient / Produces</small>
                  <strong>{townRecord?.ingredient || '—'}</strong>
                </div>
                <div className="tt-dd-dna-tile">
                  <small>Primary Exports</small>
                  <strong>{townRecord?.exports || '—'}</strong>
                </div>
                <div className="tt-dd-dna-tile">
                  <small>Signature Town Treat</small>
                  <strong>{townRecord?.treat || '—'}</strong>
                </div>
                <div className="tt-dd-dna-tile">
                  <small>Trade Partner &amp; Good</small>
                  <strong>
                    {townRecord?.partnerId ? `${townRecord.partnerId.replace(/-/g, ' ')} (${townRecord.partnerGood || 'goods'})` : '—'}
                  </strong>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 2. Geography, Landmark & Festival */}
        <div className={`tt-dd-acc${openAcc === 'identity' ? ' is-open' : ''}`}>
          <button
            type="button"
            className="tt-dd-acc-head"
            aria-expanded={openAcc === 'identity'}
            onClick={() => setOpenAcc(openAcc === 'identity' ? '' : 'identity')}
          >
            <strong>🏛️ Identity, Landmark, Festival &amp; Rollout</strong>
            <span className="tt-dd-acc-meta">
              {wave ? `Wave ${wave.wave}` : 'Planned'} {openAcc === 'identity' ? '▲' : '▼'}
            </span>
          </button>
          {openAcc === 'identity' && (
            <div className="tt-dd-acc-body">
              <p style={{ margin: '0 0 10px', fontSize: 13.5, lineHeight: 1.5, color: '#2c3036' }}>
                {townRecord?.description || 'Canon description pending.'}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                <div className="tt-dd-dna-tile"><small>Tone / Mood</small><strong>{townRecord?.mood || '—'}</strong></div>
                <div className="tt-dd-dna-tile"><small>Signature Landmark</small><strong>{townRecord?.landmark || '—'}</strong></div>
                <div className="tt-dd-dna-tile"><small>Annual Festival</small><strong>{townRecord?.festival || '—'}</strong></div>
                <div className="tt-dd-dna-tile"><small>Launch Wave</small><strong>{wave ? `Wave ${wave.wave} — ${wave.note}` : 'Upcoming'}</strong></div>
              </div>
            </div>
          )}
        </div>

        {/* 3. Transport & Bosses vs. Rebels */}
        <div className={`tt-dd-acc${openAcc === 'transport' ? ' is-open' : ''}`}>
          <button
            type="button"
            className="tt-dd-acc-head"
            aria-expanded={openAcc === 'transport'}
            onClick={() => setOpenAcc(openAcc === 'transport' ? '' : 'transport')}
          >
            <strong>🚂 Transport &amp; Bosses vs. Rebels</strong>
            <span className="tt-dd-acc-meta">
              Tram: {transport ? transport.localTram.toUpperCase() : '—'} {openAcc === 'transport' ? '▲' : '▼'}
            </span>
          </button>
          {openAcc === 'transport' && transport && (
            <div className="tt-dd-acc-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10, marginBottom: 12 }}>
                <div className="tt-dd-dna-tile"><small>Terrain</small><strong>{transport.terrain}</strong></div>
                <div className="tt-dd-dna-tile"><small>Inter-Town Links</small><strong>{transport.interTownLinks}</strong></div>
                <div className="tt-dd-dna-tile"><small>In-Town Transport</small><strong>{transport.inTownTransport}</strong></div>
                <div className="tt-dd-dna-tile"><small>Local Tram Status</small><strong>{transport.localTramLabel}</strong></div>
              </div>
              {transport.conflict ? (
                <div style={{ padding: '12px 14px', borderRadius: 14, background: '#fff8e6', border: '1.5px solid #e7c56a', fontSize: 13, lineHeight: 1.48 }}>
                  <div><b style={{ color: '#1d4ed8' }}>Bosses Pitch:</b> {transport.conflict.bossesPitch}</div>
                  <div><b style={{ color: '#dc2626' }}>Rebels Pushback:</b> {transport.conflict.rebelsPushback}</div>
                  <div style={{ marginTop: 4 }}><b style={{ color: '#0d9488' }}>Story Hook:</b> <em>{transport.conflict.storyHook}</em></div>
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: 13, color: '#15803d', fontWeight: 700 }}>
                  Hydro-electric tram loop active! Engineers from {townName} can visit non-tram towns as playful crossover guests.
                </p>
              )}
            </div>
          )}
        </div>

        {/* 4. Expanded Agricultural DNA (when defined for town) */}
        {townRecord?.agriculturalDna && (
          <div className={`tt-dd-acc${openAcc === 'agriculture' ? ' is-open' : ''}`}>
            <button
              type="button"
              className="tt-dd-acc-head"
              aria-expanded={openAcc === 'agriculture'}
              onClick={() => setOpenAcc(openAcc === 'agriculture' ? '' : 'agriculture')}
            >
              <strong>🍓 Expanded Fruit &amp; Agricultural DNA</strong>
              <span className="tt-dd-acc-meta">
                {townRecord.title || 'Orchard Blueprint'} {openAcc === 'agriculture' ? '▲' : '▼'}
              </span>
            </button>
            {openAcc === 'agriculture' && (
              <div className="tt-dd-acc-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9a6b0a', marginBottom: 6 }}>
                    Fruit Portfolio
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8 }}>
                    {townRecord.agriculturalDna.fruitPortfolio.map((item) => (
                      <div key={item.category} className="tt-dd-dna-tile">
                        <small>{item.category}</small>
                        <strong>{item.produce}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9a6b0a', marginBottom: 6 }}>
                    Geographical Farming Locations
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
                    {townRecord.agriculturalDna.farmingLocations.map((loc) => (
                      <div key={loc.name} className="tt-dd-dna-tile">
                        <small>{loc.name}</small>
                        <span style={{ fontSize: 12.5, color: '#334155', lineHeight: 1.4 }}>{loc.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9a6b0a', marginBottom: 6 }}>
                    ChocoBrook Provincial Supply Chain
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8 }}>
                    {townRecord.agriculturalDna.supplyChain.map((row) => (
                      <div key={row.industry} className="tt-dd-dna-tile">
                        <small>{row.industry}</small>
                        <strong>{row.supplies}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ padding: '12px 14px', borderRadius: 14, background: '#f0fdf4', border: '1.5px solid #86efac', fontSize: 12.5, lineHeight: 1.5, color: '#14532d' }}>
                  <strong style={{ display: 'block', marginBottom: 4 }}>Climate &amp; Geography Rules</strong>
                  <ul style={{ margin: '0 0 8px 18px', padding: 0 }}>
                    {townRecord.agriculturalDna.climateRules.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                  <em>{townRecord.agriculturalDna.seasonalNote}</em>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5. Commonwealth Clean-Energy & 6 Tiers Reference */}
        <div className={`tt-dd-acc${openAcc === 'energy' ? ' is-open' : ''}`}>
          <button
            type="button"
            className="tt-dd-acc-head"
            aria-expanded={openAcc === 'energy'}
            onClick={() => setOpenAcc(openAcc === 'energy' ? '' : 'energy')}
          >
            <strong>🌿 Clean-Energy Standard &amp; 6 Transport Tiers (Global)</strong>
            <span className="tt-dd-acc-meta">World Law {openAcc === 'energy' ? '▲' : '▼'}</span>
          </button>
          {openAcc === 'energy' && (
            <div className="tt-dd-acc-body">
              <p style={{ margin: '0 0 10px', fontSize: 13, color: '#3a2118', lineHeight: 1.45 }}>
                <strong>Doctrine:</strong> {CLEAN_ENERGY_STANDARD.doctrine}<br />
                <strong>Bosses Motto:</strong> “{COMMONWEALTH_TRANSPORT_DYNAMIC.sides.bosses.motto}” ·{' '}
                <strong>Rebels Motto:</strong> “{COMMONWEALTH_TRANSPORT_DYNAMIC.sides.rebels.motto}”
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
                {COMMONWEALTH_TRANSPORT_TIERS.map((tier) => (
                  <div key={tier.id} className="tt-dd-dna-tile">
                    <small>Tier {tier.tier}</small>
                    <strong style={{ display: 'block', marginBottom: 3 }}>{tier.name}</strong>
                    <span style={{ fontSize: 12, color: '#4b5563' }}>{tier.summary}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

