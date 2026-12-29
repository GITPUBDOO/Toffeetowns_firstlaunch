'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/LeadersPage.jsx
   Animated "Commonwealth Champions" Leaders Board (/leaders):
     - Enchanted twilight panoramic hero w/ golden crown laurel crest
     - Floating ambient gold fireflies (pure CSS, 60fps!)
     - Interactive DAILY · WEEKLY · MONTHLY tabs + live ticking reset timer
     - Elevated Animated Top 3 Podium (#2 Silver · #1 Gold Crown · #3 Bronze)
     - Rows #4–#10 Townsfolk Legends (strictly our 3 launch towns!)
     - Spot #11 ALWAYS YOU — zero real other users, 100% kid-safe!
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useUserStore } from '@/store/useUserStore';
import { useProgressStore } from '@/store/useProgressStore';
import { BADGE_FAMILIES, evaluateBadges } from '@/content/badges';
import { CONFECTION_YEAR, getToffeeMonth } from '@/content/calendar';

const BASE_LEGENDS = [
  { name: 'Pipkin Nutterby', town: 'Caramel Cove', role: 'Hero Duo · Harbour Scout', overall: 55000, weekly: 4200, daily: 780, rateD: 7, rateW: 11, rateO: 18, image: '/images/caramel-cove/starcast/pipkin-nutterby.webp', color: '#facc15' },
  { name: 'Bella Daisy', town: 'Caramel Cove', role: 'Hero Duo · Beacon Artisan', overall: 48000, weekly: 3750, daily: 690, rateD: 6, rateW: 10, rateO: 15, image: '/images/caramel-cove/starcast/bella-daisy.webp', color: '#e2e8f0' },
  { name: 'Milo Spark', town: 'Cocoa Canyon', role: 'Hero Duo · Canyon Radio Host', overall: 42000, weekly: 3300, daily: 610, rateD: 5, rateW: 9, rateO: 14, image: '/images/cocoa-canyon/starcast/milo-spark.webp', color: '#f59e0b' },
  { name: 'Tiya Bright', town: 'Cocoa Canyon', role: 'Hero Duo · Orchard Ranger', overall: 39000, weekly: 2950, daily: 560, rateD: 5, rateW: 8, rateO: 12, image: '/images/cocoa-canyon/starcast/tiya-bright.webp', color: '#14b8a6' },
  { name: 'Hugo Glass', town: 'Banoffee Valley', role: 'Hero Duo · Clockmaker Apprentice', overall: 36000, weekly: 2680, daily: 520, rateD: 4, rateW: 7, rateO: 11, image: '/images/banoffee-valley/starcast/hugo-glass.webp', color: '#3b82f6' },
  { name: 'Pippa Bolt', town: 'Banoffee Valley', role: 'Hero Duo · Skyline Aviator', overall: 34000, weekly: 2420, daily: 480, rateD: 4, rateW: 7, rateO: 10, image: '/images/banoffee-valley/starcast/pippa-bolt.webp', color: '#ec4899' },
  { name: 'Mayor Clement Caskwell', town: 'Cocoa Canyon', role: 'Town Head · Canyon Steward', overall: 31000, weekly: 2150, daily: 430, rateD: 3, rateW: 6, rateO: 9, image: '/images/cocoa-canyon/starcast/mayor-clement-caskwell.webp', color: '#d97706' },
  { name: 'Caramelia Salt', town: 'Caramel Cove', role: 'Town Head · Coastal Governess', overall: 28500, weekly: 1920, daily: 390, rateD: 3, rateW: 5, rateO: 8, image: '/images/caramel-cove/starcast/caramelia-salt.webp', color: '#0ea5e9' },
  { name: 'Baker Bramble Mortimer', town: 'Caramel Cove', role: 'Master Sea-Salt Baker', overall: 26000, weekly: 1680, daily: 340, rateD: 2, rateW: 5, rateO: 7, image: '/images/caramel-cove/starcast/baker-bramble-mortimer.webp', color: '#22c55e' },
  { name: 'Chef Drumble Bun', town: 'Banoffee Valley', role: 'Head Chef · Target to Beat!', overall: 24000, weekly: 1450, daily: 300, rateD: 2, rateW: 4, rateO: 6, image: '/images/banoffee-valley/starcast/chef-drumble-bun.webp', color: '#f97316' },
];

