'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/devs_desk_world_dossier.jsx
   Grand Accordion-Style Living World Book for /chocolate-world:
     • Expand All / Collapse All + crisp quick-jump pills
     • Every major World Order system in its own spacious accordion:
         01 · Live 3× Daily World Pulse & Commodity Market
         02 · Era Overview (Confection Year 801)
         03 · Population, Faction & Quality-of-Life Charts
         04 · Defence, Fleet & Airforce Commands
         05 · The Second Chocolate Factory Debate
         06 · Taxes & Strategic Rebel Control Guide
         07 · Individual Town Dossiers (Full-Row · All 10 Towns)
         08 · How the Entire World Beats as One Heart
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import {
  BOSSES_POPULATION,
  CARAMEL_COVE_CANON_REFINEMENTS,
  DEFENCE_COMMANDS,
  REBELS_POPULATION,
  SECOND_FACTORY_DEBATE,
  TAX_AND_POLITICS_GUIDE,
  WORLD_ERA_OVERVIEW,
  WORLD_TOTAL_POPULATION,
  WORLD_TOWNS_10,
  WORLD_WRAP_UP,
} from '@/content/world-dossier-10';
import { PULSE_EDITIONS, detectEditionId, getWorldPulse } from '@/content/world-pulse-engine';
import {
  CLEAN_ENERGY_STANDARD,
  COMMONWEALTH_MATERIALS_BIBLE,
  COMMONWEALTH_TRANSPORT_DYNAMIC,
  COMMONWEALTH_TRANSPORT_TIERS,
  TOWN_TRANSPORT_MATRIX,
} from '@/content/transport-matrix';
import {
  CHOCOLATE_PIPELINE_8,
  CHOCOLATE_PRODUCTS,
  CLEAN_ENERGY_PILLARS,
  GOVERNANCE_MODEL,
  GRID_LAYERS,
  INGREDIENT_NETWORK,
  MYSTERY_BRANCHING_RULES,
  SIX_HAPPINESS_PILLARS,
  SOLO_RELEASE_RHYTHM,
  TOWN_EXPANSION_NOTES,
  WORLD_INCIDENTS,
} from '@/content/commonwealth-operating-model';
import { LITTLE_WONDERS } from '@/content/little-wonders';
import IncidentPrismCard from '@/components/common/IncidentPrismCard';

const ENERGY_ICONS = {
  rail: '🚂',
  water: '⛵',
  air: '🛩️',
  lifts: '🚠',
  trams: '🚋',
};

const SECTION_META = [
  { id: 'pulse', icon: '📡', title: 'Live 3× Daily World Pulse & Market Prices', badge: 'LIVE ACTIVITY' },
  { id: 'era', icon: '✦', title: 'Era Overview · Confection Year 801', badge: 'WORLD ORDER' },
  { id: 'charts', icon: '📊', title: 'Population, Faction & Life-Quality Charts', badge: '3.75 LAKH' },
  { id: 'defence', icon: '🛡️', title: 'Defence, Fleet & Airforce Commands', badge: '4 COMMANDS' },
  { id: 'factory', icon: '🏭', title: 'The Second Chocolate Factory Debate', badge: 'HOT DEBATE' },
  { id: 'taxes', icon: '⚖️', title: 'How Taxes & Strategic Rebel Control Work', badge: 'POLITICS' },
  { id: 'towns', icon: '🏘️', title: 'Individual Town Dossiers (Full-Row · 10 Towns)', badge: '10 TOWNS' },
  { id: 'transport', icon: '🏛️', title: 'Temple of Facts · Materials, Clean Transport & Analog Wonders', badge: 'TEMPLE OF FACTS' },
  { id: 'energy', icon: '⚡', title: 'Clean-Energy Commonwealth & 5-Pillar Shared Grid', badge: '5 PILLARS' },
  { id: 'economy', icon: '🍫', title: 'Bean-to-Bar Chocolate Economy, Happiness & Assembly', badge: 'OPERATING MODEL' },
  { id: 'incidents', icon: '🧩', title: 'World Incident Framework (1 Incident → 5 Products)', badge: 'CONTENT ENGINE' },
  { id: 'wrapup', icon: '💛', title: 'Wrap-Up · How ChocoBrook Beats as One Heart', badge: 'SUMMARY' },
];

function WorldAccordion({ id, icon, title, badge, open, onToggle, children }) {
  return (
    <section className={`dd-wd-acc${open ? ' is-open' : ''}`} id={`cw-${id}`}>
      <button
        type="button"
        className="dd-wd-acc-head"
        onClick={() => onToggle(id)}
        aria-expanded={open}
      >
        <div className="dd-wd-acc-title">
          <span className="dd-wd-acc-icon">{icon}</span>
          <strong>{title}</strong>
          <span className="dd-wd-acc-badge">{badge}</span>
        </div>
        <span className="dd-wd-acc-chev">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="dd-wd-acc-body">{children}</div>}
    </section>
  );
}

