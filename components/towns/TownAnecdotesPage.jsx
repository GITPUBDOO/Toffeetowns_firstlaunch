'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/TownAnecdotesPage.jsx
   Dedicated Town Anecdotes destination (~260 lines):
   - Full-viewport panoramic TownPageHero
   - Today's Fresh Street Moment (70/30 spotlight card + Share)
   - Expandable 3-section ProductShowcaseBand
   - Weekly 5-Anecdote Stamp Card (collectible postcard, zero free coins!)
   - Filterable Earlier Street Moments grid
   - Reuses <TownAnecdotesReader> (99.5dvh × 90vw <ChoiceStageShell>)
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import TownPageHero from '@/components/towns/TownPageHero';
import PauseCardModal from '@/components/towns/PauseCardModal';
import TravellersTalk from '@/components/towns/TravellersTalk';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import TownAnecdotesReader from '@/components/towns/townanecdotes_reader';
import GLQuickActions from '@/components/greenlight/GLQuickActions';
import { TOWN_ANECDOTES } from '@/content/town-anecdotes';
import { TOFFEE_MONTHS, formatToffeeDate, CONFECTION_YEAR } from '@/content/calendar';
import { COCOA_PRODUCTS } from '@/content/cocoa-products';
import { TOFFEETOWNS } from '@/content/toffeetowns';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';

const TOWN_IMAGE_MAP = new Map(TOFFEETOWNS.map((t) => [t.id, t.image]));
const STAMPS_KEY = 'toffeetowns-weekly-stamps';
const POLL_KEY = 'toffeetowns-rumour-poll-vote';

