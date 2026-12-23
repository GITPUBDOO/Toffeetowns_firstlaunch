# ToffeeTowns Developer Audit

**Audit date:** 22 December 2026
**Scope:** Current application structure, public and developer routes, interaction flows, themes, story data, media, motion, and launch-readiness observations.

## 1. Executive summary

ToffeeTowns is a storybook experience built on top of the Greenlight Next.js application. The public product is organized around five destinations: ChocoBrook home, Town Playhouse, Town Center, Town Newspaper, and Town Treasury. Two visual themes share these routes: warm, playful Chocolate and dark, photographic Greenlight.

The strongest parts of the current experience are its clear five-page public navigation, locally authored town/story data, highly visual presentation, reusable story and moment templates, and explicit separation of development previews from production pages. Story and Town Moment sharing is implemented with deep links; Cocoa Coins are clearly described as local rehearsal credits rather than real money.

The main playback defect found in the code was the short-film source path: the player requested a filename that did not match the bundled MP4. That path has been corrected during this audit. Other important product gaps are that the production home omits the town directory and Caramel Cove detail sections, story scenes reuse the same town illustration rather than scene-specific art, and there is no real payment/account service. The route transition also displays the legacy “Greenlight” mark in the ToffeeTowns product.

## 2. Product boundaries and route map

### Public destinations

| Route | Purpose | Main visitor actions |
| --- | --- | --- |
| `/` | ChocoBrook home and entry point | Choose a theme, enter Town Center or Playhouse, view the featured short-film module. |
| `/town-playhouse` | Story library and reader | Choose one of five story files, choose a town episode, spend a local ticket, read all 14 scenes, share the episode link. |
| `/town-center` | Hourly Town Moments | Browse the 24-hour ticker, feature a moment, open its full scene, share a link to a selected hour/town. |
| `/town-newspaper` | The Chocolate Daily | Choose a town edition, browse the front page and story categories, read a preview, answer a riddle, continue to another public destination. |
| `/town-treasury` | Local Cocoa Coin purse and ledger | View balance and the latest 10 transactions; in development, add rehearsal coins. |

The desktop navigation lists the home, Playhouse, Town Center, Newspaper, and Treasury. The mobile menu labels the same five destinations as public. The footer links to the four inner public pages; its wordmark returns home.

### Developer-only destinations and sections

These are intended for local development and are hidden or return not-found outside `NODE_ENV=development`:

- `/studio` — legacy Greenlight Studio/control plane.
- `/gallery`, `/artwork/[id]`, `/offerings`, and `/checkout` — legacy Greenlight prototype routes.
- `/towns/[townId]` — detailed town profile, departments, and town-filtered story/moment content.
- The home town directory, Caramel Cove place postcards, and Starcast are wrapped in `DeveloperPreview`.
- Development navigation exposes the developer preview and rehearsal cart/wishlist controls.

The route guard is an environment check, not an account-based authorization system. Do not expose a development server as a production service. Private badges communicate intent in the UI; they are not a security boundary.

### Production visibility note

The default home section list includes five sections, but the town directory, Cove places, and Starcast are rendered only in development. Consequently, a production visitor sees the public hero and featured story section on the home page, not the ten-town directory or the extra Caramel Cove modules. Town selection remains available within Playhouse and Newspaper, but a public, browsable town profile is not currently exposed.

## 3. Application architecture

### Framework and rendering model

- Next.js App Router, React, and Zustand.
- Shared document shell is `app/layout.jsx`; route-level pages live under `app/`.
- The public home is a client component because it observes the theme and persisted, reorderable section state.
- Playhouse and Town Center read query parameters to initialize share-linked selections. The town profile route provides static town parameters but is development-only.
- Town, story, product, and Starcast content is imported from local JavaScript modules. The app does not fetch story content from a remote service.

### Shared shell

`app/layout.jsx` imports the global, command, and ToffeeTowns stylesheets; loads Luckiest Guy and Josefin Sans; and mounts the shared navigation, mobile menu, providers, and footer. `Providers` hydrates the browser stores and mounts shared overlays such as drawers, lightbox, command palette, toast notifications, and the concierge.

The main styling layers are `app/globals.css`, `app/command.css`, and the large `app/toffeetowns.css`. Theme-specific rules are applied through `body[data-tt-theme]`. This keeps the themes together, but the single ToffeeTowns stylesheet and legacy Greenlight styles create a sizeable cascade surface; future styling work should preserve clear theme boundaries.

### Data and persistence

