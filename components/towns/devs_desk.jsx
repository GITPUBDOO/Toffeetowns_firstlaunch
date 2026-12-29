'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/devs_desk.jsx
   PRIVATE DEVELOPER CONTROL CENTER (/devs-desk · Yogesh Only)
   Clean town-scoped React architecture — pick ONE town and every
   reusable section container updates together automatically:
     1) <DevsDeskProducts /> · Story Products, Domains & Ratings
     2) <DevsDeskCast />     · Verified WebP Starcast (4×4 grid)
     3) <DevsDeskDna />      · Trade, Exports, Economy & Transport
     4) <DevsDeskSystem />   · Switches, Quick Links & Notes
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/useUserStore';
import { TOWN_CATALOG_10 } from '@/content/town-catalog-10';
import { TOFFEETOWNS } from '@/content/toffeetowns';
import { CARAMEL_COVE_COUNCIL_CAPERS, ECLAIR_SQUARE_FACTIONS } from '@/content/faction-eclair-square';
import { TOWN_DUOS_STORIES } from '@/content/caramel-cove-town-duos';
import DevsDeskDropdown from '@/components/towns/devs_desk_dropdown';
import DevsDeskProducts from '@/components/towns/devs_desk_products';
import DevsDeskCast from '@/components/towns/devs_desk_cast';
import DevsDeskDna from '@/components/towns/devs_desk_dna';
import DevsDeskSystem from '@/components/towns/devs_desk_system';

const STORAGE_TOGGLES = 'toffeetowns-dev-toggles-v2';
const STORAGE_APPROVALS = 'toffeetowns-dev-approvals-v2';
const STORAGE_SCORES = 'toffeetowns-dev-scores-v1';
const STORAGE_NOTES = 'toffeetowns-dev-notes-v1';

const DOMAIN_OPTIONS = [
  { value: 'all', label: 'All Domains', icon: '🎯', color: '#1d4ed8', badge: 'FULL' },
  { value: 'gossip', label: 'Gossip', icon: '💬', color: '#db2777', badge: 'FUN' },
  { value: 'politics', label: 'Politics', icon: '⚖️', color: '#7c3aed', badge: 'COUNCIL' },
  { value: 'trade', label: 'Trade', icon: '📦', color: '#d97706', badge: 'CARGO' },
  { value: 'transport', label: 'Transport', icon: '🚂', color: '#2563eb', badge: 'TRANSIT' },
  { value: 'health', label: 'Health', icon: '🩺', color: '#16a34a', badge: 'CARE' },
  { value: 'weather', label: 'Weather', icon: '🌦️', color: '#0284c7', badge: 'SKY' },
  { value: 'nature', label: 'Nature', icon: '🌼', color: '#15803d', badge: 'FLORA' },
  { value: 'mystery', label: 'Mystery', icon: '🧩', color: '#0d9488', badge: 'CLUES' },
  { value: 'craft', label: 'Craft & Invention', icon: '⚙️', color: '#ea580c', badge: 'BUILD' },
];
const DOMAIN_META = Object.fromEntries(DOMAIN_OPTIONS.filter((d) => d.value !== 'all').map((d) => [d.value, d]));

