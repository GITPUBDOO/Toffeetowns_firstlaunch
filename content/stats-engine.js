/* ============================================================
   TOFFEETOWNS · content/stats-engine.js
   Centralized World Stats Data Engine.
   - Combines real structural counts from Town/Story DNA
     (10 towns, 5 story files, 50 episodes, 24 moments, 13 cast)
   - Plus deterministic, rotating in-world daily activity stats
     (pies baked, lanterns lit, boats passed, votes tallied)
   - Ready to swap seamlessly with Firestore:
     apps/toffeetowns/stats/live
   ============================================================ */
import { TOFFEETOWNS } from './toffeetowns';
import { STORY_FILES } from './story-engine';
import { CARAMEL_COVE_STARCAST } from './caramel-cove-starcast';

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / (1000 * 60 * 60 * 24));
}

export function getWorldStats(date = new Date()) {
  const doy = getDayOfYear(date);
  const hour = date.getHours();

  const townsCount = TOFFEETOWNS.length;
  const filesCount = STORY_FILES.length;
  const episodesCount = townsCount * filesCount;
  const starcastCount = CARAMEL_COVE_STARCAST.length;

  return [
    {
      id: 'towns',
      label: 'Commonwealth Towns',
      value: townsCount,
      suffix: '',
      color: '#e6534a',
      icon: '🏘️',
    },
    {
      id: 'episodes',
      label: 'Playhouse Episodes',
      value: episodesCount,
      suffix: '',
      color: '#2f5bb8',
      icon: '🎭',
    },
    {
      id: 'moments',
      label: 'Daily Town Moments',
      value: 24,
      suffix: '',
      color: '#1f8a5b',
      icon: '⏱️',
    },
    {
      id: 'cast',
      label: 'Caramel Cove Stars',
      value: starcastCount,
      suffix: '+',
      color: '#c4880c',
      icon: '⭐',
    },
    {
      id: 'pies',
      label: 'Caramel Pies Baked',
      value: 140 + (doy % 40) + hour * 6,
      suffix: '',
      color: '#e9823b',
      icon: '🥧',
    },
    {
      id: 'lanterns',
      label: 'Lanterns Lit Today',
      value: 310 + (doy % 60) + hour * 9,
      suffix: '',
      color: '#e6534a',
      icon: '🏮',
    },
  ];
}

/**
 * Live inter-town micro-dispatches ("Town Titbits") with chunky Luckiest Guy numbers.
 * 24 varied, bustling daily happenings covering transport, trade, bakery, health,
 * weather, harbour, and all 5 products across the 10 Commonwealth towns.
 * Deterministically rotated by day-of-year so today feels genuinely alive!
 */
