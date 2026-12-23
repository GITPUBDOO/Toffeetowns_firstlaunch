import { TOFFEETOWNS } from './toffeetowns';
import gossip from './story-files/gossip';
import politics from './story-files/politics';
import trade from './story-files/trade';
import transport from './story-files/transport';
import festivalInvention from './story-files/festival-invention';

export const STORY_WORLD = {
  province: 'The Commonwealth of ToffeeTowns',
  confectionYear: 801,
  era: 'A storybook-medieval world with early analog wonders',
  technologies: [
    'steam engines and trams',
    'radio and telegraph',
    'dial telephones',
    'propeller aircraft',
    'early punch-card calculating engines',
    'experimental picture-television sets',
  ],
};

export const POLITICAL_ALIGNMENT = {
  bosses: {
    label: 'Bosses-held',
    towns: [
      'cocoa-canyon',
      'peppermint-peaks',
      'banoffee-valley',
      'eclair-square',
      'peanut-butter-falls',
      'pistachio-pines',
      'caramel-cove',
      'nougat-node',
    ],
  },
  rebels: {
    label: 'Rebel-held',
    towns: ['brownie-crossroads', 'butterscotch-bay'],
  },
  contested: ['caramel-cove', 'nougat-node'],
};

export const STORY_FILES = [gossip, politics, trade, transport, festivalInvention];

const TOWN_BY_ID = new Map(TOFFEETOWNS.map((town) => [town.id, town]));
const TOWN_INDEX = new Map(TOFFEETOWNS.map((town, index) => [town.id, index]));

