'use client';
/* ============================================================
   TOFFEETOWNS · components/common/FlashNewsBulletin.jsx
   3× Daily Live Flash News Bulletin (inspired by TOFFEETOWNS_FUN
   FlashNewsModal.tsx, rebuilt in Greenlight's sapphire-navy &
   warm gold style — strictly 3 launch towns ONLY!).
   - Auto-rotates 3 editions daily:
       06:00 Morning Bell · 13:00 Noon Bazaar · 20:00 Evening Ledger
   - Shows automatically ONCE per new edition slot (dismissable)
   - Also provides a sleek clickable "📡 Live Bulletin" pill!
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { getWorldPulse, PULSE_EDITIONS } from '@/content/world-pulse-engine';

const SEEN_KEY = 'toffeetowns-flash-bulletin-seen-v1';

const LAUNCH_SCENES = [
  '/images/toffeetowns/towns/caramel-cove.webp?v=2',
  '/images/toffeetowns/towns/cocoa-canyon.webp?v=2',
  '/images/toffeetowns/towns/banoffee-valley.webp?v=2',
];

export default function FlashNewsBulletin() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [editionOverride, setEditionOverride] = useState(null);

  const pulse = useMemo(() => getWorldPulse(now, editionOverride), [now, editionOverride]);
  const slotKey = `${pulse.dayKey}:${pulse.edition.id}`;

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(SEEN_KEY, slotKey);
    } catch { /* ignore */ }
  };

  // Pick 3 lively teasers strictly from our 3 launch towns
  const launchMovers = useMemo(() => {
    const filtered = pulse.marketRows.filter((r) =>
      /caramel cove|cocoa canyon|banoffee valley/i.test(r.origin)
    );
    return filtered.slice(0, 3);
  }, [pulse]);

  const teasers = [
    {
      icon: launchMovers[0]?.icon || '🍮',
      tag: 'MARKET WIRE · TRADE',
      color: '#f59e0b',
      title: launchMovers[0]
        ? `${launchMovers[0].name}: ${launchMovers[0].price} CC (${launchMovers[0].deltaPct >= 0 ? '+' : ''}${launchMovers[0].deltaPct.toFixed(1)}%)`
        : 'Morning Market Rates Updated',
      text: launchMovers[0]?.driver || 'Fresh crates arriving early across our harbour and hills.',
      href: '/town-newspaper',
    },
    {
      icon: '📰',
      tag: 'STREET ANECDOTE · FREE',
      color: '#22c55e',
      title: pulse.edition.id === 'morning'
        ? 'Baker’s Morning Giggle at Harbour Lane'
        : pulse.edition.id === 'noon'
          ? 'Lock Two Traffic & Noon Tea Chorus'
          : 'Lantern Hour Echo Over Cocoa Canyon',
      text: pulse.storySparks[0],
      href: '/town-anecdotes',
    },
    {
      icon: '⚖️',
      tag: 'COUNCIL & TAX DISPATCH',
      color: '#38bdf8',
      title: `${pulse.taxPulse.town} · ${pulse.taxPulse.change}`,
      text: pulse.taxPulse.why,
      href: '/town-newspaper',
    },
  ];

  const heroImg = LAUNCH_SCENES[pulse.edition.slot % LAUNCH_SCENES.length];

  return (
    <>
      {/* Sleek Floating Live Bulletin Button (always accessible on Home!) */}
      <button
        type="button"
        className="tt-fb-trigger-pill"
        onClick={() => setOpen(true)}
        aria-label="Open 3x Daily Flash News Bulletin"
      >
        <i className="tt-fb-dot" aria-hidden="true" />
        <span>📡 {pulse.edition.label.split(' · ')[1]} Bulletin</span>
      </button>

      {open && mounted && createPortal(
        <div
          className="tt-fn-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="ToffeeTowns Live News Bulletin"
          onClick={dismiss}
        >
          <div className="tt-fn-card" onClick={(e) => e.stopPropagation()}>
            {/* Left 48% Scene Image + Official Dispatch Stamp */}
            <div className="tt-fn-media">
              <img src={heroImg} alt="ToffeeTowns Live Bulletin Scene" />
              <div className="tt-fn-media-scrim" aria-hidden="true" />
              <div className="tt-fn-stamp">
                <span className="tt-fn-wire-pill">
                  <i aria-hidden="true" /> FLASH BULLETIN WIRE · 3× DAILY
                </span>
                <h3>{pulse.edition.icon} {pulse.edition.label}</h3>
                <small>{pulse.dateLabel} · The Chocolate Daily</small>
              </div>
            </div>

            {/* Right 52% Edition Switcher + 3 Live Teasers */}
            <div className="tt-fn-body">
              <header className="tt-fn-head">
                <div>
                  <span className="tt-fn-kicker">CHOCOBROOK GAZETTE WIRE</span>
                  <h2>Things Happening Right Now</h2>
                </div>
                <button type="button" className="tt-fn-close" onClick={dismiss} aria-label="Close bulletin">
                  ✕
                </button>
              </header>

              {/* Toggle Morning / Noon / Evening editions */}
              <div className="tt-fn-editions" role="tablist" aria-label="Switch daily bulletin edition">
                {PULSE_EDITIONS.map((ed) => (
                  <button
                    key={ed.id}
                    type="button"
                    role="tab"
                    aria-selected={pulse.edition.id === ed.id}
                    className={pulse.edition.id === ed.id ? 'is-active' : ''}
                    onClick={() => setEditionOverride(ed.id)}
                  >
                    {ed.icon} {ed.label.split(' · ')[1]}
                  </button>
                ))}
              </div>

              {/* 3 Rotating Live Teasers */}
              <div className="tt-fn-teasers">
                {teasers.map((t) => (
                  <Link
                    key={t.tag}
                    href={t.href}
                    className="tt-fn-teaser"
                    style={{ '--fn-c': t.color }}
                    onClick={dismiss}
                  >
                    <span className="tt-fn-t-icon">{t.icon}</span>
                    <div>
                      <small>{t.tag}</small>
                      <strong>{t.title}</strong>
                      <p>{t.text}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <footer className="tt-fn-foot">
                <Link href="/town-newspaper" className="tt-fn-cta-gold" onClick={dismiss}>
                  📰 Read The Chocolate Daily →
                </Link>
                <Link href="/town-anecdotes" className="tt-fn-cta-ghost" onClick={dismiss}>
                  Town Anecdotes
                </Link>
              </footer>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

