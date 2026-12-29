'use client';
/* ============================================================
   TOFFEETOWNS · components/home/everyday_buzz.jsx
   Dedicated Home container for "Things Happening Every Day"
   (separate from the 4 crafted Story Library products!).
   Pulls today's live events directly from news-engine.js and
   links to the rolling 4-day archive at /town-anecdotes.
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { formatToffeeDate } from '@/content/calendar';
import { getLastFourDaysEvents } from '@/content/news-engine';

export default function EverydayBuzz() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { setNow(new Date()); }, []);

  const wire = useMemo(() => {
    const today = getLastFourDaysEvents(now).filter((e) => e.dayOffset === 0);
    const styles = [
      { key: 'anec', color: '#16a34a', tag: 'FREE · STREET MOMENT', cta: 'Read Full Story →' },
      { key: 'faction', color: '#7c3aed', tag: 'COUNCIL DISPATCH', cta: 'Read Full Story →' },
      { key: 'cross', color: '#2563eb', tag: 'CROSS-TOWN WIRE', cta: 'Read Full Story →' },
    ];
    return styles.map((st, idx) => {
      const ev = today[idx];
      return {
        ...st,
        href: ev ? `/town-anecdotes?event=${ev.id}` : '/town-anecdotes',
        data: ev || { title: 'Daily Update', summary: '', image: '/images/toffeetowns/caramel-cove/confectionery-market.webp' },
      };
    });
  }, [now]);

  return (
    <section className="tt-eb-wrap" aria-labelledby="tt-eb-title">
      <div className="tt-eb-head">
        <div>
          <span className="tt-eb-live-pill">
            <i aria-hidden="true" /> TODAY · {formatToffeeDate(now)}
          </span>
          <h2 id="tt-eb-title">
            Things Happening <em>Every Day</em>
          </h2>
          <p>
            Fresh daily giggles, cross-town telegrams, and council whispers rotating automatically
            every morning—completely FREE and separate from the permanent Story Library!
          </p>
        </div>
        <Link href="/town-anecdotes" className="tt-eb-all-btn">
          See Last 4 Days →
        </Link>
      </div>

      <div className="tt-eb-grid">
        {wire.map(({ key, color, tag, href, cta, data }) => (
          <article key={key} className="tt-eb-card" style={{ '--eb-c': color }}>
            <div className="tt-eb-media">
              <img
                src={data.image}
                alt={data.townName || data.actorName || 'Toffee Towns event'}
                className={data.isPortrait ? 'is-portrait' : ''}
                loading="lazy"
              />
            </div>
            <div className="tt-eb-body">
              <small>{tag}</small>
              <h3>{data.title || data.headline}</h3>
              <p>{data.summary || data.text || data.storyHook}</p>
              <Link href={href} className="tt-eb-cta">
                {cta}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