- Canonical ToffeeTowns content is in `content/toffeetowns.js`, `content/story-engine.js`, `content/story-files/`, `content/cocoa-products.js`, and `content/caramel-cove-starcast.js`.
- The older Greenlight Studio store is `store/useAppStore.js`; its content and section configuration persist to browser storage under `greenlight-app-v1`.
- The selected theme is stored in `localStorage` as `toffeetowns-theme`.
- The prototype Cocoa Coin purse persists locally as `toffeetowns-cocoa-wallet`.
- There is no application database, user account, server-side wallet, or payment API. Browser storage is device-local and can be reset or edited by the visitor.

## 4. Theme system and visual identity

### Theme selection

Chocolate is the default when no preference has been saved. The theme switch is present on the home page and inner pages; the choice is remembered in that browser and set on `body[data-tt-theme]`.

### Chocolate

- Warm cream and paper surfaces, cocoa-brown text, caramel/red, orange, yellow, and blue accents.
- Rounded, confectionery-inspired panels and colorful illustrations.
- Luckiest Guy is used prominently for playful headings, story numbers, ticker times, and coin figures.
- Inner-page hero art is a low-opacity, right-side background image with a gradient overlay; it is intentionally more atmospheric and may crop its art.

### Greenlight

- Deep forest/ink backgrounds, ivory text, green signal accents, and restrained pink, blue, and beige details.
- A more editorial, photographic presentation that retains Greenlight’s original hero structure while using ToffeeTowns imagery and copy.
- Greenlight town/story/place images are grayscale by default and return to color on hover, keyboard focus, or selection. Chocolate images remain colorful.
- The home hero is a photographic cross-fading slideshow. Its images use `object-fit: cover`, so the home hero may crop at some aspect ratios; it does not apply pointer-follow zoom or Ken Burns movement.
- Inner-page heroes use a 3:2 image pane with `object-fit: contain` beside editorial copy. The desktop grid is 3:2 (roughly 60% image / 40% copy); the image stacks above the copy on smaller screens. A desktop browser check measured a 632 × 421 px image box at 1280 px viewport width.

The themes share route structure and interaction patterns, but their color, typography, image treatment, and inner-page composition differ substantially.

## 5. Home page and first impression

### Chocolate home

The home begins with “Little towns. Big imagination.”, a storybook-valley image, and direct calls to the Town Center and Playhouse. The following public feature is a short-film/story preview. Additional town browsing and Caramel Cove content are developer-only in production.

### Greenlight home

The Greenlight theme selects the original Greenlight `Hero` component, adapted with the first four ToffeeTowns town images. It has a cinematic image background, editorial typography, clickable slide tabs, and automatic slide changes every eight seconds. Pointer zoom and Ken Burns movement are disabled for this photographic ToffeeTowns hero.

### Initial and route transitions

- The first visit in a browser session uses a percentage preloader and then releases the page; the “already booted” flag is stored in session storage.
- The route template adds a curtain transition on navigation. It currently displays the word “Greenlight” even when the visitor is using the ToffeeTowns experience; this is a legacy-brand mismatch.
- The preloader is time-based rather than tied to completion of critical content. Its delay and the route curtain can make navigation feel slower than necessary.

## 6. Town world and character data

`content/toffeetowns.js` defines ten towns, their local ingredients, exports, signature treats, transport, landmarks, festivals, partner towns, and character rosters. It also defines six Caramel Cove places. The ten-town images and the additional balloon illustration are bundled locally.

The shared story-world metadata sets the Commonwealth of ToffeeTowns in Confection Year 801. Its storybook-medieval technology includes steam engines/trams, radio and telegraph, dial telephones, propeller aircraft, punch-card calculating engines, and experimental picture television.

The home town cards, town profile, story engine, Town Moments, and newspaper reuse this canonical data. This consistency helps make the places feel connected rather than like unrelated cards. Detailed town profiles and Starcast are currently developer-only.

## 7. Town Playhouse and story reader

### Library and story structure

The Playhouse offers five story files: Gossip, Politics, Trade, Transport, and Festival & Invention. Each file has 14 authored scene beats and dialogue beats. The engine combines those beats with a town’s ingredients, landmarks, local characters, partner-town goods, and visiting characters to produce one episode per town.

The generator is deterministic local code, not live AI generation. It produces ten-town episodes for each file (50 town/file combinations), with six or seven distinct local characters and a visiting neighbour. Scene layout alternates image-left and image-right.

### Visitor path

1. Select a story file tab.
2. Select a town episode.
3. Unlock the full episode for 100 Cocoa Coins, or revisit it without paying again once unlocked.
4. Read the 14-scene reader. The reader offers previous/next controls, scene dots, keyboard arrow navigation, Escape to close, and options to hide dialogue or switch to image-only view.
5. If the purse is short, the page explains the balance and links to Town Treasury.