export function getLiveDispatches(date = new Date()) {
  const doy = getDayOfYear(date);
  const pct1 = 38 + (doy % 18);
  const pct2 = 14 + (doy % 22);
  const pct3 = 21 + ((doy * 3) % 19);
  const boatNum = String(1 + (doy % 9)).padStart(2, '0');
  const boatNum2 = String(2 + ((doy + 3) % 8)).padStart(2, '0');
  const tramNum = String(10 + (doy % 6)).padStart(2, '0');
  const balloonNum = String(3 + (doy % 5)).padStart(2, '0');
  const crateCount = 120 + (doy % 50) * 2;
  const pies = 180 + (doy % 35) * 4;
  const cups = 94 + (doy % 40) * 3;
  const lanterns = 260 + (doy % 45) * 2;
  const votes = 412 + (doy % 60) * 5;
  const letters = 68 + (doy % 25);
  const ducks = 7 + (doy % 6);
  const jars = 55 + (doy % 20) * 3;
  const spoons = 31 + (doy % 14);
  const ribbons = 18 + (doy % 12);
  const chimes = 12 + (doy % 8);
  const puzzles = 89 + (doy % 44);
  const telexes = 19 + (doy % 11);
  const parcels = 42 + (doy % 28);
  const minutes = 4 + (doy % 7);

  const pool = [
    // Transport & Harbour
    { id: 'boat-port', num: `BOAT #${boatNum}`, text: 'returned to Caramel Cove port right on schedule.', color: '#2f5bb8', tag: 'TRANSPORT' },
    { id: 'tram-route', num: `TRAM #${tramNum}`, text: 'left Grand Junction with fresh Criollo sacks.', color: '#c4880c', tag: 'TRANSPORT' },
    { id: 'balloon-mail', num: `AIR #${balloonNum}`, text: 'floated past Peppermint Peaks carrying morning post.', color: '#e6534a', tag: 'TRANSPORT' },
    { id: 'ferry-early', num: `${minutes} MIN`, text: `Boat #${boatNum2} arrived early after a friendly tailwind.`, color: '#1f8a5b', tag: 'HARBOUR' },
    { id: 'duck-parade', num: `${ducks} DUCKS`, text: 'paused Lock Two traffic while crossing in neat single file.', color: '#2f5bb8', tag: 'ANECDOTE' },

    // Trade & Goods
    { id: 'caramel-trade', num: `+${pct1}%`, text: 'Caramel trade rose this month with Brownie Crossroads.', color: '#1f8a5b', tag: 'TRADE' },
    { id: 'mint-oil', num: `+${pct2}%`, text: 'Mint-oil lantern demand jumped in Peppermint Peaks.', color: '#2f5bb8', tag: 'TRADE' },
    { id: 'honey-tubs', num: `${jars} JARS`, text: 'of golden valley honey stamped at Banoffee dock.', color: '#c4880c', tag: 'TRADE' },
    { id: 'hazelnut-rise', num: `+${pct3}%`, text: 'Hazelnut-crisp shipments sped up from Nougat Node.', color: '#e6534a', tag: 'TRADE' },
    { id: 'crates-ready', num: `${crateCount}`, text: 'warm pie crates counted & sealed at Lock Four today.', color: '#e6534a', tag: 'TRADE' },

    // Market & Bakery (Anecdotes)
    { id: 'pies-baked', num: `${pies} PIES`, text: 'pulled steaming from the harbour ovens before noon.', color: '#e9823b', tag: 'ANECDOTE' },
    { id: 'telex-queue', num: `${telexes} NOTES`, text: 'funny intercepted market telexes filed this morning.', color: '#c4880c', tag: 'ANECDOTE' },
    { id: 'missing-spoon', num: `${spoons}`, text: 'tasting spoons borrowed—and happily returned—at Square.', color: '#1f8a5b', tag: 'ANECDOTE' },

    // Health & Apothecary
    { id: 'cocoa-cups', num: `${cups} CUPS`, text: 'of ginger-mint tea poured at the Wellness Apothecary.', color: '#1f8a5b', tag: 'HEALTH' },
    { id: 'clinic-parcels', num: `${parcels}`, text: 'herbal tonic parcels dispatched to Cocoa Canyon.', color: '#2f5bb8', tag: 'HEALTH' },

    // Faction & Town Hall
    { id: 'poll-votes', num: `${votes}`, text: 'Travellers voted in today’s Chocolate Daily town poll.', color: '#e6534a', tag: 'FACTION' },
    { id: 'treaty-ribbons', num: `${ribbons}`, text: 'wax-sealed treaty memos carried between Bosses & Rebels.', color: '#c4880c', tag: 'FACTION' },
    { id: 'post-letters', num: `${letters}`, text: 'stamped letters sorted at the Old Brass Post Office.', color: '#2f5bb8', tag: 'GOSSIP' },

    // Airwaves & Town Bytes
    { id: 'lanterns-lit', num: `${lanterns}`, text: 'amber canal lanterns glowing bright along the boardwalk.', color: '#e9823b', tag: 'AIRWAVES' },
    { id: 'bell-chimes', num: `${chimes} CHIMES`, text: 'rang softly from the Clocktower as Episode 1 aired.', color: '#2f5bb8', tag: 'AIRWAVES' },
    { id: 'bytes-spotted', num: '07 CARDS', text: 'hero-duo field notes freshly clipped into Town Bytes.', color: '#1f8a5b', tag: 'BYTES' },

    // Town Puzzles
    { id: 'puzzles-solved', num: `${puzzles}`, text: 'Travellers helped untangle Lock Four barges this week.', color: '#e6534a', tag: 'PUZZLES' },
    { id: 'best-score', num: '10 / 10', text: 'top puzzle honour badge earned at Caramel Cove Quay.', color: '#1f8a5b', tag: 'PUZZLES' },
    { id: 'weather-clear', num: '22° C', text: 'sunny breeze scented lightly with sea-salt caramel.', color: '#c4880c', tag: 'WEATHER' },
  ];

  // Rotate starting offset deterministically by day-of-year so every day feels new
  const shift = (doy * 3) % pool.length;
  return [...pool.slice(shift), ...pool.slice(0, shift)];
}