const TOWN_MOMENT_BEATS = [
  {
    townId: 'caramel-cove', place: 'Grand Harbour Pier', visiting: true,
    title: 'THE HARBOUR BELL THAT RANG FOR A PIE?!',
    story: 'At {place}, {lead} rings once to welcome a barge of {ingredient}. The gulls hear the bell and arrive in a neat line, each looking remarkably ready to inspect the cargo.',
    dialogue: '{visitor} asks whether the gulls have brought a delivery receipt.',
    punchline: '{support} appoints them honorary crumb inspectors, one crumb per beak.',
  },
  {
    townId: 'peppermint-peaks', place: 'High Observatory Platform',
    title: 'THE FUNICULAR THAT ASKED FOR A SNOWMAN\'S TICKET?!',
    story: 'At {place}, {lead} finds a tiny paper ticket tucked under the {transport} timetable. It is stamped for one passenger, one scarf and absolutely no snowballs.',
    dialogue: '{support} checks the platform. The only passenger waiting is a snowman with an excellent sense of timing.',
    punchline: 'The conductor punches the ticket; the snowman melts into a very polite puddle of applause.',
  },
  {
    townId: 'banoffee-valley', place: 'The Great Windmill of the Four Breezes',
    title: 'THE WINDMILL THAT WHIPPED THE CREAM BACKWARDS?!',
    story: 'The windmill gives a cheerful turn, then sends a cloud of cream sailing toward the ceiling. {lead} checks the sail direction while {support} holds up a bowl like a very hopeful umbrella.',
    dialogue: 'The recipe says fold gently. The windmill appears to have read "fold the whole valley."',
    punchline: 'They reverse one harmless test paddle and serve the fluffiest {treat} topping in town.',
  },
  {
    townId: 'brownie-crossroads', place: 'The Four-Way Signpost Tree',
    title: 'THE SIGNPOST THAT POINTED TO ITSELF?!',
    story: 'A new arrow on the signpost sends travellers in a perfect circle around the tree. {lead} follows it twice and arrives at the same welcome mat, slightly more familiar with the bark.',
    dialogue: '{support} notices the arrow has been turned around by a very ambitious vine.',
    punchline: 'The vine is thanked for its enthusiasm and given a job pointing toward the garden instead.',
  },
  {
    townId: 'butterscotch-bay', place: 'The Great Amber Beacon Lighthouse',
    title: 'THE LIGHTHOUSE THAT WINKED AT A LUNCHBOX?!',
    story: 'The beacon flashes a curious extra blink just as {lead} opens a lunchbox on the quay. {support} checks the signal chart; the lighthouse is following its usual pattern, but a bright spoon is reflecting the beam.',
    dialogue: '{lead} closes the lid. The mystery wink disappears at once.',
    punchline: 'The spoon is given a seat indoors, where it can shine without directing ships to sandwiches.',
  },
  {
    townId: 'cocoa-canyon', place: 'The Grand Cacao Aqueduct',
    title: 'THE COCOA SACK THAT ROLLED UPHILL?!',
    story: 'A sack of {ingredient} creeps up the loading ramp while {lead} watches from the lower step. {support} spots a gentle breeze from the aqueduct tunnel and a round little bean caught under one wheel.',
    dialogue: 'No magic needed: the breeze is pushing, and the bean is doing the steering.',
    punchline: 'They secure the sack and let the bean roll safely into the sample bowl.',
  },
  {
    townId: 'eclair-square', place: 'The Grand Eclair Opera & Parliament',
    title: 'THE TOWN CRIER WHO ANNOUNCED THE DESSERT TWICE?!',
    story: '{lead} hears the town crier announce the afternoon menu, then announce it again in a grand opera voice. {support} checks the speaking tube and finds its echo setting turned to "encore."',
    dialogue: 'The crier insists the second announcement had better acoustics.',
    punchline: 'The crowd votes for one announcement and an extra spoonful of {treat}.',
  },
  {
    townId: 'nougat-node', place: 'Central Grand Railway Junction',
    title: 'THE TIMETABLE THAT SAVED A SEAT FOR A WHISTLE?!',
    story: '{lead} notices an empty seat reserved on the platform chart for the evening whistle. {support} traces the note to a printer\'s slip: the engine number and the passenger count swapped columns.',
    dialogue: 'The whistle has no ticket, but it does have excellent punctuality.',
    punchline: 'They fix the chart before the whistle can ask for a window seat.',
  },
  {
    townId: 'peanut-butter-falls', place: 'The Great Butterfall Cascade',
    title: 'THE WATERWHEEL THAT PRACTISED A WALTZ?!',
    story: 'The mill wheel makes a dainty double-turn instead of its steady rhythm. {lead} listens by the railing while {support} finds a leaf tapping the paddles like a tiny music teacher.',
    dialogue: 'The wheel is not broken; it has acquired a very leafy drummer.',
    punchline: 'They move the leaf to the garden and the mill keeps a gentle beat for {treat}.',
  },
  {
    townId: 'pistachio-pines', place: 'The Great Skywatch Overlook',
    title: 'THE GLIDER THAT DELIVERED ITS OWN POSTCARD?!',
    story: '{lead} spots a postcard landing beside the glider shed. It reads, "Wish you were here," and is signed by the glider itself in a very tidy pencil hand.',
    dialogue: '{support} finds the note tucked under the pilot\'s clipboard; the wind has been turning the pages.',
    punchline: 'The glider gets a postcard back: "We are here. Please stop mailing the map."',
  },
  {
    townId: 'caramel-cove', place: 'The Harbour Bakery', visiting: true,
    title: 'THE BUN THAT ARRIVED WITH A BOAT TICKET?!',
    story: 'A warm bun appears on the bakery counter with a canal ticket tucked beneath it. {lead} checks the ticket while {support} follows a trail of floury footprints toward the quay.',
    dialogue: '{visitor} explains that the baker packed lunch for the tug crew and the ticket rode along by mistake.',
    punchline: 'The bun is returned to its rightful lunchbox, with a tiny seat reserved for the ticket.',
  },
  {
    townId: 'peppermint-peaks', place: 'The Glacial Mint Spring Cavern',
    title: 'THE MINT SPRING THAT MADE THE RADIO SNEEZE?!',
    story: 'A cool puff drifts through the radio room and the set gives a soft "achoo." {lead} checks the window while {support} finds a peppermint sprig resting beside the speaker horn.',
    dialogue: 'The radio is fine; it has simply tuned in to a very fresh breeze.',
    punchline: 'They move the sprig to the herb shelf and the weather report resumes without sniffles.',
  },
  {
    townId: 'banoffee-valley', place: 'The Valley Creamery',
    title: 'THE BUTTER CHURN THAT CLAPPED FOR ITSELF?!',
    story: 'The churn makes two loud clunks at the end of each batch. {lead} checks the lid and {support} discovers a loose wooden spoon tapping the side like an enthusiastic audience.',
    dialogue: 'The butter is ready, and apparently it has received a standing ovation.',
    punchline: 'The spoon gets a quiet place in the drawer; the cream gets a very deserved rest.',
  },
  {
    townId: 'brownie-crossroads', place: 'The Grand Crossroads Hearth Inn',
    title: 'THE INN BELL THAT CALLED EVERYONE FOR ONE CRUMB?!',
    story: 'The supper bell rings and the whole inn gathers around a single crumb on the serving board. {lead} checks the bell rope while {support} finds it looped through the crumb basket handle.',
    dialogue: 'It was meant to call the kitchen, not the entire Commonwealth.',
    punchline: 'The crumb is promoted to table decoration and supper begins on schedule.',
  },
  {
    townId: 'butterscotch-bay', place: 'The Coastal Passenger Ferry',
    title: 'THE FERRY THAT CARRIED A VERY IMPORTANT SANDCASTLE?!',
    story: '{lead} finds a carefully wrapped sandcastle aboard the ferry. {support} checks the passenger list and spots a child\'s note asking the crew to deliver it to the next beach.',
    dialogue: 'The castle has no cabin number, but it does have a moat made of string.',
    punchline: 'The crew gives it a safe, level seat and announces the smallest royal arrival of the day.',
  },
  {
    townId: 'cocoa-canyon', place: 'The Upper Roaster Tier',
    title: 'THE ROASTING DRUM THAT HUMMED THE WRONG TUNE?!',
    story: 'The cocoa drum hums a waltz while {lead} checks the roast log. {support} finds a loose music-box spring on the shelf; the warm air is turning it one note at a time.',
    dialogue: 'The beans are roasting evenly. The shelf is simply in a musical mood.',
    punchline: 'They move the music box away from the heat and let the beans keep the final note.',
  },
  {
    townId: 'eclair-square', place: 'The Chocolate Daily Pressroom',
    title: 'THE NEWSPAPER THAT PRINTED TOMORROW\'S PIE MENU?!',
    story: 'The first edition lists tomorrow\'s {treat} before the bakers have chosen the filling. {lead} checks the press while {support} spots yesterday\'s menu card still clipped to the type tray.',
    dialogue: 'The press has not predicted the future; it has misplaced a very confident card.',
    punchline: 'The editor prints a correction: "Tomorrow remains deliciously undecided."',
  },
  {
    townId: 'nougat-node', place: 'The Node Industrial Tramway',
    title: 'THE TRAM THAT WAITED FOR ITS OWN SHADOW?!',
    story: 'The tram pauses at the platform because its shadow appears to have arrived first. {lead} checks the sun dial and {support} notices the cloud has made the shadow look twice as long.',
    dialogue: 'The tram is on time; the cloud is simply early for its next appointment.',
    punchline: 'The conductor lets the shadow board first, then follows at a perfectly sensible pace.',
  },
  {
    townId: 'peanut-butter-falls', place: 'The Master Hydro-Mill',
    title: 'THE PEANUT BARREL THAT ASKED FOR A SPIN?!',
    story: 'A barrel marked for the mill rolls gently toward the waterwheel, then stops at the painted safety line. {lead} checks the brake while {support} finds the mill crew has added a friendly "wait here" sign.',
    dialogue: 'The barrel is not impatient; the floor is just slightly sloped.',
    punchline: 'They guide it in safely, and the sign earns a neat little thank-you sticker.',
  },
  {
    townId: 'pistachio-pines', place: 'The Ancient Mother Pine Walkway',
    title: 'THE PINECONE THAT JOINED THE GLIDER CLUB?!',
    story: '{lead} finds a pinecone wearing a paper badge beside the glider launch. {support} recognises the badge from the festival craft table, where a breeze has promoted several pinecones to honorary members.',
    dialogue: 'The new member is quiet, punctual and excellent at staying grounded.',
    punchline: 'It receives a front-row seat, safely away from the launch path.',
  },
  {
    townId: 'caramel-cove', place: 'The Amberflow Canal Engine',
    title: 'THE TUGBOAT THAT WAVED TO THE WRONG WINDOW?!',
    story: '{lead} gives a friendly wave from the lock bridge, and the tug answers with three cheerful horn notes. {support} spots the signal chart: three notes mean "cargo checked," not "hello."',
    dialogue: 'The tug captain waves back anyway, now that the message is properly understood.',
    punchline: 'The bridge crew adds a wave to the signal chart, in a margin marked "just friendly."',
  },
  {
    townId: 'peppermint-peaks', place: 'The Summit Lodge',
    title: 'THE HOT CHOCOLATE THAT FROSTED ITS OWN CUP?!',
    story: 'A cup of hot chocolate leaves a frosty ring on the counter. {lead} checks the window and {support} finds the cup has been resting beside a cooling stone from the mint cavern.',
    dialogue: 'The drink is warm, the stone is chilly, and the saucer is having a very confusing morning.',
    punchline: 'They move the cup to a cosy tray and give the stone its own seat by the window.',
  },
  {
    townId: 'banoffee-valley', place: 'The Four Breezes Windmill Yard',
    title: 'THE BANANA CART THAT TOOK A BOW?!',
    story: 'A cart of bananas rolls to a gentle stop just as the festival band finishes its tune. {lead} checks the wheel chock while {support} finds a loose ribbon fluttering like a stage curtain.',
    dialogue: 'The cart has not learned theatre; the breeze has learned timing.',
    punchline: 'The farmers bow back, then park the cart before it can request an encore.',
  },
  {
    townId: 'brownie-crossroads', place: 'The Forest Line Railcar Stop',
    title: 'THE SIGNPOST THAT RECOMMENDED A SNACK BREAK?!',
    story: 'A fresh arrow on the sign points toward the inn and reads "two minutes, one brownie." {lead} checks the paint while {support} admits the trail guides made the sign during lunch.',
    dialogue: 'It is excellent advice, but not an official route marker.',
    punchline: 'They add a proper direction beside it and leave the snack suggestion in place.',
  },
];

