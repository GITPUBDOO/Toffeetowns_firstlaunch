'use client';
/* ============================================================
   TOFFEETOWNS · components/home/ChocolateHome.jsx
   Warm, sunlit, feel-good cream-and-honey dashboard — 100%
   distinct in layout, color palette, and rhythm from GreenlightWorld:
   1. Grand full-bleed sunlit Town Square Hero with quick-jump pills
   2. Compact Traveller's Talk welcome strip (green/yellow highlights)
   3. Clean 3-column Feel-Good Product Dashboard (no confusing clutter)
   4. "Stroll Around Caramel Cove" Polaroid Postcard Strip (3:2)
   5. Protected 10s Auto-Sliding Character Spotlight (watermarked)
   6. Warm Commonwealth Progress & Traveller's Talk closing strip
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';
import TravellersTalk from '@/components/towns/TravellersTalk';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import CharacterSlider from '@/components/home/CharacterSlider';
import LiveStatsTicker from '@/components/home/LiveStatsTicker';
import WorldTourDossier, { WorldTrailerModal } from '@/components/home/worldtour_dossier';
import WhatsHappeningChocobrook from '@/components/home/whats_happening';
import EverydayBuzz from '@/components/home/everyday_buzz';
import FlashNewsBulletin from '@/components/common/FlashNewsBulletin';
import { formatToffeeDate } from '@/content/calendar';
import { TOFFEE_PRODUCT_LINEUP } from '@/content/cocoa-products';
import { CARAMEL_COVE_PLACES, TOFFEETOWNS } from '@/content/toffeetowns';

const CARD_COLORS = ['#e6534a', '#4d76c8', '#e9823b', '#1f9d63', '#d4a02c'];

const PRODUCT_LINKS = {
  'town-anecdotes': '/town-anecdotes',
  'town-bytes': '/town-bytes',
  'town-faction': '/town-faction',
  'town-airwaves': '/town-playhouse?townId=caramel-cove',
  'town-puzzle': '/town-puzzles',
};

export default function ChocolateHome() {
  const dateLabel = formatToffeeDate(new Date(), { includeWeekday: true });
  const [dossierOpen, setDossierOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);

  return (
    <div className="ch-home">
      {/* 1. Grand Full-Bleed Sunlit Hero */}
      <section className="ch-hero">
        <img
          className="ch-hero-img"
          src="/images/toffeetowns/heroes/center-hero.jpg"
          alt="Sunlit ChocoBrook Town Square welcoming Travellers"
        />
        <div className="ch-hero-scrim" aria-hidden="true" />
        <div className="ch-hero-inner">
          <span className="ch-hero-kicker"><i></i> {dateLabel} · Caramel Cove Gate</span>
          <h1>
            Welcome to <em>ChocoBrook,</em><br />Traveller.
          </h1>
          <p>
            Your morning tram just arrived in Caramel Cove! Drop your luggage by the pier,
            say hello to the Baker and the Physician, and pick a cheerful story, whisper,
            or puzzle to brighten your day.
          </p>
          <div className="ch-hero-pills">
            <button
              type="button"
              className="ch-pill-btn is-gold ch-hero-cta-lg"
              onClick={() => setDossierOpen(true)}
            >
              🗺️ Explore the World
            </button>
            <button
              type="button"
              className="ch-pill-btn is-red ch-hero-cta-lg"
              onClick={() => setTrailerOpen(true)}
            >
              ▶ Watch the Trailer
            </button>
          </div>
        </div>
      </section>

      <div className="ch-container">
        {/* 2. WHAT'S HAPPENING IN CHOCOBROOK — 5 Tabs · 65% (480px) Image / 35% List */}
        <WhatsHappeningChocobrook />

        {/* Single-Strip Grounded Traveller's Talk */}
        <TravellersTalk topic="general" start={0} className="ch-top-talk" />

        {/* Live 10-Second Ticking World Numbers */}
        <LiveStatsTicker />

        {/* NOW SHOWING PREMIERE POSTER: The Day Tuesday Came Twice */}
        <section className="tt-premiere-home" aria-label="Now Showing Premiere Episode">
          <div className="tt-premiere-img">
            <img
              src="/images/toffeetowns/stories/tuesday-came-twice/poster.webp"
              alt="The Day Tuesday Came Twice — Caramel Cove Premiere Poster"
            />
            <span className="tt-real-ep-badge">★ NOW SHOWING · 16 SCENES</span>
          </div>
          <div className="tt-premiere-copy">
            <span className="tt-ph-file-kicker"><i></i> Town Airwaves · Caramel Cove · Gossip Files</span>
            <h2>The Day Tuesday <em>Came Twice</em></h2>
            <p>
              Shadows point backwards, Marta accidentally bakes 200 loaves, and the ginger cat remembers both mornings!
              Join Pipkin Nutterby &amp; Bella Daisy across 16 illustrated scenes with full dialogues before sunset cancels Wednesday forever.
            </p>
            <div className="tt-an-spot-actions">
              <Link href="/town-playhouse?townId=caramel-cove&fileId=gossip#tuesday-came-twice" className="tt-ph-btn-watch">
                ▶ Watch · 100 Coins
              </Link>
              <Link href="/town-playhouse?townId=caramel-cove&fileId=gossip" className="tt-ph-btn-sec">
                Browse Gossip Files
              </Link>
            </div>
          </div>
        </section>

        {/* 3. Your Day in Caramel Cove — Clean Colorful Dashboard */}
        <section className="ch-section" id="choco-dashboard">
          <div className="ch-sec-head">
            <div>
              <span className="ch-sec-tag">✦ Your Town Dashboard · 5 Experiences</span>
              <h2>What would you like to <em>do today?</em></h2>
              <p>
                Every doorway below opens a brand-new corner of Caramel Cove—where steam whistles greet the dawn and clever neighbours always have a secret up their sleeve. Chase a free daily anecdote, peek inside a Hero Duo’s toolkit, or settle into a 16-scene theatre premiere!
              </p>
            </div>
            <Link href="/town-treasury" className="ch-sec-cta">
              Visit Oak Counter Treasury →
            </Link>
          </div>

          <div className="tt-pc-ribbon">
            {TOFFEE_PRODUCT_LINEUP.map((prod, idx) => {
              const color = ['#16a34a', '#2563eb', '#db2777', '#e6534a', '#7c3aed'][idx % 5];
              const STAMP_BY_ID = {
                'town-anecdotes': 'FREE POST',
                'town-bytes': 'SCOUT POST',
                'town-faction': 'CLAN SEAL',
                'town-airwaves': 'AIR MAIL',
                'town-puzzle': 'CASE STAMP',
              };
              const href = PRODUCT_LINKS[prod.id] || prod.href;
              const isFlip = idx % 2 === 1;
              return (
                <Link
                  key={prod.id}
                  href={href}
                  className={`tt-pc-card${isFlip ? ' is-flip' : ''}`}
                  style={{ '--pc-c': color, '--pc-tilt': isFlip ? '1.3deg' : '-1.3deg' }}
                >
                  <div className="tt-pc-media">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className={prod.isPortrait ? 'is-portrait' : ''}
                      loading="lazy"
                    />
                  </div>
                  <div className="tt-pc-body">
                    <div className="tt-pc-stamp-row">
                      <span className="tt-pc-cancel" aria-hidden="true">〰〰</span>
                      <span className="tt-pc-stamp">
                        <b>{prod.icon}</b>
                        <small>{STAMP_BY_ID[prod.id] || 'TOWN POST'}</small>
                      </span>
                    </div>
                    <h3>{prod.name}</h3>
                    <p>{prod.coverage}</p>
                    <span className="tt-pc-go">{prod.cta} →</span>
                  </div>
                </Link>
              );
            })}

            {/* 6th Balanced Postcard: Free Morning Newspaper */}
            <Link
              href="/town-newspaper"
              className="tt-pc-card is-flip"
              style={{ '--pc-c': '#d97706', '--pc-tilt': '1.3deg' }}
            >
              <div className="tt-pc-media">
                <img
                  src="/images/toffeetowns/heroes/newspaper-hero.jpg"
                  alt="The Chocolate Daily morning kiosk"
                  loading="lazy"
                />
              </div>
              <div className="tt-pc-body">
                <div className="tt-pc-stamp-row">
                  <span className="tt-pc-cancel" aria-hidden="true">〰〰</span>
                  <span className="tt-pc-stamp">
                    <b>🗞️</b>
                    <small>PRESS POST</small>
                  </span>
                </div>
                <h3>The Chocolate Daily</h3>
                <p>
                  Read Julie Frost’s morning news from all ten towns and solve today’s cheeky riddle!
                </p>
                <span className="tt-pc-go">Read Gazette →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* 3b. Separate Live Daily World Container — "Things Happening Every Day" */}
        <EverydayBuzz />
        <FlashNewsBulletin />

        {/* 4. Cozy Postcard Stroll Around Caramel Cove */}
        <section className="ch-section" id="choco-stroll">
          <div className="ch-sec-head">
            <div>
              <span className="ch-sec-tag">✦ Local Postcards · Grounded Tour</span>
              <h2>Stroll through <em>Caramel Cove</em></h2>
              <p>
                The Mayor left a little walking map at the gate—peek inside the bakery, harbour
                pier, clinic, and market square before the evening harbour bell rings.
              </p>
            </div>
            <Link href="/town-anecdotes" className="ch-sec-cta">
              Open Anecdotes →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {CARAMEL_COVE_PLACES.map((place, idx) => {
              const accent = CARD_COLORS[idx % CARD_COLORS.length];
              return (
                <article
                  key={place.id}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'stretch',
                    borderRadius: 20,
                    overflow: 'hidden',
                    background: '#fffdf7',
                    border: `2px solid ${accent}44`,
                    borderLeft: `6px solid ${accent}`,
                    boxShadow: '0 10px 26px rgba(24, 34, 56, 0.09)',
                  }}
                >
                  <div style={{ flex: '1 1 360px', maxWidth: '56%', minWidth: 260, aspectRatio: '3 / 2', overflow: 'hidden', background: '#0d1e3c' }}>
                    <img
                      src={place.image}
                      alt={place.name}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  <div style={{ flex: '1 1 280px', padding: '20px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
                    {place.tag && (
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          padding: '3px 10px',
                          borderRadius: 999,
                          background: `${accent}18`,
                          color: accent,
                          fontSize: 11,
                          fontWeight: 800,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                        }}
                      >
                        📍 {place.tag}
                      </span>
                    )}
                    <h3
                      style={{
                        margin: 0,
                        fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive",
                        fontSize: 'clamp(1.2rem, 1.9vw, 1.5rem)',
                        color: '#172b4d',
                        letterSpacing: '0.02em',
                        lineHeight: 1.15,
                      }}
                    >
                      {place.name}
                    </h3>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#334155', lineHeight: 1.45 }}>
                      {place.note}
                    </p>
                    {place.importance && (
                      <p style={{ margin: 0, fontSize: 13.5, color: '#475569', lineHeight: 1.58 }}>
                        {place.importance}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 5. Protected 10s Auto-Sliding Character Spotlight */}
        <section className="ch-section" id="choco-cast">
          <div className="ch-sec-head">
            <div>
              <span className="ch-sec-tag">✦ Neighbours of Caramel Cove</span>
              <h2>Say hello to the <em>Townsfolk</em></h2>
              <p>
                A new smiling neighbour steps onto the card every 10 seconds—original watermarked
                artwork protected for the Commonwealth.
              </p>
            </div>
          </div>
          <CharacterSlider id="choco-character-slider" />
          <div style={{ marginTop: 28 }}>
            <ProductShowcaseBand product="bytes" />
          </div>
        </section>

        {/* 6. Second Single-Strip Traveller's Talk + Sleek 70/30 Zig-Zag First 4 Towns */}
        <TravellersTalk topic="general" start={1} />

        <section className="ch-commonwealth-banner">
          <div>
            <span className="ch-sec-tag">✦ The Commonwealth · 3 Launch Towns</span>
            <h2>Three sunlit towns, <em>one living world</em></h2>
            <p>
              Step through Caramel Cove, Cocoa Canyon, and Banoffee Valley in sleek 70/30 panoramas—every
              bridge, canyon rail, and orchard windmill built lovingly for our first launch!
            </p>
          </div>

          <div className="ch-cw-zigzag">
            {TOFFEETOWNS.filter((t) => ['caramel-cove', 'cocoa-canyon', 'banoffee-valley'].includes(t.id)).map((town, idx) => {
              const isLive = true;
              const imgSrc = `/images/toffeetowns/towns/${town.id}.webp?v=2`;
              const accent = CARD_COLORS[idx % CARD_COLORS.length];
              return (
                <article
                  key={town.id}
                  className={`ch-cw-row${idx % 2 === 1 ? ' is-flip' : ''}`}
                  style={{ '--cw-c': accent }}
                >
                  <div className="ch-cw-row-media">
                    <img src={imgSrc} alt={`${town.name} — ${town.mood}`} loading="lazy" />
                    <span className={`ch-cw-row-badge${isLive ? ' is-live' : ''}`}>
                      {isLive ? '● OPEN NOW' : 'OPENING SOON'}
                    </span>
                  </div>
                  <div className="ch-cw-row-copy">
                    <small>{town.transport}</small>
                    <h3>{town.name}</h3>
                    <p>{town.mood} — built around {town.landmark}.</p>
                    <span className="ch-cw-row-treat">✦ {town.treat}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <TravellersTalk topic="general" start={2} />
      </div>

      <WorldTourDossier open={dossierOpen} onClose={() => setDossierOpen(false)} />
      <WorldTrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} />
    </div>
  );
}

