'use client';
/* ============================================================
   TOFFEETOWNS · components/home/worldtour_dossier.jsx
   4-Page World Tour Dossier & Trailer Modal — BOTH cleanly
   reusing <ChoiceStageShell> (zero duplicate modal boilerplate!).
   ============================================================ */
import { useState } from 'react';
import ChoiceStageShell from '@/components/games/ChoiceStageShell';
import { TOFFEETOWNS } from '@/content/toffeetowns';

const REBEL_TOWNS = new Set(['brownie-crossroads', 'pistachio-pines']);
const VERGE_TOWNS = new Set();

const PAGES = [
  {
    id: 'origin',
    label: '01 · ChocoBrook',
    kicker: 'PAGE 1 OF 4 · THE COMMONWEALTH CHRONICLE',
    title: 'Welcome to ChocoBrook',
    accent: '#e6534a',
    image: '/images/toffeetowns/heroes/center-hero.jpg',
    imageAlt: 'Sunlit ChocoBrook town square',
    tag: '✦ The Golden Kettle Accord · CY 801',
    sectionHeading: 'A World Built From One Shared Promise',
    paragraphs: [
      'Before trams hummed across stone bridges or brass bells echoed over the canals, ten neighbouring valleys each guarded a single secret of fine confection making. Cocoa Canyon roasted dark Criollo beans, Caramel Cove boiled silky sea-salt caramel along its sunny tide-locks, and Peppermint Peaks bottled cold alpine mint straight from glacial caves—yet none could craft the world’s finest chocolate alone.',
      'In the winter of Confection Year 418, the oldest bakers, boat captains, and orchard keepers met around a single simmering copper kettle and signed the Golden Kettle Accord. Every valley agreed to share its finest harvest freely along open canals, railways, and balloon lanes. From that warm golden kettle, people fondly began calling the union ToffeeTowns.',
      'The Commonwealth charter still leaves blank ink lines at the bottom—for rumours say more distant villages across the spice ridges may seek to join in the seasons ahead. To honour every cobblestone and every family properly, we are opening our gates starting with Caramel Cove first: its bustling morning anecdotes, young hero duos, Playhouse airwaves, and harbour mysteries.',
    ],
    quote: '“One valley makes a good sweet. Ten valleys sharing a kettle make a legend.” — Recorded on the Brass Plaque of Éclair Square',
  },
  {
    id: 'cloudmap',
    label: '02 · Cloud View',
    kicker: 'PAGE 2 OF 4 · DISTANT TOWNS OVERVIEW',
    title: 'All Ten Towns — One Commonwealth',
    accent: '#2563eb',
    image: '/images/toffeetowns/commonwealth/world-dossier-cloudmap.jpg',
    imageAlt: 'Cloud view overview illustration of all 10 ToffeeTowns across the Commonwealth of ChocoBrook',
    tag: '☁️ Overview Map · Distant Valleys Across ChocoBrook',
    sectionHeading: 'Distant Towns Across One Vast Commonwealth',
    lead: 'This cloud-view overview brings every corner of the Commonwealth of ChocoBrook together for travellers—in reality, the ten towns lie far apart across wide canals, steep alpine passes, windy hills, and deep cocoa forests. That distance shapes every journey, trade shipment, and cheeky secret message!',
    isMapPage: true,
  },
  {
    id: 'trade',
    label: '03 · Craft & Trade',
    kicker: 'PAGE 3 OF 4 · CHOCOLATE MAKING & INTER-TOWN TRADE',
    title: 'From Cacao Pod to Morning Pie',
    accent: '#16a34a',
    image: '/images/toffeetowns/commonwealth/world-dossier-trade.jpg',
    imageAlt: 'Artisan chocolate making and canal trade workshop',
    tag: '🍫 Artisan Guilds · CY 801 Ledgers',
    sectionHeading: 'Every Bite Crosses Three Valleys',
    paragraphs: [
      'A single warm sea-salt caramel pie in Caramel Cove begins its journey days earlier! Raw cacao sacks descend from Cocoa Canyon’s cliffside kilns by steam tram; golden honey and butter arrive by valley windmill cart from Banoffee Valley; and brass sorting gates at Nougat Node grade every roasted hazelnut before dawn.',
      'Canal barges, cogwheel funiculars, steam trams, and striped rooftop mail balloons keep the four corners talking all day long. Old harbour ledgers show sea-salt caramel trade jumping 46% this month with Brownie Crossroads alone—proof of how deeply every town depends on its neighbours.',
    ],
    cards: [
      { label: 'Transport Modes', value: '4 Routes', note: 'Barges, steam trams, alpine funiculars & rooftop mail balloons.' },
      { label: 'Caramel Trade', value: '+46%', note: 'Monthly trade rise with Brownie Crossroads.' },
      { label: 'Regional Crafts', value: '10 Ingredients', note: 'Caramel, mint, banana cream, fudge, praline & more.' },
      { label: 'The Spark', value: 'Fair Shares', note: 'Unfair sharing of top-grade harvests fueled town unrest.' },
    ],
  },
  {
    id: 'politics',
    label: '04 · Bosses vs. Rebels',
    kicker: 'PAGE 4 OF 4 · ALL 10 TOWNS · COMMONWEALTH OF CHOCOBROOK',
    title: 'The True Politics of ChocoBrook',
    accent: '#ec4899',
    image: '/images/toffeetowns/commonwealth/world-dossier-politics.jpg',
    imageAlt: 'Éclair Square rivalry between Pompelmoose, Whiskerton, and Fisherman Whimsley',
    tag: '⚖️ 10 Towns · Bosses Clan vs. Rebels Clan',
    sectionHeading: 'All Ten Valleys in One Grand Power Struggle',
    lead: 'The Bosses Clan holds Éclair Square and seven other towns (8 total), while the Rebels hold Brownie Crossroads and Pistachio Pines (2 total). Harbour whispers claim 2 more towns may be on the verge of falling to the Rebels—though nobody knows which ones yet, and it could just be a clever rumour!',
    isPoliticsPage: true,
  },
];