function interpolate(text, values) {
  return text.replace(/\{([a-zA-Z]+)\}/g, (match, key) => {
    if (!(key in values)) throw new Error(`Unknown story placeholder: ${key}`);
    return values[key];
  });
}

function getStoryFile(fileId) {
  const file = STORY_FILES.find((item) => item.id === fileId);
  if (!file) throw new RangeError(`Unknown story file: ${fileId}`);
  return file;
}

export function getTownAlignment(townId) {
  if (!TOWN_BY_ID.has(townId)) throw new RangeError(`Unknown town: ${townId}`);
  const isContested = POLITICAL_ALIGNMENT.contested.includes(townId);
  const isRebelHeld = POLITICAL_ALIGNMENT.rebels.towns.includes(townId);
  return {
    faction: isRebelHeld ? 'Rebels' : 'Bosses',
    status: isContested ? 'contested' : isRebelHeld ? 'rebel-held' : 'bosses-held',
  };
}

export function getTownMoment(hour) {
  const normalizedHour = ((Math.floor(Number(hour) || 0) % 24) + 24) % 24;
  const beat = TOWN_MOMENT_BEATS[normalizedHour];
  if (!beat) throw new RangeError(`No Town Moment is scheduled for hour ${normalizedHour}.`);

  const town = TOWN_BY_ID.get(beat.townId);
  if (!town) throw new Error(`Unknown town in Town Moment ${normalizedHour}.`);
  const partnerTown = TOWN_BY_ID.get(town.partnerId);
  if (!partnerTown) throw new Error(`Missing story partner for ${town.name}.`);

  const lead = town.heroes[normalizedHour % town.heroes.length];
  const support = town.supporting[(normalizedHour + TOWN_INDEX.get(town.id)) % town.supporting.length];
  const visitor = partnerTown.heroes[Math.floor(normalizedHour / 2) % partnerTown.heroes.length];
  const values = {
    town: town.name,
    partnerTown: partnerTown.name,
    partnerGood: town.partnerGood,
    ingredient: town.ingredient,
    treat: town.treat,
    transport: town.transport,
    landmark: town.landmark,
    place: beat.place,
    lead: lead.name,
    support: support.name,
    visitor: visitor.name,
  };

  return {
    id: `${town.id}-moment-${String(normalizedHour).padStart(2, '0')}`,
    hour: normalizedHour,
    townId: town.id,
    townName: town.name,
    place: beat.place,
    title: beat.title,
    story: interpolate(beat.story, values),
    dialogue: interpolate(beat.dialogue, values),
    punchline: interpolate(beat.punchline, values),
    image: town.image,
    imageAlt: `${town.name} town illustration`,
    cast: [lead, support, ...(beat.visiting ? [visitor] : [])],
  };
}