const WINDOWS = [
  { id: 'daily', label: 'DAILY', icon: '⚡' },
  { id: 'weekly', label: 'WEEKLY', icon: '📅' },
  { id: 'alltime', label: 'ALL TIME', icon: '🏆' },
];

const SPARKS = [
  { left: '8%', top: '26%', delay: '0s', size: 5 },
  { left: '18%', top: '62%', delay: '1.1s', size: 4 },
  { left: '29%', top: '34%', delay: '0.4s', size: 6 },
  { left: '41%', top: '72%', delay: '1.8s', size: 4 },
  { left: '56%', top: '20%', delay: '0.9s', size: 5 },
  { left: '68%', top: '58%', delay: '2.1s', size: 4 },
  { left: '79%', top: '28%', delay: '0.6s', size: 6 },
  { left: '90%', top: '64%', delay: '1.5s', size: 4 },
];

function getResetCountdown(period, now) {
  if (period === 'alltime') return null;
  const end = new Date(now);
  if (period === 'daily') {
    end.setHours(23, 59, 59, 999);
  } else {
    const daysLeft = (7 - now.getDay()) % 7 || 7;
    end.setDate(now.getDate() + daysLeft);
    end.setHours(23, 59, 59, 999);
  }
  const diff = Math.max(0, end.getTime() - now.getTime());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  if (d > 0) return `${d}d ${h}h ${m}m`;
  const s = Math.floor((diff % 60000) / 1000);
  return `${h}h ${m}m ${String(s).padStart(2, '0')}s`;
}

function getLivingLp(item, period, now) {
  const hourOfDay = now.getHours();
  const dayOfWeek = now.getDay(); // 0..6
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);

  // Subtle deterministic progression so all 10 townsfolk feel alive & active
  if (period === 'daily') return item.daily + hourOfDay * item.rateD;
  if (period === 'weekly') return item.weekly + dayOfWeek * item.rateW * 6 + hourOfDay * item.rateW;
  return item.overall + (dayOfYear % 365) * item.rateO;
}