const AIRWAVES_LIVE = [
  { id: 'aw-radio-cyn', townId: 'cocoa-canyon', town: 'Cocoa Canyon', domain: 'gossip', title: 'The Radio That Fooled Everyone', meta: '16 sc · WebP complete', art: 9.8, dialogue: 9.6, pacing: 9.5, webp: 9.6, ready: 9.6, href: '/town-playhouse?townId=cocoa-canyon&fileId=gossip#cocoa-canyon-gossip-radio-fooled-everyone' },
  { id: 'aw-tuesday', townId: 'caramel-cove', town: 'Caramel Cove', domain: 'gossip', title: 'The Day Tuesday Came Twice', meta: '16 sc', art: 9.5, dialogue: 9.5, pacing: 9.0, webp: 9.0, ready: 9.5, href: '/town-playhouse?townId=caramel-cove&fileId=gossip#caramel-cove-gossip-tuesday-twice' },
  { id: 'aw-pier', townId: 'caramel-cove', town: 'Caramel Cove', domain: 'gossip', title: 'The Pier Bakery Mishap', meta: '15 sc', art: 9.5, dialogue: 9.0, pacing: 9.0, webp: 9.0, ready: 9.2, href: '/town-playhouse?townId=caramel-cove&fileId=gossip#caramel-cove-gossip-pier-bakery-mishap' },
  { id: 'aw-pecans', townId: 'caramel-cove', town: 'Caramel Cove', domain: 'trade', title: 'The Missing Pecans of Lock Two', meta: '16 sc', art: 9.5, dialogue: 9.0, pacing: 9.0, webp: 9.0, ready: 9.2, href: '/town-playhouse?townId=caramel-cove&fileId=trade#caramel-cove-trade-missing-pecans' },
  { id: 'aw-moon', townId: 'caramel-cove', town: 'Caramel Cove', domain: 'gossip', title: 'The Missing Moon-Pies', meta: '14 sc', art: 9.0, dialogue: 9.2, pacing: 9.2, webp: 9.0, ready: 9.1, href: '/town-playhouse?townId=caramel-cove&fileId=gossip#storybook-caramel-cove-missing-moon-pies' },
  { id: 'aw-queue', townId: 'caramel-cove', town: 'Caramel Cove', domain: 'transport', title: 'Same Lock, Wrong Queue', meta: '14 sc', art: 8.8, dialogue: 8.8, pacing: 8.7, webp: 9.0, ready: 8.8, href: '/town-playhouse?townId=caramel-cove&fileId=transport#storybook-caramel-cove-same-lock-wrong-queue' },
  { id: 'aw-spare', townId: 'caramel-cove', town: 'Caramel Cove', domain: 'gossip', title: 'Pipkin’s Spare Pair', meta: '14 sc', art: 8.8, dialogue: 8.5, pacing: 8.6, webp: 9.0, ready: 8.7, href: '/town-playhouse?townId=caramel-cove&fileId=gossip#storybook-caramel-cove-pipkins-spare-pair' },
  { id: 'aw-loaf', townId: 'caramel-cove', town: 'Caramel Cove', domain: 'trade', title: 'The Loaf That Cost a Fortune', meta: '14 sc', art: 9.0, dialogue: 8.8, pacing: 9.2, webp: 9.0, ready: 9.0, href: '/town-playhouse?townId=caramel-cove&fileId=trade#storybook-caramel-cove-loaf' },
  { id: 'aw-magnet', townId: 'caramel-cove', town: 'Caramel Cove', domain: 'health', title: 'The Magnet That Collected the Morning', meta: '14 sc', art: 8.9, dialogue: 8.6, pacing: 8.8, webp: 9.0, ready: 8.8, href: '/town-playhouse?townId=caramel-cove&fileId=health#storybook-caramel-cove-magnet-morning' },
  ...TOWN_CATALOG_10.slice(1).map((t) => ({
    id: `aw-plan-${t.townId}`, townId: t.townId, town: t.townName, domain: 'weather', title: t.airwaves.title, meta: 'Catalog text only',
    art: '-', dialogue: 7.0, pacing: '-', webp: '-', ready: 3.0, href: `/town-playhouse?townId=${t.townId}`,
  })),
];

const ANECDOTE_ITEMS = TOWN_CATALOG_10.map((t) => ({
  id: `an-${t.townId}`, townId: t.townId, town: t.townName, domain: 'gossip',
  title: `${t.townName} · Everyday Buzz`, meta: t.townId === 'caramel-cove' || t.townId === 'cocoa-canyon' ? 'FREE · Live Engine' : 'Planned',
  art: t.townId === 'caramel-cove' ? 8.0 : '-', dialogue: 8.0, pacing: 8.5, webp: 8.5, ready: t.townId === 'caramel-cove' ? 8.0 : 4.0,
  href: `/town-anecdotes?townId=${t.townId}&dev=1`,
}));

const BYTE_ITEMS = [
  ...TOWN_DUOS_STORIES.map((s) => ({
    id: `by-story-${s.id}`, townId: s.townId, town: s.townName, domain: s.id === 'flowers-missing' ? 'nature' : 'gossip',
    title: `${s.title} (${s.heroName})`, meta: '12 sc · WebP complete',
    art: s.rating.art, dialogue: s.rating.dialogue, pacing: s.rating.pacing, webp: s.rating.webp, ready: s.rating.overall,
    href: `/town-bytes?hero=${s.heroKey}`,
  })),
  ...TOWN_CATALOG_10.slice(1).map((t) => ({
    id: `by-${t.townId}`, townId: t.townId, town: t.townName, domain: 'craft',
    title: t.bytes.title, meta: 'Catalog text only', art: '-', dialogue: 7.8, pacing: 8.0, webp: 8.5, ready: 3.5, href: '/town-bytes',
  })),
];

