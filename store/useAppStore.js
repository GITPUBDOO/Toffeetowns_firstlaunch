'use client';
/* ============================================================
   GREENLIGHT · store/useAppStore.js
   The developer's control plane. Everything the Studio edits
   lives here: catalog, sections, flags, comments, identity,
   inbox, maintenance — with an activity log and undo history.
   Persisted to localStorage; export/import from the Studio.
   ============================================================ */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CATALOG, IMG } from '@/content/artworks';
import {
  CATS, HERO_SLIDES, IOD_ID, COLLECTIONS, SPOTLIGHT,
  TESTIMONIALS, TIDBITS, WILD_ORDER,
} from '@/content/site';
import { STORY_WORKS, STORY_CAT } from '@/content/story';
import { DEFAULT_SECTIONS, DEFAULT_FLAGS } from '@/content/sections';

/* the house catalog: photography worlds + the Story Realm */
const CATALOG_ALL = [...STORY_WORKS, ...CATALOG];
const CATS_ALL = [...CATS, STORY_CAT];
const CATEGORY_LABEL_MIGRATIONS = {
  botanicals: { from: 'Botanicals', to: 'Garden Wonders' },
  automobiles: { from: 'Automobiles', to: 'Wheels & Whistles' },
  products: { from: 'Products', to: 'Curious Things' },
  wallart: { from: 'Wall Art', to: 'Cosy Corners' },
  landscapes: { from: 'Landscapes', to: 'Faraway Places' },
  wildlife: { from: 'Wildlife', to: 'Wildwood Friends' },
  story: { from: 'The Story Realm', to: 'Storybook Tales' },
};
const COLLECTION_LABEL_MIGRATIONS = {
  monsoon: { from: 'Monsoon Greens', to: 'Monsoon Meadow' },
  chrome: { from: 'Chrome & Steel', to: 'The Tinkerers\u2019 Workshop' },
  quiet: { from: 'Quiet Corners', to: 'Cosy Nooks' },
  picks: { from: 'Editor\u2019s Picks', to: 'Storykeepers\u2019 Favourites' },
};
const migrateLabel = (item, key, field, migrations) => {
  const migration = migrations[key];
  return item && migration && item[field] === migration.from
    ? { ...item, [field]: migration.to }
    : item;
};

const EDITABLE = (s) => ({
  artworks: s.artworks, sections: s.sections, flags: s.flags,
  cats: s.cats, collections: s.collections, spotlight: s.spotlight,
  testimonials: s.testimonials, titbits: s.titbits, identity: s.identity,
  comments: s.comments, inbox: s.inbox, maintenance: s.maintenance, env: s.env,
});
const EDIT_KEYS = Object.keys(EDITABLE({ artworks: [], sections: [], flags: {}, cats: [], collections: [], spotlight: {}, testimonials: [], titbits: {}, identity: {}, comments: {}, inbox: [], maintenance: false, env: '' }));
const HISTORY_CAP = 25;
let seq = 0;
const uid = (p) => `${p}-${Date.now().toString(36)}-${(++seq).toString(36)}`;

