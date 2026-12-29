import { IMG } from './artworks.js';

/* ============================================================
   GREENLIGHT · content/site.js
   Curation, commerce tiers, tidbit facts and house copy.
   The Studio edits the runtime copies of these in the app store.
   ============================================================ */
const CATS = [
  { id: 'botanicals', label: 'Garden Wonders', coverId: 'gl-02', big: true },
  { id: 'automobiles', label: 'Wheels & Whistles', coverId: 'gl-05' },
  { id: 'products', label: 'Curious Things', coverId: 'gl-09' },
  { id: 'wallart', label: 'Cosy Corners', coverId: 'gl-17' },
  { id: 'landscapes', label: 'Faraway Places', coverId: 'gl-11' },
  { id: 'wildlife', label: 'Wildwood Friends', coverId: 'gl-08' },
];

const HERO_SLIDES = ['gl-01', 'gl-03', 'gl-04', 'gl-07'];
const IOD_ID = 'gl-02';

const COLLECTIONS = [
  { slug: 'monsoon', name: 'Monsoon Meadow', coverId: 'gl-04', ids: ['gl-04', 'gl-10', 'gl-06', 'gl-20', 'gl-18', 'gl-23'] },
  { slug: 'chrome', name: 'The Tinkerers\u2019 Workshop', coverId: 'gl-05', ids: ['gl-05', 'gl-13', 'gl-22', 'gl-33', 'gl-34'] },
  { slug: 'quiet', name: 'Cosy Nooks', coverId: 'gl-17', ids: ['gl-17', 'gl-25', 'gl-14', 'gl-12'] },
  { slug: 'picks', name: 'Storykeepers\u2019 Favourites', coverId: 'gl-01', ids: ['gl-01', 'gl-02', 'gl-11', 'gl-08'] },
];

const SPOTLIGHT = {
  name: 'Mira Tanaka', role: 'Botanical photographer', loc: 'Kyoto, Japan',
  img: IMG + 'aad865c992c5.jpeg',
  bio: 'Mira photographs the green world the way portraitists photograph people \u2014 patiently, at first light, until the plant forgets the camera. Trained in ink painting, she traded the brush for a 35mm lens but kept the discipline: arrive before the mist, wait, and let the garden decide.',
  stats: [['214', 'works in the green'], ['18', 'countries'], ['31', 'awards']],
  works: ['gl-02', 'gl-04', 'gl-16', 'gl-12', 'gl-10'],
};

const TESTIMONIALS = [
  { name: 'Am\u00e9lie Roux', role: 'Interior designer · Maison Vert', initials: 'AR', quote: 'The Monsoon Greens set transformed our hotel lobby \u2014 guests ask about the prints every single week. The green-light framing is instantly recognisable.' },
  { name: 'Daniel Osei', role: 'Founder · Fern & Filter Coffee', initials: 'DO', quote: 'I licensed three botanicals for the caf\u00e9 walls and two more for the packaging. Licensing took minutes, and the numbering made each print feel like an acquisition.' },
  { name: 'Priya Sharma', role: 'Art director · Studio Meridian', initials: 'PS', quote: 'Museum-grade is usually marketing talk \u2014 not here. The gicl\u00e9e paper, the inks, the edition slip: everything reads like a gallery acquisition, not an online order.' },
];

/* commerce */
const TIERS = {
  digital:   { label: 'Digital download', desc: '6000px master file · personal + commercial license', key: 'pd' },
  print:     { label: 'Fine-art print', desc: 'Museum giclée on Hahnemühle · numbered edition', key: 'pp' },
  exclusive: { label: 'Exclusive buyout', desc: 'Full rights transfer · print withdrawn from store', key: 'px' },
};
const SIZES = [
  { id: 'A2', label: 'A2 · 42×59cm', add: 0 },
  { id: 'A1', label: 'A1 · 59×84cm', add: 20 },
  { id: 'A0', label: 'A0 · 84×119cm', add: 45 },
];
const FRAMES = [
  { id: 'none', label: 'Unframed', add: 0, sw: 'linear-gradient(90deg,#3a3a3a,#565656)' },
  { id: 'oak', label: 'Natural oak', add: 25, sw: 'linear-gradient(90deg,#d3a76c,#9e7440)' },
  { id: 'black', label: 'Matte black', add: 19, sw: 'linear-gradient(90deg,#232323,#3d3d3d)' },
  { id: 'gold', label: 'Gilded gold', add: 29, sw: 'linear-gradient(90deg,#e9cf96,#a87f42)' },
];
const frameLabel = (id) => { const f = FRAMES.find((x) => x.id === id); return f ? f.label : ''; };
const WALLS = [
  { id: 'ivory', label: 'Ivory', c: '#e7e0cf' },
  { id: 'sage', label: 'Sage', c: '#b9c4ab' },
  { id: 'forest', label: 'Deep green', c: '#1e3328' },
  { id: 'clay', label: 'Clay', c: '#c19a88' },
];

/* the wild ones — field reel order */
const WILD_ORDER = ['gl-36', 'gl-37', 'gl-38', 'gl-08', 'gl-39', 'gl-21', 'gl-40', 'gl-41', 'gl-28'];

