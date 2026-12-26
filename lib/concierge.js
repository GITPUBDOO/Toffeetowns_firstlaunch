/* ============================================================
   TOFFEETOWNS · lib/concierge.js
   The Town Guide's mind — a local, rule-based story guide.
   It knows all ten towns, Caramel Cove's Starcast, the five
   story files, Town Moments, The Chocolate Daily, Cocoa Coins,
   and both visual themes (Chocolate & Greenlight).
   Nothing said here is stored, sent anywhere, or remembered.
   ============================================================ */

import { TOFFEETOWNS } from '@/content/toffeetowns';
import { CARAMEL_COVE_STARCAST } from '@/content/caramel-cove-starcast';
import { STORY_FILES } from '@/content/story-engine';
import { COCOA_PRODUCTS } from '@/content/cocoa-products';

export const QUICK_TOPICS = [
  { label: 'Explore towns', q: 'Which towns can I visit?' },
  { label: 'Story files', q: 'Tell me about the story files' },
  { label: 'Town Moments', q: 'What are Town Moments?' },
  { label: 'Daily News', q: 'Tell me about the newspaper' },
  { label: 'Cocoa Coins', q: 'How do Cocoa Coins work?' },
  { label: 'Switch theme', q: 'What is the difference between Chocolate and Greenlight themes?' },
];

const find = (s, words) => words.some((w) => s.includes(w));

/* Words too generic to uniquely match a town or character name */
const STOP = new Set(
  (
    'tell about what when where which does there with have much many like some more want need know show find give explain please thanks thank best good nice love great your yours this that they them from open card town towns story stories file files cocoa coin coins moment moments news theme themes chocolate greenlight playhouse center treasury newspaper world place places'
  ).split(' ')
);

