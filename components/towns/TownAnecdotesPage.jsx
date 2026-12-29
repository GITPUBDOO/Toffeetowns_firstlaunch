'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/TownAnecdotesPage.jsx
   "Things Happening Every Day" — strictly focused on our
   3 launch towns (Caramel Cove · Cocoa Canyon · Banoffee Valley)
   and 5 clean domains (Gossip · Trade · Health · Weather · Transport).
   NO Politics here (Politics belongs exclusively to Town Faction!).
   Each domain renders as a gorgeous 65% Image / 35% Text · 550px
   interactive 3-scene showcase container!
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import TownPageHero from '@/components/towns/TownPageHero';
import DevsDeskDropdown from '@/components/towns/devs_desk_dropdown';
import DomainAnecdoteBand from '@/components/towns/domain_anecdote_band';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import TravellersTalk from '@/components/towns/TravellersTalk';
import LiveWorldWire from '@/components/common/LiveWorldWire';
import {
  ANECDOTE_DOMAINS,
  ANECDOTE_TOWNS,
  TOWN_DOMAIN_ANECDOTES,
} from '@/content/active-town-anecdotes';
import { formatToffeeDate } from '@/content/calendar';
import { useUserStore } from '@/store/useUserStore';

const TOWN_DROPDOWN_OPTS = ANECDOTE_TOWNS.map((t) => ({
  value: t.id,
  label: t.name,
  icon: t.icon,
  color: t.color,
  badge: 'LIVE',
}));

const DOMAIN_DROPDOWN_OPTS = [
  { value: 'all', label: 'All 5 Domains', icon: '🎯', color: '#1d4ed8', badge: '5' },
  ...ANECDOTE_DOMAINS.map((d) => ({
    value: d.id,
    label: d.label,
    icon: d.icon,
    color: d.color,
    badge: '3 SC',
  })),
];

export default function TownAnecdotesPage() {
  const [now, setNow] = useState(() => new Date());
  const [townId, setTownId] = useState('caramel-cove');
  const [domainFilter, setDomainFilter] = useState('all');
  const [dayOffset, setDayOffset] = useState('0'); // '0' Today | '1' Yesterday | '2' 2 Days Ago
  const [devQueryFlag, setDevQueryFlag] = useState(false);

  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const greetingName = isRegistered && userName ? userName : 'Traveller';
  const isDevUser =
    devQueryFlag ||
    (isRegistered && /yogesh|^dev\b/i.test(String(userName || '').trim()));

  useEffect(() => {
    setNow(new Date());
    try {
      const params = new URLSearchParams(window.location.search);
      const qTown = params.get('townId') || '';
      const qDev = params.get('dev') === '1';
      if (qDev) setDevQueryFlag(true);
      if (qTown && TOWN_DOMAIN_ANECDOTES[qTown]) {
        setTownId(qTown);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const currentTown = ANECDOTE_TOWNS.find((t) => t.id === townId) || ANECDOTE_TOWNS[0];
  const townPack = TOWN_DOMAIN_ANECDOTES[currentTown.id] || TOWN_DOMAIN_ANECDOTES['caramel-cove'];

  const dayChoices = useMemo(() => {
    const headingLabels = ['Today', 'Yesterday', '2 Days Ago'];
    const icons = ['☀️', '🌤️', '🗓️'];
    const colors = ['#0d9488', '#2563eb', '#7c3aed'];
    return [0, 1, 2].map((off) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - off);
      const shortDate = formatToffeeDate(d);
      return {
        value: String(off),
        label: shortDate,
        headingLabel: headingLabels[off],
        dateObj: d,
        dateText: shortDate,
        icon: icons[off],
        color: colors[off],
      };
    });
  }, [now]);

  const activeDay = dayChoices.find((d) => d.value === dayOffset) || dayChoices[0];
  const visibleDomains = useMemo(
    () => (domainFilter === 'all' ? ANECDOTE_DOMAINS : ANECDOTE_DOMAINS.filter((d) => d.id === domainFilter)),
    [domainFilter]
  );

  return (
    <main className="tt-an-page">
      <TownPageHero
        eyebrow={`Things Happening Every Day · ${formatToffeeDate(now, { includeTime: true })}`}
        title="Things Happening"
        accent="Every Day in ChocoBrook."
        description={`Step into daily life across Caramel Cove, Cocoa Canyon, and Banoffee Valley, ${greetingName}! Scroll through 3-scene street moments across 5 joyful domains—completely FREE every morning.`}
        image="/images/toffeetowns/caramel-cove/confectionery-market.webp"
      />

      <div className="tt-an-wrap tt-dab-page-wrap">
        <LiveWorldWire compact />
        {/* Clean 3-Town + 5-Domain Selector Bar */}
        <section className="tt-dab-controls" aria-label="Choose town and domain">
          <div className="tt-dab-ctrl-copy">
            <span className="tt-eb-live-pill">
              <i aria-hidden="true" /> {activeDay.headingLabel.toUpperCase()} · {activeDay.dateText} · FREE
            </span>
            <h2>
              {activeDay.headingLabel} in <em>{currentTown.name}</em>
            </h2>
            <p>
              Browse the last 3 days across <strong>Gossip Files, Trade Files, Health Files, Weather Files &amp; Transport Files</strong>. Each container holds 3 illustrated scenes you can step through right in place!
            </p>
          </div>
          <div className="tt-dab-ctrl-drops is-3col">
            <div>
              <label htmlFor="an-day-select" className="tt-dab-drop-lbl">Choose Day</label>
              <DevsDeskDropdown
                id="an-day-select"
                value={dayOffset}
                onChange={setDayOffset}
                options={dayChoices}
                ariaLabel="Choose day edition"
              />
            </div>
            <div>
              <label htmlFor="an-town-select" className="tt-dab-drop-lbl">Choose Town</label>
              <DevsDeskDropdown
                id="an-town-select"
                value={townId}
                onChange={setTownId}
                options={TOWN_DROPDOWN_OPTS}
                ariaLabel="Choose active town"
              />
            </div>
            <div>
              <label htmlFor="an-dom-select" className="tt-dab-drop-lbl">Filter Domain</label>
              <DevsDeskDropdown
                id="an-dom-select"
                value={domainFilter}
                onChange={setDomainFilter}
                options={DOMAIN_DROPDOWN_OPTS}
                ariaLabel="Filter by domain"
              />
            </div>
          </div>
        </section>

        {/* 5 Signature 65% Image / 35% Text · 550px Domain Containers */}
        <div className="tt-dab-stack">
          {visibleDomains.map((dom, idx) => {
            // Rotate smoothly by day so Yesterday & 2 Days Ago show a distinct edition
            const rotIdx = (idx + Number(dayOffset)) % ANECDOTE_DOMAINS.length;
            const rotatedDomainKey = ANECDOTE_DOMAINS[rotIdx].id;
            const anecdoteItem = Number(dayOffset) === 0 ? townPack[dom.id] : (townPack[rotatedDomainKey] || townPack[dom.id]);
            return (
              <DomainAnecdoteBand
                key={`${currentTown.id}-${dom.id}-${dayOffset}`}
                domain={dom}
                anecdote={anecdoteItem}
                townName={currentTown.name}
                editionLabel={activeDay.label}
                editionDate={activeDay.dateText}
                reverse={idx % 2 === 1}
                isDev={isDevUser}
              />
            );
          })}
        </div>

        <ProductShowcaseBand product="anecdotes" />
        <TravellersTalk page="anecdotes" />
      </div>
    </main>
  );
}
