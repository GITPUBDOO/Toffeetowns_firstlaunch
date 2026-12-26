/* ============================================================
   TOFFEETOWNS · content/news-engine.js
   Deterministic Daily News Rotation & Mutation Engine.
   - Powers all 5 newspaper sections (gossip, politics, trade,
     transport, health) with rich multi-beat daily flashes.
   - On subsequent cycles, repeated stories automatically mutate
     their status badge (NEW → UPDATE → FOLLOW-UP → REWIND),
     time stamp, and reporter angle so daily editions stay fresh
     and lively without ever feeling stale.
   - Schema maps 1-to-1 to Firestore:
     apps/toffeetowns/news_editions/{sectionId}_{YYYYMMDD}
   ============================================================ */
import { TOFFEETOWNS } from './toffeetowns';
import {
  TOWN_TRANSPORT_MATRIX,
  COMMONWEALTH_TRANSPORT_DYNAMIC,
  CLEAN_ENERGY_STANDARD,
  COMMONWEALTH_TRANSPORT_TIERS,
  getTransportConflicts,
} from './transport-matrix';
import { COCOA_CANYON_ADULTS, COCOA_CANYON_HERO_DUO } from './cocoa-canyon-starcast';

/** Launch Rollout Schedule: Start with 2 towns (Caramel Cove + Cocoa Canyon), then scale 1–2 towns at a time up to 10! */
export const LAUNCH_ROLLOUT_PLAN = [
  { wave: 1, towns: ['caramel-cove', 'cocoa-canyon'], status: 'launch', note: 'Launch Wave: Caramel Cove (8 Airwaves ready) + Cocoa Canyon (15/15 WebP Starcast ready, Story 1 incoming!)' },
  { wave: 2, towns: ['eclair-square', 'nougat-node'], status: 'next', note: 'Capital & Central Rail Hub' },
  { wave: 3, towns: ['brownie-crossroads', 'banoffee-valley'], status: 'planned', note: 'Crossroads & Highland Airfield' },
  { wave: 4, towns: ['butterscotch-bay', 'peppermint-peaks'], status: 'planned', note: 'Coastal Harbor & Alpine Peaks' },
  { wave: 5, towns: ['pistachio-pines', 'peanut-butter-falls'], status: 'planned', note: 'Stepped Hillside & Waterfall Highlands' },
];

function getTownImage(townId) {
  const fileId = townId === 'eclair-square' ? 'eclairs-square' : townId;
  return `/images/toffeetowns/commonwealth/${fileId}.webp`;
}

function getDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const ROTATION_BADGES = ['FRESH TODAY', 'NEW TODAY', 'LIVE WIRE', 'MORNING EDITION'];
const ANGLES = [
  'Field Desk reports cheerful progress.',
  'Locals gathered early to double-check the news.',
  'Follow-up bulletin confirmed by the harbour clerk.',
  'Afternoon edition notes two extra laughs on site.',
];

export const SECTION_POLLS = {
  transport: {
    question: 'Which ChocoBrook ride deserves a double-deck seat first?',
    options: [
      { id: 'boat', label: 'Canal Steam Tugboat', base: 38 },
      { id: 'balloon', label: 'Hot-Air Mail Balloon', base: 44 },
      { id: 'train', label: 'Grand Express Train', base: 27 },
    ],
  },
  gossip: {
    question: 'Should harbour seagulls receive an official Crumb Inspector badge?',
    options: [
      { id: 'yes', label: 'Yes — tiny brass hats!', base: 42 },
      { id: 'maybe', label: 'Only if they sign receipts', base: 31 },
      { id: 'no', label: 'No — guard the pies!', base: 19 },
    ],
  },
  politics: {
    question: 'How should the council settle the great caramel pie share vote?',
    options: [
      { id: 'split', label: 'Equal slices for every stall', base: 51 },
      { id: 'auction', label: 'Friendly town raffle', base: 26 },
      { id: 'debate', label: 'One more cheerful vote', base: 18 },
    ],
  },
  trade: {
    question: 'Which Commonwealth export smells the absolute best at noon?',
    options: [
      { id: 'caramel', label: 'Sea-salt caramel crates', base: 46 },
      { id: 'cacao', label: 'Roasted Criollo beans', base: 34 },
      { id: 'mint', label: 'Wintermint oil jars', base: 22 },
    ],
  },
  health: {
    question: 'Best cure for a sleepy Tuesday morning in ChocoBrook?',
    options: [
      { id: 'tea', label: 'Water-vanilla morning tea', base: 40 },
      { id: 'walk', label: 'Canal-side brisk stroll', base: 29 },
      { id: 'laugh', label: 'One terrible bakery joke', base: 37 },
    ],
  },
};

