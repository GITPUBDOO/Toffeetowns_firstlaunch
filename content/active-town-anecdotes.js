/* ============================================================
   TOFFEETOWNS · content/active-town-anecdotes.js
   CURATED 3-TOWN LAUNCH ANECDOTES (STRICTLY NO POLITICS!)
   3 Launch Towns: Caramel Cove · Cocoa Canyon · Banoffee Valley
   5 Domains: Gossip · Trade · Health · Weather · Transport
   Every incident = 3 illustrated scenes using 100% verified local WebPs.
   ============================================================ */

export const ANECDOTE_TOWNS = [
  { id: 'caramel-cove', name: 'Caramel Cove', icon: '⚓', color: '#0d9488' },
  { id: 'cocoa-canyon', name: 'Cocoa Canyon', icon: '🏜️', color: '#d97706' },
  { id: 'banoffee-valley', name: 'Banoffee Valley', icon: '🎈', color: '#2563eb' },
];

export const ANECDOTE_DOMAINS = [
  { id: 'gossip', label: 'Gossip Files', icon: '💬', color: '#db2777', tagline: 'Cheeky street whispers & bakery mix-ups' },
  { id: 'trade', label: 'Trade Files', icon: '📦', color: '#d97706', tagline: 'Market crates, bargains & delivery surprises' },
  { id: 'health', label: 'Health Files', icon: '🩺', color: '#16a34a', tagline: 'Herbal kettles, morning walks & clinic comedy' },
  { id: 'weather', label: 'Weather Files', icon: '🌦️', color: '#0284c7', tagline: 'Mists, breezes, tides & balloon skies' },
  { id: 'transport', label: 'Transport Files', icon: '🚂', color: '#2563eb', tagline: 'Canal boats, steam spurs & airfield hops' },
];

