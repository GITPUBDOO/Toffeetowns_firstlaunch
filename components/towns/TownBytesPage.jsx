'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/TownBytesPage.jsx
   Dedicated Town Bytes product page (list 50 / launch 35 coins):
   - Full-viewport TownPageHero
   - Hero Duo cards with Share button & direct 99.5dvh × 90vw launch
   - Standardized 99.5dvh × 90vw portal modal with default
     ← Back · ❚❚ Pause · Exit ✕ buttons
   - 3 subpages:
     1) 7-Card Hero Dossier (portrait + stats + habit/gear cards)
     2) "Pack Their Backpack" Mini-Game (+35 LP)
     3) Collector Card & Rewards (+25 LP = 60 LP total, ZERO free coins)
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';
import TownPageHero from '@/components/towns/TownPageHero';
import PauseCardModal from '@/components/towns/PauseCardModal';
import TravellersTalk from '@/components/towns/TravellersTalk';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import ChoiceStageShell from '@/components/games/ChoiceStageShell';
import GLQuickActions from '@/components/greenlight/GLQuickActions';
import { CARAMEL_COVE_STARCAST } from '@/content/caramel-cove-starcast';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';

const BYTE_COST = 35;
const LIST_PRICE = 50;

const BACKPACK_ITEMS = [
  { id: 'rope', label: 'Braided Scout Rope', icon: '🪢', correct: true },
  { id: 'compass', label: 'Brass Canal Compass', icon: '🧭', correct: true },
  { id: 'lantern', label: 'Mint-Oil Mini Lantern', icon: '🏮', correct: true },
  { id: 'anvil', label: 'Giant Iron Anvil', icon: '⚒️', correct: false },
  { id: 'sofa', label: 'Velvet Armchair', icon: '🛋️', correct: false },
  { id: 'snowglobe', label: 'Heavy Glass Snowglobe', icon: '🔮', correct: false },
];

const HERO_DUOS = [
  {
    id: 'harbour-scouts',
    townName: 'Caramel Cove',
    title: 'Pipkin & Bella · Harbour Scout Duo',
    subtitle: '7-Card Dossier · Portraits, Gear, Habits & Secret Map',
    image: CARAMEL_COVE_STARCAST[0]?.image || '/images/caramel-cove/starcast/pipkin-nutterby.webp',
    partnerImage: CARAMEL_COVE_STARCAST[1]?.image || '/images/caramel-cove/starcast/bella-daisy.webp',
    cards: [
      { title: '01 · Pipkin’s Harbour Knot', note: 'Never leaves the pier without tying a double butterfly knot on his bootlace.' },
      { title: '02 · Bella’s Mint-Oil Lamp', note: 'Flashes two short blinks to warn upstream tugs before fog rolls in.' },
      { title: '03 · Favourite Morning Treat', note: 'Shared warm sea-salt caramel toast right behind Lock Four.' },
      { title: '04 · Secret Shortcut', note: 'Three mossy stone steps behind the bakery garden save five minutes.' },
      { title: '05 · Brass Canal Compass', note: 'Always points slightly toward the cinnamon oven when hungry!' },
      { title: '06 · Rainy-Day Habit', note: 'Sketching goofy portraits of crossing ducks in a pocket notebook.' },
      { title: '07 · Rescue Motto', note: '“Steady rope, bright lantern, laugh after the pies are safe!”' },
    ],
    stats: [
      { label: 'Bravery', value: 92, color: '#e6534a' },
      { label: 'Craft & Gear', value: 88, color: '#2563eb' },
      { label: 'Mischief', value: 76, color: '#ec4899' },
      { label: 'Teamwork', value: 96, color: '#16a34a' },
    ],
  },
];