const FACTION_ITEMS = [
  { id: `fc-${CARAMEL_COVE_COUNCIL_CAPERS.id}`, townId: 'caramel-cove', town: 'Caramel Cove', domain: 'politics', title: 'The Caramel Cove Council Capers', meta: '7 sc · Playable (shared art)', art: 7.5, dialogue: 8.8, pacing: 8.8, webp: 8.5, ready: 8.0, href: '/town-faction?file=caramel-cove-council-capers' },
  ...ECLAIR_SQUARE_FACTIONS.map((f) => ({ id: `fc-${f.id}`, townId: 'eclairs-square', town: 'Éclair Square', domain: 'politics', title: f.title, meta: '12 sc · Playable (shared art)', art: 7.5, dialogue: 8.5, pacing: 8.2, webp: 8.5, ready: 7.8, href: `/town-faction?file=${f.id}` })),
  ...TOWN_CATALOG_10.filter((t) => t.townId !== 'caramel-cove' && t.townId !== 'eclairs-square').map((t) => ({ id: `fc-plan-${t.townId}`, townId: t.townId, town: t.townName, domain: 'politics', title: t.faction.title, meta: 'Catalog text only', art: '-', dialogue: 7.0, pacing: '-', webp: '-', ready: 3.0, href: '/town-faction' })),
];

const TWIST_ITEMS = TOWN_CATALOG_10.map((t) => ({
  id: `tw-${t.townId}`, townId: t.townId, town: t.townName, domain: 'mystery',
  title: t.twist.title, meta: t.townId === 'caramel-cove' ? 'Playable · 3 stages' : 'Planned / Coming Soon',
  art: t.townId === 'caramel-cove' ? 8.5 : '-', dialogue: t.townId === 'caramel-cove' ? 8.8 : 7.0,
  pacing: t.townId === 'caramel-cove' ? 9.0 : '-', webp: 8.5, ready: t.townId === 'caramel-cove' ? 8.8 : 3.5, href: '/town-puzzles',
}));

const PRODUCT_GROUPS = [
  { id: 'airwaves', label: '📻 Town Airwaves (100 Coins)', items: AIRWAVES_LIVE },
  { id: 'anecdotes', label: '📰 Things Happening Every Day · Anecdotes (FREE)', items: ANECDOTE_ITEMS },
  { id: 'bytes', label: '⚡ Town Duos (50 Coins)', items: BYTE_ITEMS },
  { id: 'faction', label: '⚖️ Town Faction · Council & Press (50 Coins)', items: FACTION_ITEMS },
  { id: 'twist', label: '🧩 Town Twist · Mysteries (100 Coins)', items: TWIST_ITEMS },
];

const SYSTEM_SWITCHES = [
  { id: 'sys-welcome', label: '200-Coin Welcome Bonus (Server Verified)', detail: 'Enable once App Check is switched on in Firebase.', on: false },
  { id: 'sys-razorpay', label: 'Razorpay Live Checkout (₹299 / ₹499 / ₹799)', detail: 'Test keys ready; add RAZORPAY_WEBHOOK_SECRET for live.', on: false },
  { id: 'sys-storage', label: 'Move Local WebPs → Firebase Storage', detail: 'Wait until you approve items inside Section 1.', on: false },
  { id: 'sys-daily', label: 'The Chocolate Daily & 4-Day Live Archive', detail: 'Auto-rotates daily events across towns & domains.', on: true },
  { id: 'sys-worldtour', label: 'World Tour 4-Page Dossier', detail: '99.5dvh × 92vw Explore the World modal on Home.', on: true },
];

const TOWN_PALETTE = [
  { color: '#d97706', icon: '⚓' }, { color: '#7c3aed', icon: '🏛️' }, { color: '#16a34a', icon: '🚂' },
  { color: '#dc2626', icon: '🏜️' }, { color: '#0284c7', icon: '❄️' }, { color: '#ea580c', icon: '🛤️' },
  { color: '#0d9488', icon: '⛵' }, { color: '#db2777', icon: '📡' }, { color: '#65a30d', icon: '🥜' },
  { color: '#15803d', icon: '🌲' },
];

