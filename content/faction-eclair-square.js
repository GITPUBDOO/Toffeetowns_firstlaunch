/* ============================================================
   TOFFEETOWNS · content/faction-eclair-square.js
   Pure data for Éclair Square political comedy files inside
   Town Faction (75 Cocoa Coins each).
   Terminology aligned strictly to Commonwealth of ChocoBrook
   (Ganache Grove → Cocoa Canyon).
   Ready to move 1-to-1 into Firestore:
     apps/toffeetowns/faction/{fileId}
   ============================================================ */

export const FACTION_TAGLINES = [
  'Big speeches. Tiny town problem.',
  'Big speeches. Bigger biscuits.',
  'Serious debates. Silly little details.',
  'All rise for the matter of missing muffins.',
];

export function getFactionTagline(index) {
  if (typeof index === 'number') return FACTION_TAGLINES[index % FACTION_TAGLINES.length];
  const day = Math.floor(Date.now() / 86400000);
  return FACTION_TAGLINES[day % FACTION_TAGLINES.length];
}

const BASE_CLAUSES = [
  { id: 'c1', topic: 'Clause 1 · Night Streetlamp Power', bosses: 'Dim grid at 9 PM sharp', rebels: 'Keep electric lamps on till 11 PM' },
  { id: 'c2', topic: 'Clause 2 · Supply Lane Priority', bosses: 'Fast lane for capital carts only', rebels: 'Equal turn for all town traders' },
  { id: 'c3', topic: 'Clause 3 · Official Stamp Rule', bosses: 'Bosses Clan co-signs every note', rebels: 'Add one Citizen Scout seal' },
];

function makeScenes(title, beats) {
  return beats.map((text, idx) => ({
    num: idx + 1,
    title: `Scene ${String(idx + 1).padStart(2, '0')} · ${idx % 2 === 0 ? 'Bosses Desk' : 'Rebel Crack'}`,
    text,
  }));
}

export const CARAMEL_COVE_COUNCIL_CAPERS = {
  id: 'caramel-cove-council-capers',
  townName: 'Caramel Cove',
  title: 'THE CARAMEL COVE COUNCIL CAPERS',
  hook: 'Funny debates and town affairs from Caramel Cove — big speeches, bigger biscuits, and seven delightfully silly moments inside the sunny town square!',
  image: '/images/toffeetowns/commonwealth/caramel-cove.webp',
  altImage: '/images/toffeetowns/commonwealth/world-dossier-politics.jpg',
  sceneCountLabel: '7 illustrated scenes · 50 Cocoa Coins',
  ctaLabel: 'Unlock the collection →',
  clauses: [
    { id: 'cc1', topic: 'Motion 1 · Biscuit Tray Size', bosses: 'Two biscuits per speech max', rebels: 'Unlimited biscuits for listeners' },
    { id: 'cc2', topic: 'Motion 2 · Canal Duck Crossing', bosses: 'Honk once at dawn only', rebels: 'Full brass salute every parade' },
    { id: 'cc3', topic: 'Motion 3 · Bell-Tower Volume', bosses: 'Polite chime after 8 PM', rebels: 'Cheerful echo till curfew' },
  ],
  scenes: [
    { num: 1, title: 'Scene 01 · All Rise for Missing Muffins', text: 'Governess Caramelia Salt taps the brass gavel thrice—only to discover someone replaced the meeting agenda with Baker Bramble Mortimer’s blueberry muffin order.' },
    { num: 2, title: 'Scene 02 · Sir Goldwhistle’s Calculator Jam', text: 'Visiting auditor Sir Goldwhistle announces a serious tally of spare spoons, clicks his pocket calculator twice, and gets “88888” after pressing every button at once.' },
    { num: 3, title: 'Scene 03 · The Great Biscuit Compromise', text: 'Council tempers flare over whether ginger snaps count as official snacks—until Captain Winston quietly slides a warm plate across the oak table and wins unanimous applause.' },
    { num: 4, title: 'Scene 04 · Sheriff Sterling’s Duck Patrol', text: 'Mid-speech, seven harbour ducks march straight through the open council doors in neat single file. Sheriff Sterling stands at full salute until the last duck exits.' },
    { num: 5, title: 'Scene 05 · The Rotary Phone Interruption', text: 'The brass hall phone rings right during the climax of a grand tax speech. It turns out to be Cocoa Canyon asking if Caramel Cove has extra cinnamon sticks.' },
    { num: 6, title: 'Scene 06 · Julie Frost’s Front-Page Doodle', text: 'Gazette reporter Julie Frost interviews both sides—and prints their funniest quotes right beside Baker Bramble Mortimer’s margin doodle of a duck wearing the Mayor’s hat.' },
    { num: 7, title: 'Scene 07 · Unanimous Adjournment!', text: 'With zero actual emergencies solved and twelve warm biscuits eaten, the council declares the session a roaring success and agrees to meet again next Tuesday!' },
  ],
};