export function generateStory(townId, fileId) {
  const town = TOWN_BY_ID.get(townId);
  if (!town) throw new RangeError(`Unknown town: ${townId}`);

  const file = getStoryFile(fileId);
  const partnerTown = TOWN_BY_ID.get(town.partnerId);
  if (!partnerTown) throw new Error(`Missing story partner for ${town.name}`);
  const townIndex = TOWN_INDEX.get(townId);
  const fileIndex = STORY_FILES.indexOf(file);
  const localCharacterCount = 6 + ((townIndex + fileIndex) % 2);
  const supportCount = localCharacterCount - town.heroes.length;
  const supportStart = (townIndex + fileIndex * 2) % town.supporting.length;
  const localCast = [
    ...town.heroes,
    ...Array.from({ length: supportCount }, (_, index) =>
      town.supporting[(supportStart + index) % town.supporting.length]),
  ];
  const visitor = partnerTown.heroes[fileIndex % partnerTown.heroes.length];
  const values = {
    town: town.name,
    partnerTown: partnerTown.name,
    partnerGood: town.partnerGood,
    ingredient: town.ingredient,
    treat: town.treat,
    transport: town.transport,
    landmark: town.landmark,
    festival: town.festival,
    location: town.landmark,
    lead: town.heroes[0].name,
    partner: town.heroes[1].name,
    support: localCast[2].name,
    supportTwo: localCast[3].name,
    visitor: visitor.name,
  };

  const synopsisParas = buildRichSynopsis(file, town, partnerTown, localCast, visitor);

  return {
    id: `${file.id}-${town.id}`,
    townId,
    townName: town.name,
    image: town.image,
    category: file.id,
    categoryLabel: file.label,
    title: file.titles[townId],
    tagline: file.tagline,
    synopsis: `${synopsisParas[0]} ${synopsisParas[1]}`,
    synopsisParas,
    localCharacterCount,
    cast: localCast,
    guestCast: [visitor],
    alignment: getTownAlignment(townId),
    partnerTown: { id: partnerTown.id, name: partnerTown.name, image: partnerTown.image },
    scenes: file.scenes.map((beat, index) => {
      const firstSpeaker = localCast[index % localCast.length];
      const secondSpeaker = index === 7 || index === 12
        ? visitor
        : localCast[(index + 1) % localCast.length];
      return {
        number: index + 1,
        title: beat.title,
        text: interpolate(beat.text, values),
        image: town.image,
        imageAlt: `${town.name} storybook illustration`,
        layout: index % 2 === 0 ? 'image-left' : 'image-right',
        participants: [firstSpeaker, secondSpeaker],
        dialogue: [
          { speaker: firstSpeaker.name, text: file.dialogue[index][0] },
          { speaker: secondSpeaker.name, text: file.dialogue[index][1] },
        ],
      };
    }),
  };
}

