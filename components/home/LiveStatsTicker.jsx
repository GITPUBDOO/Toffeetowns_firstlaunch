'use client';
/* ============================================================
   TOFFEETOWNS · components/home/LiveStatsTicker.jsx
   Ticks every world stat smoothly for 10 seconds once the user
   lands on the page (smooth ease-out ramp + playful gentle tick),
   then rests neatly on the final live number.
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import { getWorldStats } from '@/content/stats-engine';

const DURATION_MS = 10000;

export default function LiveStatsTicker({ className = '' }) {
  const stats = useMemo(() => getWorldStats(new Date()), []);
  const [progress, setProgress] = useState(0);
  const [ticking, setTicking] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      setTicking(false);
      return undefined;
    }

    const start = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min((now - start) / DURATION_MS, 1);
      /* Smooth cubic ease-out so numbers rush in warmly and tick gently at the end */
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(eased);
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setTicking(false);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      className={`tt-stats-ticker${ticking ? ' is-ticking' : ''} ${className}`}
      aria-label="Live ToffeeTowns world numbers"
    >
      <div className="tt-stats-ticker-head">
        <span className="tt-stats-live-dot" aria-hidden="true" />
        <strong>Live ChocoBrook Almanac</strong>
        <small>{ticking ? 'Ticking live counts…' : 'Today’s Commonwealth snapshot'}</small>
      </div>
      <div className="tt-stats-ticker-grid">
        {stats.map((stat) => {
          const shown = Math.round(stat.value * progress);
          return (
            <div
              className="tt-stat-box"
              key={stat.id}
              style={{ '--st-c': stat.color }}
            >
              <span className="tt-stat-icon" aria-hidden="true">{stat.icon}</span>
              <b className="tt-stat-num">
                {shown.toLocaleString()}
                {stat.suffix}
              </b>
              <span className="tt-stat-label">{stat.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

