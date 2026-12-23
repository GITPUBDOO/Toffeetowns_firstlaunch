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
import Link from 'next/link';
import TravellersTalk from '@/components/towns/TravellersTalk';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import CharacterSlider from '@/components/home/CharacterSlider';
import LiveStatsTicker from '@/components/home/LiveStatsTicker';
import { formatToffeeDate } from '@/content/calendar';
import { TOFFEE_PRODUCT_LINEUP } from '@/content/cocoa-products';
import { CARAMEL_COVE_PLACES, TOFFEETOWNS } from '@/content/toffeetowns';

const CARD_COLORS = ['#e6534a', '#4d76c8', '#e9823b', '#1f9d63', '#d4a02c'];

const PRODUCT_LINKS = {
  'town-anecdotes': '/town-anecdotes',
  'town-bytes': '#choco-cast',
  'town-faction': '/town-playhouse?fileId=politics&townId=caramel-cove',
  'town-airwaves': '/town-playhouse?townId=caramel-cove',
  'town-puzzle': '/town-puzzles',
};

export default function ChocolateHome() {
  const dateLabel = formatToffeeDate(new Date(), { includeWeekday: true });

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
            <Link href="/town-anecdotes" className="ch-pill-btn is-red">📰 Anecdotes · 10</Link>
            <Link href="/town-playhouse?townId=caramel-cove" className="ch-pill-btn is-gold">🎭 Playhouse · 100</Link>
            <Link href="/town-newspaper" className="ch-pill-btn is-blue">🗞️ Gazette · Free</Link>
            <Link href="/town-treasury" className="ch-pill-btn is-green">🪙 Treasury</Link>
          </div>
        </div>
      </section>

      <div className="ch-container">
        {/* 2. Single-Strip Grounded Traveller's Talk (no wasted gap below hero!) */}
        <TravellersTalk topic="general" start={0} className="ch-top-talk" />

        {/* Live 10-Second Ticking World Numbers */}
        <LiveStatsTicker />

        {/* 3. Your Day in Caramel Cove — Clean Colorful Dashboard */}
        <section className="ch-section" id="choco-dashboard">
          <div className="ch-sec-head">
            <div>
              <span className="ch-sec-tag">✦ Your Town Dashboard · 5 Experiences</span>
              <h2>What would you like to <em>do today?</em></h2>
              <p>
                Every doorway below takes you straight into Caramel Cove. Pick a quick 10-coin
                market whisper, meet the young hero duos, or step inside a 14-scene show.
              </p>
            </div>
            <Link href="/town-treasury" className="ch-sec-cta">
              Visit Oak Counter Treasury →
            </Link>
          </div>

          <div className="ch-dash-grid">
            {TOFFEE_PRODUCT_LINEUP.map((prod, idx) => {
              const color = CARD_COLORS[idx % CARD_COLORS.length];
              const href = PRODUCT_LINKS[prod.id] || prod.href;
              return (
                <Link
                  key={prod.id}
                  href={href}
                  className={`ch-dash-card${idx === 0 ? ' is-featured' : ''}`}
                  style={{ '--ch-c': color }}
                >
                  <div className="ch-dash-media">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className={prod.isPortrait ? 'is-portrait' : ''}
                      loading="lazy"
                    />
                    <span className="ch-dash-badge">
                      {prod.icon}{' '}
                      {prod.originalPrice ? (
                        <>
                          <s>{prod.originalPrice}</s> {prod.priceLabel}
                        </>
                      ) : (
                        prod.priceLabel
                      )}
                    </span>
                  </div>
                  <div className="ch-dash-body">
                    <span className="ch-dash-scope">
                      {prod.scope} · {prod.discountLabel || 'Caramel Cove Ready'}
                    </span>
                    <h3>{prod.name}</h3>
                    <p>{prod.coverage}</p>
                    <span className="ch-dash-go">{prod.cta} →</span>
                  </div>
                </Link>
              );
            })}

            {/* 6th Balanced Tile: Free Morning Newspaper */}
            <Link
              href="/town-newspaper"
              className="ch-dash-card"
              style={{ '--ch-c': '#4d76c8' }}
            >
              <div className="ch-dash-media">
                <img
                  src="/images/toffeetowns/heroes/newspaper-hero.jpg"
                  alt="The Chocolate Daily morning kiosk"
                  loading="lazy"
                />
                <span className="ch-dash-badge">🗞️ Free Morning Edition</span>
              </div>
              <div className="ch-dash-body">
                <span className="ch-dash-scope">Daily Gazette &amp; Riddle</span>
                <h3>The Chocolate Daily</h3>
                <p>
                  Read Julie Frost’s morning news from all ten towns and solve today’s cheeky
                  confectionery riddle!
                </p>
                <span className="ch-dash-go">Read Gazette →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* 4. Cozy Postcard Stroll Around Caramel Cove */}
        <section className="ch-section" id="choco-stroll">
          <div className="ch-sec-head">
            <div>
              <span className="ch-sec-tag">✦ Local Postcards · Grounded Tour</span>
              <h2>Stroll through <em>Caramel Cove</em></h2>
              <p>
                The Mayor left a little walking map at the gate—peek inside the bakery, harbour
                pier, clinic, and market square before the evening lantern bell rings.
              </p>
            </div>
            <Link href="/town-anecdotes" className="ch-sec-cta">
              Open Anecdotes →
            </Link>
          </div>

          <div className="ch-postcard-grid">
            {CARAMEL_COVE_PLACES.map((place, idx) => (
              <figure
                key={place.id}
                className="ch-postcard"
                style={{ '--ch-c': CARD_COLORS[idx % CARD_COLORS.length] }}
              >
                <div className="ch-postcard-img">
                  <img src={place.image} alt={place.name} loading="lazy" />
                </div>
                <figcaption>
                  <strong>{place.name}</strong>
                  <span>{place.note}</span>
                </figcaption>
              </figure>
            ))}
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
            <span className="ch-sec-tag">✦ The Commonwealth · 10 Towns</span>
            <h2>Caramel Cove is <em>just the beginning</em></h2>
            <p>
              Step through all ten towns of the Commonwealth in sleek 70/30 panoramas—Caramel
              Cove is open right now, while the other nine polish their trams and ovens next.
            </p>
          </div>

          <div className="ch-cw-zigzag">
            {TOFFEETOWNS.map((town, idx) => {
              const isLive = town.id === 'caramel-cove';
              const imgSrc = `/images/toffeetowns/commonwealth/${town.id}.webp`;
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
    </div>
  );
}