function buildRichSynopsis(file, town, _partnerTown, localCast) {
  const lead = localCast[0]?.name || 'a young scout';
  const sidekick = localCast[1]?.name || 'a trusted friend';
  const elder = localCast[2]?.name || 'the harbour clerk';

  const byFile = {
    gossip: [
      `At ${town.landmark}, the morning bell rings with the wildest rumour in ${town.name}: everyone swears the town's ${town.ingredient} has vanished! Yet ${lead} and ${sidekick} spot a notice printed upside down.`,
      `A curious trail of crumbs winds straight toward the ${town.transport}, while ${elder} guards a very suspicious basket. Who really started the whisper—and what happens when the truth rings out?`,
    ],
    politics: [
      `Inside the crowded hall at ${town.landmark}, one tiny ink blot turns a simple rule into ${town.name}'s funniest council debate! ${lead} brings a tidy list while ${sidekick} waves a bold hand-drawn chart.`,
      `${elder} throws the brass ledger wide open as both sides argue over the next share of ${town.treat}. Can stubborn neighbours agree before sundown—or will one surprise vote steal the show?`,
    ],
    trade: [
      `A sealed slip lands at ${town.landmark} demanding three barrels of ${town.ingredient}—addressed simply to “wherever the smell is nicest.” ${lead} checks the wax seal while ${sidekick} laughs at a crooked arrow.`,
      `Even weirder, ${elder} discovers the recipe card and dock ledger completely disagree about where the shipment belongs! Will the cargo reach the right ovens—or hide a pastry surprise inside?`,
    ],
    transport: [
      `Look at the timetable at ${town.landmark}—twice! The station clock insists the ${town.transport} just arrived seven whole minutes BEFORE it ever left! ${lead} and ${sidekick} race to check the rails.`,
      `A cheeky telegraph dot copied as a dash leaves ${elder} holding two clocks that tell totally different stories. Was it a clever shortcut—or is the schedule playing tricks on ${town.name}?`,
    ],
    health: [
      `Warm steam curls around ${town.landmark} as ${elder} lifts the lid on a bright kettle of ${town.ingredient} tonic. Suddenly, three neighbours yawn in exact unison right outside the door!`,
      `One accidental breeze drops an extra leaf into the pot, sending ${lead} and ${sidekick} bouncing past the square twice. Can they balance the brew before everyone starts skipping?`,
    ],
  };

  return byFile[file.id] || byFile.gossip;
}

