/* ============================================================
   TOFFEETOWNS · content/transport-matrix.js
   Canonical 10-Town Transport Matrix & Bosses-vs-Rebels Engine
   Single source of truth for ChocoBrook / Commonwealth world lore:
   - Terrain, inter-town links, in-town transport, local tram status
   - Zero-pollution conflict over space, sunlight, noise & footsteps
   - Cross-town crossover hooks (no cartoon villains!)
   ============================================================ */

export const COMMONWEALTH_MATERIALS_BIBLE = {
  lockLine: 'Timber, Brass, Copper, Cacao Fibre, Canvas, Stone, Glass — No Steel, No Petrol, No Plastic.',
  headline: 'Master Craftsmen — Not Primitive, Just Zero-Smog',
  rationale: 'Steel requires roaring coal furnaces, smoke, heavy mining, and pollution — all banned across the Commonwealth. Instead, ChocoBrook perfected seven warm, repairable, natural materials crafted in clean town workshops.',
  materials: [
    {
      num: '01',
      id: 'timber-laminate',
      icon: '🪵',
      name: 'Timber Laminate',
      source: 'Orchard wood · Timber Workshop speciality',
      detail: 'Thin wood layers glued with cacao-butter resin and pressed curved. Strong like plywood, light, and easily repaired.',
      uses: 'Tram bodies, aircraft frames, glider wings, arched bridges, and passenger coaches.',
    },
    {
      num: '02',
      id: 'brass-copper',
      icon: '🎺',
      name: 'Brass & Copper',
      source: 'Small clean foundries · husk-spirit burners (no coal smoke)',
      detail: 'Never steel — brass for precision hardware and instruments, pure copper for hydro-electric wires fed by river turbines.',
      uses: 'Sight-glass tanks, trumpets, clocktower gears, tram bells, aircraft fittings, and power lines.',
    },
    {
      num: '03',
      id: 'cacao-fibre',
      icon: '🍫',
      name: 'Cacao Fibre Composite',
      source: 'Cacao husk fibre + seed resin + woven canvas',
      detail: 'Pressed into a tough, featherlight, waterproof shell that carries a faint, lovely scent of warm chocolate.',
      uses: 'Aircraft noses, tram roofs, balloon gondolas, and protective pilot helmets.',
    },
    {
      num: '04',
      id: 'canvas-wicker-leather',
      icon: '🧵',
      name: 'Canvas, Wicker & Leather',
      source: 'Local looms, basketmakers & town workshops',
      detail: 'Breathable, flexible, natural, and endlessly mendable without a single scrap of plastic or synthetic fabric.',
      uses: 'Painted aircraft wings over timber ribs, balloon envelopes, wicker tram seats, and leather harnesses.',
    },
    {
      num: '05',
      id: 'stone-ceramic-glass',
      icon: '🪨',
      name: 'Stone, Ceramic & Glass',
      source: 'Valley quarries, kilns & glassworks',
      detail: 'Built to endure for centuries — cool in summer, warm in winter, and completely clean from quarry to finished hall.',
      uses: 'Town halls, clinics, schools, greenhouse roofs, sight-glass tanks, ceramic line insulators, and burner tiles.',
    },
  ],
  blueprints: [
    {
      id: 'aircraft',
      icon: '🛩️',
      title: 'Propeller Aircraft Anatomy (Zero Steel · Zero Jet Fuel)',
      summary: 'Light enough to climb mountain gusts, strong enough for a squadron, and painted in vivid colours across stretched canvas.',
      parts: [
        'Timber laminate frame & curved wing ribs',
        'Colour-painted stretched canvas wings',
        'Brass engine fittings & sight-glass fuel tank',
        'Waterproof cacao-fibre composite nose shell',
        'Clear golden seed-and-cacao-butter spirit fuel',
      ],
    },
    {
      id: 'tram',
      icon: '🚋',
      title: 'Hydro-Electric Tram Anatomy (Zero Steel Rails · Zero Smog)',
      summary: 'Whisper-quiet neighbourhood loops gliding along brass-capped timber rails, maintained right in the town Timber Workshop.',
      parts: [
        'Curved timber laminate body & cacao-fibre roof',
        'Brass-and-copper electric motor from river turbines',
        'Stone track bed with brass-capped timber rails',
        'Ceramic insulators along slim copper overhead lines',
        'Woven wicker & leather bench seats with brass bell',
      ],
    },
  ],
};

