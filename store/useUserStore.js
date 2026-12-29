'use client';
/* ============================================================
   TOFFEETOWNS · store/useUserStore.js
   Real Firebase Auth + Firestore-backed Citizen Identity Store.
   - Syncs `apps/toffeetowns/users/{uid}` automatically.
   - Registered users are ALWAYS addressed by their real name
     (never "Traveller"!).
   - Unregistered visitors must register before recharging coins.
   ============================================================ */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  registerCitizen,
  signInCitizen,
  signOutCitizen,
} from '@/lib/firebase-auth';

export const useUserStore = create(
  persist(
    (set, get) => ({
      isRegistered: false,
      uid: null,
      name: '',
      email: '',
      registeredAt: null,
      authSource: 'none', // 'firebase' | 'none'
      hasHydrated: false,

      /* Global 70×70 Registration Pop-Up state */
      modalOpen: false,
      modalReason: '',

      setHasHydrated(val) {
        set({ hasHydrated: val });
      },

      setFirebaseUser(user) {
        if (!user || !user.uid) return;
        set({
          isRegistered: true,
          uid: user.uid,
          name: user.name || '',
          email: user.email || '',
          authSource: 'firebase',
        });
        try {
          if (user.name) window.localStorage.setItem('toffeetowns-traveller-name', user.name);
        } catch {
          /* ignore */
        }
      },

      openRegisterModal(reason = '') {
        set({ modalOpen: true, modalReason: reason });
      },

      closeRegisterModal() {
        set({ modalOpen: false, modalReason: '' });
      },

      /** Register via real Firebase Auth + Firestore apps/toffeetowns/users/{uid} */
      async register({ name, email, password }) {
        const cleanName = String(name || '').trim();
        const cleanEmail = String(email || '').trim().toLowerCase();
        if (!cleanName || cleanName.length < 2) {
          return { ok: false, error: 'Please enter your name (at least 2 letters).' };
        }
        if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
          return { ok: false, error: 'Please enter a valid email address.' };
        }
        if (!password || String(password).length < 6) {
          return { ok: false, error: 'Please choose a password with at least 6 characters.' };
        }

        const res = await registerCitizen({ name: cleanName, email: cleanEmail, password });
        if (!res.ok) return res;

        set({
          isRegistered: true,
          uid: res.user.uid,
          name: res.user.name,
          email: res.user.email,
          registeredAt: res.user.registeredAt,
          authSource: 'firebase',
          modalOpen: false,
          modalReason: '',
        });
        try {
          window.localStorage.setItem('toffeetowns-traveller-name', res.user.name);
        } catch {
          /* ignore */
        }
        return { ok: true, name: res.user.name };
      },

      /** Sign in via real Firebase Auth + fetch Firestore profile */
      async signIn({ email, password }) {
        const cleanEmail = String(email || '').trim().toLowerCase();
        if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
          return { ok: false, error: 'Please enter a valid email address.' };
        }
        if (!password) {
          return { ok: false, error: 'Please enter your password.' };
        }

        const res = await signInCitizen({ email: cleanEmail, password });
        if (!res.ok) return res;

        set({
          isRegistered: true,
          uid: res.user.uid,
          name: res.user.name,
          email: res.user.email,
          registeredAt: res.user.registeredAt,
          authSource: 'firebase',
          modalOpen: false,
          modalReason: '',
        });
        try {
          window.localStorage.setItem('toffeetowns-traveller-name', res.user.name);
        } catch {
          /* ignore */
        }
        return { ok: true, name: res.user.name };
      },

      async signOut() {
        await signOutCitizen();
        set({
          isRegistered: false,
          uid: null,
          name: '',
          email: '',
          registeredAt: null,
          authSource: 'none',
        });
      },

      getDisplayName() {
        const s = get();
        return s.isRegistered && s.name ? s.name : 'Traveller';
      },
    }),
    {
      name: 'toffeetowns-citizen-profile',
      skipHydration: true,
      partialize: ({ isRegistered, uid, name, email, registeredAt, authSource }) => ({
        isRegistered,
        uid,
        name,
        email,
        registeredAt,
        authSource,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

/** Replaces "Traveller" with the user's real registered name everywhere copy passes through it. */
export function personalizeCopy(text, registeredName) {
  if (!text || !registeredName) return text;
  return String(text).replace(/\bTraveller\b/g, registeredName);
}
