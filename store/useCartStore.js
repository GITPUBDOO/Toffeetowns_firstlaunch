'use client';
/* ============================================================
   GREENLIGHT · store/useCartStore.js
   Artwork tiers (digital / print / exclusive), framing upsell
   and house offerings (Field Pass, Vault editions). Persisted.
   ============================================================ */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SIZES, FRAMES } from '@/content/site';

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      orderId: null,
      add: (item) =>
        set((s) => {
          const key = item.kind === 'offering'
            ? 'offering:' + item.id
            : `${item.id}:${item.tier}:${item.size || ''}:${item.frame || ''}`;
          const found = s.items.find((i) => i.key === key);
          return found
            ? { items: s.items.map((i) => (i.key === key ? { ...i, qty: i.qty + item.qty } : i)) }
            : { items: [...s.items, { ...item, key }] };
        }),
      setQty: (key, qty) =>
        set((s) => ({
          items:
            qty <= 0
              ? s.items.filter((i) => i.key !== key)
              : s.items.map((i) => (i.key === key ? { ...i, qty } : i)),
        })),
      remove: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
      clear: () => set({ items: [], orderId: null }),
      placeOrder: () =>
        set({ orderId: 'GL-' + Math.floor(1000 + Math.random() * 9000), items: [] }),
      dismissOrder: () => set({ orderId: null }),
    }),
    { name: 'greenlight-cart', skipHydration: true }
  )
);

/* unit price for a cart line — artworks use tier/size/frame math,
   offerings carry a flat price */
export const linePrice = (it) => {
  if (it.kind === 'offering') return it.price || 0;
  let p = it.price;
  if (p === undefined) return 0;
  if (it.tier === 'print') {
    if (it.size) p += (SIZES.find((s) => s.id === it.size) || { add: 0 }).add;
    if (it.frame) p += (FRAMES.find((f) => f.id === it.frame) || { add: 0 }).add;
  }
  return p;
};
export const cartCount = (items) => items.reduce((n, i) => n + i.qty, 0);
export const cartSubtotal = (items) => items.reduce((n, i) => n + linePrice(i) * i.qty, 0);

/* house pairings — any 2 prints −15% ("The Pairing"), any 3+ −20% ("The Wall") */
export const bundleFor = (items) => {
  const printQty = items
    .filter((i) => i.kind !== 'offering' && i.tier === 'print')
    .reduce((n, i) => n + i.qty, 0);
  if (printQty >= 3) return { pct: 0.2, label: 'The Wall', need: 0, printQty };
  if (printQty === 2) return { pct: 0.15, label: 'The Pairing', need: 1, printQty };
  return { pct: 0, label: null, need: 2 - printQty, printQty };
};
export const bundleDiscount = (items) => {
  const b = bundleFor(items);
  if (!b.pct) return 0;
  return items
    .filter((i) => i.kind !== 'offering' && i.tier === 'print')
    .reduce((n, i) => n + linePrice(i) * i.qty * b.pct, 0);
};