export const ECLAIR_SQUARE_FACTIONS = [
  {
    id: 'inspection-day-disaster',
    townName: 'Éclair Square',
    title: 'The Inspection Day Disaster',
    hook: 'The Bosses Clan announces a grand inspection to prove Éclair Square still controls all of the Commonwealth of ChocoBrook. But tiny rebel-made mix-ups keep exposing how badly the bosses understand the distant towns they claim to rule.',
    image: '/images/toffeetowns/commonwealth/eclairs-square.webp',
    altImage: '/images/toffeetowns/commonwealth/world-dossier-politics.jpg',
    clauses: BASE_CLAUSES,
    scenes: makeScenes('Inspection Day', [
      'High Mayor Pompelmoose polishes twelve golden spyglasses to inspect every distant corner of the Commonwealth.',
      'Mastermind Whiskerton spots that the official checklist accidentally calls Caramel Cove’s steamers “flat land-sleds.”',
      'Overconfident guards march into the capital courtyard waving the wrong harbour tide chart.',
      'The Town Reporter photographs both sides smiling—and accidentally captures the cinnamon ribbon pinned to a crate of rebel jokes.',
      'Officials demand proof that Cocoa Canyon obeys every rule—ignoring how far away the dense canopy lies.',
      'A visiting Banoffee Valley pilot drops a breezy note apologising for “slight wind confusion.”',
      'The inspector trips over three brass stamps stamped “APPROVED” upside down.',
      'Market vendors bite their cheeks to keep from laughing out loud behind warm pastry trays.',
      'Guards spend forty minutes questioning a polite duck that walked past the ledger desk.',
      'Pompelmoose declares the inspection a total triumph—while holding his chart sideways.',
      'Word crackles across the canal radio relays toward Caramel Cove before sunset.',
      'Éclair Square still holds the crown, yet every town smiles a little braver tonight!',
    ]),
  },
  {
    id: 'wrong-flag-capital-gate',
    townName: 'Éclair Square',
    title: 'The Wrong Flag at the Capital Gate',
    hook: 'On the morning of a major Bosses Clan ceremony, the capital gate displays the wrong Commonwealth flag. The Bosses panic over who planted it, while the Rebels use the confusion to quietly pass a message toward Caramel Cove.',
    image: '/images/toffeetowns/commonwealth/world-dossier-politics.jpg',
    altImage: '/images/toffeetowns/commonwealth/eclairs-square.webp',
    clauses: BASE_CLAUSES,
    scenes: makeScenes('Wrong Flag', [
      'At dawn, brass trumpets shine outside Éclair Square’s proud gilded gate.',
      'Instead of the royal Bosses crest, a cheerful crooked radio-tower banner flutters high above.',
      'Three officials immediately blame the breeze, the pigeons, and each other.',
      'Guards run in circles hunting for a mysterious ladder that nobody remembers carrying.',
      'While every eye stares upward, Mastermind Whiskerton quietly slips a folded rebuttal into the Caramel Cove press bag.',
      'Fisherman Whimsley calmly reminds the arguing clerks that blue silk and green pine needles match quite nicely.',
      'The gatekeeper checks six secret rules and discovers no law covers “funny flags.”',
      'High Mayor Pompelmoose demands the banner be folded neatly—not torn—in case of embarrassment.',
      'A passing Banoffee glider dips its wings politely toward the unexpected flag.',
      'By noon, two hundred sketches of the wrong flag circulate across the pastry square.',
      'The real message reaches the distant tide-locks of Caramel Cove right on schedule.',
      'The Bosses seal the gate twice as tightly—still clueless about how the wind winked back!',
    ]),
  },
  {
    id: 'sweet-tax-trouble',
    townName: 'Éclair Square',
    title: 'The Sweet Tax Trouble',
    hook: 'Éclair Square raises a silly new “sweet tax” on caramel, cocoa, light bulbs, and propeller parts. The rule is meant to weaken the distant towns, but it accidentally unites traders, pilots, and forest rebels in laughing resistance.',
    image: '/images/toffeetowns/commonwealth/world-dossier-trade.jpg',
    altImage: '/images/toffeetowns/commonwealth/eclairs-square.webp',
    clauses: BASE_CLAUSES,
    scenes: makeScenes('Sweet Tax', [
      'A brand-new wax scroll announces a shiny coin fee on every spoonful of sugar.',
      'Traders in Caramel Cove count their bulb watts one hilarious click at a time.',
      'Pilots in Banoffee Valley joke that spare cloth patches now cost more than lunch.',
      'Even Cocoa Canyon’s distant forest lookouts burst out laughing at the royal ledger.',
      'The Town Reporter asks the tax clerk whether smiling near a bakery counts as a taxable sweet—and writes down the panicked pause.',
      'The clerk flips frantically through four thick books before turning bright pink.',
      'Mastermind Whiskerton prints a polite rhyme comparing royal taxes to soggy éclairs—right beside the Mayor’s serious response.',
      'Shopkeepers line up politely to pay in stacks of tiny exact copper coins.',
      'Counting takes so long that the capital office forgets to lock the evening parcel chute.',
      'For the first time in years, traders, pilots, and rebels trade cheerful nods.',
      'The Bosses Clan realizes heavy rules cannot outsmart a province that laughs together.',
      'By sunrise, the “sweet tax” ledger needs two extra wheels just to roll down the hall!',
    ]),
  },
  {
    id: 'bosses-perfect-parade',
    townName: 'Éclair Square',
    title: 'The Bosses’ Perfect Parade Problem',
    hook: 'The Bosses stage a massive parade to show strength over the Commonwealth of ChocoBrook. Everything looks perfect until harmless little town symbols keep appearing along the route, reminding everyone that control is not the same as loyalty.',
    image: '/images/toffeetowns/commonwealth/eclairs-square.webp',
    altImage: '/images/toffeetowns/commonwealth/world-dossier-cloudmap.jpg',
    clauses: BASE_CLAUSES,
    scenes: makeScenes('Perfect Parade', [
      'Velvet banners stretch along every sunlit balcony of Éclair Square.',
      'Guards measure boot-step spacing with tiny golden rulers before the drums roll.',
      'Suddenly, a row of paper canal boats appears neatly along the fountain rim.',
      'Officials frown—nobody gave permission for Caramel Cove souvenirs on parade day!',
      'Two blocks later, a miniature paper glider glides cleanly over the brass band.',
      'Even the bakery awnings sport cheeky green pine sprigs tied with tidy twine.',
      'Fisherman Whimsley chuckles quietly from the balcony that nobody remembered to ban folded paper.',
      'Guards march stiffer than toasted baguettes trying not to look sideways.',
      'High Mayor Pompelmoose waves majestically while dodging confetti shaped like compasses.',
      'Children cheer louder for the tiny drifting symbols than for the gilded carriage.',
      'The Town Reporter sums up both speeches in one cheeky headline: “Power can close a gate, never a smile.”',
      'The parade finishes on time—and the whole Commonwealth talks about the paper boats for weeks!',
    ]),
  },
  {
    id: 'whisper-under-big-bell',
    townName: 'Éclair Square',
    title: 'The Whisper Under the Big Bell',
    hook: 'A rebel whisper network starts spreading jokes and clues beneath Éclair Square’s giant capital bell. The Bosses search for a dangerous rebel commander, but the “network” may be children, vendors, and messengers repeating one clever rhyme.',
    image: '/images/toffeetowns/commonwealth/world-dossier-politics.jpg',
    altImage: '/images/toffeetowns/commonwealth/caramel-cove.webp',
    clauses: BASE_CLAUSES,
    scenes: makeScenes('Big Bell Whisper', [
      'Every afternoon at three chimes, a soft playful rhyme echoes below the great brass bell.',
      'Officials panic, convinced a shadowy commander is hiding behind the clock gears.',
      'Six guards climb ninety spiral steps carrying giant velvet ear-trumpets.',
      'All they discover is a breezy pigeon and a crumpled pastry napkin.',
      'Meanwhile, the Town Reporter hears three bakers trading the rhyme beside the roasted-chestnut cart and interviews them both.',
      'The poem hides zero secrets—just a cheeky clue about tomorrow’s delayed canal steamer.',
      'Even a royal guard accidentally hums the tune while tuning his pocket radio.',
      'Mastermind Whiskerton grins across the square as Pompelmoose demands a formal report on “suspicious humming.”',
      'Messengers heading toward distant Cocoa Canyon carry the rhyme right in their hats.',
      'The Bosses draft a ban on whistling near bells—making everyone whistle twice as loud.',
      'No rebel commander ever steps forward, because the whole square is in on the joke.',
      'At sunset the big bell chimes once more, sounding suspiciously cheerful!',
    ]),
  },
  {
    id: 'map-room-miscount',
    townName: 'Éclair Square',
    title: 'The Map Room Miscount',
    hook: 'The Bosses gather in the capital map room to count which towns are truly under their control. Cocoa Canyon remains stubbornly unticked, and strange reports from distant Caramel Cove and Banoffee Valley make the bosses argue themselves into chaos.',
    image: '/images/toffeetowns/commonwealth/world-dossier-cloudmap.jpg',
    altImage: '/images/toffeetowns/commonwealth/world-dossier-politics.jpg',
    clauses: BASE_CLAUSES,
    scenes: makeScenes('Map Room Miscount', [
      'A massive wooden map covers the grand oak table inside Éclair Square’s guarded hall.',
      'High Mayor Pompelmoose drops glossy gold pins proudly on the capital tower.',
      'Then comes the awkward silence: Cocoa Canyon has zero gold pins and zero returned letters.',
      '“Maybe the courier took the scenic trail?” one nervous clerk suggests.',
      'A Banoffee Valley balloon report arrives claiming the wind keeps blowing pins sideways.',
      'Next, Caramel Cove files a polite note about “unexpected tide enthusiasm.”',
      'Two senior officials argue fiercely over whether contested towns count as half a pin.',
      'Someone bumps the table, sending three pins tumbling straight under the carpet.',
      'Mastermind Whiskerton counts calmly from across the hall how fast proud speeches trip over silly details.',
      'The Town Reporter sketches the entire four-hour debate and publishes both sides’ finest quotes side by side!',
      'The map room closes at midnight with four different totals written on the chalkboard.',
      'Éclair Square still calls itself master of the map—while the distant towns write their own chapters!',
    ]),
  },
];

