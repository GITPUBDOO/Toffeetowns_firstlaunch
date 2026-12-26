'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/TownBytesPage.jsx
   Dedicated Town Bytes product page (list 50 / launch 35 coins):
   - Full-viewport TownPageHero
   - Hero Duo cards with Share button & direct 99.5dvh × 90vw launch
   - Standardized 99.5dvh × 90vw portal modal with default
     ← Back · ❚❚ Pause · Exit ✕ buttons
   - 3 subpages:
     1) 7-Card Hero Dossier (portrait + stats + habit/gear cards)
     2) "Pack Their Backpack" Mini-Game (+35 LP)
     3) Collector Card & Rewards (+25 LP = 60 LP total, ZERO free coins)
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';
import TownPageHero from '@/components/towns/TownPageHero';
import PauseCardModal from '@/components/towns/PauseCardModal';
import TravellersTalk from '@/components/towns/TravellersTalk';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import TownFilterDropdown from '@/components/towns/town_filter_dropdown';
import ChoiceStageShell from '@/components/games/ChoiceStageShell';
import { TOWN_DUOS_STORIES, getTownDuoStoryByHero } from '@/content/caramel-cove-town-duos';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';

const BYTE_COST = 50;
const LIST_PRICE = 50;

const BACKPACK_ITEMS = [
  { id: 'rope', label: 'Braided Scout Rope', icon: '🪢', correct: true },
  { id: 'compass', label: 'Brass Canal Compass', icon: '🧭', correct: true },
  { id: 'beacon', label: 'Pocket Signal Radio', icon: '📻', correct: true },
  { id: 'anvil', label: 'Giant Iron Anvil', icon: '⚒️', correct: false },
  { id: 'sofa', label: 'Velvet Armchair', icon: '🛋️', correct: false },
  { id: 'snowglobe', label: 'Heavy Glass Snowglobe', icon: '🔮', correct: false },
];

const HERO_DUOS = [
  {
    id: 'harbour-scouts',
    townName: 'Caramel Cove',
    title: 'Pipkin & Bella · Harbour Scout Duo',
    subtitle: '7-Card Dossier · Portraits, Gear, Habits & Secret Map',
    image: '/images/caramel-cove/starcast/pipkin-nutterby.webp',
    partnerImage: '/images/caramel-cove/starcast/bella-daisy.webp',
    cards: [
      { title: '01 · Pipkin’s Harbour Knot', note: 'Never leaves the pier without tying a double butterfly knot on his bootlace.' },
      { title: '02 · Bella’s Signal Lamp', note: 'Flashes two short electric blinks to warn upstream tugs before fog rolls in.' },
      { title: '03 · Favourite Morning Treat', note: 'Shared warm sea-salt caramel toast right behind Lock Four.' },
      { title: '04 · Secret Shortcut', note: 'Three mossy stone steps behind the bakery garden save five minutes.' },
      { title: '05 · Brass Canal Compass', note: 'Always points slightly toward the cinnamon oven when hungry!' },
      { title: '06 · Rainy-Day Habit', note: 'Sketching goofy portraits of crossing ducks in a pocket notebook.' },
      { title: '07 · Rescue Motto', note: '“Steady line, bright signal, laugh after the pies are safe!”' },
    ],
    stats: [
      { label: 'Bravery', value: 92, color: '#e6534a' },
      { label: 'Craft & Gear', value: 88, color: '#2563eb' },
      { label: 'Mischief', value: 76, color: '#ec4899' },
      { label: 'Teamwork', value: 96, color: '#16a34a' },
    ],
  },
];