export const TOWN_DOMAIN_ANECDOTES = {
  'caramel-cove': {
    gossip: {
      id: 'cc-gossip-01',
      title: 'The Hat That Walked Past the Bakery Twice',
      who: 'Pipkin Nutterby & Baker Bramble Mortimer',
      where: 'Caramel Cove · Harbour Lane',
      scenes: [
        {
          label: 'Scene 1 · The Double Take',
          image: '/images/toffeetowns/caramel-cove/confectionery-market.webp',
          caption: 'Morning rush outside the bakery awning',
          text: 'At precisely eight o’clock, half of Harbour Lane swore they saw Baker Bramble’s tall white chef hat stroll past the fountain all by itself—without Bramble underneath it! Three tea cups froze mid-air before anyone yelled “Stop that hat!”',
        },
        {
          label: 'Scene 2 · The Suspect',
          image: '/images/caramel-cove/starcast/pipkin-nutterby.webp',
          isPortrait: true,
          caption: 'Pipkin Nutterby spotted hiding behind a muffin crate',
          text: 'Pipkin Nutterby sprinted out holding a clipboard and shouting “It’s an official wind inspection!” Nobody believed him for a second—especially when a tiny pair of duck feet peeked straight out beneath the starch-white brim.',
        },
        {
          label: 'Scene 3 · The Giggle',
          image: '/images/caramel-cove/starcast/baker-bramble-mortimer.webp',
          isPortrait: true,
          caption: 'Baker Bramble awards the hat a cinnamon roll',
          text: 'Bramble laughed so hard he dropped his wooden spoon into the sugar jar, then crowned the harbour duck “Junior Muffin Inspector.” Now the whole lane buys an extra bun every morning just to watch it salute.',
        },
      ],
    },
    trade: {
      id: 'cc-trade-01',
      title: 'Three Singing Crates of Sea-Salt Caramel',
      who: 'Captain Winston Brine',
      where: 'Caramel Cove · Grand Harbour Pier',
      scenes: [
        {
          label: 'Scene 1 · The Arrival',
          image: '/images/toffeetowns/caramel-cove/grand-harbour-pier.webp',
          caption: 'Early morning cargo unloaded at Lock Two',
          text: 'When the dawn barge nudged up to Grand Harbour Pier, three stamped crates of sea-salt caramel began humming like a cheerful brass kazoo every time a wave slapped the hull. Dockhands lined up just to press their ears to the wood.',
        },
        {
          label: 'Scene 2 · The Inspection',
          image: '/images/caramel-cove/starcast/captain-winston-brine.webp',
          isPortrait: true,
          caption: 'Captain Winston checks the shipping manifest twice',
          text: 'Captain Winston Brine tapped the lid with his spyglass and announced solemnly, “Either this sugar is delighted to be home, or somebody packed a penny whistle beside the jars.” He refused to open it until every witness signed a funny guess.',
        },
        {
          label: 'Scene 3 · The Sale',
          image: '/images/toffeetowns/commonwealth/caramel-cove-canal.jpg',
          caption: 'Sold out before the second tram bell',
          text: 'Inside sat two dozen caramel jars—and one stray brass harmonica tucked in by a playful packer in Cocoa Canyon! The mystery raised bidding so fast that the entire shipment sold out before the morning tea cooled.',
        },
      ],
    },
    health: {
      id: 'cc-health-01',
      title: 'The Peppermint Kettle That Woke the Whole Pier',
      who: 'Bella Daisy & Clinic Staff',
      where: 'Caramel Cove · Medic Centre',
      scenes: [
        {
          label: 'Scene 1 · The Evening Mix-Up',
          image: '/images/toffeetowns/caramel-cove/medic-centre.webp',
          caption: 'Warm amber light at Caramel Cove’s Medic Centre',
          text: 'Someone tucked a fresh sprig of mountain peppermint into the sleepy-time chamomile jar by mistake. One steaming teapot later, the quiet evening clinic smelled so bright and zingy that even the wall clock seemed to tick faster!',
        },
        {
          label: 'Scene 2 · The Helper',
          image: '/images/caramel-cove/starcast/bella-daisy.webp',
          isPortrait: true,
          caption: 'Bella Daisy relabels every jar in crisp neat handwriting',
          text: 'Bella Daisy rushed in with color-coded labels and a grinning shrug: “Good news—zero sneezes left in the harbour! Bad news—the dock crew wants to polish the pier twice tonight!”',
        },
        {
          label: 'Scene 3 · The New Club',
          image: '/images/toffeetowns/commonwealth/caramel-cove-canal.jpg',
          caption: 'Morning Canal Walk Club doubles in size',
          text: 'The accidental brew turned into Caramel Cove’s favourite morning tonic. Twice as many neighbours joined the brisk canal walk at sunrise, trading jokes and promising to check the peppermint lid twice.',
        },
      ],
    },
    weather: {
      id: 'cc-weather-01',
      title: 'The Mist That Stole the Clocktower’s Chime',
      who: 'Harbour Watch & Townsfolk',
      where: 'Caramel Cove · Lockside Quay',
      scenes: [
        {
          label: 'Scene 1 · Thick Silver Fog',
          image: '/images/toffeetowns/commonwealth/caramel-cove-canal.jpg',
          caption: 'A velvety sea mist blankets the arched bridges',
          text: 'A playful ribbon of silver estuary mist drifted straight up the canal before breakfast, wrapping the town clocktower like a cotton scarf. Every gong came out muffled like somebody tapping a soup spoon on a cushion.',
        },
        {
          label: 'Scene 2 · The Guesswork',
          image: '/images/toffeetowns/caramel-cove/grand-harbour-pier.webp',
          caption: 'Rowboats guide each other with brass handbells',
          text: 'Without the sharp chime to mark eight o’clock, bakers opened five minutes early, skippers shouted “Good morning!” twice, and a cheerful gull perched on the buoy and honked three times right on the hour.',
        },
        {
          label: 'Scene 3 · Sunshine Breaks',
          image: '/images/toffeetowns/caramel-cove/confectionery-market.webp',
          caption: 'Clear blue sky returns with roaring laughter',
          text: 'By ten o’clock the sun sliced clean through the mist, turning every wet cobblestone bright gold. The town voted unanimously to give the punctual harbour gull an honorary bronze pocket-watch sticker.',
        },
      ],
    },
    transport: {
      id: 'cc-transport-01',
      title: 'The Canal Gridlock Caused by One Stubborn Swan',
      who: 'Captain Winston Brine & Lock Keepers',
      where: 'Caramel Cove · Market Bridge',
      scenes: [
        {
          label: 'Scene 1 · Right of Way',
          image: '/images/toffeetowns/commonwealth/caramel-cove-canal.jpg',
          caption: 'Five barges wait patiently under Market Bridge',
          text: 'Caramel Cove runs purely on serene canal boats and arched footbridges—no noisy trams here! Which meant when one dignified white swan decided to nap squarely across Lock Two, five cargo barges quietly politely parked in a neat line.',
        },
        {
          label: 'Scene 2 · The Negotiation',
          image: '/images/caramel-cove/starcast/captain-winston-brine.webp',
          isPortrait: true,
          caption: 'Captain Winston offers polite diplomatic negotiation',
          text: 'Captain Winston pulled off his cap, bowed toward the swan, and whispered: “Madam, your parking is immaculate, yet the bakery awaits our flour.” The swan replied with a slow blink and folded one wing over its beak.',
        },
        {
          label: 'Scene 3 · Safe Passage',
          image: '/images/toffeetowns/caramel-cove/grand-harbour-pier.webp',
          caption: 'Applause erupts as the lane clears smoothly',
          text: 'One tiny trail of oat crumbs gently floated toward the sunny lily pads solved the entire standoff in twelve seconds flat—earning the boat skippers a standing ovation from every bridge above!',
        },
      ],
    },
  },

  'cocoa-canyon': {
    gossip: {
      id: 'cyn-gossip-01',
      title: 'Archie Podwell Claps Half a Second Late—Again!',
      who: 'Archie Podwell & Lila Larkwhistle',
      where: 'Cocoa Canyon · Bean Weighing Yard',
      scenes: [
        {
          label: 'Scene 1 · The Big Announcement',
          image: '/images/toffeetowns/towns/cocoa-canyon.webp',
          caption: 'Morning assembly gathers over the sunlit gorge',
          text: 'When the Bean Weighing Yard celebrated its cleanest harvest tally of the season, the entire crowd erupted in a crisp burst of applause—and stopped together right on cue. Almost everyone, that is.',
        },
        {
          label: 'Scene 2 · The Tallyman',
          image: '/images/cocoa-canyon/starcast/archie-podwell.webp',
          isPortrait: true,
          caption: 'Archie Podwell busy jotting the final checkmark',
          text: 'Half a second after total silence fell, polite young clerk Archie Podwell finished dotting his tally notebook, looked up earnestly, and delivered one giant, echoing “CLAP!” straight across the sandstone canyon.',
        },
        {
          label: 'Scene 3 · The Encore',
          image: '/images/cocoa-canyon/starcast/lila-larkwhistle.webp',
          isPortrait: true,
          caption: 'Lila Larkwhistle starts the funniest town tradition',
          text: 'Marketplace chatterbox Lila Larkwhistle immediately laughed so loud the pigeons scattered—then insisted the whole yard repeat the cheer just so Archie could officially land the final solo clap on purpose!',
        },
      ],
    },
    trade: {
      id: 'cyn-trade-01',
      title: 'The Early Bean Freight That Beat the Morning Kettle',
      who: 'Owen Brassrail & Hilda Crumbleton',
      where: 'Cocoa Canyon · Narrow-Gauge Freight Spur',
      scenes: [
        {
          label: 'Scene 1 · Ahead of Schedule',
          image: '/images/toffeetowns/towns/cocoa-canyon.webp',
          caption: 'Thin white steam wisps roll cleanly into the canyon',
          text: 'Fueled by crisp cacao-husk briquettes, the narrow-gauge morning train glided into Cocoa Canyon twelve whole minutes early—shocking every merchant still buttoning their coats over warm breakfast toast!',
        },
        {
          label: 'Scene 2 · The Proud Conductor',
          image: '/images/cocoa-canyon/starcast/owen-brassrail.webp',
          isPortrait: true,
          caption: 'Owen Brassrail taps his gleaming brass pocket watch',
          text: 'Stationmaster Owen Brassrail tipped his cap with heroic pride and held up his brass pocket watch: “Twelve minutes spared means twelve extra minutes for cinnamon buns!”',
        },
        {
          label: 'Scene 3 · Fresh Out of the Oven',
          image: '/images/cocoa-canyon/starcast/hilda-crumbleton.webp',
          isPortrait: true,
          caption: 'Hilda Crumbleton wins the unofficial speed-baking race',
          text: 'Baker Hilda Crumbleton refused to be outdone—sliding her very first tray of warm cacao buns onto the counter before the steam brake even finished its final gentle sigh!',
        },
      ],
    },
    health: {
      id: 'cyn-health-01',
      title: 'Dr. Bumbleson’s Great Glasses Hunt',
      who: 'Dr. Basil Bumbleson & Tiya Bright',
      where: 'Cocoa Canyon · Highland Apothecary',
      scenes: [
        {
          label: 'Scene 1 · Urgent Search',
          image: '/images/toffeetowns/towns/cocoa-canyon.webp',
          caption: 'Sunlit stairs leading up to the apothecary veranda',
          text: 'Dr. Basil Bumbleson cheerfully declared he could not mix a single drop of ginger tonic until somebody located his missing round spectacles—which he claimed had “walked clean out the window.”',
        },
        {
          label: 'Scene 2 · The Physician',
          image: '/images/cocoa-canyon/starcast/dr-basil-bumbleson.webp',
          isPortrait: true,
          caption: 'Dr. Bumbleson searches every pocket with great dignity',
          text: 'With a magnifying glass in one hand and his coat pocket turned inside out, the physician checked behind tea tins, under ledger books, and even inside a surprisingly patient wooden flower box.',
        },
        {
          label: 'Scene 3 · The Discovery',
          image: '/images/cocoa-canyon/starcast/tiya-bright.webp',
          isPortrait: true,
          caption: 'Tiya Bright spots the missing pair instantly',
          text: 'Junior ranger Tiya Bright walked in, blinked twice, and pointed gently upward—straight at the spectacles sitting proudly atop Dr. Bumbleson’s own eyebrow! He paid her fee in two extra peppermint drops.',
        },
      ],
    },
    weather: {
      id: 'cyn-weather-01',
      title: 'The Canyon Breeze That Borrowed Milo’s Map',
      who: 'Milo Spark & Professor Puddifoot',
      where: 'Cocoa Canyon · Glass Train Terrace',
      scenes: [
        {
          label: 'Scene 1 · Updraft Surprise',
          image: '/images/toffeetowns/towns/cocoa-canyon.webp',
          caption: 'Warm golden breeze sweeps across the forested cliffs',
          text: 'A sparkling midday updraft danced up the sandstone gorge and whisked Milo Spark’s hand-drawn cloud map right off the wooden railing like a crisp paper kite.',
        },
        {
          label: 'Scene 2 · Radio Chase',
          image: '/images/cocoa-canyon/starcast/milo-spark.webp',
          isPortrait: true,
          caption: 'Milo Spark calls out bearings on his analog radio',
          text: 'Milo laughed into his brass microphone: “Attention canyon! One runaway weather chart heading east at three miles an hour—it appears to know the breeze better than I do!”',
        },
        {
          label: 'Scene 3 · Soft Landing',
          image: '/images/cocoa-canyon/starcast/professor-percival-puddifoot.webp',
          isPortrait: true,
          caption: 'Professor Puddifoot catches it without spilling a drop',
          text: 'The map floated neatly onto Professor Puddifoot’s open notebook two terraces higher, who cheerfully scribbled “Confirmed: Breeze blows EAST!” right across the corner before handing it back.',
        },
      ],
    },
    transport: {
      id: 'cyn-transport-01',
      title: 'First Polish Day on the Elevated Glass Train Loop',
      who: 'Veyra Gearwhistle & Owen Brassrail',
      where: 'Cocoa Canyon · Upper Glass Loop',
      scenes: [
        {
          label: 'Scene 1 · Gleaming Roofs',
          image: '/images/toffeetowns/towns/cocoa-canyon.webp',
          caption: 'Sunlight sparkles off the glass-roofed electric loop',
          text: 'Hydro-electric power from the canyon weir sent the elevated Glass Train Loop gliding silently above the trees—sparkling so bright after polishing day that riders waved at their own reflections!',
        },
        {
          label: 'Scene 2 · Chief Engineer',
          image: '/images/cocoa-canyon/starcast/veyra-gearwhistle.webp',
          isPortrait: true,
          caption: 'Veyra Gearwhistle inspects every gleaming brass clip',
          text: 'Infrastructure engineer Veyra Gearwhistle tested the gentle flywheel hill-boost three times with a triumphant grin: “Zero smoke, zero rattle, and a view worth twice the ticket!”',
        },
        {
          label: 'Scene 3 · Extra Lap',
          image: '/images/cocoa-canyon/starcast/owen-brassrail.webp',
          isPortrait: true,
          caption: 'Owen grants the cheering crowd one sunny bonus lap',
          text: 'When the children begged for “Just one more peek at the waterfall!”, Owen tapped the brass bell twice and granted a cheeky extra loop while the whole canyon cheered from below.',
        },
      ],
    },
  },

  'banoffee-valley': {
    gossip: {
      id: 'bv-gossip-01',
      title: 'The Great Banana-Bread Aroma Mystery',
      who: 'Chef Drumble Bun & Nitty Butterjam',
      where: 'Banoffee Valley · Orchard Terraces',
      scenes: [
        {
          label: 'Scene 1 · Follow Your Nose',
          image: '/images/toffeetowns/towns/banoffee-valley.webp',
          caption: 'Sweet warm aroma drifts down from the hillside ovens',
          text: 'Before the morning prop plane even warmed up, an irresistible wave of toasted banana-butter sweetness rolled across Banoffee Valley—drawing half the airfield crew straight uphill in a single grinning parade!',
        },
        {
          label: 'Scene 2 · The Head Chef',
          image: '/images/banoffee-valley/starcast/chef-drumble-bun.webp',
          isPortrait: true,
          caption: 'Chef Drumble Bun insists it’s a top-secret glaze',
          text: 'Chef Drumble Bun stood proudly with his wooden spoon, winking mysteriously: “Nobody leaves with the secret ratio—unless they promise to help taste-test batch number four!”',
        },
        {
          label: 'Scene 3 · Sweet Spill',
          image: '/images/banoffee-valley/starcast/nitty-butterjam.webp',
          isPortrait: true,
          caption: 'Nitty Butterjam reveals the happy accident',
          text: 'Nitty Butterjam burst out giggling and admitted they accidentally toasted the spare honey walnuts right next to the warm glaze—accidentally inventing the valley’s new Sunday bestseller!',
        },
      ],
    },
    trade: {
      id: 'bv-trade-01',
      title: 'The Orchard Crate Race to Balloon Meadow',
      who: 'Pippa Bolt & Orchard Crew',
      where: 'Banoffee Valley · Balloon Meadow',
      scenes: [
        {
          label: 'Scene 1 · Crates Stacked High',
          image: '/images/toffeetowns/towns/banoffee-valley.webp',
          caption: 'Bright golden harvest crates line the mountain road',
          text: 'With ripe orchard baskets piling up on Mountain Road, the valley’s pilots and growers held their friendliest race yet: could the nimble horse carriages deliver fruit faster than the breeze fills a hot-air balloon?',
        },
        {
          label: 'Scene 2 · Aviator Ready',
          image: '/images/banoffee-valley/starcast/pippa-bolt.webp',
          isPortrait: true,
          caption: 'Pippa Bolt checks wind ribbons before lift-off',
          text: 'Pilot Pippa Bolt tied a cheerful yellow ribbon to the basket, grinned wide, and called out: “Tie goes to whoever brings extra jam for the finish line!”',
        },
        {
          label: 'Scene 3 · Photo Finish',
          image: '/images/banoffee-valley/starcast/hugo-glass.webp',
          isPortrait: true,
          caption: 'Hugo Glass announces an official delicious tie',
          text: 'Carriages and balloon arrived within two seconds of each other—so Hugo Glass calmly declared a celebratory tie and shared chilled orchard slices with both laughing teams!',
        },
      ],
    },
    health: {
      id: 'bv-health-01',
      title: 'Clara Glass’s Clockwork Stretch Alarm',
      who: 'Clara Glass & Hugo Glass',
      where: 'Banoffee Valley · Clockmaker’s Workshop',
      scenes: [
        {
          label: 'Scene 1 · Chime on the Hour',
          image: '/images/toffeetowns/towns/banoffee-valley.webp',
          caption: 'Crisp highland air rolls across the cottage roofs',
          text: 'Tired of watching her son slump over blueprints all afternoon, Master Clockmaker Clara Glass built a tiny brass desk chime that politely rings every hour with a cheerful reminder to stretch.',
        },
        {
          label: 'Scene 2 · Master Clockmaker',
          image: '/images/banoffee-valley/starcast/clara-glass.webp',
          isPortrait: true,
          caption: 'Clara Glass tunes the cheeky melody bell',
          text: 'Clara tested the tiny brass gears with twinkling eyes: “If the whole valley hears it and stands up for a smile, I’d call that my finest invention since the harbour watch!”',
        },
        {
          label: 'Scene 3 · Caught Stretching',
          image: '/images/banoffee-valley/starcast/hugo-glass.webp',
          isPortrait: true,
          caption: 'Hugo Glass follows his mum’s chime with a grin',
          text: 'Sure enough, by four o’clock, not only Hugo—but six laughing neighbours leaning out of nearby windows—were all doing giant shoulder stretches right on Clara’s happy brass cue!',
        },
      ],
    },
    weather: {
      id: 'bv-weather-01',
      title: 'Rainbow Mist Over the Highland Airfield',
      who: 'Pippa Bolt & Balloon Spotters',
      where: 'Banoffee Valley · Skyline Squadron Field',
      scenes: [
        {
          label: 'Scene 1 · Morning Sprinkle',
          image: '/images/toffeetowns/towns/banoffee-valley.webp',
          caption: 'Soft mist catches morning sun above the orchard valley',
          text: 'A tiny five-minute mountain shower swept across the waterfall ledges and immediately left behind a double rainbow stretching right over the wooden runway like a painted welcome arch.',
        },
        {
          label: 'Scene 2 · Clear Skies',
          image: '/images/banoffee-valley/starcast/pippa-bolt.webp',
          isPortrait: true,
          caption: 'Pippa gives the all-clear signal with a cheer',
          text: 'Pippa Bolt waved both hands in joy from beside her timber-and-canvas prop plane: “Best ribbon-cutting sky of the whole season—and we didn’t even have to hang a banner!”',
        },
        {
          label: 'Scene 3 · Sketchbook Moment',
          image: '/images/banoffee-valley/starcast/clara-glass.webp',
          isPortrait: true,
          caption: 'Clara pauses her clockwork gears to admire the view',
          text: 'Even the busiest clockmakers stepped onto the terrace for five peaceful minutes with warm mugs, calling it the brightest weather bulletin of Snow month.',
        },
      ],
    },
    transport: {
      id: 'bv-transport-01',
      title: 'The Mail Plane That Waited for a Picnic Basket',
      who: 'Pippa Bolt & Chef Drumble Bun',
      where: 'Banoffee Valley · Skyline Squadron',
      scenes: [
        {
          label: 'Scene 1 · Ready for Take-Off',
          image: '/images/toffeetowns/towns/banoffee-valley.webp',
          caption: 'Propeller spins gently on the grassy highland strip',
          text: 'The urgent afternoon mail plane was fueled with clear golden seed-spirit and ready to hop the ridge—until Chef Drumble Bun waved a checkered napkin furiously from the edge of the meadow!',
        },
        {
          label: 'Scene 2 · Precious Cargo',
          image: '/images/banoffee-valley/starcast/chef-drumble-bun.webp',
          isPortrait: true,
          caption: 'Chef Drumble races up with a warm wrapped parcel',
          text: 'Puffing happily, the chef lifted a ribbon-tied box of fresh banana muffins: “Your co-pilot forgot lunch—and nobody flies straight on an empty tummy!”',
        },
        {
          label: 'Scene 3 · Happy Lift-Off',
          image: '/images/banoffee-valley/starcast/pippa-bolt.webp',
          isPortrait: true,
          caption: 'Pippa promises two extra waves over the ridge',
          text: 'Pippa tucked the warm basket behind her brass sight-glass, laughed aloud, and wiggled both wings in thank-you as the little plane lifted gracefully into the crisp blue sky!',
        },
      ],
    },
  },
};

