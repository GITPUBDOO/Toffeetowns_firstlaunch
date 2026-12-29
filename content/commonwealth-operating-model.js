/* ============================================================
   TOFFEETOWNS · content/commonwealth-operating-model.js
   Authoritative Town- & Incident-Level Operating Model for the
   Commonwealth of ChocoBrook (CY 801 · 375,000 residents).
   Single source of truth connecting:
     • Five Clean-Energy Pillars & 3-Layer Shared Grid
     • 8-Stage Bean-to-Bar Chocolate Pipeline & Return-Crate Loop
     • Six Pillars of Happiness
     • Commonwealth Assembly Governance Model (Bosses vs Rebels)
     • Supporting Industries & Comedy Hooks for all 10 Towns
     • World Incident Framework (1 Incident → 5 Content Formats)
     • 3×3×3 Town Mysteries Branching Design Rules
     • Solo-Developer Release Rhythm
   ============================================================ */

export const CLEAN_ENERGY_PILLARS = [
  {
    id: 'wind',
    icon: '🌬️',
    name: 'Wind Energy',
    hubs: 'Banoffee Valley · Butterscotch Bay · Peppermint Peaks',
    detail: 'Large air turbines generate clean electricity; traditional canvas windmills provide mechanical milling, pumping, and farm power.',
  },
  {
    id: 'water',
    icon: '💧',
    name: 'Water / Hydro Energy',
    hubs: 'Peanut Butter Falls (main) · Caramel Cove lockside turbines',
    detail: 'Hydroelectric stations, river turbines, waterwheels, and pumped-storage reservoirs. Lock energy recovers genuine water flow & head — never perpetual motion!',
  },
  {
    id: 'solar',
    icon: '☀️',
    name: 'Solar Energy',
    hubs: 'Cocoa Canyon · Banoffee Valley',
    detail: 'Solar photovoltaic panels and solar thermal collectors powering daytime electricity, clean water heating, crop drying, and lock monitoring.',
  },
  {
    id: 'biomass',
    icon: '🌾',
    name: 'Agricultural Biomass',
    hubs: 'Cocoa Canyon · Banoffee Valley',
    detail: 'Carefully managed cacao-husk briquettes and farm biogas from suitable dry residues, with emissions controls and sustainability rules.',
  },
  {
    id: 'storage',
    icon: '🔋',
    name: 'Energy Storage & Grid Balancing',
    hubs: 'Peanut Butter Falls · Nougat Node',
    detail: 'Pumped hydro (pump water uphill during surplus, release at peak), batteries, and thermal storage smooth out wind & solar swings.',
  },
];

export const GRID_LAYERS = [
  { layer: '01 · Generation', detail: 'Wind, hydro, solar, and controlled biomass stations feed clean power into the shared network.' },
  { layer: '02 · Transmission', detail: 'Regional power lines link all ten valleys — Peanut Butter Falls exports surplus hydro power evenly.' },
  { layer: '03 · Distribution', detail: 'Local substations supply homes, Brownie Crossroads ovens, electric freight trains, and public lighting.' },
];

export const CHOCOLATE_PIPELINE_8 = [
  { step: '01', stage: 'Cocoa Cultivation', town: 'Cocoa Canyon', detail: 'Harvests and grades prized Criollo pods; separates fresh beans.' },
  { step: '02', stage: 'Fermentation & Drying', town: 'Cocoa Canyon', detail: 'Controlled fermentation batches dried via sunlight & managed airflow.' },
  { step: '03', stage: 'Roasting & Grinding', town: 'Brownie Crossroads', detail: 'Graded beans roasted and stone-ground into smooth cocoa liquor.' },
  { step: '04', stage: 'Ingredient Prep', town: 'Multi-Town', detail: 'Fruit/dairy (Banoffee), caramel/salt (Caramel Cove), pistachios, peanuts & mint arrive on schedule.' },
  { step: '05', stage: 'Formulation', town: 'Brownie Crossroads', detail: 'Balances cocoa solids, cocoa butter, sugar, milk powder & inclusions per recipe.' },
  { step: '06', stage: 'Refining & Conching', town: 'Brownie Crossroads', detail: 'Refines particle smoothness and develops deep signature aroma.' },
  { step: '07', stage: 'Tempering & Moulding', town: 'Brownie Crossroads', detail: 'Precision heat-cool-reheat stages lock stable cocoa-butter crystals (snap & gloss!).' },
  { step: '08', stage: 'Cooling & Return Freight', town: 'Nougat Node → Ports', detail: 'Inspected, packed in reusable Pistachio Pines crates, shipped out & empty crates returned.' },
];