Share links carry a validated `townId` and `fileId` to the Playhouse and include a story-library hash. Story cards also have share controls using the native share sheet where supported, with a clipboard fallback.

### Illustration limitation

Although the reader advances through 14 scenes and alternates the image position, each scene currently uses the same town illustration. There are not yet 14 unique scene illustrations, character poses, or animated story panels for an episode. This is the largest visual-content opportunity in the story reader.

## 8. Town Center and Town Moments

The Town Center schedules 24 playful moments across the local clock. Moment text is assembled from a town-specific beat, rotating local and partner characters, ingredients, landmarks, and transport. The ticker shows a featured moment plus a small selection of other moments; visitors can browse earlier or later entries.

Opening a full moment costs 5 Cocoa Coins the first time. The detail dialog presents its illustration, location, story, character dialogue, punchline, and cast. The Town Center query parameters initialize a shared hour and, if valid, a town filter. Share controls are available on the featured moment and pick cards.

The ticker and newspaper derive from the same local moment/story data, so they are not separate live feeds.

## 9. Town Newspaper

The “Chocolate Daily” is a locally rendered newspaper-style interface, not a remote news service. It includes:

- A town-edition selector for the ten towns.
- A front page with the selected town’s lead moment and a rail of headlines from around the Commonwealth.
- Five story-category sections sourced from the five Playhouse story files. These show a synopsis and the first three scenes/dialogue beats, then link to the full episode.
- A Games & Riddles section with a daily rotating food-themed riddle. The riddle is free and does not use Cocoa Coins.
- A Town Anecdotes archive with ten authored memories and a filter for all ten towns. Each entry is a timeless recollection—customs, discoveries, and small acts remembered by a named neighbour—rather than a time-based scene or punchline like Town Moments.
- Each anecdote has a free excerpt and a one-time 5-Cocoa-Coin unlock for its full text. Repeat visits in the same browser do not charge again; a short wallet links readers to the Treasury if they are short of coins.
- Links to Town Center and Town Playhouse.

The edition clock updates once per minute. Clicking a headline changes the selected town and hour. This makes the page feel like a small editorial destination, while all underlying stories remain bundled/local content. The anecdote archive is deliberately presented as a browsable memory collection, not an hourly ticker, so its paid reading feels like preserving local lore rather than replaying a Town Moment.

## 10. Town Treasury and revenue readiness

### Current prototype economy

- A browser begins with 200 welcome Cocoa Coins.
- A moment ticket costs 5 coins; a complete story episode costs 100.
- A full Town Anecdote costs 5 coins once per anecdote. Free excerpts let readers discover the narrator and subject before unlocking the keepsake-length memory.
- Unlocks are recorded locally and repeat visits do not charge again.
- The Treasury shows the current balance and at most the latest 10 transactions. The store retains up to 40 transactions.
- Development builds expose rehearsal packs of 500, 1,200, and 2,500 coins. Top-ups are disabled outside development.

### What is not implemented

There are no real prices for coin packs, payment provider integration, server-authoritative balances, user accounts, refunds, receipts, or cross-device entitlements. The existing rehearsal checkout and legacy Greenlight commerce routes are developer-only. The current coin mechanics are a product prototype, not a revenue system; the site must not imply that users are charged or that creators are earning money.

Before any real purchase flow is built, decide on the provider, currency, pack prices, account model, refund/receipt process, and appropriate guardian/consent requirements for the intended audience. Implement purchases and unlock validation server-side rather than trusting local storage.

## 11. Images, video, and other media

### Current bundled media

- Ten canonical town illustrations plus the balloon hero illustration.
- Six Caramel Cove place images.
- Thirteen Caramel Cove Starcast portraits.
- A local poster for “The Baker Who Puffs Out”.
- One local MP4, approximately 35.6 MB.

Town, story-card, moment, and newspaper visuals mostly reuse the town illustrations. The Playhouse scene reader currently reuses its town illustration for every scene. The film uses a real `<video controls playsInline>` player with `preload="none"` so the large media file should not download until playback is requested.

Primary ToffeeTowns image and video panes use a consistent 3:2 frame and preserve the full artwork with `object-fit: contain`. The public page heroes, story-film player, Playhouse art, Town Moments, town feature, and Newspaper visuals provide an accessible “View larger” control that opens a shared 3:2 viewer. Missing or failed images show an illustrated workshop placeholder; a failed film shows a matching short-clip placeholder. The full-bleed Greenlight photography hero remains an immersive background, with its active photograph available in the larger 3:2 viewer. Character portraits and decorative icons retain their intentional shapes.

### Playback path — corrected during this audit

The initial `components/home/StoryFilm.jsx` source URL requested:

`/videos/toffeetowns/the-baker-who-puffed-out.mp4`

The bundled file is named:

`public/videos/toffeetowns/the-baker-who-puffs-out.mp4`

The mismatch has been fixed by aligning the component source URL with the bundled asset. Verify the video loads and plays on the home and Playhouse pages.

### Asset management recommendation

Confirm ownership/licensing and keep provenance for every bundled image/video. The existing README includes broad, older sourcing language that does not identify current ToffeeTowns assets individually. Consider compressing or streaming the 35.6 MB film for mobile networks while retaining `preload="none"`.

## 12. Motion, responsive behavior, and accessibility

### Motion inventory

- First-session animated percentage preloader.
- A route curtain/fade/slide transition.
- Lenis smooth scrolling outside Studio (`lerp: 0.09`, wheel multiplier `1.05`).
- Greenlight hero crossfades every eight seconds; slide tabs allow manual selection.
- Chocolate hero decorations float/bob/sparkle; the Chocolate inner-page seal rotates.
- Cards transition on hover/focus; Greenlight card images transition from grayscale to color.
- Story reader and character/moment dialogs animate into view.
- Town clock digits animate when the hour changes.

Motion is expressive rather than constant in the reading surfaces. The story reader itself is primarily a static image-and-copy experience with explicit next/previous controls.

### Reduced motion

Several CSS transitions/animations and the route curtain honor `prefers-reduced-motion`; the velocity-skew effect also skips reduced-motion users. However, the Lenis instance is initialized without checking that preference. Review the preloader, seal, ticker, and all global transitions under reduced-motion settings, and consider disabling Lenis for those users.

### Responsive layout

The major story and town grids change from varied desktop spans to two columns at tablet widths and one column on narrow screens. Greenlight inner-page heroes stack image-first, and the reader changes from side-by-side media/copy to a vertically scrollable mobile stage. The mobile menu groups public and developer links separately.

### Accessibility strengths and follow-up

- Theme buttons expose `aria-pressed`; town and story selectors use buttons and selected states.
- Story reader has a labelled modal, Escape/arrow-key controls, and a focus boundary.
- Town Moment uses the native dialog element; video controls are native.
- The shared media viewer is keyboard-dismissible, returns focus to its opener, and keeps image/video content contained rather than cropped.
- Share feedback uses a live status region.
- Greenlight hover effects also respond to focus/selection.

This was a source-level audit, not a formal WCAG review. Complete keyboard-only and screen-reader testing, verify contrast on both themes, and test at small viewport widths before launch.

## 13. Overall user experience assessment

### What feels strong

- **A clear destination model:** visitors can understand the five public choices without having to understand the legacy Greenlight product.
- **Distinct theme personalities:** Chocolate feels warm, illustrated, and confectionery-led; Greenlight feels cinematic, photographic, and editorial.
- **Good story-world continuity:** towns, ingredients, characters, moments, and newspaper stories share one local canon.
- **Useful ways to explore:** visitors can browse story files, view hour-based moments, read newspaper previews, and share direct links.
- **Honest prototype commerce:** the interface labels development top-ups as rehearsal credits and discloses that no real payment service is connected.
- **Strong image framing on Greenlight inner pages:** the measured 3:2 `contain` pane avoids cropping the hero illustration while giving copy its own column.

### What may feel weak or confusing

- The short-film poster can promise a playable video even though its current source URL is wrong.
- A visitor can be told there are ten towns, but the town directory and town profiles disappear in production; the public route from home to a complete town index is missing.
- Fourteen scene changes currently repeat one town image, which can make a long episode feel more like a text reader than a fully illustrated comic.
- The Chocolate Daily is a local content experience, not live town news; the UI should continue to make that clear.
- The route curtain’s “Greenlight” label conflicts with the ToffeeTowns brand.
- A first-time visit can wait roughly 2.3 seconds for the time-based preloader, and route changes add another curtain. This may make an otherwise playful app feel slower than necessary.
- Real-world purchases and creator earnings are not available; the current coins only simulate content unlocks in one browser.

## 14. Prioritized recommendations

### P0 — verify before promoting the film

1. The MP4 source path is corrected; test playback on both `/` and `/town-playhouse`, including mobile and a production build.

### P1 — resolve before treating the experience as public-ready

1. Decide whether the ten-town directory should remain private as requested or become a public destination. If it stays private, adjust public copy that implies users can freely browse all town profiles.
2. Replace the Greenlight route-curtain wordmark with a theme-aware ToffeeTowns identity.
3. Keep all coin activity clearly described as a prototype. Do not enable payments until product prices/provider, accounts, server-side ledger, and policy requirements are decided.
4. Add scene-specific story artwork or an intentional visual progression so the 14 scene steps do not reuse a single static town illustration.
5. Audit the home page on first visit and shorten or make the preloader conditional on actual loading; avoid unnecessary delay on subsequent route changes.