const TOWN_OPTIONS = TOWN_CATALOG_10.map((t, i) => ({
  value: t.townId,
  label: t.townName,
  icon: TOWN_PALETTE[i % TOWN_PALETTE.length].icon,
  color: TOWN_PALETTE[i % TOWN_PALETTE.length].color,
  badge: ['caramel-cove', 'cocoa-canyon', 'banoffee-valley'].includes(t.townId) ? 'CAST READY' : t.side.toUpperCase(),
}));

const PAGE_OPTIONS = [
  { value: '/', label: 'Home (ChocoBrook)', color: '#e6534a', icon: '🏠', badge: 'HUB' },
  { value: '/welcome', label: 'Welcome Login & Letter', color: '#10b981', icon: '💌', badge: 'ENTRY' },
  { value: '/town-playhouse?townId=caramel-cove', label: 'Town Airwaves', color: '#1d4ed8', icon: '📻', badge: '8 SHOWS' },
  { value: '/town-anecdotes', label: 'Everyday Buzz (4 Days)', color: '#16a34a', icon: '📰', badge: 'FREE' },
  { value: '/town-bytes', label: 'Town Duos', color: '#ea580c', icon: '⚡', badge: '2 STORIES' },
  { value: '/town-faction', label: 'Town Faction', color: '#7c3aed', icon: '⚖️', badge: '50 COINS' },
  { value: '/town-puzzles', label: 'Town Twist', color: '#0d9488', icon: '🧩', badge: '100 COINS' },
  { value: '/town-newspaper', label: 'The Chocolate Daily', color: '#b45309', icon: '☕', badge: 'DAILY' },
  { value: '/town-treasury', label: 'Oak Counter Treasury', color: '#15803d', icon: '🪙', badge: 'STORE' },
  { value: '/profile', label: 'My Cottage (/profile)', color: '#db2777', icon: '🏡', badge: 'PROFILE' },
];