export const INGREDIENT_NETWORK = [
  { ingredient: 'Criollo cocoa beans', origin: 'Cocoa Canyon', destination: 'Brownie Crossroads' },
  { ingredient: 'Sugar & caramel', origin: 'Caramel Cove', destination: 'Brownie Crossroads · Éclair Square' },
  { ingredient: 'Fruit & dairy', origin: 'Banoffee Valley', destination: 'Brownie Crossroads · bakeries' },
  { ingredient: 'Pistachios & crates', origin: 'Pistachio Pines', destination: 'All 10 towns (reusable loop!)' },
  { ingredient: 'Peanuts & pastes', origin: 'Peanut Butter Falls', destination: 'Brownie Crossroads' },
  { ingredient: 'Hazelnuts & nougat', origin: 'Nougat Node', destination: 'Brownie Crossroads' },
  { ingredient: 'Mint & herbal extracts', origin: 'Peppermint Peaks', destination: 'Factories & clinics' },
  { ingredient: 'Salt & maritime supplies', origin: 'Butterscotch Bay', destination: 'Factories & coastal trade' },
  { ingredient: 'Grain & flour', origin: 'Brownie Crossroads', destination: 'Bakeries & food producers' },
];

export const CHOCOLATE_PRODUCTS = [
  { name: 'Dark Chocolate', base: 'Cocoa liquor, cocoa butter & sugar', icon: '🍫' },
  { name: 'Milk Chocolate', base: 'Cocoa, butter, sugar & Banoffee milk', icon: '🥛' },
  { name: 'Pistachio Chocolate', base: 'Roasted pistachio paste & nut inclusions', icon: '💚' },
  { name: 'Caramel Chocolate', base: 'Silky Caramel Cove sea-salt caramel', icon: '🍮' },
  { name: 'Fruit Chocolate', base: 'Cherry, berry & citrus preserves', icon: '🍒' },
  { name: 'Mint Chocolate', base: 'Pure Peppermint Peaks wintermint oil', icon: '🌿' },
];

export const SIX_HAPPINESS_PILLARS = [
  { icon: '🛠️', title: 'Meaningful Work', detail: 'Every valley holds an indispensable craft — farming, baking, turbines, rails, sailing & theatre.' },
  { icon: '🏡', title: 'Accessible Essentials', detail: 'Fresh food, clean water, electricity, clinics & schools supported across Commonwealth institutions.' },
  { icon: '🤝', title: 'Close-Knit Communities', detail: 'Shared kitchens, public gardens, seasonal festivals & neighbourly workshops.' },
  { icon: '✨', title: 'Pride in Craftsmanship', detail: 'People take joy in making useful, durable, delicious things in timber, brass & cacao fibre.' },
  { icon: '🎭', title: 'Abundant Recreation', detail: 'Theatres, music, balloon rides, canal regattas, markets & friendly town competitions.' },
  { icon: '🗣️', title: 'A Real Civic Voice', detail: 'Residents question taxes, debate policy, petition councils & laugh right through disagreements.' },
];

export const GOVERNANCE_MODEL = {
  canonTitle: 'The United Commonwealth and the Rise of the Rebel Movement, CY 801.',
  rule: 'All 10 towns begin CY 801 united under the Bosses Clan administration. The Rebels are a peaceful grassroots reform movement — NOT yet controlling either town. Town alignment ≠ individual resident opinion.',
  tiers: [
    { level: 'Commonwealth Assembly (10 Seats)', detail: 'One elected Town Head per town at Éclair Square (6/10 simple majority passes shared rules). Led by High Mayor Pompelmoose; 5-year civic terms via local guild selection.' },
    { level: 'Bosses Clan (All 10 Towns · Governing Admin)', detail: 'Established planners valuing stability, coordinated infrastructure, defence, neat timetables & standardised tariffs. Weakness: bureaucracy & occasional over-fussy taxes.' },
    { level: 'Rebel Movement (Grassroots Reformers)', detail: 'Gaining earliest traction in Caramel Cove & Brownie Crossroads around open ledgers, fair shares & lower local tolls — NOT yet governing either town. Peaceful, funny & civic!' },
    { level: '10 Town Councils, Guilds & Open Gallery', detail: 'Local markets, schools, bakeries & festivals stay local. Reporters & townsfolk attend Assembly debates openly.' },
  ],
};

