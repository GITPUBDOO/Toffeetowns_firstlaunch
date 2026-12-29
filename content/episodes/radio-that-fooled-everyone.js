/* ============================================================
   TOFFEETOWNS · content/episodes/radio-that-fooled-everyone.js
   FIRST COMPLETE COCOA CANYON REAL EPISODE PACK!
   "The Radio That Fooled Everyone" — Cocoa Canyon · Gossip Files
   16 illustrated WebP panels + poster (48.47 MB → 4.23 MB, 91.3% saved)
   with lightly punched-up comic dialogues & full Commonwealth continuity!
   ============================================================ */

const IMG_BASE = '/images/cocoa-canyon/airwaves/radio-that-fooled-everyone';

export const RADIO_THAT_FOOLED_EVERYONE = {
  id: 'cocoa-canyon-gossip-radio-fooled-everyone',
  townId: 'cocoa-canyon',
  townName: 'Cocoa Canyon',
  categoryId: 'gossip',
  categoryLabel: 'Gossip Files',
  title: 'The Radio That Fooled Everyone',
  wordTitle: 'THE RADIO THAT FOOLED EVERYONE',
  price: 100,
  poster: `${IMG_BASE}/poster.webp`,
  badge: 'NEW · COCOA CANYON · 16 SCENES',
  synopsisPara1:
    'One unattended brass microphone in Buttercup Park, one mischievous grin from Milo Spark, and suddenly all of Cocoa Canyon is bowing politely to cocoa beans, honouring “Sir Nib” on the balance scales, and applauding the town waterwheel on cue!',
  synopsisPara2:
    'Tiya Bright just wanted data for a harmless school project—instead, their broadcast reaches Éclair Square, rattles High Mayor Pompelmoose and Mastermind Whiskerton, and wakes up an uninvited voice across the valley in Caramel Cove…',
  starring: [
    'Milo Spark',
    'Tiya Bright',
    'Sheriff Jolly Copperpot',
    'Mayor Clement Caskwell',
    'Barnaby Weirbrook',
    'Rowan',
    'Professor Puddifoot',
    'Owen Brassrail',
  ],
  scenes: [
    {
      number: 1,
      title: 'A Curious Crackle in Buttercup Park',
      image: `${IMG_BASE}/scene-01.webp`,
      imageAlt: 'Tiya and Milo standing beside the brass loudspeaker in Buttercup Park as the station operator steps inside',
      narration:
        'Buttercup Park glowed beneath the morning sun. A brass loudspeaker stood by the fountain, its polished bell aimed toward the flower beds and sandstone canyon. Tiya checked her little receiver for their school project while Milo watched the station door like a fox guarding biscuits. A faint crackle hissed through the horn—and Milo leaned in as if it had just whispered a brilliant bad idea.',
      dialogue: [
        { speaker: 'Milo', line: 'Operator’s stepped out! The whole town can hear this speaker, Tiya.' },
        { speaker: 'Tiya', line: 'We’re studying radio reach, Milo—not becoming the reason everyone unplugs their radio.' },
        { speaker: 'Milo', line: 'Just one tiny, harmless announcement. For science!' },
        { speaker: 'Tiya', line: 'One. And absolutely no pretending the Mayor said it.' },
      ],
    },
    {
      number: 2,
      title: 'Milo Takes the Microphone',
      image: `${IMG_BASE}/scene-02.webp`,
      imageAlt: 'Milo grinning at the glowing brass microphone inside the radio house while Tiya watches anxiously',
      narration:
        'Inside the radio house, brass dials gleamed beneath warm amber lamps. The operator had stepped away for a replacement coil, leaving the microphone invitingly unattended. Tiya set her notebook beside the console while Milo slid cleanly into the announcer’s chair. The red “ON AIR” lamp blinked awake—and across the entire canyon, the message sailed out clear as a church bell.',
      dialogue: [
        { speaker: 'Milo', line: 'Attention, Cocoa Canyon! The Mayor requests that everyone bow politely to the nearest cocoa bean!' },
        { speaker: 'Tiya', line: 'Milo! You literally just said the Mayor!' },
        { speaker: 'Milo', line: 'It sounds far more official! Look at that signal needle bounce!' },
        { speaker: 'Tiya', line: 'We’re measuring how far sound travels—not how many neighbours you can fool.' },
        { speaker: 'Milo', line: 'Between us? Those might be the exact same measurement.' },
      ],
    },
    {
      number: 3,
      title: 'A Bean-Sized Emergency',
      image: `${IMG_BASE}/scene-03.webp`,
      imageAlt: 'Mayor Caskwell staring at a cocoa bean beside his teacup as Sheriff Jolly Copperpot bows politely',
      narration:
        'At Town Hall, Mayor Clement Caskwell was reviewing a tidy stack of reports when the radio crackled with his supposed decree. Sheriff Jolly Copperpot glanced solemnly around the desk, spotted a single stray cocoa bean beside the Mayor’s teacup, and gave it a remarkably crisp little bow. Outside the window, half the square was already hunting for beans to greet.',
      dialogue: [
        { speaker: 'Mayor Caskwell', line: 'I requested no such thing! Does this look like an official bean to you?' },
        { speaker: 'Sheriff Jolly', line: 'Just checking whether it heard me, sir. Perhaps it’s a very modest one.' },
        { speaker: 'Mayor Caskwell', line: 'Write down the exact time, Sheriff. If this is an order, I want to know who started it.' },
        { speaker: 'Sheriff Jolly', line: 'Logged neatly, sir—along with one vital note: “Bean remained polite.”' },
      ],
    },
    {
      number: 4,
      title: 'A Bakery Full of Bows',
      image: `${IMG_BASE}/scene-04.webp`,
      imageAlt: 'Customers bowing to cocoa-topped tarts inside Rowan’s warm bakery as Sheriff Jolly inspects a tart',
      narration:
        'Warm cocoa aromas filled Rowan’s bakery as fresh buns lined the wooden shelves. The moment the radio repeated the bean-bowing order, a customer bowed to the counter, an apprentice bowed to a flour sack, and Sheriff Jolly found himself face-to-face with a gleaming tart crowned with a single dignified cocoa bean.',
      dialogue: [
        { speaker: 'Sheriff Jolly', line: 'I am an officer of the peace. I am not bowing to a pastry.' },
        { speaker: 'Rowan', line: 'I only put the bean there for decoration! It hasn’t even applied for office!' },
        { speaker: 'Milo', line: 'Incredible news, Tiya—the message really reached the bakery!' },
        { speaker: 'Tiya', line: 'So did the confusion, Milo. Stop grinning into your notebook.' },
        { speaker: 'Sheriff Jolly', line: 'I’ll question this tart after lunch.' },
        { speaker: 'Rowan', line: 'Good idea. It gets terribly nervous when hungry.' },
      ],
    },
    {
      number: 5,
      title: 'The Bean Gets a Welcome',
      image: `${IMG_BASE}/scene-05.webp`,
      imageAlt: 'Shoppers at Ribbon Market lining up to wave at a cocoa bean resting on a velvet cushion',
      narration:
        'By Ribbon Market, the announcement had escalated into a full-blown civic event. A cheerful vendor placed one gleaming cocoa bean on a plush cushion, shoppers formed a respectful queue, somebody tied on a tiny satin ribbon, and someone else politely offered it a miniature market basket. Tiya stepped between the stalls keeping handcarts moving while Milo tried not to laugh out loud.',
      dialogue: [
        { speaker: 'Fruit Seller', line: 'Heard it clear as a bell! Never knew cocoa beans had civic duties before.' },
        { speaker: 'Milo', line: 'You have to admit—our experiment has a very respectful audience.' },
        { speaker: 'Tiya', line: 'Our experiment has become a bean parade! Let’s keep the carts rolling.' },
        { speaker: 'Sheriff Jolly', line: 'Any witness to this bean’s official appointment?' },
        { speaker: 'Vendor', line: 'None, Sheriff. It just looked available.' },
      ],
    },
    {
      number: 6,
      title: 'One Bean at a Time',
      image: `${IMG_BASE}/scene-06.webp`,
      imageAlt: 'Barnaby Weirbrook measuring a single cocoa bean on a brass balance scale with a wooden ruler while Sheriff Jolly writes in his notebook',
      narration:
        'At the Bean Weighing Yard, Barnaby Weirbrook carefully balanced a single cocoa bean on the giant brass scale—and pulled out a full wooden ruler to check its posture! Workers gathered round suggesting increasingly grand aristocratic titles as Sheriff Jolly scribbled furiously in his leather ledger.',
      dialogue: [
        { speaker: 'Barnaby', line: 'Your weight is respectable. Your official title shall be Sir Nib!' },
        { speaker: 'Sheriff Jolly', line: 'Do we truly have to record every single bean’s title?' },
        { speaker: 'Barnaby', line: 'Only the distinguished ones! Next up: Baron Brown and Duchess Crunch!' },
        { speaker: 'Tiya', line: 'It’s only a listening study, Barnaby—honest!' },
        { speaker: 'Sheriff Jolly', line: 'Then my report officially lists one titled bean and three witnesses.' },
        { speaker: 'Barnaby', line: 'Four, Sheriff—if Sir Nib counts.' },
      ],
    },
    {
      number: 7,
      title: 'The Pavilion Repeats Everything',
      image: `${IMG_BASE}/scene-07.webp`,
      imageAlt: 'Professor Percival Puddifoot, Sheriff Jolly, Milo, and Tiya inside the curved Echo Listening Pavilion',
      narration:
        'At the curved Echo Listening Pavilion, Professor Percival Puddifoot angled a gleaming brass sound horn across the garden while Sheriff Jolly replayed the recorded announcement. The acoustics were so splendid that even a guilty whisper got a second public performance.',
      dialogue: [
        { speaker: 'Professor Puddifoot', line: 'Splendid acoustics! In this pavilion, even a whisper gets a second chance.' },
        { speaker: 'Milo', line: 'Not me!' },
        { speaker: 'Pavilion Echo', line: 'Not me!' },
        { speaker: 'Sheriff Jolly', line: 'Did you just volunteer something, Milo?' },
        { speaker: 'Milo', line: 'Only that the echo is remarkably convincing, sir!' },
        { speaker: 'Professor Puddifoot', line: 'Calm down, everyone—an echo repeats sound, it doesn’t name the announcer.' },
        { speaker: 'Sheriff Jolly', line: 'Funny. I didn’t say I was asking.' },
      ],
    },
    {
      number: 8,
      title: 'The Rooftop Map',
      image: `${IMG_BASE}/scene-08.webp`,
      imageAlt: 'Tiya pinning the Cocoa Canyon map with cocoa beans on a sunny rooftop while Milo holds his portable receiver',
      narration:
        'High on the sunlit rooftop, Tiya spread the town map flat, anchoring every curling corner with cocoa beans. Already her pencil connected the weighing yard, bakery, and pavilion—when Milo’s second broadcast crackled straight up from the valley: “Clap once whenever the waterwheel completes a turn!”',
      dialogue: [
        { speaker: 'Milo', line: 'Cocoa beans make magnificent official map weights.' },
        { speaker: 'Tiya', line: 'Wait—you sent a SECOND broadcast about clapping at the waterwheel?!' },
        { speaker: 'Milo', line: 'One harmless sentence! Listen—it’s pure reception science.' },
        { speaker: 'Tiya', line: 'Listen to the path below. Half the canyon just obeyed!' },
        { speaker: 'Milo', line: 'Excellent signal strength!' },
        { speaker: 'Tiya', line: 'Let’s just hope everyone heard the same sentence.' },
      ],
    },
    {
      number: 9,
      title: 'The Waterwheel’s Applause',
      image: `${IMG_BASE}/scene-09.webp`,
      imageAlt: 'Owen Brassrail enthusiastically conducting townsfolk clapping at different rhythms beside the turning waterwheel and cocoa cart',
      narration:
        'Beside the stone bridge, the wooden waterwheel turned with a cheerful clunk—and Stationmaster Owen Brassrail threw both hands skyward to conduct the crowd! Unfortunately, half the bridge clapped early, half clapped late, and one polite cocoa cart stopped completely to wait for its encore.',
      dialogue: [
        { speaker: 'Owen', line: 'Clap once! Together now—wait, no, you clapped at the cart!' },
        { speaker: 'Tiya', line: 'One cart at a time, please! The beans can cross the bridge without a concert.' },
        { speaker: 'Milo', line: 'Admit it—that broadcast had wonderful rhythm.' },
        { speaker: 'Tiya', line: 'Your broadcast just invented traffic, Milo.' },
        { speaker: 'Owen', line: 'Hold still—I believe I can conduct the cart safely across!' },
        { speaker: 'Tiya', line: 'Please, Owen, don’t.' },
      ],
    },
    {
      number: 10,
      title: 'The Applause Tasting',
      image: `${IMG_BASE}/scene-10.webp`,
      imageAlt: 'Rowan turning the cocoa grinder in the sunny Harvest Tasting Courtyard as delighted guests sip and clap',
      narration:
        'At the Harvest Tasting Courtyard, Rowan gave the cocoa grinder a single turn—and three guests immediately burst into polite applause. Tiya stepped forward, raised a calm hand, and explained that the grinder had zero fan club. Then everyone took one warm sip of cocoa, and the whole courtyard erupted into laughter and real cheers!',
      dialogue: [
        { speaker: 'Guest', line: 'Is the Mayor ordering applause for every kitchen machine now?' },
        { speaker: 'Milo', line: 'Only if the machine is famous!' },
        { speaker: 'Tiya', line: 'Stop helping, Milo! Everyone—forget the wheel and just taste the cocoa.' },
        { speaker: 'Rowan', line: 'Well? Worth a clap?' },
        { speaker: 'Tiya', line: 'Alright—that applause gets to stay.' },
      ],
    },
    {
      number: 11,
      title: 'The Chocolate Daily',
      image: `${IMG_BASE}/scene-11.webp`,
      imageAlt: 'The pressroom editor unfolding a fresh front page reading COCOA CANYON CLAPS ALONG while Milo and Tiya review their map',
      narration:
        'Ink and warm paper scented the pressroom as the editor unfolded a crisp front page: COCOA CANYON CLAPS ALONG! Milo proudly offered to deliver bundles for extra signal data—until a brisk young runner grabbed the very first copy already marked for Éclair Square.',
      dialogue: [
        { speaker: 'Milo', line: 'Makes it sound like the whole canyon started a choir!' },
        { speaker: 'Tiya', line: 'Please print a correction—the Mayor didn’t order a townwide applause day.' },
        { speaker: 'Editor', line: 'Fair enough! I’ll squeeze the truth right beside the weather corner.' },
        { speaker: 'Tiya', line: 'Wait… did that runner just grab the Éclair Square bundle?' },
      ],
    },
    {
      number: 12,
      title: 'Two Capital Reactions',
      image: `${IMG_BASE}/scene-12.webp`,
      imageAlt: 'Split view of High Mayor Pompelmoose in the civic arcade and Mastermind Whiskerton in the reading garden studying The Chocolate Daily',
      narration:
        'By noon, The Chocolate Daily landed squarely in Éclair Square. Beneath the grand civic arcade, High Mayor Pompelmoose frowned over his teacup; across the square, in the leafy reading garden, Mastermind Whiskerton tilted his spectacles over the exact same headline. Neither knew the other had just decided to ask the exact same question.',
      dialogue: [
        { speaker: 'Pompelmoose', line: 'Caskwell is loyal—he’d never order bean-bowing! Ask for the station records immediately.' },
        { speaker: 'Whiskerton', line: 'Wait before accusing him. A loyal mayor can still get blamed for a message he never sent.' },
        { speaker: 'Companion', line: 'Then who do we question, Whiskerton?' },
        { speaker: 'Whiskerton', line: 'Simple—whoever smiled widest when that headline printed.' },
      ],
    },
    {
      number: 13,
      title: 'The Inquiry Arrives',
      image: `${IMG_BASE}/scene-13.webp`,
      imageAlt: 'Mayor Caskwell opening the sealed inquiry inside Assembly Hall surrounded by Sheriff Jolly, Rowan, Tiya, and Milo',
      narration:
        'Cocoa Canyon’s Assembly Hall buzzed as Mayor Caskwell cracked the wax seal from Éclair Square: the capital wanted a complete account before sunrise! Sheriff Jolly flipped open his faithful ledger while Tiya neatly sorted witness cards by time and terrace.',
      dialogue: [
        { speaker: 'Mayor Caskwell', line: 'Éclair Square wants straight answers by sunrise. Give me the facts.' },
        { speaker: 'Sheriff Jolly', line: 'Six eyewitness reports, two clapping rhythms, and one knighted cocoa bean, sir.' },
        { speaker: 'Rowan', line: 'And my grinder took the applause very gracefully, for the record.' },
        { speaker: 'Elderly Taster', line: 'I only clapped AFTER tasting. I have standards.' },
        { speaker: 'Mayor Caskwell', line: 'Splendid—we’ll answer with what people actually heard, not what headlines guessed.' },
      ],
    },
    {
      number: 14,
      title: 'The Station Log',
      image: `${IMG_BASE}/scene-14.webp`,
      imageAlt: 'Sheriff Jolly tapping the leather station ledger beside the glowing radio dial as Milo and Tiya align their map',
      narration:
        'Back inside the quiet radio room, Sheriff Jolly tapped the station ledger beside the glowing dial. Just as Tiya aligned her neat pencil map with every timestamp, a sudden burst of static popped through the speaker—followed unmistakably by one single polite clap.',
      dialogue: [
        { speaker: 'Sheriff Jolly', line: 'The capital wants proof that our radios behave properly.' },
        { speaker: 'Milo', line: 'This dial behaves splendidly! It only crackles when it has something important to say.' },
        { speaker: 'Tiya', line: 'It crackled through my entire breakfast, Milo.' },
        { speaker: 'Sheriff Jolly', line: 'Wait… was that single clap the radio?' },
        { speaker: 'Milo', line: 'Possibly the canyon, Sheriff. Very encouraging acoustics.' },
      ],
    },
    {
      number: 15,
      title: 'The Mayor Sets the Record Straight',
      image: `${IMG_BASE}/scene-15.webp`,
      imageAlt: 'Mayor Caskwell speaking calmly into the brass microphone while Milo holds cue cards and Tiya watches the soundboard',
      narration:
        'Mayor Caskwell leaned gracefully into the brass microphone while Tiya guarded the soundboard and Milo held the cue cards with heroic restraint. The correction broadcast smoothly across every terrace—until the instant Milo clicked the microphone OFF and the receiver needle suddenly jumped off the chart!',
      dialogue: [
        { speaker: 'Mayor Caskwell', line: 'Good evening, Cocoa Canyon. I did not order anyone to bow to beans or applaud machinery.' },
        { speaker: 'Tiya', line: 'Signal’s steady… wait, did somebody just clap again?' },
        { speaker: 'Mayor Caskwell', line: 'If that was the grinder, I congratulate it privately. Goodnight, everyone.' },
        { speaker: 'Milo', line: 'Microphone’s off! Wait—Tiya, why is the receiver still glowing?!' },
      ],
    },
    {
      number: 16,
      title: 'The Frequency That Wasn’t Empty',
      image: `${IMG_BASE}/scene-16.webp`,
      imageAlt: 'Milo, Sheriff Jolly holding two wax-sealed telegrams, and Tiya tracing a red route on the map as the unpowered radio crackles with a call from Caramel Cove',
      narration:
        'With the transmitter completely switched off, Sheriff Jolly set two urgent telegrams onto the desk: Pompelmoose’s gleaming gold seal and Whiskerton’s dark feather—both arriving at dawn! Then the silent radio crackled to life with a clear voice carrying all the way from another town.',
      dialogue: [
        { speaker: 'Sheriff Jolly', line: 'Both telegrams say the exact same thing—they’re arriving at dawn.' },
        { speaker: 'Milo', line: 'Do rival leaders usually show up together?' },
        { speaker: 'Tiya', line: 'Wait… stop talking! The transmitter is OFF, why is someone speaking?!' },
        { speaker: 'Caramel Cove Voice', line: 'Cocoa Canyon, this is Caramel Cove. We heard your Mayor’s correction loud and clear.' },
        { speaker: 'Tiya', line: 'Caramel Cove wasn’t even on our map…' },
        { speaker: 'Caramel Cove Voice', line: 'And we’re not the only town listening.' },
      ],
    },
  ],
};

