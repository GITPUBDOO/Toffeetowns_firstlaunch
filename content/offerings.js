/* ============================================================
   GREENLIGHT · content/offerings.js
   What the house actually offers. Not a photo store — a
   photographic house: curation, commissions, editions,
   membership and licensing. Prints remain the entry point;
   these are the premium ways in.
   ============================================================ */

/* Cover art from the catalog (image URLs resolved at render). */
export const OFFERINGS = [
  {
    id: 'signature-wall',
    icon: 'wall',
    kicker: 'Curation service',
    name: 'The Signature Wall',
    tagline: 'A gallery-grade wall, composed for your room.',
    from: 890,
    unit: 'from',
    coverId: 'gl-17',
    featured: true,
    summary:
      'Send us photographs of your wall and the light it gets. A Greenlight curator composes a 3–7 piece install around how you actually live — scale, palette, sightlines, frames — and ships it museum-ready with a hanging map and a story card for every piece.',
    includes: [
      'Room study from your photos & floor plan',
      'A composed install of 3–7 pieces (mockups included)',
      'Museum giclée prints with frames of your choice',
      'Hanging map, spacing card & per-piece story cards',
      'One revision round, white-glove packaging',
    ],
    timeline: '3–4 weeks from study to delivery',
    cta: 'consult',
  },
  {
    id: 'commission',
    icon: 'compass',
    kicker: 'Bespoke',
    name: 'The Greenlight Commission',
    tagline: 'Your story, told cinematically.',
    from: 1900,
    unit: 'from',
    coverId: 'gl-03',
    featured: true,
    summary:
      'A person, a place, a house, a brand — we plan and shoot it the Greenlight way: golden hours, patient frames, the green light. You receive a cinematic edit of the stills, a folio of fine-art prints, and the full digital set with usage rights.',
    includes: [
      'Story scoping call & shot plan',
      'A field expedition with a house photographer',
      'Cinematic edit — 20+ finished frames',
      'Folio of 5 fine-art prints, framed or unframed',
      'Full digital set with agreed usage rights',
    ],
    timeline: '6–8 weeks from scoping to folio',
    cta: 'consult',
  },
  {
    id: 'vault',
    icon: 'vault',
    kicker: 'Quarterly drops',
    name: 'Limited Vault Editions',
    tagline: 'Twenty-five numbers, then gone forever.',
    from: 120,
    unit: 'per edition',
    coverId: 'gl-36',
    summary:
      'Every quarter the vault opens with one image chosen by the house — never more than 25 numbered prints, keeper-signed, certificate and provenance included. When the run ends, the edition slips out of the store for good.',
    includes: [
      'One numbered drop per quarter, max 25 prints',
      'Keeper signature & edition certificate',
      'Provenance card with the frame story',
      'First-refusal window before public release',
    ],
    timeline: 'Drops open quarterly — members get the window',
    cta: 'cart',
  },
  {
    id: 'field-pass',
    icon: 'pass',
    kicker: 'Membership',
    name: 'The Field Pass',
    tagline: 'The house, in your pocket all year.',
    from: 79,
    unit: 'per year',
    coverId: 'gl-39',
    cta: 'cart',
    summary:
      'An annual pass to the working house: early access to every drop, two printed field journals from the expeditions, one fine-art print of your choosing, and a seat at the quarterly studio livestream where new work is graded live.',
    includes: [
      'Early access to every vault drop',
      'Two printed field journals a year',
      'One fine-art print of your choosing',
      'Quarterly studio livestream seat',
      'Members-only notes from the field',
    ],
    timeline: 'Rolls yearly · cancel anytime',
  },
  {
    id: 'story-folio',
    icon: 'book',
    kicker: 'For young dreamers',
    name: 'The Story Folio',
    tagline: 'A bedtime wall in three frames.',
    from: 129,
    unit: 'per folio',
    coverId: 'st-01',
    cta: 'cart',
    summary:
      'Three Story Realm scenes — a sleeping dragon, a cloud whale, a lantern fox — chosen to be read in order as the lights go down. Printed and numbered like everything in the house, framed in soft maple, and delivered with three tale cards and a bedtime reading map.',
    includes: [
      'Three framed Story Realm prints (A3, soft maple)',
      'Three tale cards — one per scene',
      'The bedtime reading map (which order, which light)',
      'Members\u2019 window on every new tale drop',
    ],
    timeline: 'Ships in 4–6 days · framed and ready',
  },
  {
    id: 'exhibition',
    icon: 'gallery',
    kicker: 'For venues',
    name: 'Exhibition Licensing',
    tagline: 'A curated show, licensed to your walls.',
    from: 990,
    unit: 'from, per season',
    coverId: 'gl-37',
    summary:
      'Cafés, hotels, galleries and offices license themed Greenlight collections — Wildlife, Monsoon Greens, Chrome & Steel — with curation notes, a hanging guide and rotating seasons. Every piece ships with its story card.',
    includes: [
      'Themed collection of 8–16 works',
      'Curation notes & hanging guide',
      'Seasonal rotation options',
      'Story cards for every exhibited piece',
    ],
    timeline: 'Installs in a day, rotates per season',
    cta: 'consult',
  },
];

/* The three-step house way — shown on the offerings page. */
export const HOUSE_WAY = [
  { n: '01', t: 'Tell us the wall — or the story', d: 'A photo of the room, or the person, place or brand you want told. We listen for the light first.' },
  { n: '02', t: 'The house composes', d: 'A curator builds the set — palette, scale, sightlines — and walks you through the mockup before anything prints.' },
  { n: '03', t: 'It arrives ready', d: 'Museum prints, frames, hanging map, story cards. You hang it once and it reads intentional from the door.' },
];
