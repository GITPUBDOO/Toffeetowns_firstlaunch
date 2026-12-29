'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWish = create(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id],
        })),
    }),
    { name: 'greenlight-wishlist', skipHydration: true }
  )
);