export const CLEAN_ENERGY_STANDARD = {
  doctrine: 'Early-modern analog engineering & clean-burning renewable power — low particulate emissions, zero industrial coal smog, zero petroleum drums, zero modern highways or plastic, no oil lanterns, and clear blue-green water everywhere. (Cacao-husk briquettes and seed-spirit burn cleanly as renewable fuels rather than claiming literally zero combustion.)',
  systems: [
    { id: 'rail', label: 'Narrow-Gauge Steam Rail', power: 'Compressed cacao-husk briquettes or geothermal steam (thin white vapor wisps only, never black smoke).' },
    { id: 'water', label: 'Harbor & River Craft', power: 'Wind sails, wooden oars, and cacao-butter / seed-spirit or hydro-wound flywheel paddle boats.' },
    { id: 'air', label: 'Aircraft & Balloons', power: 'Clear golden seed-and-cacao-butter spirit in brass sight-glass tanks; geothermal or husk-spirit burners for balloons.' },
    { id: 'lifts', label: 'Lifts & Town Transit', power: 'Falling-water counterweights, brass clockwork gears, and hydro-electric copper wire for station lamps, signals, and telegraphs.' },
    { id: 'trams', label: 'Local Trams', power: 'Clean river-driven hydro-electric power via slim brass-and-copper overhead wires or low-profile insulated rail grooves, paired with small onboard brass flywheel reserves for gentle grades.' },
  ],
};

export const COMMONWEALTH_TRANSPORT_TIERS = [
  {
    tier: 1,
    id: 'brass-spine',
    name: 'Inter-Town Narrow-Gauge Steam Rail (The Brass Spine)',
    summary: 'Connects inland towns through stone viaducts, timber trestles, and mountain tunnels on one shared gauge, converging at Nougat Node and linking directly to Éclair Square. Carries mailbags, cacao freight, and passenger coaches.',
  },
  {
    tier: 2,
    id: 'waterway',
    name: 'Coastal & River Waterway Network',
    summary: 'Connects bays, coves, and valley rivers using lateen sailboats, clean-burning packet ferries, and flat-bottomed timber cargo barges.',
  },
  {
    tier: 3,
    id: 'skyway',
    name: 'Air Post & High-Altitude Skyway',
    summary: 'Small timber-and-canvas propeller mail planes (urgent capital dispatches, medical drops, explorer hops) and hot-air observation balloons (weather checks, festivals, scenic valley-to-peak drifts).',
  },
  {
    tier: 4,
    id: 'lifts-gorges',
    name: 'Vertical Lifts & Gorge Crossings (No Modern Elevators)',
    summary: 'Steep towns use water-counterweight stone cable hoists, cog-wheel inclines, arched stone viaducts, and timber/rope footbridges.',
  },
  {
    tier: 5,
    id: 'last-mile',
    name: 'Local Last-Mile Town Transport',
    summary: 'Cobblestone lanes, wooden plank walkways, pack ponies & hand-drawn timber carts, pedal bicycles (in flat towns only), and foot trails—keeping towns cozy, walkable, and quiet.',
  },
  {
    tier: 6,
    id: 'hydro-tram',
    name: 'Local Hydro-Electric Tram Network (In-Town Loop Service)',
    summary: 'Compact timber-and-brass electric trams running on quiet narrow street rails (or elevated glass-roofed loops like Cocoa Canyon) — replaces cars, buses, trucks, and heavy road machinery entirely.',
    howItRuns: 'River water turns concealed brass turbines below the town weir to generate steady hydro-electricity. Power travels through slim copper lines (or recessed brass groove strips) to a quiet rooftop pantograph on each tram. Braking downhill winds a small bronze flywheel beneath the floorboards that helps nudge the car back up the next gentle rise. Each tram carries warm electric headlamps and interior bulbs (no oil lanterns), a brass warning bell, and open-air wooden bench windows.',
    activeTowns: ['eclair-square', 'nougat-node', 'brownie-crossroads', 'cocoa-canyon'],
    optionalTowns: ['banoffee-valley'],
    nonTramTowns: ['pistachio-pines', 'caramel-cove', 'butterscotch-bay', 'peppermint-peaks', 'peanut-butter-falls'],
  },
];

export const COMMONWEALTH_TRANSPORT_DYNAMIC = {
  principle: 'Zero-pollution, retro-analog Commonwealth — conflicts are about space, noise, sunlight, footsteps, and who shapes the neighborhood (never oil smoke or ugly factories).',
  sides: {
    bosses: {
      name: 'The Bosses',
      who: 'Town Hall, Guild Builders & Freight Chiefs',
      wants: 'Faster market runs, uniform Commonwealth prestige, bigger harvest deliveries, and neat brass timetables.',
      motto: 'If the capital has a loop, why are we still pushing handcarts?',
    },
    rebels: {
      name: 'The Rebels',
      who: 'Lower-Quarter Families, Artisans & Nature Stewards',
      wants: 'Protect homes, steps, canals, gardens, and quiet daily life at the bottom of town.',
      motto: 'Your track saves you ten minutes up top and spoils our front porch forever.',
    },
  },
  crossoverRule: 'A surveyor from Nougat Node or an engineer proud of Cocoa Canyon’s elevated Glass Train Loop can visit a non-tram town to "fix" their transport—only to get humbled by the terrain and the locals.',
};

