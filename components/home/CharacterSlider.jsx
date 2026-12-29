'use client';
/* ============================================================
   TOFFEETOWNS · components/home/CharacterSlider.jsx
   Replaces the open 13-card public Starcast grid with a single
   beloved character spotlight card that auto-slides every 10s.
   Includes practical AntiCopyShield protections:
   - transparent shield layer blocking direct drag / save-as
   - right-click disabled, drag disabled, user-select disabled
   - subtle corner watermark stamped with the toffeetowns.fun mark
   - animated 10-second progress bar + Prev/Next/Pause controls
   ============================================================ */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { I } from '@/components/Icons';
import { CARAMEL_COVE_STARCAST } from '@/content/caramel-cove-starcast';

const SLIDE_INTERVAL_MS = 10000;
const ACCENTS = ['#e6534a', '#4d76c8', '#e9823b', '#d4a02c'];

export default function CharacterSlider({ id = 'character-slider' }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = CARAMEL_COVE_STARCAST.length;
  const person = CARAMEL_COVE_STARCAST[index];
  const accent = ACCENTS[index % ACCENTS.length];

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setIndex((cur) => (cur + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, total]);

  const goPrev = () => setIndex((cur) => (cur - 1 + total) % total);
  const goNext = () => setIndex((cur) => (cur + 1) % total);
  const blockCopy = (e) => e.preventDefault();

  return (
    <section
      className="tt-char-slider-section"
      id={id}
      aria-label="Meet Caramel Cove's characters"
    >
      <div className="tt-char-slider-inner">
        <div
          className="tt-char-slider-card"
          style={{ '--cs-accent': accent }}
          onContextMenu={blockCopy}
          onDragStart={blockCopy}
        >
          {/* Left: Protected Character Frame with Watermark */}
          <div className="tt-char-slider-media" onContextMenu={blockCopy} onDragStart={blockCopy}>
            <img
              key={person.id}
              src={person.image}
              alt={`${person.name} — ${person.role}`}
              draggable={false}
              onContextMenu={blockCopy}
              onDragStart={blockCopy}
              className="tt-char-protected-img"
            />
            {/* Transparent anti-copy shield overlay */}
            <div
              className="tt-anticopy-shield"
              aria-hidden="true"
              onContextMenu={blockCopy}
              onDragStart={blockCopy}
            />
            {/* Right-corner brand watermark */}
            <div className="tt-watermark" aria-hidden="true">
              <span className="tt-wm-spark">✦</span>
              <span className="tt-wm-text">toffeetowns.fun</span>
            </div>
            <span className="tt-char-town-tag">CARAMEL COVE</span>
          </div>

          {/* Right: Warm Story Card Info */}
          <div className="tt-char-slider-copy">
            <div className="tt-char-slider-top">
              <span className="tt-char-kicker">
                <i></i> Character Card · Caramel Cove ({String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')})
              </span>
              <div className="tt-char-controls">
                <button type="button" onClick={goPrev} aria-label="Previous character" title="Previous">
                  {I.arrowLeft({ width: 15, height: 15 })}
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Resume auto-slide' : 'Pause auto-slide'}
                  title={paused ? 'Resume' : 'Pause'}
                >
                  {paused ? '▶' : '❚❚'}
                </button>
                <button type="button" onClick={goNext} aria-label="Next character" title="Next">
                  {I.arrow({ width: 15, height: 15 })}
                </button>
              </div>
            </div>

            <h3>{person.name}</h3>
            <p className="tt-char-role">{person.role}</p>
            <p className="tt-char-bio">{person.bio}</p>

            <div className="tt-char-stats-row">
              {person.stats.slice(0, 3).map((st) => (
                <div className="tt-char-stat-item" key={st.label}>
                  <small>{st.label}</small>
                  <strong>{st.value} / 100</strong>
                </div>
              ))}
            </div>

            <div className="tt-char-actions">
              <Link className="btn btn-solid" href="/town-playhouse?townId=caramel-cove">
                Read {person.name.split(' ')[0]}&apos;s stories <span className="dot" />
              </Link>
              <Link className="btn" href="/town-anecdotes">
                Latest Anecdotes
              </Link>
            </div>

            <p className="tt-char-rights">
              Protected artwork · © {new Date().getFullYear()} toffeetowns.fun · Do not copy or redistribute.
            </p>
          </div>

          {/* 10-second auto-slide progress bar */}
          <div className="tt-char-progress" aria-hidden="true">
            <span
              key={`${person.id}-${paused ? 'p' : 'r'}`}
              className={paused ? 'is-paused' : ''}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

