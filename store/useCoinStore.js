'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const STARTING_BALANCE = process.env.NODE_ENV === 'development' ? 200 : 0;
const MINIMUM_RECHARGE = 200;

export const useCoinStore = create(
  persist(
    (set, get) => ({
      balance: STARTING_BALANCE,
      passCoins: 0, // Expire with the active Traveller Pass
      topUpCoins: STARTING_BALANCE, // Never expire (protected; consumed AFTER passCoins)
      unlocked: [],
      transactions: [],
      activePass: null, // { id, name, shortName, startedAt, expiresAt }
      queuedPasses: [], // Early renewals queued cleanly after current expiry
      hasHydrated: false,
      setHasHydrated(value) {
        set({ hasHydrated: value });
      },
      hasActivePass() {
        const p = get().activePass;
        return Boolean(p && p.expiresAt && p.expiresAt > Date.now());
      },
      activatePass(pass) {
        if (process.env.NODE_ENV !== 'development') return { ok: false, reason: 'checkout-not-live' };
        if (!pass?.id || !pass?.days) return { ok: false, reason: 'invalid-pass' };
        const now = Date.now();
        const durMs = pass.days * 24 * 60 * 60 * 1000;
        const coinDrop = Number(pass.coinsUpfront || 0);
        const state = get();
        const currentLive = state.activePass && state.activePass.expiresAt > now;

        // Early renewal: queue cleanly AFTER the current pass expires (zero lost days!)
        if (currentLive) {
          const lastEnd = state.queuedPasses.length
            ? state.queuedPasses[state.queuedPasses.length - 1].expiresAt
            : state.activePass.expiresAt;
          const queuedEntry = {
            id: pass.id,
            name: pass.name,
            shortName: pass.shortName || pass.name,
            startedAt: lastEnd,
            expiresAt: lastEnd + durMs,
            coinsScheduled: coinDrop,
          };
          set((current) => ({
            queuedPasses: [...current.queuedPasses, queuedEntry],
            transactions: [
              {
                id: `pass-q-${now}`,
                kind: 'pass-renewal',
                bucket: 'pass',
                amount: 0,
                label: `${pass.shortName || pass.name} queued after current expiry (dev rehearsal)`,
                at: now,
              },
              ...current.transactions,
            ].slice(0, 40),
          }));
          return { ok: true, queued: true, expiresAt: queuedEntry.expiresAt, coinDrop: 0 };
        }

        const expiresAt = now + durMs;
        set((current) => {
          const nextPassCoins = current.passCoins + coinDrop;
          return {
            activePass: {
              id: pass.id,
              name: pass.name,
              shortName: pass.shortName || pass.name,
              startedAt: now,
              expiresAt,
            },
            passCoins: nextPassCoins,
            balance: nextPassCoins + current.topUpCoins,
            transactions: [
              {
                id: `pass-${now}`,
                kind: 'pass',
                bucket: 'pass',
                amount: coinDrop,
                label: `${pass.shortName || pass.name} · +${coinDrop} Pass Coins (expires with pass)`,
                at: now,
              },
              ...current.transactions,
            ].slice(0, 40),
          };
        });
        return { ok: true, queued: false, expiresAt, coinDrop };
      },
      addTopUpCoins(pack) {
        if (process.env.NODE_ENV !== 'development') return { ok: false, reason: 'checkout-not-live' };
        const coins = Number(pack?.coins || 0);
        if (!Number.isInteger(coins) || coins <= 0) return { ok: false, reason: 'invalid-pack' };
        const now = Date.now();
        set((current) => {
          const nextTopUp = current.topUpCoins + coins;
          return {
            topUpCoins: nextTopUp,
            balance: current.passCoins + nextTopUp,
            transactions: [
              {
                id: `topup-${now}`,
                kind: 'topup',
                bucket: 'topup',
                amount: coins,
                label: `${pack.name || 'Top-Up'} · +${coins} Top-Up Coins (no expiry)`,
                at: now,
              },
              ...current.transactions,
            ].slice(0, 40),
          };
        });
        return { ok: true, coins };
      },
      unlockOnce(key, cost, label) {
        const state = get();
        if (state.unlocked.includes(key)) return { ok: true, alreadyOwned: true };
        // Back-compat safety: if older localStorage had `balance > 0` before the dual-bucket split, honour it as topUpCoins
        const curPass = Number(state.passCoins || 0);
        const curTopUp = Number(state.topUpCoins || 0);
        const legacyBalance = curPass === 0 && curTopUp === 0 && state.balance > 0 ? state.balance : curTopUp;
        const total = curPass + legacyBalance;
        if (total < cost) return { ok: false, balance: total, needed: cost };

        // ALWAYS consume expiring Pass Coins FIRST to protect permanent Top-Up Coins
        const fromPass = Math.min(curPass, cost);
        const fromTopUp = cost - fromPass;

        set((current) => {
          const basePass = Number(current.passCoins || 0);
          const baseTopUp = basePass === 0 && Number(current.topUpCoins || 0) === 0 && current.balance > 0
            ? current.balance
            : Number(current.topUpCoins || 0);
          const nextPass = Math.max(0, basePass - fromPass);
          const nextTopUp = Math.max(0, baseTopUp - fromTopUp);
          return {
            passCoins: nextPass,
            topUpCoins: nextTopUp,
            balance: nextPass + nextTopUp,
            unlocked: [...current.unlocked, key],
            transactions: [
              {
                id: `spend-${Date.now()}`,
                kind: 'spend',
                bucket: fromTopUp > 0 ? (fromPass > 0 ? 'mixed' : 'topup') : 'pass',
                amount: -cost,
                label: `${label} (${fromPass > 0 ? `${fromPass} pass` : ''}${fromPass > 0 && fromTopUp > 0 ? ' + ' : ''}${fromTopUp > 0 ? `${fromTopUp} coin` : ''})`,
                at: Date.now(),
              },
              ...current.transactions,
            ].slice(0, 40),
          };
        });
        return { ok: true, alreadyOwned: false, fromPass, fromTopUp };
      },
      recharge(amount, label) {
        if (process.env.NODE_ENV !== 'development') return { ok: false, reason: 'top-ups-disabled' };
        if (!Number.isInteger(amount) || amount < MINIMUM_RECHARGE) {
          return { ok: false, reason: 'minimum-recharge', minimum: MINIMUM_RECHARGE };
        }

        set((current) => {
          const nextTopUp = current.topUpCoins + amount;
          return {
            topUpCoins: nextTopUp,
            balance: current.passCoins + nextTopUp,
            transactions: [
              { id: `recharge-${Date.now()}`, kind: 'topup', bucket: 'topup', amount, label, at: Date.now() },
              ...current.transactions,
            ].slice(0, 40),
          };
        });
        return { ok: true };
      },
      revokeUnlock(key) {
        if (process.env.NODE_ENV !== 'development') return { ok: false };
        set((current) => ({
          unlocked: current.unlocked.filter((k) => k !== key),
        }));
        return { ok: true };
      },
      /* Real backend-verified wallet sync (used once Firebase Auth + Razorpay keys are active) */
      syncFromServerState(snapshot = {}) {
        set((current) => ({
          balance: Number.isFinite(snapshot.balance) ? snapshot.balance : current.balance,
          unlocked: Array.isArray(snapshot.unlocked) ? snapshot.unlocked : current.unlocked,
          activePass: snapshot.activePass !== undefined ? snapshot.activePass : current.activePass,
          transactions: Array.isArray(snapshot.transactions) ? snapshot.transactions.slice(0, 40) : current.transactions,
        }));
      },
      /* Server-verified wallet helpers (all endpoints derive uid strictly from
         Authorization: Bearer <Firebase ID token>, never from request body). */
      async createServerOrder(packId, idToken) {
        try {
          const res = await fetch('/api/coins/create-order', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
            },
            body: JSON.stringify({ packId }),
          });
          const data = await res.json().catch(() => ({}));
          return { ok: res.ok, status: res.status, ...data };
        } catch (err) {
          return { ok: false, error: err?.message || 'network-error' };
        }
      },
      async spendOnServer(productType, itemId, idToken) {
        try {
          const productKey = `${productType}:${itemId}`;
          const res = await fetch('/api/coins/spend', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
            },
            body: JSON.stringify({ productType, itemId }),
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && Number.isFinite(data.balance)) {
            set((current) => ({
              balance: data.balance,
              unlocked: current.unlocked.includes(productKey)
                ? current.unlocked
                : [...current.unlocked, productKey],
              transactions: data.tx
                ? [data.tx, ...current.transactions].slice(0, 40)
                : current.transactions,
            }));
          }
          return { ok: res.ok, status: res.status, ...data };
        } catch (err) {
          return { ok: false, error: err?.message || 'network-error' };
        }
      },
      async claimWelcomeBonus(idToken) {
        try {
          const res = await fetch('/api/coins/claim-welcome', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
            },
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && Number.isFinite(data.balance)) {
            set((current) => ({
              balance: data.balance,
              transactions: data.tx ? [data.tx, ...current.transactions].slice(0, 40) : current.transactions,
            }));
          }
          return { ok: res.ok, status: res.status, ...data };
        } catch (err) {
          return { ok: false, error: err?.message || 'network-error' };
        }
      },
    }),
    {
      name: 'toffeetowns-cocoa-wallet',
      skipHydration: true,
      partialize: ({ balance, passCoins, topUpCoins, unlocked, transactions, activePass, queuedPasses }) => ({
        balance,
        passCoins,
        topUpCoins,
        unlocked,
        transactions,
        activePass,
        queuedPasses,
      }),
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
