'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/ProductShowcaseBand.jsx
   Reusable 3-section expandable features & options hub used
   across Town Anecdotes, Town Airwaves, Town Puzzles, and
   Town Bytes. Click any of the 3 cards to expand rich options,
   quick tips, and direct action shortcuts!
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';

const CONFIGS = {
  anecdotes: {
    eyebrow: 'Explore More · Town Anecdotes',
    title: 'Choose How You Read the Square',
    subtitle: 'Tap any box below to open extra options, tips, and quick ways to enjoy daily market whispers.',
    sections: [
      {
        id: 'topics',
        num: '01',
        icon: '📰',
        color: '#e6534a',
        title: 'Pick Your Street Beat',
        short: 'Market telexes, duck-parade delays, bakery mix-ups & harbour notes.',
        details: [
          'Intercepted market telexes with hilarious wax-seal typos.',
          'Canal & Glass Tram hiccups straight from the morning whistle.',
          'Bakery counter rumours filed fresh every single day.',
        ],
        ctaLabel: 'Open The Chocolate Daily →',
        ctaHref: '/town-newspaper',
      },
      {
        id: 'frames',
        num: '02',
        icon: '🖼️',
        color: '#2f5bb8',
        title: 'Three Illustrated Scenes',
        short: 'Every 10-coin anecdote unfolds across three bright storybook frames.',
        details: [
          'Fast, playful read built for coffee breaks and curious teens.',
          'Look closely for hidden details linked to Town Airwaves episodes.',
          'Share any card link straight with friends in one click.',
        ],
        ctaLabel: 'Tune Into Airwaves →',
        ctaHref: '/town-playhouse?townId=caramel-cove',
      },
      {
        id: 'keepsake',
        num: '03',
        icon: '🎟️',
        color: '#1f8a5b',
        title: 'Clip Into Your Passport',
        short: 'Unlock once for 10 Cocoa Coins and revisit anytime you wish.',
        details: [
          'Saved neatly inside your personal Passport shelf once unlocked.',
          'Earn bragging rights when you spot tomorrow’s rumour first.',
          'Top up safely anytime at the ChocoBrook Coin Bank.',
        ],
        ctaLabel: 'Open My Passport →',
        ctaHref: '/profile',
      },
    ],
  },
  airwaves: {
    eyebrow: 'Explore More · Town Airwaves',
    title: 'Five Radio Dials, One Big Theatre',
    subtitle: 'Tap any feature card below to see how our episodic shows, passes, and cinema work.',
    sections: [
      {
        id: 'dials',
        num: '01',
        icon: '📻',
        color: '#e6534a',
        title: 'Pick Any of 5 Files',
        short: 'Gossip, Politics, Trade, Transport, and Health Files in every town.',
        details: [
          'Each episode packs 16 illustrated scenes plus a collector poster.',
          'Crisp 135–140 word harbour dialogues built for curious minds.',
          'Bookmark favourites or copy a share link right from every row.',
        ],
        ctaLabel: 'Read Front-Page News →',
        ctaHref: '/town-newspaper',
      },
      {
        id: 'theatre',
        num: '02',
        icon: '🎬',
        color: '#2f5bb8',
        title: '15-Second Seat Prep',
        short: 'Confirm your ticket, watch Seat H12 get ready, enter 99.5vh cinema.',
        details: [
          'Zero distractions — headers and footers tuck away while the show rolls.',
          'Pause anytime with our friendly 85×85 save-and-resume card.',
          'Finish with Legacy Points, keepsake cards, and 5-star reviews.',
        ],
        ctaLabel: 'Try a Town Puzzle →',
        ctaHref: '/town-puzzles',
      },
      {
        id: 'pass',
        num: '03',
        icon: '✅',
        color: '#1f8a5b',
        title: '90-Day Watch Pass',
        short: 'Every unlocked Airwaves show carries a green 90-day rewatch badge.',
        details: [
          'Track all active watched passes cleanly inside My Passport.',
          'Never charged twice while your pass remains active.',
          'Coins never expire in your ChocoBrook Coin Bank purse.',
        ],
        ctaLabel: 'View Coin Bank →',
        ctaHref: '/town-treasury',
      },
    ],
  },
  faction: {
    eyebrow: 'Explore More · Town Faction',
    title: 'Bosses vs. Rebels, Your Deciding Vote',
    subtitle: 'Tap any feature below to see how our 12-scene council drama and Tie-Breaker Vote work.',
    sections: [
      {
        id: 'memos',
        num: '01',
        icon: '⚖️',
        color: '#ec4899',
        title: '12-Scene Council Dossier',
        short: 'Alternate between Bosses’ wax memos and Rebels’ lantern notes.',
        details: [
          'Twelve brisk illustrated scenes laying out both sides fairly.',
          'Spot cheeky treaty edits tucked right inside every dispatch.',
          'Share any Faction file link straight from the lobby card.',
        ],
        ctaLabel: 'Read Front-Page News →',
        ctaHref: '/town-newspaper',
      },
      {
        id: 'tiebreak',
        num: '02',
        icon: '🗳️',
        color: '#2563eb',
        title: '3-Clause Tie-Breaker Vote',
        short: 'Decide lantern hours, pie-cart lanes, and treaty signature rules.',
        details: [
          'Every clause flips between Bosses and Rebels with clear trade-offs.',
          'Cast all 3 votes to unlock +40 Legacy Points in one go.',
          'Pause anytime and resume right where the council recessed.',
        ],
        ctaLabel: 'Try a Town Puzzle →',
        ctaHref: '/town-puzzles',
      },
      {
        id: 'crest',
        num: '03',
        icon: '🏅',
        color: '#16a34a',
        title: 'Allegiance Crest & 60 LP',
        short: 'Earn a Bosses Wax Crest or Rebels Lantern Crest for My Passport.',
        details: [
          'Strictly zero free coins — rewards are LP, crests & spiced fudge.',
          'Track your unlocked Faction dossier cleanly in My Passport.',
          'Coins never expire in your ChocoBrook Coin Bank purse.',
        ],
        ctaLabel: 'Open My Passport →',
        ctaHref: '/profile',
      },
    ],
  },
  puzzles: {
    eyebrow: 'Explore More · Town Puzzles',
    title: 'Three Allies, Three Rounds, Your Call',
    subtitle: 'Tap any feature below to learn how decisions, hints, switching, and rewards work.',
    sections: [
      {
        id: 'allies',
        num: '01',
        icon: '🤝',
        color: '#e6534a',
        title: 'Choose Your Ally',
        short: 'Pick one of three neighbours — each brings a unique opening bonus.',
        details: [
          'Pipkin, Bella, and Captain Winston each propose a completely different plan.',
          'Their starting score shapes your path toward a spotless 10/10 ending.',
          'Full-height character cards let you compare ideas side-by-side.',
        ],
        ctaLabel: 'Meet Caramel Cove Cast →',
        ctaHref: '/#choco-cast',
      },
      {
        id: 'hints',
        num: '02',
        icon: '💡',
        color: '#2f5bb8',
        title: 'Hints & 3-Line Choices',
        short: 'Every round explains all three moves clearly with an optional tip.',
        details: [
          'Toggle "Need a Hint?" anytime for a friendly nudge from your ally.',
          'Read 3-line explanations under every choice before committing.',
          'Need a twist? Switch allies mid-mystery (+30 coins) to chase 10/10.',
        ],
        ctaLabel: 'Read Daily Anecdotes →',
        ctaHref: '/town-anecdotes',
      },
      {
        id: 'rewards',
        num: '03',
        icon: '🏆',
        color: '#1f8a5b',
        title: 'Pause & Earn Rewards',
        short: 'Save progress mid-game and unlock Legacy Points & keepsake cards.',
        details: [
          'Hit Pause during any live round to save and come back later.',
          'Three endings: Best Solution (9–10), Neutral (6–8), or Chaotic (<6).',
          'Collect Legacy Points, cards, chocolates & toffees (never free coins).',
        ],
        ctaLabel: 'Check My Passport →',
        ctaHref: '/profile',
      },
    ],
  },
  bytes: {
    eyebrow: 'Explore More · Town Bytes',
    title: 'Inside Every Hero Duo’s Backpack',
    subtitle: 'Tap any feature below to preview what sits inside our 7-image character spotlights.',
    sections: [
      {
        id: 'profiles',
        num: '01',
        icon: '⚡',
        color: '#e6534a',
        title: '7-Image Spotlights',
        short: 'Portraits, gear sketches, funny habits & secret hangout maps.',
        details: [
          'Meet the 12-to-13-year-old hero duos behind each town’s biggest rescues.',
          'Protected with anti-copy shields and the toffeetowns.fun watermark.',
          'Share your favourite hero card link with friends in one click.',
        ],
        ctaLabel: 'Explore Town Puzzles →',
        ctaHref: '/town-puzzles',
      },
      {
        id: 'offer',
        num: '02',
        icon: '🏷️',
        color: '#2f5bb8',
        title: 'Launch Offer: 35 Coins',
        short: 'Regular list price 50 Cocoa Coins — special Caramel Cove launch rate!',
        details: [
          'Full 7-image character pack unlocked cleanly in your Passport.',
          'Zero free coins — all coin purchases directly fund new artwork & episodes.',
          'Top up once at the Oak Counter; your coins never expire.',
        ],
        ctaLabel: 'Visit Coin Bank →',
        ctaHref: '/town-treasury',
      },
      {
        id: 'lore',
        num: '03',
        icon: '🗺️',
        color: '#1f8a5b',
        title: 'Connected to All 5 Products',
        short: 'Every quirk in Town Bytes shows up inside Airwaves & Puzzles!',
        details: [
          'Spot character habits hinted inside The Chocolate Daily.',
          'Match traits before choosing your ally in Lock Four’s barge puzzle.',
          'Caramel Cove is live first — 9 more towns open one by one.',
        ],
        ctaLabel: 'Open The Playhouse →',
        ctaHref: '/town-playhouse?townId=caramel-cove',
      },
    ],
  },
};