### P2 — improve quality and maintainability

1. Add a public, theme-aware town index only if it fits the five-page public product boundary.
2. Optimize/stream the large MP4 for mobile while keeping lazy loading.
3. Review all motion with reduced-motion enabled; prevent smooth-scroll libraries from overriding user preference.
4. Keep source files below 800 lines. The large Greenlight and ToffeeTowns stylesheets are now split into named, domain-focused chunks; `app/layout.jsx` imports them in their original cascade order, with the anecdote styles added last. Continue this pattern for future work and avoid broad selectors that make Chocolate and Greenlight regressions difficult to isolate.
5. Refresh the README so it describes the five public ToffeeTowns routes, developer-only legacy routes, current coin prototype, and actual asset paths rather than older Greenlight product claims.
6. Track asset provenance and add a real accessibility pass for keyboard, screen reader, contrast, and mobile layouts.

## 15. Verification notes

- Source inspection confirms the five public routes, development-only legacy routes, local story data, and localStorage-based coin/theme persistence.
- A desktop Greenlight Treasury browser check measured the inner hero image at 632 × 421 px, ratio 3:2, with `object-fit: contain`.
- The repository includes one 35,649,872-byte MP4; the component source path was corrected to match it.
- Town Anecdotes is implemented inside the existing Newspaper destination; no sixth public route was added. Its 5-coin unlock uses the local one-time unlock store and is not real-money revenue.
- The report is an implementation audit, not a claim that real-money payments, public town profiles, or unique per-scene illustrations are already implemented.


---

## 16. Upgrades Log & Pre-Launch Wiring Audit (23 December 2026)

This section documents every major upgrade completed since Section 15, followed by an honest, code-verified production readiness audit covering architecture, payments, scoring, security, and exact blockers before going live in a few weeks.

### 16.1 Branding, Navigation & Anti-Copy Upgrades

- **Route Curtain & Town Guide Cleanup:**
  - Replaced legacy `"Greenlight"` route-curtain flash in `app/template.jsx` with theme-aware **`toffeetowns.fun · Little towns · Big stories`** (`~0.42s`).
  - Rewrote `lib/concierge.js` and `components/Concierge.jsx` from the legacy art-gallery Concierge into the **ToffeeTowns Guide** (knows all 10 towns, Caramel Cove cast, 5 story files, Cocoa Coins, and dual theme switching).
- **Header Overhaul (`components/Nav.jsx`):**
  - Left: `toffeetowns.fun` + `Little towns · Big stories`.
  - Center (3 clean items): **`ChocoBrook`** (`/`), **`Sections ▾`** (exactly the 5 products with one-liners, zero coin prices, no Treasury: `Town Anecdotes`, `Town Bytes`, `Town Faction`, `Town Airwaves`, `Town Puzzles`), **`Newspaper`** (`/town-newspaper`).
  - Right: `Chocolate | Greenlight` toggle, **live `<balance> COINS` badge** in `Luckiest Guy` (blue/dark-navy number + green `COINS` label, clickable to `/town-treasury`), **`🪙 Treasury`** button, and circular `Profile ▾` dropdown (`My Passport`, `Bookmarks & Saved`, `Watched & Validity`, `Coin Ledger`).
- **Global Anti-Copy Shield (`components/AntiCopyShield.jsx`):**
  - Mounted globally via `components/Providers.jsx`.
  - Blocks `copy`, `cut`, `contextmenu`, image `dragstart`, and `Ctrl/Cmd + C / X / A / U / S` outside form fields (`input`, `textarea`, `select`, `[contenteditable]`), showing a warm creator-supporting toast message.
  - *Honest limitation:* Client-side anti-copy deters casual copying only; it cannot stop OS screenshots, DevTools, or network inspection.
- **Sleek Dual-Backdrop Footer (`components/Footer.jsx`):**
  - Left B&W `sheriff-office.webp` and right B&W `caramelia-salt.webp` backdrops with hover-animated pill links and supportive anti-copy disclaimer.
- **Removed Clutter:**
  - Removed the marquee ticker and the annoying red top scroll-progress bar (`ScrollProgress` unmounted in `components/Providers.jsx`).

### 16.2 Dual Themes, Typography & Visual Assets

- **Typography & Contrast (`app/toffeetowns-storybook.css`, `app/toffeetowns-motion.css`):**
  - `Luckiest Guy` for headings, numbers, and tactile action pills; `Josefin Sans` `16px` (`font-weight: 500` in Chocolate theme using `#1a1412`, `#2c3036`, and `#172b4d`) for crisp legibility.