export default function WorldTourDossier({ open, onClose }) {
  const [pageIdx, setPageIdx] = useState(0);
  const page = PAGES[pageIdx];

  return (
    <ChoiceStageShell
      open={open}
      eyebrow={page.kicker}
      title={page.title}
      activeTab={page.id}
      onTabChange={(id) => setPageIdx(Math.max(0, PAGES.findIndex((p) => p.id === id)))}
      onExit={onClose}
      tabs={PAGES.map((p) => ({ id: p.id, label: p.label }))}
      footer={
        <div className="tt-wt-foot-inner">
          <button
            type="button"
            className="tt-wt-nav-btn is-prev"
            disabled={pageIdx === 0}
            onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
          >
            ← Previous Page
          </button>
          <span className="tt-wt-pagecount">Page {pageIdx + 1} of {PAGES.length}</span>
          <button
            type="button"
            className="tt-wt-nav-btn is-next"
            onClick={() => (pageIdx < PAGES.length - 1 ? setPageIdx((i) => i + 1) : onClose?.())}
          >
            {pageIdx < PAGES.length - 1 ? 'Next Page →' : 'Start Exploring →'}
          </button>
        </div>
      }
    >
      <div className="tt-wt-body" style={{ '--wt-c': page.accent }}>
        <div className="tt-wt-art">
          <img src={page.image} alt={page.imageAlt} />
          <span className="tt-wt-art-tag">{page.tag}</span>
        </div>

        <div className="tt-wt-copy">
          <h3 className="tt-wt-subhead">{page.sectionHeading}</h3>

          {page.paragraphs && (
            <div className="tt-wt-story">
              {page.paragraphs.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          )}

          {page.quote && <blockquote className="tt-wt-quote">{page.quote}</blockquote>}

          {page.cards && (
            <div className="tt-wt-cards">
              {page.cards.map((c) => (
                <div key={c.label} className="tt-wt-card">
                  <small>{c.label}</small>
                  <strong>{c.value}</strong>
                  <p>{c.note}</p>
                </div>
              ))}
            </div>
          )}

          {page.isMapPage && (
            <>
              <p className="tt-wt-lead">{page.lead}</p>
              <div className="tt-wt-map-roster">
                <div className="tt-wt-legend">
                  <span className="is-loyal">● Bosses Clan (8)</span>
                  <span className="is-rebel">● Rebels Clan (2)</span>
                  <span className="is-verge">● 2 More Rumoured!</span>
                </div>
                <div className="tt-wt-town-chips">
                  {TOFFEETOWNS.map((t) => {
                    const cls = REBEL_TOWNS.has(t.id) ? 'is-rebel' : 'is-loyal';
                    const statusText = REBEL_TOWNS.has(t.id)
                      ? 'Rebels'
                      : t.id === 'eclairs-square'
                        ? 'Capital'
                        : 'Bosses';
                    return (
                      <div key={t.id} className={`tt-wt-town-chip ${cls}`}>
                        <strong>{t.name}</strong>
                        <small>{statusText}</small>
                      </div>
                    );
                  })}
                </div>
              </div>
              <p className="tt-wt-lore-note">
                <strong>Travel Note:</strong> Though ten towns form the Commonwealth today, old postal charts hint at unmapped spice hamlets beyond the misty ridges that may join in future years.
              </p>
            </>
          )}

          {page.isPoliticsPage && (
            <>
              <p className="tt-wt-lead">{page.lead}</p>
              <div className="tt-wt-politics">
                <div className="tt-wt-leader is-bosses">
                  <strong>🎩 High Mayor Pompelmoose · Bosses Clan</strong>
                  <p>Noble-born ruler who ignores poorer communities, charging foolish taxes while favouring unfair quality-goods sharing and delayed worker salaries.</p>
                </div>
                <div className="tt-wt-leader is-rebels">
                  <strong>🏮 Mastermind Whiskerton · Rebels Clan</strong>
                  <p>Brilliant tactician and Pompelmoose’s former schoolmate. His quiet charm and sharp counter-plans keep the Bosses Council guessing every morning.</p>
                </div>
                <div className="tt-wt-leader is-wise">
                  <strong>🎣 Fisherman Whimsley · Wise Advisor</strong>
                  <p>Deeply honest elder advising the Rebels—yet respected almost like a god figure by the Bosses Clan and even High Mayor Pompelmoose himself.</p>
                </div>
                <div className="tt-wt-status-strip">
                  <span className="is-loyal"><b>Bosses Clan (8):</b> Éclair Square (Dinku Tinkerwell &amp; Nella) · Caramel Cove (Pipkin &amp; Bella) · Banoffee Valley (Hugo &amp; Pippa Bolt) · Cocoa Canyon (Milo Spark &amp; Tiya Bright) · Peppermint Peaks (Asher &amp; Aria) · Butterscotch Bay (Bruno &amp; Willow) · Nougat Node (Tibbin &amp; Nancy) · Peanut Butter Falls (Arlo &amp; Maisie)</span>
                  <span className="is-rebel"><b>Rebels Clan (2):</b> Brownie Crossroads (Tobby &amp; Olive) &amp; Pistachio Pines (Silas &amp; Laurel)</span>
                  <span className="is-verge"><b>⭐ High Hero — Chucklebop:</b> Free-roaming boy loved in all 10 towns — boards any train, ship, or aircraft! <em>(Rumour: 2 more Bosses towns may be on the verge of flipping!)</em></span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </ChoiceStageShell>
  );
}

export function WorldTrailerModal({ open, onClose }) {
  return (
    <ChoiceStageShell
      open={open}
      eyebrow="Official Preview · Commonwealth of ToffeeTowns"
      title="Watch the ToffeeTowns Trailer"
      onExit={onClose}
    >
      <div className="tt-wt-video-wrap">
        <video
          src="/videos/toffeetowns/the-baker-who-puffs-out.mp4"
          poster="/images/toffeetowns/heroes/center-hero.jpg"
          controls
          autoPlay
          playsInline
        />
      </div>
    </ChoiceStageShell>
  );
}
