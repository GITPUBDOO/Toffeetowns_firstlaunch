/* ============================================================
   TOFFEETOWNS · content/episodes/missing-pecans-lock-two.js
   SECOND COMPLETE REAL EPISODE PACK!
   "The Missing Pecans of Lock Two" — Caramel Cove · Trade Files
   (Poster: The Traveller's Kit · Case 01)
   16 illustrated WebP panels + poster + UNIQUE novel-style scenes
   aligned strictly to the exact scene beats, clues & full cast from
   dialogues.md (replacing its repeated placeholder dialogue lines).
   ============================================================ */

const IMG_BASE = '/images/toffeetowns/stories/boat-that-forgot-pecans';

export const MISSING_PECANS_LOCK_TWO = {
  id: 'caramel-cove-trade-missing-pecans',
  townId: 'caramel-cove',
  townName: 'Caramel Cove',
  categoryId: 'trade',
  categoryLabel: 'Trade Files',
  title: 'The Missing Pecans of Lock Two',
  wordTitle: 'THE MISSING PECANS OF LOCK TWO',
  price: 100,
  poster: `${IMG_BASE}/poster.webp`,
  badge: 'NEW · CASE 01 · 16 SCENES',
  synopsisPara1:
    'A giant chocolate seashell appears beside Caramel Cove’s lighthouse pier just as the festival steamer arrives carrying cocoa—and zero pecans! Baker Bramble’s sacks are empty, Sheriff Sterling’s manifest code CC-BNV-17 doesn’t match, and a bent lock pin points straight toward Lock Two.',
  synopsisPara2:
    'Opening their brand-new Traveller’s Kit, Pipkin Nutterby and Bella Daisy join Captain Winston, Julie Frost, and twelve Harbour regulars across Swanmere Park, the forge, and the cargo yard. Will they uncover the pecans before tomorrow’s festival?',
  starring: [
    'Pipkin Nutterby',
    'Bella Daisy',
    'Captain Winston',
    'Julie Frost',
  ],
  scenes: [
    {
      number: 1,
      title: 'Seashell Chocolate',
      image: `${IMG_BASE}/scene-01.webp`,
      imageAlt: 'Pipkin, Bella, and Captain Winston inspecting a giant chocolate seashell beside Harbour Market',
      narration:
        'Morning sunlight gleamed over Harbour Market when Pipkin spotted something impossible resting right beside the lighthouse wall: a giant chocolate seashell, shiny as a brass bell and smelling warmly of sea-salt caramel! Bella crouched down beside him, squinting at the faint harbour dust clinging to its ridges. Captain Winston lowered his brass spyglass and scratched his silver beard with a puzzled grin.',
      dialogue: [
        { speaker: 'Pipkin', line: 'Captain Winston, did the tide just gift us the biggest sweet in Caramel Cove?' },
        { speaker: 'Captain Winston', line: 'Steady, lad—that’s a decoy shell off a canal cargo crate. Somebody swapped it off the early run!' },
        { speaker: 'Bella', line: 'And look right beside the crack—toasted pecan crumbs leading straight toward the bakery!' },
      ],
    },
    {
      number: 2,
      title: 'Pecans Missing',
      image: `${IMG_BASE}/scene-02.webp`,
      imageAlt: 'Empty pecan sacks discovered at Baker Bramble Mortimer’s bakery',
      narration:
        'Inside the bustling bakery, Baker Bramble Mortimer stood frozen before a neat row of empty woven sacks—every single pecan for tomorrow’s festival pies had vanished! The caramel kettles were already bubbling, the ovens glowing cozy and hot. Even little Chester peered into the last crumpled bag, hoping one runaway nut had simply slept in.',
      dialogue: [
        { speaker: 'Baker Bramble', line: 'Twelve full sacks ordered, twelve empty bags delivered—how am I meant to top two hundred festival pies?' },
        { speaker: 'Chester', line: 'Maybe the squirrels signed up as dock clerks while nobody was looking!' },
        { speaker: 'Bella', line: 'Save the ovens, Bramble. If those pecans left the harbour, they left a trail behind.' },
      ],
    },
    {
      number: 3,
      title: 'Manifest Twist',
      image: `${IMG_BASE}/scene-03.webp`,
      imageAlt: 'Sheriff Sterling checking the cargo manifest showing cocoa arrived instead of pecans',
      narration:
        'Sheriff Sterling spread the crumpled shipping manifest right across the quay post and tapped one crisp ink stamp twice. The morning steamer had checked in cleanly with heavy cocoa sacks—yet zero pecans appeared on the unloading ledger! Pipkin peered upside down at the harbour stamp, noticing a faint smudge beside the lock number.',
      dialogue: [
        { speaker: 'Sheriff Sterling', line: 'According to official ink, Caramel Cove received cocoa… and a whole lot of thin air.' },
        { speaker: 'Pipkin', line: 'Then the boat forgot our pecans—or somebody traded its shopping list before Lock Two!' },
        { speaker: 'Bella', line: 'Check the cargo yard tracks. Heavy crates never tiptoe.' },
      ],
    },
    {
      number: 4,
      title: 'Cargo Yard Tracks',
      image: `${IMG_BASE}/scene-04.webp`,
      imageAlt: 'Gideon pointing out rope fibres and cart tracks left by the Sweet Horizon',
      narration:
        'Over in the sunny cargo yard, lock engineer Gideon Brasslock knelt beside a pair of fresh timber wheel ruts curling cleanly toward the eastern basin. Caught on an iron mooring ring fluttered a frayed curl of blue-striped rope—the exact tie carried aboard the freighter Sweet Horizon! Pipkin tucked the sample safely into their Traveller’s Kit pocket.',
      dialogue: [
        { speaker: 'Gideon', line: 'Only one hull in the cove drags its bow rope that neatly—the Sweet Horizon.' },
        { speaker: 'Pipkin', line: 'And she didn’t turn toward Market Quay. She swung straight toward the side lock!' },
        { speaker: 'Bella', line: 'Good! Now let’s ask Julie Frost to show us every lock on the canal map.' },
      ],
    },
    {
      number: 5,
      title: 'Three Locks Map',
      image: `${IMG_BASE}/scene-05.webp`,
      imageAlt: 'Bella and Julie Frost examining the canal map marking Lock 1 Éclair, Lock 2 Cocoa Canyon, and Lock 4 Banoffee',
      narration:
        'Beside the stone canal bend, gazette reporter Julie Frost adjusted her round glasses and laid her wide hand-drawn map across the timber table. Three locks gleamed beneath bright brass padlocks: Lock 1 toward Éclair Square, Lock 2 linking Cocoa Canyon, and Lock 4 curving toward Banoffee Valley. Bella tapped Lock 2 with a triumphant finger as Julie’s pen raced across her field notebook.',
      dialogue: [
        { speaker: 'Julie Frost', line: 'Every lock rang in on the rotary line this morning—except Lock 2, which missed its 7:15 check.' },
        { speaker: 'Bella', line: 'That’s our missing window! The Sweet Horizon paused right at the Cocoa Canyon turn.' },
        { speaker: 'Pipkin', line: 'Don’t print the headline yet, Julie—we still have to find out why!' },
      ],
    },
    {
      number: 6,
      title: 'Investigation Desk',
      image: `${IMG_BASE}/scene-06.webp`,
      imageAlt: 'Bella, Sheriff Sterling, and Julie Frost decoding cargo tag CC-BNV-17',
      narration:
        'Back at the harbour investigation desk, Sheriff Sterling lined up three stamped brass tags under the bright desk lamp. One tag stood out immediately: CC-BNV-17—Caramel Cove’s prefix crossed neatly beside Banoffee’s route code! Julie Frost copied the number in bold ink while Bella measured the ink slant with her scout ruler.',
      dialogue: [
        { speaker: 'Bella', line: 'Look at CC-BNV-17. Someone patched two route codes onto one crate before sunrise.' },
        { speaker: 'Sheriff Sterling', line: 'No pirate work here—just a very sleepy clerk with an over-enthusiastic rubber stamp.' },
        { speaker: 'Julie Frost', line: 'My readers are going to laugh all week if that’s true!' },
      ],
    },
    {
      number: 7,
      title: 'Cat Shadow',
      image: `${IMG_BASE}/scene-07.webp`,
      imageAlt: 'Thaddeus spotting a sneaking cat shadow beside the electric signal switch',
      narration:
        'Near the evening switch box, dock-hand Thaddeus shone his bright electric torch across the timber planks—and jumped half a foot straight up when a giant whiskered shadow leaped past the lever! It was only the harbour’s plump ginger cat chasing a stray pecan across the boards, completely unaware it had startled half the night watch.',
      dialogue: [
        { speaker: 'Thaddeus', line: 'Hold everything! Either that’s a ten-foot smuggler or the cat ate the manifest!' },
        { speaker: 'Pipkin', line: 'Good news, Thaddeus—just one very hungry cat pushing a clue straight toward the wall.' },
        { speaker: 'Bella', line: 'And look—she dropped a fresh pecan shell right under the signal lever!' },
      ],
    },
    {
      number: 8,
      title: 'Garland Waiting',
      image: `${IMG_BASE}/scene-08.webp`,
      imageAlt: 'Mrs Petalworth waiting with fresh sugar-lily festival garlands',
      narration:
        'Outside the bright flower stall, Mrs. Petalworth stood cradling armloads of sugar-lily garlands braided specially for the festival pier. Every ribbon stood tied, every stem misted crisp—only the main pecan arch still waited for its golden ribbons. Bella promised cheerfully that the market square would smell of toasted pecans before dawn.',
      dialogue: [
        { speaker: 'Mrs. Petalworth', line: 'My sugar lilies are ready to dance, dear—they just need their pecan pies for company!' },
        { speaker: 'Bella', line: 'Keep those ribbons tied tight. We’re three clues away from cracking the whole case.' },
        { speaker: 'Pipkin', line: 'And save a tiny daisy for our Traveller’s Kit notebook!' },
      ],
    },
    {
      number: 9,
      title: 'Paid In Pecans',
      image: `${IMG_BASE}/scene-09.webp`,
      imageAlt: 'Sir Goldwhistle checking the barrel ledger alongside a curious harbour dog',
      narration:
        'On the sunny quay wall, visiting auditor Sir Goldwhistle adjusted his waistcoat and clicked rapidly through his golden pocket calculator. Beside his boots sat a cheerful harbour dog guarding a wooden barrel ledger marked PAID IN PECANS! Pipkin grinned from ear to ear as Sir Goldwhistle read out a hilarious old barter rule buried on page twelve.',
      dialogue: [
        { speaker: 'Sir Goldwhistle', line: 'Good heavens! An old bridge fee lets barges pay a “temporary toll” in one barrel of pecans.' },
        { speaker: 'Pipkin', line: 'Wait—you mean somebody paid the canal toll with Baker Bramble’s festival pies?!' },
        { speaker: 'Bella', line: 'At least we know who’s got the crunchiest ledger in the Commonwealth!' },
      ],
    },
    {
      number: 10,
      title: 'Bent Lock Pin',
      image: `${IMG_BASE}/scene-10.webp`,
      imageAlt: 'Blacksmith Crumblewise and Gideon inspecting a bent lock pin at the forge',
      narration:
        'Inside the glowing forge, Blacksmith Crumblewise gently rotated a twisted brass lock pin beneath Gideon’s sharp eye. The pin hadn’t snapped in a storm—it had been wedged sideways right when the morning barge nudged Lock Two shut in a hurry! One steady tap of Crumblewise’s hammer straightened the groove cleanly back into place.',
      dialogue: [
        { speaker: 'Crumblewise', line: 'Soft metal tells honest stories. Somebody jammed this pin trying to rush the tide.' },
        { speaker: 'Gideon', line: 'Now the gate will swing open like warm butter—let’s take this straight back to Lock Two!' },
        { speaker: 'Pipkin', line: 'The Sweet Horizon won’t be hiding for much longer!' },
      ],
    },
    {
      number: 11,
      title: 'Park Deduction',
      image: `${IMG_BASE}/scene-11.webp`,
      imageAlt: 'Bella, Gideon, and Julie Frost piecing together the timeline in Swanmere Park',
      narration:
        'Beneath the dappled oaks of Swanmere Park, Bella lined all four clues neatly across the wooden bench: the giant decoy shell, the CC-BNV-17 stamp, the bent lock pin, and the old barter receipt. Gideon whistled low while Julie Frost flipped to a fresh front-page column. Every crooked piece finally snapped together into one crystal-clear picture.',
      dialogue: [
        { speaker: 'Bella', line: 'The barge never lost the pecans—it parked them safely behind Lock Two when the pin jammed!' },
        { speaker: 'Gideon', line: 'And tagged the crate with Banoffee’s spare stencil so nobody mixed it up with Cocoa Canyon!' },
        { speaker: 'Julie Frost', line: 'Brilliant! Mystery solved before afternoon tea—let’s check with the Governess!' },
      ],
    },
    {
      number: 12,
      title: 'Festival Tomorrow',
      image: `${IMG_BASE}/scene-12.webp`,
      imageAlt: 'Caramelia Salt and Sheriff Sterling checking the festival deadline',
      narration:
        'At the sunny town hall steps, Governess Caramelia Salt checked the great clocktower chime while Sheriff Sterling tipped his badge briskly. Tomorrow’s grand festival banners already snapped cheerfully in the coastal breeze, and every neighbour waited eagerly for word from Lock Two. With one polite nod, Caramelia gave the scouts full harbour clearance to bring the shipment home.',
      dialogue: [
        { speaker: 'Caramelia Salt', line: 'You have until sunset before the festival bells ring. Bring those pecans home safely!' },
        { speaker: 'Sheriff Sterling', line: 'Consider the canal lane cleared—and the clerk’s rubber stamp confiscated till Monday!' },
        { speaker: 'Bella', line: 'Count on us, Governess!' },
      ],
    },
    {
      number: 13,
      title: 'Rope Fibres',
      image: `${IMG_BASE}/scene-13.webp`,
      imageAlt: 'Mabel Reedwhistle matching estuary rope fibres near the canal marsh',
      narration:
        'Along the reed-lined estuary bend, marsh grower Mabel Reedwhistle lifted a damp coil of blue-striped twine straight from a wooden stake. It matched the exact fibre Pipkin had tucked inside the Traveller’s Kit back in the cargo yard! Two minutes farther past the water-vanilla beds sat the quietly moored Sweet Horizon, bobbing gently in the amber sunlight.',
      dialogue: [
        { speaker: 'Mabel', line: 'That blue weave belongs to the Sweet Horizon, right past my sweet-cane patch!' },
        { speaker: 'Bella', line: 'Found her! And look at those twelve tidy canvas crates right on deck.' },
        { speaker: 'Pipkin', line: 'Time to rescue the crunchiest cargo in the Commonwealth!' },
      ],
    },
    {
      number: 14,
      title: 'Wrong Flower Boat',
      image: `${IMG_BASE}/scene-14.webp`,
      imageAlt: 'Thaddeus accidentally pulling up alongside a boat overflowing with bright flowers',
      narration:
        'In his excitement, Thaddeus vaulted triumphantly into the nearest canal skiff and waved both arms—only to discover he had boarded Mrs. Petalworth’s floating daisy barge instead! Laughter exploded down the entire towpath as petals rained lightly onto Pipkin’s cap and Thaddeus blushed bright cherry red.',
      dialogue: [
        { speaker: 'Thaddeus', line: 'Aha! Behold the—wait… why do these pecans smell like lavender and daisies?!' },
        { speaker: 'Pipkin', line: 'Wrong boat, Thaddeus! Yours is the one *without* two hundred bouquets!' },
        { speaker: 'Bella', line: 'Keep one daisy for the winner’s podium though—you earned it!' },
      ],
    },
    {
      number: 15,
      title: 'Kit Found',
      image: `${IMG_BASE}/scene-15.webp`,
      imageAlt: 'Gideon, Thaddeus, and Bella recovering the Traveller’s Kit and pecans beside Lock Two',
      narration:
        'Right beside Lock Two’s gleaming newly-fixed gate sat the Sweet Horizon—stacked high with all twelve dry, fragrant sacks of pecans AND a sturdy leather Traveller’s Kit left neatly inside the cabin! Gideon pulled the lever smoothly, the electric lock chimed green, and Thaddeus proudly loaded the very last sack with both hands.',
      dialogue: [
        { speaker: 'Gideon', line: 'Straight pin, clean gate, twelve full sacks—Lock Two is back in business!' },
        { speaker: 'Thaddeus', line: 'This time I checked twice: definitely pecans, zero daisies!' },
        { speaker: 'Bella', line: 'Wait… what’s tucked inside the false bottom of this Traveller’s Kit?' },
      ],
    },
    {
      number: 16,
      title: 'Cocoa Canyon Route',
      image: `${IMG_BASE}/scene-16.webp`,
      imageAlt: 'Pipkin, Bella, and Captain Winston discovering the Cocoa Canyon Route map and brass key inside the Traveller’s Kit',
      narration:
        'As golden twilight washed across Caramel Cove’s quay, Captain Winston opened the Traveller’s Kit to reveal a weathered map labeled **Cocoa Canyon Route**, pinned beneath a crimson wax letter and a gleaming antique brass key! Pipkin’s eyes went round as saucers while Bella clasped her hands in pure delight. Case 01 had ended sweetly—and a far bigger Commonwealth adventure had just begun!',
      dialogue: [
        { speaker: 'Captain Winston', line: 'Keep that key close, scouts—the Cocoa Canyon Route holds secrets older than the harbour!' },
        { speaker: 'Bella', line: 'Twelve sacks saved, one mystery closed… and a whole canyon waiting next!' },
        { speaker: 'Pipkin', line: 'Pack the mints, Bella—we’re chasing that map next!' },
      ],
    },
  ],
};