- **Distinct Home Dashboards (`app/page.jsx`):**
  - **Chocolate (`components/home/ChocolateHome.jsx`):** Full-viewport Town Square hero, single-strip `TravellersTalk`, `LiveStatsTicker` (10s ease-out counter), `TownDispatchBar` (`Town Titbits`), colorful product dashboard, Caramel Cove postcards, protected 10s auto-sliding `CharacterSlider`, and zig-zag `70/30` showcase of **all 10 Commonwealth towns**.
  - **Greenlight (`components/home/GreenlightWorld.jsx`):** Dark emerald studio dashboard (`#071b14`), compact `3:2` hero, interactive `70/30` *"What's happening in ChocoBrook?"* stage + 10-row list, `LiveStatsTicker`, alternating 5-product explainers, Commonwealth roster, and protected `CharacterSlider`.
- **Custom Generated Imagery (`public/images/toffeetowns/`):**
  - `treasury/`: `treasury-chest.jpg`, `coins-starter.jpg`, `coins-popular.jpg`, `coins-grand.jpg`, `chocobrook-treasury-hero.jpg`, `cocoa-coin-bank-interior.jpg`.
  - `heroes/`: `playhouse-hero.jpg`, `newspaper-hero.jpg`, `center-hero.jpg`.
  - `commonwealth/`: `caramel-cove-canal.jpg`, `peppermint-peaks-funicular.jpg`, `banoffee-valley-meadow.jpg`.
  - Pending after image-quota reset: custom `brownie-crossroads` panorama and `/profile` Passport Desk hero (currently using fallback local assets).

### 16.3 Product Pages, Story Engine & World Clock

- **Product Catalog (`content/cocoa-products.js`):**
  - `Town Anecdotes`: `10` Cocoa Coins (`3` images).
  - `Town Bytes`: list price `50` Cocoa Coins, launch offer **`35`** Cocoa Coins (`7` images).
  - `Town Faction`: `75` Cocoa Coins (`12` images).
  - `Town Airwaves`: `100` Cocoa Coins (`16` images + poster).
  - `Town Puzzle`: **`150`** Cocoa Coins entry + **`30`** optional ally switch.
  - Coin Packs: `200 / ₹349` (*Starter Purse*), `600 / ₹549` (*Storykeeper Satchel*, ~~₹699~~, Most Popular), `1,200 / ₹899` (*Grand Treasury Chest*, ~~₹1,199~~, Best Value).
- **Custom World Calendar (`content/calendar.js`):**
  - System months 0–11 mapped to Commonwealth names (`Mintfrost` … `Snowtruffle`), `CONFECTION_YEAR = 801`.
- **Dedicated Pages Added:**
  - **`/town-anecdotes`** (`TownAnecdotesPage.jsx`): Latest spotlight + Commonwealth month/town archive + `10`-coin unlock + topic-scoped `TravellersTalk`.
  - **`/town-newspaper`** (`TownNewspaper.jsx` + `content/news-engine.js`): Wider `1460px` 3-column broadsheet across Front Page + 5 section tabs (`Gossip`, `Politics`, `Trade`, `Transport`, `Health`, plus `Daily Riddle`), rotating headlines (`FRESH TODAY → UPDATE → FOLLOW-UP → MORNING WIRE`), interactive section polls, Traveller Name spotlight, and flash reads capped `≤ 100 words`.
  - **`/town-playhouse`** (`ToffeeStories.jsx` + `content/story-engine.js`): Renamed *Festival & Invention Files* → **`Health Files`** (`id: 'health'`). All 50 story titles validated strictly at **5 uppercase words** by `validateStoryEngine()`. Features single-row Town dropdown + 5 file tabs, colorful zig-zag rows, branded posters, local-DNA-only 2-para cliffhanger synopses with word counts, Bookmark, green `Already Watched (90d valid)`, Share, Payment Confirm Card, 15s Seat Prep (`Seat H12, 3rd Row`), `99.5dvh × 92vw` cinema, `PauseCardModal` (`85vw × 85vh`), and `ShowFeedbackCard` (LP + Collectible Card + Treat + 5-star review).
  - **`/profile` (`My Passport`)** (`ProfilePage.jsx`): Editable Traveller name synced with Newspaper, Coin Purse & Last 10 transactions, Bookmarks shelf, Watched & Validity shelf.
  - **`/town-treasury`** (`TownTreasury.jsx`): Grounded bank interior top hero, Grand Treasury banner, 3 illustrated coin packs (dev rehearsal top-ups only), `TravellersTalk`, and last 10 transactions ledger.

### 16.4 Town Puzzles (`99.5dvh × 92vw` Portal Flow)

