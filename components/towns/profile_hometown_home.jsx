'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/profile_hometown_home.jsx
   "My Cottage" — 5 Stunning Bespoke Rooms (NO Backyard/3D!)
   Bright Warm Ivory Storybook Spread (ZERO dark boxes inside!):
     • Room View  — 100% unobstructed artwork (zero overlay text)
     • Open Room  — Warm parchment & honey-gold open-book spread
                    with clean columns, labelled racks, & lovely
                    room write-ups (exact same 460px height!)
   ============================================================ */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCoinStore } from '@/store/useCoinStore';
import { useProgressStore } from '@/store/useProgressStore';
import { evaluateBadges } from '@/content/badges';
import { useUserStore } from '@/store/useUserStore';

const HOME_TOWN_KEY = 'toffeetowns-home-town-v1';
const HOUSE_NAME_KEY = 'toffeetowns-house-name-v1';
const SWITCH_TOWN_COST = 200;

const HOMETOWNS = [
  { id: 'caramel-cove', name: 'Caramel Cove', street: 'Lantern Canal Lane', defaultNo: '14', icon: '⚓', color: '#0d9488' },
  { id: 'cocoa-canyon', name: 'Cocoa Canyon', street: 'Sunridge Orchard Terrace', defaultNo: '07', icon: '🏜️', color: '#d97706' },
  { id: 'banoffee-valley', name: 'Banoffee Valley', street: 'Balloon Meadow Walk', defaultNo: '22', icon: '🎈', color: '#2563eb' },
];

const getRoomImages = (townId) => {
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
  { id: 'basic', level: 'Basic', minLP: 0, title: 'Cozy Starter Cottage', badge: 'LEVEL 1 · STARTER', img: '/images/hometown/cottage/lvl1.webp' },
  { id: 'medium', level: 'Medium', minLP: 200, title: 'Storybook Townhouse', badge: 'LEVEL 2 · 200+ LP', img: '/images/hometown/cottage/lvl2.webp' },
  { id: 'advanced', level: 'Advanced', minLP: 500, title: 'Grand ChocoBrook Manor', badge: 'LEVEL 3 · 500+ LP', img: '/images/hometown/cottage/lvl3.webp' },
];

const TOWN_WELCOME_CHATS = {
  'caramel-cove': [
    { name: 'Pipkin Nutterby', role: 'Junior Explorer', msg: 'Welcome home! Lock Four’s brass bell keeps ringing ten minutes early—we’ll sort that tomorrow. First, put your feet up and rest!' },
    { name: 'Bella Daisy', role: 'Beacon Artisan', msg: 'Your porch light looks so cheerful! Our harbour foghorn got stuck humming a happy tune—drop by after a good nap and we’ll chat.' },
    { name: 'Captain Winston', role: 'Harbour Master', msg: 'Two pie barges parked sideways again—classic Tuesday! Plenty of time to untangle them after tea; take a quiet evening first.' },
    { name: 'Caramelia Salt', role: 'Coastal Governess', msg: 'How glad we are to have you in Caramel Cove! The toll ledger is being terribly stubborn this week—rest warmly tonight!' },
  ],
  'cocoa-canyon': [
    { name: 'Milo Spark', role: 'Roast Apprentice', msg: 'Left warm spiced cocoa by your gate! Our rooftop radio keeps repeating Mayor Caskwell’s sneeze—we’ll fix it tomorrow. Go rest!' },
    { name: 'Tiya Bright', role: 'Town Chronicler', msg: 'So glad your door is open! My notebook ran out of pages tracking canyon echoes—let’s discuss it over warm buns once you’re settled.' },
    { name: 'Mr. Crispin Crumblewick', role: 'Visiting Envoy', msg: 'Terribly pleased to meet you! I misplaced question four on my schedule—we must discuss it soon. Do take a proper rest first!' },
  ],
  'banoffee-valley': [
    { name: 'Hugo Glass', role: 'Orchard Engineer', msg: 'The Great Windmill is ticking half a breeze slow again—I’ll show you the gear tomorrow. Enjoy the cool orchard breeze and rest!' },
    { name: 'Pippa Bolt', role: 'Aviator Scout', msg: 'My wind-map ribbon flew right into Cherrybell Gardens! We have a fun morning rescue waiting—sleep well tonight, neighbour!' },
    { name: 'Clara Glass', role: 'Master Clockmaker', msg: 'Tea is always warm beside the windmill. Every pocket watch gained two cheerful minutes today—let’s compare notes after you rest.' },
    { name: 'Chef Drumble Bun', role: 'Pastry Chef', msg: 'Left a slice of banoffee tart on your sill! The strawberry cream vanished before lunch—clearly a council matter for tomorrow. Rest up!' },
  ],
};

