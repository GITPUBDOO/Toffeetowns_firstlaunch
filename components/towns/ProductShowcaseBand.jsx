'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/ProductShowcaseBand.jsx
   "WHAT'S ON YOUR MIND?" — Product-Grounded Quick Story Picker!
   - Replaces the old "mood" phrasing with "What's on Your Mind?"
   - Each of the 5 product pages shows 3 playful choices grounded
     STRICTLY to that product's own world & cast:
       • anecdotes → daily town whispers
       • bytes     → young Hero Duos only
       • faction   → adult Mayors, Rebels Rep & Town Reporters only
       • airwaves  → full 16-scene theatre shows
       • puzzles   → interactive 3-stage mysteries
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';

const PRODUCT_SETS = {
  anecdotes: [
    {
      id: 'an-1',
      label: '☕ Morning Gossip',
      color: '#16a34a',
      town: 'Caramel Cove',
      cast: 'Baker Bramble Mortimer · Julie Frost',
      productLabel: 'Town Anecdotes · FREE',
      title: 'Two Hundred Loaves Before Dawn',
      pitch: 'Catch the lightest morning chatter straight from Harbour Row and cast your vote in today’s Rumour Quiz.',
      funFact: 'Fun fact: Every vote feeds tomorrow’s The Chocolate Daily poll!',
      image: '/images/toffeetowns/commonwealth/caramel-cove.webp',
      href: '/town-anecdotes',
    },
    {
      id: 'an-2',
      label: '📡 Signal Surprise',
      color: '#2563eb',
      town: 'Peppermint Peaks',
      cast: 'Harbour Dispatch · Summit Relay',
      productLabel: 'Town Anecdotes · FREE',
      title: 'The Blinking Buoy Message',
      pitch: 'One unexpected electric signal chime woke three towns early—tap through three crisp scenes to decode it.',
      funFact: 'Fun fact: Complete 5 weekly anecdotes for a keepsake postcard!',
      image: '/images/toffeetowns/commonwealth/peppermint-peaks.webp',
      href: '/town-anecdotes',
    },
    {
      id: 'an-3',
      label: '❓ Street Riddle',
      color: '#d97706',
      town: 'Nougat Node',
      cast: 'Station Clerks · Market Regulars',
      productLabel: 'Town Anecdotes · FREE',
      title: 'The Brass Whistle Mystery',
      pitch: 'Quick 1-question brain teaser straight from the express platform—earn +25 Legacy Points in one clever guess.',
      funFact: 'Fun fact: Zero coins needed—Anecdotes are always FREE!',
      image: '/images/toffeetowns/commonwealth/nougat-node.webp',
      href: '/town-anecdotes',
    },
  ],
  bytes: [
    {
      id: 'by-1',
      label: '🧭 Canal Scouts',
      color: '#2563eb',
      town: 'Caramel Cove',
      cast: 'Pipkin Nutterby & Bella Daisy',
      productLabel: 'Town Duos · Hero Duo',
      title: 'The Electric Beacon Scouts’ Logbook',
      pitch: 'Peek inside brass signal relays, pocket notebooks, and the funniest lock-gate shortcuts in Caramel Cove.',
      funFact: 'Fun fact: Pipkin’s compass still leans gently toward the bakery!',
      image: '/images/toffeetowns/commonwealth/caramel-cove.webp',
      href: '/town-bytes',
    },
    {
      id: 'by-2',
      label: '✈️ Sky Mechanics',
      color: '#e6534a',
      town: 'Banoffee Valley',
      cast: 'Hugo Glass & Pippa Bolt',
      productLabel: 'Town Duos · Hero Duo',
      title: 'Windmill Wrenches & Glider Wings',
      pitch: 'Check out patched striped sails, sky-map doodles, and the day a runaway balloon stole a picnic basket.',
      funFact: 'Fun fact: Pippa calls every bumpy landing a “surprise shortcut.”',
      image: '/images/toffeetowns/commonwealth/banoffee-valley.webp',
      href: '/town-bytes',
    },
    {
      id: 'by-3',
      label: '🛠️ Capital Tinkerers',
      color: '#7c3aed',
      town: 'Éclair Square',
      cast: 'Dinku Tinkerwell & Nella Nudgepot',
      productLabel: 'Town Duos · Hero Duo',
      title: 'Dinku’s Pockets & Nella’s Sketchbook',
      pitch: 'Explore gadget-stuffed satchels, clever drawings, and cheerful survival tricks around the gilded square.',
      funFact: 'Fun fact: Dinku keeps three spare brass paperclips for emergencies.',
      image: '/images/toffeetowns/commonwealth/eclairs-square.webp',
      href: '/town-bytes',
    },
  ],
  faction: [
    {
      id: 'fc-1',
      label: '🍪 Biscuit Debates',
      color: '#db2777',
      town: 'Caramel Cove',
      cast: 'Caramelia Salt · Captain Winston · Julie Frost (Press)',
      productLabel: 'Town Faction · 7 Scenes',
      title: 'The Caramel Cove Council Capers',
      pitch: 'Big speeches. Bigger biscuits. Follow seven hilarious moments as council members debate ducks, bells, and missing muffins!',
      funFact: 'Fun fact: Julie Frost happily prints the funniest quote from both sides!',
      image: '/images/toffeetowns/commonwealth/caramel-cove.webp',
      href: '/town-faction?file=caramel-cove-council-capers',
    },
    {
      id: 'fc-2',
      label: '🧐 Grand Inspections',
      color: '#2563eb',
      town: 'Éclair Square',
      cast: 'High Mayor Pompelmoose · Mastermind Whiskerton',
      productLabel: 'Town Faction · 12 Scenes',
      title: 'The Inspection Day Disaster',
      pitch: 'Twelve polished spyglasses, one chart held sideways, and cheeky mix-ups that prove serious rules rarely stay straight.',
      funFact: 'Fun fact: Only 2 towns openly stand with the Rebels… so far!',
      image: '/images/toffeetowns/commonwealth/world-dossier-politics.jpg',
      href: '/town-faction?file=inspection-day-disaster',
    },
    {
      id: 'fc-3',
      label: '🗞️ Press & Taxes',
      color: '#d97706',
      town: 'Éclair Square',
      cast: 'Fisherman Whimsley · Capital Clerks · Town Reporter',
      productLabel: 'Town Faction · 12 Scenes',
      title: 'The Sweet Tax Trouble',
      pitch: 'When the capital taxes light bulbs and sugar spoons, traders reply politely in exact stacks of tiny copper coins.',
      funFact: 'Fun fact: Counting took so long the evening parcel chute stayed unlocked!',
      image: '/images/toffeetowns/commonwealth/world-dossier-trade.jpg',
      href: '/town-faction?file=sweet-tax-trouble',
    },
  ],
  airwaves: [
    {
      id: 'aw-1',
      label: '🕰️ Clock Mystery',
      color: '#ea580c',
      town: 'Caramel Cove',
      cast: 'Pipkin Nutterby · Bella Daisy · Pinky & Inky · Marta',
      productLabel: 'Town Airwaves · Gossip Files',
      title: 'The Day Tuesday Came Twice',
      pitch: 'Shadows point backwards, Marta bakes 200 loaves, and the missing clock gear threatens to cancel Wednesday forever!',
      funFact: 'Fun fact: Use Hide Dialogue inside to view all 16 scenes full-screen!',
      image: '/images/toffeetowns/stories/tuesday-came-twice/poster.webp',
      href: '/town-playhouse?townId=caramel-cove&fileId=gossip#tuesday-came-twice',
    },
    {
      id: 'aw-2',
      label: '📦 Harbour Capers',
      color: '#2563eb',
      town: 'Caramel Cove',
      cast: 'Pipkin Nutterby · Bella Daisy · Captain Winston · Julie Frost',
      productLabel: 'Town Airwaves · Trade Files',
      title: 'The Missing Pecans of Lock Two',
      pitch: 'Crack open the Traveller’s Kit, inspect a giant chocolate shell, and trace twelve missing pecan sacks across the locks!',
      funFact: 'Fun fact: Scene 16 reveals the secret Cocoa Canyon Route key!',
      image: '/images/toffeetowns/stories/boat-that-forgot-pecans/poster.webp',
      href: '/town-playhouse?townId=caramel-cove&fileId=trade#caramel-cove-trade-missing-pecans',
    },
    {
      id: 'aw-3',
      label: '📻 All 5 Story Files',
      color: '#16a34a',
      town: 'All 10 Towns',
      cast: 'Town Regulars · Visiting Guests',
      productLabel: 'Town Airwaves · Theatre',
      title: 'Explore Every Radio Dial',
      pitch: 'Browse Gossip, Politics, Trade, Transport, and Health Files across all ten Commonwealth towns with your 90-day rewatch pass.',
      funFact: 'Fun fact: Every real episode saves your exact scene % automatically!',
      image: '/images/toffeetowns/heroes/center-hero.jpg',
      href: '/town-playhouse?townId=caramel-cove',
    },
  ],
  puzzles: [
    {
      id: 'pz-1',
      label: '⛴️ Lock Four Rescue',
      color: '#7c3aed',
      town: 'Caramel Cove',
      cast: 'Pipkin Nutterby · Bella Daisy · Captain Winston',
      productLabel: 'Town Twist · Playable Now',
      title: 'The Tram-Ferry That Drifted Sideways',
      pitch: 'Two hundred warm sea-salt caramel pies are wedged across Lock Four! Pick your ally and make three smart calls.',
      funFact: 'Fun fact: You get 1× ally switch (+30 coins) to chase the 10/10 ending!',
      image: '/images/toffeetowns/commonwealth/caramel-cove-canal.jpg',
      href: '/town-puzzles',
    },
    {
      id: 'pz-2',
      label: '🚂 Alpine Hint',
      color: '#2563eb',
      town: 'Peppermint Peaks',
      cast: 'Asher Glow · Aria Bloom',
      productLabel: 'Town Twist · Coming Soon',
      title: 'The Tram That Stopped Mid-Ridge',
      pitch: 'A frosty gust tangled the wintermint flag across the cogwheel switch—preview the next Commonwealth mystery!',
      funFact: 'Fun fact: Hints unlock inside every single stage so nobody gets stuck.',
      image: '/images/toffeetowns/commonwealth/peppermint-peaks.webp',
      href: '/town-puzzles',
    },
    {
      id: 'pz-3',
      label: '🌬️ Windmill Sneak Peek',
      color: '#e6534a',
      town: 'Banoffee Valley',
      cast: 'Hugo Glass · Pippa Bolt',
      productLabel: 'Town Twist · Coming Soon',
      title: 'The Windmill That Whipped Backwards',
      pitch: 'The Great Windmill sent a cheerful cloud of banana cream right past the bakery window—stay tuned for launch!',
      funFact: 'Fun fact: Best, Neutral, and Chaotic endings each award unique cards.',
      image: '/images/toffeetowns/commonwealth/banoffee-valley.webp',
      href: '/town-puzzles',
    },
  ],
};