export default function TownBytesPage() {
  const balance = useCoinStore((s) => s.balance);
  const unlocked = useCoinStore((s) => s.unlocked);
  const unlockOnce = useCoinStore((s) => s.unlockOnce);
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const greetingName = isRegistered && userName ? userName : 'Traveller';

  const [activeDuo, setActiveDuo] = useState(null);
  const [tab, setTab] = useState('dossier'); // 'dossier' | 'game' | 'rewards'
  const [cardIdx, setCardIdx] = useState(0);
  const [pickedGear, setPickedGear] = useState([]);
  const [paused, setPaused] = useState(false);
  const [notice, setNotice] = useState('');

  const openDuo = (duo) => {
    setNotice('');
    if (!unlocked.includes(`bytes:${duo.id}`)) {
      const res = unlockOnce(`bytes:${duo.id}`, BYTE_COST, `Town Bytes · ${duo.title}`);
      if (!res.ok) {
        setNotice(`This 7-card Byte pack costs ${BYTE_COST} Cocoa Coins, ${greetingName}. Your purse holds ${balance}.`);
        return;
      }
    }
    setActiveDuo(duo);
    setTab('dossier');
    setCardIdx(0);
    setPickedGear([]);
    setPaused(false);
  };

  const toggleGear = (id) => {
    setPickedGear((cur) => {
      if (cur.includes(id)) return cur.filter((x) => x !== id);
      if (cur.length >= 3) return cur;
      return [...cur, id];
    });
  };

  const correctPicks = pickedGear.filter((id) => BACKPACK_ITEMS.find((b) => b.id === id)?.correct).length;
  const gameWon = pickedGear.length === 3 && correctPicks === 3;
  const totalLP = (cardIdx >= 2 ? 25 : 10) + (gameWon ? 35 : 0);

  const handleBack = () => {
    if (tab === 'rewards') setTab('game');
    else if (tab === 'game') setTab('dossier');
    else setActiveDuo(null);
  };

  return (
    <main className="tt-an-page">
      <TownPageHero
        eyebrow="Town Bytes · Hero Duo Collector Packs"
        title="Peek Inside Their"
        accent="Scout Backpacks."
        description={`Open a 7-card dossier on Caramel Cove’s fearless young heroes, ${greetingName}! Explore habits, gear sketches, play the Backpack Mini-Game, and collect your Holographic Card—launch offer just ${BYTE_COST} Cocoa Coins (list ${LIST_PRICE}).`}
        image="/images/toffeetowns/commonwealth/caramel-cove-canal.jpg"
      />

      <div className="tt-an-wrap">
        {notice && (
          <div className="pz-notice" role="status">
            {notice} <Link href="/town-treasury">Want to Recharge? →</Link>
          </div>
        )}

        <div className="tt-an-cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))' }}>
          {HERO_DUOS.map((duo) => {
            const owned = unlocked.includes(`bytes:${duo.id}`);
            return (
              <article key={duo.id} className="tt-an-card" style={{ '--an-c': '#2563eb' }}>
                <GLQuickActions
                  itemId={`bytes:${duo.id}`}
                  title={duo.title}
                  shareUrl={`/town-bytes?duo=${duo.id}`}
                  onView={() => openDuo(duo)}
                />
                <div className="tt-an-card-img">
                  <img src={duo.image} alt={duo.title} style={{ objectPosition: 'center 15%' }} />
                  <span className="tt-an-card-date">LAUNCH OFFER · 35 COINS (LIST 50)</span>
                </div>
                <div className="tt-an-card-body">
                  <h3>{duo.title}</h3>
                  <p>{duo.subtitle}. Includes 7 illustrated cards + the playable Pack Their Backpack mini-game (+35 LP)!</p>
                  <div className="tt-an-card-foot">
                    <span className="tt-an-cost-pill">{owned ? '✓ Unlocked' : `${BYTE_COST} Coins`}</span>
                    <div className="tt-an-card-actions">
                      <ShareLinkButton url={`/town-bytes?duo=${duo.id}`} title={duo.title} compact />
                      <button type="button" className="tt-ph-btn-watch" onClick={() => openDuo(duo)}>
                        {owned ? 'Open Byte Pack →' : `Deduct ${BYTE_COST} Coins →`}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <TravellersTalk topic="bytes" start={0} />
        <ProductShowcaseBand product="bytes" />

        <aside className="tt-coin-policy-note">
          <strong>🪙 Quick Coin Policy:</strong> Town Bytes unlock immediately for <strong>{BYTE_COST} Cocoa Coins</strong> (launch offer from {LIST_PRICE}). Unlocks are final &amp; non-refundable. Track all entries in <Link href="/profile#wallet">My Passport → Coin Ledger</Link>.
        </aside>
      </div>

      {/* STANDARDIZED 99.5dvh × 90vw TOWN BYTES THEATRE (reuses ChoiceStageShell) */}
      <ChoiceStageShell
        open={Boolean(activeDuo)}
        eyebrow={activeDuo ? `${activeDuo.townName} · Town Bytes · 7-Card Dossier` : ''}
        title={activeDuo?.title || ''}
        activeTab={tab}
        onTabChange={setTab}
        onBack={handleBack}
        onPause={() => setPaused(true)}
        onExit={() => setActiveDuo(null)}
        tabs={
          activeDuo
            ? [
                { id: 'dossier', label: '🎒 7-Card Dossier' },
                { id: 'game', label: `🎮 Backpack Game ${gameWon ? '✓' : '(+35 LP)'}` },
                { id: 'rewards', label: `🃏 Card & ${totalLP} LP` },
              ]
            : []
        }
      >
        {activeDuo && tab === 'dossier' && (
              <div className="tt-an-90-body">
                <div className="tt-an-90-media">
                  <img
                    src={cardIdx % 2 === 0 ? activeDuo.image : activeDuo.partnerImage}
                    alt={activeDuo.cards[cardIdx].title}
                    style={{ objectPosition: 'center 15%' }}
                  />
                  <span className="tt-an-spot-badge">Card {cardIdx + 1} of 7 · {activeDuo.townName}</span>
                  <div className="tt-an-90-nav">
                    <button type="button" onClick={() => setCardIdx((i) => (i - 1 + 7) % 7)}>‹ Prev</button>
                    <div className="tt-an-90-dots">
                      {activeDuo.cards.map((c, i) => (
                        <button key={c.title} type="button" className={i === cardIdx ? 'is-active' : ''} onClick={() => setCardIdx(i)}>
                          0{i + 1}
                        </button>
                      ))}
                    </div>
                    <button type="button" onClick={() => setCardIdx((i) => (i + 1) % 7)}>Next ›</button>
                  </div>
                </div>
                <div className="tt-an-90-copy">
                  <div className="tt-an-game-box">
                    <span className="tt-ph-file-kicker"><i></i> Hero Field Note</span>
                    <h4>{activeDuo.cards[cardIdx].title}</h4>
                    <p className="tt-an-clue">{activeDuo.cards[cardIdx].note}</p>

                    <div className="tt-byte-stats">
                      {activeDuo.stats.map((st) => (
                        <div key={st.label} className="tt-byte-stat">
                          <div><span>{st.label}</span><b>{st.value}/100</b></div>
                          <div className="tt-byte-track"><i style={{ width: `${st.value}%`, background: st.color }} /></div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button type="button" className="tt-an-goto-btn" onClick={() => setTab('game')}>
                    Play “Pack Their Backpack” (+35 LP) →
                  </button>
                </div>
              </div>
            )}

        {activeDuo && tab === 'game' && (
              <div className="tt-an-90-body">
                <div className="tt-an-90-media">
                  <img src={activeDuo.partnerImage} alt="Backpack mission" style={{ objectPosition: 'center 15%' }} />
                  <span className="tt-an-spot-badge">🎮 Pick Exactly 3 Rescue Items</span>
                </div>
                <div className="tt-an-90-copy">
                  <div className="tt-an-game-box">
                    <span className="tt-ph-file-kicker"><i></i> Pack Their Backpack · {pickedGear.length} / 3 Picked</span>
                    <h4>Which 3 items belong in the scout bag, {greetingName}?</h4>
                    <div className="tt-gear-grid">
                      {BACKPACK_ITEMS.map((item) => {
                        const sel = pickedGear.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            className={`tt-gear-tile${sel ? (item.correct ? ' is-right' : ' is-wrong') : ''}`}
                            onClick={() => toggleGear(item.id)}
                          >
                            <span>{item.icon}</span>
                            <strong>{item.label}</strong>
                          </button>
                        );
                      })}
                    </div>
                    {pickedGear.length === 3 && (
                      <div className={`tt-an-game-reply${gameWon ? ' is-right' : ' is-try'}`}>
                        <strong>{gameWon ? '🎉 Perfect Pack! +35 Legacy Points!' : `😄 Almost! ${correctPicks}/3 right — swap out the silly ones!`}</strong>
                      </div>
                    )}
                  </div>
                  <button type="button" className="tt-an-goto-btn is-green" onClick={() => setTab('rewards')}>
                    Claim Holographic Card &amp; {totalLP} LP →
                  </button>
                </div>
              </div>
            )}

        {activeDuo && tab === 'rewards' && (
              <div className="tt-an-90-body">
                <div className="tt-an-reward-hero">
                  <span className="tt-an-reward-medal">🃏</span>
                  <small>COLLECTOR BYTE PACK SCORE</small>
                  <strong>{totalLP} / 60 LP</strong>
                  <p>{gameWon ? `Splendid, ${greetingName}! Your Holographic Scout Duo Card is stamped!` : `Pack all 3 right rescue items to unlock the full 60 LP bonus!`}</p>
                  <div className="tt-an-reward-treats">
                    <span>✦ Holographic Scout Card</span>
                    <span>🍬 Honey-Caramel Drops</span>
                  </div>
                </div>
                <div className="tt-an-90-copy">
                  <div className="tt-an-checklist">
                    <div className="tt-an-check-row is-done">
                      <span>✅</span>
                      <div><strong>7-Card Dossier Explored</strong><small>Up to +25 LP earned as you flip cards</small></div>
                    </div>
                    <div className={`tt-an-check-row${gameWon ? ' is-done' : ''}`}>
                      <span>{gameWon ? '✅' : '⬜'}</span>
                      <div><strong>Backpack Mini-Game</strong><small>{gameWon ? '+35 LP earned!' : 'Pick the 3 real rescue items for +35 LP'}</small></div>
                      {!gameWon && <button type="button" onClick={() => setTab('game')}>Play →</button>}
                    </div>
                  </div>
                  <Link href="/profile" className="tt-an-goto-btn is-blue" onClick={() => setActiveDuo(null)}>
                    View in My Passport →
                  </Link>
                </div>
              </div>
            )}
      </ChoiceStageShell>

      {paused && activeDuo && (
        <PauseCardModal
          title={activeDuo.title}
          subtitle={`Take a quick breather, ${greetingName}! Your 7-card dossier & backpack picks are waiting right here.`}
          progressLabel={`Tab: ${tab.toUpperCase()} · Card ${cardIdx + 1}/7`}
          progressPercent={Math.round(((cardIdx + 1) / 7) * 100)}
          detailLine={`Live Reward Score: ${totalLP} / 60 LP`}
          onResume={() => setPaused(false)}
          onSaveAndExit={() => { setPaused(false); setActiveDuo(null); }}
        />
      )}
    </main>
  );
}