export const SECTION_BEATS = {
  transport: [
    {
      beat: 'BOAT TRANSPORT',
      title: 'TUGBOAT QUEUES FOR PIE TOLL',
      product: 'TOWN ANECDOTES · 10 COINS',
      productClass: 'is-anecdotes',
      href: '/town-anecdotes',
      img: '/images/toffeetowns/caramel-cove/boat-stop.webp',
      text: 'At Lock Four, a steam tug waited patiently behind three wooden rowboats carrying warm caramel pies. The lockkeeper waved everyone through with a brass whistle and a smile.',
    },
    {
      beat: 'BALLOON MAIL',
      title: 'AIR BALLOON DELIVERS EXTRA POSTCARDS',
      product: 'TOWN AIRWAVES · 100 COINS',
      productClass: 'is-airwaves',
      href: '/town-playhouse?fileId=transport&townId=caramel-cove',
      img: '/images/toffeetowns/towns/storybook-balloon.webp',
      text: 'A gentle morning tailwind pushed the crimson mail balloon straight over the harbour pier. Two bundles of vanilla-scented postcards drifted down safely onto the baker’s awning.',
    },
    {
      beat: 'TRAIN EXPRESS',
      title: 'STEAM WHISTLE GETS FRONT SEAT',
      product: 'TOWN PUZZLE · 40 COINS',
      productClass: 'is-puzzle',
      href: '/town-center',
      img: '/images/toffeetowns/towns/nougat-node.webp',
      text: 'A cheeky printer’s slip reserved Seat 1A on the evening express for “The 7 PM Whistle.” The stationmaster left a tiny chalk bow on the cushion for good humour.',
    },
    {
      beat: 'TRAM & FUNICULAR',
      title: 'GLASS TRAM RINGS EARLY TWICE',
      product: 'TOWN DUOS · 35 COINS',
      productClass: 'is-bytes',
      href: '/#choco-cast',
      img: '/images/toffeetowns/commonwealth/peppermint-peaks-funicular.jpg',
      text: 'The alpine funicular reached the ridge four minutes ahead of schedule because everyone packed light scarves. Conductors celebrated with extra peppermint cocoa mugs at the top.',
    },
  ],
  gossip: [
    {
      beat: 'MARKET WHISPER',
      title: 'WHO LEFT THE GOLDEN SPOON',
      product: 'TOWN ANECDOTES · 10 COINS',
      productClass: 'is-anecdotes',
      href: '/town-anecdotes',
      img: '/images/toffeetowns/caramel-cove/confectionery-market.webp',
      text: 'Three market stalls spotted a gleaming brass spoon resting beside the honey jars. Nobody claimed it yet, though two gulls keep eyeing it with great admiration.',
    },
    {
      beat: 'BAKERY SCOOP',
      title: 'DOUGH RISES ABOVE THE SIGN',
      product: 'TOWN AIRWAVES · 100 COINS',
      productClass: 'is-airwaves',
      href: '/town-playhouse?fileId=gossip&townId=caramel-cove',
      img: '/images/toffeetowns/caramel-cove/harbour-bakery.webp',
      text: 'A cheerful misread recipe doubled the morning bun batch before dawn. Neighbours happily carried extra warm parcels home for second breakfast.',
    },
    {
      beat: 'LIGHTHOUSE NOTE',
      title: 'BEACON WINKED AT A LUNCHBOX',
      product: 'TOWN PUZZLE · 40 COINS',
      productClass: 'is-puzzle',
      href: '/town-center',
      img: '/images/toffeetowns/towns/butterscotch-bay.webp',
      text: 'Sailors reported an extra cheerful blink from the Amber Beacon. Turns out a shiny steel spoon caught the sunset beam right from the pier picnic bench.',
    },
    {
      beat: 'SCOUT CHATTER',
      title: 'SECRET MAP ON BAKERY PAPER',
      product: 'TOWN DUOS · 35 COINS',
      productClass: 'is-bytes',
      href: '/#choco-cast',
      img: '/images/caramel-cove/starcast/pipkin-nutterby.webp',
      isPortrait: true,
      text: 'Young scouts sketched a brand-new shortcut to the pier on the back of a pie bag. It passes exactly three cinnamon benches and one friendly cat.',
    },
  ],
  politics: [
    {
      beat: 'COUNCIL BRIEF',
      title: 'CARAMEL TOLL SPARKS LIVELY DEBATE',
      product: 'TOWN FACTION · 75 COINS',
      productClass: 'is-faction',
      href: '/town-playhouse?fileId=politics&townId=caramel-cove',
      img: '/images/toffeetowns/towns/cocoa-canyon.webp',
      text: 'Bosses and Rebels debated how to share the first harvest crates of the month. Both benches agreed on open ledgers and a fair vote after lunch.',
    },
    {
      beat: 'HARBOUR OFFICE',
      title: 'DOCK FEES PAUSED FOR DUCKS',
      product: 'TOWN ANECDOTES · 10 COINS',
      productClass: 'is-anecdotes',
      href: '/town-anecdotes',
      img: '/images/toffeetowns/caramel-cove/sheriff-office.webp',
      text: 'Following three polite quacks at Lock One, the harbour clerk officially ruled that feathered passengers ride canal-free all season long.',
    },
    {
      beat: 'COMMONWEALTH PACT',
      title: 'TWO TOWNS SIGN HONEY TREATY',
      product: 'TOWN AIRWAVES · 100 COINS',
      productClass: 'is-airwaves',
      href: '/town-playhouse?fileId=politics&townId=caramel-cove',
      img: '/images/toffeetowns/towns/eclairs-square.webp',
      text: 'A neat brass-stamped agreement ensures steady barrel deliveries between forests and harbours—with zero shouting and two celebratory cakes.',
    },
    {
      beat: 'BALLOT WATCH',
      title: 'VOTERS PICK EXTRA NEON NIGHT',
      product: 'TOWN PUZZLE · 40 COINS',
      productClass: 'is-puzzle',
      href: '/town-center',
      img: '/images/toffeetowns/commonwealth/caramel-cove-canal.jpg',
      text: 'Nearly every harbour electrician signed up to switch on an extra twilight string of amber bulbs down the canal this week.',
    },
  ],
  trade: [
    {
      beat: 'CARGO BARGE',
      title: 'CRIOLLO SACKS ARRIVE RIGHT EARLY',
      product: 'TOWN AIRWAVES · 100 COINS',
      productClass: 'is-airwaves',
      href: '/town-playhouse?fileId=trade&townId=caramel-cove',
      img: '/images/toffeetowns/caramel-cove/grand-harbour-pier.webp',
      text: 'A helpful estuary tailwind pushed the morning cacao shipment onto the pier half an hour ahead of the brass bell.',
    },
    {
      beat: 'CREAMERY TRADE',
      title: 'FRESH BUTTER BARTER OPENS BRIGHT',
      product: 'TOWN ANECDOTES · 10 COINS',
      productClass: 'is-anecdotes',
      href: '/town-anecdotes',
      img: '/images/toffeetowns/commonwealth/banoffee-valley-meadow.jpg',
      text: 'Banoffee Valley dairy carts traded smooth churned butter for sturdy hardwood barrels under clear golden skies.',
    },
    {
      beat: 'SCALE CHECK',
      title: 'EVERY CARAMEL JAR WEIGHED FAIR',
      product: 'TOWN FACTION · 75 COINS',
      productClass: 'is-faction',
      href: '/town-playhouse?fileId=politics&townId=caramel-cove',
      img: '/images/toffeetowns/caramel-cove/confectionery-market.webp',
      text: 'Traders praised the open brass scale in the square—every single jar matched its chalk receipt down to the last pinch of sea salt.',
    },
    {
      beat: 'BARREL CRAFT',
      title: 'FOREST COOPER SENDS BONUS CASKS',
      product: 'TOWN DUOS · 35 COINS',
      productClass: 'is-bytes',
      href: '/#choco-cast',
      img: '/images/toffeetowns/towns/brownie-crossroads.webp',
      text: 'Four extra oak shipping casks arrived wrapped in pine ribbon, ready for next month’s bustling harvest convoy.',
    },
  ],
  health: [
    {
      beat: 'CLINIC KETTLE',
      title: 'SLEEPY TEA WAKES SLEEPY DOCKS',
      product: 'TOWN AIRWAVES · 100 COINS',
      productClass: 'is-airwaves',
      href: '/town-playhouse?fileId=health&townId=caramel-cove',
      img: '/images/toffeetowns/caramel-cove/medic-centre.webp',
      text: 'One stray mint leaf turned the evening kettle into a peppy morning brew—polishing crew members zipped down the pier grinning ear to ear.',
    },
    {
      beat: 'FRESH AIR',
      title: 'CANAL WALK CLUB DOUBLES SIZE',
      product: 'TOWN ANECDOTES · 10 COINS',
      productClass: 'is-anecdotes',
      href: '/town-anecdotes',
      img: '/images/toffeetowns/commonwealth/caramel-cove-canal.jpg',
      text: 'Twice as many neighbours joined the morning electric-tram stroll along the forest canal—returning hungry for warm toast and jokes.',
    },
    {
      beat: 'HERBAL SHELF',
      title: 'MINT SPRIG CURES RADIO SNEEZE',
      product: 'TOWN PUZZLE · 40 COINS',
      productClass: 'is-puzzle',
      href: '/town-center',
      img: '/images/toffeetowns/towns/peppermint-peaks.webp',
      text: 'A playful gust tucked a sprig of peppermint right behind the speaker horn, giving the weather report one remarkably fresh sneeze.',
    },
    {
      beat: 'KIDS WELLNESS',
      title: 'YOUNG HELPERS LABEL EVERY JAR',
      product: 'TOWN DUOS · 35 COINS',
      productClass: 'is-bytes',
      href: '/#choco-cast',
      img: '/images/caramel-cove/starcast/bella-daisy.webp',
      isPortrait: true,
      text: 'Chamomile, lemon balm, and water-vanilla jars now gleam neatly on the clinic shelf in crisp pencil labels ready for chilly evenings.',
    },
  ],
};

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/**
 * Returns rotated & subtly mutated news items for any section and date.
 * - Day 1–4 shift ordering and active lead badge.
 * - Later cycles mutate the status tag and follow-up note so repeated
 *   stories feel lively and updated rather than stale copy-pastes.
 */