export default function TownBytesPage() {
  const balance = useCoinStore((s) => s.balance);
  const unlocked = useCoinStore((s) => s.unlocked);
  const unlockOnce = useCoinStore((s) => s.unlockOnce);
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const greetingName = isRegistered && userName ? userName : 'Traveller';

  const [townFilter, setTownFilter] = useState('all');
  const [activeDuo, setActiveDuo] = useState(null);
  const [tab, setTab] = useState('dossier'); // 'dossier' | 'game' | 'rewards'
  const [cardIdx, setCardIdx] = useState(0);
  const [pickedGear, setPickedGear] = useState([]);
  const [paused, setPaused] = useState(false);
  const [notice, setNotice] = useState('');

  const openDuo = (heroKey) => {
    const story = getTownDuoStoryByHero(heroKey);
    setNotice('');
    if (!unlocked.includes(`bytes:${story.id}`)) {
      const res = unlockOnce(`bytes:${story.id}`, BYTE_COST, `Town Duos · ${story.title}`);
      if (!res.ok) {
        setNotice(`“${story.title}” costs ${BYTE_COST} Cocoa Coins, ${greetingName}. Your purse holds ${balance}.`);
        return;
      }
    }
    setActiveDuo(story);
    setTab('dossier');
    setCardIdx(0);
    setPickedGear([]);
    setPaused(false);
  };

  const toggleGear = (id) => {
    setPickedGear((cur) => {
      if (cur.includes(id)) return cur.filter((x) => x !== id);
      if (cur.length >= 3) return cur;
      return [...cur, id];
    });
  };

  const correctPicks = pickedGear.filter((id) => BACKPACK_ITEMS.find((b) => b.id === id)?.correct).length;
  const gameWon = pickedGear.length === 3 && correctPicks === 3;
  const totalLP = (cardIdx >= 2 ? 25 : 10) + (gameWon ? 35 : 0);

  const handleBack = () => {
    if (tab === 'rewards') setTab('game');
    else if (tab === 'game') setTab('dossier');
    else setActiveDuo(null);
  };

  const UPCOMING_DUOS = [
    { townId: 'eclairs-square', town: 'Éclair Square', duo: 'Dinku Tinkerwell & Nella Nudgepot', title: 'Dinku’s Pockets & Nella’s Sketchbook', img: '/images/toffeetowns/commonwealth/eclairs-square.webp', c: '#7c3aed' },
    { townId: 'banoffee-valley', town: 'Banoffee Valley', duo: 'Hugo Glass & Pippa Bolt', title: 'Windmill Wrenches & Glider Wings', img: '/images/banoffee-valley/starcast/pippa-bolt.webp', c: '#e6534a' },
    { townId: 'cocoa-canyon', town: 'Cocoa Canyon', duo: 'Milo Spark & Tiya Bright', title: 'Town Radio & Terraced Plantations', img: '/images/cocoa-canyon/starcast/milo-spark.webp', c: '#16a34a' },
  ];

  const featuredDuo = HERO_DUOS[0];
  const showCaramel = townFilter === 'all' || townFilter === 'caramel-cove';
  const visibleUpcoming = townFilter === 'all'
    ? UPCOMING_DUOS
    : UPCOMING_DUOS.filter((u) => u.townId === townFilter);
  const ownedFeatured = unlocked.includes(`bytes:${featuredDuo.id}`);

  const heroSpotlights = [
    {
      key: 'pipkin',
      story: TOWN_DUOS_STORIES[0],
      name: 'Pipkin Nutterby',
      role: 'Harbour Knot Specialist · Caramel Cove',
      color: '#2563eb',
      image: featuredDuo.image,
      flip: false,
      bio: 'Featured story: “The Parade Nobody Had Planned” — a sunny canal walk turns sideways when Pipkin meets an explorer-hatted duck, a wiggly dog named Buttons, and a very stubborn ribbon!',
      traits: ['🦆 12 Illustrated Scenes', '🪢 Harbour Knots', '😂 9.3 / 10 Comedy'],
      stats: [
        { label: 'Bravery', value: 92, color: '#e6534a' },
        { label: 'Craft & Gear', value: 88, color: '#2563eb' },
        { label: 'Mischief', value: 76, color: '#ec4899' },
        { label: 'Teamwork', value: 96, color: '#16a34a' },
      ],
    },
    {
      key: 'bella',
      story: TOWN_DUOS_STORIES[1],
      name: 'Bella Daisy',
      role: 'Signal & Shortcut Navigator · Caramel Cove',
      color: '#d97706',
      image: featuredDuo.partnerImage,
      flip: true,
      bio: 'Featured story: “The Flowers That Went Missing” — two knowing bluebirds lead Bella along a pink petal trail to uncover a cheeky squirrel’s very flowery secret!',
      traits: ['🌼 12 Illustrated Scenes', '🐦 Meadow Mystery', '💛 9.1 / 10 Charm'],
      stats: [
        { label: 'Navigation', value: 95, color: '#d97706' },
        { label: 'Curiosity', value: 94, color: '#7c3aed' },
        { label: 'Wit', value: 90, color: '#0d9488' },
        { label: 'Teamwork', value: 96, color: '#16a34a' },
      ],
    },
  ];

  return (
    <main className="tt-an-page">
      <TownPageHero
        eyebrow="Town Duos · Hero Duo Spotlights"
        title="Peek Inside Their"
        accent="Scout Backpacks."
        description={`Meet Caramel Cove’s fearless Hero Duo, ${greetingName}! Give each hero the spotlight, peek inside their electric signal gear and secret shortcuts, and play the Backpack Mini-Game for ${BYTE_COST} Cocoa Coins.`}
        image="/images/toffeetowns/commonwealth/caramel-cove-canal.jpg"
      />

      <div className="tt-an-wrap">
        <TownFilterDropdown
          id="duos-town-filter"
          value={townFilter}
          onChange={setTownFilter}
          liveTownIds={['caramel-cove']}
          heading="Browse Hero Duos by"
          accent="Town"
          hint="Filter between Caramel Cove’s live Hero Duo and upcoming Commonwealth town duos."
        />

        {notice && (
          <div className="pz-notice" role="status">
            {notice} <Link href="/town-treasury">Want to Recharge? →</Link>
          </div>
        )}

        {showCaramel && (
          <div className="tt-duo-stack">
            {heroSpotlights.map((h) => (
              <article
                key={h.key}
                className={`tt-duo-hero${h.flip ? ' is-flip' : ''}`}
                style={{ '--duo-c': h.color }}
              >
                <div className="tt-duo-media">
                  <div className="tt-duo-frame">
                    <img src={h.image} alt={h.name} />
                  </div>
                </div>
                <div className="tt-duo-copy">
                  <div className="tt-card-kicker-row">
                    <span className="tt-ph-file-kicker"><i></i> {featuredDuo.townName} · Town Duos</span>
                    <ShareLinkButton url={`/town-bytes?hero=${h.key}`} title={`${h.name} — Caramel Cove Hero`} compact />
                  </div>
                  <h3>{h.name}</h3>
                  <span className="tt-duo-role">{h.role}</span>
                  <p>{h.bio}</p>
                  <div className="tt-duo-traits">
                    {h.traits.map((tr) => <span key={tr}>{tr}</span>)}
                  </div>
                  <div className="tt-tb-stats">
                    {h.stats.map((st) => (
                      <div key={st.label}>
                        <small>{st.label}</small>
                        <strong style={{ color: st.color }}>{st.value}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="tt-tb-actions">
                    <span className="tt-an-cost-pill">{unlocked.includes(`bytes:${h.story.id}`) ? '✓ Unlocked' : `${BYTE_COST} Cocoa Coins`}</span>
                    <button type="button" className="tt-ph-btn-watch" onClick={() => openDuo(h.key)}>
                      {unlocked.includes(`bytes:${h.story.id}`) ? 'Read Story →' : `Unlock Story · ${BYTE_COST} Coins →`}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {visibleUpcoming.length > 0 && (
          <div className="tt-duo-upcoming-grid">
            {visibleUpcoming.map((u) => (
              <article key={u.town} className="tt-duo-mini" style={{ '--tb-c': u.c }}>
                <img src={u.img} alt={u.town} loading="lazy" />
                <div>
                  <div className="tt-duo-mini-head">
                    <small>{u.town} · Coming Soon</small>
                    <ShareLinkButton url={`/town-bytes?town=${u.townId}`} title={`${u.duo} — ${u.town}`} compact />
                  </div>
                  <strong>{u.duo}</strong>
                  <span>{u.title}</span>
                </div>
              </article>
            ))}
          </div>
        )}

        {!showCaramel && visibleUpcoming.length === 0 && (
          <p className="tt-an-empty">
            This town’s Hero Duo is still packing their scout backpacks! Pick <strong>All 10 Towns</strong> or <strong>Caramel Cove</strong> to explore live spotlights.
          </p>
        )}

        <TravellersTalk topic="bytes" start={0} />
        <ProductShowcaseBand productId="bytes" />

        <aside className="tt-coin-policy-note">
          <strong>🪙 Quick Coin Policy:</strong> Town Duos unlock immediately for <strong>{BYTE_COST} Cocoa Coins</strong> (list {LIST_PRICE}). Unlocks are final &amp; non-refundable. Track all entries in <Link href="/profile#wallet">My Passport → Coin Ledger</Link>.
        </aside>
      </div>

      {/* STANDARDIZED 99.5dvh × 90vw TOWN DUOS THEATRE (reuses ChoiceStageShell) */}
      <ChoiceStageShell
        open={Boolean(activeDuo)}
        eyebrow={activeDuo ? `${activeDuo.townName} · Town Duos · Hero Spotlight` : ''}
        title={activeDuo?.title || ''}
        activeTab={tab}
        onTabChange={setTab}
        onBack={handleBack}
        onPause={tab !== 'rewards' ? () => setPaused(true) : undefined}
        onExit={() => setActiveDuo(null)}
        tabs={
          activeDuo
            ? [
              { id: 'dossier', label: '🎒 Hero Spotlight' },
              { id: 'game', label: `🎮 Backpack Game ${gameWon ? '✓' : '(+35 LP)'}` },
              { id: 'rewards', label: `🃏 Card & ${totalLP} LP` },
            ]
            : []
        }
      >
        {activeDuo && tab === 'dossier' && (
          <div className="tt-an-90-body">
            <div className="tt-an-90-media">
              <img
                src={activeDuo.scenes[cardIdx].image}
                alt={activeDuo.scenes[cardIdx].title}
              />
              <span className="tt-an-spot-badge">Scene {cardIdx + 1} of {activeDuo.scenes.length} · {activeDuo.townName}</span>
              <div className="tt-an-90-nav">
                <button type="button" onClick={() => setCardIdx((i) => (i - 1 + activeDuo.scenes.length) % activeDuo.scenes.length)}>‹ Prev</button>
                <div className="tt-an-90-dots">
                  {activeDuo.scenes.map((s, i) => (
                    <button key={s.num} type="button" className={i === cardIdx ? 'is-active' : ''} onClick={() => setCardIdx(i)}>
                      {String(s.num).padStart(2, '0')}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setCardIdx((i) => (i + 1) % activeDuo.scenes.length)}>Next ›</button>
              </div>
            </div>
            <div className="tt-an-90-copy">
              <div className="tt-an-game-box">
                <span className="tt-ph-file-kicker"><i></i> {activeDuo.heroName} · Scene {cardIdx + 1} of {activeDuo.scenes.length}</span>
                <h4>{activeDuo.scenes[cardIdx].title}</h4>
                <p className="tt-an-clue">{activeDuo.scenes[cardIdx].text}</p>
              </div>
              <button type="button" className="tt-an-goto-btn" onClick={() => setTab('game')}>
                Play “Pack Their Backpack” (+35 LP) →
              </button>
            </div>
          </div>
        )}

        {activeDuo && tab === 'game' && (
          <div className="tt-an-90-body">
            <div className="tt-an-90-media">
              <img src={activeDuo.coverImage} alt="Backpack mission" />
              <span className="tt-an-spot-badge">🎮 Pick Exactly 3 Rescue Items</span>
            </div>
            <div className="tt-an-90-copy">
              <div className="tt-an-game-box">
                <span className="tt-ph-file-kicker"><i></i> Pack Their Backpack · {pickedGear.length} / 3 Picked</span>
                <h4>Which 3 items belong in the scout bag, {greetingName}?</h4>
                <div className="tt-gear-grid">
                  {BACKPACK_ITEMS.map((item) => {
                    const sel = pickedGear.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`tt-gear-tile${sel ? (item.correct ? ' is-right' : ' is-wrong') : ''}`}
                        onClick={() => toggleGear(item.id)}
                      >
                        <span>{item.icon}</span>
                        <strong>{item.label}</strong>
                      </button>
                    );
                  })}
                </div>
                {pickedGear.length === 3 && (
                  <div className={`tt-an-game-reply${gameWon ? ' is-right' : ' is-try'}`}>
                    <strong>{gameWon ? '🎉 Perfect Pack! +35 Legacy Points!' : `😄 Almost! ${correctPicks}/3 right — swap out the silly ones!`}</strong>
                  </div>
                )}
              </div>
              <button type="button" className="tt-an-goto-btn is-green" onClick={() => setTab('rewards')}>
                Claim Holographic Card &amp; {totalLP} LP →
              </button>
            </div>
          </div>
        )}

        {activeDuo && tab === 'rewards' && (
          <div className="tt-an-90-body">
            <div className="tt-an-reward-hero">
              <span className="tt-an-reward-medal">🃏</span>
              <small>COLLECTOR BYTE PACK SCORE</small>
              <strong>{totalLP} / 60 LP</strong>
              <p>{gameWon ? `Splendid, ${greetingName}! Your Holographic Scout Duo Card is stamped!` : `Pack all 3 right rescue items to unlock the full 60 LP bonus!`}</p>
              <div className="tt-an-reward-treats">
                <span>✦ Holographic Scout Card</span>
                <span>🍬 Honey-Caramel Drops</span>
              </div>
            </div>
            <div className="tt-an-90-copy">
              <div className="tt-an-checklist">
                <div className="tt-an-check-row is-done">
                  <span>✅</span>
                  <div><strong>Hero Spotlight Explored</strong><small>Up to +25 LP earned as you flip moments</small></div>
                </div>
                <div className={`tt-an-check-row${gameWon ? ' is-done' : ''}`}>
                  <span>{gameWon ? '✅' : '⬜'}</span>
                  <div><strong>Backpack Mini-Game</strong><small>{gameWon ? '+35 LP earned!' : 'Pick the 3 real rescue items for +35 LP'}</small></div>
                  {!gameWon && <button type="button" onClick={() => setTab('game')}>Play →</button>}
                </div>
              </div>
              <Link href="/profile" className="tt-an-goto-btn is-blue" onClick={() => setActiveDuo(null)}>
                View in My Passport →
              </Link>
            </div>
          </div>
        )}
      </ChoiceStageShell>

      {paused && activeDuo && (
        <PauseCardModal
          title={activeDuo.title}
          subtitle={`Take a quick breather, ${greetingName}! Your hero spotlight & backpack picks are waiting right here.`}
          progressLabel={`Tab: ${tab.toUpperCase()} · Scene ${cardIdx + 1}/${activeDuo.scenes.length}`}
          progressPercent={Math.round(((cardIdx + 1) / activeDuo.scenes.length) * 100)}
          detailLine={`Live Reward Score: ${totalLP} / 60 LP`}
          onResume={() => setPaused(false)}
          onSaveAndExit={() => { setPaused(false); setActiveDuo(null); }}
        />
      )}
    </main>
  );
}

