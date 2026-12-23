'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/townanecdotes_reader.jsx
   Subcomponent for Town Anecdotes (standardized 99.5dvh × 90vw).
   Reuses <ChoiceStageShell> so portals, scroll-lock, and
   default ← Back · ❚❚ Pause · Exit ✕ buttons stay 100% consistent.
   Rule: 3 Scenes + ONE activity (Street Riddle OR Rumour Quiz) = 25 LP.
   ============================================================ */
import Link from 'next/link';
import ChoiceStageShell from '@/components/games/ChoiceStageShell';

const FALLBACK_SCENE_IMAGES = [
  '/images/toffeetowns/caramel-cove/confectionery-market.webp',
  '/images/toffeetowns/caramel-cove/boat-stop.webp',
  '/images/toffeetowns/caramel-cove/grand-harbour-pier.webp',
  '/images/toffeetowns/caramel-cove/harbour-bakery.webp',
];

const MINI_GAMES = [
  {
    q: 'Spotted right behind the fountain in Caramel Cove — which tiny mark warns a pilot to slow down?',
    clue: 'Check Scene 1 closely: the old harbour map makers trusted fabric knots over loud bells.',
    options: [
      { id: 'a', label: 'A tiny knot woven into the cloth thread', correct: true, reply: 'Spot on! Every canal pilot feels for that stitched knot before rounding the bend!' },
      { id: 'b', label: 'A giant crimson paint bucket on the roof', correct: false, reply: 'Haha, nice try — that would wash straight into the caramel canal!' },
      { id: 'c', label: 'Three whistles blown by a sleepy gull', correct: false, reply: 'Only the gulls wish they ran Lock Four! Look for a stitched clue.' },
    ],
  },
  {
    q: 'If a cargo tram runs four minutes late carrying warm pies, who rings the square bell first?',
    clue: 'Hint: Whoever keeps the warmest ovens along the timber pier!',
    options: [
      { id: 'a', label: 'The Harbour Baker waving a wooden paddle', correct: true, reply: 'Bullseye! Not a single sea-salt caramel crust gets left waiting!' },
      { id: 'b', label: 'The tallest street lantern on the corner', correct: false, reply: 'Lanterns glow brightly, though they aren’t great at ringing bells!' },
      { id: 'c', label: 'A polite row of crossing canal ducks', correct: false, reply: 'They only pause traffic — never speed it up!' },
    ],
  },
];

const RUMOUR_POLL_OPTS = [
  { id: 'baker', label: 'The Harbour Baker (mid-sneeze!)', pct: 48 },
  { id: 'pipkin', label: 'A hasty boat scout chasing gulls', pct: 33 },
  { id: 'ducks', label: 'The polite Lock Two duck leader', pct: 19 },
];

function buildThreeScenes(item) {
  const uniqueImgs = [item.image, ...FALLBACK_SCENE_IMAGES]
    .filter((src, i, arr) => src && arr.indexOf(src) === i)
    .slice(0, 3);
  const raw = String(item.story || item.excerpt || '').trim();
  const sentences = raw.split(/(?<=[.!?])\s+/).filter(Boolean);
  const third = Math.max(1, Math.ceil(sentences.length / 3));
  return [
    { num: 1, kicker: 'Scene 1 · The Spark', image: uniqueImgs[0], text: sentences.slice(0, third).join(' ') || raw },
    { num: 2, kicker: 'Scene 2 · The Twist', image: uniqueImgs[1], text: sentences.slice(third, third * 2).join(' ') || 'Even better, two witnesses spotted a sneaky wax-sealed clue beside the harbour lamp!' },
    { num: 3, kicker: 'Scene 3 · The Square Reacts', image: uniqueImgs[2], text: sentences.slice(third * 2).join(' ') || 'By noon the whole square was giggling about it over warm cups of cocoa.' },
  ];
}