export function getSectionEdition(sectionId, date = new Date()) {
  const pool = SECTION_BEATS[sectionId] || SECTION_BEATS.gossip;
  const doy = getDayOfYear(date);
  const dateKey = getDateKey(date);
  const cycle = Math.floor(doy / pool.length);
  const offset = doy % pool.length;

  // Daily-generated live dispatches drawn from the 10-Town Transport Matrix & Clean-Energy Standard
  const conflicts = getTransportConflicts();
  const todayConflict = conflicts[doy % conflicts.length];
  const todayTown = TOWN_TRANSPORT_MATRIX[(doy + offset) % TOWN_TRANSPORT_MATRIX.length];
  const todayTier = COMMONWEALTH_TRANSPORT_TIERS[doy % COMMONWEALTH_TRANSPORT_TIERS.length];
  const todayEnergy = CLEAN_ENERGY_STANDARD.systems[doy % CLEAN_ENERGY_STANDARD.systems.length];

  const generatedLead =
    sectionId === 'politics'
      ? {
        id: `gen-faction-${dateKey}`,
        beat: 'COUNCIL DISPATCH',
        title: `${todayConflict.townName.toUpperCase()}: BOSSES VS. REBELS`,
        product: 'TOWN FACTION · 50 COINS',
        productClass: 'is-faction',
        href: '/town-faction',
        img: getTownImage(todayConflict.townId),
        badge: 'FRESH TODAY',
        angle: `Live council angle for ${dateKey}: ${todayConflict.conflict.bossesPitch}`,
        text: todayConflict.conflict.storyHook,
        hour: '08:00',
        townTag: todayConflict.townName,
        dateKey,
        isFreshGenerated: true,
      }
      : sectionId === 'transport'
        ? {
          id: `gen-transport-${dateKey}`,
          beat: `TIER ${todayTier.tier} WIRE`,
          title: `${todayTown.townName.toUpperCase()} · ${todayTown.localTram === 'yes' ? 'HYDRO-TRAM CHECK' : todayTown.tag.toUpperCase()}`,
          product: 'TOWN AIRWAVES · 100 COINS',
          productClass: 'is-airwaves',
          href: `/town-playhouse?townId=${todayTown.townId === 'eclair-square' ? 'caramel-cove' : todayTown.townId}`,
          img: getTownImage(todayTown.townId),
          badge: 'NEW TODAY',
          angle: `${todayEnergy.label}: ${todayEnergy.power}`,
          text: `${todayTown.townName} runs on ${todayTown.inTownTransport} (links: ${todayTown.interTownLinks}).`,
          hour: '07:30',
          townTag: todayTown.townName,
          dateKey,
          isFreshGenerated: true,
        }
        : null;

  const rotated = pool.map((_, i) => {
    const base = pool[(i + offset) % pool.length];
    const badge = ROTATION_BADGES[(cycle + i) % ROTATION_BADGES.length];
    const angle = ANGLES[(cycle + i + offset) % ANGLES.length];
    const town = TOFFEETOWNS[(doy + i) % TOFFEETOWNS.length];
    return {
      ...base,
      id: `${sectionId}-${i}-${dateKey}`,
      badge,
      angle,
      dateKey,
      hour: `${String((7 + i * 3 + (offset % 2)) % 24).padStart(2, '0')}:00`,
      townTag: town.name,
    };
  });

  return generatedLead ? [generatedLead, ...rotated] : rotated;
}

