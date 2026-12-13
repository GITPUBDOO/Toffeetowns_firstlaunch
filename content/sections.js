/* ============================================================
   GREENLIGHT · content/sections.js
   The home page is assembled from this ordered list at runtime.
   The Studio can toggle any section on/off ("plug out") and
   reorder it — the change is live and persisted.
   ============================================================ */
export const DEFAULT_SECTIONS = [
  { id: 'hero', label: 'Hero — Ken Burns world opening', on: true },
  { id: 'marquee', label: 'Worlds marquee band', on: true },
  { id: 'categories', label: 'Curate by world — categories', on: true },
  { id: 'iod', label: 'Image of the day', on: true },
  { id: 'offerings', label: 'House offerings — premium', on: true },
  { id: 'collections', label: 'Collections in focus', on: true },
  { id: 'gallery', label: 'Gallery preview', on: true },
  { id: 'story', label: 'The Story Realm — 3D tale art', on: true },
  { id: 'wildlife', label: 'The wild ones — field reel', on: true },
  { id: 'spotlight', label: 'Photographer spotlight', on: true },
  { id: 'testimonials', label: 'Testimonials & house stats', on: true },
  { id: 'newsletter', label: 'Join the collective', on: true },
];

/* Feature flags — the plug in/out switches for micro-features. */
export const DEFAULT_FLAGS = {
  titbits: true,
  loupe: true,
  grain: true,
  kenburns: true,
  lightbox: true,
  prices: true,
  cart: true,
  wishlist: true,
  newsletter: true,
};

export const FLAG_META = {
  titbits:   { group: 'Experience', label: 'House titbits', desc: 'The three small talking palettes — the Conservatory, the Pressroom and the Field — each telling its own kind of story.' },
  loupe:     { group: 'Experience', label: 'The loupe glass', desc: 'The round lens that follows your cursor over any artwork, ringed in its own colour. Two glasses — binocular rangefinder or camera viewfinder — switch at the bottom-right or with L.' },
  grain:     { group: 'Experience', label: 'Film grain', desc: 'The cinematic texture layer over the whole site.' },
  kenburns:  { group: 'Experience', label: 'Ken Burns hero', desc: 'The slow drift and crossfade of the hero slides. Off = a single still frame.' },
  lightbox:  { group: 'Experience', label: 'Quick view lightbox', desc: 'The full-screen story & license viewer opened from cards and detail pages.' },
  prices:    { group: 'Commerce',   label: 'Price tags', desc: 'Show prices on cards and listing surfaces. Off = enquiry-only presentation.' },
  cart:      { group: 'Commerce',   label: 'Add-to-cart buttons', desc: 'Direct purchase buttons everywhere. Off = the house becomes consultation-led.' },
  wishlist:  { group: 'Commerce',   label: 'Wishlists', desc: 'The heart button and saved list drawer.' },
  newsletter:{ group: 'Commerce',   label: 'Newsletter capture', desc: 'The Friday-light email form and its validations.' },
};
