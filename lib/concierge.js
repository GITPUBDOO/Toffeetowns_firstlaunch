/* ============================================================
   GREENLIGHT · lib/concierge.js
   The house concierge's mind — a local, rule-based answer
   engine. It knows every work by name (from the live store),
   the prices, the pairings, the glass and the checkout.
   Nothing it hears is stored, sent anywhere, or remembered.
   ============================================================ */

export const QUICK_TOPICS = [
  { label: 'Prices', q: 'What do things cost?' },
  { label: 'Shipping', q: 'How does shipping work?' },
  { label: 'Prints', q: 'Tell me about the prints' },
  { label: 'Pairings', q: 'How do the pairings work?' },
  { label: 'Story Realm', q: 'Tell me about the Story Realm' },
  { label: 'Checkout', q: 'How do I check out?' },
];

const find = (s, words) => words.some((w) => s.includes(w));

/* words too general to identify a work by name */
const STOP = new Set(('tell about what when where which does there with have much many like some more want need know show find give explain please thanks thank best good nice love great your yours this that they them from open card house gallery story realm world work works piece pieces print prints photo photos picture frame framed size sizes light lights green').split(' '));

export function houseAnswer(raw, ctx = {}) {
  const q = (raw || '').toLowerCase().trim();
  const words = q.split(/[^a-z0-9'’]+/).filter((w) => w.length >= 4 && !STOP.has(w));
  const chips = [];
  const money = (n) => '$' + Math.round(n);

  /* 1 — a work by name (title, keeper or place) */
  if (ctx.artworks && words.length) {
    let best = null, score = 0;
    for (const a of ctx.artworks) {
      const hay = (a.t + ' ' + a.by + ' ' + a.loc + ' ' + (a.catLabel || '')).toLowerCase();
      const s = words.reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0);
      if (s > score) { score = s; best = a; }
    }
    if (best && score >= 1 && words.length >= 1) {
      const price = ctx.flags && ctx.flags.prices
        ? ` Digital master ${money(best.pd)}, fine-art A2 print from ${money(best.pp)}, exclusive buyout ${money(best.px)}.`
        : ' The house prefers to talk numbers in person — say the word.';
      chips.push({ label: 'Open the card', act: 'peek', arg: best.id });
      chips.push({ label: 'Wishlist it', act: 'wish-one', arg: best.id });
      return {
        text: `“${best.t}” — ${best.by}, ${best.loc}. ${best.ed || 'Open edition'}, palette: ${best.pal}. ${best.story ? best.story.split('.')[0] + '.' : ''}${price}`,
        chips,
      };
    }
  }

  /* 2 — greetings & courtesy */
  if (/^(hi|hiya|hello|hey|good (morning|evening|afternoon))\b/.test(q) || q === 'yo' || q === 'hola') {
    return {
      text: 'Welcome to the house. Ask me about any work by name, the prints, shipping, the pairings, the Story Realm or the checkout — I keep nothing of what you say.',
      chips: QUICK_TOPICS.slice(0, 3).map((t) => ({ label: t.label, act: 'ask', arg: t.q })),
    };
  }
  if (find(q, ['thank', 'thanks', 'cheers', 'appreciated'])) {
    return { text: 'A pleasure. The light is patient — browse as long as you like.', chips: [{ label: 'Open the gallery', act: 'gallery' }] };
  }

  /* 3 — commerce */
  if (find(q, ['ship', 'delivery', 'deliver', 'arrive', 'postage', 'packaging'])) {
    return {
      text: 'Prints are rolled in archival tissue and shipped carbon-neutral in 3–5 days — free over $150. Digital masters arrive by email within the hour. Everything is tracked, and the story card travels with every print.',
      chips: [{ label: 'See the checkout', act: 'checkout' }],
    };
  }
  if (find(q, ['pairing', 'pair ', 'pairs', 'discount', 'bundle', 'offer', '15%', '20%', 'deal', 'cheaper'])) {
    return {
      text: 'The house wants walls composed, not lonely: any two prints take 15% off (The Pairing), any three or more take 20% (The Wall). The cart applies it automatically — you can watch the meter fill as you go.',
      chips: [{ label: 'Open the cart', act: 'cart' }, { label: 'Try the duet', act: 'duet' }],
    };
  }
  if (find(q, ['checkout', 'payment', 'pay ', 'card', 'gateway', 'stripe', 'visa', 'purchase', 'buy now', 'receipt'])) {
    return {
      text: 'Checkout is three calm steps — your details, the payment and the greenlight. The gateway in this concept build is a demonstration: no card is ever charged and nothing about you is stored.',
      chips: [{ label: 'Go to checkout', act: 'checkout' }, { label: 'Open the cart', act: 'cart' }],
    };
  }
  if (find(q, ['digital', 'download', 'file', 'license', 'licen', '6000', 'master file', 'dpi'])) {
    return {
      text: 'Every digital master is a 6000-pixel file with a personal and commercial license — backgrounds, packaging, publications. It arrives by email within the hour of the greenlight.',
      chips: [{ label: 'Browse works', act: 'gallery' }],
    };
  }
  if (find(q, ['print', 'paper', 'gicl', 'quality', 'ink', 'cotton', 'rag', 'museum', 'archival'])) {
    return {
      text: 'Fine-art prints are museum giclée on Hahnemühle 308gsm cotton rag, numbered by hand, stamped by the house and shipped with a certificate and the piece\u2019s story card. A2, A1 and A0, framed or unframed.',
      chips: [{ label: 'Framing options', act: 'ask', arg: 'What frames can I choose?' }],
    };
  }
  if (find(q, ['frame', 'framing', 'oak', 'black frame', 'gold frame', 'gilded'])) {
    return {
      text: 'Four finishes: unframed, natural oak, matte black or gilded gold — the oak and the gold suit the botanicals beautifully. Framing adds $19–29 to any print.',
      chips: [{ label: 'Open the gallery', act: 'gallery' }],
    };
  }
  if (find(q, ['size', 'sizes', 'a2', 'a1', 'a0', 'dimension', 'centimet', 'big is'])) {
    return {
      text: 'Prints come in A2 (42×59cm), A1 (59×84cm) and A0 (84×119cm). A1 adds $20, A0 adds $45 — and every product card shows the piece at true-to-centimetre scale on the full page.',
      chips: [{ label: 'Open the gallery', act: 'gallery' }],
    };
  }
  if (find(q, ['edition', 'numbered', 'limited', 'certificate', 'authentic'])) {
    return {
      text: 'Most works are editions of 150 — each print numbered by hand, named after its keeper, and certified. The exclusive buyout withdraws the work from the store entirely and transfers full rights.',
      chips: [{ label: 'Open the gallery', act: 'gallery' }],
    };
  }
  if (find(q, ['price', 'prices', 'pricing', 'cost', 'how much', 'expensive', 'cheap'])) {
    return {
      text: 'Digital masters start at $19, fine-art prints at $49, exclusive buyouts from $199. Any two prints take 15% off, three or more 20%. Ask me about any piece by name and I\u2019ll quote its ladder.',
      chips: [{ label: 'Open the gallery', act: 'gallery' }, { label: 'House offerings', act: 'offerings' }],
    };
  }

  /* 4 — the worlds */
  if (find(q, ['wildlife', 'wild ones', 'animal', 'lion', 'whale', 'fox', 'owl', 'tiger'])) {
    return {
      text: 'The wild ones come from the house field programme — no captive shots, ever; only animals that chose to be seen, each frame inspected under the loupe and stamped by house QC. As Robert Swan put it: “The greatest threat to our planet is the belief that someone else will save it.”',
      chips: [{ label: 'See the wild ones', act: 'filter', arg: 'wildlife' }],
    };
  }
  if (find(q, ['story', 'children', 'child', 'kids', 'bedtime', 'teen', 'tale', 'dragon', 'night shelf'])) {
    return {
      text: 'The Story Realm is semi-realistic 3D story art for children, teens and the grown-ups who read to them — nine tales bobbing on a night shelf with twinkling stars, ages 3 to adult, prints from $19.',
      chips: [{ label: 'Visit the Story Realm', act: 'filter', arg: 'story' }],
    };
  }
  if (find(q, ['botanical', 'plant', 'flower', 'fern', 'garden', 'bamboo'])) {
    return {
      text: 'The botanicals are the heart of the house — gardens, glasshouses and one red umbrella in a world of green. Georgia O\u2019Keeffe decided that if she painted a flower on a huge scale, “you could not ignore its beauty.”',
      chips: [{ label: 'See the botanicals', act: 'filter', arg: 'botanicals' }],
    };
  }
  if (find(q, ['automobile', 'car ', 'cars', 'classic', 'moto', 'porsche', 'bike'])) {
    return {
      text: 'The automobile room keeps chrome, patience and long light — Ansel Adams said it best: “You don\u2019t take a photograph, you make it.” Ask about any piece by name for its numbers.',
      chips: [{ label: 'See the automobiles', act: 'filter', arg: 'automobiles' }],
    };
  }
  if (find(q, ['landscape', 'mountain', 'sea ', 'island', 'desert', 'field'])) {
    return {
      text: 'The landscapes are quiet, wide and patient — Dorothea Lange\u2019s line hangs over the room: “The camera is an instrument that teaches people how to see without a camera.”',
      chips: [{ label: 'See the landscapes', act: 'filter', arg: 'landscapes' }],
    };
  }
  if (find(q, ['product', 'still life', 'commercial', 'brand', 'packaging'])) {
    return {
      text: 'The product room is observation at close range — Elliott Erwitt: “It has little to do with the things you see and everything to do with the way you see them.” Perfect for walls with intent.',
      chips: [{ label: 'See the products', act: 'filter', arg: 'products' }],
    };
  }

  /* 5 — the house itself */
  if (find(q, ['duet', 'compare', 'side by side', 'two works'])) {
    return {
      text: 'The duet is the house\u2019s side-by-side: tap the twin-frame icon on any gallery card to add a work; a tray collects two, and the compare stage splits them with a draggable gold divider. Acquire the pair and The Pairing −15% lands automatically.',
      chips: [{ label: 'Try the duet', act: 'duet' }],
    };
  }
  if (find(q, ['loupe', 'glass', 'lens', 'binocular', 'magnif', 'zoom'])) {
    return {
      text: 'The loupe has two glasses: the binocular rangefinder and the camera lens (knurled barrel, breathing focus). Switch with the glass control bottom-left, or press L anywhere. Over anything clickable the glass politely steps aside.',
      chips: [{ label: 'Open the gallery', act: 'gallery' }],
    };
  }
  if (find(q, ['who are you', 'about', 'greenlight', 'house', 'studio', 'concierge', 'human', 'contact', 'email', 'phone', 'call'])) {
    return {
      text: 'I\u2019m the house concierge — glass, not flesh: I answer from the house\u2019s own pages and keep none of what you say. For people, the Studio inbox on /studio takes real messages.',
      chips: [{ label: 'House offerings', act: 'offerings' }, { label: 'The Studio', act: 'studio' }],
    };
  }

  /* 6 — the gentle fallback */
  return {
    text: 'I keep the house\u2019s answers short and honest, and that one I don\u2019t know. Try a work by name — “the red umbrella”, “where dragons sleep” — or one of these:',
    chips: QUICK_TOPICS.map((t) => ({ label: t.label, act: 'ask', arg: t.q })),
  };
}
