/* ============================================================
   GREENLIGHT · content/sections.js
   The home page is assembled from this ordered list at runtime.
   The Studio can toggle any section on/off ("plug out") and
   reorder it — the change is live and persisted.
   ============================================================ */
export const DEFAULT_SECTIONS = [
  { id: 'tt-hero', label: 'Public — ChocoBrook home', on: true },
  { id: 'tt-towns', label: 'Private — explore the ten towns', on: true },
  { id: 'tt-stories', label: 'Public — featured story preview', on: true },
  { id: 'tt-places', label: 'Private — postcards from Caramel Cove', on: true },
  { id: 'starcast', label: 'Private — Caramel Cove Starcast', on: true },
];

/* Feature flags — the plug in/out switches for micro-features. */
export const DEFAULT_FLAGS = {
  titbits: true,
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
  grain:     { group: 'Experience', label: 'Film grain', desc: 'The cinematic texture layer over the whole site.' },
  kenburns:  { group: 'Experience', label: 'Ken Burns hero', desc: 'The slow drift and crossfade of the hero slides. Off = a single still frame.' },
  lightbox:  { group: 'Experience', label: 'Quick view lightbox', desc: 'The full-screen story & license viewer opened from cards and detail pages.' },
  prices:    { group: 'Commerce',   label: 'Price tags', desc: 'Show prices on cards and listing surfaces. Off = enquiry-only presentation.' },
  cart:      { group: 'Commerce',   label: 'Add-to-cart buttons', desc: 'Direct purchase buttons everywhere. Off = the house becomes consultation-led.' },
  wishlist:  { group: 'Commerce',   label: 'Wishlists', desc: 'The heart button and saved list drawer.' },
  newsletter:{ group: 'Commerce',   label: 'Newsletter capture', desc: 'The Friday-light email form and its validations.' },
};