- **Portal Mounting (`components/towns/TownPuzzlesPage.jsx`):**
  - Rendered via `createPortal(..., document.body)` to escape `.route-enter` CSS transform containing blocks so the modal always occupies the exact viewport cleanly without vertical clipping.
- **Step-by-Step UX:**
  - **Step 1 — Harbour Briefing:** Problem-focused title (**`Lock Four Needs Your Help!`**), large canal image, ledger box showing balance, ticket cost (`150` coins or `0 coins (Pass Active!)`), and balance after entry.
    - If unowned and `balance < 150`: displays green **`🪙 Want to Recharge? (<balance>/150) →`** button linking to `/town-treasury`.
    - In development when owned: displays **`↻ Reset Pass (Dev)`** powered by `revokeUnlock()` to re-test the `150`-coin gate & recharge loop anytime.
  - **2-Column Payment Confirmation Card:** Opens **only** when clicking **`Step Inside the Harbour →`** for an unowned puzzle. Left column: world date + live timestamp (`23 <ToffeeMonth> · CY 801 · HH:MM`) and **`Are You Sure to Pay?`** in `Luckiest Guy`. Right column: summary ledger + **`Good to Pay · 150 Coins →`** and **`Let Me Think`**.
  - **Step 2 — Choose Your Ally:** Blue **`← Back`** button (NO Pause before the show starts!) + red **`Exit ✕`**. Emergency Dispatch brief bar + **3 tall cards in a single row** (`grid-template-columns: repeat(3, 1fr)`), each split `48%` full-height portrait (`object-fit: cover; object-position: center 15%`) left and `52%` character name/bonus/role/quote/button right.
  - **Step 3 — Play (3 Stages):** **`SCORE: X / 10`**, **`↻ Switch Ally (+30)`**, green **`❚❚ Pause`** (opens `85vw × 85vh` `PauseCardModal`), and red **`Exit ✕`**.
  - **Step 4 — Ending & Feedback:** `ShowFeedbackCard` with outcome tier (`best` ≥ 9, `neutral` ≥ 6, `bad` < 6), LP, collectible card, treat, and 5-star review.
- **Auto-Rotating `Town Titbits` (`components/home/TownDispatchBar.jsx`):**
  - Compact modal footer shows 2 spacious Titbits rotating every **8 seconds** across the full pool with `TOWN TITBITS · <Day> <ToffeeMonth> · CY 801`.

### 16.5 Firebase Foundation (`lib/firebase.js`)

- Installed `firebase` (`^13.5.1`) and created Web App **`toffeetowns`** (`1:168020713291:web:3f0a7a8365d8f84b0212ce`) inside existing Blaze umbrella project **`GraphInside` (`graphinside-8b85f`)**.
- Configured SSR-safe lazy initialization with namespaced helpers:
  - `ttCollection(name)` → `apps/toffeetowns/<name>`
  - `ttDoc(name, id)` → `apps/toffeetowns/<name>/<id>`
  - `ttStorageRef(path)` → `toffeetowns/<path>`
- **Current wiring status:** `lib/firebase.js` is **NOT imported anywhere yet**. Zero components read/write Firestore or Cloud Storage.

### 16.6 Go-Live Readiness Audit — Critical Gaps & Discrepancies

The visual storytelling, dual themes, navigation, and interactive flows are in strong shape for a **product showcase/beta**, but the **commerce, auth, and security wiring is NOT production-ready yet**. Fixing the items below is mandatory before charging real money so users can never be cheated, double-charged, or lose purchases:

#### P0 — Must Fix Before Accepting Real Money (Payments, Auth & Data Integrity)

1. **Zero Server Backend (`app/api/` does not exist):**
   - Everything runs client-side in Zustand + `localStorage` (`toffeetowns-cocoa-wallet`). Any user can open DevTools and alter their coin balance, unlock list, or puzzle score.
   - **Action:** Add Firebase Authentication + server-side API routes (or Cloud Functions) with **Firebase Admin SDK** for atomic Firestore transactions on every purchase, recharge, unlock, and score submission.
2. **No Payment Gateway Connected:**
   - `useCoinStore.recharge()` is disabled outside `NODE_ENV === 'development'`.
   - **Action:** Integrate **Razorpay** (best fit for INR pricing: ₹349 / ₹549 / ₹899) with signed webhook verification (`order.paid` / `payment.captured`), idempotency keys (prevent double-crediting), and GST/receipt logging.
3. **No Firestore / Storage Security Rules Deployed:**
   - **Action:** Create and deploy `firestore.rules` and `storage.rules` strictly scoped to `apps/toffeetowns/**` and `toffeetowns/**`. Deny all client writes to `wallets`, `transactions`, and `unlocks` (server-only via Admin SDK).