/** Daily fresh Town Anecdote generator powered by the Transport Matrix + REAL Caramel Cove & Cocoa Canyon cast! */
export function getDailyAnecdoteFromEngine(date = new Date()) {
  const doy = getDayOfYear(date);
  const dateKey = getDateKey(date);
  const isCocoaDay = doy % 2 === 1;
  if (isCocoaDay) {
    const actor = COCOA_CANYON_ADULTS[doy % COCOA_CANYON_ADULTS.length];
    return {
      id: `anec-cocoa-${dateKey}`,
      dateKey,
      townId: 'cocoa-canyon',
      townName: 'Cocoa Canyon',
      actorName: actor.name,
      actorRole: actor.role,
      title: `${actor.name}’s Morning Mix-Up at ${actor.location.replace(/^CC-\d+\s+/, '')}`,
      image: actor.image,
      isPortrait: true,
      summary: `Fresh off the narrow-gauge steam wire: ${actor.name} (${actor.role}) sparked laughter across Cocoa Canyon while checking ${actor.tools[0]?.toLowerCase() || 'morning notes'}!`,
      badge: 'FRESH TODAY · COCOA CANYON',
    };
  }
  const town = TOWN_TRANSPORT_MATRIX[doy % TOWN_TRANSPORT_MATRIX.length];
  const energy = CLEAN_ENERGY_STANDARD.systems[(doy + 2) % CLEAN_ENERGY_STANDARD.systems.length];
  return {
    id: `anec-live-${dateKey}`,
    dateKey,
    townId: town.townId,
    townName: town.townName,
    title: town.conflict
      ? `${town.townName} Morning Buzz: A Cheeky Commute Surprise`
      : `${town.townName} Tram Bell & Morning Tea Report`,
    image: getTownImage(town.townId),
    summary: town.conflict
      ? town.conflict.storyHook
      : `Clean morning check on ${town.localTramLabel.toLowerCase()} powered by ${energy.label.toLowerCase()}.`,
    badge: 'FRESH TODAY · FREE',
  };
}

