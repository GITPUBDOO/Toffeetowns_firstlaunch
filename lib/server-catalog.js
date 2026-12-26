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
    amountPaise: 29900,
    currency: 'INR',
    name: 'Explorer',
    prices: { INR: 29900, USD: 349, EUR: 329 },
  },
  'pack-600': {
    id: 'pack-600',
    coins: 600,
    amountPaise: 49900,
    currency: 'INR',
    name: 'Resident',
    prices: { INR: 49900, USD: 599, EUR: 549 },
  },
  'pack-1200': {
    id: 'pack-1200',
    coins: 1200,
    amountPaise: 79900,
    currency: 'INR',
    name: 'Citizen',
    prices: { INR: 79900, USD: 949, EUR: 899 },
  },
});

export const SERVER_PRODUCT_PRICES = Object.freeze({
  anecdote: 0,
  bytes: 50,
  faction: 50,
  airwaves: 100,
  puzzle: 100,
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