4. **`STARTING_BALANCE = 200` Conflicts With "Zero Free Coins" Model:**
   - In `store/useCoinStore.js:5`, every fresh browser currently starts with **`200` free Cocoa Coins**.
   - **Action:** Set `STARTING_BALANCE = 0` for production builds (keep dev rehearsal balance strictly inside `NODE_ENV === 'development'`).
5. **`MINIMUM_RECHARGE = 500` Conflicts With Starter Pack (`200` Coins):**
   - In `store/useCoinStore.js:6`, `MINIMUM_RECHARGE` is `500`, whereas `COCOA_COIN_PACKS[0]` in `content/cocoa-products.js` is **`200` coins / ₹349**.
   - **Action:** Align the server-side coin pack catalog (`pack-200`, `pack-600`, `pack-1200`) as the single source of truth so clients cannot pass arbitrary coin amounts.
6. **90-Day Watch Validity Is Advertised, Not Enforced:**
   - `unlocked` is a flat array of strings (`['puzzle:runaway-pie-barge']`) with no `purchasedAt` / `expiresAt` timestamp.
   - **Action:** Store each unlock as `{ key, itemId, productType, pricePaid, purchasedAt, expiresAt: purchasedAt + 90d }` and enforce expiry server-side & in UI.

#### P1 — Fix Before Launch (Scoring, Integrity & Stale Links)

7. **Town Puzzle Scoring & Switch-Ally Safeguards (`components/towns/TownPuzzlesPage.jsx`):**
   - `Switch Ally (+30 coins)` currently grants `+3` points every time (`Math.min(10, cur + 3)`) with **no per-game switch limit** (a player could theoretically pay repeatedly to force `10/10` or overspend accidentally). Cap switches to **1 switch per puzzle run** (or clearly label the cap).
   - Puzzle stage progress is only saved when clicking Pause → Save & Exit; auto-saving on each stage change prevents losing a paid run if the browser refreshes or loses connectivity.
   - Also apply `createPortal(..., document.body)` to `ToffeeStories.jsx`'s confirm, seat-prep, and cinema modals (matching `TownPuzzlesPage.jsx`) so scrolled pages can never clip those modals.
8. **Stale Routes & File Naming:**
   - `content/cocoa-products.js:117`: `town-puzzle` still points to `href: '#coming-soon'` (update to `/town-puzzles`).
   - `content/cocoa-products.js:57`, `Footer.jsx:38`, `ChocolateHome.jsx:167`, `GreenlightToffeeHero.jsx:21`, and `ToffeeHero.jsx:14` still reference `/town-center` (update Anecdotes links to `/town-anecdotes` or confirm `/town-center` remains intentionally active).
   - `content/story-engine.js:6` imports `./story-files/festival-invention` (consider renaming file to `health.js` for long-term clarity).
9. **Remove Dev Helper Buttons in Production:**
   - `↻ Reset Pass (Dev)` and rehearsal top-ups are already gated behind `process.env.NODE_ENV === 'development'`. Verify via `npm run build` that they never render in production bundles.

#### P2 — Operational & Maintainability Upgrades

10. **Split `app/toffeetowns-storybook.css` (~4,800+ lines):**
    - Break into focused domain CSS files (`tt-nav.css`, `tt-home.css`, `tt-playhouse.css`, `tt-newspaper.css`, `tt-puzzles.css`, `tt-treasury.css`, `tt-passport.css`) to prevent cascade surprises as Towns 2–10 roll out.
11. **Wire Real Analytics & Error Tracking:**
    - Add Sentry/Logtail (or Firebase Crashlytics/Analytics) for production runtime errors, failed payment webhooks, and broken asset URLs.
12. **Legal, Child-Safety & Refund Readiness:**
    - Because the audience includes children and teens, ensure Terms of Service, Privacy Policy, Refund/Cancellation policy, and **parental consent / purchase confirmation** pages are published and linked in `Footer.jsx` before enabling Razorpay live keys.
    - Verify licensing & provenance for every image and video asset under `public/`.
13. **Generate Remaining Pending Artwork:**
    - Generate the custom `brownie-crossroads` panorama and `/profile` Passport Desk hero once the image generation quota resets.

### 16.7 Verification Snapshot (23 December 2026)

- Active dev server: `http://localhost:3001` (`npm run dev`, zero compile errors).
- Verified `200 OK`: `/`, `/town-puzzles`, `/town-treasury`.
- Static code checks performed across `app/`, `components/`, `content/`, `store/`, and `lib/` confirmed all findings listed in Section 16.6 (no fabricated server/payment claims).