export default function DevsDeskWorldDossier() {
  const [filter, setFilter] = useState('all'); // 'all' | 'Bosses' | 'Rebels'
  const [now, setNow] = useState(() => new Date());
  const [editionId, setEditionId] = useState(null); // null follows the latest published edition
  const [dayOffset, setDayOffset] = useState(0); // 0 = Today | 1 = Yesterday | 2 = 2 Days Ago
  const [openSections, setOpenSections] = useState(() => new Set(['pulse', 'transport', 'towns']));
  const [openSet, setOpenSet] = useState(() => new Set(['caramel-cove', 'cocoa-canyon', 'banoffee-valley']));

  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = window.setInterval(refresh, 30_000);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    refresh();
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const pulse = useMemo(() => {
    const d = new Date(now);
    d.setDate(d.getDate() - dayOffset);
    return getWorldPulse(d, editionId || (dayOffset > 0 ? detectEditionId(now) : null));
  }, [editionId, dayOffset, now]);
  const activeEditionId = editionId || detectEditionId(now);

  const toggleSection = (id) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const expandAllSections = () => setOpenSections(new Set(SECTION_META.map((s) => s.id)));
  const collapseAllSections = () => setOpenSections(new Set());

  const toggleTown = (id) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const expandAllTowns = () => setOpenSet(new Set(WORLD_TOWNS_10.map((t) => t.id)));
  const collapseAllTowns = () => setOpenSet(new Set());

  const visibleTowns = useMemo(
    () => (filter === 'all' ? WORLD_TOWNS_10 : WORLD_TOWNS_10.filter((t) => t.side === filter)),
    [filter]
  );

  const maxPop = 51000;
  const bossesPct = Math.round((BOSSES_POPULATION / WORLD_TOTAL_POPULATION) * 1000) / 10;
  const rebelsPct = Math.round((REBELS_POPULATION / WORLD_TOTAL_POPULATION) * 1000) / 10;

  return (
    <div className="dd-card dd-wd-root" id="world-dossier" aria-label="10-Town ChocoBrook World Dossier">
      {/* Grand Header + Master Controls */}
      <div className="dd-wd-head">
        <div>
          <span className="dd-kicker">🌍 PRIVATE LIVING WORLD BOOK · {WORLD_ERA_OVERVIEW.era.toUpperCase()}</span>
          <h2>The Complete <em>10-Town ChocoBrook</em> World Order</h2>
          <p className="dd-wd-sub">{WORLD_ERA_OVERVIEW.tagline}</p>
        </div>
        <div className="dd-wd-badge-box">
          <strong>{WORLD_TOTAL_POPULATION.toLocaleString('en-IN')}</strong>
          <span>Total Residents · 10 Towns</span>
        </div>
      </div>

      {/* Master Accordion Controls + Quick Jump Chips */}
      <div className="dd-wd-master-bar">
        <div className="dd-wd-jump-row">
          {SECTION_META.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`dd-wd-jump-chip${openSections.has(s.id) ? ' is-open' : ''}`}
              onClick={() => {
                setOpenSections((prev) => new Set(prev).add(s.id));
                window.setTimeout(() => {
                  document.getElementById(`cw-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 40);
              }}
            >
              {s.icon} {s.title.split(' · ')[0]}
            </button>
          ))}
        </div>
        <div className="dd-wd-filters">
          <button type="button" onClick={expandAllSections}>Expand All Sections</button>
          <button type="button" onClick={collapseAllSections}>Collapse All</button>
        </div>
      </div>

      {/* 01 · LIVE 3× DAILY WORLD PULSE */}
      <WorldAccordion
        id="pulse"
        icon="📡"
        title="01 · Live 3× Daily World Pulse & Commodity Market"
        badge={pulse.edition.label}
        open={openSections.has('pulse')}
        onToggle={toggleSection}
      >
        <div className="dd-wd-pulse-box">
          <div className="dd-wd-panel-head">
            <div>
              <h3>Active Edition: {pulse.dateLabel} · {pulse.edition.label}</h3>
              <small className="dd-wd-pulse-meta">{pulse.edition.note} · {editionId ? 'Archive view' : 'Following the latest published edition'} · checked {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>
            </div>
            <div className="dd-wd-filters" role="tablist" aria-label="Choose day and edition">
              <button
                type="button"
                className={!editionId && dayOffset === 0 ? 'is-active' : ''}
                aria-pressed={!editionId && dayOffset === 0}
                onClick={() => { setDayOffset(0); setEditionId(null); }}
              >
                ● Live now
              </button>
              {[0, 1, 2].map((off) => (
                <button
                  key={`day-${off}`}
                  type="button"
                  className={dayOffset === off ? 'is-active' : ''}
                  onClick={() => setDayOffset(off)}
                >
                  {off === 0 ? 'Today' : off === 1 ? 'Yesterday' : '2 Days Ago'}
                </button>
              ))}
              {PULSE_EDITIONS.map((ed) => (
                <button
                  key={ed.id}
                  type="button"
                  role="tab"
                  aria-selected={activeEditionId === ed.id}
                  className={activeEditionId === ed.id ? 'is-active' : ''}
                  onClick={() => setEditionId(ed.id)}
                >
                  {ed.icon} {ed.label.split(' · ')[1]}
                </button>
              ))}
            </div>
          </div>

          <div className="dd-wd-market-grid">
            {pulse.marketRows.map((m) => (
              <article key={m.id} className={`dd-wd-mkt-card is-${m.trend}`}>
                <div className="dd-wd-mkt-top">
                  <span className="dd-wd-mkt-icon">{m.icon}</span>
                  <div>
                    <strong>{m.name}</strong>
                    <small>{m.origin}</small>
                  </div>
                  <div className="dd-wd-mkt-price">
                    <b>{m.price} CC</b>
                    <span className={`is-${m.trend}`}>
                      {m.trend === 'up' ? `▲ +${m.deltaPct.toFixed(1)}%` : m.trend === 'down' ? `▼ ${m.deltaPct.toFixed(1)}%` : '● Steady'}
                    </span>
                  </div>
                </div>
                <p>{m.driver} <em>({m.unit})</em></p>
              </article>
            ))}
          </div>

          <div className="dd-wd-tax-grid">
            <article className="dd-wd-tax-live">
              <small>🚚 TRADE &amp; TRANSPORT HANDOFF</small>
              <strong>{pulse.freightPulse.from} → {pulse.freightPulse.to}</strong>
              <p><b>{pulse.freightPulse.cargo}</b> · {pulse.freightPulse.mode}. {pulse.freightPulse.note}</p>
              <em>{pulse.freightPulse.chain} · {pulse.freightPulse.label}</em>
            </article>
            <article className="dd-wd-tax-live">
              <small>🍫 CHOCOLATE FACTORY LOOP</small>
              <strong>{pulse.productionPulse.status}</strong>
              <p>{pulse.productionPulse.plant}. {pulse.productionPulse.note}</p>
              <em>{pulse.productionPulse.line} · {pulse.productionPulse.debate}</em>
            </article>
            <article className="dd-wd-tax-live">
              <small>🗣️ POLITICS &amp; TOWN GOSSIP</small>
              <strong>{pulse.gossipPulse.town}: {pulse.gossipPulse.line}</strong>
              <p>{pulse.politicsPulse.note}</p>
              <em>{pulse.politicsPulse.lead} · {pulse.politicsPulse.counterpart}</em>
            </article>
          </div>
          <div className="dd-wd-tax-grid">
            <div className="dd-wd-tax-live">
              <small>🏛️ TODAY’S TAX &amp; COUNCIL PULSE</small>
              <strong>{pulse.taxPulse.town} · {pulse.taxPulse.change}</strong>
              <p>{pulse.taxPulse.why}</p>
              <em>Mood on the street: {pulse.taxPulse.mood}</em>
            </div>
            <div className="dd-wd-sparks-live">
              <small>✍️ LIVE STORY SPARKS ({pulse.edition.label.toUpperCase()})</small>
              <ul>
                {pulse.storySparks.map((s) => (
                  <li key={s.slice(0, 24)}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </WorldAccordion>

      {/* 02 · ERA OVERVIEW */}
      <WorldAccordion
        id="era"
        icon="✦"
        title={`02 · Era Overview: ${WORLD_ERA_OVERVIEW.title}`}
        badge={WORLD_ERA_OVERVIEW.era}
        open={openSections.has('era')}
        onToggle={toggleSection}
      >
        <div className="dd-wd-summary">
          <div className="dd-wd-paras">
            {WORLD_ERA_OVERVIEW.summary.map((p) => (
              <p key={p.slice(0, 28)}>{p}</p>
            ))}
          </div>
          <div className="dd-wd-pillars">
            {WORLD_ERA_OVERVIEW.pillars.map((pl) => (
              <div key={pl.label} className="dd-wd-pillar">
                <small>{pl.label}</small>
                <strong>{pl.value}</strong>
                <span>{pl.detail}</span>
              </div>
            ))}
          </div>
          <div className="dd-wd-math-note">
            <strong>✦ Commonwealth Census:</strong> The approved population is <strong>3,75,000 residents across 10 towns</strong>. Éclair Square is the largest town at 51,000; snowy Peppermint Peaks is the smallest at 26,000.
          </div>
        </div>
      </WorldAccordion>

      {/* 03 · CHARTS & GRAPHS */}
      <WorldAccordion
        id="charts"
        icon="📊"
        title="03 · Population, Faction Balance & Life-Quality Charts"
        badge="VISUAL DATA"
        open={openSections.has('charts')}
        onToggle={toggleSection}
      >
        <div className="dd-wd-charts-grid">
          <article className="dd-wd-panel">
            <div className="dd-wd-panel-head">
              <h3>Population Across All 10 Towns</h3>
              <div className="dd-wd-legend">
                <span className="is-bosses">● Bosses (8)</span>
                <span className="is-rebels">● Rebels (2)</span>
              </div>
            </div>
            <div className="dd-wd-pop-bars">
              {WORLD_TOWNS_10.map((t) => {
                const pct = Math.round((t.population / maxPop) * 100);
                const isRebel = t.side === 'Rebels';
                return (
                  <div key={t.id} className="dd-wd-bar-row">
                    <div className="dd-wd-bar-lbl">
                      <span>{t.icon} {t.name}</span>
                      <strong>{t.population.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="dd-wd-bar-track">
                      <i className={isRebel ? 'is-rebels' : 'is-bosses'} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="dd-wd-panel">
            <h3>Faction Balance &amp; Strategic Power</h3>
            <div className="dd-wd-split-bar" role="img" aria-label={`Bosses ${bossesPct}% vs Rebels ${rebelsPct}%`}>
              <span className="is-bosses" style={{ width: `${bossesPct}%` }}>
                Bosses · {bossesPct}% ({BOSSES_POPULATION.toLocaleString('en-IN')})
              </span>
              <span className="is-rebels" style={{ width: `${rebelsPct}%` }}>
                Rebels · {rebelsPct}% ({REBELS_POPULATION.toLocaleString('en-IN')})
              </span>
            </div>
            <p className="dd-wd-tiny">
              <strong>Why Rebels Punch Above Their Weight:</strong> They hold <strong>Brownie Crossroads</strong> (the ONLY active Chocolate Factory) + <strong>Caramel Cove</strong> (agile medium harbour &amp; skilled labour)!
            </p>
            <h4 className="dd-wd-subhead">Happy Life · Wealth · Tax Load</h4>
            <div className="dd-wd-mini-legend">
              <span className="is-happy">■ Happiness</span>
              <span className="is-wealth">■ Wealth</span>
              <span className="is-tax">■ Tax Load</span>
            </div>
            <div className="dd-wd-triple-list">
              {WORLD_TOWNS_10.map((t) => (
                <div key={`m-${t.id}`} className="dd-wd-triple-row">
                  <span className="dd-wd-tr-name">{t.icon} {t.name.split(' ')[0]}</span>
                  <div className="dd-wd-tr-bars">
                    <div><i className="is-happy" style={{ width: `${t.happiness}%` }} /></div>
                    <div><i className="is-wealth" style={{ width: `${t.wealth}%` }} /></div>
                    <div><i className="is-tax" style={{ width: `${t.taxLoad}%` }} /></div>
                  </div>
                  <small>{t.happiness}/{t.wealth}/{t.taxLoad}</small>
                </div>
              ))}
            </div>
          </article>
        </div>
      </WorldAccordion>

      {/* 04 · DEFENCE COMMANDS */}
      <WorldAccordion
        id="defence"
        icon="🛡️"
        title="04 · Defence, Grand Navy, Harbour Patrol & Airforce Squadron"
        badge="4 COMMANDS"
        open={openSections.has('defence')}
        onToggle={toggleSection}
      >
        <div className="dd-wd-defence-grid">
          {DEFENCE_COMMANDS.map((d) => (
            <article key={d.branch} className="dd-wd-def-card" style={{ '--def-c': d.color }}>
              <div className="dd-wd-def-top">
                <span className="dd-wd-def-icon">{d.icon}</span>
                <div>
                  <strong>{d.branch}</strong>
                  <small>{d.town} · {d.strength}</small>
                </div>
              </div>
              <p>{d.role}</p>
            </article>
          ))}
        </div>
      </WorldAccordion>

      {/* 05 · SECOND CHOCOLATE FACTORY DEBATE */}
      <WorldAccordion
        id="factory"
        icon="🏭"
        title="05 · The Great Second Chocolate Factory Debate"
        badge={`SOLE PLANT: ${SECOND_FACTORY_DEBATE.currentHolder.toUpperCase()}`}
        open={openSections.has('factory')}
        onToggle={toggleSection}
      >
        <p className="dd-wd-tiny" style={{ marginBottom: 12 }}>{SECOND_FACTORY_DEBATE.whyItMatters}</p>
        <div className="dd-wd-contenders">
          {SECOND_FACTORY_DEBATE.contenders.map((c) => (
            <div key={c.town} className="dd-wd-contender">
              <div className="dd-wd-cont-top">
                <strong>{c.town}</strong>
                <span>Council Support: {c.support}%</span>
              </div>
              <div className="dd-wd-bar-track">
                <i className="is-amber" style={{ width: `${c.support}%` }} />
              </div>
              <small><b>Pitch:</b> {c.pitch}</small>
              <small><b>Trade-off:</b> {c.risk}</small>
            </div>
          ))}
        </div>
      </WorldAccordion>

      {/* 06 · TAXES & POLITICS */}
      <WorldAccordion
        id="taxes"
        icon="⚖️"
        title="06 · How Taxes & Strategic Rebel Control Work"
        badge="CIVIC RULES"
        open={openSections.has('taxes')}
        onToggle={toggleSection}
      >
        <div className="dd-wd-tax-grid">
          {TAX_AND_POLITICS_GUIDE.map((g) => (
            <article key={g.title} className="dd-wd-panel">
              <h3>{g.title}</h3>
              <ul className="dd-wd-list">
                {g.points.map((pt) => (
                  <li key={pt.slice(0, 22)}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </WorldAccordion>

      {/* 07 · ALL 10 INDIVIDUAL TOWN DOSSIERS */}
      <WorldAccordion
        id="towns"
        icon="🏘️"
        title="07 · Individual Town Dossiers (Full-Row · All 10 Towns)"
        badge={`${visibleTowns.length} SHOWN`}
        open={openSections.has('towns')}
        onToggle={toggleSection}
      >
        <div className="dd-wd-panel-head" style={{ marginBottom: 14 }}>
          <div className="dd-wd-filters">
            {['all', 'Bosses', 'Rebels'].map((f) => (
              <button
                key={f}
                type="button"
                className={filter === f ? 'is-active' : ''}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All 10 Towns' : `${f} (${WORLD_TOWNS_10.filter((t) => t.side === f).length})`}
              </button>
            ))}
          </div>
          <div className="dd-wd-filters">
            <button type="button" onClick={expandAllTowns}>Expand All 10</button>
            <button type="button" onClick={collapseAllTowns}>Collapse All</button>
          </div>
        </div>

        <div className="dd-wd-towns-stack">
          {visibleTowns.map((t) => {
            const open = openSet.has(t.id);
            const isRebel = t.side === 'Rebels';
            return (
              <article
                key={t.id}
                className={`dd-wd-town-card is-fullrow${isRebel ? ' is-rebel' : ' is-boss'}${open ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="dd-wd-town-head is-fullrow"
                  onClick={() => toggleTown(t.id)}
                  aria-expanded={open}
                >
                  <div className="dd-wd-town-title">
                    <span className="dd-wd-town-icon is-lg">{t.icon}</span>
                    <div>
                      <strong className="dd-wd-town-name-lg">{t.name}</strong>
                      <small className="dd-wd-town-sub-lg">{t.subtitle}</small>
                    </div>
                  </div>
                  <div className="dd-wd-town-meta is-wide">
                    <div className="dd-wd-quick-meters">
                      <span>😊 {t.happiness}%</span>
                      <span>💰 {t.wealth}%</span>
                      <span>🧾 {t.taxLoad}%</span>
                    </div>
                    <span className={`dd-wd-side-pill${isRebel ? ' is-rebel' : ''}`}>{t.side}</span>
                    <b className="dd-wd-pop-lg">{t.population.toLocaleString('en-IN')}</b>
                    <span className="dd-wd-toggle-plus">{open ? '−' : '+'}</span>
                  </div>
                </button>

                {open && (
                  <div className="dd-wd-town-body is-fullrow">
                    <div className="dd-wd-body-2col">
                      <div className="dd-wd-kv-box"><b>Climate &amp; Geography</b><span>{t.climate}</span></div>
                      <div className="dd-wd-kv-box"><b>Transport Network</b><span>{t.transport}</span></div>
                      <div className="dd-wd-kv-box"><b>Defence &amp; Command</b><span>{t.defence}</span></div>
                      <div className="dd-wd-kv-box"><b>Signature Production</b><span>{t.produces}</span></div>
                      <div className="dd-wd-kv-box"><b>Inter-Town Sharing &amp; Trade</b><span>{t.sharedWith} <em>({t.trade})</em></span></div>
                      <div className="dd-wd-kv-box"><b>Street Gossip &amp; Humour</b><span>{t.gossip}</span></div>
                    </div>
                    <div className="dd-wd-kv-box is-wide">
                      <b>Politics, Governance &amp; Taxes</b>
                      <span>{t.politics} · <strong>Tax Load {t.taxLoad}%</strong> · <strong>Happiness {t.happiness}%</strong> · <strong>Wealth {t.wealth}%</strong></span>
                    </div>
                    <div className="dd-wd-why is-wide">✦ <b>Why the Commonwealth Needs {t.name}:</b> {t.whyNeeded}</div>

                    {t.id === 'caramel-cove' && (
                      <div
                        style={{
                          marginTop: 14,
                          padding: '16px 18px',
                          borderRadius: 16,
                          background: 'linear-gradient(155deg, rgba(13, 148, 136, 0.2), rgba(15, 23, 42, 0.88))',
                          border: '1.5px solid rgba(45, 212, 191, 0.42)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 14,
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 10.5, fontWeight: 800, color: '#5eead4', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                            ⚓ {CARAMEL_COVE_CANON_REFINEMENTS.title}
                          </div>
                          <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12.2, lineHeight: 1.58, color: '#e2e8f0' }}>
                            {CARAMEL_COVE_CANON_REFINEMENTS.lockPillars.map((p) => <li key={p}>{p}</li>)}
                          </ul>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                          <div style={{ padding: 12, borderRadius: 12, background: 'rgba(0,0,0,0.28)', border: '1px solid rgba(94,234,212,0.22)' }}>
                            <strong style={{ color: '#fde68a', fontSize: 12 }}>🚪 Fourteen Navigation Locks (Proposed Names)</strong>
                            <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: 11.6, lineHeight: 1.55, color: '#cbd5e1' }}>
                              {CARAMEL_COVE_CANON_REFINEMENTS.locksPreview.map((lk) => (
                                <li key={lk.lock}><b>{lk.lock}:</b> {lk.name} <span style={{ color: '#94a3b8' }}>— {lk.note}</span></li>
                              ))}
                            </ul>
                          </div>

                          <div style={{ padding: 12, borderRadius: 12, background: 'rgba(0,0,0,0.28)', border: '1px solid rgba(94,234,212,0.22)' }}>
                            <strong style={{ color: '#fde68a', fontSize: 12 }}>🗼 Lighthouse &amp; Supply Chain</strong>
                            <p style={{ margin: '6px 0', fontSize: 11.6, color: '#99f6e4' }}>
                              <b>Lighthouse:</b> {CARAMEL_COVE_CANON_REFINEMENTS.lighthouseRoles.join(' · ')}
                            </p>
                            <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11.5, lineHeight: 1.5, color: '#cbd5e1' }}>
                              {CARAMEL_COVE_CANON_REFINEMENTS.supplyChain.map((s) => (
                                <li key={s.stage}><b>{s.stage}:</b> {s.detail}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                          <strong style={{ fontSize: 11, color: '#fde68a', marginRight: 4 }}>🎨 Visual Palette:</strong>
                          {CARAMEL_COVE_CANON_REFINEMENTS.visualVocabulary.map((v) => (
                            <span key={v} style={{ fontSize: 10.5, padding: '2px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', color: '#e2e8f0' }}>{v}</span>
                          ))}
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                          <strong style={{ fontSize: 11, color: '#5eead4', marginRight: 4 }}>👥 Everyday Roles:</strong>
                          {CARAMEL_COVE_CANON_REFINEMENTS.communityRoles.map((r) => (
                            <span key={r} style={{ fontSize: 10.5, padding: '2px 8px', borderRadius: 999, background: 'rgba(45,212,191,0.14)', color: '#ccfbf1' }}>{r}</span>
                          ))}
                        </div>

                        <div style={{ padding: '10px 12px', borderRadius: 12, background: 'rgba(250,204,21,0.08)', border: '1px dashed rgba(250,204,21,0.35)' }}>
                          <strong style={{ fontSize: 11.5, color: '#fde047' }}>📌 Three Open Factual Details to Lock Next</strong>
                          <ol style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 11.5, lineHeight: 1.5, color: '#fef3c7' }}>
                            {CARAMEL_COVE_CANON_REFINEMENTS.openQuestions.map((q) => <li key={q}>{q}</li>)}
                          </ol>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </WorldAccordion>

      {/* 08 · TEMPLE OF FACTS · MATERIALS, CLEAN TRANSPORT & ANALOG WONDERS */}
      <WorldAccordion
        id="transport"
        icon="🏛️"
        title="08 · Temple of Facts · Materials, Clean Transport & Analog Wonders"
        badge="TEMPLE OF FACTS"
        open={openSections.has('transport')}
        onToggle={toggleSection}
      >
        <div
          className="dd-wd-wrapup"
          style={{
            marginBottom: 16,
            borderColor: 'rgba(250, 204, 21, 0.55)',
            background: 'linear-gradient(135deg, rgba(120, 53, 15, 0.34), rgba(15, 23, 42, 0.85))',
          }}
        >
          <span>🏛️ TEMPLE OF FACTS · {COMMONWEALTH_MATERIALS_BIBLE.headline.toUpperCase()}</span>
          <p style={{ fontSize: 15, fontWeight: 700, color: '#fde047', margin: '6px 0 8px' }}>
            {COMMONWEALTH_MATERIALS_BIBLE.lockLine}
          </p>
          <p style={{ margin: 0 }}>{COMMONWEALTH_MATERIALS_BIBLE.rationale}</p>
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: 14, color: '#fde68a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          🪵 Five Master Craft Materials (How Everything Is Built Without Steel)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))', gap: 12, marginBottom: 20 }}>
          {COMMONWEALTH_MATERIALS_BIBLE.materials.map((m) => (
            <div
              key={m.id}
              style={{
                padding: '14px 16px',
                borderRadius: 14,
                background: 'rgba(15, 23, 42, 0.78)',
                border: '1px solid rgba(251, 191, 36, 0.28)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 22 }}>{m.icon}</span>
                  <strong style={{ color: '#fef3c7', fontSize: 14 }}>{m.name}</strong>
                </span>
                <span style={{ fontSize: 10.5, fontWeight: 800, color: '#facc15', letterSpacing: '0.08em' }}>#{m.num}</span>
              </div>
              <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 700, marginBottom: 6 }}>{m.source}</div>
              <p style={{ margin: '0 0 8px', fontSize: 12.2, lineHeight: 1.5, color: '#e2e8f0' }}>{m.detail}</p>
              <p style={{ margin: 0, fontSize: 11.6, lineHeight: 1.45, color: '#fde68a' }}>
                <b>Used for:</b> {m.uses}
              </p>
            </div>
          ))}
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: 14, color: '#fde68a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          📐 How Our Two Signature Machines Work (No Steel · No Petrol · No Plastic)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12, marginBottom: 22 }}>
          {COMMONWEALTH_MATERIALS_BIBLE.blueprints.map((bp) => (
            <div
              key={bp.id}
              style={{
                padding: '16px 18px',
                borderRadius: 16,
                background: 'linear-gradient(160deg, rgba(30, 58, 138, 0.25), rgba(15, 23, 42, 0.85))',
                border: '1.5px solid rgba(250, 204, 21, 0.35)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 24 }}>{bp.icon}</span>
                <strong style={{ color: '#fff', fontSize: 14 }}>{bp.title}</strong>
              </div>
              <p style={{ margin: '0 0 10px', fontSize: 12.2, lineHeight: 1.5, color: '#cbd5e1' }}>{bp.summary}</p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.2, lineHeight: 1.65, color: '#fef3c7' }}>
                {bp.parts.map((part) => (
                  <li key={part}>{part}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="dd-wd-wrapup" style={{ marginBottom: 16 }}>
          <span>✦ COMMONWEALTH CLEAN-ENERGY DOCTRINE</span>
          <p>{CLEAN_ENERGY_STANDARD.doctrine}</p>
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: 14, color: '#fde68a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          ⛽ What Powers Every Machine &amp; Aircraft
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: 20 }}>
          {CLEAN_ENERGY_STANDARD.systems.map((sys) => (
            <div
              key={sys.id}
              style={{
                padding: '14px 16px',
                borderRadius: 14,
                background: 'rgba(15, 23, 42, 0.72)',
                border: '1px solid rgba(250, 204, 21, 0.25)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 22 }}>{ENERGY_ICONS[sys.id] || '⚙️'}</span>
                <strong style={{ color: '#fef3c7', fontSize: 13.5 }}>{sys.label}</strong>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.55, color: '#e2e8f0' }}>{sys.power}</p>
            </div>
          ))}
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: 14, color: '#fde68a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          🧭 Six Tiers of Commonwealth Travel
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12, marginBottom: 20 }}>
          {COMMONWEALTH_TRANSPORT_TIERS.map((tier) => (
            <div
              key={tier.id}
              style={{
                padding: '14px 16px',
                borderRadius: 14,
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(148, 163, 184, 0.22)',
              }}
            >
              <div style={{ fontSize: 10.5, fontWeight: 800, color: '#facc15', letterSpacing: '0.08em', marginBottom: 4 }}>
                TIER {String(tier.tier).padStart(2, '0')}
              </div>
              <strong style={{ display: 'block', color: '#fff', fontSize: 13.5, marginBottom: 6 }}>{tier.name}</strong>
              <p style={{ margin: 0, fontSize: 12.2, lineHeight: 1.55, color: '#cbd5e1' }}>{tier.summary}</p>
              {tier.howItRuns && (
                <p style={{ margin: '8px 0 0', fontSize: 11.8, lineHeight: 1.5, color: '#93c5fd' }}>
                  <b>How it runs:</b> {tier.howItRuns}
                </p>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12, marginBottom: 20 }}>
          <div style={{ padding: '14px 16px', borderRadius: 14, background: 'rgba(30, 58, 138, 0.24)', border: '1px solid rgba(96, 165, 250, 0.35)' }}>
            <strong style={{ color: '#93c5fd', fontSize: 13 }}>🏛️ {COMMONWEALTH_TRANSPORT_DYNAMIC.sides.bosses.name}</strong>
            <p style={{ margin: '6px 0 4px', fontSize: 12, color: '#e2e8f0' }}>{COMMONWEALTH_TRANSPORT_DYNAMIC.sides.bosses.wants}</p>
            <small style={{ color: '#bfdbfe', fontStyle: 'italic' }}>“{COMMONWEALTH_TRANSPORT_DYNAMIC.sides.bosses.motto}”</small>
          </div>
          <div style={{ padding: '14px 16px', borderRadius: 14, background: 'rgba(120, 53, 15, 0.24)', border: '1px solid rgba(251, 191, 36, 0.35)' }}>
            <strong style={{ color: '#fde68a', fontSize: 13 }}>🌿 {COMMONWEALTH_TRANSPORT_DYNAMIC.sides.rebels.name}</strong>
            <p style={{ margin: '6px 0 4px', fontSize: 12, color: '#e2e8f0' }}>{COMMONWEALTH_TRANSPORT_DYNAMIC.sides.rebels.wants}</p>
            <small style={{ color: '#fef3c7', fontStyle: 'italic' }}>“{COMMONWEALTH_TRANSPORT_DYNAMIC.sides.rebels.motto}”</small>
          </div>
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: 14, color: '#fde68a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          🗺️ 10-Town Transport &amp; Local Tram Matrix
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, color: '#e2e8f0' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(250, 204, 21, 0.35)', textAlign: 'left', color: '#fde68a' }}>
                <th style={{ padding: '8px 10px' }}>Town</th>
                <th style={{ padding: '8px 10px' }}>Terrain</th>
                <th style={{ padding: '8px 10px' }}>Inter-Town Links</th>
                <th style={{ padding: '8px 10px' }}>Local Transit</th>
                <th style={{ padding: '8px 10px' }}>Tram</th>
              </tr>
            </thead>
            <tbody>
              {TOWN_TRANSPORT_MATRIX.map((row) => (
                <tr key={row.townId} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}>
                  <td style={{ padding: '8px 10px', fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>{row.townName}</td>
                  <td style={{ padding: '8px 10px' }}>{row.terrain}</td>
                  <td style={{ padding: '8px 10px' }}>{row.interTownLinks}</td>
                  <td style={{ padding: '8px 10px' }}>{row.inTownTransport}</td>
                  <td style={{ padding: '8px 10px', whiteSpace: 'nowrap', color: row.localTram === 'yes' ? '#86efac' : '#cbd5e1' }}>
                    {row.localTram === 'yes' ? '✓ ' : '— '}{row.localTramLabel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </WorldAccordion>

      {/* 09 · CLEAN-ENERGY COMMONWEALTH & 5-PILLAR SHARED GRID */}
      <WorldAccordion
        id="energy"
        icon="⚡"
        title="09 · Clean-Energy Commonwealth & 5-Pillar Shared Grid"
        badge="5 PILLARS"
        open={openSections.has('energy')}
        onToggle={toggleSection}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: 18 }}>
          {CLEAN_ENERGY_PILLARS.map((p) => (
            <div key={p.id} style={{ padding: '14px 16px', borderRadius: 14, background: 'rgba(15, 23, 42, 0.78)', border: '1px solid rgba(56, 189, 248, 0.28)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 22 }}>{p.icon}</span>
                <strong style={{ color: '#e0f2fe', fontSize: 13.5 }}>{p.name}</strong>
              </div>
              <div style={{ fontSize: 10.8, color: '#7dd3fc', fontWeight: 700, marginBottom: 6 }}>{p.hubs}</div>
              <p style={{ margin: 0, fontSize: 12, lineHeight: 1.5, color: '#cbd5e1' }}>{p.detail}</p>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {GRID_LAYERS.map((g) => (
            <div key={g.layer} style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(30, 58, 138, 0.22)', border: '1px solid rgba(96, 165, 250, 0.3)' }}>
              <strong style={{ display: 'block', fontSize: 11.5, color: '#93c5fd', marginBottom: 4 }}>{g.layer}</strong>
              <span style={{ fontSize: 12, color: '#e2e8f0', lineHeight: 1.45 }}>{g.detail}</span>
            </div>
          ))}
        </div>
      </WorldAccordion>

      {/* 10 · BEAN-TO-BAR CHOCOLATE ECONOMY, HAPPINESS & ASSEMBLY */}
      <WorldAccordion
        id="economy"
        icon="🍫"
        title="10 · Bean-to-Bar Chocolate Economy, Happiness & Assembly"
        badge="OPERATING MODEL"
        open={openSections.has('economy')}
        onToggle={toggleSection}
      >
        <h3 style={{ margin: '0 0 10px', fontSize: 13.5, color: '#fde68a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          🍫 8-Stage Bean-to-Bar Production Journey
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10, marginBottom: 18 }}>
          {CHOCOLATE_PIPELINE_8.map((st) => (
            <div key={st.step} style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(120, 53, 15, 0.2)', border: '1px solid rgba(251, 191, 36, 0.28)' }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: '#facc15', letterSpacing: '0.08em' }}>STEP {st.step} · {st.town.toUpperCase()}</div>
              <strong style={{ display: 'block', color: '#fff', fontSize: 13, margin: '3px 0' }}>{st.stage}</strong>
              <span style={{ fontSize: 11.8, color: '#fef3c7', lineHeight: 1.45 }}>{st.detail}</span>
            </div>
          ))}
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: 13.5, color: '#fde68a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          📦 Shared Ingredient Network &amp; Product Line
        </h3>
        <div style={{ overflowX: 'auto', marginBottom: 16 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, color: '#e2e8f0' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(250, 204, 21, 0.35)', textAlign: 'left', color: '#fde68a' }}>
                <th style={{ padding: '7px 10px' }}>Ingredient</th>
                <th style={{ padding: '7px 10px' }}>Producing Town</th>
                <th style={{ padding: '7px 10px' }}>Main Destination</th>
              </tr>
            </thead>
            <tbody>
              {INGREDIENT_NETWORK.map((r) => (
                <tr key={r.ingredient} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}>
                  <td style={{ padding: '7px 10px', fontWeight: 700, color: '#fff' }}>{r.ingredient}</td>
                  <td style={{ padding: '7px 10px' }}>{r.origin}</td>
                  <td style={{ padding: '7px 10px', color: '#cbd5e1' }}>{r.destination}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {CHOCOLATE_PRODUCTS.map((cp) => (
            <div key={cp.name} style={{ padding: '8px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(251,191,36,0.22)', fontSize: 12 }}>
              {cp.icon} <strong style={{ color: '#fef3c7' }}>{cp.name}</strong> <span style={{ color: '#94a3b8' }}>— {cp.base}</span>
            </div>
          ))}
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: 13.5, color: '#fde68a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          😊 Six Pillars of Happiness (Why Citizens Thrive)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: 18 }}>
          {SIX_HAPPINESS_PILLARS.map((h) => (
            <div key={h.title} style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(52, 211, 153, 0.28)' }}>
              <strong style={{ display: 'block', color: '#a7f3d0', fontSize: 12.8, marginBottom: 3 }}>{h.icon} {h.title}</strong>
              <span style={{ fontSize: 11.8, color: '#e2e8f0', lineHeight: 1.45 }}>{h.detail}</span>
            </div>
          ))}
        </div>

        <h3 style={{ margin: '0 0 8px', fontSize: 13.5, color: '#fde68a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          🏛️ Commonwealth Assembly &amp; Political Separation Rule
        </h3>
        <p style={{ margin: '0 0 10px', fontSize: 12.2, color: '#fde047', fontWeight: 700 }}>{GOVERNANCE_MODEL.rule}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: 18 }}>
          {GOVERNANCE_MODEL.tiers.map((gt) => (
            <div key={gt.level} style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(15, 23, 42, 0.78)', border: '1px solid rgba(148, 163, 184, 0.24)' }}>
              <strong style={{ display: 'block', color: '#fff', fontSize: 12.8, marginBottom: 4 }}>{gt.level}</strong>
              <span style={{ fontSize: 11.8, color: '#cbd5e1', lineHeight: 1.45 }}>{gt.detail}</span>
            </div>
          ))}
        </div>

        <h3 style={{ margin: '0 0 8px', fontSize: 13.5, color: '#fde68a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          🎭 Supporting Industries &amp; Signature Comedy Hooks (All 10 Towns)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
          {TOWN_EXPANSION_NOTES.map((tn) => (
            <div key={tn.town} style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(148, 163, 184, 0.2)' }}>
              <strong style={{ color: '#fde68a', fontSize: 13 }}>{tn.town}</strong>
              <p style={{ margin: '4px 0', fontSize: 11.6, color: '#e2e8f0' }}><b>Supporting:</b> {tn.supporting}</p>
              <p style={{ margin: 0, fontSize: 11.4, color: '#93c5fd', fontStyle: 'italic' }}>“{tn.funHook}”</p>
            </div>
          ))}
        </div>
      </WorldAccordion>

      {/* 11 · WORLD INCIDENT FRAMEWORK (1 INCIDENT → 5 PRODUCTS) */}
      <WorldAccordion
        id="incidents"
        icon="🧩"
        title="11 · World Incident Framework (1 Incident → 5 Products)"
        badge="CONTENT ENGINE"
        open={openSections.has('incidents')}
        onToggle={toggleSection}
      >
        <IncidentPrismCard />

        <h3 style={{ margin: '18px 0 10px', fontSize: 13.5, color: '#fde68a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          ✨ The Little Wonders of ChocoBrook (Zero-Bloat Collectible Discoveries)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12, marginBottom: 18 }}>
          {LITTLE_WONDERS.map((w) => (
            <article key={w.id} style={{ borderRadius: 14, overflow: 'hidden', background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(250, 204, 21, 0.25)' }}>
              <div style={{ aspectRatio: '3 / 2', overflow: 'hidden', background: '#070e1d' }}>
                <img src={w.image} alt={w.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} loading="lazy" />
              </div>
              <div style={{ padding: '12px 14px' }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: '#7dd3fc', letterSpacing: '0.08em' }}>{w.icon} {w.townName.toUpperCase()} · {w.kind.toUpperCase()}</div>
                <strong style={{ display: 'block', color: '#fff', fontSize: 13.5, margin: '3px 0' }}>{w.title}</strong>
                <p style={{ margin: 0, fontSize: 11.8, lineHeight: 1.48, color: '#cbd5e1' }}>{w.blurb}</p>
              </div>
            </article>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 18 }}>
          {WORLD_INCIDENTS.map((inc) => (
            <article key={inc.id} style={{ padding: '16px 18px', borderRadius: 16, background: 'rgba(15, 23, 42, 0.85)', border: '1.5px solid rgba(250, 204, 21, 0.34)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                <strong style={{ color: '#fff', fontSize: 14.5 }}>{inc.title}</strong>
                <span style={{ fontSize: 10.5, fontWeight: 800, padding: '2px 9px', borderRadius: 999, background: 'rgba(250, 204, 21, 0.18)', color: '#fde047', textTransform: 'uppercase' }}>
                  {inc.townName} · {inc.status}
                </span>
              </div>
              <p style={{ margin: '0 0 8px', fontSize: 12.2, color: '#cbd5e1' }}>
                <b>Cause:</b> {inc.cause} · <b>Linked Towns:</b> {inc.relatedTowns.join(', ')}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10, fontSize: 11.2 }}>
                <span style={{ padding: '3px 9px', borderRadius: 8, background: 'rgba(56,189,248,0.14)', color: '#7dd3fc' }}>⚡ {inc.impacts.energy}</span>
                <span style={{ padding: '3px 9px', borderRadius: 8, background: 'rgba(250,204,21,0.14)', color: '#fde68a' }}>💰 {inc.impacts.economy}</span>
                <span style={{ padding: '3px 9px', borderRadius: 8, background: 'rgba(244,114,182,0.14)', color: '#f9a8d4' }}>⚖️ {inc.impacts.politics}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8, fontSize: 11.6 }}>
                <div style={{ padding: 9, borderRadius: 10, background: 'rgba(255,255,255,0.05)' }}><b style={{ color: '#86efac' }}>Town Anecdotes</b><div style={{ color: '#e2e8f0', marginTop: 2 }}>{inc.formats.anecdote}</div></div>
                <div style={{ padding: 9, borderRadius: 10, background: 'rgba(255,255,255,0.05)' }}><b style={{ color: '#fde047' }}>Town Duos</b><div style={{ color: '#e2e8f0', marginTop: 2 }}>{inc.formats.duo}</div></div>
                <div style={{ padding: 9, borderRadius: 10, background: 'rgba(255,255,255,0.05)' }}><b style={{ color: '#93c5fd' }}>Town Sparks</b><div style={{ color: '#e2e8f0', marginTop: 2 }}>{inc.formats.spark}</div></div>
                <div style={{ padding: 9, borderRadius: 10, background: 'rgba(255,255,255,0.05)' }}><b style={{ color: '#f9a8d4' }}>Town Airwaves</b><div style={{ color: '#e2e8f0', marginTop: 2 }}>{inc.formats.airwaves}</div></div>
                <div style={{ padding: 9, borderRadius: 10, background: 'rgba(255,255,255,0.05)' }}><b style={{ color: '#fdba74' }}>Town Mysteries</b><div style={{ color: '#e2e8f0', marginTop: 2 }}>{inc.formats.mystery}</div></div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(250, 204, 21, 0.08)', border: '1px dashed rgba(250, 204, 21, 0.4)', marginBottom: 16, fontSize: 12, color: '#fef3c7', lineHeight: 1.55 }}>
          <strong style={{ color: '#fde047' }}>🔍 Town Mysteries 3×3×3 Rules:</strong> {MYSTERY_BRANCHING_RULES.stages} · {MYSTERY_BRANCHING_RULES.antiGamingRule} · {MYSTERY_BRANCHING_RULES.pricingRule}
        </div>

        <h3 style={{ margin: '0 0 8px', fontSize: 13.5, color: '#fde68a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          🗓️ Solo-Developer Release Rhythm
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, color: '#e2e8f0' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(250, 204, 21, 0.35)', textAlign: 'left', color: '#fde68a' }}>
                <th style={{ padding: '7px 10px' }}>Product</th>
                <th style={{ padding: '7px 10px' }}>Price</th>
                <th style={{ padding: '7px 10px' }}>Production Approach</th>
                <th style={{ padding: '7px 10px' }}>Suggested Rhythm</th>
              </tr>
            </thead>
            <tbody>
              {SOLO_RELEASE_RHYTHM.map((r) => (
                <tr key={r.product} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}>
                  <td style={{ padding: '7px 10px', fontWeight: 700, color: '#fff' }}>{r.product}</td>
                  <td style={{ padding: '7px 10px', color: '#fde047', fontWeight: 700 }}>{r.price}</td>
                  <td style={{ padding: '7px 10px' }}>{r.approach}</td>
                  <td style={{ padding: '7px 10px', color: '#86efac', fontWeight: 700 }}>{r.rhythm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </WorldAccordion>

      {/* 12 · WORLD WRAP-UP */}
      <WorldAccordion
        id="wrapup"
        icon="💛"
        title="12 · Wrap-Up · How the Entire World Beats as One Heart"
        badge="ENDING"
        open={openSections.has('wrapup')}
        onToggle={toggleSection}
      >
        <div className="dd-wd-wrapup">
          <span>✦ HOW ALL TEN VALLEYS WORK TOGETHER</span>
          <p>{WORLD_WRAP_UP}</p>
        </div>
      </WorldAccordion>
    </div>
  );
}
