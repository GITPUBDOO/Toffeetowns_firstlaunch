'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const STARTING_BALANCE = process.env.NODE_ENV === 'development' ? 200 : 0;
const MINIMUM_RECHARGE = 200;

export const useCoinStore = create(
  persist(
    (set, get) => ({
      balance: STARTING_BALANCE,
      unlocked: [],
      transactions: [],
      hasHydrated: false,
      setHasHydrated(value) {
        set({ hasHydrated: value });
      },
      unlockOnce(key, cost, label) {
        const state = get();
        if (state.unlocked.includes(key)) return { ok: true, alreadyOwned: true };
        if (state.balance < cost) return { ok: false, balance: state.balance, needed: cost };

        set((current) => ({
          balance: current.balance - cost,
          unlocked: [...current.unlocked, key],
          transactions: [
            { id: `spend-${Date.now()}`, kind: 'spend', amount: -cost, label, at: Date.now() },
            ...current.transactions,
          ].slice(0, 40),
        }));
        return { ok: true, alreadyOwned: false };
      },
      recharge(amount, label) {
        if (process.env.NODE_ENV !== 'development') return { ok: false, reason: 'top-ups-disabled' };
        if (!Number.isInteger(amount) || amount < MINIMUM_RECHARGE) {
          return { ok: false, reason: 'minimum-recharge', minimum: MINIMUM_RECHARGE };
        }

        set((current) => ({
          balance: current.balance + amount,
          transactions: [
            { id: `recharge-${Date.now()}`, kind: 'recharge', amount, label, at: Date.now() },
            ...current.transactions,
          ].slice(0, 40),
        }));
        return { ok: true };
      },
      revokeUnlock(key) {
        if (process.env.NODE_ENV !== 'development') return { ok: false };
        set((current) => ({
          unlocked: current.unlocked.filter((k) => k !== key),
        }));
        return { ok: true };
      },
    }),
    {
      name: 'toffeetowns-cocoa-wallet',
      skipHydration: true,
      partialize: ({ balance, unlocked, transactions }) => ({ balance, unlocked, transactions }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error('Unable to restore the Cocoa Coin purse.', error);
          return;
        }
        state?.setHasHydrated(true);
      },
    },
  ),
);
