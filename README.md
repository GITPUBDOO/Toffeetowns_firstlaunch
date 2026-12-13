# Greenlight — The World Says Go

A curated photographic house as a production-ready **Next.js + React + Zustand** app.
Three public pages, one developer command center, a global command palette — every
section animated, every feature pluggable.

## Run it

```bash
npm install
npm run dev        # develop at http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Node 18.17+. No environment variables, no database — the data layer is the
browser (`localStorage`) behind a Zustand store, designed to be swapped for a
CMS/API later (see "Data layer" below).

## The pages (three public + one console)

| Route | What it is |
| --- | --- |
| `/` | The home — composed at runtime from an ordered, pluggable section list (hero, worlds, image of the day, offerings, collections, gallery, **the Story Realm**, the wild ones, keeper, voices, join). Wayfinding dot rail on the right edge. |
| `/gallery` | The full catalog — search, sort, filter by world or collection, a quote for the world you stand in. Cards open **the product card**; hover quick-actions keep lightbox, wishlist, one-tap add and the duet. |
| `/artwork/[id]` | The acquisition experience — sticky zoom stage, on-your-wall preview, tiers/sizes/frames, the acquisition set, certificate, true-to-centimetre size scale, bundle note, related works. In studio mode: edit & annotate. |
| `/offerings` | What the house sells — the product shelf (nine ways to own), six premium offerings, the house way, consultation modal → lands in the Studio inbox. |
| `/checkout` | The quiet counter — details → payment → review → greenlit, with a quote for each step, order summary and the automatic pairing meter. The gateway is an honest demonstration (no charge, no storage). |
| `/studio` | **The Command Center** — see below. |

## The Studio — your command center (`/studio`)

- **Overview** — live KPIs, activity log, undo, quick actions.
- **Content** — the full catalog CRUD: edit any field of any work (title, story,
  image URL, prices, palette, dimensions), add works, remove works. Live on the
  site the moment you type.
- **Sections** — plug any home section in or out and reorder them. The home page
  rebuilds itself.
- **Features** — the flag board: titbits, loupe, film grain, Ken Burns, lightbox,
  price tags, add-to-cart, wishlists, newsletter capture.
- **Inbox** — every consultation request and newsletter signup from the public
  site, with read/unread, mailto reply and dismiss.
- **Comments** — keeper annotations per artwork (also editable on the artwork
  page in studio mode).
- **Identity** — house name, tagline, hero copy; live in nav/footer/hero.
- **Deploy** — maintenance mode, environment switcher, animated release pipeline,
  export/import `content.json` backup, reset to source.

Plus, anywhere on the site: **Ctrl+K** opens the command palette (pages,
sections, flags, operations — including maintenance and content export).

Every studio change is snapshotted — **undo works across reloads** — and logged
to the activity feed.

## What makes it Greenlight

- **Question-led sections** — "Which world is yours?", "Where do dragons sleep?" —
  copy that invites instead of describes.
- **Three titbits** — the Conservatory (living worlds), the Pressroom (print
  craft) and the Field (wild science): talking palettes with a fact and a
  palette that speaks.
- **The Story Realm** — semi-realistic 3D story art for children and teens:
  nine tales, each bobbing on a night shelf with twinkling stars, plus the
  **Story Folio** (a bedtime wall in three frames).
- **The rotating seal** — the Greenlight mark as a slowly turning stamp: footer,
  newsletter, artwork stages, order screens.
- **House pairings** — any 2 prints −15% ("The Pairing"), any 3+ −20% ("The
  Wall"), applied automatically with a visible meter in the cart.
- **Friendly prices** — digital masters from $19, prints from $49, story art
  from $19, Field Pass $79/yr.

## v1.1 · The encore layer

The polish pass — motion and glass, everywhere, but never loud:

- **The house cursor** — a dot that keeps pace and a ring a breath behind;
  over artwork cards it opens into a small "View" seal. Precision pointers
  only; never under reduced motion.
- **The route curtain** — every navigation is a curtain: the ink covers for a
  heartbeat, the mark glows, the curtain lifts and the new page rises
  (`app/template.jsx`).
- **The Duet** — pick any two works with the twin-frame icon on a gallery
  card; a tray collects them and the compare stage splits the screen with a
  **draggable gold divider** (drag anywhere, arrow keys, or the handle).
  Acquire-the-pair lands both A2 prints in the cart with The Pairing −15%.
  Works on Studio-born works too — it's all client-side.
- **Two glasses for the loupe** — the round magnifier over every artwork now
  has two personalities: **binoculars** (rangefinder crosshair, tick ring,
  glass light) and the **camera lens** (knurled barrel, breathing AF point,
  a focus-lock blink when it lands, 2.7× reach). Switch at the bottom-right
  or press **L**; the choice persists. Over anything clickable — cart,
  wishlist, links — the glass steps aside and the ordinary pointer returns.
- **A whisper of gold** — spark bursts where lights join the duet and where
  artworks are acquired; a light-sweep across cards on hover; the gallery
  masonry leans a breath (±0.6°) into your scroll velocity.
- Every effect respects `prefers-reduced-motion`, and touch devices get the
  calm version.

## v1.2 · The product cards, the checkout, the concierge

- **The product card** — click any work, anywhere: 85% of the screen opens as a
  card with 60% light / 40% story — the image breathing under gold corners,
  the scrollable story beside it: facts, the price ladder, the world's quote.
  Acquire-to-checkout, one-tap digital, wishlist, the full page, or ask the
  house — all without leaving the card.
- **The checkout** — a calm three-step counter (`/checkout`): details,
  a demonstration payment gateway (auto-formatting card, real validation,
  honest "no charge, nothing stored"), review, then the greenlight with the
  seal. The cart's Greenlit button leads here; pairings apply automatically.
- **The concierge** — a glassy little orb in green, teal and pink. A nudge
  that goes away if ignored; a mini chat that answers from the house's own
  pages (any work by name, prices, shipping, pairings, the checkout — with
  action chips that open cards, cart and gallery); five turns is the mini
  glass's limit, then the grand view (65% of the screen) answers in full
  light. Closing means forgetting — nothing is stored, sent or remembered.
- **The quote book** — real, attributed words in small chunks: a quote for
  the world you filter the gallery by, lines under the wild ones and the
  Story Realm, and one for every checkout step (`content/quotes.js`).

## Data layer

Defaults live in `content/` (`artworks.js`, `site.js`, `story.js`,
`offerings.js`, `sections.js`) — that is the source of truth. At runtime the
Studio edits a Zustand-persisted copy in `localStorage`
(`greenlight-app-v1`); "Reset to source" restores it. To make an edit permanent
for every visitor, edit the `content/` files and redeploy — the shape is
identical. Swapping to a real backend means replacing the store's persistence
with your API calls; the components only ever talk to the store.

## Structure

```
app/            routes (home, gallery, artwork/[id], offerings, studio) + globals.css/command.css
components/     chrome (nav, footer, drawers, lightbox, palette…) + home/ + studio/
content/        the house data — catalog, story realm, offerings, sections, flags
store/          useAppStore (control plane), useCartStore, useWishStore, useUIStore
lib/            format, nav helpers, catalog hooks
```

## Deploy

Three launch shapes, all verified:

- **Static hosting (any CDN):** `npm run build:static` → the complete site lands
  in `out/` — home, gallery, offerings, studio, all 50 artwork pages and the
  404, ~4 MB total. Serve the folder with any static host; unknown paths fall
  back to `404.html`.
- **Node host:** `npm run build && npm start` (binds port 3000; set `PORT` if
  the host requires it).
- **Vercel:** connect the repo — no config needed. This repository:
  `https://github.com/Gitcodeyogi/Greenlight`.

One static-hosting note: artworks added at runtime through the Studio live in
that visitor's browser (localStorage), so their artwork pages aren't in the
export — they get the house's "this light has moved on" screen. To publish new
works for everyone, add them to `content/` and redeploy.

---

Photographs and story art are sourced from the public web for this concept
build; credits remain with the original artists. Titles, keepers and stories are
demo copy.
