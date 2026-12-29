/* ============================================================
   TOFFEETOWNS · lib/server-catalog.js
   SINGLE SERVER-AUTHORITATIVE CATALOG (Never trust client prices!)
   Every server API route reads pack prices, coin grants, and
   product unlock costs strictly from this file.
   ============================================================ */

export const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

export const SERVER_COIN_PACKS = Object.freeze({
  'pack-300': {
    id: 'pack-300',
    coins: 300,
    amountPaise: 34900,
    currency: 'INR',
    name: 'Explorer',
    prices: { INR: 34900, USD: 399, EUR: 369 },
  },
  'pack-700': {
    id: 'pack-700',
    coins: 700,
    amountPaise: 64900,
    currency: 'INR',
    name: 'Resident',
    prices: { INR: 64900, USD: 749, EUR: 699 },
  },
  'pack-1200': {
    id: 'pack-1200',
    coins: 1200,
    amountPaise: 94900,
    currency: 'INR',
    name: 'Citizen',
    prices: { INR: 94900, USD: 1099, EUR: 999 },
  },
});

export const SERVER_PRODUCT_PRICES = Object.freeze({
  anecdote: 0,
  bytes: 75,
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