export default function LeadersPage() {
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const allTimeLp = useProgressStore((s) => s.allTimeLp);
  const dailyLp = useProgressStore((s) => s.dailyLp);
  const weeklyLp = useProgressStore((s) => s.weeklyLp);
  const showsWatched = useProgressStore((s) => s.showsWatched);
  const mysteriesCompleted = useProgressStore((s) => s.mysteriesCompleted);
  const syncWindows = useProgressStore((s) => s.syncWindows);

  const [period, setPeriod] = useState('alltime');
  const [activeTab, setActiveTab] = useState('leaders'); // 'leaders' | 'badges'
  const [badgeFamily, setBadgeFamily] = useState('all');
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    syncWindows();
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('tab') === 'badges') setActiveTab('badges');
    } catch { }
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [syncWindows]);

  const ranked = useMemo(() => {
    return BASE_LEGENDS.map((item, idx) => ({
      ...item,
      rank: idx + 1,
      lp: getLivingLp(item, period, now),
    }));
  }, [period, now]);

  const top3 = ranked.slice(0, 3);
  const rest = ranked.slice(3);
  const maxLp = ranked[0]?.lp || 55000;
  const target10Lp = ranked[9]?.lp || 24000;

  const userLp = period === 'daily' ? dailyLp : period === 'weekly' ? weeklyLp : allTimeLp;
  const badges = useMemo(
    () => evaluateBadges({ allTimeLp, dailyLp, weeklyLp, showsWatched, mysteriesCompleted }),
    [allTimeLp, dailyLp, weeklyLp, showsWatched, mysteriesCompleted]
  );
  const visibleBadges = useMemo(
    () => (badgeFamily === 'all' ? badges : badges.filter((b) => b.family === badgeFamily)),
    [badges, badgeFamily]
  );
  const earnedCount = badges.filter((b) => b.earned).length;

  const gapToTop10 = Math.max(0, target10Lp - userLp);
  const userPct = Math.min(100, Math.max(3, Math.round((userLp / target10Lp) * 100)));
  const displayName = isRegistered && userName ? userName : 'Traveller';

  const activeWindowLabel = `${now.getDate()} ${getToffeeMonth(now)}, CY ${CONFECTION_YEAR}`;
  const resetText = getResetCountdown(period, now);

  // Visual podium order: #2 Left · #1 Center Elevated · #3 Right
  const podiumOrder = [top3[1], top3[0], top3[2]];

  return (
    <main className="tt-ch-page">
      {/* FULL-BLEED ENCHANTED CHAMPIONS HERO */}
      <section className="tt-ch-hero">
        <img
          className="tt-ch-hero-bg"
          src="/images/brand/champions-hero.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="tt-ch-hero-scrim" aria-hidden="true" />

        {/* Ambient floating golden sparks */}
        <div className="tt-ch-sparks" aria-hidden="true">
          {SPARKS.map((s, i) => (
            <i
              key={i}
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>

        <div className="tt-ch-hero-inner is-3col">
          {/* LEFT: 3 stacked selector boxes */}
          <div className="tt-ch-side-stack is-left" role="tablist" aria-label="Choose leaderboard timeframe">
            {WINDOWS.map((w) => (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={period === w.id}
                className={`tt-ch-side-btn${period === w.id ? ' is-active' : ''}`}
                onClick={() => setPeriod(w.id)}
              >
                <span>{w.icon}</span> {w.label}
              </button>
            ))}
          </div>

          {/* CENTER: TOWN LEADERS plaque + crisp 2-line description */}
          <div className="tt-ch-center-title">
            <div className="tt-ch-plaque">
              <span className="tt-ch-laurel">🌿</span>
              <h1>TOWN LEADERS</h1>
              <span className="tt-ch-laurel is-flip">🌿</span>
            </div>
            <p className="tt-ch-subtitle">
              Earn <strong>Legacy Points (LP)</strong> by watching stories &amp; solving mysteries across each town and file.
              Climb up the ladder and beat the Hero Duos to win lovely prizes — every hour brings a new chase!
            </p>
          </div>

          {/* RIGHT: 3 stacked live info boxes */}
          <div className="tt-ch-side-stack is-right" aria-label="Leaderboard summary">
            <div className="tt-ch-stat">
              <small>📅 ACTIVE WINDOW</small>
              <strong>{activeWindowLabel}</strong>
            </div>
            <div className="tt-ch-stat">
              <small>👥 PARTICIPANTS</small>
              <strong>10 Legends + You</strong>
            </div>
            <div className="tt-ch-stat is-timer">
              <small>{period === 'alltime' ? '🎯 TOP-10 TARGET' : '⚡ NEXT RESET'}</small>
              <strong>{period === 'alltime' ? `${target10Lp.toLocaleString()} LP` : resetText}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN OPEN BODY — Two Tabs: Town Leaders · Town Badges */}
      <div className="tt-ch-body-wrap">

        <div className="tt-ch-section-tabs" role="tablist" aria-label="Town Leaders and Badges">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'leaders'}
            className={`tt-ch-section-tab${activeTab === 'leaders' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('leaders')}
          >
            <span>🏆</span>
            <strong>Town Leaders</strong>
            <small>Top 10 + You</small>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'badges'}
            className={`tt-ch-section-tab${activeTab === 'badges' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('badges')}
          >
            <span>🏅</span>
            <strong>Town Badges</strong>
            <small>{earnedCount} / {badges.length} Earned</small>
          </button>
        </div>

        {activeTab === 'leaders' && (
          <>
            {/* ELEVATED ANIMATED TOP 3 PODIUM */}
            <section className="tt-ch-podium" aria-label="Top 3 Champions">
              {podiumOrder.map((entry) => {
                const isGold = entry.rank === 1;
                const medal = entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : '🥉';
                return (
                  <article
                    key={entry.name}
                    className={`tt-ch-pod-card is-r${entry.rank}`}
                    style={{ '--pod-c': entry.color }}
                  >
                    {isGold && <span className="tt-ch-pod-crown" aria-hidden="true">👑</span>}
                    <div className="tt-ch-pod-rank">{medal} #{String(entry.rank).padStart(2, '0')}</div>
                    <div className="tt-ch-pod-avatar">
                      <img src={entry.image} alt={entry.name} />
                    </div>
                    <h3>{entry.name}</h3>
                    <span className="tt-ch-pod-town">{entry.town}</span>
                    <small>{entry.role}</small>
                    <div className="tt-ch-pod-lp">
                      <strong>{entry.lp.toLocaleString()}</strong>
                      <span>LP</span>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* ROWS #4 – #10 */}
            <section className="tt-ch-list" aria-label="Ranks 4 to 10">
              {rest.map((entry) => {
                const pct = Math.max(12, Math.round((entry.lp / maxLp) * 100));
                return (
                  <article
                    key={entry.name}
                    className={`tt-ch-row${entry.rank === 10 ? ' is-target' : ''}`}
                    style={{ '--ld-c': entry.color }}
                  >
                    <div className="tt-ch-row-rank">#{String(entry.rank).padStart(2, '0')}</div>
                    <div className="tt-ch-row-avatar">
                      <img src={entry.image} alt={entry.name} loading="lazy" />
                    </div>
                    <div className="tt-ch-row-info">
                      <div className="tt-ch-row-name">
                        <strong>{entry.name}</strong>
                        <span className="tt-ch-row-town">{entry.town}</span>
                        {entry.rank === 10 && <span className="tt-ch-target-tag">TARGET TO BEAT</span>}
                      </div>
                      <small>{entry.role}</small>
                      <div className="tt-ch-row-bar">
                        <span style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    <div className="tt-ch-row-lp">
                      <strong>{entry.lp.toLocaleString()}</strong>
                      <span>LP</span>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* SPOT #11 — ALWAYS YOU */}
            <section className="tt-ld-you-card tt-ch-you" aria-label="Your current standing">
              <div className="tt-ld-you-top">
                <div className="tt-ld-rank is-you">#11</div>
                <div className="tt-ld-avatar is-you">
                  <span>{displayName.charAt(0).toUpperCase()}</span>
                </div>
                <div className="tt-ld-info">
                  <div className="tt-ld-name-row">
                    <strong>{displayName}</strong>
                    <span className="tt-ld-you-pill">YOU · CHALLENGER</span>
                  </div>
                  <small>
                    {gapToTop10.toLocaleString()} LP to overtake #10 Chef Drumble Bun!
                  </small>
                </div>
                <div className="tt-ld-lp is-you">
                  <strong>{userLp.toLocaleString()}</strong>
                  <span>LP</span>
                </div>
              </div>

              <div className="tt-ld-progress">
                <div className="tt-ld-bar">
                  <span style={{ width: `${userPct}%` }} />
                </div>
                <div className="tt-ld-bar-meta">
                  <small>Your {period === 'alltime' ? 'ALL TIME' : period.toUpperCase()} LP: {userLp.toLocaleString()}</small>
                  <small>#10 Target: {target10Lp.toLocaleString()} LP ({userPct}%)</small>
                </div>
              </div>

              <div className="tt-ld-actions">
                <Link href="/town-playhouse?townId=caramel-cove" className="tt-fb2-btn-gold">
                  ▶ Watch Episodes (+100 LP each) →
                </Link>
                <Link href="/town-anecdotes" className="tt-fb2-btn-ghost is-light">
                  Read Daily Anecdotes (+25 LP)
                </Link>
              </div>
            </section>

            {/* Friendly Notice Strip placed cleanly BELOW the leaderboard chart */}
            <div className="tt-ch-notice">
              <span>🔒</span>
              <p>
                Safe, friendly solo board: you compete exclusively against our <strong>10 ChocoBrook Hero Duos &amp; Townsfolk</strong> — watch stories and solve mysteries to overtake <strong>#10 Chef Drumble Bun ({target10Lp.toLocaleString()} LP)</strong>!
              </p>
            </div>

            {/* Seasonal Honours & Mystery Boxes moved cleanly to the bottom! */}
            <section className="tt-ch-rewards-bar" aria-label="Seasonal honours and rewards">
              <div className="tt-ch-rw-copy">
                <strong>🏅 SEASONAL HONOURS &amp; MYSTERY BOXES</strong>
                <p>
                  Weekly leaders claim a <b>Mystery Story Box</b>. All-Time champions earn the{' '}
                  <b>Golden Laurel Crest</b>, <b>Bonus Cocoa Coins</b> &amp; special cottage honours!
                </p>
              </div>
              <Link href="/town-playhouse?townId=caramel-cove" className="tt-ch-cta">
                EARN LP NOW →
              </Link>
            </section>
          </>
        )}

        {activeTab === 'badges' && (
          <section className="tt-bdg-section is-standalone-tab" aria-label="Your Town Badges and Honours">
            <div className="tt-bdg-head">
              <div>
                <strong>🏅 TOWN BADGES &amp; HONOURS</strong>
                <small>Pure celebration milestones — watch stories and earn LP to unlock each gleaming badge!</small>
              </div>
              <span className="tt-bdg-count">{earnedCount} / {badges.length} Earned</span>
            </div>

            <div className="tt-bdg-progress-wrap">
              <div className="tt-bdg-progress-bar">
                <span style={{ width: `${Math.round((earnedCount / Math.max(1, badges.length)) * 100)}%` }} />
              </div>
              <div className="tt-bdg-progress-meta">
                <small>{Math.round((earnedCount / Math.max(1, badges.length)) * 100)}% Complete</small>
                <small>Your All-Time LP: {allTimeLp.toLocaleString()} LP</small>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {BADGE_FAMILIES.map((fam) => {
                const active = badgeFamily === fam.id;
                return (
                  <button
                    key={fam.id}
                    type="button"
                    onClick={() => setBadgeFamily(fam.id)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      border: `1.5px solid ${active ? '#facc15' : 'rgba(255,255,255,0.18)'}`,
                      background: active ? 'rgba(250, 204, 21, 0.2)' : 'rgba(255,255,255,0.06)',
                      color: active ? '#fde047' : '#cbd5e1',
                      fontSize: 12,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {fam.icon} {fam.label}
                  </button>
                );
              })}
            </div>

            <div className="tt-bdg-grid">
              {visibleBadges.map((b) => (
                <article
                  key={b.id}
                  className={`tt-bdg-card${b.earned ? ' is-earned' : ' is-locked'}`}
                  style={{ '--bdg-c': b.color }}
                >
                  <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fde68a', opacity: 0.85 }}>
                    {b.familyLabel}
                  </span>
                  <span className="tt-bdg-icon">{b.icon}</span>
                  <strong>{b.title}</strong>
                  <small>{b.rule}</small>
                  <span className="tt-bdg-state">{b.earned ? '✓ EARNED' : '🔒 LOCKED'}</span>
                </article>
              ))}
            </div>

            <div className="tt-bdg-tab-footer">
              <button
                type="button"
                className="tt-fb2-btn-ghost is-light"
                onClick={() => setActiveTab('leaders')}
              >
                ← Back to Town Leaders
              </button>
              <Link href="/town-playhouse?townId=caramel-cove" className="tt-fb2-btn-gold">
                ▶ Watch Shows to Unlock Badges →
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
