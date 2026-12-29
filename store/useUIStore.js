'use client';
import { create } from 'zustand';

let toastSeq = 0;
export const useUI = create((set, get) => ({
  menuOpen: false,
  cartOpen: false,
  wishOpen: false,
  paletteOpen: false,
  lbId: null,
  filter: { type: 'all', value: 'all' },
  toasts: [],
  /* the duet — pick any two works and compare them side by side */
  duet: [],
  duetOpen: false,
  /* the product card — the deep, quick read of any work */
  peekId: null,
  /* the Caramel Cove character stories */
  starcastId: null,
  /* the concierge — glassy help; askTopic seeds its first answer */
  conciergeOpen: false,
  askTopic: null,
  setMenu: (v) => set({ menuOpen: v }),
  setCart: (v) => set({ cartOpen: v }),
  setWish: (v) => set({ wishOpen: v }),
  setPalette: (v) => set({ paletteOpen: v }),
  openPeek: (id) =>
    set({ peekId: id, cartOpen: false, wishOpen: false, menuOpen: false, paletteOpen: false, duetOpen: false }),
  closePeek: () => set({ peekId: null }),
  openStarcast: (id) => set({ starcastId: id }),
  closeStarcast: () => set({ starcastId: null }),
  setConciergeOpen: (v) => set({ conciergeOpen: v }),
  setAskTopic: (topic) => set({ askTopic: topic }),
  toggleDuet: (id) =>
    set((s) => {
      if (s.duet.includes(id)) {
        const duet = s.duet.filter((x) => x !== id);
        return { duet, duetOpen: duet.length < 2 ? false : s.duetOpen };
      }
      /* the duet holds two — a third light releases the first */
      const duet = s.duet.length >= 2 ? [s.duet[1], id] : [...s.duet, id];
      return { duet };
    }),
  clearDuet: () => set({ duet: [], duetOpen: false }),
  setDuetOpen: (v) => set({ duetOpen: v }),
  openLightbox: (id) =>
    set({ lbId: id, cartOpen: false, wishOpen: false, menuOpen: false, paletteOpen: false }),
  closeLightbox: () => set({ lbId: null }),
  setFilter: (type, value) => set({ filter: { type, value } }),
  pushToast: (msg, bold) => {
    const id = ++toastSeq;
    set((s) => ({ toasts: [...s.toasts, { id, msg, bold }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 3600);
  },
}));
