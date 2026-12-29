'use client';

/* ============================================================
   TOFFEETOWNS · components/pocket/PocketApp.jsx
   Rich, Scrollable, Unified Mobile Glass PWA (/pocket)!
   - Exact ChocoBrookPocket dark smoked-glass recipe
     (bg-black/66 + 1px light-gleam + Fredoka One / Baloo 2 / Lora)
   - Live-synced 100% from Greenlight's real Auth, Wallet,
     Stories, Starcast, Places, Banoffee DNA & Hometown Home!
   - Strictly PUBLIC pages only (NO Dev's Desk on mobile!)
   ============================================================ */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import CocoaCoin3D from '@/components/common/CocoaCoin3D';
import LiveWorldWire from '@/components/common/LiveWorldWire';
import { useUserStore } from '@/store/useUserStore';
import { useCoinStore } from '@/store/useCoinStore';
import { useProgressStore } from '@/store/useProgressStore';
import { evaluateBadges } from '@/content/badges';
import { COCOA_COIN_PACKS, TRAVELLER_PASSES } from '@/content/cocoa-products';
import { TOFFEETOWNS as TOWNS, CARAMEL_COVE_PLACES } from '@/content/toffeetowns';
import { CARAMEL_COVE_STARCAST } from '@/content/caramel-cove-starcast';
import { COCOA_CANYON_STARCAST } from '@/content/cocoa-canyon-starcast';
import { BANOFFEE_VALLEY_STARCAST } from '@/content/banoffee-valley-starcast';
import { TOWN_DOMAIN_ANECDOTES as ACTIVE_TOWN_ANECDOTES } from '@/content/active-town-anecdotes';

const LAUNCH_TOWNS = [
  { id: 'caramel-cove', name: 'Caramel Cove', icon: '⚓', cast: CARAMEL_COVE_STARCAST, street: 'Lantern Canal Lane', no: '14' },
  { id: 'cocoa-canyon', name: 'Cocoa Canyon', icon: '🏜️', cast: COCOA_CANYON_STARCAST, street: 'Sunridge Orchard Terrace', no: '07' },
  { id: 'banoffee-valley', name: 'Banoffee Valley', icon: '🎈', cast: BANOFFEE_VALLEY_STARCAST, street: 'Balloon Meadow Walk', no: '22' },
];

const getPocketRoomImages = (townId) => {
  if (townId === 'caramel-cove') {
    return {
      exterior: '/images/caramel-cove/cottage/caramelcove_main-home.webp',
      living: '/images/caramel-cove/cottage/caramelcove_living-room.webp',
      kitchen: '/images/caramel-cove/cottage/caramelcove_kitchen.webp?v=2',
      study: '/images/caramel-cove/cottage/caramelcove_study-room.webp',
      balcony: '/images/caramel-cove/cottage/caramelcove_balcony.webp',
    };
  }
  if (townId === 'banoffee-valley') {
    return {
      exterior: '/images/banoffee-valley/cottage/banoffeevalley_main-home.webp',
      living: '/images/banoffee-valley/cottage/banoffeevalley_living-room.webp',
      kitchen: '/images/banoffee-valley/cottage/banoffeevalley_kitchen.webp',
      study: '/images/banoffee-valley/cottage/banoffeevalley_study-room.webp',
      balcony: '/images/banoffee-valley/cottage/banoffeevalley_balcony.webp',
    };
  }
  if (townId === 'cocoa-canyon') {
    return {
      exterior: '/images/cocoa-canyon/cottage/cocoacanyon_main-home.webp',
      living: '/images/cocoa-canyon/cottage/cocoacanyon_living-room.webp',
      kitchen: '/images/cocoa-canyon/cottage/cocoacanyon_kitchen.webp',
      study: '/images/cocoa-canyon/cottage/cocoacanyon_study-room.webp',
      balcony: '/images/cocoa-canyon/cottage/cocoacanyon_balcony.webp',
    };
  }
  return {
    exterior: '/images/hometown/cottage/exterior.webp?v=2',
    living: '/images/hometown/cottage/living.webp',
    kitchen: '/images/hometown/cottage/kitchen.webp',
    study: '/images/hometown/cottage/bedroom.webp',
    balcony: '/images/hometown/cottage/balcony.webp',
  };
};

const HOUSE_TIERS = [
  { id: 'basic', level: 'Basic', minLP: 0, title: 'Cozy Starter Cottage', img: '/images/hometown/cottage/lvl1.webp' },
  { id: 'medium', level: 'Medium', minLP: 200, title: 'Storybook Townhouse', img: '/images/hometown/cottage/lvl2.webp' },
  { id: 'advanced', level: 'Advanced', minLP: 500, title: 'Grand ChocoBrook Manor', img: '/images/hometown/cottage/lvl3.webp' },
];

const TOWN_WELCOME_CHATS = {
  'caramel-cove': [
    { name: 'Pipkin Nutterby', role: 'Junior Explorer', img: '/images/caramel-cove/starcast/pipkin-nutterby.webp', msg: 'Welcome home! I almost tripped carrying your welcome parcel—and Lock Four’s brass bell keeps ringing ten minutes early. We’ll sort that tomorrow… first, put your feet up and rest!' },
    { name: 'Bella Daisy', role: 'Beacon Artisan', img: '/images/caramel-cove/starcast/bella-daisy.webp', msg: 'Your cottage porch light looks so lovely tonight! Between us, the harbour foghorn got stuck humming in a cheerful key. Drop by the pier after a good nap and we’ll chat.' },
    { name: 'Captain Winston', role: 'Harbour Master', img: '/images/caramel-cove/starcast/captain-winston.webp', msg: 'Safe arrival, neighbour! Two pie barges parked sideways again—classic Tuesday. Plenty of time to fix it after tea; take a quiet evening first.' },
    { name: 'Caramelia Salt', role: 'Coastal Governess', img: '/images/caramel-cove/starcast/caramelia-salt.webp', msg: 'How glad we are to have you in Caramel Cove! The toll ledger is being terribly stubborn this week, so we’d love your fresh eyes later—rest warmly tonight!' },
  ],
  'cocoa-canyon': [
    { name: 'Milo Spark', role: 'Roast Apprentice', img: '/images/cocoa-canyon/starcast/milo-spark.webp', msg: 'Welcome to Cocoa Canyon! I left fresh spiced cocoa by your gate—also, the rooftop radio keeps repeating Mayor Caskwell’s sneeze. We’ll laugh about it tomorrow; go rest!' },
    { name: 'Tiya Bright', role: 'Town Chronicler', img: '/images/cocoa-canyon/starcast/tiya-bright.webp', msg: 'So happy your door is open! My notebook ran out of pages trying to track the canyon echoes. Let’s trade stories over warm buns once you’ve settled in.' },
    { name: 'Mr. Crispin Crumblewick', role: 'Visiting Envoy', img: '/images/cocoa-canyon/starcast/crispin-crumblewick.webp', msg: 'Terribly pleased to meet you! I misplaced question number four of my very important schedule—we must discuss it at your convenience. Do take a proper rest first!' },
  ],
  'banoffee-valley': [
    { name: 'Hugo Glass', role: 'Orchard Engineer', img: '/images/banoffee-valley/starcast/hugo-glass.webp', msg: 'Welcome to the valley, neighbour! The Great Windmill is ticking half a breeze slow again—I’ll show you the brass gear tomorrow. First, enjoy the cool breeze and rest!' },
    { name: 'Pippa Bolt', role: 'Aviator Scout', img: '/images/banoffee-valley/starcast/pippa-bolt.webp', msg: 'Best view in ChocoBrook from your stoop! My wind-map ribbon flew right into Cherrybell Gardens, so we’ve got a morning rescue waiting. Sleep well tonight!' },
    { name: 'Clara Glass', role: 'Master Clockmaker', img: '/images/banoffee-valley/starcast/clara-glass.webp', msg: 'Tea is always warm beside the windmill. Every pocket watch in the square gained two cheerful minutes today—we’ll compare notes tomorrow after you’ve rested.' },
    { name: 'Chef Drumble Bun', role: 'Pastry Chef', img: '/images/banoffee-valley/starcast/chef-drumble-bun.webp', msg: 'Left a slice of banoffee tart on your sill! The strawberry cream vanished mysteriously before lunch—clearly a council matter for tomorrow. Rest up, friend!' },
  ],
};

