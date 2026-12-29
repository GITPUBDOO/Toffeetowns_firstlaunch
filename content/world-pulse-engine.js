/* ============================================================
   TOFFEETOWNS · content/world-pulse-engine.js
   Shared deterministic 3-edition daily world loop.
   Every screen derives markets, ingredients, freight, factory,
   taxes, council politics, gossip and story sparks from the
   same local date + published edition seed.
   ============================================================ */
import { CONFECTION_YEAR, getToffeeMonth } from './calendar';

export const PULSE_EDITIONS = [
  { id: 'morning', slot: 0, label: '06:00 · Morning Bell', icon: '🌅', note: 'Harvest tallies, opening ingredient rates and the first dispatch.' },
  { id: 'noon', slot: 1, label: '13:00 · Noon Bazaar', icon: '☀️', note: 'Busy buying, freight handoffs and the day’s factory blend.' },
  { id: 'evening', slot: 2, label: '20:00 · Evening Ledger', icon: '🌙', note: 'Closing prices, shift notes and council decisions.' },
];

export const COMMODITIES = [
  { id: 'cacao', name: 'Criollo Cacao', unit: 'per sack', base: 64, origin: 'Cocoa Canyon', icon: '🍫', drivers: ['The fermentation yard cleared its morning quality checks.', 'A clean-steam freight slot kept the dry-bean lot moving.', 'The latest roast sample earned a careful quality premium.'] },
  { id: 'orchard-fruit', name: 'Orchard Fruit & Citrus', unit: 'per crate', base: 19, origin: 'Banoffee Valley', icon: '🍊', drivers: ['A staggered orchard pick kept filling rooms supplied.', 'The hillside post balloon beat the rain clouds.', 'Preserve makers and chocolate kitchens shared a bright lot.'] },
  { id: 'bananas', name: 'Bananas & Soft Fruit', unit: 'per crate', base: 22, origin: 'Banoffee Valley', icon: '🍌', drivers: ['Banana and berry crates arrived for chocolate fillings.', 'Air-post handling kept delicate fruit from bruising.', 'Cool breezy sunshine brought an even ripening yield.'] },
  { id: 'cream', name: 'Fresh Cream & Butter', unit: 'per churn', base: 28, origin: 'Banoffee Valley Creameries', icon: '🧈', drivers: ['The creamery held a steady morning churn.', 'A warm-weather tart order lifted butter demand.', 'Careful cold-box handling kept the cream batch smooth.'] },
  { id: 'salt-vanilla', name: 'Sea Salt & Water-Vanilla', unit: 'per cask', base: 32, origin: 'Caramel Cove', icon: '🧂', drivers: ['Harbour cooperers sealed the flavour casks before the tide.', 'A steady canal run kept the salt dry.', 'Chocolate makers ordered a balanced finishing blend.'] },
  { id: 'caramel', name: 'Sea-Salt Caramel', unit: 'per barrel', base: 48, origin: 'Caramel Cove', icon: '🍮', drivers: ['Agile harbour loading sped the coastal delivery.', 'Lock Two’s swan held up one barrel and inspected the paperwork.', 'Éclair confectioners renewed a steady caramel lot.'] },
  { id: 'mint', name: 'Wintermint Oil', unit: 'per flask', base: 54, origin: 'Peppermint Peaks', icon: '🌿', drivers: ['A small snowy harvest keeps each flavour flask prized.', 'Cooling-mint orders rose with the warm-valley batch.', 'Pure glacial distillate earned a crisp premium.'] },
  { id: 'peanuts', name: 'Peanut Paste', unit: 'per tin', base: 26, origin: 'Peanut Butter Falls', icon: '🥜', drivers: ['Hydro-powered roasters held a clean steady pace.', 'Praline makers ordered a fresh smooth-ground lot.', 'Low turbine costs kept the filling price friendly.'] },
  { id: 'pistachios', name: 'Pistachios & Nut Paste', unit: 'per crate', base: 38, origin: 'Pistachio Pines', icon: '🌰', drivers: ['The orchard graders found an even green-kernel batch.', 'Nut paste orders rose ahead of the tempering run.', 'A careful hand-sort kept cracked shells out of the filling tins.'] },
  { id: 'chocolate', name: 'Finished Chocolate Assortments', unit: 'per case', base: 88, origin: 'Brownie Crossroads', icon: '🎁', drivers: ['The sole active plant kept its moulding line on schedule.', 'The factory guild reviewed the next shift and wage ledger.', 'Export orders rose while the second-plant debate continued.'] },
  { id: 'packing', name: 'Oak Cases & Casks', unit: 'per stack', base: 36, origin: 'Pistachio Pines', icon: '🪵', drivers: ['Coopers finished sturdy cases for the chocolate lots.', 'The sorting shed requested extra dry packing timber.', 'Shipwrights booked a measured plank delivery for export crates.'] },
];

