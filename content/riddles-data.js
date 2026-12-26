/* ============================================================
   TOFFEETOWNS · content/riddles-data.js
   Pure data-driven Riddle Engine.
   Every riddle is a reusable template where town name, local
   treat, landmark, and event details are injected dynamically!
   Ready to move 1-to-1 into Firestore:
     apps/toffeetowns/riddles/{templateId}
   ============================================================ */

export const RIDDLE_TEMPLATES = [
  {
    id: 'pod-sweet',
    tag: 'INGREDIENT MYSTERY',
    question: ({ townName }) => `In ${townName}, I begin inside a dark pod and end up as a warm morning treat. What am I?`,
    clue: 'Check the roasting barns and the morning cocoa kettle.',
    options: [
      { id: 'a', label: 'Chocolate', correct: true, reply: 'Spot on! Every sweet workshop starts with good roasted cocoa pods.' },
      { id: 'b', label: 'Peppermint', correct: false, reply: 'Peppermint is a cool green leaf — not a pod!' },
      { id: 'c', label: 'Flour', correct: false, reply: 'Flour is milled from golden wheat grains.' },
    ],
  },
  {
    id: 'golden-grain',
    tag: 'BAKERY CLUE',
    question: ({ townName }) => `I am milled from golden grains so ${townName}’s ovens can bake fluffy morning loaves. What am I?`,
    clue: 'Look for dusty aprons near the warm stone bakery steps.',
    options: [
      { id: 'a', label: 'Flour', correct: true, reply: 'Bullseye! Not a single bun or tart crust rises without it.' },
      { id: 'b', label: 'Syrup', correct: false, reply: 'Sweet and sticky, yes — but never milled from grain!' },
      { id: 'c', label: 'Mint', correct: false, reply: 'Mint refreshes the tea kettle rather than lifting dough.' },
    ],
  },
  {
    id: 'melting-cane',
    tag: 'MARKET NOTE',
    question: ({ treat }) => `I come from cane or beets and melt softly into golden caramel for today’s ${treat}. What am I?`,
    clue: 'Stored in dry wooden barrels right beside the brass scale.',
    options: [
      { id: 'a', label: 'Sugar', correct: true, reply: 'Sweet guess — right on the mark!' },
      { id: 'b', label: 'Snow', correct: false, reply: 'Snow melts, sure, though it makes terrible caramel!' },
      { id: 'c', label: 'Hazelnut', correct: false, reply: 'Crunchy and tasty, not melted from cane.' },
    ],
  },
  {
    id: 'cool-leaf',
    tag: 'WELLNESS TIP',
    question: ({ townName }) => `I am a cool green leaf steeped at ${townName}’s apothecary whenever a chilly breeze blows through. What am I?`,
    clue: 'Ask the Town Physician for the brightest green teacup.',
    options: [
      { id: 'a', label: 'Mint', correct: true, reply: 'Refreshing! You clearly know the apothecary shelf.' },
      { id: 'b', label: 'Vanilla', correct: false, reply: 'Vanilla comes from aromatic orchid pods.' },
      { id: 'c', label: 'Cocoa', correct: false, reply: 'Cocoa is warm and roasted — not a cool green leaf.' },
    ],
  },
  {
    id: 'landmark-bell',
    tag: 'TOWN EVENT',
    question: ({ landmark }) => `I ring softly near ${landmark} whenever a morning delivery pulls in right on schedule. What am I?`,
    clue: 'Look high above the square archway for gleaming polished brass.',
    options: [
      { id: 'a', label: 'Brass Bell', correct: true, reply: 'Clear as a chime! Every boat captain listens for that ring.' },
      { id: 'b', label: 'Pie Crust', correct: false, reply: 'Delicious, though notoriously quiet when announcing arrivals!' },
      { id: 'c', label: 'Tram Ticket', correct: false, reply: 'Paper tickets punch softly — they never echo across the quay.' },
    ],
  },
  {
    id: 'floating-post',
    tag: 'TRANSPORT DISPATCH',
    question: ({ townName, event }) => `I drift above ${townName} carrying sealed letters for ${event || 'the morning festival'}. What am I?`,
    clue: 'Spot the colourful striped canopy soaring past the roof tiles.',
    options: [
      { id: 'a', label: 'Mail Balloon', correct: true, reply: 'Sky-high accuracy! That balloon never misses a rooftop drop.' },
      { id: 'b', label: 'Caramel Barrel', correct: false, reply: 'Far too heavy to float on a morning breeze!' },
      { id: 'c', label: 'Signal Tower', correct: false, reply: 'Signal towers stay firmly bolted along the pier.' },
    ],
  },
];

/**
 * Injects any town/event context into the standard reusable riddle templates.
 * Example: buildRiddleSet({ townId: 'caramel-cove', townName: 'Caramel Cove', treat: 'Sea-Salt Caramel Pie' })
 */
export function buildRiddleSet({
  townId = 'caramel-cove',
  townName = 'Caramel Cove',
  treat = 'Sea-Salt Caramel Pie',
  landmark = 'the town clocktower',
  event = 'today’s market morning',
} = {}) {
  const ctx = { townId, townName, treat, landmark, event };
  return RIDDLE_TEMPLATES.map((tpl) => ({
    id: `${townId}-${tpl.id}`,
    tag: tpl.tag,
    question: typeof tpl.question === 'function' ? tpl.question(ctx) : tpl.question,
    clue: tpl.clue,
    options: tpl.options,
  }));
}