export const TOWN_TRANSPORT_MATRIX = [
  {
    order: 1,
    townId: 'eclair-square',
    altIds: ['eclairs-square'],
    townName: 'Éclair Square',
    tag: 'Capital',
    terrain: 'Grand riverfront capital',
    interTownLinks: 'Main Rail Station, River Quay barges',
    inTownTransport: 'Horse carriages, stone promenades, lakeside paths',
    localTram: 'yes',
    localTramLabel: 'Yes — gentle hydro-electric street loop',
    conflict: null,
  },
  {
    order: 2,
    townId: 'nougat-node',
    altIds: [],
    townName: 'Nougat Node',
    tag: 'Junction',
    terrain: 'Lush orchard junction',
    interTownLinks: 'Central Rail Hub (Rail Station, Freight Depot)',
    inTownTransport: 'Workshop Winch incline hoist, cobblestone lanes, pond walks',
    localTram: 'yes',
    localTramLabel: 'Yes — station-to-centre hydro-electric loop',
    conflict: null,
  },
  {
    order: 3,
    townId: 'brownie-crossroads',
    altIds: [],
    townName: 'Brownie Crossroads',
    tag: 'Crossroads',
    terrain: 'Cool foothill crossroads',
    interTownLinks: 'Rail Station + Wagon Exchange caravan hub',
    inTownTransport: 'Covered wagons, handcarts, riverside footbridges',
    localTram: 'yes',
    localTramLabel: 'Yes — flat hearth-to-station electric tram',
    conflict: null,
  },
  {
    order: 4,
    townId: 'cocoa-canyon',
    altIds: [],
    townName: 'Cocoa Canyon',
    tag: 'Roasting Ridge',
    terrain: 'Lush forested / sandstone gorge',
    interTownLinks: 'Narrow-gauge rail spur (or River Landing boat dock)',
    inTownTransport: 'Elevated Glass Train Loop (glass-roofed electric loop tram), watermill walks, cable hoists',
    localTram: 'yes',
    localTramLabel: 'Yes — Glass Train Loop (or hill-tram on ledges)',
    conflict: null,
  },
  {
    order: 5,
    townId: 'caramel-cove',
    altIds: [],
    townName: 'Caramel Cove',
    tag: 'Canals',
    terrain: 'Winding canal & cove',
    interTownLinks: 'Harbour Office, Lockside Quay, sailboats & coastal barges',
    inTownTransport: 'Canal boats, rowboats, arched footbridges, waterside paths',
    localTram: 'no',
    localTramLabel: 'No — canals & arched bridges replace trams',
    conflict: {
      bossesPitch: 'Replace slow canal boats with raised steel-and-brick tram bridges connecting Lockside Quay to Market Bridge.',
      rebelsPushback: 'Low bridges would trap taller barges underneath, drown out the calm canal atmosphere, and drop vibration and shadows over waterside courtyards.',
      storyHook: 'Boat skippers stage a hilarious "canal gridlock" beneath the first chalk-drawn bridge line so the Mayor can’t even cross to launch the vote.',
    },
  },
  {
    order: 6,
    townId: 'butterscotch-bay',
    altIds: [],
    townName: 'Butterscotch Bay',
    tag: 'Harbor',
    terrain: 'Wide coastal harbor',
    interTownLinks: 'Goldenhook Quay, Fishermen’s Wharf, coastal sailboats',
    inTownTransport: 'Harbor skiffs, boardwalks, dock handcarts',
    localTram: 'no',
    localTramLabel: 'No — waterfront lanes & boats fit tighter',
    conflict: {
      bossesPitch: 'Lay a seaside promenade tram straight past Brinebell Market and Goldenhook Quay to speed up fish and salt hauls.',
      rebelsPushback: 'Tracks would slice right across Sandyshore Beach, disturb the shallow tide gardens, and crowd out net-menders and boatbuilders along Fishermen’s Wharf.',
      storyHook: 'Salt-harvesters and kids team up to prove a tram stops dead the first time a spring tide splashes salt into the brass track switches.',
    },
  },
  {
    order: 7,
    townId: 'banoffee-valley',
    altIds: [],
    townName: 'Banoffee Valley',
    tag: 'Airfield',
    terrain: 'Highland orchard valley',
    interTownLinks: 'Skyline Squadron prop airfield, Balloon Meadow, Mountain Road',
    inTownTransport: 'Horse carriages, stepped orchard trails, waterfall walks',
    localTram: 'optional',
    localTramLabel: 'Optional — steep valleys favor carriages + steps',
    conflict: {
      bossesPitch: 'Run a valley-to-ridge tram up toward Skyline Squadron and Balloon Meadow for pilots and orchard crates.',
      rebelsPushback: 'Orchard Terraces growers argue rails would carve through prized fruit rows and spook carriage ponies on Mountain Road.',
      storyHook: 'Pilots want the tram for lazy mornings; orchard families only agree to share the hill if the tram stops at their fruit market first.',
    },
  },
  {
    order: 8,
    townId: 'peppermint-peaks',
    altIds: [],
    townName: 'Peppermint Peaks',
    tag: 'Alpine',
    terrain: 'Snowy zigzag alpine peaks',
    interTownLinks: 'Peppermint Express tunnel rail, Pass Road, Seasonal Landing Shelf',
    inTownTransport: 'Zigzag snow stairs, wooden sleds, counterweight lifts',
    localTram: 'no',
    localTramLabel: 'No — zigzag stone steps & sleds fit alpine terrain',
    conflict: {
      bossesPitch: 'Extend the Peppermint Express rail straight up into town on steep switchbacks.',
      rebelsPushback: 'Carving wider ledges risks snow-slips over lower cottages, ruins the zigzag sledding lanes, and scares off winter hillside wildlife.',
      storyHook: 'A test trolley slides halfway back down the frosted curve on launch day, turning the Bosses’ ribbon-cutting into a comedy sled race.',
    },
  },
  {
    order: 9,
    townId: 'pistachio-pines',
    altIds: [],
    townName: 'Pistachio Pines',
    tag: 'Hillside',
    terrain: 'Lakeside hillside steps',
    interTownLinks: 'Caravan Yard horse wagons, small lake sailboats',
    inTownTransport: 'Stepped stone walkways, Waterfall Walk, rowboats',
    localTram: 'no',
    localTramLabel: 'No — pure stepped hillside walking town',
    conflict: {
      bossesPitch: 'Build a grand zig-zagging stone tram viaduct linking the hillside homes to the lakeside yard.',
      rebelsPushback: 'Massive pillars would block sunlight and crush the terraced walking steps, backyard plots, and lakeside shoreline paths that make the town livable.',
      storyHook: 'A loud town-hall showdown where the Rebels measure shadows across every porch—and secretly reroute the Bosses’ surveying pegs overnight.',
    },
  },
  {
    order: 10,
    townId: 'peanut-butter-falls',
    altIds: [],
    townName: 'Peanut Butter Falls',
    tag: 'Waterfalls',
    terrain: 'Tiered waterfall highlands',
    interTownLinks: 'Riverside Dock & River Landing riverboats/sailboats',
    inTownTransport: 'Arched waterfall bridges, Riverside Walk, stepped terraces',
    localTram: 'no',
    localTramLabel: 'No — multi-tier waterfalls & steps fit best',
    conflict: {
      bossesPitch: 'Span the gorge with a high electric tram trestle linking the upper terraces straight to Riverside Dock.',
      rebelsPushback: 'Heavy arches would drown the waterfall’s spray and echo, rattle timber footbridges, and turn the serene river landing into a crowded rail platform.',
      storyHook: 'The waterfall mist keeps tripping the prototype’s brass contact clips, forcing both clans to argue in soaked coats on the bridge.',
    },
  },
];

export function getTownTransport(townId) {
  if (!townId) return null;
  const key = String(townId).toLowerCase();
  return (
    TOWN_TRANSPORT_MATRIX.find(
      (t) => t.townId === key || t.altIds.includes(key)
    ) || null
  );
}

export function getTramTowns() {
  return TOWN_TRANSPORT_MATRIX.filter((t) => t.localTram === 'yes');
}

export function getNonTramTowns() {
  return TOWN_TRANSPORT_MATRIX.filter((t) => t.localTram !== 'yes');
}

export function getTransportConflicts() {
  return TOWN_TRANSPORT_MATRIX.filter((t) => Boolean(t.conflict));
}

export function getTransportTier(id) {
  if (!id) return null;
  const key = String(id).toLowerCase();
  return COMMONWEALTH_TRANSPORT_TIERS.find((t) => t.id === key || String(t.tier) === key) || null;
}

