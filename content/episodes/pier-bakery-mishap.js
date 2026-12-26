/* ============================================================
   TOFFEETOWNS · content/episodes/pier-bakery-mishap.js
   THIRD COMPLETE REAL EPISODE PACK!
   "The Pier Bakery Mishap" — Caramel Cove · Gossip Files
   Poster + 15 hilarious PNG panels (from OneDrive Caramel_Cove/Story_3).
   Starring (4 main cast on cards):
     Pipkin Nutterby · Bella Daisy · Baker Bramble · Julie Frost
   ============================================================ */

const IMG_BASE = '/images/toffeetowns/stories/story-03';

export const PIER_BAKERY_MISHAP = {
  id: 'caramel-cove-gossip-pier-bakery-mishap',
  townId: 'caramel-cove',
  townName: 'Caramel Cove',
  categoryId: 'gossip',
  categoryLabel: 'Gossip Files',
  title: 'The Pier Bakery Mishap',
  wordTitle: 'THE PIER BAKERY MISHAP',
  price: 100,
  poster: `${IMG_BASE}/poster.webp`,
  badge: 'NEW · 15 SCENES · COMEDY',
  synopsisPara1:
    'It’s Caramel Cove’s 47th Annual Cake Extravaganza, and Pipkin Nutterby has a “wild idea” to help Baker Bramble win: the Frosting Turbine Mark One—complete with a striped straw and mustard “for science.”',
  synopsisPara2:
    'With Governess Caramelia Salt judging at noon and gazette reporter Julie Frost hunting for front-page gold, what could possibly go wrong? Spoiler: a pirate seagull, flying caramel, and the stickiest chase on Harbour Pier!',
  starring: [
    'Pipkin Nutterby',
    'Bella Daisy',
    'Baker Bramble',
    'Julie Frost',
  ],
  scenes: Array.from({ length: 15 }, (_, i) => {
    const num = i + 1;
    const pad = String(num).padStart(2, '0');
    const beats = [
      {
        title: 'The 47th Annual Cake Banner',
        narration:
          'A giant crimson banner snapped cheerfully above the town fountain announcing Caramel Cove’s 47th Annual Cake Extravaganza—judged by Governess Caramelia Salt herself! Pigeons scattered past flying letters as the town’s proudest grandma pedalled past grumbling about last year’s “too spongy” sponge cake verdict.',
        dialogue: [
          { speaker: 'Grandma Post', line: 'Last year he judged my sponge cake “too spongy.” It’s a SPONGE cake, you walnut!' },
          { speaker: 'Pipkin', line: 'This Saturday is going to be deliciously unforgettable!' },
        ],
      },
      {
        title: 'Wild Ideas at Sunrise',
        narration:
          'Pipkin bounced straight toward Pier Bakery wearing his favourite “Wild Ideas” shirt and a backpack bursting with suspiciously shiny brass odds and ends. Bella trotted alongside clutching her notebook, already preparing to catch whatever frosting flew sideways.',
        dialogue: [
          { speaker: 'Bella', line: 'Last time you said “wild idea,” three hats ended up stuck to the awning.' },
          { speaker: 'Pipkin', line: 'That was science! This time we have a striped straw!' },
        ],
      },
      {
        title: 'Baker Bramble’s Big Dream',
        narration:
          'Inside Pier Bakery, Baker Bramble Mortimer dusted flour across the grand oak counter like a general preparing for battle. Every rival oven in Caramel Cove steamed fiercely this morning, and Bramble vowed his triple-tier caramel masterpiece would finally sweep the golden fork.',
        dialogue: [
          { speaker: 'Baker Bramble', line: 'No shortcuts, no gizmos, no flying utensils—just pure honest baking!' },
          { speaker: 'Pipkin', line: 'Right! Pure honest baking… plus one tiny turbine.' },
        ],
      },
      {
        title: 'Press Enters the Square',
        narration:
          'Sporting her Caramel Cove Gazette hat and sharpest pencil, Julie Frost skipped onto the sunlit pier sniffing out the weekend’s biggest scoop. Whenever Pipkin smiled like that near a bakery door, front-page gold was practically guaranteed.',
        dialogue: [
          { speaker: 'Julie Frost', line: 'Quiet baking wins ribbons, sure—but loud baking sells newspapers!' },
          { speaker: 'Bella', line: 'Keep your camera dry, Julie. Just in case.' },
        ],
      },
      {
        title: 'Secret Blueprints',
        narration:
          'Down beside the timber crates, Pipkin unrolled a wildly enthusiastic blueprint covered in arrows, sprinkles, and question marks. Bella tilted her head twice, trying to work out which end pointed toward the cake and which end pointed toward the harbour.',
        dialogue: [
          { speaker: 'Bella', line: 'Why is there a yellow rubber duck bolted beside the pressure dial?' },
          { speaker: 'Pipkin', line: 'Every serious bakery machine needs a safety squeak!' },
        ],
      },
      {
        title: 'Borrowing Ingredients',
        narration:
          'Gathering warm caramel sauce, extra whipped cream, and one mystery jar nobody read the label on, the crew stocked the workbench fast. The kitchen smelled heavenly—and sounded increasingly suspicious.',
        dialogue: [
          { speaker: 'Baker Bramble', line: 'Wait—is that yellow mustard bottle sitting next to my vanilla?!' },
          { speaker: 'Pipkin', line: 'Strictly for science, Bramble! Not a drop touches the cake… probably!' },
        ],
      },
      {
        title: 'Assembling the Contraption',
        narration:
          'Bolts clinked, bellows wheezed, and tape wrapped proudly around humming brass pipes as the crew fitted the final striped nozzle right onto the Frosting Turbine Mark One. Even the bakery floorboards seemed to hold their breath.',
        dialogue: [
          { speaker: 'Bella', line: 'Please tell me there’s an OFF switch.' },
          { speaker: 'Pipkin', line: 'Of course! It’s right behind the duck!' },
        ],
      },
      {
        title: 'The Frosting Turbine Mark One',
        narration:
          'With a proud sweep of both arms, Pipkin unveiled his masterpiece right on the flour-dusted counter—bellows gleaming, mustard bottle strapped tight, and rubber duck perched nobly on top! Baker Bramble’s moustache drooped in pure horrified disbelief.',
        dialogue: [
          { speaker: 'Pipkin', line: 'Behold! The Frosting Turbine Mark One! It will frost your cake in three seconds!' },
          { speaker: 'Baker Bramble', line: 'This looks like a raccoon built it!' },
          { speaker: 'Rubber Duck', line: 'SQUEAK!' },
        ],
      },
      {
        title: 'Three, Two, Frost!',
        narration:
          'Against every sensible rule in Caramel Cove, the first puff fired straight out of the striped straw—painting a surprisingly neat swirl before the bellows inhaled twice as much caramel as planned!',
        dialogue: [
          { speaker: 'Bella', line: 'Uh oh… the pressure dial just passed “Fluffy” and hit “Hold Onto Your Hat”!' },
          { speaker: 'Pipkin', line: 'Quick, duck behind the mixing bowl!' },
        ],
      },
      {
        title: 'Caramel Liftoff',
        narration:
          'WHOOSH! One gloriously sticky fountain of golden sea-salt caramel arched cleanly across Pier Bakery, crowning counters, aprons, and one startled tabby cat with shiny ribbons of sweetness.',
        dialogue: [
          { speaker: 'Baker Bramble', line: 'My masterpiece! My hat! My eyebrows!!' },
          { speaker: 'Julie Frost', line: 'Hold still, Bramble—this lighting is incredible!' },
        ],
      },
      {
        title: 'Out Onto the Pier',
        narration:
          'Bursting through the swinging bakery doors in a glorious caramelized blur, the runaway sweetness trailed straight out onto the sunlit wooden pier—drawing cheers, gasps, and forty very curious eyeballs.',
        dialogue: [
          { speaker: 'Pipkin', line: 'Good news: it definitely frosted something!' },
          { speaker: 'Bella', line: 'Bad news: it frosted the entire zip code!' },
        ],
      },
      {
        title: 'The Pirate Seagull Arrives',
        narration:
          'From high above the lighthouse spire swept the boldest seagull in Caramel Cove—wearing a tiny pirate bandana and leading an eager squadron straight toward the sweetest aroma on the harbour.',
        dialogue: [
          { speaker: 'Bella', line: 'Seagulls at twelve o’clock—and their captain looks very organized!' },
          { speaker: 'Baker Bramble', line: 'Nobody touches my glaze without a napkin!!' },
        ],
      },
      {
        title: 'Sticky Stampede',
        narration:
          'Cobblestones sparkled gold beneath flying sprinkles as townsfolk leaped aside laughing wildly, cheering both the valiant baker and the world’s most determined pastry-chasing flock.',
        dialogue: [
          { speaker: 'Pipkin', line: 'Should we ring the harbour bell or hand out spoons?' },
          { speaker: 'Bella', line: 'Spoons! Definitely spoons!' },
        ],
      },
      {
        title: 'Scoop of the Century',
        narration:
          'Perched cleanly beside the wooden barrel, Julie Frost scribbled furiously across her spiral notepad while happily biting into a warm caramel pastry—already picturing tomorrow’s boldest front-page headline.',
        dialogue: [
          { speaker: 'Julie Frost', line: 'Baker covered in caramel! Seagulls everywhere! Pipkin involved? Best photos yet!' },
          { speaker: 'Pipkin', line: 'Spell “Wild Ideas” with two exclamation marks!' },
        ],
      },
      {
        title: 'Above the Fold!',
        narration:
          'As Baker Bramble sprinted heroically across Harbour Pier pursued by the bandana-wearing pirate gull, Julie Frost grinned from ear to ear. Caramel Cove might not have won a quiet ribbon—but it had definitely baked the funniest front page in forty-seven years!',
        dialogue: [
          { speaker: 'Julie Frost', line: 'This is an incredible story! This is going above the fold!' },
          { speaker: 'Baker Bramble', line: 'Next year… I’m using a SPOON!!' },
        ],
      },
    ][i];

    return {
      number: num,
      title: beats.title,
      image: `${IMG_BASE}/scene-${pad}.webp`,
      imageAlt: `The Pier Bakery Mishap — Scene ${pad}: ${beats.title}`,
      narration: beats.narration,
      dialogue: beats.dialogue,
    };
  }),
};

