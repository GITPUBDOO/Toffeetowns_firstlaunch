/* ============================================================
   TOFFEETOWNS · content/episodes/tuesday-came-twice.js
   FIRST COMPLETE REAL EPISODE PACK!
   "The Day Tuesday Came Twice" — Caramel Cove · Gossip Files
   16 illustrated WebP panels + poster + full v2 dialogues (avg 135w).
   ============================================================ */

const IMG_BASE = '/images/toffeetowns/stories/tuesday-came-twice';

export const TUESDAY_CAME_TWICE = {
  id: 'caramel-cove-gossip-tuesday-twice',
  townId: 'caramel-cove',
  townName: 'Caramel Cove',
  categoryId: 'gossip',
  categoryLabel: 'Gossip Files',
  title: 'The Day Tuesday Came Twice',
  wordTitle: 'THE DAY TUESDAY CAME TWICE',
  price: 100,
  poster: `${IMG_BASE}/poster.webp`,
  badge: 'NEW · 16 SCENES · REAL EPISODE',
  synopsisPara1:
    'Dawn paints Caramel Cove’s canals gold—but every clock insists it is Tuesday again! Shadows point backwards toward yesterday, the ginger cat remembers both mornings, and Marta the baker accidentally bakes two hundred loaves before breakfast.',
  synopsisPara2:
    'With the missing town-clock gear locked away before sunset, Pipkin Nutterby and Bella Daisy race across Harbour Row, the school, the mill, and the clinic. Will Wednesday ever arrive—or is Caramel Cove stuck in Tuesday forever?',
  starring: [
    'Pipkin Nutterby',
    'Bella Daisy',
    'Pinky & Inky',
    'Marta',
  ],
  scenes: [
    {
      number: 1,
      title: 'Dawn — Tuesday Again',
      image: `${IMG_BASE}/panel-01.webp`,
      imageAlt: 'Pipkin and Bella standing on the canal bridge staring at the town clock as shadows stretch the wrong way',
      narration: 'Dawn painted the zigzag canal gold, but Caramel Cove woke up wrong. Pipkin stood on the bridge in his red plaid shirt, compass shining, staring at the town clock. Bella stood beside him, same height, braids neat, yellow daisy in her hand. Yesterday had been Tuesday. Everyone remembered Tuesday. So why did the clock say Tuesday again? Their shadows stretched the wrong way across the stones. The ginger cat stepped neatly around a puddle that was not there yet, as if remembering a splash from yesterday. Below them, boat bells rang exactly as they had yesterday, and the whole town began repeating itself.',
      dialogue: [
        { speaker: 'Pipkin', line: 'Bella, if Tuesday came twice, do we get breakfast twice?' },
        { speaker: 'Bella', line: 'First we check the newspaper. Then breakfast.' },
      ],
    },
    {
      number: 2,
      title: 'The Daily Says Tuesday Again',
      image: `${IMG_BASE}/panel-02.webp`,
      imageAlt: 'Pinky and Inky reading The Chocolate Daily outside the Sheriff and Marshals office',
      narration: 'Outside the Sheriff and Marshals office, stout Pinky and thin Inky shared one copy of The Chocolate Daily, as always. Pipkin and Bella arrived, Bella holding an identical copy. The headline was the same headline as yesterday: TUESDAY AGAIN! Underneath, smaller print warned: Gear back by sunset, or Wednesday cancelled forever. Pinky read it twice, hoping it would improve. Pipkin looked at their shadows, pointing firmly towards yesterday, and checked the clock tower hands trembling near the red sunset mark.',
      dialogue: [
        { speaker: 'Pinky', line: 'I bought this newspaper yesterday. I want yesterday to refund me.' },
        { speaker: 'Inky', line: 'Pink, if Wednesday is cancelled, tomorrow is Tuesday. Again. Forever.' },
        { speaker: 'Bella', line: 'Then we find that gear before sunset. I shall check the bakery next.' },
      ],
    },
    {
      number: 3,
      title: 'Two Hundred Loaves',
      image: `${IMG_BASE}/panel-03.webp`,
      imageAlt: 'Marta the baker standing before two hundred loaves at Honeyberry Bakery',
      narration: 'At Honeyberry Bakery, Bella found Marta the baker standing before a mountain of bread. Yesterday Marta had baked one hundred loaves for the Wednesday festival. This morning, repeating Tuesday, she had baked one hundred more before remembering. Now two hundred loaves filled the shelves, the counter, and one surprised chair. The cat trotted in and sat beside yesterday’s warm spot, waiting for its Tuesday fish bun, second time. Customers bought loaves, returned loaves they remembered buying, and bought them again, while Marta wrote every sale down twice.',
      dialogue: [
        { speaker: 'Marta', line: 'Bella, I have festival bread, breakfast bread, and bread for people who only came to look.' },
        { speaker: 'Bella', line: 'The cat remembers both Tuesdays. That is clue two.' },
        { speaker: 'Marta', line: 'If Wednesday never comes, tomorrow I bake a third hundred.' },
      ],
    },
    {
      number: 4,
      title: 'Shadows Walking Backwards',
      image: `${IMG_BASE}/panel-04.webp`,
      imageAlt: 'Bella placing her daisy on the bridge railing to trace its backwards shadow',
      narration: 'Pipkin met Bella back on the bridge, where she placed her daisy on the railing and watched its shadow carefully. Morning shadows should fall one way. This shadow fell the other, stubborn, pointing back towards yesterday. Pipkin waved at his own shadow. It seemed to wave back late. Bella drew the bridge, the canal bend, and the shadow’s direction in her notebook. Already the shadows reached the bridge’s sunset stones, although it was only mid-morning.',
      dialogue: [
        { speaker: 'Bella', line: 'Clue one: shadows wrong. Clue two: the cat remembers. We need clue three.' },
        { speaker: 'Pipkin', line: 'Mine is rude, but at least it is honest.' },
        { speaker: 'Bella', line: 'Time is leaking towards sunset, Pipkin. We split up. Harbour for you, clockmaker for me.' },
      ],
    },
    {
      number: 5,
      title: 'Harbour Row Unloads Twice',
      image: `${IMG_BASE}/panel-05.webp`,
      imageAlt: 'Tobias the Port Master stamping his ledger twice as the same boat unloads at Harbour Row',
      narration: 'At Harbour Row, Pipkin found Tobias the Port Master watching the same boat unload the same crates for the second Tuesday. The captain raised his hat at the same post, yawned in the same place, and demanded his Tuesday lunch again. Tobias stamped his ledger twice, then stared at the two stamps. A crate marked FRAGILE was carried ashore, loaded back by mistake, and carried ashore again to applause. Pipkin promised to beat sunset, and ran before the boat could repeat him too.',
      dialogue: [
        { speaker: 'Tobias', line: 'That boat unloaded yesterday, Pipkin. Same crates, same captain, same yawn.' },
        { speaker: 'Pipkin', line: 'He even yawns on schedule. Tuesday is copying itself!' },
        { speaker: 'Tobias', line: 'If Wednesday is cancelled forever, the Wednesday ferry never sails.' },
      ],
    },
    {
      number: 6,
      title: 'The Missing Gear',
      image: `${IMG_BASE}/panel-06.webp`,
      imageAlt: 'Ambrose the clockmaker examining the empty gear space inside the town-clock model',
      narration: 'Bella followed the quieter trail to Ambrose the clockmaker, whose workshop ticked, tocked, and politely disagreed about the hour. Ambrose held his magnifying glass over the town-clock model. One round space stood empty where an important gear should turn. Behind him, half-finished festival bunting hid under a cloth, quickly covered when Bella looked. Every clock in the workshop ticked slower than the one before it, as if time itself were getting tired.',
      dialogue: [
        { speaker: 'Ambrose', line: 'A clock without its gear cannot step into Wednesday, Bella.' },
        { speaker: 'Bella', line: 'Clue three: the missing gear. When did you last see it?' },
        { speaker: 'Ambrose', line: 'Yesterday. Which is also today. If it is not seated by sunset, Tuesday locks forever.' },
      ],
    },
    {
      number: 7,
      title: 'The Bell Sends Class Home',
      image: `${IMG_BASE}/panel-07.webp`,
      imageAlt: 'Clara the teacher ringing the Canalbend School bell as pupils march out and straight back in',
      narration: 'At Canalbend School, Pipkin arrived as Clara the teacher rang the morning bell once, clearly and correctly. The bell answered with the end-of-day tune. Cheering, the whole class packed their bags, marched out, then heard the start-of-day tune and marched straight back in, carrying yesterday’s homework and yesterday’s excuses. One boy handed in his homework, received it back marked, and handed it in again, hoping for a better mark the second time.',
      dialogue: [
        { speaker: 'Clara', line: 'Children, nobody has finished school twice before lunch.' },
        { speaker: 'Pipkin', line: 'Clara, your bell’s shadow is pointing at yesterday too.' },
        { speaker: 'Clara', line: 'If Wednesday is cancelled, the test is cancelled.' },
      ],
    },
    {
      number: 8,
      title: 'Swanmere Park Meeting',
      image: `${IMG_BASE}/panel-08.webp`,
      imageAlt: 'Bella and Inky beside the pond at Swanmere Park as swans repeat yesterday’s turns',
      narration: 'At Swanmere Park, Bella met Inky beside the pond, where the swans repeated yesterday’s proud turns. Inky unfolded The Chocolate Daily again. Same headline. He turned it upside down, hoping for newer news underneath. The cat dodged a swan’s splash before the swan shook, remembering Tuesday’s soaking. Above them, afternoon shadows stretched very long indeed, although lunch had barely finished. Sunset was coming much too fast.',
      dialogue: [
        { speaker: 'Inky', line: 'Still Tuesday. Even upside down, it refuses to be Wednesday.' },
        { speaker: 'Bella', line: 'No new clues. These three must lead us to the gear.' },
        { speaker: 'Inky', line: 'The cat remembers. Follow the cat’s Tuesday.' },
      ],
    },
    {
      number: 9,
      title: 'Questioning the Cat',
      image: `${IMG_BASE}/panel-09.webp`,
      imageAlt: 'Pipkin, Bella, and Pinky questioning the ginger cat seated on a harbour barrel',
      narration: 'Pipkin, Bella, and Pinky followed the cat to Harbour Row, where their chief witness sat on a barrel, washing one paw innocently. Pinky opened his notebook. Pipkin crouched to cat height, very serious. The cat blinked, trotted to the fish stall, and waited for the fish it had been given yesterday, at exactly yesterday’s minute. Then it trotted towards its favourite Tuesday sleeping places, tail high, expecting them to follow before sunset.',
      dialogue: [
        { speaker: 'Pipkin', line: 'Where were you on Tuesday? Both Tuesdays. Answer carefully.' },
        { speaker: 'Bella', line: 'It remembers the fish, the splash, everything. It lived Tuesday twice and kept both.' },
        { speaker: 'Pinky', line: 'Witness confirms. Witness also wants fish.' },
      ],
    },
    {
      number: 10,
      title: 'Time Tea at Willowherb Clinic',
      image: `${IMG_BASE}/panel-10.webp`,
      imageAlt: 'Miriam the physician calmly holding two identical patient lists at Willowherb Clinic',
      narration: 'Bella and Pipkin followed the cat’s trail to Willowherb Clinic, where Miriam the physician stayed calm, a useful thing in a repeating town. Miriam held two identical patient lists, one for each Tuesday. The same names appeared twice, with the same medicines, the same coughs, and the same brave notes. Outside, Miriam’s shadow leaned the wrong way across the herbs, still pointing at Tuesday.',
      dialogue: [
        { speaker: 'Miriam', line: 'Then we check both lists, drink time tea, and guess nothing. Panic makes poor medicine.' },
        { speaker: 'Bella', line: 'Miriam, if Wednesday is cancelled forever, your Wednesday patients never arrive.' },
        { speaker: 'Miriam', line: 'Then find that gear, Bella. Towns, like people, need tomorrow.' },
      ],
    },
    {
      number: 11,
      title: 'The Mill Wheel Backwards',
      image: `${IMG_BASE}/panel-11.webp`,
      imageAlt: 'Walter the miller beside the Old Mill wheel turning slowly backwards',
      narration: 'Pipkin reached the Old Mill as its great wheel turned backwards, slowly and proudly, like it had invented a new dance. Walter the miller stood with a flour sack on his shoulder. Yesterday’s wheat was being milled again, and flour for Marta’s two hundred loaves kept arriving whether anyone ordered it or not. A flour sack burst softly, turning Pipkin white from hat to shoes. Pipkin shook off a small flour cloud and ran on.',
      dialogue: [
        { speaker: 'Walter', line: 'Forty years I have milled forwards. Today, backwards. Very modern.' },
        { speaker: 'Pipkin', line: 'It is counting down, Walter. Slow, slower, slowest.' },
        { speaker: 'Walter', line: 'Sunset is nearer than it should be, lad.' },
      ],
    },
    {
      number: 12,
      title: 'Crates Unloaded Twice',
      image: `${IMG_BASE}/panel-12.webp`,
      imageAlt: 'Felix the trader inspecting crates freshly stamped Tuesday a second time',
      narration: 'In the warehouse district, Bella found Felix the trader unloading crates he had already unloaded yesterday. His crew carried each crate ashore, stamped it Tuesday, then found it back on the boat and carried it ashore again. Felix had paid them twice and owed them lunch twice. Long wrong shadows filled the warehouse windows. If sunset came first, Wednesday’s shipment would be cancelled forever.',
      dialogue: [
        { speaker: 'Felix', line: 'Bella, I sent these to Brownie Crossroads. They came back before breakfast.' },
        { speaker: 'Felix', line: 'Tuesday again! Officially, expensively, still Tuesday.' },
        { speaker: 'Bella', line: 'Felix, the crates did not travel back. The day travelled back around them.' },
      ],
    },
    {
      number: 13,
      title: 'The Boat Yard Meeting',
      image: `${IMG_BASE}/panel-13.webp`,
      imageAlt: 'Owen the boat builder holding a wooden plank stamped Tuesday beside a half-built boat',
      narration: 'At the boat yard, Pipkin and Bella met again beside Owen the boat builder and a half-built boat on wooden frames. Owen held a plank stamped TUESDAY. He had stamped it yesterday, launched the boat yesterday, and found both boat and plank back this morning. Owen christened the boat with lemonade for the second time, and the boat slid back onto its frame, looking rather embarrassed. Owen wished them luck, twice, and the heroes ran.',
      dialogue: [
        { speaker: 'Owen', line: 'I stamp once, Pipkin. Timber does not stamp itself.' },
        { speaker: 'Pipkin', line: 'Bakery, harbour, school, mill, warehouse. Tuesday is stuck everywhere.' },
        { speaker: 'Bella', line: 'The cat remembers both Tuesdays, and always returns to one sleeping place. Its basket. In the tower.' },
      ],
    },
    {
      number: 14,
      title: 'Ambrose Confesses',
      image: `${IMG_BASE}/panel-14.webp`,
      imageAlt: 'The ginger cat curled around the gleaming golden missing clock gear inside the clock tower',
      narration: 'In the clock tower, Pipkin and Bella found the cat curled in its basket, paws around something round and golden: the missing gear. Ambrose climbed the last steps behind them, saw the gear, and finally told the truth. He had promised the children musical chimes and bunting, then remembered too late. One extra day had seemed kind. Instead, the gear popped out, the cat curled around it, and Tuesday repeated. Outside, the sun touched the rooftops.',
      dialogue: [
        { speaker: 'Ambrose', line: 'I turned the clock back one day. I had forgotten the Wednesday festival preparations, and I panicked.' },
        { speaker: 'Bella', line: 'That is why the cat remembers both. It slept on the gear, outside the repeat.' },
        { speaker: 'Pipkin', line: 'And the shadows point back because time is pulled back.' },
      ],
    },
    {
      number: 15,
      title: 'Reset Before Sunset',
      image: `${IMG_BASE}/panel-15.webp`,
      imageAlt: 'Pipkin, Bella, and Ambrose carefully seating the golden gear back into the great clock wheel',
      narration: 'There was no crowd and no shouting, because important things need few hands and full attention. Pipkin held the gear steady. Bella counted its teeth aloud, twice, to be certain. Ambrose guided the great wheel with gentle fingers, listening for the click that meant home. The gear slid into place moments before sunset. Every clock stopped, the silence felt enormous, then the tower ticked, strong and ordinary and wonderful. Below, bakery, harbour, and school bells rang once each, correctly, and every shadow swung the right way.',
      dialogue: [
        { speaker: 'Pipkin', line: 'Everyone push on three. One, two, Wednesday, go!' },
        { speaker: 'Ambrose', line: 'Careful. Time dislikes being shoved, and I have shoved it enough.' },
        { speaker: 'Bella', line: 'Listen. That quiet is Wednesday knocking.' },
      ],
    },
    {
      number: 16,
      title: 'Wednesday at Last',
      image: `${IMG_BASE}/panel-16.webp`,
      imageAlt: 'Pinky and Inky proudly holding Wednesday At Last outside the Sheriff office as a cat-shaped shadow points back to Tuesday',
      narration: 'On Wednesday morning, Pipkin and Bella joined Pinky and Inky outside the Sheriff and Marshals office. Inky unfolded The Chocolate Daily. A brand-new headline announced: WEDNESDAY AT LAST! Across the canal, boats left Harbour Row on new routes, Marta shared festival loaves, and Clara prepared a fair Wednesday test. Then Bella saw it on the office wall: a cat-shaped shadow, still pointing towards Tuesday. From somewhere nearby came a small, knowing meow.',
      dialogue: [
        { speaker: 'Pinky', line: 'New headline! I shall celebrate responsibly, with extra jam.' },
        { speaker: 'Inky', line: 'Wednesday is not cancelled. Officially, in print.' },
        { speaker: 'Bella', line: 'We kept Wednesday, Pipkin.' },
        { speaker: 'Pipkin', line: 'And breakfast is new again.' },
      ],
    },
  ],
};

