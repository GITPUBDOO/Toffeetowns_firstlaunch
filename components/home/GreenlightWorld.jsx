'use client';
/* ============================================================
   TOFFEETOWNS · components/home/GreenlightWorld.jsx
   Inviting Landing Dashboard:
   1. Compact 3:2 Hero (Caramel Cove live now, Commonwealth intro)
   2. "What's happening in ChocoBrook?" — 70% image / 30% text
      stage with selectable list below
   3. The Commonwealth of ToffeeTowns — why 10 towns exist,
      their shared benefit, Caramel Cove LIVE NOW + 9 Opening Soon
   4. All 5 Products explained one-after-another in a crystal-clear
      alternating 3:2 explainer flow (pay straight in, no confusion)
   5. Engagement rewards note: collectible cards, chocolates &
      toffees (NO free coins — coins are strictly the revenue model)
   6. Caramel Cove Starcast Reel
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { I } from '@/components/Icons';
import { TOFFEETOWNS } from '@/content/toffeetowns';
import { getTownMoment } from '@/content/story-engine';
import { TOFFEE_PRODUCT_LINEUP } from '@/content/cocoa-products';
import { formatToffeeDate, TOFFEE_WEEKDAYS } from '@/content/calendar';
import CharacterSlider from '@/components/home/CharacterSlider';
import LiveStatsTicker from '@/components/home/LiveStatsTicker';
import GLQuickActions from '@/components/greenlight/GLQuickActions';

const ROT_COLORS = ['var(--tt-rot-1)', 'var(--tt-rot-2)', 'var(--tt-rot-3)', 'var(--tt-rot-4)'];

const PRODUCT_ROUTES = {
  'town-anecdotes': '/town-anecdotes',
  'town-bytes': '#starcast-reel',
  'town-faction': '/town-playhouse?fileId=politics&townId=caramel-cove',
  'town-airwaves': '/town-playhouse?townId=caramel-cove',
  'town-puzzle': '#product-town-puzzle',
};

const HERO_SLIDES = [
  { id: 'caramel-cove', name: 'Caramel Cove · Now Open', img: TOFFEETOWNS[0].image },
  { id: 'peppermint-peaks', name: 'Peppermint Peaks · Soon', img: TOFFEETOWNS[1].image },
  { id: 'banoffee-valley', name: 'Banoffee Valley · Soon', img: TOFFEETOWNS[2].image },
  { id: 'cocoa-canyon', name: 'Cocoa Canyon · Soon', img: TOFFEETOWNS[5].image },
];

export default function GreenlightWorld() {
  const [today, setToday] = useState(() => new Date());
  const [heroIdx, setHeroIdx] = useState(0);
  const [selectedTownIdx, setSelectedTownIdx] = useState(0);

  useEffect(() => {
    setToday(new Date());
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setHeroIdx((cur) => (cur + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(iv);
  }, []);

  const dayIndex = today.getDay();
  const weekday = TOFFEE_WEEKDAYS[dayIndex];
  const dateLabel = formatToffeeDate(today, { includeWeekday: true });
  const heroSlide = HERO_SLIDES[heroIdx];

  const dailyBoard = useMemo(() => {
    const pool = Array.from({ length: 24 }, (_, h) => getTownMoment(h));
    return TOFFEETOWNS.map((town, idx) => {
      const matches = pool.filter((m) => m.townId === town.id);
      const picked = matches[(dayIndex + idx) % matches.length] || pool[(dayIndex + idx) % pool.length];
      return { town, moment: picked };
    });
  }, [dayIndex]);

  const activeEntry = dailyBoard[selectedTownIdx] || dailyBoard[0];

  return (
    <div className="gl-world">
      {/* 1. Compact 3:2 Hero */}
      <section className="gw-hero">
        <span className="gw-hero-orb one" aria-hidden="true" />
        <span className="gw-hero-orb two" aria-hidden="true" />
        <div className="gw-hero-grid">
          <div className="gw-hero-copy">
            <span className="gw-kicker"><i></i> {dateLabel}</span>
            <h1>
              <span className="gw-rot-line gw-rot-4">Caramel</span>
              <span className="gw-rot-line gw-rot-3">Cove</span>
              <br />
              <span className="gw-rot-line gw-rot-1">is</span>
              <span className="gw-rot-line gw-rot-2">live.</span>
            </h1>
            <p>
              Welcome to the <strong>Commonwealth of ToffeeTowns</strong>—ten connected towns that
              trade ingredients to bake chocolate for the whole world. We’re opening our gates in{' '}
              <strong>Caramel Cove first</strong> with all five story experiences ready to explore.
            </p>
            <div className="gw-hero-actions">
              <a className="btn btn-solid" href="#products">
                Explore the 5 products <span className="dot" />
              </a>
              <Link className="btn" href="/town-anecdotes">Latest Anecdotes</Link>
            </div>
          </div>

          <div className="gw-hero-stage">
            <div className="gw-media-32 gw-sheen">
              <img src={heroSlide.img} alt={heroSlide.name} />
              <span className="gw-badge" style={{ '--gw-accent': ROT_COLORS[heroIdx % 4] }}>
                {heroSlide.name}
              </span>
            </div>
            <div className="gw-hero-thumbs" role="tablist" aria-label="Commonwealth towns">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === heroIdx}
                  className={`gw-hero-thumb${idx === heroIdx ? ' is-active' : ''}`}
                  onClick={() => setHeroIdx(idx)}
                >
                  {slide.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. What's happening in ChocoBrook? — 70% Image / 30% Text Stage + List Below */}
      <section className="gw-section gw-section-alt" id="today-board">
        <div className="gw-inner">
          <div className="gw-head">
            <Reveal className="gw-head-copy">
              <span className="gw-kicker"><i></i> Active World · {weekday} Across ChocoBrook</span>
              <h2>
                What&apos;s happening in <span className="gw-rot-1">ChocoBrook?</span>
              </h2>
              <p>
                Tap any headline below to load its scene onto the 70/30 stage. Caramel Cove is open
                today, with the rest of the Commonwealth joining one town at a time!
              </p>
            </Reveal>
            <Link className="section-link" href="/town-anecdotes">
              Town Anecdotes {I.arrow({ width: 15, height: 15 })}
            </Link>
          </div>

          <LiveStatsTicker className="gw-almanac-strip gl-editorial-stats" />

          <div className="gw-stage-7030" aria-live="polite">
            <div className="gw-stage-media gw-sheen">
              <img
                key={activeEntry.moment.id}
                src={activeEntry.moment.image}
                alt={`${activeEntry.town.name}: ${activeEntry.moment.title}`}
              />
              <span className="gw-badge" style={{ '--gw-accent': ROT_COLORS[selectedTownIdx % 4] }}>
                {String(activeEntry.moment.hour).padStart(2, '0')}:00 · {activeEntry.town.name}
                {activeEntry.town.id === 'caramel-cove' ? ' · LIVE' : ' · SOON'}
              </span>
            </div>
            <div className="gw-stage-copy">
              <div>
                <span className="gw-stage-place">
                  {activeEntry.town.name} · {activeEntry.moment.place}
                </span>
                <h3>{activeEntry.moment.title}</h3>
                <p>{activeEntry.moment.story}</p>
                <div className="gw-stage-punch">
                  <b>Punchline:</b> {activeEntry.moment.punchline}
                </div>
              </div>
              <div className="gw-hero-actions" style={{ marginTop: 8 }}>
                <Link
                  className="btn btn-solid"
                  href={activeEntry.town.id === 'caramel-cove' ? '/town-anecdotes' : '/town-playhouse'}
                >
                  {activeEntry.town.id === 'caramel-cove' ? 'Open Anecdotes' : 'Enter Playhouse'} <span className="dot" />
                </Link>
              </div>
            </div>
          </div>

          <div className="gw-stage-list" role="tablist" aria-label="Choose a ChocoBrook happening">
            {dailyBoard.map(({ town, moment }, i) => {
              const active = i === selectedTownIdx;
              const accent = ROT_COLORS[i % 4];
              return (
                <button
                  key={town.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`gw-stage-row${active ? ' is-active' : ''}`}
                  style={{ '--gw-row-accent': accent }}
                  onClick={() => setSelectedTownIdx(i)}
                >
                  <span className="gw-stage-row-idx">
                    {town.id === 'caramel-cove' ? 'LIVE' : String(moment.hour).padStart(2, '0') + ':00'}
                  </span>
                  <span className="gw-stage-row-copy">
                    <strong>{moment.title}</strong>
                    <small>
                      {town.name} · {town.id === 'caramel-cove' ? 'Open Now' : 'Opening Soon'}
                    </small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2B. AUTHENTIC ORIGINAL GREENLIGHT MASONRY PHOTOGRAPHY WALL (.gcard + .frame-draw + .quick) */}
      <section className="gw-section gl-masonry-section" id="gallery">
        <div className="gw-inner">
          <div className="gw-head">
            <Reveal className="gw-head-copy">
              <span className="gw-kicker"><i></i> Greenlight Photography Exhibition · 10 Towns</span>
              <h2>
                The Commonwealth <span className="gw-rot-3">Gallery</span>
              </h2>
              <p>
                Hover any print to awaken its full colour, inset brass frame, and quick actions —
                wishlist, share, or step straight into the stories.
              </p>
            </Reveal>
            <Link className="section-link" href="/town-playhouse">
              Open Playhouse {I.arrow({ width: 15, height: 15 })}
            </Link>
          </div>

          <div className="masonry gl-town-masonry">
            {TOFFEETOWNS.map((town, i) => {
              const isLive = town.id === 'caramel-cove';
              return (
                <article
                  key={town.id}
                  className="gcard gl-town-gcard"
                  style={{ '--dc': isLive ? 'rgba(70, 214, 140, 0.85)' : 'rgba(201, 161, 95, 0.7)' }}
                >
                  <Link href={isLive ? '/town-playhouse?townId=caramel-cove' : '/town-newspaper'} className="ph gl-town-ph">
                    <img
                      src={`/images/toffeetowns/commonwealth/${town.id}.webp`}
                      alt={`${town.name} — ${town.mood}`}
                      loading="lazy"
                    />
                    <span className="frame-draw" />
                    <span className="badge-ed">{isLive ? '● OPEN NOW' : `NO. ${String(i + 1).padStart(2, '0')}`}</span>
                    <GLQuickActions
                      itemId={`town:${town.id}`}
                      title={town.name}
                      shareUrl={`/#gallery`}
                    />
                    <div className="info">
                      <div>
                        <div className="t">{town.name}</div>
                        <div className="s">{town.landmark}</div>
                      </div>
                      <div className="p">{isLive ? 'Live' : 'Soon'}</div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. All 5 Products — Sequential Clear Explainer Showcase */}
      <section className="gw-section" id="products">
        <div className="gw-inner">
          <div className="gw-head">
            <Reveal className="gw-head-copy">
              <span className="gw-kicker"><i></i> 5 Ways to Experience Caramel Cove</span>
              <h2>
                Pick a <span className="gw-rot-2">product,</span>{' '}
                <span className="gw-rot-1">unlock</span> &amp;{' '}
                <span className="gw-rot-3">jump in</span>
              </h2>
              <p>
                Every experience is clearly priced in <strong>Cocoa Coins</strong> so you know
                exactly how many illustrated scenes you get before you unlock.
              </p>
            </Reveal>
            <Link className="section-link" href="/town-treasury">
              Open Coin Treasury {I.arrow({ width: 15, height: 15 })}
            </Link>
          </div>

          <div className="gw-explainer-stack">
            {TOFFEE_PRODUCT_LINEUP.map((prod, idx) => {
              const reversed = idx % 2 === 1;
              const targetHref = PRODUCT_ROUTES[prod.id] || prod.href;
              return (
                <Reveal key={prod.id} delay={0.04}>
                  <article
                    id={`product-${prod.id}`}
                    className={`gw-split-card gw-explainer-card${reversed ? ' is-reversed' : ''}`}
                    style={{ '--gw-accent': prod.accent }}
                  >
                    <div className={`gw-media-32 gw-sheen${prod.isPortrait ? ' is-portrait' : ''}`}>
                      <img src={prod.image} alt={prod.name} loading="lazy" />
                      <span className="gw-badge">
                        {String(idx + 1).padStart(2, '0')} · {prod.icon} {prod.priceLabel}
                      </span>
                    </div>
                    <div className="gw-split-copy">
                      <span className="gw-kicker">
                        <i></i> Product {idx + 1} of 5 · {prod.scope}
                      </span>
                      <h3>{prod.name}</h3>
                      <div className="gw-product-meta" style={{ marginTop: 10 }}>
                        <span className="gw-pill price">
                          {prod.originalPrice ? (
                            <>
                              <s className="gw-strike">{prod.originalPrice}</s> {prod.priceLabel}
                            </>
                          ) : (
                            prod.priceLabel
                          )}
                        </span>
                        {prod.discountLabel ? (
                          <span className="gw-pill gw-pill-offer">{prod.discountLabel}</span>
                        ) : null}
                        <span className="gw-pill">{prod.scope}</span>
                        <span className="gw-pill">Caramel Cove Ready</span>
                      </div>
                      <p>{prod.coverage}</p>
                      <p className="gw-product-example">Example: {prod.example}</p>
                      <div className="gw-hero-actions">
                        <Link className="btn btn-solid" href={targetHref}>
                          {prod.cta} <span className="dot" />
                        </Link>
                        <Link className="btn" href="/town-treasury">Get Cocoa Coins</Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Honest Reward Model Note */}
          <div className="gw-stage-punch" style={{ marginTop: 28, textAlign: 'center', borderLeft: 'none', borderTop: '2px solid var(--tt-rot-3)' }}>
            <b>Collectible Rewards:</b> Cocoa Coins unlock episodes, anecdotes, and puzzles directly.
            Fun milestones and streaks reward you with <strong>collectible cards, chocolates, and toffees</strong>—never free coins.
          </div>
        </div>
      </section>

      {/* 4. The Commonwealth of ToffeeTowns — Why 10 Towns & Rollout Plan */}
      <section className="gw-section gw-section-alt" id="commonwealth">
        <div className="gw-inner">
          <div className="gw-head">
            <Reveal className="gw-head-copy">
              <span className="gw-kicker"><i></i> One Connected World · 10 Towns</span>
              <h2>
                Why the <span className="gw-rot-3">Commonwealth</span>{' '}
                <span className="gw-rot-1">exists</span>
              </h2>
              <p>
                No single town can make chocolate alone! Each town farms or crafts one essential
                ingredient—sea-salt caramel, wintermint, Criollo cacao, cream, hardwood barrels, or
                brass gears—and trades it by canal, tram, and rail across the province.
              </p>
            </Reveal>
          </div>

          <div className="gw-meta-pills" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: 26 }}>
            <div className="gw-meta-pill">
              <small>Shared Trade</small>
              <strong>Every town relies on its neighbours’ harvests</strong>
            </div>
            <div className="gw-meta-pill">
              <small>Fair Voices</small>
              <strong>Bosses &amp; Rebels keep town politics lively</strong>
            </div>
            <div className="gw-meta-pill">
              <small>One Rollout at a Time</small>
              <strong>Caramel Cove is LIVE — 9 towns opening next</strong>
            </div>
          </div>

          <div className="gw-stage-list" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))' }}>
            {TOFFEETOWNS.map((town, i) => {
              const isLive = town.id === 'caramel-cove';
              return (
                <div
                  key={town.id}
                  className={`gw-stage-row${isLive ? ' is-active' : ''}`}
                  style={{ '--gw-row-accent': isLive ? 'var(--tt-rot-1)' : ROT_COLORS[i % 4], cursor: 'default' }}
                >
                  <span className="gw-stage-row-idx">
                    {isLive ? 'LIVE' : `#${String(i + 1).padStart(2, '0')}`}
                  </span>
                  <span className="gw-stage-row-copy">
                    <strong>{town.name}</strong>
                    <small>{isLive ? `Open now · ${town.treat}` : `Opening soon · ${town.exports.split(',')[0]}`}</small>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Protected 10s Auto-Sliding Character Spotlight */}
      <section className="gw-section" id="starcast-reel">
        <div className="gw-inner">
          <div className="gw-head">
            <Reveal className="gw-head-copy">
              <span className="gw-kicker"><i></i> Meet the Neighbours · Caramel Cove</span>
              <h2>
                Who runs <span className="gw-rot-2">Caramel</span>{' '}
                <span className="gw-rot-1">Cove?</span>
              </h2>
              <p>
                A new friend steps onto the card every 10 seconds. Original watermarked artwork —
                please enjoy and do not copy.
              </p>
            </Reveal>
          </div>
          <CharacterSlider id="gw-character-slider" />
        </div>
      </section>
    </div>
  );
}