export default function TownAnecdotesPage() {
  const [now, setNow] = useState(() => new Date());
  const [monthFilter, setMonthFilter] = useState('all');
  const [townFilter, setTownFilter] = useState('caramel-cove');
  const [activeId, setActiveId] = useState(null);
  const [modalTab, setModalTab] = useState('story');
  const [sceneIdx, setSceneIdx] = useState(0);
  const [gameResults, setGameResults] = useState({});
  const [stampIds, setStampIds] = useState([]);
  const [rumourVote, setRumourVote] = useState('');
  const [walletNotice, setWalletNotice] = useState('');
  const [paused, setPaused] = useState(false);

  const balance = useCoinStore((s) => s.balance);
  const unlocked = useCoinStore((s) => s.unlocked);
  const unlockOnce = useCoinStore((s) => s.unlockOnce);
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const greetingName = isRegistered && userName ? userName : 'Traveller';
  const price = COCOA_PRODUCTS.anecdoteTicket.price;

  useEffect(() => {
    setNow(new Date());
    try {
      setStampIds(JSON.parse(window.localStorage.getItem(STAMPS_KEY) || '[]'));
      setRumourVote(window.localStorage.getItem(POLL_KEY) || '');
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  const recordStamp = (id) => {
    setStampIds((cur) => {
      if (cur.includes(id)) return cur;
      const next = [...cur, id].slice(-5);
      try { window.localStorage.setItem(STAMPS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const handleRumourVote = (optId) => {
    setRumourVote(optId);
    try { window.localStorage.setItem(POLL_KEY, optId); } catch { /* ignore */ }
  };

  const datedAnecdotes = useMemo(() => {
    const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return TOWN_ANECDOTES.map((item, idx) => {
      const d = new Date(base);
      d.setDate(base.getDate() - (idx < 4 ? idx : idx * 6));
      const monthIndex = d.getMonth();
      return {
        ...item,
        dateObj: d,
        monthIndex,
        monthName: TOFFEE_MONTHS[monthIndex],
        dateLabel: formatToffeeDate(d),
        image:
          item.image ||
          TOWN_IMAGE_MAP.get(item.townId) ||
          '/images/toffeetowns/caramel-cove/confectionery-market.webp',
      };
    });
  }, [now]);

  const availableMonths = useMemo(
    () => Array.from(new Set(datedAnecdotes.map((a) => a.monthIndex))).sort((a, b) => b - a),
    [datedAnecdotes]
  );

  const filtered = useMemo(
    () =>
      datedAnecdotes.filter((item) => {
        if (monthFilter !== 'all' && item.monthIndex !== Number(monthFilter)) return false;
        if (townFilter !== 'all' && item.townId !== townFilter) return false;
        return true;
      }),
    [datedAnecdotes, monthFilter, townFilter]
  );

  const latest = datedAnecdotes.find((a) => a.townId === 'caramel-cove') || datedAnecdotes[0];
  const activeItem = datedAnecdotes.find((a) => a.id === activeId) || null;
  const isUnlocked = (id) => unlocked.includes(`anecdote:${id}`);

  const openAnecdote = (item) => {
    setWalletNotice('');
    if (!isUnlocked(item.id)) {
      const res = unlockOnce(`anecdote:${item.id}`, price, `Town Anecdote · ${item.title}`);
      if (!res.ok) {
        setWalletNotice(`This street note costs ${price} Cocoa Coins, ${greetingName}. Your purse currently holds ${balance}.`);
        return;
      }
    }
    recordStamp(item.id);
    setSceneIdx(0);
    setModalTab('story');
    setActiveId(item.id);
  };

  return (
    <main className="tt-an-page">
      <TownPageHero
        eyebrow={`${formatToffeeDate(now, { includeWeekday: true })} · Caramel Cove Square`}
        title="Little Whispers &"
        accent="Big Giggles."
        description={`Pull up a wooden stool by the market fountain, ${greetingName}! Every day in Caramel Cove brings a curious telex, a tilted pie cart, or a cheeky rumour across three illustrated scenes—yours to unlock for just ${price} Cocoa Coins.`}
        image="/images/toffeetowns/caramel-cove/confectionery-market.webp"
      />

      <div className="tt-an-wrap">
        {latest && (
          <section className="tt-an-spotlight" aria-labelledby="an-latest-title">
            <div className="tt-an-spot-media">
              <img src={latest.image} alt={latest.title} />
              <span className="tt-an-spot-badge">TODAY · {latest.dateLabel} · 3 SCENES</span>
            </div>
            <div className="tt-an-spot-copy">
              <span className="tt-ph-file-kicker"><i></i> {latest.townName} · {latest.category || 'Street Whisper'}</span>
              <h2 id="an-latest-title">{latest.title}</h2>
              <p>{latest.excerpt || latest.story?.slice(0, 190) || 'A fresh minor incident straight from the market square.'}</p>
              <div className="tt-an-pills">
                <span className="is-price">{price} Cocoa Coins</span>
                <span>3 Illustrated Scenes</span>
              </div>
              <div className="tt-an-spot-actions">
                <button type="button" className="tt-ph-btn-watch" onClick={() => openAnecdote(latest)}>
                  {isUnlocked(latest.id) ? 'Read Street Note →' : `Deduct ${price} Coins & Read →`}
                </button>
                <ShareLinkButton url={`/town-anecdotes?note=${latest.id}`} title={latest.title} />
                <Link href="/town-treasury" className="tt-ph-btn-sec">Purse: {balance} Coins</Link>
              </div>
            </div>
          </section>
        )}

        {walletNotice && (
          <div className="pz-notice" role="status">
            {walletNotice} <Link href="/town-treasury">Want to Recharge? →</Link>
          </div>
        )}

        <ProductShowcaseBand product="anecdotes" />

        <section className="tt-stamp-card" aria-label="Weekly 5-Anecdote Stamp Card">
          <div className="tt-stamp-copy">
            <span className="tt-ph-file-kicker"><i></i> Weekly Street Pass · {Math.min(5, stampIds.length)} / 5 Stamps</span>
            <h3>
              {stampIds.length >= 5
                ? '🎉 Stamp Card Complete — Reward Unlocked!'
                : 'Collect 5 Stamps for a Keepsake Postcard!'}
            </h3>
            <p>
              {stampIds.length >= 5
                ? `Wonderful, ${greetingName}! Your Collectible Caramel Cove Postcard & Sea-Salt Chocolate Badge are stamped and ready.`
                : 'Open five Town Anecdotes this week to earn a Collectible Caramel Cove Postcard or Sea-Salt Chocolate Badge (never free coins!).'}
            </p>
          </div>
          <div className="tt-stamp-slots">
            {[1, 2, 3, 4, 5].map((slot) => {
              const filled = slot <= stampIds.length;
              return (
                <div key={slot} className={`tt-stamp-slot${filled ? ' is-filled' : ''}`}>
                  <span>{filled ? '✦' : `0${slot}`}</span>
                  <small>{filled ? 'Stamped' : 'Open'}</small>
                </div>
              );
            })}
          </div>
        </section>

        <TravellersTalk topic="anecdotes" start={0} />

        <section className="tt-an-shelf" aria-labelledby="an-shelf-title">
          <div className="tt-an-section-head">
            <span className="tt-ph-file-kicker"><i></i> Commonwealth Year {CONFECTION_YEAR} · Street Ledger</span>
            <h2 id="an-shelf-title">Earlier <em>Street Moments</em> &amp; Rumours</h2>
            <p>Catch up on the funniest notes overheard around Caramel Cove—filter by Commonwealth month or peek ahead at neighbouring towns.</p>
          </div>

          <div className="tt-an-filters">
            <div className="tt-an-filter-row" role="tablist" aria-label="Filter by Commonwealth month">
              <button type="button" className={`tt-an-chip${monthFilter === 'all' ? ' is-active' : ''}`} onClick={() => setMonthFilter('all')}>
                All Months
              </button>
              {availableMonths.map((mIdx) => (
                <button key={mIdx} type="button" className={`tt-an-chip${monthFilter === String(mIdx) ? ' is-active' : ''}`} onClick={() => setMonthFilter(String(mIdx))}>
                  {TOFFEE_MONTHS[mIdx]}
                </button>
              ))}
            </div>
            <div className="tt-an-filter-row" aria-label="Filter by town">
              <button type="button" className={`tt-an-chip is-town${townFilter === 'caramel-cove' ? ' is-active' : ''}`} onClick={() => setTownFilter('caramel-cove')}>
                Caramel Cove (Live)
              </button>
              <button type="button" className={`tt-an-chip is-town${townFilter === 'all' ? ' is-active' : ''}`} onClick={() => setTownFilter('all')}>
                All 10 Towns (Preview)
              </button>
            </div>
          </div>

          {filtered.length ? (
            <div className="tt-an-cards-grid">
              {filtered.map((item) => {
                const owned = isUnlocked(item.id);
                return (
                  <article key={item.id} className="tt-an-card">
                    <GLQuickActions
                      itemId={`anecdote:${item.id}`}
                      title={item.title}
                      shareUrl={`/town-anecdotes?note=${item.id}`}
                      onView={() => openAnecdote(item)}
                    />
                    <div className="tt-an-card-img">
                      <img src={item.image} alt={item.title} loading="lazy" />
                      <span className="tt-an-card-date">{item.monthName} {item.dateObj.getDate()} · {item.townName}</span>
                    </div>
                    <div className="tt-an-card-body">
                      <h3>{item.title}</h3>
                      <p>{item.excerpt || item.story?.slice(0, 140)}</p>
                      <div className="tt-an-card-foot">
                        <span className="tt-an-cost-pill">{owned ? '✓ Owned' : `${price} Coins`}</span>
                        <div className="tt-an-card-actions">
                          <ShareLinkButton url={`/town-anecdotes?note=${item.id}`} title={item.title} compact />
                          <button type="button" className="tt-an-open-btn" onClick={() => openAnecdote(item)}>
                            {owned ? 'Open →' : `Unlock · ${price} →`}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="tt-an-empty">
              No street moments posted for that month yet! Try selecting <strong>All Months</strong> or <strong>All 10 Towns (Preview)</strong>.
            </p>
          )}
        </section>

        <TravellersTalk topic="anecdotes" start={1} />

        <aside className="tt-coin-policy-note" aria-label="Cocoa Coin deduction notice">
          <strong>🪙 Quick Coin Policy:</strong> Clicking <em>“Deduct {price} Coins &amp; Read”</em> unlocks a Town Anecdote immediately from your Cocoa Coin purse. Coin unlocks are <strong>final and non-refundable</strong> once opened. You can track every transaction anytime inside <Link href="/profile#wallet">My Passport → Coin Ledger</Link>.
        </aside>
      </div>

      <TownAnecdotesReader
        activeItem={activeItem}
        greetingName={greetingName}
        modalTab={modalTab}
        setModalTab={setModalTab}
        sceneIdx={sceneIdx}
        setSceneIdx={setSceneIdx}
        gameResults={gameResults}
        setGameResults={setGameResults}
        rumourVote={rumourVote}
        onRumourVote={handleRumourVote}
        stampCount={stampIds.length}
        onPause={() => setPaused(true)}
        onExit={() => setActiveId(null)}
      />

      {paused && activeItem && (
        <PauseCardModal
          title={activeItem.title}
          subtitle={`Take a pause, ${greetingName}! Your street note & activity progress are holding steady right here.`}
          progressLabel={`Scene ${sceneIdx + 1} of 3`}
          progressPercent={Math.round(((sceneIdx + 1) / 3) * 100)}
          detailLine="Town Anecdotes · 25 LP Max"
          onResume={() => setPaused(false)}
          onSaveAndExit={() => { setPaused(false); setActiveId(null); }}
        />
      )}
    </main>
  );
}
