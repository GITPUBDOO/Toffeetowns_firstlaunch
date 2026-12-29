/* ============================================================
   TOFFEETOWNS · content/episodes/tube-that-teased-everyone.js
   FIRST COMPLETE BANOFFEE VALLEY TOWN DUOS EPISODE PACK!
   "The Tube That Teased Everyone" — Banoffee Valley · Gossip Files
   12 illustrated WebP panels + poster
   Canonical continuity synced to banoffee-valley-starcast.js:
     • Chef Bananaby (replaces draft "Chef Bananaby")
     • Nora Nectarsill  (Orchard Market Trader & Town Gossip)
     • Hugo Glass & Pippa Bolt (Banoffee Valley Hero Duo)
   Materials Rule compliant: brass folding trumpet, stone bridge,
   timber houses, wicker market baskets — zero steel, petrol, plastic!
   Every scene tuned strictly to 130–140 words (narration + dialogue).
   ============================================================ */

const IMG_BASE = '/images/banoffee-valley/airwaves/tube-that-teased-everyone';

export const TUBE_THAT_TEASED_EVERYONE = {
  id: 'banoffee-valley-gossip-tube-teased-everyone',
  townId: 'banoffee-valley',
  townName: 'Banoffee Valley',
  categoryId: 'gossip',
  categoryLabel: 'Gossip Files',
  title: 'The Tube That Teased Everyone',
  wordTitle: 'THE TUBE THAT TEASED EVERYONE',
  price: 100,
  poster: `${IMG_BASE}/poster.webp`,
  badge: 'NEW · BANOFFEE VALLEY · 12 SCENES',
  synopsisPara1:
    'Half-hidden in the morning grass along Orchard Wall terraces lies a curious folding brass trumpet. When Hugo Glass wakes its shining rings, it obeys a single thought—carrying one neighbour’s voice straight into another neighbour’s shop!',
  synopsisPara2:
    'One cheeky compliment sends Chef Bananaby beaming over his trays, sparks a runaway kindness loop straight to Nora Nectarsill’s fruit stall, and leaves Pippa Bolt wondering how one brass tube left the whole valley giggling.',
  starring: [
    'Hugo Glass',
    'Pippa Bolt',
    'Chef Bananaby',
    'Nora Nectarsill',
  ],
  scenes: [
    {
      number: 1,
      title: 'The Tube in the Grass',
      image: `${IMG_BASE}/scene-01.webp`,
      imageAlt: 'Hugo Glass kneeling beside Orchard Wall terraces discovering a gleaming folding brass trumpet hidden in the green morning grass',
      narration:
        'A cool morning breeze moved softly across Orchard Wall terraces, carrying sweet banana blossom, damp hillside earth, and distant bakery warmth over green Banoffee Valley. Hugo Glass knelt beside the old mossy stones, staring closely at a small brass tube half-hidden in the grass. It looked folded, forgotten, and quietly stubborn. He tapped it gently with one careful finger. Click. Whirr. Golden rings unfolded, valves rose smoothly, a gleaming bell bloomed open like a sunflower, and tiny musical swirls danced right around his surprised face. The trumpet trembled happily in his palms, as if eagerly waiting for a thought. Hugo smiled slowly, mischievously, picturing someone familiar without saying the name aloud.',
      dialogue: [
        { speaker: 'Hugo Glass', line: 'Oh! You are not broken at all. You are just hiding in the morning grass.' },
        { speaker: 'Hugo Glass', line: 'First, let us see who hears you.' },
      ],
    },
    {
      number: 2,
      title: 'Townsfolk Know That Smile',
      image: `${IMG_BASE}/scene-02.webp`,
      imageAlt: 'Hugo Glass strolling cheerfully down the cobblestone street of Banoffee Valley holding his shining brass trumpet as suspicious neighbours watch',
      narration:
        'Hugo walked briskly down the sunlit cobblestone street carrying the brass trumpet with exaggerated care, boots tapping cheerfully, grin far too angelic to be innocent. Shopkeepers froze mid-sweep beside timber doorways. Aunties paused tightly over wicker shopping baskets. A farmer slowly lowered his morning newspaper over his spectacles. Nobody believed that polished smile for a single second. Children giggled behind stacked apple barrels, while an elderly lady pressed both hands onto her wide straw hat, half-expecting Hugo to tease the valley wind itself. He passed brass lamps, flower boxes, and rolling orchard carts, humming without making a sound. Inside his head, one kind name repeated sweetly as bakery aromas grew richer ahead.',
      dialogue: [
        { speaker: 'Farmer', line: 'That smile means trouble is wearing clean socks.' },
        { speaker: 'Hugo Glass', line: 'Good morning, neighbours! Lovely sunny day for compliments!' },
        { speaker: 'Hugo Glass', line: 'Nearly there.' },
      ],
    },
    {
      number: 3,
      title: 'Opposite the Bakery',
      image: `${IMG_BASE}/scene-03.webp`,
      imageAlt: 'Hugo sitting across the lane opposite Chef Bananaby’s busy bakery, waiting with his brass trumpet for the right moment',
      narration:
        'Opposite Chef Bananaby’s bustling Banoffee Tart Bakery, Hugo sat quietly on a low stone ledge watching the hungry morning queue. Through the glowing leaded windows, golden buns steamed on timber shelves, frosted cakes shone brightly, and the stout chef moved like a cheerful bear among floury trays. Neighbours walked in sleepy and walked out grinning, clutching warm paper bags against their coats. Hugo kept the brass trumpet tucked carefully beside his hip, counting footsteps, door chimes, and laughing voices. A little boy dropped a bun, a sharp-eyed lady rescued it mid-bounce, and everyone burst out laughing together. When the doorway finally thinned for one quiet breath, Hugo stood and brushed green grass from his trousers.',
      dialogue: [
        { speaker: 'Hugo Glass', line: 'Too many people. A proper tease needs timing.' },
        { speaker: 'Hugo Glass', line: 'Now. Someone very kind is about to hear something.' },
      ],
    },
    {
      number: 4,
      title: 'Nora’s Voice, Hugo’s Thought',
      image: `${IMG_BASE}/scene-04.webp`,
      imageAlt: 'Inside the warm bakery, Hugo closes his eyes and blows golden swirls from the brass trumpet while Chef Bananaby freezes in astonishment',
      narration:
        'Inside the bakery, cinnamon heat wrapped around Hugo like a fresh blanket of warm butter and ripe banana. Chef Bananaby turned briskly from the ovens, flour dusting his broad apron and curled moustache, eyebrows already raised for whatever mischief Hugo had smuggled indoors. Hugo lifted the polished brass trumpet smoothly to his mouth, shut both eyes tightly, and pictured Nora Nectarsill with total clarity. Shimmering golden swirls curled straight through the warm air, yet the voice drifting across the counter was not Hugo’s at all. Sweet, ringing, unmistakably Nora, it floated cheerfully beside the buns. The chef froze with his wooden spoon suspended mid-air while Hugo kept his toes wiggling inside his boots.',
      dialogue: [
        { speaker: 'Brass Trumpet (Nora’s Voice)', line: 'Bananaby, your buns are the pride of Banoffee Valley. Nobody bakes with a heart like yours.' },
        { speaker: 'Chef Bananaby', line: 'Nora?' },
      ],
    },
    {
      number: 5,
      title: 'Chef Listens Again',
      image: `${IMG_BASE}/scene-05.webp`,
      imageAlt: 'Chef Bananaby beaming proudly while holding a tray of buns, cupping one ear as if Nora’s compliment still floats through the air',
      narration:
        'Chef Bananaby stood still holding his heavy timber tray of steaming buns, one floury hand cupped hopefully behind his ear, listening to the quiet air as if the lovely compliment might repeat itself. Slowly, his broad round face softened into a beam bright enough to toast walnuts. Years of chilly pre-dawn fires, glowing ovens, and patiently tested recipes suddenly felt wonderfully seen. Puzzled customers glanced toward the empty doorway and back again. Hugo stood small near the display shelf, brass trumpet tucked low, pretending to examine a sponge cake with serious scholarly focus. What had begun as cheeky mischief had blossomed straight into pure happiness, surprising even Hugo himself.',
      dialogue: [
        { speaker: 'Chef Bananaby', line: 'Pride of Banoffee Valley… wait a second. Who said that lovely thing, Hugo?' },
        { speaker: 'Hugo Glass', line: 'The bakery, perhaps. Good ovens always know.' },
      ],
    },
    {
      number: 6,
      title: 'Cake and a Loop',
      image: `${IMG_BASE}/scene-06.webp`,
      imageAlt: 'Hugo enjoying a gleaming slice of banana cream cake at the bakery counter while plotting to send a compliment right back to Nora',
      narration:
        'Grinning broadly beneath his puffy white toque, Chef Bananaby slid a generous slice of warm cake onto the counter, banana cream gleaming softly under the window light. Hugo took one ecstatic bite and very nearly forgot mischief forever. Nearly. While chewing happily, a bright new thought balloon blossomed inside his head: Nora standing at Market Square, guarding her glossy apples, suddenly hearing the chef’s booming voice praise her fruit stall right out of thin air. Hugo grinned knowingly at his plate, wiped one tiny crumb from his chin, and packed the remaining cake tidily inside a tied bakery box. The chef hummed behind the counter, still radiating warm pride as Hugo stepped politely toward the door.',
      dialogue: [
        { speaker: 'Chef Bananaby', line: 'For bringing good words into my bakery. Going home?' },
        { speaker: 'Hugo Glass', line: 'Straight home. No market. No Nora. No loop.' },
      ],
    },
    {
      number: 7,
      title: 'Cake Box, Scared Street',
      image: `${IMG_BASE}/scene-07.webp`,
      imageAlt: 'Hugo marching joyfully toward Market Square holding a cake box and the brass trumpet as townsfolk step back laughing nervously',
      narration:
        'Hugo marched briskly toward the lively marketplace carrying his tied cake box in one hand and the shining brass trumpet in the other, that sunrise grin spreading wide again. The street noticed instantly. A tailor backed neatly inside his chalky doorway. Two aunties clutched their woven baskets like shields against sudden comedy. Curious children trotted merrily behind at a respectful safe distance, eager not to miss a single syllable. Hugo swept past Sweet Shop Bend, brass streetlamps, painted flower carts, and the distant stone bridge view while cool ridge breezes ruffled his hair. Warm banana cake smelled heavenly through the cardboard lid. Ahead rose market bells, cheerful sellers, and splashing fountain water.',
      dialogue: [
        { speaker: 'Auntie', line: 'Now he has cake and trumpet. Town is finished.' },
        { speaker: 'Hugo Glass', line: 'Fear not! I am only collecting friendship.' },
        { speaker: 'Farmer', line: 'That is what worries us.' },
      ],
    },
    {
      number: 8,
      title: 'Waiting in Market Square',
      image: `${IMG_BASE}/scene-08.webp`,
      imageAlt: 'Hugo sitting patiently on the edge of the sparkling Market Square fountain watching Nora Nectarsill serve neighbours at her colourful fruit stall',
      narration:
        'Banoffee Terrace Market opened wide and vibrant beneath the sunlit sky, its stone fountain sparkling merrily while the tall brass clocktower watched calmly overhead. Timber stalls overflowed with polished orchard apples, curved golden bananas, green pears, woven ribbons, honey jars, and bright meadow blossoms. Hugo sat patiently along the cool fountain rim, bakery box tucked neatly beside his boots and brass trumpet resting across his knees. Good teasing, he was quickly discovering, demanded real patience. Across the cobblestones, Nora Nectarsill worked tirelessly—laughing with shoppers, offering samples to shy children, and tucking an extra plump plum into an old gentleman’s basket. When the morning queue finally cleared, Hugo rose slowly with gentle resolve.',
      dialogue: [
        { speaker: 'Hugo Glass', line: 'She works hard for everyone here. She truly deserves a proper compliment today.' },
        { speaker: 'Hugo Glass', line: 'Your turn right now, Nora.' },
      ],
    },
    {
      number: 9,
      title: 'Nora Protects Her Fruits',
      image: `${IMG_BASE}/scene-09.webp`,
      imageAlt: 'Nora Nectarsill shielding her stacked orchard apples with both hands as Hugo approaches carrying the brass trumpet behind his cake box',
      narration:
        'Nora spotted Hugo crossing the cobblestones and immediately spread both protective hands wide across her finest pyramid of glossy apples. Her bright eyes narrowed shrewdly behind her spectacles while her flower-woven braid swung neatly across her apron. Hugo halted politely a polite pace away, brass trumpet visible in front and the tied cake box hidden innocently behind his shoulder. She folded her arms firmly, refusing to surrender a single plum without clear guarantees. Slowly, Hugo’s mischievous grin melted into something quieter, steadier, almost deeply respectful. He raised the brass trumpet gently without a hint of bragging, waiting quietly for her cautious nod before breathing a single soft note.',
      dialogue: [
        { speaker: 'Nora Nectarsill', line: 'Stop there, Hugo Glass! My fruits have done nothing to you.' },
        { speaker: 'Hugo Glass', line: 'I come in peace.' },
        { speaker: 'Nora Nectarsill', line: 'Words from you usually run away laughing.' },
        { speaker: 'Hugo Glass', line: 'Then listen to someone else.' },
      ],
    },
    {
      number: 10,
      title: 'Chef’s Voice, Nora’s Hug',
      image: `${IMG_BASE}/scene-10.webp`,
      imageAlt: 'Golden musical swirls rising from Hugo’s trumpet as Nora gasps with joy and wraps him in a big grateful hug beside her fruit baskets',
      narration:
        'Hugo lifted the gleaming trumpet softly to his lips and pictured Chef Bananaby clearly: his booming laugh, his flour-dusted apron, and the generous heart warming every oven tray in Banoffee Valley. Luminous golden swirls rose brightly above the fruit baskets, and suddenly the chef’s unmistakable deep, cheerful voice echoed warmly across the stall. Nora gasped aloud, both hands flying straight to her rosy cheeks as she spun around searching the bustling cobblestones for her old bakery friend. Only Hugo stood quietly before her, clutching the glowing brass tube and failing heroically to hide his smile. Before he could blink, Nora pulled him straight into a huge, joyful hug.',
      dialogue: [
        { speaker: 'Brass Trumpet (Chef’s Voice)', line: 'Nora, your fruits are sunshine with skins. Banoffee Valley tastes sweeter because of your hands.' },
        { speaker: 'Nora Nectarsill', line: 'Bananaby? You brought his words?' },
      ],
    },
    {
      number: 11,
      title: 'Two Fruits for Hugo',
      image: `${IMG_BASE}/scene-11.webp`,
      imageAlt: 'Nora Nectarsill smiling warmly as she places a shining red apple and ripe golden banana into Hugo Glass’s hands beside the market stalls',
      narration:
        'Wiping one happy tear beside her spectacles, Nora reached carefully across her wooden crates—choosing neither the smallest fruit nor the slightly bruised one, but two gleaming beauties glowing in the golden afternoon light. She placed a crisp red apple and a spotless banana gently into Hugo’s hands like royal treasure. Hugo blinked down at his unexpected haul: warm banana cake from the chef, shining orchard fruit from Nora, two friendly compliments travelling in a bright happy loop, and not a single angry neighbour anywhere in sight. Around them, market bells chimed softly and the stone fountain splashed cheerily. Hugo’s pocket of mischief felt lighter, warmer, and quietly proud.',
      dialogue: [
        { speaker: 'Nora Nectarsill', line: 'For the bravest little messenger in all of Banoffee Valley.' },
        { speaker: 'Hugo Glass', line: 'Honestly, I only meant to tease.' },
        { speaker: 'Nora Nectarsill', line: 'Then tease kindly much more often, Hugo.' },
      ],
    },
    {
      number: 12,
      title: 'Pippa Is Puzzled',
      image: `${IMG_BASE}/scene-12.webp`,
      imageAlt: 'At the fountain, Hugo shares cake and fruit with a puzzled Pippa Bolt as golden swirls sneak from the trumpet behind his back',
      narration:
        'Back beside the sparkling fountain, Hugo gladly shared his slice of banana cream cake and polished orchard fruit with Pippa Bolt, grinning like a boy who had bottled pure afternoon sunshine. The open cake box rested neatly on the stone ledge, shiny red apple offered, yellow banana gleaming beside the wicker basket, and the brass trumpet tucked hastily behind his coat—though three sneaky golden swirls still floated upward. Pippa pushed her aviator goggles up onto her red polka-dot bandana, resting one curious hand against her chin as she studied both distant doorways waving warmly across the square. Before Hugo could bluff, the trumpet quietly rescued him in Pippa’s very own voice.',
      dialogue: [
        { speaker: 'Pippa Bolt', line: 'Cake from Chef. Fruits from Nora. Both waving behind you. What exactly did you collect today?' },
        { speaker: 'Brass Trumpet (Pippa’s Voice)', line: 'Hugo is innocent.' },
        { speaker: 'Hugo Glass', line: 'Eat first. Questions digest better.' },
      ],
    },
  ],
};