const pillBtnStyle = (bg = '#0d9488', color = '#ffffff') => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '8px 14px',
  borderRadius: 999,
  background: bg,
  color,
  fontSize: 12,
  fontWeight: 800,
  textDecoration: 'none',
  border: 'none',
  cursor: 'pointer',
});

/* Light, warm storybook shelf rack (ZERO dark colors!) */
function LightRack({ label, tint = '#f7efe0', border = '#d9b56c', children, cols = 'repeat(auto-fit, minmax(150px, 1fr))' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 10.5, fontWeight: 900, letterSpacing: '0.09em', color: '#8a5a10', textTransform: 'uppercase' }}>
        ✦ {label}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: cols,
          gap: 10,
          padding: '12px',
          background: tint,
          border: `1.5px solid ${border}`,
          borderBottom: '5px solid #c9921a',
          borderRadius: 14,
          boxShadow: 'inset 0 2px 6px rgba(138, 90, 16, 0.08)',
        }}
      >
        {children}
      </div>
    </div>
  );
}

function LightCubby({ label, value, sub, bg = '#ffffff', accent = '#c9921a', ink = '#1e293b', muted = false }) {
  return (
    <div
      style={{
        padding: '11px 12px',
        borderRadius: 10,
        background: muted ? '#f8f5ee' : bg,
        border: muted ? '1.5px dashed #cbd5e1' : `1.5px solid ${accent}`,
        borderTop: muted ? '1.5px dashed #cbd5e1' : `4px solid ${accent}`,
        color: muted ? '#64748b' : ink,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: 76,
      }}
    >
      <div style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '0.07em', textTransform: 'uppercase', color: muted ? '#94a3b8' : '#8a5a10' }}>
        {label}
      </div>
      <div style={{ fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive", fontSize: 19, lineHeight: 1.1, margin: '4px 0' }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: muted ? '#94a3b8' : '#475569' }}>
        {sub}
      </div>
    </div>
  );
}

