'use client';
/* ============================================================
   TOFFEETOWNS · store/useProgressStore.js
   Clean, persisted single-source-of-truth for:
     - Completion-based Legacy Points (LP ≠ Cocoa Coins!)
     - Daily LP (auto-resets each new day)
     - Weekly LP (auto-resets each new week)
     - All-Time LP (permanent legacy — never resets!)
     - Immutable activityId deduplication (zero double-awards!)
     - Personal Town Contribution / Case File log
   Badges derive cleanly from content/badges.js.
   ============================================================ */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const LP_REWARDS = {
  airwaves: 15,
  duo: 10,
  spark: 8,
  mystery: 10,
  mysteryBonus: 5,
  exploreTown: 3,
  anecdote: 2,
  contribution: 5,
};

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getWeekKey() {
  const d = new Date();
  const jan1 = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil(((d - jan1) / 86400000 + jan1.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${String(week).padStart(2, '0')}`;
}

export const useProgressStore = create(
  persist(
    (set, get) => ({
      allTimeLp: 100, // Starter Welcome Citizen LP
      dailyLp: 0,
      weeklyLp: 0,
      dayKey: getTodayKey(),
      weekKey: getWeekKey(),
      showsWatched: [],
      completedIds: [], // Immutable activityIds — prevents double-awarding LP
      townsExplored: ['caramel-cove'],
      mysteriesCompleted: 0,
      caseFiles: [], // Personal town contribution archive
      lpLog: [],

      syncWindows: () => {
        const curDay = getTodayKey();
        const curWeek = getWeekKey();
        const state = get();
        if (state.dayKey !== curDay || state.weekKey !== curWeek) {
          set({
            dayKey: curDay,
            weekKey: curWeek,
            dailyLp: state.dayKey !== curDay ? 0 : state.dailyLp,
            weeklyLp: state.weekKey !== curWeek ? 0 : state.weeklyLp,
          });
        }
      },

      earnLp: (amount, reason = 'Town Adventure', meta = {}) => {
        const pts = Math.max(0, Math.round(Number(amount) || 0));
        if (!pts) return { awarded: false, pts: 0 };
        const activityId = meta.activityId || null;
        if (activityId && get().completedIds.includes(activityId)) {
          return { awarded: false, duplicate: true, pts: 0 };
        }
        const curDay = getTodayKey();
        const curWeek = getWeekKey();
        set((s) => {
          const baseDaily = s.dayKey === curDay ? s.dailyLp : 0;
          const baseWeekly = s.weekKey === curWeek ? s.weeklyLp : 0;
          const showId = meta.showId;
          const nextShows =
            showId && !s.showsWatched.includes(showId)
              ? [...s.showsWatched, showId]
              : s.showsWatched;
          const nextCompleted =
            activityId && !s.completedIds.includes(activityId)
              ? [...s.completedIds, activityId]
              : s.completedIds;
          const nextTowns =
            meta.townId && !s.townsExplored.includes(meta.townId)
              ? [...s.townsExplored, meta.townId]
              : s.townsExplored;
          return {
            dayKey: curDay,
            weekKey: curWeek,
            allTimeLp: s.allTimeLp + pts,
            dailyLp: baseDaily + pts,
            weeklyLp: baseWeekly + pts,
            showsWatched: nextShows,
            completedIds: nextCompleted,
            townsExplored: nextTowns,
            mysteriesCompleted:
              meta.kind === 'mystery' ? (s.mysteriesCompleted || 0) + 1 : s.mysteriesCompleted || 0,
            lpLog: [{ id: activityId || `lp-${Date.now()}`, pts, reason, at: Date.now() }, ...s.lpLog].slice(0, 30),
          };
        });
        return { awarded: true, pts };
      },

      completeActivity: ({
        activityId,
        kind = 'airwaves',
        title,
        townId = 'caramel-cove',
        townName = 'Caramel Cove',
        success = false,
        decision = '',
        outcome = 'Completed',
        badge = null,
      }) => {
        if (!activityId) return { awarded: false, pts: 0 };
        if (get().completedIds.includes(activityId)) {
          return { awarded: false, duplicate: true, pts: 0 };
        }
        const base = LP_REWARDS[kind] ?? LP_REWARDS.contribution;
        const pts = kind === 'mystery' && success ? base + LP_REWARDS.mysteryBonus : base;
        const res = get().earnLp(pts, `${title || kind} (${townName})`, {
          activityId,
          showId: kind === 'airwaves' ? activityId : undefined,
          townId,
          kind,
        });
        if (res.awarded) {
          set((s) => ({
            caseFiles: [
              {
                id: activityId,
                title: title || 'Town Activity',
                kind,
                townId,
                townName,
                decision,
                outcome,
                lp: pts,
                badge,
                at: Date.now(),
              },
              ...(s.caseFiles || []).filter((c) => c.id !== activityId),
            ].slice(0, 40),
          }));
        }
        return res;
      },
    }),
    {
      name: 'toffeetowns-progress-v1',
    }
  )
);