export const useApp = create(
  persist(
    (set, get) => {
      /* snapshot helper: push before any mutation, log the label */
      const snap = (label, kind = 'edit') =>
        set((s) => {
          const state = EDITABLE(s);
          return {
            history: [...s.history.slice(-HISTORY_CAP + 1), { label, kind, state }],
            activity: [
              { id: uid('act'), at: Date.now(), label, kind },
              ...s.activity,
            ].slice(0, 60),
          };
        });

      return {
        /* ---- editable content ---- */
        artworks: CATALOG_ALL,
        sections: DEFAULT_SECTIONS,
        flags: DEFAULT_FLAGS,
        loupeMode: 'binocular',
        cats: CATS_ALL,
        collections: COLLECTIONS,
        spotlight: SPOTLIGHT,
        testimonials: TESTIMONIALS,
        titbits: TIDBITS,
        identity: {
          name: 'toffeetowns.fun',
          tagline: 'Little towns. Big stories.',
          eyebrow: 'A storybook world with room for you',
          heroSub: 'Pick a place, meet its people, and follow a story wherever it wanders.',
          email: 'hello@toffeetowns.fun',
        },
        comments: {},
        inbox: [],
        maintenance: false,
        env: 'production',

        /* ---- control / non-persisted ---- */
        studioMode: false,
        editFocus: null,          // artwork id the Content panel should open
        editTab: null,            // studio tab to open on arrival
        activity: [],
        history: [],

        /* ---- content actions ---- */
        updateArtwork(id, patch) {
          snap(`Edited artwork · ${(get().artworks.find((a) => a.id === id) || {}).t || id}`);
          set((s) => ({
            artworks: s.artworks.map((a) => (a.id === id ? { ...a, ...patch } : a)),
          }));
        },
        addArtwork(data = {}) {
          snap('Added artwork · ' + (data.t || 'Untitled'));
          const id = data.id || 'gl-' + String(Date.now()).slice(-6);
          set((s) => ({
            artworks: [
              {
                id, t: 'Untitled', by: 'House', loc: 'Unknown', time: '06:00',
                cam: 'Nikon Z8 · 85mm', cat: 'botanicals', catLabel: 'Garden Wonders',
                pal: 'Emerald & Gold', img: IMG + '1404df0f25ac.jpg', w: 1500, h: 1000,
                ed: null, pd: 49, pp: 149, px: 490, c1: '#46d68c', story: '',
                ...data,
              },
              ...s.artworks,
            ],
          }));
          return id;
        },
        removeArtwork(id) {
          snap('Removed artwork · ' + ((get().artworks.find((a) => a.id === id) || {}).t || id), 'delete');
          set((s) => ({ artworks: s.artworks.filter((a) => a.id !== id) }));
        },

        /* ---- sections (plug in / plug out / reorder) ---- */
        toggleSection(id) {
          const s0 = get().sections.find((x) => x.id === id);
          snap(`${s0 && s0.on ? 'Plugged out' : 'Plugged in'} section · ${s0 ? s0.label : id}`, 'section');
          set((s) => ({
            sections: s.sections.map((x) => (x.id === id ? { ...x, on: !x.on } : x)),
          }));
        },
        moveSection(id, dir) {
          snap('Reordered sections', 'section');
          set((s) => {
            const arr = s.sections.slice();
            const i = arr.findIndex((x) => x.id === id);
            const j = i + dir;
            if (i < 0 || j < 0 || j >= arr.length) return {};
            [arr[i], arr[j]] = [arr[j], arr[i]];
            return { sections: arr };
          });
        },

        /* ---- feature flags ---- */
        setFlag(key, val) {
          snap(`Flag ${val ? 'on' : 'off'} · ${key}`, 'flag');
          set((s) => ({ flags: { ...s.flags, [key]: val } }));
        },

        /* ---- the loupe glass (a preference, not studio content) ---- */
        setLoupeMode(mode) {
          set({ loupeMode: mode });
        },

        /* ---- identity ---- */
        setIdentity(patch) {
          snap('Edited site identity', 'identity');
          set((s) => ({ identity: { ...s.identity, ...patch } }));
        },

        /* ---- comments / annotations ---- */
        addComment(artId, author, text) {
          snap('Added annotation', 'comment');
          set((s) => ({
            comments: {
              ...s.comments,
              [artId]: [
                ...(s.comments[artId] || []),
                { id: uid('cm'), author: author || 'Keeper', text, at: Date.now() },
              ],
            },
          }));
        },
        delComment(artId, cmId) {
          snap('Deleted annotation', 'comment');
          set((s) => ({
            comments: { ...s.comments, [artId]: (s.comments[artId] || []).filter((c) => c.id !== cmId) },
          }));
        },

        /* ---- inbox (public form submissions) ---- */
        addInbox(entry) {
          set((s) => ({
            inbox: [
              { id: uid('in'), read: false, at: Date.now(), ...entry },
              ...s.inbox,
            ].slice(0, 200),
            activity: [
              { id: uid('act'), at: Date.now(), label: entry.kind === 'consult' ? `Consultation request · ${entry.offering || 'general'}` : `New subscriber · ${entry.email}`, kind: 'inbox' },
              ...s.activity,
            ].slice(0, 60),
          }));
        },
        markInbox(id, read = true) {
          set((s) => ({ inbox: s.inbox.map((i) => (i.id === id ? { ...i, read } : i)) }));
        },
        delInbox(id) {
          snap('Dismissed inbox item', 'inbox');
          set((s) => ({ inbox: s.inbox.filter((i) => i.id !== id) }));
        },
        clearInbox() {
          snap('Cleared the inbox', 'inbox');
          set({ inbox: [] });
        },

        /* ---- operations ---- */
        setMaintenance(v) {
          snap(v ? 'Maintenance mode ON — public site gated' : 'Maintenance mode OFF — site live', 'deploy');
          set({ maintenance: v });
        },
        setEnv(v) {
          set({ env: v });
        },
        setStudioMode(v) {
          set({ studioMode: v });
        },
        setEditFocus(id, tab) {
          set({ editFocus: id, editTab: tab || null });
        },

        /* ---- history ---- */
        undo() {
          const h = get().history;
          if (!h.length) return false;
          const last = h[h.length - 1];
          set((s) => ({
            ...last.state,
            history: h.slice(0, -1),
            activity: [
              { id: uid('act'), at: Date.now(), label: 'Undid: ' + last.label, kind: 'undo' },
              ...s.activity,
            ].slice(0, 60),
          }));
          return true;
        },

        /* ---- backup / restore ---- */
        exportContent() {
          const state = EDITABLE(get());
          return JSON.stringify(
            { __greenlight: 'content-export', version: 1, exportedAt: new Date().toISOString(), ...state },
            null, 2
          );
        },
        importContent(json) {
          const data = typeof json === 'string' ? JSON.parse(json) : json;
          if (!data || data.__greenlight !== 'content-export') throw new Error('Not a Greenlight content export');
          const next = {};
          EDIT_KEYS.forEach((k) => { if (data[k] !== undefined) next[k] = data[k]; });
          snap('Imported content backup', 'deploy');
          set(next);
        },
        resetContent() {
          snap('Reset all content to source', 'deploy');
          set((s) => ({
            artworks: CATALOG_ALL,
            sections: DEFAULT_SECTIONS,
            flags: DEFAULT_FLAGS,
            cats: CATS_ALL,
            collections: COLLECTIONS,
            spotlight: SPOTLIGHT,
            testimonials: TESTIMONIALS,
            titbits: TIDBITS,
            identity: {
              ...s.identity,
              name: 'toffeetowns.fun',
              tagline: 'Little towns. Big stories.',
              eyebrow: 'A storybook world with room for you',
              heroSub: 'Pick a place, meet its people, and follow a story wherever it wanders.',
              email: 'hello@toffeetowns.fun',
            },
            maintenance: false,
          }));
        },
      };
    },
    {
      name: 'greenlight-app-v1',
      skipHydration: true,
      merge: (persistedState, currentState) => {
        const saved = persistedState || {};
        const artworks = Array.isArray(saved.artworks)
          ? saved.artworks.map((item) => migrateLabel(item, item.cat, 'catLabel', CATEGORY_LABEL_MIGRATIONS))
          : currentState.artworks;
        const cats = Array.isArray(saved.cats)
          ? saved.cats.map((item) => migrateLabel(item, item.id, 'label', CATEGORY_LABEL_MIGRATIONS))
          : currentState.cats;
        const collections = Array.isArray(saved.collections)
          ? saved.collections.map((item) => migrateLabel(item, item.slug, 'name', COLLECTION_LABEL_MIGRATIONS))
          : currentState.collections;
        let sections = Array.isArray(saved.sections) ? saved.sections : currentState.sections;
        const newHomeSections = currentState.sections.filter((section) => section.id.startsWith('tt-') || section.id === 'starcast');
        const isFirstToffeeHomeLoad = !sections.some((section) => section.id === 'tt-hero');
        if (isFirstToffeeHomeLoad) {
          const newHomeIds = new Set(newHomeSections.map((section) => section.id));
          const legacySections = sections.filter((section) => !newHomeIds.has(section.id)).map((section) => ({ ...section, on: false }));
          sections = [
            ...newHomeSections,
            ...legacySections,
          ];
        } else {
          const existingIds = new Set(sections.map((section) => section.id));
          const missingSections = newHomeSections.filter((section) => !existingIds.has(section.id));
          if (missingSections.length) sections = [...missingSections, ...sections];
        }
        const savedIdentity = saved.identity || {};
        const identity = {
          ...currentState.identity,
          ...savedIdentity,
          ...(savedIdentity.name === 'Greenlight' ? {
            name: 'toffeetowns.fun',
            tagline: 'Little towns. Big stories.',
            eyebrow: 'A storybook world with room for you',
            heroSub: 'Pick a place, meet its people, and follow a story wherever it wanders.',
            email: 'hello@toffeetowns.fun',
          } : {}),
        };
        return { ...currentState, ...saved, identity, sections, artworks, cats, collections };
      },
      partialize: (s) => ({
        artworks: s.artworks, sections: s.sections, flags: s.flags,
        loupeMode: s.loupeMode,
        cats: s.cats, collections: s.collections, spotlight: s.spotlight,
        testimonials: s.testimonials, titbits: s.titbits, identity: s.identity,
        comments: s.comments, inbox: s.inbox, maintenance: s.maintenance,
        env: s.env, studioMode: s.studioMode,
        history: s.history, activity: s.activity,
      }),
    }
  )
);

/* selectors */
export const useArtworks = () => useApp((s) => s.artworks);
export const artworkById = (list, id) => list.find((a) => a.id === id);
