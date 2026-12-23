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

const ROTATION_BADGES = ['FRESH TODAY', 'UPDATE', 'FOLLOW-UP', 'MORNING WIRE'];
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
      product: 'TOWN BYTES · 35 COINS',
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
      product: 'TOWN BYTES · 35 COINS',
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
      img: '/images/toffeetowns/towns/eclair-square.webp',
      text: 'A neat brass-stamped agreement ensures steady barrel deliveries between forests and harbours—with zero shouting and two celebratory cakes.',
    },
    {
      beat: 'BALLOT WATCH',
      title: 'VOTERS PICK EXTRA LANTERN NIGHT',
      product: 'TOWN PUZZLE · 40 COINS',
      productClass: 'is-puzzle',
      href: '/town-center',
      img: '/images/toffeetowns/commonwealth/caramel-cove-canal.jpg',
      text: 'Nearly every lantern artisan signed up to float an extra twilight row of lights down the canal this week.',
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
      product: 'TOWN BYTES · 35 COINS',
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
      text: 'Twice as many neighbours joined the morning lantern stroll along the forest canal—returning hungry for warm toast and jokes.',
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
      product: 'TOWN BYTES · 35 COINS',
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
  const cycle = Math.floor(doy / pool.length);
  const offset = doy % pool.length;

  return pool.map((_, i) => {
    const base = pool[(i + offset) % pool.length];
    const badge = ROTATION_BADGES[(cycle + i) % ROTATION_BADGES.length];
    const angle = ANGLES[(cycle + i + offset) % ANGLES.length];
    const town = TOFFEETOWNS[(doy + i) % TOFFEETOWNS.length];
    return {
      ...base,
      id: `${sectionId}-${i}-${doy}`,
      badge,
      angle,
      hour: `${String((7 + i * 3 + (offset % 2)) % 24).padStart(2, '0')}:00`,
      townTag: town.name,
    };
  });
}