export function validateStoryEngine() {
  const townIds = TOFFEETOWNS.map((town) => town.id);
  if (townIds.length !== 10 || new Set(townIds).size !== townIds.length) {
    throw new Error('Story canon must contain ten uniquely identified towns.');
  }
  if (TOWN_MOMENT_BEATS.length !== 24) {
    throw new Error('Town Moments must keep the Commonwealth clock covered for all 24 hours.');
  }

  for (const town of TOFFEETOWNS) {
    if (town.heroes.length !== 2 || town.supporting.length < 5) {
      throw new Error(`Incomplete character DNA for ${town.name}.`);
    }
    if (!TOWN_BY_ID.has(town.partnerId)) {
      throw new Error(`Unknown trade partner for ${town.name}.`);
    }
  }

  for (const file of STORY_FILES) {
    if (file.scenes.length !== 14 || file.dialogue.length !== 14) {
      throw new Error(`${file.label} must define fourteen scenes and dialogue beats.`);
    }
    for (const townId of townIds) {
      if (!file.titles[townId]) throw new Error(`${file.label} has no title for ${townId}.`);
      if (
        file.titles[townId] !== file.titles[townId].toUpperCase() ||
        file.titles[townId].trim().split(/\s+/).length !== 5
      ) {
        throw new Error(`${file.label} titles must be uppercase and strictly 5 words.`);
      }
      const story = generateStory(townId, file.id);
      if (story.localCharacterCount < 6 || story.localCharacterCount > 7) {
        throw new Error(`${story.title} must feature six or seven local characters.`);
      }
      if (new Set(story.cast.map((character) => character.name)).size !== story.localCharacterCount) {
        throw new Error(`${story.title} must use distinct local characters.`);
      }
      if (story.scenes.some((scene, index) => scene.layout !== (index % 2 === 0 ? 'image-left' : 'image-right'))) {
        throw new Error(`${story.title} scenes must alternate image and text sides.`);
      }
      if (story.scenes.some((scene) => scene.dialogue.length !== 2 || /\{[a-zA-Z]+\}/.test(scene.text))) {
        throw new Error(`${story.title} has an incomplete scene or unresolved story detail.`);
      }
    }
  }

  for (let hour = 0; hour < 24; hour += 1) {
    const moment = getTownMoment(hour);
    if (
      !moment.title ||
      !moment.story ||
      !moment.dialogue ||
      !moment.punchline ||
      !moment.place ||
      moment.cast.length < 2 ||
      moment.cast.length > 3
    ) {
      throw new Error(`Town Moment ${hour} is missing its place, cast, or story details.`);
    }
    if (new Set(moment.cast.map((character) => character.name)).size !== moment.cast.length) {
      throw new Error(`Town Moment ${hour} must feature distinct characters.`);
    }
  }

  const bossCount = POLITICAL_ALIGNMENT.bosses.towns.length;
  const rebelCount = POLITICAL_ALIGNMENT.rebels.towns.length;
  if (bossCount !== 8 || rebelCount !== 2 || POLITICAL_ALIGNMENT.contested.length !== 2) {
    throw new Error('Political alignment must match the eight/two/two story brief.');
  }
  const alignedTownIds = [...POLITICAL_ALIGNMENT.bosses.towns, ...POLITICAL_ALIGNMENT.rebels.towns];
  if (
    new Set(alignedTownIds).size !== townIds.length ||
    townIds.some((townId) => !alignedTownIds.includes(townId)) ||
    POLITICAL_ALIGNMENT.contested.some((townId) => !POLITICAL_ALIGNMENT.bosses.towns.includes(townId))
  ) {
    throw new Error('Political alignment must assign every town exactly once and keep contested towns Bosses-held.');
  }

  return true;
}