const WORLD_LANES = [
  { from: 'Cocoa Canyon', to: 'Brownie Crossroads', cargo: 'fermented Criollo cacao', mode: 'narrow-gauge steam freight', chain: 'cacao → roast and grind' },
  { from: 'Banoffee Valley', to: 'Brownie Crossroads', cargo: 'orchard fruit and preserves', mode: 'refrigerated carriage convoy', chain: 'fruit → fillings' },
  { from: 'Banoffee Valley', to: 'Éclair Square', cargo: 'fresh cream and churned butter', mode: 'insulated dairy van', chain: 'dairy → creams and ganache' },
  { from: 'Caramel Cove', to: 'Brownie Crossroads', cargo: 'sea-salt caramel and water-vanilla', mode: 'canal barge and factory siding', chain: 'caramel → fillings and finish' },
  { from: 'Peppermint Peaks', to: 'Brownie Crossroads', cargo: 'wintermint oil and cooling crystals', mode: 'cog rail and sealed flasks', chain: 'mint → flavour and cooling' },
  { from: 'Peanut Butter Falls', to: 'Brownie Crossroads', cargo: 'smooth peanut paste', mode: 'hydro-siding freight', chain: 'nuts → praline filling' },
  { from: 'Pistachio Pines', to: 'Nougat Node', cargo: 'pistachios and oak packing cases', mode: 'forest tram and sorting rail', chain: 'nuts and packing → graded lots' },
  { from: 'Brownie Crossroads', to: 'Butterscotch Bay', cargo: 'finished chocolate assortments', mode: 'sealed clean-steam freight', chain: 'finished chocolate → ocean export' },
  { from: 'Brownie Crossroads', to: 'Caramel Cove', cargo: 'finished chocolate and empty return casks', mode: 'factory siding and harbour barge', chain: 'finished chocolate → local trade' },
  { from: 'Nougat Node', to: 'Éclair Square', cargo: 'graded ingredient parcels and stamped ledgers', mode: 'electric loop and sorting rail', chain: 'timed freight → capital market' },
];

const PUBLIC_LAUNCH_LANES = [
  { from: 'Cocoa Canyon', to: 'Caramel Cove', cargo: 'dry Criollo cacao sample sacks', mode: 'ridge rail and harbour barge', chain: 'cacao → flavour trials' },
  { from: 'Banoffee Valley', to: 'Caramel Cove', cargo: 'orchard fruit and creamery churns', mode: 'air-post and chilled quay transfer', chain: 'fruit and dairy → fillings' },
  { from: 'Caramel Cove', to: 'Cocoa Canyon', cargo: 'sea-salt caramel and water-vanilla', mode: 'coastal steamer and canyon siding', chain: 'caramel → cacao tasting lots' },
];

const PUBLIC_COUNCIL_NOTES = [
  { town: 'Caramel Cove', title: 'LOCK FEES STAY PUT', line: 'Whiskerton’s harbour delegates keep today’s small-barge toll steady while the canal ledger gets checked.' },
  { town: 'Cocoa Canyon', title: 'CACAO QUALITY GETS A FAIR HEARING', line: 'The weighing-yard guild asks that every Criollo lot receive the same clear quality check.' },
  { town: 'Banoffee Valley', title: 'ORCHARD CRATES GET A CAREFUL COUNT', line: 'Growers ask the council to count bruised fruit separately from the crates that reach the filling rooms in good shape.' },
];