export default function TownAnecdotesReader({
  activeItem,
  greetingName,
  modalTab,
  setModalTab,
  sceneIdx,
  setSceneIdx,
  gameResults,
  setGameResults,
  rumourVote,
  onRumourVote,
  stampCount,
  onPause,
  onExit,
}) {
  if (!activeItem) return null;

  const scenes = buildThreeScenes(activeItem);
  const curScene = scenes[sceneIdx] || scenes[0];
  const useRiddle = activeItem.title.length % 2 === 0;
  const game = MINI_GAMES[activeItem.title.length % MINI_GAMES.length];
  const gameRes = gameResults[activeItem.id] || null;
  const activityDone = useRiddle ? Boolean(gameRes?.won) : Boolean(rumourVote);
  const totalLP = activityDone ? 25 : 0;

  const handleBack = () => {
    if (modalTab === 'rewards') setModalTab('activity');
    else if (modalTab === 'activity') setModalTab('story');
    else onExit();
  };

  return (
    <ChoiceStageShell
      open
      eyebrow={`${activeItem.townName} · ${activeItem.dateLabel} · 3 Scenes · ${useRiddle ? 'Street Riddle' : 'Rumour Quiz'}`}
      title={activeItem.title}
      activeTab={modalTab}
      onTabChange={setModalTab}
      onBack={handleBack}
      onPause={onPause}
      onExit={onExit}
      tabs={[
        { id: 'story', label: '📖 3-Scene Story' },
        { id: 'activity', label: `${useRiddle ? '❓ Street Riddle' : '🗞️ Rumour Quiz'} ${activityDone ? '✓' : '(25 LP)'}` },
        { id: 'rewards', label: `🎁 Stamp & ${totalLP} LP` },
      ]}
    >
      {modalTab === 'story' && (
        <div className="tt-an-90-body">
          <div className="tt-an-90-media">
            <img src={curScene.image} alt={`${activeItem.title} — ${curScene.kicker}`} />
            <span className="tt-an-spot-badge">{curScene.kicker}</span>
            <div className="tt-an-90-nav">
              <button type="button" onClick={() => setSceneIdx((i) => (i - 1 + 3) % 3)}>‹ Prev</button>
              <div className="tt-an-90-dots">
                {scenes.map((sc, i) => (
                  <button key={sc.num} type="button" className={i === sceneIdx ? 'is-active' : ''} onClick={() => setSceneIdx(i)}>
                    0{sc.num}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setSceneIdx((i) => (i + 1) % 3)}>Next ›</button>
            </div>
          </div>
          <div className="tt-an-90-copy">
            <div className="tt-an-beats">
              {scenes.map((sc, i) => (
                <button key={sc.num} type="button" className={`tt-an-beat${i === sceneIdx ? ' is-active' : ''}`} onClick={() => setSceneIdx(i)}>
                  <small>{sc.kicker}</small>
                  <p>{sc.text}</p>
                </button>
              ))}
            </div>
            <div className="tt-an-next-row">
              <button type="button" className="tt-an-goto-btn" onClick={() => setModalTab('activity')}>
                {useRiddle ? 'Answer the Street Riddle (+25 LP) →' : 'Cast Your Rumour Quiz Vote (+25 LP) →'}
              </button>
            </div>
          </div>
        </div>
      )}

      {modalTab === 'activity' && (
        <div className="tt-an-90-body">
          <div className="tt-an-90-media">
            <img src={scenes[1].image} alt="Activity scene" />
            <span className="tt-an-spot-badge">{useRiddle ? '❓ Street Riddle · +25 LP' : '🗞️ Rumour Quiz · +25 LP'}</span>
          </div>
          <div className="tt-an-90-copy">
            {useRiddle ? (
              <div className="tt-an-game-box">
                <span className="tt-ph-file-kicker"><i></i> Street Riddle · {activeItem.townName}</span>
                <h4>{game.q}</h4>
                <p className="tt-an-clue">💡 <strong>Clue:</strong> {game.clue}</p>
                <div className="tt-an-game-opts">
                  {game.options.map((opt) => {
                    const isPicked = gameRes?.picked === opt.id;
                    const stateCls = isPicked ? (opt.correct ? ' is-right' : ' is-wrong') : '';
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`tt-an-game-opt${stateCls}`}
                        onClick={() => setGameResults((g) => ({
                          ...g,
                          [activeItem.id]: { won: opt.correct || g[activeItem.id]?.won, picked: opt.id, reply: opt.reply, right: opt.correct },
                        }))}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {gameRes && (
                  <div className={`tt-an-game-reply${gameRes.right ? ' is-right' : ' is-try'}`}>
                    <strong>{gameRes.right ? '🎉 Nailed it! +25 Legacy Points!' : '😄 Good guess — try another!'}</strong>
                    <p>{gameRes.reply}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="tt-an-game-box">
                <span className="tt-ph-file-kicker"><i></i> Rumour Quiz · Feeds The Chocolate Daily</span>
                <h4>Who really dropped the tasting spoon in the square, {greetingName}?</h4>
                <p className="tt-an-clue">
                  🗞️ Your vote earns <strong>+25 LP</strong> and feeds straight into tomorrow’s <em>The Chocolate Daily</em> town poll!
                </p>
                <div className="tt-an-game-opts">
                  {RUMOUR_POLL_OPTS.map((opt) => {
                    const picked = rumourVote === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`tt-an-game-opt${picked ? ' is-right' : ''}`}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        onClick={() => onRumourVote(opt.id)}
                      >
                        <span>{opt.label}</span>
                        {rumourVote && <b>{picked ? opt.pct + 1 : opt.pct}%</b>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="tt-an-next-row">
              <button type="button" className="tt-an-goto-btn is-green" onClick={() => setModalTab('rewards')}>
                View Stamp Card &amp; Rewards ({totalLP}/25 LP) →
              </button>
            </div>
          </div>
        </div>
      )}

      {modalTab === 'rewards' && (
        <div className="tt-an-90-body">
          <div className="tt-an-reward-hero">
            <span className="tt-an-reward-medal">🏆</span>
            <small>ANECDOTE LEGACY SCORE</small>
            <strong>{totalLP} / 25 LP</strong>
            <p>
              {activityDone
                ? `Well done, ${greetingName}! Your +25 LP and weekly stamp are safely clipped!`
                : `Complete the ${useRiddle ? 'Street Riddle' : 'Rumour Quiz'} tab to claim your full 25 LP!`}
            </p>
            <div className="tt-an-reward-treats">
              <span>🎴 Stamp {Math.min(5, stampCount)} / 5</span>
              <span>🍬 Keepsake Postcard at 5</span>
            </div>
          </div>
          <div className="tt-an-90-copy">
            <div className="tt-an-checklist">
              <div className={`tt-an-check-row${activityDone ? ' is-done' : ''}`}>
                <span>{activityDone ? '✅' : '⬜'}</span>
                <div>
                  <strong>{useRiddle ? 'Complete the Street Riddle' : 'Vote in the Rumour Quiz'}</strong>
                  <small>{activityDone ? 'Completed · +25 LP earned!' : 'Complete once to earn your +25 LP'}</small>
                </div>
                {!activityDone && <button type="button" onClick={() => setModalTab('activity')}>Go →</button>}
              </div>
              <div className="tt-an-check-row is-done">
                <span>🎁</span>
                <div>
                  <strong>Weekly 5-Anecdote Stamp Card: {Math.min(5, stampCount)} / 5</strong>
                  <small>No free coins — 5 stamps unlock a collectible town postcard or chocolate badge!</small>
                </div>
              </div>
            </div>
            <Link href="/profile" className="tt-an-goto-btn is-blue" onClick={onExit}>
              View in My Passport →
            </Link>
          </div>
        </div>
      )}
    </ChoiceStageShell>
  );
}