function BanoffeeAgriCard({ dna }) {
  if (!dna) return null;
  return (
    <section className="pk-glass is-gold">
      <span className="pk-kicker">🍓 Expanded Agricultural DNA</span>
      <h2 className="pk-h2" style={{ marginTop: 6 }}>Banoffee Valley · Fruit &amp; Creamery Capital</h2>
      <p className="pk-body" style={{ fontSize: 12, marginTop: 3, marginBottom: 12 }}>
        {dna.tagline}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <div style={{ fontSize: 10.5, fontFamily: "'Fredoka One', cursive", color: '#fde047', letterSpacing: '0.08em', marginBottom: 6 }}>
            FRUIT PORTFOLIO
          </div>
          <div className="pk-cast-grid">
            {dna.fruitPortfolio.map((f) => (
              <div key={f.category} style={{ padding: '8px 10px', borderRadius: 12, background: 'rgba(0,0,0,0.52)', border: '1px solid rgba(255,255,255,0.14)' }}>
                <div style={{ fontSize: 10, color: '#a7f3d0', fontWeight: 700 }}>{f.category}</div>
                <div style={{ fontSize: 11.5, color: '#fef3c7', lineHeight: 1.3 }}>{f.produce}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 10.5, fontFamily: "'Fredoka One', cursive", color: '#fde047', letterSpacing: '0.08em', marginBottom: 6 }}>
            5 ORCHARD &amp; FARMING LOCATIONS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {dna.farmingLocations.map((loc) => (
              <div key={loc.name} className="pk-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2, padding: '8px 11px' }}>
                <strong style={{ color: '#ffffff', fontSize: 12.5 }}>{loc.name}</strong>
                <span style={{ fontSize: 11.5, color: 'rgba(254,243,199,0.84)' }}>{loc.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 10.5, fontFamily: "'Fredoka One', cursive", color: '#fde047', letterSpacing: '0.08em', marginBottom: 6 }}>
            CHOCOBROOK SUPPLY CHAIN
          </div>
          <div className="pk-cast-grid">
            {dna.supplyChain.map((s) => (
              <div key={s.industry} style={{ padding: '8px 10px', borderRadius: 12, background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.28)' }}>
                <div style={{ fontSize: 10, color: '#fde047', fontWeight: 700 }}>{s.industry}</div>
                <div style={{ fontSize: 11, color: '#fef3c7' }}>{s.supplies}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PocketApp() {
  const [tab, setTab] = useState('home'); // 'home' | 'playhouse' | 'cottage' | 'treasury'
  const [othersOpen, setOthersOpen] = useState(false);
  const [leadersSubTab, setLeadersSubTab] = useState('leaders'); // 'leaders' | 'badges'
  const [townId, setTownId] = useState('caramel-cove');
  const [currency, setCurrency] = useState('INR');
  const [showLetter, setShowLetter] = useState(false);
  const [footerOpen, setFooterOpen] = useState(null);
  const [walletMsg, setWalletMsg] = useState('');
  const [featuredCast, setFeaturedCast] = useState(() => (LAUNCH_TOWNS[0].cast || []).slice(0, 6));
  const [selectedChar, setSelectedChar] = useState(null);
  const [previewTierId, setPreviewTierId] = useState(null);
  const [openRooms, setOpenRooms] = useState({});
  const toggleRoom = (id) => setOpenRooms((prev) => ({ ...prev, [id]: !prev[id] }));

  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const openRegisterModal = useUserStore((s) => s.openRegisterModal);

  const balance = useCoinStore((s) => s.balance);
  const passCoins = useCoinStore((s) => s.passCoins);
  const topUpCoins = useCoinStore((s) => s.topUpCoins);
  const unlocked = useCoinStore((s) => s.unlocked);
  const hasHydrated = useCoinStore((s) => s.hasHydrated);
  const addTopUpCoins = useCoinStore((s) => s.addTopUpCoins);

  const allTimeLp = useProgressStore((s) => s.allTimeLp);
  const dailyLp = useProgressStore((s) => s.dailyLp);
  const weeklyLp = useProgressStore((s) => s.weeklyLp);
  const showsWatched = useProgressStore((s) => s.showsWatched);
  const liveBadges = evaluateBadges({ allTimeLp, dailyLp, weeklyLp, showsWatched });
  const earnedLiveBadges = liveBadges.filter((b) => b.earned).length;

  const activeTownMeta = LAUNCH_TOWNS.find((t) => t.id === townId) || LAUNCH_TOWNS[0];
  const townRecord = TOWNS.find((t) => t.id === townId) || TOWNS[0];
  const pocketRoomImgs = getPocketRoomImages(townId);
  const banoffeeRecord = TOWNS.find((t) => t.id === 'banoffee-valley');
  const townAnecdotes = ACTIVE_TOWN_ANECDOTES[townId] || ACTIVE_TOWN_ANECDOTES['caramel-cove'] || {};
  const anecdoteKeys = Object.keys(townAnecdotes);

  const monthlyPass = TRAVELLER_PASSES.find((p) => p.id === 'pass-monthly');

  const unlockedCount = hasHydrated ? unlocked.length : 0;
  const lp = Math.max(allTimeLp, unlockedCount * 50);
  const badgeCount = earnedLiveBadges;
  const earnedTier = lp >= 500 ? HOUSE_TIERS[2] : lp >= 200 ? HOUSE_TIERS[1] : HOUSE_TIERS[0];
  const shownTier = previewTierId ? HOUSE_TIERS.find((t) => t.id === previewTierId) || earnedTier : earnedTier;
  const nextGoal = earnedTier.id === 'basic' ? 200 : 500;
  const progressPct = earnedTier.id === 'advanced' ? 100 : Math.min(100, Math.round((lp / nextGoal) * 100));

  useEffect(() => {
    const pool = [...(activeTownMeta.cast || [])];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    setFeaturedCast(pool.slice(0, 6));
  }, [townId]);

  const fmtPrice = (item) => {
    if (!item) return '—';
    if (currency === 'USD') return item.priceUsd;
    if (currency === 'EUR') return item.priceEur;
    return item.priceInr;
  };

  const handlePackClick = (pack) => {
    if (!isRegistered) {
      openRegisterModal('Register your free Passport first so your Cocoa Coins are safely linked to your name!');
      return;
    }
    const res = addTopUpCoins(pack);
    if (res?.ok) {
      setWalletMsg(`+${res.coins} rehearsal Cocoa Coins added! (Dev preview — no charge.)`);
    } else {
      setWalletMsg('Verified checkout opens soon — coins never expire!');
    }
  };

  return (
    <div className="pk-shell">
      {/* ── Top Header Bar ── */}
      <header className="pk-header">
        <button type="button" className="pk-brand" onClick={() => setTab('home')}>
          <span className="pk-brand-orb" aria-hidden="true">🍬</span>
          <span>
            <span className="pk-brand-title">
              TOFFEETOWNS <span className="pk-brand-badge">POCKET</span>
            </span>
            <span className="pk-brand-sub">Confection Year 801 · Early-Modern ChocoBrook</span>
          </span>
        </button>

        <div className="pk-header-pills">
          <button
            type="button"
            className="pk-pill-btn is-gold"
            onClick={() => setTab('treasury')}
            aria-label="Open Treasury"
          >
            🪙 {hasHydrated ? balance : '…'}
          </button>
          <button
            type="button"
            className="pk-pill-btn"
            onClick={() => openRegisterModal('Register or sign in to your official ToffeeTowns Passport!')}
          >
            {isRegistered && userName ? userName.split(' ')[0] : 'Traveller'}
          </button>
        </div>
      </header>

      {/* ── Scrollable Content (unhindered native scroll!) ── */}
      <main className="pk-main" data-lenis-prevent>
        <div className="pk-container">

          {/* ============ TAB 1: HOME ============ */}
          {tab === 'home' && (
            <>
              <section className="pk-glass is-gold" style={{ textAlign: 'center' }}>
                <span className="pk-kicker">✦ Commonwealth of ChocoBrook · CY 801</span>
                <h1 className="pk-hero-title">
                  Where Good Chocolate Begins With <span>Good Neighbours.</span>
                </h1>
                <p className="pk-body">
                  Explore Caramel Cove, Cocoa Canyon, and Banoffee Valley — packed with daily anecdotes, cozy homes, charming mysteries, and big laughs.
                </p>
                <div className="pk-btn-row">
                  <button type="button" className="pk-btn-gold" onClick={() => setTab('playhouse')}>
                    Find Your Next Story →
                  </button>
                  <button type="button" className="pk-btn-dark" onClick={() => setShowLetter(true)}>
                    📜 Welcome Letter
                  </button>
                </div>
              </section>

              {/* 1. Live 3× Daily Market & Street Wire */}
              <section className="pk-glass">
                <span className="pk-kicker">📡 Live World Wire · 3× Daily</span>
                <h2 className="pk-h2" style={{ marginTop: 6, marginBottom: 4 }}>
                  What’s Moving Right Now
                </h2>
                <p className="pk-body" style={{ fontSize: 12, marginBottom: 12 }}>
                  Every morning, noon, and evening our harbour, canyon, and orchard markets update together with fresh prices and street whispers.
                </p>
                <LiveWorldWire compact />
                <div className="pk-btn-row" style={{ marginTop: 6 }}>
                  <Link href="/town-newspaper" className="pk-btn-dark" style={{ textAlign: 'center', textDecoration: 'none' }}>
                    📰 The Chocolate Daily →
                  </Link>
                </div>
              </section>

              {/* 2. Featured Premiere Episode (TEXT FIRST, then Poster Image!) */}
              <section className="pk-glass">
                <span className="pk-kicker">🎬 Section 01 · Now Playing</span>
                <h2 className="pk-h2" style={{ marginTop: 6 }}>The Radio That Fooled Everyone</h2>
                <p className="pk-body" style={{ fontSize: 12, marginTop: 4, marginBottom: 12 }}>
                  A mysterious canyon broadcast has Mayor Caskwell, Milo Spark, and Tiya Bright chasing echoes across every cliff! Enjoy 16 illustrated scenes with slow opening curtains.
                </p>
                <div className="pk-town-card">
                  <img
                    src="/images/cocoa-canyon/airwaves/radio-that-fooled-everyone/poster.webp"
                    alt="The Radio That Fooled Everyone"
                    className="pk-town-img"
                    loading="lazy"
                  />
                  <div className="pk-town-body">
                    <div className="pk-btn-row">
                      <Link href="/town-playhouse" className="pk-btn-gold" style={{ textAlign: 'center', textDecoration: 'none' }}>
                        Watch Episode →
                      </Link>
                    </div>
                  </div>
                </div>
              </section>

              {/* 3. Three Launch Towns (MEANINGFUL TEXT BEFORE EVERY IMAGE!) */}
              <section className="pk-glass">
                <span className="pk-kicker">🗺️ Section 02 · Our Living World</span>
                <h2 className="pk-h2" style={{ marginTop: 6, marginBottom: 4 }}>Three Launch Towns</h2>
                <p className="pk-body" style={{ fontSize: 12, marginBottom: 12 }}>
                  Each valley plays an irreplaceable role in ChocoBrook. Read each town’s story first, then tap <strong>Explore</strong> to step straight inside your cozy cottage.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {LAUNCH_TOWNS.map((meta) => {
                    const rec = TOWNS.find((t) => t.id === meta.id);
                    const imgSrc = `/images/toffeetowns/towns/${meta.id}.webp?v=2`;
                    return (
                      <article key={meta.id} className="pk-town-card">
                        <div className="pk-town-body" style={{ paddingBottom: 10 }}>
                          <span className="pk-row-badge">{meta.icon} {rec?.title || 'Launch Town'}</span>
                          <h3 className="pk-h2" style={{ fontSize: 18, marginTop: 6 }}>{meta.name}</h3>
                          <p className="pk-body" style={{ fontSize: 12, marginTop: 4 }}>
                            {rec?.mood || rec?.tagline}
                          </p>
                        </div>
                        <img src={imgSrc} alt={meta.name} className="pk-town-img" loading="lazy" />
                        <div className="pk-town-body" style={{ paddingTop: 10 }}>
                          <button
                            type="button"
                            className="pk-btn-gold"
                            style={{ width: '100%' }}
                            onClick={() => { setTownId(meta.id); setTab('cottage'); }}
                          >
                            Explore {meta.name} →
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* 4. Stroll Through Caramel Cove (TEXT BEFORE EVERY POSTCARD IMAGE!) */}
              <section className="pk-glass">
                <span className="pk-kicker">📍 Section 03 · Walking Map</span>
                <h2 className="pk-h2" style={{ marginTop: 6, marginBottom: 4 }}>
                  Stroll Through Caramel Cove
                </h2>
                <p className="pk-body" style={{ fontSize: 12, marginBottom: 12 }}>
                  Six beloved spots shaping daily life, festivals, and calm walks around the harbour.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {CARAMEL_COVE_PLACES.map((place) => (
                    <article key={place.id} className="pk-town-card">
                      <div className="pk-town-body" style={{ paddingBottom: 10 }}>
                        {place.tag && <span className="pk-row-badge">📍 {place.tag}</span>}
                        <h3 className="pk-h2" style={{ fontSize: 16.5, marginTop: 6 }}>
                          {place.name}
                        </h3>
                        <p className="pk-body" style={{ fontSize: 12, fontWeight: 700, marginTop: 3 }}>
                          {place.note}
                        </p>
                        {place.importance && (
                          <p className="pk-body" style={{ fontSize: 11.5, marginTop: 4, opacity: 0.92 }}>
                            {place.importance}
                          </p>
                        )}
                      </div>
                      <img src={place.image} alt={place.name} className="pk-town-img" loading="lazy" />
                    </article>
                  ))}
                </div>
              </section>

              {/* 5. Town Leaders & Town Badges — Same Section, Two Separate Tabs! */}
              <section className="pk-glass is-gold" id="pk-leaders-section">
                <span className="pk-kicker">🏆 Section 04 · Leaders &amp; Badges</span>
                <h2 className="pk-h2" style={{ marginTop: 6, marginBottom: 4 }}>
                  {leadersSubTab === 'leaders' ? 'Climb Past Our Hero Duos' : 'Town Badges & Honours'}
                </h2>
                <p className="pk-body" style={{ fontSize: 12, marginBottom: 6 }}>
                  {leadersSubTab === 'leaders'
                    ? <>Every episode watched earns <strong>+100 LP</strong>. Overtake #10 Chef Drumble Bun!</>
                    : <>Pure celebration milestones — <strong>{earnedLiveBadges} / {liveBadges.length}</strong> earned so far!</>}
                </p>

                <div className="pk-lb-tabs" role="tablist" aria-label="Town Leaders and Badges tabs">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={leadersSubTab === 'leaders'}
                    className={`pk-lb-tab${leadersSubTab === 'leaders' ? ' is-active' : ''}`}
                    onClick={() => setLeadersSubTab('leaders')}
                  >
                    🏆 Town Leaders
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={leadersSubTab === 'badges'}
                    className={`pk-lb-tab${leadersSubTab === 'badges' ? ' is-active' : ''}`}
                    onClick={() => setLeadersSubTab('badges')}
                  >
                    🏅 Town Badges ({earnedLiveBadges}/{liveBadges.length})
                  </button>
                </div>

                {leadersSubTab === 'leaders' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                    {[
                      { rank: '#01', name: 'Pipkin Nutterby', town: 'Caramel Cove', lp: '55,000 LP', img: '/images/caramel-cove/starcast/pipkin-nutterby.webp' },
                      { rank: '#02', name: 'Bella Daisy', town: 'Caramel Cove', lp: '48,000 LP', img: '/images/caramel-cove/starcast/bella-daisy.webp' },
                      { rank: '#03', name: 'Milo Spark', town: 'Cocoa Canyon', lp: '42,000 LP', img: '/images/cocoa-canyon/starcast/milo-spark.webp' },
                      { rank: '#10', name: 'Chef Drumble Bun', town: 'Target to Beat', lp: '24,000 LP', img: '/images/banoffee-valley/starcast/chef-drumble-bun.webp' },
                    ].map((r) => (
                      <div
                        key={r.rank}
                        className="pk-row"
                        style={{ padding: '7px 10px', alignItems: 'center', gap: 10 }}
                      >
                        <strong style={{ color: '#fde047', fontFamily: "'Fredoka One', cursive", fontSize: 13, minWidth: 32 }}>{r.rank}</strong>
                        <img src={r.img} alt={r.name} style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover', objectPosition: 'center 12%', border: '1.5px solid #facc15' }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#fff' }}>{r.name}</div>
                          <div style={{ fontSize: 10, color: '#cbd5e1' }}>{r.town}</div>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 900, color: '#fde047' }}>{r.lp}</span>
                      </div>
                    ))}
                    <div
                      className="pk-row"
                      style={{ padding: '8px 10px', alignItems: 'center', gap: 10, borderColor: '#fde047', background: 'rgba(250,204,21,0.14)' }}
                    >
                      <strong style={{ color: '#fde047', fontFamily: "'Fredoka One', cursive", fontSize: 13, minWidth: 32 }}>#11</strong>
                      <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#fde047', color: '#0f172a', display: 'grid', placeItems: 'center', fontWeight: 900 }}>
                        {(isRegistered && userName ? userName[0] : 'T').toUpperCase()}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff' }}>
                          {isRegistered && userName ? userName : 'Traveller'} <span style={{ color: '#fde047', fontSize: 10 }}>· YOU</span>
                        </div>
                        <div style={{ fontSize: 10, color: '#fef3c7' }}>{earnedLiveBadges} / {liveBadges.length} Badges Earned</div>
                      </div>
                      <span style={{ fontSize: 12.5, fontWeight: 900, color: '#fde047' }}>{allTimeLp.toLocaleString()} LP</span>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8, marginBottom: 12 }}>
                    {liveBadges.map((b) => (
                      <div
                        key={b.id}
                        style={{
                          padding: '10px 8px',
                          borderRadius: 14,
                          textAlign: 'center',
                          background: b.earned ? 'rgba(34,197,94,0.16)' : 'rgba(255,255,255,0.05)',
                          border: `1.5px solid ${b.earned ? '#4ade80' : 'rgba(255,255,255,0.14)'}`,
                          opacity: b.earned ? 1 : 0.72,
                        }}
                      >
                        <div style={{ fontSize: 24, lineHeight: 1 }}>{b.icon}</div>
                        <div style={{ fontSize: 11, color: '#fff', fontWeight: 700, marginTop: 5, lineHeight: 1.2 }}>{b.title}</div>
                        <div style={{ fontSize: 9.5, color: '#cbd5e1', marginTop: 3, lineHeight: 1.25 }}>{b.rule}</div>
                        <div style={{ fontSize: 9, fontWeight: 800, color: b.earned ? '#4ade80' : '#94a3b8', marginTop: 5 }}>
                          {b.earned ? '✓ EARNED' : '🔒 LOCKED'}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <Link
                  href={leadersSubTab === 'badges' ? '/leaders?tab=badges' : '/leaders'}
                  className="pk-btn-gold"
                  style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
                >
                  {leadersSubTab === 'badges' ? '🏅 Open Full Town Badges →' : '🏆 Open Full Town Leaders →'}
                </Link>
              </section>

              {/* Banoffee Valley Expanded Agricultural DNA */}
              {banoffeeRecord?.agriculturalDna && (
                <BanoffeeAgriCard dna={banoffeeRecord.agriculturalDna} />
              )}
            </>
          )}

          {/* ============ TAB 2: PLAYHOUSE ============ */}
          {tab === 'playhouse' && (
            <>
              <section className="pk-glass is-gold">
                <span className="pk-kicker">🎭 Town Playhouse</span>
                <h2 className="pk-h2" style={{ marginTop: 6 }}>{activeTownMeta.icon} {activeTownMeta.name}</h2>
                <p className="pk-body" style={{ marginTop: 3 }}>
                  {townRecord?.title || townRecord?.mood}
                </p>
                <div className="pk-tabs-row" style={{ marginTop: 12 }}>
                  {LAUNCH_TOWNS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`pk-tab-chip${t.id === townId ? ' is-active' : ''}`}
                      onClick={() => setTownId(t.id)}
                    >
                      {t.icon} {t.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </section>

              {/* Featured Experiences */}
              <section className="pk-glass">
                <h3 className="pk-h2" style={{ fontSize: 16, marginBottom: 8 }}>Explore All Shows</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <Link href="/town-playhouse" className="pk-row" style={{ textDecoration: 'none' }}>
                    <div>
                      <strong style={{ color: '#fff', fontSize: 13 }}>The Radio That Fooled Everyone</strong>
                      <div style={{ fontSize: 11, color: '#fde68a' }}>Cocoa Canyon · Ep 1 · 16 Scenes</div>
                    </div>
                    <span className="pk-price-chip">Watch →</span>
                  </Link>
                  <Link href="/town-anecdotes" className="pk-row" style={{ textDecoration: 'none' }}>
                    <div>
                      <strong style={{ color: '#fff', fontSize: 13 }}>Daily Town Anecdotes</strong>
                      <div style={{ fontSize: 11, color: '#a7f3d0' }}>3 Towns × 5 Files · FREE</div>
                    </div>
                    <span className="pk-price-chip">Read →</span>
                  </Link>
                  <Link href="/town-puzzles" className="pk-row" style={{ textDecoration: 'none' }}>
                    <div>
                      <strong style={{ color: '#fff', fontSize: 13 }}>Town Mysteries</strong>
                      <div style={{ fontSize: 11, color: '#fde68a' }}>First journey included · 30 coins alt</div>
                    </div>
                    <span className="pk-price-chip">Play →</span>
                  </Link>
                  <Link href="/town-faction" className="pk-row" style={{ textDecoration: 'none' }}>
                    <div>
                      <strong style={{ color: '#fff', fontSize: 13 }}>Town Sparks</strong>
                      <div style={{ fontSize: 11, color: '#f9a8d4' }}>Bosses vs. Rebels · Civic Files</div>
                    </div>
                    <span className="pk-price-chip">Open →</span>
                  </Link>
                </div>
              </section>

              {/* Daily Anecdotes WITH REAL SCENE ARTWORK */}
              {anecdoteKeys.length > 0 && (
                <section className="pk-glass">
                  <span className="pk-kicker">📰 Daily Files · FREE</span>
                  <h3 className="pk-h2" style={{ fontSize: 17, marginTop: 6, marginBottom: 10 }}>
                    Today in {activeTownMeta.name}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {anecdoteKeys.map((k) => {
                      const item = townAnecdotes[k];
                      const firstScene = item?.scenes?.[0];
                      return (
                        <article key={k} className="pk-town-card">
                          {firstScene?.image && (
                            <img
                              src={firstScene.image}
                              alt={item?.title || k}
                              className="pk-town-img"
                              loading="lazy"
                            />
                          )}
                          <div className="pk-town-body">
                            <span className="pk-row-badge">{k.toUpperCase()} FILES</span>
                            <h4 className="pk-h2" style={{ fontSize: 15.5, marginTop: 6 }}>{item?.title}</h4>
                            <p className="pk-body" style={{ fontSize: 11.5, color: '#fde68a', marginTop: 2 }}>
                              {item?.who} · {item?.where}
                            </p>
                            {firstScene?.text && (
                              <p className="pk-body" style={{ fontSize: 12, marginTop: 5 }}>
                                {firstScene.text}
                              </p>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Expanded Banoffee Agricultural DNA when Banoffee selected */}
              {townId === 'banoffee-valley' && townRecord?.agriculturalDna && (
                <BanoffeeAgriCard dna={townRecord.agriculturalDna} />
              )}

              {/* Random Shuffled Starcast Preview (no count, tappable bio!) */}
              <section className="pk-glass">
                <span className="pk-kicker">🌟 Meet the Neighbours</span>
                <h3 className="pk-h2" style={{ fontSize: 17, marginTop: 6, marginBottom: 8 }}>
                  {activeTownMeta.name} Starcast
                </h3>
                <div className="pk-cast-grid">
                  {featuredCast.map((c) => (
                    <button
                      key={c.id || c.name}
                      type="button"
                      className="pk-cast-card"
                      style={{ textAlign: 'left', cursor: 'pointer', width: '100%' }}
                      onClick={() => setSelectedChar(c)}
                    >
                      <img src={c.image} alt={c.name} loading="lazy" />
                      <div style={{ minWidth: 0 }}>
                        <strong>{c.name}</strong>
                        <small>{c.role}</small>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* ============ TAB 3: COTTAGE (ALL 6 MEANINGFUL ROOMS!) ============ */}
          {tab === 'cottage' && (
            <>
              {/* Engraved Residence Plate + NO other town tabs */}
              <section className="pk-glass is-gold">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span className="pk-kicker">🏡 Welcome Home · {activeTownMeta.name}</span>
                  <button
                    type="button"
                    onClick={() => setTab('home')}
                    style={{ background: 'none', border: 'none', color: '#fde68a', fontSize: 11.5, fontFamily: "'Fredoka One', cursive", cursor: 'pointer' }}
                  >
                    ← All Towns
                  </button>
                </div>
                <h2 className="pk-h2" style={{ marginTop: 8, fontSize: 22 }}>
                  No. {activeTownMeta.no} · {activeTownMeta.name}
                </h2>
                <p className="pk-body" style={{ fontSize: 12, marginTop: 2 }}>
                  {activeTownMeta.street} · <em>The Commonwealth of ChocoBrook</em>
                </p>
              </section>

              {/* 1. Main Home (Room View / Open Room — NO backyard/3D!) */}
              <section className="pk-glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span className="pk-row-badge">🏡 MAIN HOME · {shownTier.level.toUpperCase()}</span>
                  <button type="button" className="pk-price-chip" onClick={() => toggleRoom('main')}>
                    {openRooms.main ? 'Room View' : 'Open Room'}
                  </button>
                </div>
                {!openRooms.main ? (
                  <div className="pk-town-card">
                    <img src={previewTierId ? shownTier.img : pocketRoomImgs.exterior} alt={`${activeTownMeta.name} Main Home`} className="pk-town-img" />
                    <div className="pk-town-body">
                      <h3 className="pk-h2" style={{ fontSize: 17 }}>{shownTier.title}</h3>
                      <p className="pk-body" style={{ fontSize: 12, marginTop: 3 }}>Tap <strong>Open Room</strong> to check your Legacy Points and house tier status.</p>
                    </div>
                  </div>
                ) : (
                  <div className="pk-letter-box">
                    <div style={{ fontSize: 12, color: '#fde68a', fontWeight: 700 }}>Legacy Progress: {lp} LP ({progressPct}%)</div>
                    <div style={{ height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
                      <div style={{ width: `${progressPct}%`, height: '100%', background: 'linear-gradient(90deg, #10b981, #fbbf24)' }} />
                    </div>
                    <p className="pk-body" style={{ fontSize: 12, margin: 0 }}>Basic (0–199 LP) · Medium (200–499 LP) · Advanced (500+ LP)</p>
                    <div className="pk-tabs-row">
                      {HOUSE_TIERS.map((tier) => (
                        <button key={tier.id} type="button" className={`pk-tab-chip${shownTier.id === tier.id ? ' is-active' : ''}`} onClick={() => setPreviewTierId(tier.id === earnedTier.id ? null : tier.id)}>
                          {tier.id === earnedTier.id ? '✓ ' : 'Peek '}{tier.level}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* 2. Living Room (Room View / Open Room — text-only welcomes!) */}
              <section className="pk-glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span className="pk-row-badge">🛋️ LIVING ROOM · NEIGHBOURS</span>
                  <button type="button" className="pk-price-chip" onClick={() => toggleRoom('living')}>
                    {openRooms.living ? 'Room View' : 'Open Room'}
                  </button>
                </div>
                {!openRooms.living ? (
                  <div className="pk-town-card">
                    <img src={pocketRoomImgs.living} alt="Living Room" className="pk-town-img" loading="lazy" />
                    <div className="pk-town-body">
                      <h3 className="pk-h2" style={{ fontSize: 17 }}>Neighbours’ Welcome Lounge</h3>
                      <p className="pk-body" style={{ fontSize: 12, marginTop: 3 }}>Tap <strong>Open Room</strong> to read warm welcome notes from your {activeTownMeta.name} neighbours.</p>
                    </div>
                  </div>
                ) : (
                  <div className="pk-letter-box">
                    {(TOWN_WELCOME_CHATS[townId] || TOWN_WELCOME_CHATS['caramel-cove']).map((chat) => (
                      <div key={chat.name} style={{ borderLeft: '3px solid #fbbf24', paddingLeft: 10 }}>
                        <strong style={{ color: '#fff', fontSize: 12.5 }}>{chat.name}</strong>{' '}
                        <span style={{ fontSize: 10.5, color: '#fde68a' }}>· {chat.role}</span>
                        <p className="pk-serif" style={{ margin: '2px 0 0', fontSize: 12, lineHeight: 1.48 }}>“{chat.msg}”</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* 3. Kitchen (Room View / Open Room — Coins Storage!) */}
              <section className="pk-glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span className="pk-row-badge">🫖 KITCHEN · COCOA COINS</span>
                  <button type="button" className="pk-price-chip" onClick={() => toggleRoom('kitchen')}>
                    {openRooms.kitchen ? 'Room View' : 'Open Room'}
                  </button>
                </div>
                {!openRooms.kitchen ? (
                  <div className="pk-town-card">
                    <img src={pocketRoomImgs.kitchen} alt="Kitchen Cocoa Pantry" className="pk-town-img" loading="lazy" />
                    <div className="pk-town-body">
                      <h3 className="pk-h2" style={{ fontSize: 17 }}>Cocoa Coins Pantry</h3>
                      <p className="pk-body" style={{ fontSize: 12, marginTop: 3 }}>Tap <strong>Open Room</strong> to view your permanent Top-Up &amp; Pass coin jars.</p>
                    </div>
                  </div>
                ) : (
                  <div className="pk-letter-box">
                    <div className="pk-cast-grid">
                      <div style={{ padding: 10, borderRadius: 12, background: 'rgba(16,185,129,0.16)', border: '1px solid rgba(52,211,153,0.4)' }}>
                        <div style={{ fontSize: 10, color: '#6ee7b7', fontWeight: 700 }}>TOP-UP COINS</div>
                        <div style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>{hasHydrated ? (typeof topUpCoins === 'number' ? topUpCoins : balance) : '…'}</div>
                        <div style={{ fontSize: 10, color: '#a7f3d0' }}>Never expire</div>
                      </div>
                      <div style={{ padding: 10, borderRadius: 12, background: 'rgba(59,130,246,0.16)', border: '1px solid rgba(96,165,250,0.4)' }}>
                        <div style={{ fontSize: 10, color: '#93c5fd', fontWeight: 700 }}>PASS COINS</div>
                        <div style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>{hasHydrated ? (typeof passCoins === 'number' ? passCoins : 0) : '…'}</div>
                        <div style={{ fontSize: 10, color: '#bfdbfe' }}>Used first</div>
                      </div>
                    </div>
                    <div className="pk-btn-row" style={{ marginTop: 4 }}>
                      <button type="button" className="pk-btn-gold" onClick={() => setTab('treasury')}>Open Coin Bank →</button>
                    </div>
                  </div>
                )}
              </section>

              {/* 4. Study & Bedroom (Room View / Open Room — Home Story Library!) */}
              <section className="pk-glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span className="pk-row-badge">📚 STUDY &amp; BEDROOM · LIBRARY</span>
                  <button type="button" className="pk-price-chip" onClick={() => toggleRoom('study')}>
                    {openRooms.study ? 'Room View' : 'Open Room'}
                  </button>
                </div>
                {!openRooms.study ? (
                  <div className="pk-town-card">
                    <img src={pocketRoomImgs.study} alt="Study & Story Library" className="pk-town-img" loading="lazy" />
                    <div className="pk-town-body">
                      <h3 className="pk-h2" style={{ fontSize: 17 }}>Home Story Library</h3>
                      <p className="pk-body" style={{ fontSize: 12, marginTop: 3 }}>Tap <strong>Open Room</strong> to inspect your unlocked shelf &amp; 90-day rewatch access.</p>
                    </div>
                  </div>
                ) : (
                  <div className="pk-letter-box">
                    <p className="pk-body" style={{ margin: 0 }}>
                      Unlocked Stories: <strong style={{ color: '#fde047' }}>{unlockedCount}</strong> · Free Rewatch Window: <strong style={{ color: '#a7f3d0' }}>90 Full Days</strong>
                    </p>
                    <div className="pk-btn-row" style={{ marginTop: 4 }}>
                      <button type="button" className="pk-btn-gold" onClick={() => setTab('playhouse')}>Visit Playhouse →</button>
                    </div>
                  </div>
                )}
              </section>

              {/* 5. Balcony (Room View / Open Room — Badges & Honours!) */}
              <section className="pk-glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span className="pk-row-badge">🏅 BALCONY · HONOURS</span>
                  <button type="button" className="pk-price-chip" onClick={() => toggleRoom('balcony')}>
                    {openRooms.balcony ? 'Room View' : 'Open Room'}
                  </button>
                </div>
                {!openRooms.balcony ? (
                  <div className="pk-town-card">
                    <img src={pocketRoomImgs.balcony} alt="Balcony Trophy Lookout" className="pk-town-img" loading="lazy" />
                    <div className="pk-town-body">
                      <h3 className="pk-h2" style={{ fontSize: 17 }}>Badges &amp; Honours Lookout</h3>
                      <p className="pk-body" style={{ fontSize: 12, marginTop: 3 }}>Tap <strong>Open Room</strong> to see your badges earned &amp; resident rank.</p>
                    </div>
                  </div>
                ) : (
                  <div className="pk-letter-box">
                    <p className="pk-body" style={{ margin: 0 }}>
                      Badges Earned: <strong style={{ color: '#fde047' }}>{badgeCount} / {liveBadges.length}</strong> · Standing: <strong style={{ color: '#a7f3d0' }}>{earnedTier.level} Resident</strong> ({lp.toLocaleString()} LP)
                    </p>
                    <Link
                      href="/leaders?tab=badges"
                      className="pk-btn-gold"
                      style={{ display: 'block', textAlign: 'center', textDecoration: 'none', marginTop: 4 }}
                    >
                      🏅 View All Town Badges →
                    </Link>
                  </div>
                )}
              </section>
            </>
          )}

          {/* ============ TAB 4: TREASURY ============ */}
          {tab === 'treasury' && (
            <>
              <section className="pk-glass is-gold" style={{ textAlign: 'center' }}>
                <span className="pk-kicker">🪙 Commonwealth Treasury</span>
                <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0 8px' }}>
                  <CocoaCoin3D size={84} />
                </div>
                <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 34, color: '#fde047', lineHeight: 1 }}>
                  {hasHydrated ? balance : '…'}
                </div>
                <p className="pk-body" style={{ fontSize: 12, marginTop: 4 }}>
                  Top-Up: <strong>{hasHydrated ? (typeof topUpCoins === 'number' ? topUpCoins : balance) : '…'}</strong> (never expire) · Pass: <strong>{hasHydrated ? (typeof passCoins === 'number' ? passCoins : 0) : '…'}</strong>
                </p>
              </section>

              <section className="pk-glass">
                <span className="pk-kicker">✦ Treasury Principle</span>
                <p className="pk-serif" style={{ margin: '8px 0 0', fontWeight: 700, fontStyle: 'italic', fontSize: 13.5 }}>
                  “Pass buys access to the experience. Cocoa Coins buy additional exploration and personalisation.”
                </p>
              </section>

              <section className="pk-glass">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, gap: 8 }}>
                  <h2 className="pk-h2" style={{ fontSize: 17 }}>Cocoa Coin Packs</h2>
                  <div className="pk-curr">
                    {['INR', 'USD', 'EUR'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={currency === c ? 'is-active' : ''}
                        onClick={() => setCurrency(c)}
                      >
                        {c === 'INR' ? '₹' : c === 'USD' ? '$' : '€'} {c}
                      </button>
                    ))}
                  </div>
                </div>

                {walletMsg && (
                  <div style={{ padding: '8px 10px', borderRadius: 12, background: 'rgba(16,185,129,0.18)', border: '1px solid rgba(52,211,153,0.45)', fontSize: 11.5, color: '#a7f3d0', marginBottom: 10 }}>
                    {walletMsg}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {COCOA_COIN_PACKS.map((pack) => (
                    <div key={pack.id} className={`pk-row${pack.popular ? ' is-popular' : ''}`}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <strong style={{ color: '#fff', fontSize: 13.5 }}>{pack.name}</strong>
                          <span style={{ fontSize: 11, color: '#fde047', fontWeight: 700 }}>
                            {pack.coins.toLocaleString()} 🪙
                          </span>
                          {pack.badge && <span className="pk-row-badge">{pack.badge}</span>}
                        </div>
                        <div style={{ fontSize: 11, color: 'rgba(254,243,199,0.78)' }}>
                          Coins never expire · Instant credit
                        </div>
                      </div>
                      <button type="button" className="pk-price-chip" onClick={() => handlePackClick(pack)}>
                        {fmtPrice(pack)}
                      </button>
                    </div>
                  ))}

                  {monthlyPass && (
                    <div className="pk-row" style={{ opacity: 0.85 }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <strong style={{ color: '#fff', fontSize: 13.5 }}>{monthlyPass.name}</strong>
                          <span className="pk-row-badge">UNLIMITED · 30 DAYS</span>
                        </div>
                        <div style={{ fontSize: 11, color: 'rgba(254,243,199,0.76)' }}>
                          Future membership · Coming soon
                        </div>
                      </div>
                      <span className="pk-price-chip" style={{ cursor: 'default', opacity: 0.78 }}>
                        Coming Soon
                      </span>
                    </div>
                  )}
                </div>
                <p className="pk-body" style={{ fontSize: 10.5, fontStyle: 'italic', marginTop: 10, opacity: 0.78 }}>
                  * INR, USD, and EUR display fixed regional launch rates. Travellers always roam free!
                </p>
              </section>
            </>
          )}

          {/* ── Ultra-Compact Mobile Footer ── */}
          <footer className="pk-footer">
            <div className="pk-footer-links">
              <span style={{ fontFamily: "'Fredoka One', cursive", color: '#fde68a' }}>Toffeetowns</span>
              <span>·</span>
              <button type="button" onClick={() => setFooterOpen(footerOpen === 'vision' ? null : 'vision')}>
                Vision
              </button>
              <span>·</span>
              <button type="button" style={{ color: '#f9a8d4' }} onClick={() => setFooterOpen(footerOpen === 'disclaimer' ? null : 'disclaimer')}>
                Disclaimer
              </button>
              <span>·</span>
              <a href="mailto:info@toffeetowns.fun" style={{ color: '#fde68a' }}>
                info@toffeetowns.fun
              </a>
            </div>
            {footerOpen === 'vision' && (
              <p className="pk-body" style={{ fontSize: 11, marginTop: 6 }}>
                A connected world of chocolate-making towns, warm friendships and clever little adventures for children, teens &amp; families.
              </p>
            )}
            {footerOpen === 'disclaimer' && (
              <p className="pk-body" style={{ fontSize: 11, marginTop: 6 }}>
                Our towns, characters and stories are fictional. Cocoa Coins unlock digital content inside ToffeeTowns.
              </p>
            )}
            <div style={{ fontSize: 10, color: '#a8a29e', marginTop: 3 }}>
              © {new Date().getFullYear()} Toffeetowns Studios · CY 801
            </div>
          </footer>
        </div>
      </main>

      {/* ── 5-Tab Bottom Dock (Home · Playhouse · Cottage · Treasury · Others) ── */}
      <nav className="pk-dock" aria-label="Pocket navigation">
        {[
          { id: 'home', label: 'Home', ico: '🏠' },
          { id: 'playhouse', label: 'Playhouse', ico: '🎭' },
          { id: 'cottage', label: 'Cottage', ico: '🏡' },
          { id: 'treasury', label: 'Treasury', ico: '🪙' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            className={`pk-dock-btn${tab === item.id && !othersOpen ? ' is-active' : ''}`}
            onClick={() => {
              setOthersOpen(false);
              setTab(item.id);
            }}
          >
            <span className="ico" aria-hidden="true">{item.ico}</span>
            <span>{item.label}</span>
          </button>
        ))}
        <button
          type="button"
          className={`pk-dock-btn${othersOpen ? ' is-active' : ''}`}
          aria-expanded={othersOpen}
          onClick={() => setOthersOpen((v) => !v)}
        >
          <span className="ico" aria-hidden="true">✦</span>
          <span>Others</span>
        </button>
      </nav>

      {/* ── Animated Others Boxed-Page Sheet ── */}
      {othersOpen && (
        <div className="pk-others-bg" onClick={() => setOthersOpen(false)}>
          <div className="pk-others-sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="All other pages">
            <div className="pk-others-head">
              <div>
                <span className="pk-kicker">✦ Explore More</span>
                <h2 className="pk-h2" style={{ fontSize: 19, marginTop: 4 }}>All Town Pages</h2>
              </div>
              <button
                type="button"
                className="pk-btn-dark"
                style={{ flex: '0 0 auto', padding: '6px 12px', fontSize: 11 }}
                onClick={() => setOthersOpen(false)}
              >
                ✕ Close
              </button>
            </div>
            <div className="pk-others-grid">
              {[
                { ico: '🏆', title: 'Town Leaders', sub: 'Top 10 + Your Rank', href: '/leaders' },
                { ico: '🏅', title: 'Town Badges', sub: `${earnedLiveBadges} / ${liveBadges.length} Earned`, href: '/leaders?tab=badges' },
                { ico: '📰', title: 'The Chocolate Daily', sub: 'Live Town Newspaper', href: '/town-newspaper' },
                { ico: '📖', title: 'Town Anecdotes', sub: 'Free Daily Tales', href: '/town-anecdotes' },
                { ico: '🏛️', title: 'Town Center', sub: 'Explore All 3 Towns', href: '/town-center' },
                { ico: '🔍', title: 'Town Mysteries', sub: '3-Stage Choice Stories', href: '/town-puzzles' },
                { ico: '⚖️', title: 'Town Sparks', sub: 'Faction Clashes & Votes', href: '/town-faction' },
                { ico: '✨', title: 'Town Bytes', sub: 'Quick Lore Cards', href: '/town-bytes' },
              ].map((item, idx) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="pk-others-box"
                  style={{ animationDelay: `${idx * 45}ms` }}
                  onClick={() => setOthersOpen(false)}
                >
                  <span className="pk-ob-ico" aria-hidden="true">{item.ico}</span>
                  <strong>{item.title}</strong>
                  <small>{item.sub}</small>
                </Link>
              ))}
              <button
                type="button"
                className="pk-others-box"
                style={{ animationDelay: '360ms', gridColumn: '1 / -1', flexDirection: 'row', alignItems: 'center', gap: 12 }}
                onClick={() => {
                  setOthersOpen(false);
                  setShowLetter(true);
                }}
              >
                <span className="pk-ob-ico" aria-hidden="true" style={{ marginBottom: 0 }}>📜</span>
                <div>
                  <strong>Welcome Letter</strong>
                  <small style={{ display: 'block' }}>A note from Yogesh S Iyer · CY 801</small>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Welcome Letter Modal (Crisp Readable!) ── */}
      {showLetter && (
        <div className="pk-modal-bg" onClick={() => setShowLetter(false)}>
          <div className="pk-glass is-gold pk-modal" onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 38, marginBottom: 6 }}>📜</div>
            <span className="pk-kicker">Not medieval. Not Victorian. Not 1900s. · 801, Chocolate Era.</span>
            <h2 className="pk-h2" style={{ marginTop: 10, marginBottom: 14, fontSize: 24 }}>
              Dear {isRegistered && userName ? userName : 'Traveller'},
            </h2>
            <div className="pk-letter-box">
              <p className="pk-serif" style={{ margin: 0 }}>
                Welcome to the Commonwealth of ChocoBrook — a realistic early-modern civilisation built on master craftsmanship and clean energy (timber, brass, copper, cacao fibre, canvas, stone &amp; glass — zero steel, petrol, or smog), where every lane hides a laugh.
              </p>
              <p className="pk-serif" style={{ margin: 0 }}>
                Start in our three launch towns: <strong style={{ color: '#fde047' }}>Caramel Cove</strong> (canals &amp; electric beacons), <strong style={{ color: '#fde047' }}>Cocoa Canyon</strong> (suspension bridges &amp; roasting kilns), and <strong style={{ color: '#fde047' }}>Banoffee Valley</strong> (The Fruit &amp; Creamery Capital).
              </p>
              <p className="pk-serif" style={{ margin: 0 }}>
                Read today’s free Town Anecdotes, meet each town’s starcast, solve playful Town Mysteries, and settle into your cozy cottage. The stories are waiting whenever you are!
              </p>
              <div style={{ borderTop: '1px solid rgba(251,191,36,0.25)', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 12, color: '#fde68a' }}>
                <span>— Yogesh S Iyer · Toffeetowns Studios</span>
                <span>✦ Confection Year 801</span>
              </div>
            </div>
            <div className="pk-btn-row" style={{ marginTop: 18 }}>
              <button type="button" className="pk-btn-gold" onClick={() => setShowLetter(false)}>
                Enter ToffeeTowns →
              </button>
              <button type="button" className="pk-btn-dark" style={{ flex: '0 0 auto', padding: '11px 18px' }} onClick={() => setShowLetter(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Tappable Starcast Character Bio Modal ── */}
      {selectedChar && (
        <div className="pk-modal-bg" onClick={() => setSelectedChar(null)}>
          <div className="pk-glass is-gold pk-modal" onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center' }}>
            <img
              src={selectedChar.image}
              alt={selectedChar.name}
              style={{ width: 124, height: 124, borderRadius: '999px', objectFit: 'cover', border: '3px solid #fbbf24', margin: '0 auto 12px', display: 'block', boxShadow: '0 10px 26px rgba(0,0,0,0.55)' }}
            />
            <span className="pk-kicker">{activeTownMeta.name} Starcast</span>
            <h2 className="pk-h2" style={{ marginTop: 8, fontSize: 22 }}>{selectedChar.name}</h2>
            <p className="pk-body" style={{ color: '#fde68a', fontWeight: 700, marginTop: 2 }}>{selectedChar.role}</p>
            {(selectedChar.location || selectedChar.visual) && (
              <div className="pk-letter-box" style={{ marginTop: 12 }}>
                {selectedChar.location && (
                  <p className="pk-body" style={{ margin: 0, fontSize: 12.5 }}>
                    <strong style={{ color: '#fde047' }}>📍 Location:</strong> {selectedChar.location}
                  </p>
                )}
                {selectedChar.visual && (
                  <p className="pk-serif" style={{ margin: 0, fontSize: 13 }}>
                    {selectedChar.visual}
                  </p>
                )}
              </div>
            )}
            <div className="pk-btn-row" style={{ marginTop: 16 }}>
              <button type="button" className="pk-btn-gold" onClick={() => setSelectedChar(null)}>
                Close Card
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