const PUBLIC_HEALTH_NOTES = [
  { town: 'Caramel Cove', line: 'Harbour crews take cool-water breaks around the caramel kettle; the kettle is still not an approved drinking cup.' },
  { town: 'Cocoa Canyon', line: 'Roast-yard crews keep water pitchers outside the hot-roast lane, where even the beans prefer a little elbow room.' },
  { town: 'Banoffee Valley', line: 'Creamery teams rotate cool-box checks; “just one more taste” still needs a clean spoon and a signed note.' },
];

const TAX_MOVES = [
  { town: 'Éclair Square', change: '+0.5% export-stamp proposal', why: 'The council wants to maintain chocolate inspection scales and the capital freight exchange.', mood: 'The ledger clerks approve; the tin exporters reach for their calculators.' },
  { town: 'Caramel Cove', change: 'Lock fee held steady', why: 'Harbour delegates keep small-batch caramel and ingredient barges moving at the current toll.', mood: 'Skippers cheer; one swan asks whether it qualifies for the small-barge rate.' },
  { town: 'Brownie Crossroads', change: 'Factory overtime review', why: 'Worker delegates ask the council to match extra chocolate orders with fair shift pay.', mood: 'The whistle blows once for the meeting and twice for biscuits.' },
  { town: 'Banoffee Valley', change: 'Fresh-crate inspection rebate', why: 'A proposal would reward careful packing that protects fruit and dairy on the route.', mood: 'Orchard packers support it; the bruised banana files an objection.' },
];

const POLITICS_NOTES = [
  'Mayor Pompelmoose’s council weighs the freight ledger while Whiskerton’s Rebel delegates press for fair factory wages and harbour tolls.',
  'The Bosses ask for predictable export stamps; the Rebel towns ask that the factory shift and canal crews see the benefit too.',
  'Both benches agree that cacao quality matters. They disagree, politely and at length, over who pays for the weighing scales.',
  'The second factory remains a live debate: jobs and tax revenue on one side, freight cost and town balance on the other.',
];

const GOSSIP_NOTES = [
  { town: 'Caramel Cove', lines: ['Lock Two’s swan has filed for one ceremonial crumb per inspected barge.', 'A caramel cask arrived so neatly labelled that the customs clerk asked it to label the clerk.'] },
  { town: 'Cocoa Canyon', lines: ['One cacao bean rolled under the weighing scale and was briefly listed as senior inspector.', 'The fermentation-yard weather chart is accurate again; it had been facing the wall.'] },
  { town: 'Banoffee Valley', lines: ['A banana crate won the air-post race, then asked where to collect its medal.', 'The creamery churn ran so smoothly that the butter requested a quieter room.'] },
  { town: 'Brownie Crossroads', lines: ['The factory whistle has been asked to announce the lunch break in a less dramatic key.', 'A moulding-tray checklist gained a tick beside “do not let the sample tray lead the meeting.”'] },
  { town: 'Éclair Square', lines: ['The council clerk stamped the same chocolate invoice twice and called it a double-approved dessert.', 'A debate on export stamps ended when the sample tin was unanimously opened.'] },
  { town: 'Peppermint Peaks', lines: ['A mint flask arrived wearing a scarf; nobody can prove it was cold, but it looked prepared.', 'The funicular timetable gained a note: snowflakes travel free, but must queue politely.'] },
  { town: 'Nougat Node', lines: ['A sorting label sent the same praline parcel through the station twice; it now knows the timetable by heart.', 'The rail clerk has added “whistle is not a passenger” to the seating chart.'] },
  { town: 'Butterscotch Bay', lines: ['A chocolate export case was waved aboard before the dock inspector noticed it had no tiny captain’s hat.', 'The tide chart was right; the dockside lunch bell was simply very persuasive.'] },
  { town: 'Peanut Butter Falls', lines: ['The waterwheel kept perfect time until a peanut tried to conduct it.', 'A peanut-paste tin was weighed three times because the scale kept asking for a snack.'] },
  { town: 'Pistachio Pines', lines: ['A crate came back from inspection with a note praising its excellent corners.', 'The nut graders have settled the shell-count dispute: the empty shells refuse to testify.'] },
];