/* house titbits — the small talking palettes */
const TIDBITS = {
  worlds: {
    facts: [
      'Bamboo is a grass, not a tree — in peak season some species add almost a metre in a single day of good light.',
      'A lotus seed can sleep for centuries and still sprout the moment warm water wakes it.',
      'Monstera leaves punch their famous holes — fenestrations — so wind and light can reach the leaves below.',
    ],
    palette: [
      { c: '#1e4d33', name: 'Deep forest', note: 'the base note — let it anchor the wall' },
      { c: '#85a93b', name: 'Monstera green', note: 'the hero green — brightest at golden hour' },
      { c: '#c9a15f', name: 'Gilded gold', note: 'one touch only: a frame or a lamp, never both' },
      { c: '#f0ead9', name: 'Ivory mat', note: 'adds air — 6 cm is the gallery standard' },
    ],
    tip: 'A wall reads intentional at three greens deep and one gold accent — touch a dot to hear its role.',
  },
  iod: {
    facts: [
      'A mantis can swivel its head almost 180° — alone among insects, it can look over its own shoulder.',
      'The mantis has a pseudopupil — a dark spot that seems to follow you wherever you stand.',
      'Monstera splits its leaves as it climbs; the “swiss cheese” is the plant’s way of letting the wind through.',
    ],
    palette: [
      { c: '#85a93b', name: 'Leaf light', note: 'the green your guests will ask about — hang it in real daylight' },
      { c: '#1f4a2a', name: 'Deep emerald', note: 'balance it with brass or ivory, never more green' },
      { c: '#c9a15f', name: 'Gilded gold', note: 'a thin gold frame turns this piece into jewellery' },
      { c: '#e7e0cf', name: 'Ivory wall', note: 'this piece loves ivory walls and morning sun' },
    ],
    tip: 'Our pairing for “The Gardener’s Guest”: ivory wall, natural-oak frame, morning light.',
  },
  collections: {
    facts: [
      'Galleries hang art with its centre at 57 inches — the height of the average pair of eyes.',
      'Curators hang in odd numbers: trios read composed where pairs read accidental.',
      '“Giclée” comes from the French gicler — to spray. Nozzles, not brushes, make these prints.',
    ],
    palette: [
      { c: '#b9c4ab', name: 'Sage wall', note: 'makes leaf greens sing — our most-loved pairing' },
      { c: '#c19a88', name: 'Clay wall', note: 'warms sepia, amber and dusk pieces' },
      { c: '#e7e0cf', name: 'Ivory wall', note: 'the gallery default — never wrong' },
      { c: '#b98d5a', name: 'Natural oak', note: 'the friendliest frame for botanicals' },
    ],
    tip: 'Try before you hang: open any piece, tap “On your wall”, and try all four tones live.',
  },
  gallery: {
    facts: [
      'Pigment giclée inks are rated to hold their colour for a century on the wall.',
      'At A0 — 84 × 119 cm — a mantis prints the size of a house cat.',
      'Every edition is numbered and slips out of the store forever when the run ends.',
    ],
    palette: [
      { c: '#05231a', name: 'Signal ink', note: 'the black-green of our edition stamps' },
      { c: '#f3ecdb', name: 'Cotton paper', note: '308gsm rag — a weight you can feel from the door' },
      { c: '#46d68c', name: 'Greenlight', note: 'our signal — it means “go, take this one home”' },
      { c: '#c9a15f', name: 'Gilded gold', note: 'reserved for edition marks and our seal' },
    ],
    tip: 'Select any piece to open its full-size view and explore the details.',
  },
  spotlight: {
    facts: [
      'Kyoto’s moss gardens are swept leaf by leaf — monks have raked them for five centuries.',
      'The softest green light lives in the first hour after sunrise; botanicals call it the green hour.',
      'Mira painted in ink before she photographed — which is why negative space does the talking in her frames.',
    ],
    palette: [
      { c: '#6b8f71', name: 'Wet moss', note: 'the exact green of Kyoto’s temple gardens' },
      { c: '#cfd8c4', name: 'Morning mist', note: 'hang this tone beside prints to soften a wall' },
      { c: '#c9a15f', name: 'Lantern gold', note: 'a candle-warm counterpoint to every green' },
      { c: '#3f4a3c', name: 'Ink shade', note: 'for walls that want a little drama' },
    ],
    tip: 'Follow a photographer you love — new botanicals drop quietly and sell out in days.',
  },
  wildlife: {
    facts: [
      'No two zebras wear the same stripes — each hide is as individual as a fingerprint.',
      'Elephants talk in rumbles below human hearing; the ground carries them for kilometres.',
      'A tiger’s stripes reach the skin — even shaved, it stays striped.',
      'Serrated wing edges let an owl arrive without a single sound.',
    ],
    palette: [
      { c: '#b78547', name: 'Savanna gold', note: 'the first-hour light — warm and forgiving in living rooms' },
      { c: '#614936', name: 'Sepia dusk', note: 'the tone of Amara’s Serengeti series' },
      { c: '#e7d9b8', name: 'Dry grass', note: 'pairs beautifully with oak frames and linen' },
      { c: '#2e2e2e', name: 'Charcoal', note: 'made for monochrome wildlife — think B&W zebra' },
    ],
    tip: 'Wildlife reads best big: choose A1 or A0 and hang the animal’s eyes at standing height.',
  },
  newsletter: {
    facts: [
      'Sunrise light crosses forty times more atmosphere than noon light — that is what gilds the hour.',
      'The Friday edition goes out at first light, Kyoto time — the same hour Mira shoots.',
    ],
    palette: [
      { c: '#e9cf96', name: 'Dawn gold', note: 'the hour the Friday email is sent' },
      { c: '#a7b8a9', name: 'Morning mist', note: 'quiet, soft, zero noise — ever' },
      { c: '#46d68c', name: 'Green light', note: 'our signal that a new image has landed' },
    ],
    tip: 'One image, one story, every Friday — and one tap to leave, no hard feelings.',
  },
};

export { CATS, HERO_SLIDES, IOD_ID, COLLECTIONS, SPOTLIGHT, TESTIMONIALS, TIERS, SIZES, FRAMES, frameLabel, WALLS, WILD_ORDER, TIDBITS };