export const TOWN_EXPANSION_NOTES = [
  { town: 'Éclair Square', supporting: 'Banking, charters, confectionery academies, opera/theatre, precision brass tools.', funHook: 'Council spends 3 hours debating 2 vs. 3 festival opening ceremonies; Mayor Pompelmoose’s new hat gets its own budget line.' },
  { town: 'Butterscotch Bay', supporting: 'Shipbuilding, sailcloth/rope, brass nav gear, wind-assisted cargo ships & electric dock cranes.', funHook: 'A captain accidentally registered his personal fishing boat as a Commonwealth defence vessel — paperwork now classified.' },
  { town: 'Nougat Node', supporting: 'Electric rail coordination, regenerative braking, brass switching, railway clocks & rooftop solar.', funHook: 'Station clock runs 47 seconds ahead of everyone else. Stationmaster insists it is “a national service.”' },
  { town: 'Caramel Cove', supporting: 'Lockside micro-hydro turbines, electric canal boats, boatyards, salt preservation & open ledger boards.', funHook: 'A stubborn swan at Lock Two has become the unofficial symbol of civic resistance. Nobody knows who elected it.' },
  { town: 'Brownie Crossroads', supporting: 'Conching, tempering, heat-recovery cooling, electric factory vehicles & renewable packaging.', funHook: '4-day council argument over whether a worker chocolate tasting allowance counts as a taxable benefit.' },
  { town: 'Cocoa Canyon', supporting: 'Solar bean drying, cocoa-butter extraction, controlled husk briquettes & Glass Train Loop.', funHook: 'Formal dispute over whether waterfall mist counts as “local weather” after forecasts kept calling for sunshine.' },
  { town: 'Banoffee Valley', supporting: 'Preserves, concentrates, cold storage, dairy biogas & mechanical farm windmills.', funHook: 'Annual Fruit Parade sparks heated debates over whose fruit deserves the biggest float.' },
  { town: 'Pistachio Pines', supporting: 'Nut roasting/oils, reusable crates, oak barrels, furniture & sustainable replanting.', funHook: 'Rangers deny squirrels steal pistachios; the squirrels have never issued an official statement.' },
  { town: 'Peanut Butter Falls', supporting: 'Main hydro stations, pumped storage, grid balancing, electrical maintenance & water-quality labs.', funHook: 'Annual Best-Maintained Turbine competition awards a gleaming golden peanut-shaped trophy.' },
  { town: 'Peppermint Peaks', supporting: 'Mint distillation, cold storage, heat pumps, thermal storage & regenerative alpine funiculars.', funHook: 'Snowplough drivers hold an annual race whose rules are cheerfully disputed every single winter.' },
];