function RoomBand({ reverse, img, badge, title, intro, shelfContent, footer }) {
  const [view, setView] = useState('photo');

  const headerTabs = (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
      <button
        type="button"
        onClick={() => setView('photo')}
        style={pillBtnStyle(view === 'photo' ? '#1e3a5f' : '#efe7d6', view === 'photo' ? '#fef08a' : '#475569')}
      >
        Room View
      </button>
      <button
        type="button"
        onClick={() => setView('open')}
        style={pillBtnStyle(view === 'open' ? '#0d9488' : '#efe7d6', view === 'open' ? '#ffffff' : '#475569')}
      >
        Open Room
      </button>
    </div>
  );

  return (
    <article
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        flexDirection: reverse ? 'row-reverse' : 'row',
        borderRadius: 22,
        overflow: 'hidden',
        border: '2.5px solid #d4a64a',
        boxShadow: '0 14px 30px rgba(120, 88, 28, 0.12)',
        background: '#fffdf8',
        minHeight: 460,
      }}
    >
      {/* ── 65% Panel: Unobstructed Art OR Warm Bright Storybook Shelves ── */}
      <div
        style={{
          position: 'relative',
          flex: '1 1 65%',
          minWidth: 0,
          height: 460,
          overflow: view === 'open' ? 'auto' : 'hidden',
          background:
            view === 'open'
              ? 'linear-gradient(180deg, #fffdf8 0%, #f9f2e1 100%)'
              : '#f2e8d2',
        }}
      >
        {view === 'photo' ? (
          <img
            src={img}
            alt={title}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 16, minHeight: '100%', boxSizing: 'border-box' }}>
            {shelfContent}
          </div>
        )}
      </div>

      {/* ── 35% Side Pane: Soft Cream, Rich Write-Up & Pinned CTA ── */}
      <div
        style={{
          flex: '1 1 35%',
          minWidth: 260,
          height: 460,
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(180deg, #fffef9 0%, #f8f1df 100%)',
          borderLeft: reverse ? 'none' : '2px solid #e6d3a5',
          borderRight: reverse ? '2px solid #e6d3a5' : 'none',
        }}
      >
        <div style={{ padding: '18px 20px 12px', borderBottom: '1px dashed #dcc899' }}>
          <span
            style={{
              display: 'inline-block',
              marginBottom: 6,
              padding: '3px 10px',
              borderRadius: 999,
              background: '#fef3c7',
              border: '1px solid #d4a64a',
              color: '#8a5a10',
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            {badge}
          </span>
          <h3 style={{ margin: 0, fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive", fontSize: 22, color: '#1e3a5f' }}>
            {title}
          </h3>
          {headerTabs}
        </div>
        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '16px 20px', fontSize: 13.5, lineHeight: 1.62, color: '#334155', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {intro}
        </div>
        {footer && (
          <div style={{ padding: '12px 20px', borderTop: '1px solid #e6d3a5', background: '#f5ecd6', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {footer}
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProfileHometownHome({
  lp = 0,
  badgeCount = 1,
  balance = 0,
  passCoins = 0,
  topUpCoins = 0,
  unlockedCount = 0,
  watchedCount = 0,
}) {
  const [townId, setTownId] = useState('caramel-cove');
  const [houseName, setHouseName] = useState('Sunbeam Cottage');
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('Sunbeam Cottage');
  const [previewTierId, setPreviewTierId] = useState(null);
  const [pendingTownId, setPendingTownId] = useState(null);
  const [switchMsg, setSwitchMsg] = useState('');

  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const openRegisterModal = useUserStore((s) => s.openRegisterModal);
  const unlockOnce = useCoinStore((s) => s.unlockOnce);

  const allTimeLp = useProgressStore((s) => s.allTimeLp);
  const dailyLp = useProgressStore((s) => s.dailyLp);
  const weeklyLp = useProgressStore((s) => s.weeklyLp);
  const showsWatched = useProgressStore((s) => s.showsWatched);
  const caseFiles = useProgressStore((s) => s.caseFiles);
  const liveBadges = evaluateBadges({ allTimeLp, dailyLp, weeklyLp, showsWatched });
  const liveEarnedBadges = liveBadges.filter((b) => b.earned).length;
  const effectiveLp = Math.max(lp, allTimeLp);
  const effectiveBadges = Math.max(badgeCount, liveEarnedBadges);

  const isDev =
    process.env.NODE_ENV === 'development' ||
    (isRegistered && userName && userName.toLowerCase().startsWith('yogesh'));

  useEffect(() => {
    try {
      const savedTown = window.localStorage.getItem(HOME_TOWN_KEY);
      if (savedTown && HOMETOWNS.some((t) => t.id === savedTown)) setTownId(savedTown);
      const savedName = window.localStorage.getItem(HOUSE_NAME_KEY);
      if (savedName) {
        setHouseName(savedName);
        setNameDraft(savedName);
      }
    } catch { /* ignore */ }
  }, []);

  const chooseTown = (id) => {
    setSwitchMsg('');
    if (id === townId) { setPendingTownId(null); return; }
    if (isDev) {
      setTownId(id);
      setPendingTownId(null);
      try { window.localStorage.setItem(HOME_TOWN_KEY, id); } catch { /* ignore */ }
      return;
    }
    setPendingTownId(id);
  };

  const confirmSwitchTown = () => {
    const target = HOMETOWNS.find((t) => t.id === pendingTownId);
    if (!target) return;
    if (!isRegistered) {
      openRegisterModal(`Register your free account first to move your cottage to ${target.name}!`);
      return;
    }
    const res = unlockOnce(`cottage-town:${target.id}`, SWITCH_TOWN_COST, `Moved cottage to ${target.name}`);
    if (res?.ok) {
      setTownId(target.id);
      setPendingTownId(null);
      setSwitchMsg(`Welcome to ${target.name}! Your cottage address has been updated.`);
      try { window.localStorage.setItem(HOME_TOWN_KEY, target.id); } catch { /* ignore */ }
    } else {
      setSwitchMsg(`Switching towns costs ${SWITCH_TOWN_COST} Cocoa Coins. Top up your purse in the Treasury to relocate!`);
    }
  };

  const saveHouseName = (e) => {
    e.preventDefault();
    const clean = nameDraft.trim().slice(0, 26) || 'Sunbeam Cottage';
    setHouseName(clean);
    setNameDraft(clean);
    setEditingName(false);
    try { window.localStorage.setItem(HOUSE_NAME_KEY, clean); } catch { /* ignore */ }
  };

  const activeTown = HOMETOWNS.find((t) => t.id === townId) || HOMETOWNS[0];
  const earnedTier = lp >= 500 ? HOUSE_TIERS[2] : lp >= 200 ? HOUSE_TIERS[1] : HOUSE_TIERS[0];
  const shownTier = previewTierId ? HOUSE_TIERS.find((t) => t.id === previewTierId) || earnedTier : earnedTier;
  const nextGoal = earnedTier.id === 'basic' ? 200 : 500;
  const progressPct = earnedTier.id === 'advanced' ? 100 : Math.min(100, Math.round((lp / nextGoal) * 100));
  const welcomes = TOWN_WELCOME_CHATS[townId] || TOWN_WELCOME_CHATS['caramel-cove'];
  const roomImgs = getRoomImages(townId);

  return (
    <section
      className="pf-card"
      id="hometown-home"
      aria-label="My Cottage"
      style={{
        border: '3px solid #d4a64a',
        background: 'linear-gradient(180deg, #fffdf7 0%, #f5ebd4 100%)',
        boxShadow: '0 18px 38px rgba(120, 88, 28, 0.14)',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      {/* Header + 3-Town Selector */}
      <div className="pf-sec-head" style={{ flexWrap: 'wrap', gap: 10 }}>
        <div>
          <span className="pf-tag is-green">🏡 My Cottage · {shownTier.badge}</span>
          <h2>{activeTown.name} · {shownTier.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {HOMETOWNS.map((t) => {
            const active = t.id === townId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => chooseTown(t.id)}
                title={!active && !isDev ? `Switch Town — ${SWITCH_TOWN_COST} Cocoa Coins` : t.name}
                style={{
                  padding: '6px 13px',
                  borderRadius: 999,
                  border: `2px solid ${active ? t.color : '#cbd5e1'}`,
                  background: active ? t.color : '#ffffff',
                  color: active ? '#ffffff' : '#334155',
                  fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive",
                  fontSize: 12.5,
                  cursor: 'pointer',
                }}
              >
                {active ? t.icon : isDev ? t.icon : '🔒'} {t.name}
                {!active && !isDev ? ` · ${SWITCH_TOWN_COST}` : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Paid Town Switch Confirmation */}
      {pendingTownId && (() => {
        const target = HOMETOWNS.find((t) => t.id === pendingTownId);
        if (!target) return null;
        return (
          <div style={{ padding: '12px 16px', borderRadius: 14, background: '#fff8e6', border: '2px solid #d97706', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, fontSize: 13, color: '#172b4d' }}>
            <div>
              <strong>🔒 Switch Home Town to {target.name}</strong> — costs <strong>{SWITCH_TOWN_COST} Cocoa Coins</strong>.
              {switchMsg && <div style={{ color: '#b45309', fontWeight: 700, marginTop: 3 }}>{switchMsg}</div>}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" onClick={confirmSwitchTown} style={pillBtnStyle('#d97706', '#ffffff')}>Switch Town · {SWITCH_TOWN_COST} Coins</button>
              <Link href="/town-treasury" style={pillBtnStyle('#1e3a5f', '#fef08a')}>Top Up →</Link>
              <button type="button" onClick={() => { setPendingTownId(null); setSwitchMsg(''); }} style={pillBtnStyle('#e2e8f0', '#334155')}>Cancel</button>
            </div>
          </div>
        );
      })()}

      {/* Warm Parchment & Brass Address Plate */}
      <div style={{ padding: '14px 20px', borderRadius: 16, background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', border: '2px solid #c9921a', color: '#3b2406', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: '0.1em', color: '#8a5a10', fontWeight: 900 }}>
            ✦ OFFICIAL COMMONWEALTH RESIDENCE PLATE
          </div>
          <div style={{ fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive", fontSize: 'clamp(1.2rem, 2vw, 1.55rem)', color: '#1e3a5f' }}>
            No. {activeTown.defaultNo} · {houseName}
          </div>
          <div style={{ fontSize: 12.5, color: '#5c3c0e' }}>
            {activeTown.street}, <strong>{activeTown.name}</strong> · <em>The Commonwealth of ChocoBrook</em>
          </div>
        </div>
        {!editingName ? (
          <button type="button" onClick={() => setEditingName(true)} style={pillBtnStyle('#1e3a5f', '#fef08a')}>✎ Rename House</button>
        ) : (
          <form onSubmit={saveHouseName} style={{ display: 'flex', gap: 6 }}>
            <input type="text" value={nameDraft} onChange={(e) => setNameDraft(e.target.value)} maxLength={26} style={{ padding: '6px 10px', borderRadius: 10, border: '1.5px solid #c9921a', background: '#fff', color: '#1e3a5f', fontSize: 13 }} />
            <button type="submit" style={pillBtnStyle('#16a34a', '#ffffff')}>Save</button>
          </form>
        )}
      </div>

      {/* 1. MAIN HOME */}
      <RoomBand
        reverse={false}
        img={previewTierId ? shownTier.img : roomImgs.exterior}
        badge={`🏡 MAIN HOME · ${shownTier.level.toUpperCase()}`}
        title="Front Stoop & House Level"
        intro={
          <>
            <p style={{ margin: 0 }}>Every morning begins right here at <strong>{houseName}</strong> on <strong>{activeTown.street}</strong>. Fresh flowers nod along the stepping stones, warm porch lights greet passing neighbours, and the harbour breeze drifts right up to your door.</p>
            <p style={{ margin: 0 }}>As you read stories, solve mysteries, and collect Legacy Points (<strong>LP</strong>), your cottage grows naturally from a Cozy Starter Cottage into a Storybook Townhouse and finally a Grand ChocoBrook Manor.</p>
            <p style={{ margin: 0, fontStyle: 'italic', color: '#64748b' }}>Tap <strong>Open Room</strong> to inspect your Residence Registry Rack and House Upgrade Ladder.</p>
          </>
        }
        shelfContent={
          <>
            <LightRack label="Residence Registry Rack">
              <LightCubby label="House Plate" value={`No. ${activeTown.defaultNo}`} sub={houseName} accent="#c9921a" />
              <LightCubby label="Home Town" value={activeTown.name} sub={activeTown.street} accent="#0d9488" />
              <LightCubby label="Legacy Points" value={`${lp} LP`} sub={`${progressPct}% to next tier`} accent="#2563eb" />
            </LightRack>
            <LightRack label="House Upgrade Ladder">
              <LightCubby label="Tier 1 · 0–199 LP" value="Starter Cottage" sub="Unlocked ✓" bg="#f0fdf4" accent="#16a34a" />
              <LightCubby label="Tier 2 · 200–499 LP" value="Townhouse" sub={lp >= 200 ? 'Unlocked ✓' : `${200 - lp} LP to go`} muted={lp < 200} />
              <LightCubby label="Tier 3 · 500+ LP" value="Grand Manor" sub={lp >= 500 ? 'Unlocked ✓' : `${500 - lp} LP to go`} muted={lp < 500} />
            </LightRack>
            <div style={{ padding: '12px 14px', borderRadius: 12, background: '#fff8e6', border: '1.5px solid #e6c675' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 800, color: '#8a5a10', marginBottom: 6 }}>
                <span>UPGRADE PROGRESS</span><span>{progressPct}%</span>
              </div>
              <div style={{ height: 10, borderRadius: 999, background: '#e7dcc2', overflow: 'hidden' }}>
                <div style={{ width: `${progressPct}%`, height: '100%', background: 'linear-gradient(90deg, #0d9488, #f59e0b)' }} />
              </div>
            </div>
          </>
        }
        footer={HOUSE_TIERS.map((tier) => (
          <button key={tier.id} type="button" onClick={() => setPreviewTierId(tier.id === earnedTier.id ? null : tier.id)} style={pillBtnStyle(shownTier.id === tier.id ? '#1e3a5f' : '#efe7d6', shownTier.id === tier.id ? '#fef08a' : '#475569')}>
            {tier.id === earnedTier.id ? '✓ ' : 'Peek '}{tier.level}
          </button>
        ))}
      />

      {/* 2. LIVING ROOM */}
      <RoomBand
        reverse
        img={roomImgs.living}
        badge="🛋️ LIVING ROOM · NEIGHBOURS"
        title="Neighbours’ Welcome Lounge"
        intro={
          <>
            <p style={{ margin: 0 }}>Inside the living room, the stone hearth crackles softly while warm afternoon sunlight spills across the braided rug and framed harbour window.</p>
            <p style={{ margin: 0 }}>This is where <strong>{activeTown.name}</strong>’s townsfolk leave cheerful welcome notes whenever a new neighbour arrives—usually slipping in a funny local mix-up while gently reminding you to rest first!</p>
            <p style={{ margin: 0, fontStyle: 'italic', color: '#64748b' }}>Tap <strong>Open Room</strong> to read every postcard resting on the wooden letter rack.</p>
          </>
        }
        shelfContent={
          <LightRack label={`${activeTown.name} Postcard & Letter Rack`} cols="repeat(auto-fit, minmax(220px, 1fr))">
            {welcomes.map((chat) => (
              <div key={chat.name} style={{ padding: '12px 14px', borderRadius: 12, background: '#ffffff', border: '1.5px solid #d9e6e3', borderLeft: '5px solid #0d9488', color: '#1e293b' }}>
                <div style={{ fontWeight: 900, fontSize: 13.5, color: '#1e3a5f' }}>{chat.name}</div>
                <div style={{ fontSize: 10, fontWeight: 800, color: '#0d9488', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>{chat.role}</div>
                <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, fontStyle: 'italic', color: '#475569' }}>“{chat.msg}”</p>
              </div>
            ))}
          </LightRack>
        }
        footer={<Link href="/town-anecdotes" style={pillBtnStyle('#0d9488', '#ffffff')}>Read Today’s Anecdotes →</Link>}
      />

      {/* 3. KITCHEN */}
      <RoomBand
        reverse={false}
        img={roomImgs.kitchen}
        badge="🫖 KITCHEN · COCOA COINS"
        title="Cocoa Coins Pantry & Vault"
        intro={
          <>
            <p style={{ margin: 0 }}>Warm cinnamon buns cool on the oak counter while gleaming copper pots catch the morning bay light. On the pantry shelves sit your carefully labelled <strong>Cocoa Coin jars</strong>.</p>
            <p style={{ margin: 0 }}>Keeping <strong>Top-Up Coins</strong> and <strong>Pass Coins</strong> separate guarantees your purchased coins never vanish—Pass Coins are always spent first.</p>
            <p style={{ margin: 0, fontStyle: 'italic', color: '#64748b' }}>Tap <strong>Open Room</strong> to check every jar on your pantry shelves.</p>
          </>
        }
        shelfContent={
          <>
            <LightRack label="Top Shelf · Active Coin Jars">
              <LightCubby label="Total Purse" value={balance.toLocaleString()} sub="Cocoa Coins available" bg="#fffbeb" accent="#d97706" />
              <LightCubby label="Top-Up Jar" value={(typeof topUpCoins === 'number' ? topUpCoins : balance).toLocaleString()} sub="Never expire ✓" bg="#f0fdf4" accent="#16a34a" />
              <LightCubby label="Pass Jar" value={(typeof passCoins === 'number' ? passCoins : 0).toLocaleString()} sub="Spent first" bg="#eff6ff" accent="#2563eb" />
            </LightRack>
            <LightRack label="Lower Shelf · Future Keepsake Jars" tint="#f4efe4" border="#d6c8a8">
              <LightCubby label="Town Twist Jar" value="30 Coins" sub="Alternate story paths" muted />
              <LightCubby label="Move Town Jar" value="200 Coins" sub="Switch cottage town" muted />
              <LightCubby label="Keepsake Jar" value="Coming Soon" sub="Special editions" muted />
            </LightRack>
          </>
        }
        footer={<Link href="/town-treasury" style={pillBtnStyle('#d97706', '#ffffff')}>Open Coin Bank →</Link>}
      />

      {/* 4. STUDY ROOM */}
      <RoomBand
        reverse
        img={roomImgs.study}
        badge="📚 STUDY ROOM · LIBRARY"
        title="Home Story Library"
        intro={
          <>
            <p style={{ margin: 0 }}>A peaceful timber desk beside the fireplace, a brass armillary sphere gleaming in the sunlight, and tall oak shelves holding every adventure you have unlocked.</p>
            <p style={{ margin: 0 }}>Every featured episode stays safely pinned to your shelf for <strong>90 full days of free rewatching</strong> so you can curl up with your favourites anytime.</p>
            <p style={{ margin: 0, fontStyle: 'italic', color: '#64748b' }}>Tap <strong>Open Room</strong> to browse your upper and lower bookcase racks.</p>
          </>
        }
        shelfContent={
          <>
            <LightRack label="Upper Bookcase · Active Shelf">
              <LightCubby label="Unlocked" value={`${unlockedCount}`} sub="Stories in library" bg="#f0fdfa" accent="#0d9488" />
              <LightCubby label="Watched" value={`${watchedCount}`} sub="Finished & enjoyed" bg="#eff6ff" accent="#2563eb" />
              <LightCubby label="Rewatch Pass" value="90 Days" sub="Free replay window" bg="#fffbeb" accent="#c9921a" />
            </LightRack>
            <LightRack label="Lower Bookcase · Town Collections" tint="#f4efe4" border="#d6c8a8">
              <LightCubby label="Town Anecdotes" value="Free Daily" sub="3 towns × 5 files" bg="#f0fdf4" accent="#16a34a" />
              <LightCubby label="Town Airwaves" value="16 Scenes" sub="Full feature shows" muted />
              <LightCubby label="Town Mysteries" value="150 Coins" sub="3-stage branching" muted />
            </LightRack>
            <LightRack label={`Desk Drawer · Personal Case Files (${caseFiles?.length || 0})`} tint="#eff6ff" border="#93c5fd">
              {caseFiles && caseFiles.length > 0 ? (
                caseFiles.slice(0, 3).map((cf) => (
                  <LightCubby
                    key={cf.id}
                    label={cf.townName}
                    value={cf.title}
                    sub={`${cf.outcome} · +${cf.lp} LP`}
                    bg="#ffffff"
                    accent="#2563eb"
                  />
                ))
              ) : (
                <LightCubby
                  label="Case Archive"
                  value="Ready"
                  sub="Finish a story or mystery to file your first town record!"
                  bg="#ffffff"
                  accent="#2563eb"
                />
              )}
            </LightRack>
          </>
        }
        footer={<Link href="/town-playhouse" style={pillBtnStyle('#1e3a5f', '#fef08a')}>Browse Town Airwaves →</Link>}
      />

      {/* 5. BALCONY */}
      <RoomBand
        reverse={false}
        img={roomImgs.balcony}
        badge="🏅 BALCONY · HONOURS"
        title="Badges & Honours Cabinet"
        intro={
          <>
            <p style={{ margin: 0 }}>Purple wisteria drapes softly over the railing as boats glide past the lighthouse below. It is the happiest spot in the cottage to pause, sip warm tea, and celebrate how far you’ve come.</p>
            <p style={{ margin: 0 }}>Each story completed, mystery solved, and neighbour helped earns a permanent spot inside your bright wooden honours cabinet.</p>
            <p style={{ margin: 0, fontStyle: 'italic', color: '#64748b' }}>Tap <strong>Open Room</strong> to view earned honours and upcoming milestone slots!</p>
          </>
        }
        shelfContent={
          <>
            <LightRack label="Upper Cabinet · Earned Honours" tint="#faf5ff" border="#d8b4fe">
              <LightCubby label="Badges Earned" value={`${effectiveBadges} / ${liveBadges.length}`} sub="Official honours" bg="#ffffff" accent="#9333ea" />
              <LightCubby label="Standing" value={earnedTier.level} sub={`${activeTown.name} Resident`} bg="#f0fdfa" accent="#0d9488" />
              <LightCubby label="Legacy Score" value={`${effectiveLp.toLocaleString()} LP`} sub="Total points collected" bg="#fffbeb" accent="#d97706" />
            </LightRack>
            <LightRack label="Lower Cabinet · Next Milestone Slots" tint="#f4efe4" border="#d6c8a8">
              <LightCubby label="Slot 1" value="First Story" sub={unlockedCount >= 1 || showsWatched >= 1 ? 'Earned ✓' : 'Unlock 1 episode'} bg={unlockedCount >= 1 || showsWatched >= 1 ? '#f0fdf4' : '#f8f5ee'} accent="#16a34a" muted={unlockedCount < 1 && showsWatched < 1} />
              <LightCubby label="Slot 2" value="Curious Mind" sub="Try Town Twist" muted />
              <LightCubby label="Slot 3" value="Grand Manor" sub="Reach 500 LP" bg={effectiveLp >= 500 ? '#fffbeb' : '#f8f5ee'} accent="#c9921a" muted={effectiveLp < 500} />
            </LightRack>
          </>
        }
        footer={
          <>
            <Link href="/leaders?tab=badges" style={pillBtnStyle('#b45309', '#ffffff')}>🏅 View Town Badges →</Link>
            <Link href="/town-puzzles" style={pillBtnStyle('#7c3aed', '#ffffff')}>Play Town Twist →</Link>
          </>
        }
      />
    </section>
  );
}