/** Daily fresh cross-town incident generator (Caramel Cove ↔ Cocoa Canyon starring real townsfolk!) */
export function getDailyCrossTownIncident(date = new Date()) {
  const doy = getDayOfYear(date);
  const dateKey = getDateKey(date);
  const ccActor = COCOA_CANYON_ADULTS[doy % COCOA_CANYON_ADULTS.length];
  const hero = COCOA_CANYON_HERO_DUO[doy % COCOA_CANYON_HERO_DUO.length];
  const templates = [
    `${ccActor.name} sent a brass-stamped telegram from ${ccActor.location.replace(/^CC-\d+\s+/, '')} to Caramel Cove asking why three sea-salt caramel crates arrived singing like a kettledrum!`,
    `During morning check-ins, ${hero.name} picked up a funny echo on the analog radio between Cocoa Canyon and Caramel Cove Harbour — everyone blamed the gulls!`,
    `A visiting shipment handled by ${ccActor.name} arrived early on the clean-steam spur, leaving both towns racing to brew the celebratory kettle first!`,
  ];
  return {
    id: `x-town-${dateKey}`,
    dateKey,
    towns: ['caramel-cove', 'cocoa-canyon'],
    actorName: ccActor.name,
    actorRole: ccActor.role,
    image: ccActor.image,
    isPortrait: true,
    headline: `CARAMEL COVE ↔ COCOA CANYON: ${ccActor.name.toUpperCase()} ON THE WIRE`,
    text: templates[doy % templates.length],
    badge: 'CROSS-TOWN WIRE',
  };
}

