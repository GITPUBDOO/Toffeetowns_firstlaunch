'use client';
/* ============================================================
   TOFFEETOWNS · components/home/TownDispatchBar.jsx
   "Town Titbits" — auto-rotating inter-town micro-updates
   using big chunky Luckiest Guy numbers and the exact timestamp:
   "23 Snowtruffle · CY 801".
   In compact mode (inside 99.5dvh modal footers), shows 2 spacious
   Titbits and rotates smoothly every 8 seconds!
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import { getLiveDispatches } from '@/content/stats-engine';
import { getToffeeMonth, CONFECTION_YEAR } from '@/content/calendar';

export default function TownDispatchBar({ compact = false, className = '' }) {
  const [offset, setOffset] = useState(0);

  const { all, stamp } = useMemo(() => {
    const now = new Date();
    const list = getLiveDispatches(now);
    const dateStamp = `${now.getDate()} ${getToffeeMonth(now)} · CY ${CONFECTION_YEAR}`;
    return { all: list, stamp: dateStamp };
  }, []);

  /* Rotate through the Titbits pool every 8 seconds */
  useEffect(() => {
    const step = compact ? 2 : 1;
    const iv = setInterval(() => {
      setOffset((cur) => (cur + step) % all.length);
    }, 8000);
    return () => clearInterval(iv);
  }, [all.length, compact]);

  const count = compact ? 2 : 4;
  const shown = Array.from({ length: count }, (_, i) => all[(offset + i) % all.length]);

  return (
    <div
      className={`tt-dispatch-bar${compact ? ' is-compact' : ''} ${className}`}
      aria-label="Town Titbits"
    >
      {shown.map((d) => (
        <div className="tt-dispatch-chip tt-titbit-fade" key={`${d.id}-${offset}`} style={{ '--dp-c': d.color }}>
          <strong className="tt-dispatch-num">{d.num}</strong>
          <div className="tt-dispatch-copy">
            <span className="tt-dispatch-tag">TOWN TITBITS · {stamp}</span>
            <span className="tt-dispatch-text">{d.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
