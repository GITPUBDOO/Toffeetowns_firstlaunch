/* ============================================================
   TOFFEETOWNS · content/tone-guide.js
   Canonical Voice, Tone & Section-Description Format for the
   entire app and Data Engine.

   HOUSE RULE:
   1. Every major section heading gets a warm, charming, lightly
      funny 2-line description spanning full container width.
   2. Zero corporate/sales jargon — speak like a cheerful harbour
      neighbour welcoming a friend off the morning tram.
   3. World era: retro-analog (electricity, rotary dial phones,
      steam engines, electric trams, vacuum-tube radios, CRT
      monitors, electric beacon buoys — NO medieval lanterns).
   4. Cast separation:
        • Town Duos    → young Hero Duos only (no age labels)
        • Town Faction → Mayors, Rebels Reps, Townsfolk & Reporters
                         (never young Hero Duos)
   5. Transport Matrix (content/transport-matrix.js):
        • 4 tram towns (Éclair Square, Nougat Node, Brownie Crossroads, Cocoa Canyon)
        • 5 non-tram towns (Caramel Cove, Butterscotch Bay, Peppermint Peaks, Pistachio Pines, Peanut Butter Falls)
        • 1 optional tram town (Banoffee Valley)
        • Zero-pollution Bosses-vs-Rebels conflicts over space, noise, sunlight & footsteps!
   ============================================================ */

export const TOFFEETOWNS_TONE = Object.freeze({
  brandVoice: 'Warm, grounded, witty, neighbourly, playfully curious',
  descriptionRule: '2 crisp, inviting full-width lines under every major heading',
  era: 'retro-analog',
  sectionDescriptions: {
    whatsHappening:
      'From humming electric trams and harbour radio whispers to cheeky capital mix-ups, something delightful is always brewing across all ten towns. Choose a doorway below, enjoy the full artwork, and tap any story’s arrow to uncover the surprise waiting inside!',
    dashboard:
      'Every doorway below opens a brand-new corner of Caramel Cove—where steam whistles greet the dawn and clever neighbours always have a secret up their sleeve. Chase a free daily anecdote, peek inside a Hero Duo’s toolkit, or settle into a 16-scene theatre premiere!',
    treasury:
      'Think of Cocoa Coins as your pocket tram pass to Caramel Cove’s funniest shows, cheeky council debates, and canal mysteries—spend them any way you like, and never worry about them expiring while you sip your tea!',
    faction:
      'Big speeches, bigger biscuits, and delightfully silly little details! Follow Mayors, Rebels Reps, and sharp-eyed Town Reporters who happily interview both sides and print the funniest quotes right beside each other.',
    bytes:
      'Every Hero Duo carries a pocket gadget, a secret shortcut, and one unforgettable laugh! Step right inside their world of sketches, electric signal beacons, and wonderfully bold plans.',
    airwaves:
      'The hall bulbs are warm, the radio dial is humming, and velvet curtains are ready to rise! Settle into your balcony seat for illustrated episodes filled with mysteries, giggles, and novel-style dialogue.',
    twist:
      'A runaway tram-ferry, a missing clock gear, or a sideways parade—trouble in ChocoBrook is always half-mystery and half-giggle! Pick a scenario and help a neighbour save the day.',
  },
});