/** Daily fresh Town Faction brief generator (Bosses vs. Rebels — zero cartoon villains!) */
export function getDailyFactionBriefFromEngine(date = new Date()) {
  const doy = getDayOfYear(date);
  const dateKey = getDateKey(date);
  const conflicts = getTransportConflicts();
  const c = conflicts[doy % conflicts.length];
  return {
    id: `faction-live-${dateKey}`,
    dateKey,
    townId: c.townId,
    townName: c.townName,
    title: `${c.townName} Council Dispatch: Space, Sunlight & Footsteps`,
    image: getTownImage(c.townId),
    bossesPitch: c.conflict.bossesPitch,
    bossesMotto: COMMONWEALTH_TRANSPORT_DYNAMIC.sides.bosses.motto,
    rebelsPushback: c.conflict.rebelsPushback,
    rebelsMotto: COMMONWEALTH_TRANSPORT_DYNAMIC.sides.rebels.motto,
    storyHook: c.conflict.storyHook,
    badge: 'LIVE COUNCIL BRIEF',
  };
}

/**
 * Rolling 4-day feed of "Things Happening Every Day" across Toffee Towns
 * (Today, Yesterday, 2 Days Ago, 3 Days Ago), tagged with domain so the
 * creator can easily pick the funniest live event for a full story!
 */