export default function ProductShowcaseBand({ product = 'anecdotes', className = '' }) {
  const cfg = CONFIGS[product] || CONFIGS.anecdotes;
  const [openId, setOpenId] = useState(cfg.sections[0].id);

  return (
    <section className={`tt-psb-band ${className}`} aria-label={cfg.title}>
      <div className="tt-psb-head">
        <span className="tt-ph-file-kicker"><i></i> {cfg.eyebrow}</span>
        <h2>{cfg.title}</h2>
        <p>{cfg.subtitle}</p>
      </div>

      <div className="tt-psb-grid">
        {cfg.sections.map((sec) => {
          const isOpen = openId === sec.id;
          return (
            <article
              key={sec.id}
              className={`tt-psb-card${isOpen ? ' is-open' : ''}`}
              style={{ '--psb-c': sec.color }}
            >
              <button
                type="button"
                className="tt-psb-toggle"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : sec.id)}
              >
                <span className="tt-psb-top">
                  <span className="tt-psb-icon" aria-hidden="true">{sec.icon}</span>
                  <span className="tt-psb-num">{sec.num}</span>
                </span>
                <h3>{sec.title}</h3>
                <p>{sec.short}</p>
                <span className="tt-psb-chevron">
                  {isOpen ? 'Hide Details ▲' : 'Expand Details ▼'}
                </span>
              </button>

              {isOpen && (
                <div className="tt-psb-drawer">
                  <ul>
                    {sec.details.map((line) => (
                      <li key={line}><span>✦</span> {line}</li>
                    ))}
                  </ul>
                  <Link href={sec.ctaHref} className="tt-psb-link">
                    {sec.ctaLabel}
                  </Link>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