export function townGuideAnswer(raw) {
  const q = (raw || '').toLowerCase().trim();
  const words = q
    .split(/[^a-z0-9'’]+/)
    .filter((w) => w.length >= 4 && !STOP.has(w));

  /* 1 — greetings */
  if (/^(hi|hiya|hello|hey|good (morning|evening|afternoon))\b/.test(q) || q === 'yo' || q === 'hola') {
    return {
      text: 'Welcome to ToffeeTowns! Ask me about any of the ten towns, Caramel Cove’s Starcast, the five story files, Town Moments, The Chocolate Daily, or Cocoa Coins. Nothing you type here is stored.',
      chips: [
        { label: 'Explore towns', act: 'ask', arg: 'Which towns can I visit?' },
        { label: 'Town Playhouse', act: 'nav', arg: '/town-playhouse' },
        { label: 'Switch theme', act: 'toggle-theme' },
      ],
    };
  }
  if (find(q, ['thank', 'thanks', 'cheers', 'appreciated'])) {
    return {
      text: 'Always happy to help a curious traveller! Every corner of ChocoBrook is waiting whenever you are ready.',
      chips: [
        { label: 'Visit Town Center', act: 'nav', arg: '/town-center' },
        { label: 'Read the Gazette', act: 'nav', arg: '/town-newspaper' },
      ],
    };
  }

  /* 2 — match a Caramel Cove Starcast character by name or role */
  if (words.length) {
    let bestChar = null;
    let charScore = 0;
    for (const person of CARAMEL_COVE_STARCAST) {
      const hay = `${person.name} ${person.role} ${person.bio}`.toLowerCase();
      const score = words.reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0);
      if (score > charScore && person.name.toLowerCase().split(/\s+/).some((part) => words.includes(part.replace(/[^a-z]/g, '')))) {
        charScore = score;
        bestChar = person;
      }
    }
    if (bestChar) {
      const topStat = bestChar.stats.reduce((a, b) => (b.value > a.value ? b : a), bestChar.stats[0]);
      return {
        text: `${bestChar.name} — ${bestChar.role}. ${bestChar.bio} Top trait: ${topStat.label} (${topStat.value}/100).`,
        chips: [
          { label: 'Open Caramel Cove Starcast', act: 'starcast', arg: bestChar.id },
          { label: 'Town Playhouse', act: 'nav', arg: '/town-playhouse?townId=caramel-cove' },
        ],
      };
    }
  }

  /* 3 — match one of the ten towns by name */
  if (words.length) {
    let bestTown = null;
    let townScore = 0;
    for (const town of TOFFEETOWNS) {
      const nameParts = town.name.toLowerCase().split(/\s+/);
      const exactNameHit = nameParts.some((part) => part.length >= 4 && q.includes(part));
      if (!exactNameHit) continue;
      const score = nameParts.reduce((n, part) => n + (q.includes(part) ? 2 : 0), 0);
      if (score > townScore) {
        townScore = score;
        bestTown = town;
      }
    }
    if (bestTown) {
      const heroes = bestTown.heroes.map((h) => h.name).join(' & ');
      return {
        text: `${bestTown.name} — ${bestTown.mood}. ${bestTown.description} Signature treat: ${bestTown.treat}. Landmark: ${bestTown.landmark}. Young heroes: ${heroes}.`,
        chips: [
          { label: `${bestTown.name} stories`, act: 'nav', arg: `/town-playhouse?townId=${bestTown.id}` },
          { label: `${bestTown.name} moments`, act: 'nav', arg: `/town-center?townId=${bestTown.id}` },
        ],
      };
    }
  }

  /* 4 — themes (Chocolate vs Greenlight) */
  if (find(q, ['theme', 'chocolate', 'greenlight', 'mode', 'color', 'colour', 'dark', 'light'])) {
    return {
      text: 'ToffeeTowns has two completely different worlds you can switch between anytime! Chocolate is warm, sunny cream and cocoa — like opening a bright storybook. Greenlight is a luminous deep-forest & gold cinematic edition — like wandering the towns by lantern light.',
      chips: [
        { label: 'Switch theme now', act: 'toggle-theme' },
        { label: 'Chocolate theme', act: 'set-theme', arg: 'chocolate' },
        { label: 'Greenlight theme', act: 'set-theme', arg: 'greenlight' },
      ],
    };
  }

  /* 5 — towns overview */
  if (find(q, ['town', 'map', 'visit', 'explore', 'ten ', '10 ', 'cove', 'peaks', 'valley', 'canyon', 'bay', 'falls', 'pines'])) {
    const names = TOFFEETOWNS.map((t) => t.name).join(', ');
    return {
      text: `There are 10 towns in the Commonwealth of ToffeeTowns: ${names}. Ask me about any town by name to hear its signature treat, landmark, and young heroes!`,
      chips: [
        { label: 'Caramel Cove', act: 'ask', arg: 'Tell me about Caramel Cove' },
        { label: 'Peppermint Peaks', act: 'ask', arg: 'Tell me about Peppermint Peaks' },
        { label: 'Cocoa Canyon', act: 'ask', arg: 'Tell me about Cocoa Canyon' },
      ],
    };
  }

  /* 6 — story files & playhouse */
  if (find(q, ['playhouse', 'episode', 'scene', 'story', 'stories', 'file', 'read', 'film', 'video', 'baker', 'gossip', 'politics', 'trade', 'transport', 'festival'])) {
    const labels = STORY_FILES.map((f) => f.label).join(', ');
    return {
      text: `In the Town Playhouse, you can pick from 5 story files (${labels}). Every town gets its own 14-scene episode with rotating local casts, dialogue toggle, and image-only mode. Each episode ticket is ${COCOA_PRODUCTS.storyTicket.price} Cocoa Coins and unlocks repeat visits forever!`,
      chips: [
        { label: 'Open Town Playhouse', act: 'nav', arg: '/town-playhouse' },
        { label: 'Check Treasury', act: 'nav', arg: '/town-treasury' },
      ],
    };
  }

  /* 7 — town moments */
  if (find(q, ['moment', 'ticker', 'clock', 'hour', 'happening', 'center', 'centre'])) {
    return {
      text: `Town Center runs a round-the-clock ticker with 24 playful mini-happenings across all ten towns. Previewing the ticker is free, and stepping into a full scene costs ${COCOA_PRODUCTS.momentTicket.price} Cocoa Coins.`,
      chips: [{ label: 'Visit Town Center', act: 'nav', arg: '/town-center' }],
    };
  }

  /* 8 — newspaper & riddles */
  if (find(q, ['newspaper', 'gazette', 'daily', 'news', 'riddle', 'game', 'puzzle', 'anecdote'])) {
    return {
      text: 'The Chocolate Daily is completely free to read! Switch between any town edition, browse headlines and town anecdotes, and test yourself with the daily riddle.',
      chips: [{ label: 'Read The Chocolate Daily', act: 'nav', arg: '/town-newspaper' }],
    };
  }

  /* 9 — cocoa coins & treasury */
  if (find(q, ['coin', 'cocoa', 'treasury', 'wallet', 'purse', 'price', 'cost', 'buy', 'pay', 'money', 'ticket'])) {
    return {
      text: `Your browser starts with 200 welcome Cocoa Coins. A Town Moment costs ${COCOA_PRODUCTS.momentTicket.price} coins, an Anecdote costs ${COCOA_PRODUCTS.anecdoteTicket.price} coins, and a full 14-scene Story Episode costs ${COCOA_PRODUCTS.storyTicket.price} coins. No real money is connected in this build.`,
      chips: [{ label: 'Open Town Treasury', act: 'nav', arg: '/town-treasury' }],
    };
  }

  /* 10 — starcast */
  if (find(q, ['starcast', 'character', 'neighbour', 'neighbor', 'people', 'cast', 'hero', 'heroes'])) {
    return {
      text: 'Caramel Cove’s Starcast introduces 13 neighbours — from Junior Explorer Pipkin Nutterby and Electric Beacon Artisan Bella Daisy to Master Baker Bramble Mortimer and visiting auditor Sir Goldwhistle. Ask me about any of them by name!',
      chips: [
        { label: 'Pipkin Nutterby', act: 'ask', arg: 'Tell me about Pipkin Nutterby' },
        { label: 'Bella Daisy', act: 'ask', arg: 'Tell me about Bella Daisy' },
      ],
    };
  }

  /* 11 — identity / privacy */
  if (find(q, ['who are you', 'guide', 'concierge', 'about', 'privacy', 'store', 'save', 'safe', 'kid', 'child'])) {
    return {
      text: 'I’m the ToffeeTowns Guide — your friendly pocket compass for ChocoBrook! Everything we chat about stays right in this little window and disappears the moment you close it. Nothing is sent or stored.',
      chips: [
        { label: 'Explore towns', act: 'ask', arg: 'Which towns can I visit?' },
        { label: 'Switch theme', act: 'toggle-theme' },
      ],
    };
  }

  /* 12 — gentle fallback */
  return {
    text: 'I didn’t quite catch that corner of the map! Try asking about a town (like “Caramel Cove” or “Cocoa Canyon”), a character (like “Pipkin” or “Bella”), or tap one of these:',
    chips: QUICK_TOPICS.map((t) => ({ label: t.label, act: 'ask', arg: t.q })),
  };
}