/* One World Incident → Five Content Experiences! */
export const WORLD_INCIDENTS = [
  {
    id: 'inc-bnf-turbine-01',
    title: 'The Stopped Wind Turbine of Banoffee Ridge',
    townId: 'banoffee-valley',
    townName: 'Banoffee Valley',
    relatedTowns: ['Peanut Butter Falls', 'Nougat Node'],
    status: 'active',
    cause: 'Unexpected harmonic wobble in the ridge rotor slowed morning orchard irrigation.',
    impacts: {
      energy: '−14% local wind reserve for 6 hours',
      economy: 'Chilled cream dispatch delayed 40 minutes',
      politics: 'Bosses propose central repair levies; Rebels ask for open local workshop bids',
    },
    formats: {
      anecdote: 'FREE · Funny morning report: 3 mechanics, 2 farmers & 1 confused goat offer 6 explanations.',
      duo: '75 CC · Hugo & Pippa try to tune the blades and accidentally invent a giant valley breeze-horn.',
      spark: '75 CC · Bosses & Rebels spar over maintenance funding and transparent workshop tenders.',
      airwaves: '100 CC · Full 16-scene cinematic story uncovering what rattled the ridge overnight.',
      mystery: '150 CC · 3-stage branching investigation — pick the right specialist to restore power!',
    },
  },
  {
    id: 'inc-cc-caramel-barrel-02',
    title: 'The Missing Caramel Shipment at Lock Four',
    townId: 'caramel-cove',
    townName: 'Caramel Cove',
    relatedTowns: ['Brownie Crossroads', 'Éclair Square'],
    status: 'open',
    cause: 'Barge manifest discrepancy during the morning tide shift delayed four oak barrels.',
    impacts: {
      energy: 'Normal canal flow & lockside turbine recovery',
      economy: 'Brownie Crossroads sea-salt line waiting on barrel #3',
      politics: 'Sparks harbour-toll transparency check at the public ledger board',
    },
    formats: {
      anecdote: 'FREE · Barrel #3 found humming peacefully behind Mrs. Petalworth’s sugar lilies.',
      duo: '75 CC · Pipkin & Bella race the tide to deliver a replacement consignment.',
      spark: '75 CC · Harbour patrol & open-ledger merchants debate toll-gate inspections.',
      airwaves: '100 CC · Complete coastal mystery tracking every signature from Lock One to Fourteen.',
      mystery: '150 CC · Question three quay witnesses across 3 stages without upsetting the Lock Two swan!',
    },
  },
  {
    id: 'inc-brw-tasting-03',
    title: 'The Great Chocolate Tasting Allowance Debate',
    townId: 'brownie-crossroads',
    townName: 'Brownie Crossroads',
    relatedTowns: ['Éclair Square', 'Cocoa Canyon'],
    status: 'debated',
    cause: 'Factory workers requested a daily warm-chocolate tasting break during long tempering shifts.',
    impacts: {
      energy: 'Zero power disruption — steady thermal recovery',
      economy: 'Micro-debate over 0.4% sample batch allocation',
      politics: '4-day Commonwealth Assembly showdown between Treasury & Rebels',
    },
    formats: {
      anecdote: 'FREE · Sir Goldwhistle arrives with a pocket calculator to weigh one square of fudge.',
      duo: '75 CC · Two apprentices smuggle “quality assurance samples” for the whole block.',
      spark: '75 CC · Full 12-scene council clash: perk, right, or taxable benefit?',
      airwaves: '100 CC · Emotional 16-scene factory story highlighting craft, dignity & laughter.',
      mystery: '150 CC · Broker a fair 10/10 compromise acceptable to workers, merchants & Treasury!',
    },
  },
];

export const MYSTERY_BRANCHING_RULES = {
  stages: '3 stages × 3 meaningful choices (27 possible sequences via shared state — no 27 separate full scripts!)',
  antiGamingRule: 'The best / neutral / worst outcome must NEVER stay fixed on A, B, or C — it shifts with actual evidence & character suitability.',
  pricingRule: '150 Cocoa Coins upfront — clearly disclose everything included inside the ticket before purchase (zero surprise pop-up charges!).',
};

export const SOLO_RELEASE_RHYTHM = [
  { product: 'Town Anecdotes', price: 'FREE', approach: 'Reusable daily templates & short scenes', rhythm: 'Daily' },
  { product: 'Town Duos', price: '75 CC', approach: 'Character-driven 12-scene stories', rhythm: 'Weekly' },
  { product: 'Town Sparks', price: '75 CC', approach: '1 political clash · 12 scenes + poster', rhythm: 'Weekly' },
  { product: 'Town Airwaves', price: '100 CC', approach: 'Flagship 12–16 scene cinematic episodes', rhythm: 'Every 1–2 weeks' },
  { product: 'Town Mysteries', price: '150 CC', approach: 'Structured 3×3×3 branching investigations', rhythm: 'Every 1–2 weeks' },
];


/* Canonical 400-Year Chocolate Chronology (CY 001–1200) */
export const CONFECTION_YEAR_TIMELINE = [
  { period: 'CY 001–400', era: 'The Raw Bean Era', identity: 'First settlements discover wild cacao, fruits, nuts, sweet cane, mint & herbs separately.' },
  { period: 'CY 401–800', era: 'The Golden Harvest Era', identity: 'Settlements flourish into ten distinct towns, mastering their unique harvests, crafts, and local trade — realizing how extraordinary they become together.' },
  { period: 'CY 801–1200', era: 'The Chocolate Era (Now: CY 801)', identity: 'The United Commonwealth and the Rise of the Rebel Movement: all ten towns enter CY 801 united under the Bosses Clan administration (10/10 Assembly seats). A peaceful grassroots Rebel reform movement begins forming in Caramel Cove & Brownie Crossroads — seeking open ledgers, fair shares & lower tolls, while elected Town Heads still govern both towns.' },
];
