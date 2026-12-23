'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/TravellersTalk.jsx
   Single-strip word-of-mouth quote cards spoken by original
   ChocoBrook TRAVELLERS (100% in-world names, ZERO real-world
   cities, ZERO Character DNA names!).
   Topic-scoped so Anecdotes talk about Anecdotes, Playhouse talks
   about Airwaves, Treasury talks about Coins, and Home talks
   about exploring the Commonwealth.
   ============================================================ */

const AVATAR_POOL = [
  '/images/caramel-cove/starcast/pipkin-nutterby.webp',
  '/images/caramel-cove/starcast/bella-daisy.webp',
  '/images/caramel-cove/starcast/julie-frost.webp',
  '/images/caramel-cove/starcast/mrs-petalworth.webp',
  '/images/caramel-cove/starcast/mabel-reedwhistle.webp',
  '/images/caramel-cove/starcast/baker-bramble-mortimer.webp',
];

export const TRAVELLERS_BY_TOPIC = {
  general: [
    {
      name: 'Toby Crumbwell',
      origin: 'Traveller from Sugarthaw Ridge · Visited Caramel Cove',
      badge: '🧭 TRAVELLER’S TALK',
      accent: '#e6534a',
      avatar: AVATAR_POOL[0],
      before: 'I stepped off the morning tram expecting a quiet harbour, and ended up rowing under ',
      hlYellow: 'amber canal lanterns',
      middle: ' through the greenest forest I’ve ever seen—every lockkeeper waved like we were ',
      hlGreen: 'old friends from childhood.',
    },
    {
      name: 'Nora Kettleby',
      origin: 'Traveller from Mintfrost Pass · Visited Peppermint Peaks',
      badge: '🏔️ TRAVELLER’S TALK',
      accent: '#4d76c8',
      avatar: AVATAR_POOL[1],
      before: 'What a snowy climb on the red cogwheel funicular! Halfway up ',
      hlGreen: 'Peppermint Peaks',
      middle: ', the frost smelled like crushed mint and the observatory crew poured ',
      hlYellow: 'steaming alpine cocoa',
      after: ' for everyone on board.',
    },
    {
      name: 'Otto Mapleleaf',
      origin: 'Traveller from Honeybreeze Plains · Visited Banoffee Valley',
      badge: '🌬️ TRAVELLER’S TALK',
      accent: '#e9823b',
      avatar: AVATAR_POOL[5],
      before: 'Follow the wooden windmill sails in Banoffee Valley—the afternoon breeze carries ',
      hlYellow: 'warm banana cream',
      middle: ' straight down the cobbled lane until every cart driver stops for ',
      hlGreen: 'one cheerful slice of tart.',
    },
    {
      name: 'Hattie Gingerbell',
      origin: 'Traveller from Spiceswirl Docks · Visited Cocoa Canyon',
      badge: '🚂 TRAVELLER’S TALK',
      accent: '#1f8a5b',
      avatar: AVATAR_POOL[2],
      before: 'The cliffside tram into ',
      hlYellow: 'Cocoa Canyon',
      middle: ' rattled past three roasting barns at sunrise—every passenger leaned out just to breathe in ',
      hlGreen: 'fresh-ground Criollo beans.',
    },
    {
      name: 'Barnaby Figleaf',
      origin: 'Traveller from Toffeetide Pier · Visited Nougat Node',
      badge: '⚙️ TRAVELLER’S TALK',
      accent: '#c4880c',
      avatar: AVATAR_POOL[4],
      before: 'You haven’t heard real clockwork hustle until you watch ',
      hlGreen: 'Nougat Node’s brass sorting gates',
      middle: ' click three hundred hazelnut parcels into neat stacks in ',
      hlYellow: 'under ten noisy minutes.',
    },
    {
      name: 'Posy Clovehill',
      origin: 'Traveller from Berrybloom Lane · Visited Brownie Crossroads',
      badge: '🥐 TRAVELLER’S TALK',
      accent: '#e6534a',
      avatar: AVATAR_POOL[3],
      before: 'At ',
      hlYellow: 'Brownie Crossroads',
      middle: ', all four lantern roads meet around one huge square market—I went for directions and stayed for ',
      hlGreen: 'warm fudge scones till dusk.',
    },
  ],
  anecdotes: [
    {
      name: 'Clara Cinnamon',
      origin: 'Traveller · Market Desk Reader',
      badge: '📰 ANECDOTE TALK',
      accent: '#e6534a',
      avatar: AVATAR_POOL[2],
      before: 'My morning habit now? Opening one ',
      hlYellow: '10-coin Town Anecdote',
      middle: ' with my warm toast! Yesterday’s intercepted market telex had me laughing so hard I nearly spilled ',
      hlGreen: 'my whole mug of cocoa.',
    },
    {
      name: 'Sammy Sugarbrook',
      origin: 'Traveller · Archive Explorer',
      badge: '📜 ANECDOTE TALK',
      accent: '#d4a02c',
      avatar: AVATAR_POOL[0],
      before: 'Don’t skip the older ',
      hlGreen: 'Snowtruffle month archive!',
      middle: ' Three crisp images are all it takes to catch the funniest ',
      hlYellow: 'delayed cargo tram bloopers',
      after: ' in the whole Commonwealth.',
    },
    {
      name: 'Greta Treacle',
      origin: 'Traveller · Duck-Traffic Witness',
      badge: '🦆 ANECDOTE TALK',
      accent: '#2f5bb8',
      avatar: AVATAR_POOL[1],
      before: 'Only in ChocoBrook does a single row of ',
      hlYellow: 'polite canal ducks',
      middle: ' halt three cargo barges while the whole quay claps and writes it up as ',
      hlGreen: 'front-page morning news.',
    },
  ],
  bytes: [
    {
      name: 'Teddy Butterscotch',
      origin: 'Traveller · Character Card Collector',
      badge: '⚡ TOWN BYTES TALK',
      accent: '#2f5bb8',
      avatar: AVATAR_POOL[0],
      before: 'Flipping through the ',
      hlYellow: '7-image Town Bytes cards',
      middle: ' feels like peeking straight inside a hero’s backpack—compasses, secret doodles, and ',
      hlGreen: 'hilarious daily habits.',
    },
    {
      name: 'Lottie Cardamom',
      origin: 'Traveller · Launch Offer Fan',
      badge: '⭐ TOWN BYTES TALK',
      accent: '#1f8a5b',
      avatar: AVATAR_POOL[1],
      before: 'Grabbing Town Bytes at the ',
      hlGreen: '35-coin launch offer',
      middle: ' was my easiest decision all week! I learned three new facts about Caramel Cove’s ',
      hlYellow: 'junior scout duo.',
    },
  ],
  faction: [
    {
      name: 'Jasper Molasses',
      origin: 'Traveller · Town Hall Balcony',
      badge: '⚖️ FACTION TALK',
      accent: '#c4880c',
      avatar: AVATAR_POOL[5],
      before: 'I thought town politics sounded dull until I caught a ',
      hlYellow: 'Bosses vs. Rebels meeting',
      middle: ' over cinnamon rolls—twelve sharp scenes of sneaky wax seals and ',
      hlGreen: 'unexpected truce laughs.',
    },
    {
      name: 'Ruby Shortbread',
      origin: 'Traveller · Treaty Observer',
      badge: '📜 FACTION TALK',
      accent: '#e6534a',
      avatar: AVATAR_POOL[3],
      before: 'Every ',
      hlGreen: 'Town Faction file',
      middle: ' makes you pick a side twice before the final page—half the fun is guessing who hid the ',
      hlYellow: 'second treaty stamp.',
    },
  ],
  playhouse: [
    {
      name: 'Winnie Nutmeg',
      origin: 'Traveller · Balcony Seat H12',
      badge: '🎭 AIRWAVES TALK',
      accent: '#e6534a',
      avatar: AVATAR_POOL[3],
      before: 'That 15-second seat countdown inside the Imperial Playhouse gave me real chills! When the ',
      hlYellow: 'crimson curtains parted',
      middle: ', all fourteen scenes flew by with ',
      hlGreen: 'laugh-out-loud harbour dialogue.',
    },
    {
      name: 'Pip Marzipan',
      origin: 'Traveller · 90-Day Pass Holder',
      badge: '📻 AIRWAVES TALK',
      accent: '#4d76c8',
      avatar: AVATAR_POOL[4],
      before: 'I bookmarked two ',
      hlGreen: 'Gossip & Health episodes',
      middle: ' so I can rewatch them all season long. Having ',
      hlYellow: '90 full days of validity',
      after: ' makes every ticket feel like a proper festival pass!',
    },
    {
      name: 'Fanny Crumpet',
      origin: 'Traveller · Front Row Seat A4',
      badge: '🎟️ AIRWAVES TALK',
      accent: '#1f8a5b',
      avatar: AVATAR_POOL[2],
      before: 'Those ',
      hlYellow: '5-word curious titles',
      middle: ' hooked our whole table immediately—once you finish Episode 1, you’ll want to tune into ',
      hlGreen: 'every file on the radio dial.',
    },
  ],
  puzzles: [
    {
      name: 'Alfie Honeycomb',
      origin: 'Traveller · Lock Four Rescuer',
      badge: '🧩 PUZZLE TALK',
      accent: '#2f5bb8',
      avatar: AVATAR_POOL[0],
      before: 'Backing an ally across three rounds felt like ',
      hlYellow: 'directing my own rescue!',
      middle: ' My score jumped after a smart choice and I proudly walked off with ',
      hlGreen: 'a shiny 10/10 keepsake card.',
    },
    {
      name: 'Maisie Lemoncurd',
      origin: 'Traveller · Puzzle Strategist',
      badge: '🏆 PUZZLE TALK',
      accent: '#e6534a',
      avatar: AVATAR_POOL[1],
      before: 'Pause anytime you need to think! When the barge drifted sideways, one ',
      hlGreen: 'calm lantern signal',
      middle: ' saved all two hundred warm pies and earned us ',
      hlYellow: 'bonus Legacy Points.',
    },
  ],
  treasury: [
    {
      name: 'Milo Butterfield',
      origin: 'Traveller · Oak Counter Regular',
      badge: '🪙 TREASURY TALK',
      accent: '#1f9d63',
      avatar: AVATAR_POOL[5],
      before: 'Stopping at the Oak Counter first saves so much time! One tidy ',
      hlYellow: 'Storykeeper Satchel',
      middle: ' covered my morning Anecdotes, a Byte spotlight, and ',
      hlGreen: 'two full Playhouse shows',
      after: ' with coins left to spare.',
    },
    {
      name: 'Dotty Walnut',
      origin: 'Traveller · Grand Chest Saver',
      badge: '💛 TREASURY TALK',
      accent: '#c4880c',
      avatar: AVATAR_POOL[4],
      before: 'My favourite detail at the Coin Bank? ',
      hlGreen: 'Coins never expire,',
      middle: ' so I can take my sweet time exploring Caramel Cove today and save the rest for ',
      hlYellow: 'every town opening next.',
    },
  ],
};

export default function TravellersTalk({ topic = 'general', start = 0, className = '' }) {
  const pool = TRAVELLERS_BY_TOPIC[topic] || TRAVELLERS_BY_TOPIC.general;
  const item = pool[start % pool.length];

  return (
    <aside
      className={`tt-talk-strip ${className}`}
      style={{ '--talk-accent': item.accent }}
      aria-label={`Traveller's talk from ${item.name}`}
    >
      <div className="tt-talk-avatar">
        <img src={item.avatar} alt="" draggable={false} />
      </div>
      <div className="tt-talk-strip-body">
        <div className="tt-talk-strip-meta">
          <span className="tt-talk-badge">{item.badge}</span>
          <strong>{item.name}</strong>
          <small>{item.origin}</small>
        </div>
        <blockquote>
          “{item.before}
          <mark className="tt-hl-yellow">{item.hlYellow}</mark>
          {item.middle}
          <mark className="tt-hl-green">{item.hlGreen}</mark>
          {item.after || ''}”
        </blockquote>
      </div>
    </aside>
  );
}
