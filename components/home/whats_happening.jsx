'use client';
/* ============================================================
   TOFFEETOWNS · components/home/whats_happening.jsx
   "WHAT'S HAPPENING IN CHOCOBROOK" — single unified framed
   container right below the Home Hero:
   - Clean 5 Tabs (no coin/image badges):
       Town Anecdotes | Town Bytes | Town Faction | Town Airwaves | Town Twist
   - Unified 500px-tall 65% / 35% showcase connected inside one frame
   - Left 65%: 100% PURE, UNSHRUNK, FULL-HEIGHT artwork (no text bar!)
   - Right 35%: Two clean views:
       • List view: pick any row to preview its full image on the left
       • Detail view: opened on arrow click, shows title, synopsis,
         featured cast & highlights + green "← Back to List" button!
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';
import { TOWN_CATALOG_10 } from '@/content/town-catalog-10';
import { TUESDAY_CAME_TWICE } from '@/content/episodes/tuesday-came-twice';
import { MISSING_PECANS_LOCK_TWO } from '@/content/episodes/missing-pecans-lock-two';
import { CARAMEL_COVE_COUNCIL_CAPERS, getFactionTagline } from '@/content/faction-eclair-square';

const TABS = [
  { id: 'anecdotes', label: 'Town Anecdotes', color: '#16a34a', href: '/town-anecdotes', perk: 'Daily 3-scene hook + Street Riddle or Rumour Quiz' },
  { id: 'bytes', label: 'Town Duos', color: '#2563eb', href: '/town-bytes', perk: 'Hero Duo dossier, gear sketches & Backpack Game' },
  { id: 'faction', label: 'Town Faction', color: '#db2777', href: '/town-faction', perk: 'Bosses vs. Rebels story + 3-clause Tie-Breaker Vote' },
  { id: 'airwaves', label: 'Town Airwaves', color: '#ea580c', href: '/town-playhouse?townId=caramel-cove', perk: 'Full illustrated episode with novel-style dialogues' },
  { id: 'twist', label: 'Town Twist', color: '#7c3aed', href: '/town-puzzles', perk: '3-stage interactive scenario mystery & ally choice' },
];

const TOWN_IMAGES = {
  'caramel-cove': '/images/toffeetowns/commonwealth/caramel-cove.webp',
  'eclairs-square': '/images/toffeetowns/commonwealth/eclairs-square.webp',
  'banoffee-valley': '/images/toffeetowns/commonwealth/banoffee-valley.webp',
  'cocoa-canyon': '/images/toffeetowns/commonwealth/cocoa-canyon.webp',
  'peppermint-peaks': '/images/toffeetowns/commonwealth/peppermint-peaks.webp',
  'brownie-crossroads': '/images/toffeetowns/commonwealth/brownie-crossroads.webp',
  'butterscotch-bay': '/images/toffeetowns/commonwealth/butterscotch-bay.webp',
  'nougat-node': '/images/toffeetowns/commonwealth/nougat-node.webp',
  'peanut-butter-falls': '/images/toffeetowns/commonwealth/peanut-butter-falls.webp',
  'pistachio-pines': '/images/toffeetowns/commonwealth/pistachio-pines.webp',
};

function getItemsForTab(tabId) {
  if (tabId === 'anecdotes') {
    return TOWN_CATALOG_10.slice(0, 6).map((t) => ({
      id: `an-${t.townId}`,
      townName: t.townName,
      heroDuo: t.heroDuo,
      side: t.side,
      title: `${t.townName} Morning Dispatch`,
      synopsis: `Daily neighbourhood hook from ${t.townName} featuring ${t.heroDuo}. Step into the square, catch the morning buzz, and vote in today’s riddle or rumour poll.`,
      image: TOWN_IMAGES[t.townId] || '/images/toffeetowns/commonwealth/caramel-cove.webp',
      href: '/town-anecdotes',
    }));
  }
  if (tabId === 'airwaves') {
    const premiere = {
      id: TUESDAY_CAME_TWICE.id,
      townName: TUESDAY_CAME_TWICE.townName,
      heroDuo: TUESDAY_CAME_TWICE.starring.join(' · '),
      side: 'Premiere Episode',
      title: TUESDAY_CAME_TWICE.title,
      synopsis: `${TUESDAY_CAME_TWICE.synopsisPara1} ${TUESDAY_CAME_TWICE.synopsisPara2}`,
      image: TUESDAY_CAME_TWICE.poster,
      href: '/town-playhouse?townId=caramel-cove&fileId=gossip#tuesday-came-twice',
    };
    const pecans = {
      id: MISSING_PECANS_LOCK_TWO.id,
      townName: MISSING_PECANS_LOCK_TWO.townName,
      heroDuo: MISSING_PECANS_LOCK_TWO.starring.join(' · '),
      side: 'Case 01 · Trade Files',
      title: MISSING_PECANS_LOCK_TWO.title,
      synopsis: `${MISSING_PECANS_LOCK_TWO.synopsisPara1} ${MISSING_PECANS_LOCK_TWO.synopsisPara2}`,
      image: MISSING_PECANS_LOCK_TWO.poster,
      href: `/town-playhouse?townId=caramel-cove&fileId=trade#${MISSING_PECANS_LOCK_TWO.id}`,
    };
    const rest = TOWN_CATALOG_10.slice(1, 5).map((t) => ({
      id: `aw-${t.townId}`,
      townName: t.townName,
      heroDuo: t.heroDuo,
      side: t.side,
      title: t.airwaves.title,
      synopsis: t.airwaves.synopsis,
      image: TOWN_IMAGES[t.townId] || '/images/toffeetowns/commonwealth/caramel-cove.webp',
      href: `/town-playhouse?townId=${t.townId}`,
    }));
    return [premiere, pecans, ...rest];
  }
  if (tabId === 'faction') {
    const capers = {
      id: CARAMEL_COVE_COUNCIL_CAPERS.id,
      townName: CARAMEL_COVE_COUNCIL_CAPERS.townName,
      heroDuo: 'Caramelia Salt · Captain Winston · Sir Goldwhistle · Julie Frost (Press)',
      side: getFactionTagline(),
      title: 'The Caramel Cove Council Capers',
      synopsis: CARAMEL_COVE_COUNCIL_CAPERS.hook,
      image: CARAMEL_COVE_COUNCIL_CAPERS.image,
      href: '/town-faction?file=caramel-cove-council-capers',
    };
    const FACTION_CAST = {
      'eclairs-square': 'High Mayor Pompelmoose · Mastermind Whiskerton · Fisherman Whimsley',
      'banoffee-valley': 'Valley Mayor · Rebels Envoy · Harbour & Sky Press',
      'cocoa-canyon': 'Canyon Head · Roasters Guild Rep · Gazette Reporter',
      'peppermint-peaks': 'Alpine Warden · Summit Rep · Town Reporter',
      'brownie-crossroads': 'Crossroads Elder · Rebels Delegate · Local Press',
    };
    const rest = TOWN_CATALOG_10.slice(1, 6).map((t) => ({
      id: `faction-${t.townId}`,
      townName: t.townName,
      heroDuo: FACTION_CAST[t.townId] || 'Town Mayor · Rebels Rep · Town Reporter',
      side: t.side,
      title: t.faction.title,
      synopsis: t.faction.synopsis,
      image:
        t.townId === 'eclairs-square'
          ? '/images/toffeetowns/commonwealth/world-dossier-politics.jpg'
          : TOWN_IMAGES[t.townId] || '/images/toffeetowns/commonwealth/caramel-cove.webp',
      href: '/town-faction',
    }));
    return [capers, ...rest];
  }
  const key = tabId === 'bytes' ? 'bytes' : 'twist';
  const hrefBase = tabId === 'bytes' ? '/town-bytes' : '/town-puzzles';
  return TOWN_CATALOG_10.slice(0, 6).map((t) => ({
    id: `${tabId}-${t.townId}`,
    townName: t.townName,
    heroDuo: t.heroDuo,
    side: t.side,
    title: t[key].title,
    synopsis: t[key].synopsis,
    image: TOWN_IMAGES[t.townId] || '/images/toffeetowns/commonwealth/caramel-cove.webp',
    href: hrefBase,
  }));
}

export default function WhatsHappeningChocobrook() {
  const [activeTabId, setActiveTabId] = useState('bytes');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'detail'

  const activeTab = TABS.find((t) => t.id === activeTabId) || TABS[0];
  const items = getItemsForTab(activeTabId);
  const current = items[selectedIdx] || items[0];

  const handleTabClick = (id) => {
    setActiveTabId(id);
    setSelectedIdx(0);
    setViewMode('list');
  };

  const handleSelectRow = (idx, openDetail = false) => {
    setSelectedIdx(idx);
    if (openDetail) setViewMode('detail');
  };

  return (
    <section className="tt-whc-outer" aria-label="What's Happening in ChocoBrook">
      {/* Clean full-width heading + 2-line description (zero cramped wrapping!) */}
      <div className="tt-whc-intro">
        <span className="ch-sec-tag">✦ Live Commonwealth Spotlight</span>
        <h2>What’s Happening in <em>ChocoBrook</em></h2>
        <p>
          From humming electric trams and harbour radio whispers to cheeky capital mix-ups, something delightful is always brewing across all ten towns of ChocoBrook.
          Choose a doorway below, enjoy the full artwork, and tap any story’s arrow to uncover the surprise waiting inside!
        </p>
      </div>

      {/* Golden-framed container starts directly with the 5 evenly spaced tabs */}
      <div className="tt-whc-frame">
        <div className="tt-whc-tabs-bar" role="tablist" aria-label="ToffeeTowns product tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTabId === tab.id}
              className={`tt-whc-tab${activeTabId === tab.id ? ' is-active' : ''}`}
              style={{ '--whc-c': tab.color }}
              onClick={() => handleTabClick(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Connected 500px-Tall 65% Pure Image / 35% List↔Detail Pane */}
        <div className="tt-whc-connected">
        <div className="tt-whc-pane-left" style={{ '--whc-c': activeTab.color }}>
          <div className="tt-whc-img-box is-full-art">
            <img key={current.image} src={current.image} alt={`${current.townName} — ${current.title}`} />
          </div>
        </div>

        <aside className="tt-whc-pane-right">
          {viewMode === 'list' ? (
            <>
              <div className="tt-whc-list" role="listbox" aria-label={`${activeTab.label} stories`}>
                {items.map((item, idx) => {
                  const isSelected = idx === selectedIdx;
                  return (
                    <div
                      key={item.id}
                      role="option"
                      tabIndex={0}
                      aria-selected={isSelected}
                      className={`tt-whc-row${isSelected ? ' is-selected' : ''}`}
                      style={{ '--whc-c': activeTab.color }}
                      onClick={() => handleSelectRow(idx, true)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectRow(idx, true);
                        }
                      }}
                    >
                      <span className="tt-whc-row-num">{String(idx + 1).padStart(2, '0')}</span>
                      <div className="tt-whc-row-copy">
                        <small>{item.townName}</small>
                        <strong>{item.title}</strong>
                      </div>
                      <button
                        type="button"
                        className="tt-whc-row-arrow-btn"
                        aria-label={`Read details for ${item.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectRow(idx, true);
                        }}
                      >
                        ›
                      </button>
                    </div>
                  );
                })}
              </div>
              <Link
                href={current.href || activeTab.href}
                className="tt-whc-open-btn"
                style={{ background: activeTab.color }}
              >
                Open {activeTab.label} →
              </Link>
            </>
          ) : (
            <div className="tt-whc-detail" style={{ '--whc-c': activeTab.color }}>
              <div className="tt-whc-detail-top">
                <button
                  type="button"
                  className="tt-ctrl-btn is-back tt-whc-back-btn"
                  onClick={() => setViewMode('list')}
                >
                  ← Back
                </button>
                <span className="tt-whc-town-pill" style={{ background: activeTab.color }}>
                  {current.townName}
                </span>
              </div>

              <div className="tt-whc-detail-body">
                <h3>{current.title}</h3>
                <p className="tt-whc-detail-syn">{current.synopsis}</p>
                <div className="tt-whc-detail-meta">
                  <div>
                    <small>Featured Cast</small>
                    <strong>{current.heroDuo}</strong>
                  </div>
                  <div>
                    <small>What’s Inside</small>
                    <strong>{activeTab.perk}</strong>
                  </div>
                  <div>
                    <small>Commonwealth Side</small>
                    <strong>{current.side}</strong>
                  </div>
                </div>
              </div>

              <Link
                href={current.href || activeTab.href}
                className="tt-whc-open-btn"
                style={{ background: activeTab.color }}
              >
                Open {activeTab.label} →
              </Link>
            </div>
          )}
        </aside>
        </div>
      </div>
    </section>
  );
}