const PUBLIC_LAUNCH_TOWNS = [
  { town: 'Cocoa Canyon', titles: ['THE BEAN WHO CHECKED THE SCALE', 'THE ROAST-ROOM CHART TURNED AROUND', 'A CACAO LOT WITH VERY NEAT PAPERS'], lines: ['A cacao bean rolled beneath the sample scale and was briefly promoted to assistant inspector.', 'The roast-room chart now faces the right way; the beans have stopped asking for directions.'] },
  { town: 'Banoffee Valley', titles: ['THE BANANA WHO WON AIR-POST', 'THE BUTTER PAT ASKED FOR AN ENCORE', 'THE CRATE THAT PACKED ITSELF TWICE'], lines: ['A banana crate beat the air-post clock and asked for its own pilot badge.', 'The creamery churn held a steady rhythm; one butter pat requested an encore.'] },
  { town: 'Caramel Cove', titles: ['THE SWAN AND THE CARAMEL BARGE', 'THE CASK LABEL THAT LABELLED ITSELF', 'LOCK TWO’S SMALLEST TOLL INSPECTOR'], lines: ['Lock Two’s swan inspected a caramel barge and accepted payment in one crumb.', 'The canal crew labelled every cask clearly, including the cask labelled “labels.”'] },
];

export function detectEditionId(date = new Date()) {
  const h = date.getHours();
  if (h < 6 || h >= 20) return 'evening';
  if (h < 13) return 'morning';
  return 'noon';
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function choose(items, seed) {
  return items[seed % items.length];
}

export function getWorldPulse(date = new Date(), editionIdOverride = null) {
  const editionId = editionIdOverride || detectEditionId(date);
  const edition = PULSE_EDITIONS.find((e) => e.id === editionId) || PULSE_EDITIONS[0];
  const pulseDate = new Date(date);
  // Before the morning bell, show last night's published ledger, not a future edition.
  if (!editionIdOverride && date.getHours() < 6) pulseDate.setDate(pulseDate.getDate() - 1);
  const dayKey = `${pulseDate.getFullYear()}-${String(pulseDate.getMonth() + 1).padStart(2, '0')}-${String(pulseDate.getDate()).padStart(2, '0')}`;
  const seedBase = hashSeed(`${dayKey}:${edition.id}`);

  const marketRows = COMMODITIES.map((c, idx) => {
    const seed = hashSeed(`${seedBase}:${c.id}:${idx}`);
    const deltaPct = ((seed % 136) - 60) / 10;
    const price = Math.max(8, Math.round(c.base * (1 + deltaPct / 100)));
    const trend = deltaPct > 0.6 ? 'up' : deltaPct < -0.6 ? 'down' : 'flat';
    return { ...c, price, deltaPct, trend, driver: choose(c.drivers, seed) };
  });

  const laneSeed = hashSeed(`${seedBase}:lane`);
  const lane = choose(WORLD_LANES, laneSeed);
  const freightStates = [
    { label: 'On schedule', note: 'The handoff is on the printed timetable.' },
    { label: 'At the weigh station', note: 'Quality and crate counts are being checked before release.' },
    { label: 'Queue cleared', note: 'A short siding queue moved on after the signal changed.' },
  ];
  const freightPulse = { ...lane, ...choose(freightStates, hashSeed(`${seedBase}:freight-state`)) };

  const taxPulse = choose(TAX_MOVES, hashSeed(`${seedBase}:tax:${edition.slot}`));
  const inputIds = new Set(['cacao', 'orchard-fruit', 'bananas', 'cream', 'salt-vanilla', 'caramel', 'mint', 'peanuts', 'pistachios']);
  const inputRows = marketRows.filter((row) => inputIds.has(row.id));
  const averageInputMove = inputRows.reduce((total, row) => total + row.deltaPct, 0) / inputRows.length;
  const productionPulse = {
    town: 'Brownie Crossroads',
    plant: 'Factory #1 · sole active full-scale chocolate plant',
    line: 'Cacao check → roast and grind → blend → temper → mould → pack',
    status: averageInputMove > 2.5 ? 'Ingredient costs are running warm' : averageInputMove < -2.5 ? 'Ingredient buying has a friendly window' : 'The ingredient blend is within its usual band',
    note: averageInputMove > 2.5 ? 'The buying desk is balancing fruit, dairy, cacao and flavour lots before the next batch.' : averageInputMove < -2.5 ? 'The buying desk can secure a balanced batch while the input lots are favourable.' : 'The shift plan is steady; the guild is matching each incoming lot to the day’s chocolate run.',
    debate: 'Factory #2 remains undecided; no town has been selected.',
  };

  const politicsPulse = {
    lead: 'Mayor Pompelmoose · Éclair Square council',
    counterpart: 'Whiskerton · Rebel delegates in Brownie Crossroads and Caramel Cove',
    note: choose(POLITICS_NOTES, hashSeed(`${seedBase}:politics:${edition.slot}`)),
  };
  const gossipTown = choose(GOSSIP_NOTES, hashSeed(`${seedBase}:gossip-town`));
  const gossipPulse = { town: gossipTown.town, line: choose(gossipTown.lines, hashSeed(`${seedBase}:gossip-line:${edition.slot}`)) };
  const publicTown = choose(PUBLIC_LAUNCH_TOWNS, hashSeed(`${seedBase}:public-town`));
  const publicWhisper = {
    town: publicTown.town,
    title: publicTown.titles[edition.slot],
    line: choose(publicTown.lines, hashSeed(`${seedBase}:public-line:${edition.slot}`)),
  };
  const publicFreightPulse = {
    ...choose(PUBLIC_LAUNCH_LANES, hashSeed(`${seedBase}:public-lane`)),
    ...choose(freightStates, hashSeed(`${seedBase}:public-freight-state`)),
  };
  const publicCouncilPulse = choose(PUBLIC_COUNCIL_NOTES, hashSeed(`${seedBase}:public-council:${edition.slot}`));
  const publicHealthPulse = choose(PUBLIC_HEALTH_NOTES, hashSeed(`${seedBase}:public-health:${edition.slot}`));

  const topMover = [...marketRows].sort((a, b) => Math.abs(b.deltaPct) - Math.abs(a.deltaPct))[0];
  const storySparks = [
    `Trade: ${freightPulse.from} → ${freightPulse.to} · ${freightPulse.cargo} · ${freightPulse.label.toLowerCase()}. ${freightPulse.note}`,
    `Factory: ${productionPulse.status}. ${productionPulse.note}`,
    `Council: ${taxPulse.town} · ${taxPulse.change}. ${taxPulse.why}`,
    `Gossip: ${gossipPulse.town} · ${gossipPulse.line}`,
    `Health: ${publicHealthPulse.town} · ${publicHealthPulse.line}`,
    `Politics: ${publicCouncilPulse.town} · ${publicCouncilPulse.line}`, 
    `Market: ${topMover.name} ${topMover.deltaPct >= 0 ? '+' : ''}${topMover.deltaPct.toFixed(1)}% · ${topMover.driver}`,
  ];

  return {
    dayKey,
    dateLabel: `${pulseDate.getDate()} ${getToffeeMonth(pulseDate)}, CY ${CONFECTION_YEAR}`,
    edition,
    marketRows,
    freightPulse,
    tradePulse: freightPulse,
    productionPulse,
    taxPulse,
    politicsPulse,
    gossipPulse,
    publicWhisper,
    publicFreightPulse,
    publicCouncilPulse,
    publicHealthPulse,
    storySparks,
  };
}