export function getLastFourDaysEvents(baseDate = new Date()) {
  const labels = ['Today', 'Yesterday', '2 Days Ago', '3 Days Ago'];
  const allEvents = [];
  const conflicts = getTransportConflicts();
  const extraBeats = [
    { domain: 'trade', icon: '📦', color: '#d97706', label: 'Trade' },
    { domain: 'weather', icon: '🌦️', color: '#0284c7', label: 'Weather' },
    { domain: 'health', icon: '🩺', color: '#16a34a', label: 'Health' },
    { domain: 'transport', icon: '🚂', color: '#2563eb', label: 'Transport' },
  ];

  for (let offset = 0; offset < 4; offset += 1) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() - offset);
    const doy = getDayOfYear(d);
    const dateKey = getDateKey(d);
    const dayLabel = labels[offset];

    // 1. Real character street anecdote (WHO · WHICH TOWN · WHAT FUNNY THING HAPPENED)
    const anec = getDailyAnecdoteFromEngine(d);
    const anecActor = anec.actorName || (anec.townId === 'caramel-cove' ? 'Pipkin Nutterby' : 'Townsfolk');
    const anecRole = anec.actorRole || (anec.townId === 'caramel-cove' ? 'Canal Messenger' : 'Local Steward');
    allEvents.push({
      id: `ev-anec-${dateKey}`,
      dayOffset: offset,
      dayLabel,
      dateObj: d,
      dateKey,
      townId: anec.townId,
      townName: anec.townName,
      actorName: anecActor,
      actorRole: anecRole,
      published: true,
      domain: anec.townId === 'cocoa-canyon' ? 'gossip' : 'nature',
      title: anec.title,
      summary: `${anec.summary} Within five minutes, half the lane had gathered around with teacups and completely unhelpful advice!`,
      storyBeats: [
        `Scene 1 · The Setup: In ${anec.townName}, ${anecActor} (${anecRole}) started the morning determined to keep everything neat, tidy, and strictly on schedule.`,
        `Scene 2 · The Mix-Up: One tiny cheerful shortcut later, the crowd doubled—everyone swearing they heard the funniest squeak, bell, or kettle whistle on the street.`,
        `Scene 3 · The Laugh: By noon, ${anecActor} gave up explaining, offered everyone warm biscuits, and accidentally started the town’s favourite new tradition!`,
      ],
      imagePromptHint: `Warm Pixar-style 3:2 storybook illustration set in ${anec.townName} (Commonwealth of ChocoBrook, clean analog early-modern world, zero modern cars or oil smoke). Center ${anecActor} (${anecRole}) in the middle of a lighthearted morning mix-up as cheerful neighbours smile and watch. Warm daylight, clear blue-green water, brass accents, crisp 3:2 composition.`,
      image: anec.image,
      isPortrait: Boolean(anec.isPortrait),
      href: '/town-anecdotes',
      source: 'Street Moment',
    });

    // 2. Bosses vs. Rebels council dispatch (Politics)
    const fac = conflicts[doy % conflicts.length];
    const facPublished = ['caramel-cove', 'cocoa-canyon'].includes(fac.townId);
    allEvents.push({
      id: `ev-fac-${dateKey}`,
      dayOffset: offset,
      dayLabel,
      dateObj: d,
      dateKey,
      townId: fac.townId,
      townName: fac.townName,
      actorName: `Bosses vs. Rebels (${fac.townName} Council)`,
      actorRole: 'Town Hall & Lower-Quarter Families',
      published: facPublished,
      domain: 'politics',
      title: `${fac.townName}: Bosses vs. Rebels`,
      summary: fac.conflict.storyHook,
      storyBeats: [
        `Scene 1 · The Bosses’ Pitch: ${fac.conflict.bossesPitch}`,
        `Scene 2 · The Rebels’ Pushback: ${fac.conflict.rebelsPushback}`,
        `Scene 3 · Today’s Comedy Twist: ${fac.conflict.storyHook}`,
      ],
      imagePromptHint: `Lively 3:2 storybook illustration in ${fac.townName} showing town-hall surveyors in neat coats holding brass timetables while smiling lower-quarter neighbours playfully point out shadows, steps, or canals. Bright cozy daylight, clean analog architecture, zero villains or smog, 3:2 wide frame.`,
      image: getTownImage(fac.townId),
      isPortrait: false,
      href: '/town-faction',
      source: 'Council Wire',
    });

    // 3. Cross-town Caramel Cove <-> Cocoa Canyon wire (Craft / Trade / Gossip)
    const cross = getDailyCrossTownIncident(d);
    allEvents.push({
      id: `ev-cross-${dateKey}`,
      dayOffset: offset,
      dayLabel,
      dateObj: d,
      dateKey,
      townId: 'cocoa-canyon',
      townName: 'Caramel Cove ↔ Cocoa Canyon',
      actorName: cross.actorName,
      actorRole: cross.actorRole,
      published: true,
      domain: offset % 2 === 0 ? 'craft' : 'gossip',
      title: cross.headline,
      summary: cross.text,
      storyBeats: [
        `Scene 1 · The Telegram: ${cross.actorName} (${cross.actorRole}) stamped the brass morning wire with an urgent—and very silly—question for Caramel Cove.`,
        `Scene 2 · The Reply: Harbour skippers in Caramel Cove read it out loud twice, laughed so hard the kettle whistled off key, and stamped back an even cheekier answer.`,
        `Scene 3 · Both Towns Win: By afternoon tea, both stations agreed to settle the mystery in person over sea-salt caramel and warm cocoa!`,
      ],
      imagePromptHint: `Charming 3:2 storybook illustration of ${cross.actorName} (${cross.actorRole}) at a brass-and-wood telegraph desk in Cocoa Canyon laughing over a curling paper telegram, with warm mountain orchards and thin white steam-rail wisps visible through the arched window. Crisp 3:2 framing.`,
      image: cross.image,
      isPortrait: true,
      href: '/town-newspaper',
      source: 'Cross-Town Wire',
    });

    // 4. Clean-energy / weather / trade / transport beat
    const town = TOWN_TRANSPORT_MATRIX[(doy + offset * 3) % TOWN_TRANSPORT_MATRIX.length];
    const beat = extraBeats[(doy + offset) % extraBeats.length];
    const energy = CLEAN_ENERGY_STANDARD.systems[(doy + offset) % CLEAN_ENERGY_STANDARD.systems.length];
    const isLiveTown = ['caramel-cove', 'cocoa-canyon'].includes(town.townId);
    allEvents.push({
      id: `ev-sys-${dateKey}`,
      dayOffset: offset,
      dayLabel,
      dateObj: d,
      dateKey,
      townId: town.townId,
      townName: town.townName,
      actorName: `${town.townName} Morning Crew`,
      actorRole: `${beat.label} Desk`,
      published: isLiveTown,
      domain: beat.domain,
      title: `${town.townName} · ${beat.label} Bulletin`,
      summary: `${energy.label}: ${town.inTownTransport} — linked via ${town.interTownLinks}.`,
      storyBeats: [
        `Scene 1 · Early Check: In ${town.townName}, the morning crew inspected ${town.inTownTransport} powered by ${energy.label.toLowerCase()}.`,
        `Scene 2 · Funny Hiccup: A curious gull (or breeze!) held up the brass bell for thirty seconds—leaving commuters cheering the tiny intruder like a parade captain.`,
        `Scene 3 · Clear Skies Ahead: Everything along ${town.interTownLinks} is humming cleanly with zero smoke and smiling travellers.`,
      ],
      imagePromptHint: `Bright 3:2 panoramic storybook scene of ${town.townName} featuring ${town.inTownTransport} and ${town.interTownLinks} powered by clean ${energy.label.toLowerCase()}, crystal blue-green water, joyful townsfolk, warm morning sunlight, zero modern vehicles, 3:2 ratio.`,
      image: getTownImage(town.townId),
      isPortrait: false,
      href: '/town-newspaper',
      source: `${beat.label} Desk`,
    });
  }

  return allEvents;
}