const PRODUCT_HEADLINES = {
  anecdotes:
    'A fresh harbour whisper, a blinking beacon signal, or a cheeky street riddle? Pick what sparks your curiosity today and hop straight into Caramel Cove’s free daily corner!',
  bytes:
    'Every Hero Duo carries a pocket gadget, a secret shortcut, and one unforgettable laugh! Pick your curiosity below and step right inside their world of sketches and bold plans.',
  faction:
    'Big speeches, bigger biscuits, and delightfully silly little details! Pick a debate below to see how Mayors, Rebels Reps, and Town Reporters turn tiny quirks into front-page laughs.',
  airwaves:
    'The hall bulbs are warm, the radio dial is humming, and velvet curtains are ready to rise! Choose what’s calling your curiosity today and take your balcony seat.',
  puzzles:
    'A runaway tram-ferry, a missing clock gear, or a sideways parade—trouble in ChocoBrook is always half-mystery and half-giggle! Pick a scenario and help a neighbour save the day.',
};

export default function ProductShowcaseBand({ productId = 'bytes' }) {
  const items = PRODUCT_SETS[productId] || PRODUCT_SETS.bytes;
  const [selectedId, setSelectedId] = useState(items[0].id);
  const current = items.find((m) => m.id === selectedId) || items[0];

  return (
    <section className="tt-mm-outer" aria-label="What fun are you picking today?">
      <div className="tt-mm-head is-outside">
        <span className="ch-sec-tag">✦ Quick Story &amp; Case Picker</span>
        <h2>What fun are you <em>picking today?</em></h2>
        <p>{PRODUCT_HEADLINES[productId] || PRODUCT_HEADLINES.bytes}</p>
      </div>

      <div className="tt-mm-band">
        <div className="tt-mm-buttons" role="tablist" aria-label="Choose a story spark">
          {items.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`tt-mm-btn${active ? ' is-active' : ''}`}
                style={{ '--mm-c': item.color }}
                onClick={() => setSelectedId(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="tt-mm-card" style={{ '--mm-c': current.color }}>
          <div className="tt-mm-art">
            <img key={current.image} src={current.image} alt={`${current.town} — ${current.title}`} />
          </div>
          <div className="tt-mm-copy">
            <div className="tt-mm-pills">
              <span className="is-prod">{current.productLabel}</span>
              <span className="is-town">{current.town}</span>
            </div>
            <h3>{current.title}</h3>
            <p className="tt-mm-hero"><strong>Featured:</strong> {current.cast}</p>
            <p className="tt-mm-pitch">{current.pitch}</p>
            <p className="tt-mm-fun">{current.funFact}</p>
            <div className="tt-mm-cta-row">
              <Link href={current.href} className="tt-mm-go-btn" style={{ background: current.color }}>
                Jump In →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