export default function DevsDesk() {
  const router = useRouter();
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const isDev =
    process.env.NODE_ENV === 'development' ||
    (isRegistered && /yogesh|^dev\b/i.test(String(userName || '').trim()));

  const [townId, setTownId] = useState('caramel-cove');
  const [domainFilter, setDomainFilter] = useState('all');
  const [toggles, setToggles] = useState({});
  const [approvals, setApprovals] = useState({});
  const [scoreEdits, setScoreEdits] = useState({});
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [jumpPage, setJumpPage] = useState(PAGE_OPTIONS[0].value);
  const [jumpTown, setJumpTown] = useState('caramel-cove');

  useEffect(() => {
    if (!isDev) {
      router.replace('/');
      return;
    }
    try {
      setToggles(JSON.parse(localStorage.getItem(STORAGE_TOGGLES) || '{}') || {});
      setApprovals(JSON.parse(localStorage.getItem(STORAGE_APPROVALS) || '{}') || {});
      setScoreEdits(JSON.parse(localStorage.getItem(STORAGE_SCORES) || '{}') || {});
      setNotes(localStorage.getItem(STORAGE_NOTES) || '');
    } catch { /* ignore */ }
  }, [isDev, router]);

  const normId = townId === 'eclairs-square' ? 'eclair-square' : townId;
  const townRecord = useMemo(() => TOFFEETOWNS.find((t) => t.id === normId) || TOFFEETOWNS[0], [normId]);
  const townName = townRecord?.name || TOWN_CATALOG_10.find((t) => t.townId === townId)?.townName || 'Selected Town';

  const getScore = (item, key) => {
    const edited = scoreEdits[item.id]?.[key];
    if (typeof edited === 'number' && !Number.isNaN(edited)) return edited;
    return typeof item[key] === 'number' ? item[key] : null;
  };
  const setScore = (itemId, key, rawVal) => {
    const num = rawVal === '' ? undefined : Math.max(0, Math.min(10, Number(rawVal)));
    if (num !== undefined && Number.isNaN(num)) return;
    const itemMap = { ...(scoreEdits[itemId] || {}) };
    if (num === undefined) delete itemMap[key];
    else itemMap[key] = Math.round(num * 2) / 2;
    const next = { ...scoreEdits, [itemId]: itemMap };
    setScoreEdits(next);
    try { localStorage.setItem(STORAGE_SCORES, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const calcOverall = (item) => {
    const vals = ['art', 'dialogue', 'pacing', 'webp'].map((k) => getScore(item, k)).filter((v) => typeof v === 'number');
    return vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : Number(item.ready) || 0;
  };
  const getSuggestion = (item) => {
    const art = getScore(item, 'art');
    const dlg = getScore(item, 'dialogue');
    const pac = getScore(item, 'pacing');
    const webp = getScore(item, 'webp');
    if (art === null) return 'Suggestion: Add custom WebP art pack';
    if (dlg !== null && dlg < 8.5) return 'Suggestion: Punch up dialogue lines';
    if (pac !== null && pac < 8.5) return 'Suggestion: Tighten scene flow & pacing';
    if (webp !== null && webp < 8.5) return 'Suggestion: Re-compress WebP lighter';
    return calcOverall(item) >= 9 ? 'Suggestion: Ready for Storage!' : 'Suggestion: Polish details to hit 9.0+';
  };

  const isPlugged = (id, fb = true) => (Object.prototype.hasOwnProperty.call(toggles, id) ? Boolean(toggles[id]) : fb);
  const flipPlug = (id, fb = true) => {
    const next = { ...toggles, [id]: !isPlugged(id, fb) };
    setToggles(next);
    try { localStorage.setItem(STORAGE_TOGGLES, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const setApproval = (id, val) => {
    const next = { ...approvals, [id]: val };
    setApprovals(next);
    try { localStorage.setItem(STORAGE_APPROVALS, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const filteredGroups = useMemo(
    () => PRODUCT_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((x) => x.townId === townId && (domainFilter === 'all' || x.domain === domainFilter)),
    })),
    [townId, domainFilter]
  );

  const liveDomainCounts = useMemo(() => {
    const counts = { gossip: 0, politics: 0, trade: 0, transport: 0, health: 0, weather: 0, nature: 0, mystery: 0, craft: 0 };
    [...AIRWAVES_LIVE.slice(0, 8), ...TOWN_DUOS_STORIES.map((s) => ({ domain: s.id === 'flowers-missing' ? 'nature' : 'gossip' }))].forEach((x) => {
      if (counts[x.domain] !== undefined) counts[x.domain] += 1;
    });
    return counts;
  }, []);

  const approvedCount = Object.values(approvals).filter((v) => v === 'approved').length;
  const editCount = Object.values(approvals).filter((v) => v === 'edit').length;
  const activeTownCount = useMemo(() => {
    const active = new Set();
    PRODUCT_GROUPS.forEach((g) => g.items.forEach((item) => { if (item.art !== '-' && calcOverall(item) >= 7) active.add(item.townId); }));
    return active.size;
  }, [scoreEdits]);
  const avgLiveRating = useMemo(() => {
    const rated = AIRWAVES_LIVE.filter((i) => getScore(i, 'art') !== null);
    return rated.length ? (rated.reduce((a, i) => a + calcOverall(i), 0) / rated.length).toFixed(1) : '0.0';
  }, [scoreEdits]);

  const copySummary = async () => {
    const lines = [
      `TOFFEETOWNS DEV DESK · ${townName.toUpperCase()}`,
      `Towns Active: ${activeTownCount}/${TOWN_CATALOG_10.length}`,
      `Approved: ${approvedCount} · Needs Edit: ${editCount} · Avg Rating: ${avgLiveRating}/10`,
      notes ? `Notes:\n${notes}` : '',
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  if (!isDev) return null;

  return (
    <main className="tt-dd-page">
      <div className="tt-dd-wrap">
        <div className="tt-dd-private-bar">
          <strong>🔒 PRIVATE · DEVELOPER ONLY</strong>
          <span>Workspace: Yogesh · 1-Town Focus Architecture (select a town below to switch every section!)</span>
        </div>

        <header className="tt-dd-head">
          <h1>Dev’s <em>Desk</em></h1>
          <p>
            Pick one town below — <strong>Products &amp; Ratings</strong>, <strong>Town Starcast</strong>,
            and <strong>Town DNA &amp; Economy</strong> all switch together cleanly with zero clutter!
          </p>
        </header>

        <section className="tt-dd-kpis tt-dd-kpis-5" aria-label="Developer KPIs">
          <div className="tt-dd-kpi is-blue"><strong>9</strong><span>Full Airwaves WebPs</span></div>
          <div className="tt-dd-kpi is-teal"><strong>{activeTownCount} / {TOWN_CATALOG_10.length}</strong><span>Towns Active</span></div>
          <div className="tt-dd-kpi is-green"><strong>{approvedCount}</strong><span>Items Approved</span></div>
          <div className="tt-dd-kpi is-red"><strong>{editCount}</strong><span>Needs Edit</span></div>
          <div className="tt-dd-kpi is-amber"><strong>{avgLiveRating} / 10</strong><span>Avg Live Rating</span></div>
        </section>

        {/* Master 1-Town Selector + Domain Filter + Global Story Balance */}
        <div className="tt-dd-townbar" role="region" aria-label="Select town and domain" style={{ gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14, width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label htmlFor="dd-town-filter" className="tt-dd-drop-label" style={{ fontSize: 15, color: '#3a2118' }}>
                Active <em style={{ fontStyle: 'normal', color: '#e6534a' }}>Town</em>
              </label>
              <DevsDeskDropdown id="dd-town-filter" value={townId} onChange={setTownId} options={TOWN_OPTIONS} ariaLabel="Select active town" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label htmlFor="dd-domain-filter" className="tt-dd-drop-label" style={{ fontSize: 15, color: '#3a2118' }}>
                Filter Products by <em style={{ fontStyle: 'normal', color: '#7c3aed' }}>Domain</em>
              </label>
              <DevsDeskDropdown id="dd-domain-filter" value={domainFilter} onChange={setDomainFilter} options={DOMAIN_OPTIONS} ariaLabel="Filter products by domain" />
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, width: '100%', fontSize: 11.5, fontWeight: 800 }}>
            <span style={{ color: '#5b4339', marginRight: 4, alignSelf: 'center' }}>GLOBAL STORY BALANCE:</span>
            {['gossip', 'trade', 'transport', 'health', 'nature', 'politics', 'weather', 'craft', 'mystery'].map((k) => {
              const dm = DOMAIN_META[k];
              const cnt = liveDomainCounts[k] || 0;
              return (
                <button key={k} type="button" onClick={() => setDomainFilter(domainFilter === k ? 'all' : k)} style={{ padding: '3px 10px', borderRadius: 999, cursor: 'pointer', border: `1.5px solid ${cnt === 0 ? '#dc2626' : dm.color}`, background: domainFilter === k ? dm.color : (cnt === 0 ? '#fef2f2' : '#fffdf8'), color: domainFilter === k ? '#fff' : (cnt === 0 ? '#b91c1c' : dm.color), fontSize: 11, fontWeight: 800 }}>
                  {dm.icon} {dm.label}: {cnt}{cnt === 0 ? ' (GAP!)' : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Clean Reusable Section Containers */}
        <DevsDeskProducts
          townName={townName}
          groups={filteredGroups}
          domainMeta={DOMAIN_META}
          approvals={approvals}
          isPlugged={isPlugged}
          flipPlug={flipPlug}
          setApproval={setApproval}
          getScore={getScore}
          setScore={setScore}
          calcOverall={calcOverall}
          getSuggestion={getSuggestion}
        />

        <DevsDeskCast townId={townId} townRecord={townRecord} />

        <DevsDeskDna townId={townId} townRecord={townRecord} />

        <section
          className="dd-card"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '16px 20px',
            borderRadius: 16,
            background: 'linear-gradient(135deg, #102142 0%, #1e3a8a 100%)',
            border: '2px solid #facc15',
            color: '#f8fafc',
          }}
        >
          <div>
            <strong style={{ color: '#fde047', fontSize: 14 }}>🌍 Chocolate World — Private 10-Town Base Engine</strong>
            <div style={{ fontSize: 12.5, color: '#cbd5e1', marginTop: 2 }}>
              Moved out of Dev’s Desk into its own dedicated private page with the 3× daily market pulse, taxes, defence &amp; full-row dossiers!
            </div>
          </div>
          <a
            href="/chocolate-world"
            style={{ padding: '9px 18px', borderRadius: 999, background: '#facc15', color: '#0f172a', fontWeight: 900, fontSize: 12.5, textDecoration: 'none' }}
          >
            Open Chocolate World →
          </a>
        </section>

        <DevsDeskSystem
          switches={SYSTEM_SWITCHES}
          isPlugged={isPlugged}
          flipPlug={flipPlug}
          pageOptions={PAGE_OPTIONS}
          townOptions={TOWN_OPTIONS}
          jumpPage={jumpPage}
          setJumpPage={setJumpPage}
          jumpTown={jumpTown}
          setJumpTown={setJumpTown}
          notes={notes}
          onNotesChange={(val) => {
            setNotes(val);
            try { localStorage.setItem(STORAGE_NOTES, val); } catch { /* ignore */ }
          }}
          onCopySummary={copySummary}
          copied={copied}
        />
      </div>
    </main>
  );
}
