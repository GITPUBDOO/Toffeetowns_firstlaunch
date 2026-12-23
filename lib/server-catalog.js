/* ============================================================
   TOFFEETOWNS · lib/server-catalog.js
   SINGLE SERVER-AUTHORITATIVE CATALOG (Never trust client prices!)
   Every server API route reads pack prices, coin grants, and
   product unlock costs strictly from this file.
   ============================================================ */

export const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

export const SERVER_COIN_PACKS = Object.freeze({
  'pack-200': { id: 'pack-200', coins: 200, amountPaise: 34900, currency: 'INR', name: 'Starter Purse' },
  'pack-600': { id: 'pack-600', coins: 600, amountPaise: 54900, currency: 'INR', name: 'Storykeeper Satchel' },
  'pack-1200': { id: 'pack-1200', coins: 1200, amountPaise: 89900, currency: 'INR', name: 'Grand Treasury Chest' },
});

export const SERVER_PRODUCT_PRICES = Object.freeze({
  anecdote: 10,
  bytes: 35, // Launch offer (list 50)
  faction: 75,
  airwaves: 100,
  puzzle: 150,
  'puzzle-switch': 30,
});

export function getServerPack(packId) {
  return SERVER_COIN_PACKS[String(packId || '')] || null;
}

export function getServerProductPrice(productType) {
  const key = String(productType || '');
  return Object.prototype.hasOwnProperty.call(SERVER_PRODUCT_PRICES, key)
    ? SERVER_PRODUCT_PRICES[key]
    : null;
}

