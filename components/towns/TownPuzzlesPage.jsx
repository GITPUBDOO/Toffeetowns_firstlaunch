'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/TownPuzzlesPage.jsx
   Clean end-to-end 99.5dvh × 92vw modal flow:
   - Lobby stays clean on the page
   - Clicking a puzzle opens the full 99.5dvh × 92vw stage:
     1) Payment Gateway Confirmation ("Are you sure? Pay 40 coins")
     2) Choose 1 of 3 Townsfolk Advocates
     3) 3 Decision Stages + Outcomes + Live /10 Score + Switch Ally (+30)
     4) Final Outcome + LP + Collectible Card & Treat + 5-Star Feedback
   - Pause button opens the shared 85vw × 85vh PauseCardModal
   ============================================================ */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import TownPageHero from '@/components/towns/TownPageHero';
import PauseCardModal from '@/components/towns/PauseCardModal';
import ShowFeedbackCard from '@/components/towns/ShowFeedbackCard';
import TownDispatchBar from '@/components/home/TownDispatchBar';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import TownFilterDropdown from '@/components/towns/town_filter_dropdown';
import ChoiceStageShell from '@/components/games/ChoiceStageShell';
import { TOWN_PUZZLES } from '@/content/puzzles';
import { getToffeeMonth, CONFECTION_YEAR } from '@/content/calendar';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore, personalizeCopy } from '@/store/useUserStore';

const SAVE_KEY = 'toffeetowns-puzzle-save';

export default function TownPuzzlesPage() {
  const balance = useCoinStore((s) => s.balance);
  const unlocked = useCoinStore((s) => s.unlocked);
  const unlockOnce = useCoinStore((s) => s.unlockOnce);
  const revokeUnlock = useCoinStore((s) => s.revokeUnlock);
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const displayName = isRegistered && userName ? userName : '';
  const say = (text) => personalizeCopy(text, displayName);

  const [townFilter, setTownFilter] = useState('all');
  const [activePuzzle, setActivePuzzle] = useState(null);
  const [step, setStep] = useState('lobby'); // lobby | pay | choose | play | ending
  const [advocate, setAdvocate] = useState(null);
  const [stageIdx, setStageIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [lastOutcome, setLastOutcome] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSwitchModal, setShowSwitchModal] = useState(false);
  const [switchUsed, setSwitchUsed] = useState(false);
  const [showPayConfirm, setShowPayConfirm] = useState(false);
  const [confirmStamp, setConfirmStamp] = useState('');
  const [paused, setPaused] = useState(false);
  const [notice, setNotice] = useState('');
  const [savedState, setSavedState] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = JSON.parse(window.localStorage.getItem(SAVE_KEY) || 'null');
      if (saved && saved.puzzleId) setSavedState(saved);
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  /* Lock body scroll & hide header/footer while inside the 99.5dvh × 92vw stage */
  useEffect(() => {
    const inside = step !== 'lobby';
    if (!inside) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.dataset.theaterOpen = '1';
    window.__lenis?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      delete document.body.dataset.theaterOpen;
      window.__lenis?.start();
    };
  }, [step]);

  /* ALWAYS open Step 1 (Payment Gateway) first — never skip straight to townsfolk! */
  const openPuzzleGateway = (puzzle) => {
    setNotice('');
    if (puzzle.status !== 'live') {
      setNotice(`${puzzle.townName}'s puzzle opens soon—try Caramel Cove's live mystery right now!`);
      return;
    }
    setActivePuzzle(puzzle);
    setAdvocate(null);
    setStageIdx(0);
    setScore(0);
    setLastOutcome(null);
    setSwitchUsed(false);
    setStep('pay');
  };

  const openPayConfirm = () => {
    if (!activePuzzle) return;
    if (unlocked.includes(`puzzle:${activePuzzle.id}`)) {
      setStep('choose');
      return;
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setConfirmStamp(`${now.getDate()} ${getToffeeMonth(now)} · CY ${CONFECTION_YEAR} · ${hh}:${mm}`);
    setShowPayConfirm(true);
  };

  const confirmPuzzlePayment = () => {
    if (!activePuzzle) return;
    const res = unlockOnce(
      `puzzle:${activePuzzle.id}`,
      activePuzzle.entryCost,
      `Town Puzzle · ${activePuzzle.title}`
    );
    setShowPayConfirm(false);
    if (!res.ok) {
      setNotice(
        `You need ${activePuzzle.entryCost} Cocoa Coins to enter "${activePuzzle.title}". Your purse has ${balance} coins.`
      );
      setStep('lobby');
      return;
    }
    setStep('choose');
  };

  const resumeSaved = () => {
    if (!savedState) return;
    const p = TOWN_PUZZLES.find((x) => x.id === savedState.puzzleId);
    if (!p) return;
    const adv = p.advocates.find((a) => a.id === savedState.advocateId) || p.advocates[0];
    setActivePuzzle(p);
    setAdvocate(adv);
    setStageIdx(savedState.stageIdx || 0);
    setScore(savedState.score || 0);
    setLastOutcome(null);
    setStep(savedState.step || 'play');
  };

  const pickAdvocate = (adv) => {
    setAdvocate(adv);
    setScore(Math.min(10, adv.startScore));
    setStageIdx(0);
    setLastOutcome(null);
    setStep('play');
  };

  const pickOption = (opt) => {
    setScore((cur) => Math.min(10, cur + opt.points));
    setLastOutcome(opt);
  };

  const advanceStage = () => {
    setLastOutcome(null);
    setShowHint(false);
    if (!activePuzzle) return;
    if (stageIdx + 1 >= activePuzzle.stages.length) {
      window.localStorage.removeItem(SAVE_KEY);
      setSavedState(null);
      setStep('ending');
    } else {
      setStageIdx((c) => c + 1);
    }
  };

  const handleSwitchAdvocate = (newAdv) => {
    if (!activePuzzle || switchUsed) return;
    const res = unlockOnce(
      `puzzle-switch:${activePuzzle.id}:${Date.now()}`,
      activePuzzle.switchCost,
      `Plot Twist Switch · ${newAdv.name}`
    );
    if (!res.ok) {
      setNotice(`Switching townsfolk takes ${activePuzzle.switchCost} Cocoa Coins. Visit the Treasury first.`);
      setShowSwitchModal(false);
      return;
    }
    setSwitchUsed(true);
    setAdvocate(newAdv);
    setScore((cur) => Math.min(10, cur + 3));
    setShowSwitchModal(false);
  };

  const saveAndExit = () => {
    if (activePuzzle && (step === 'choose' || step === 'play')) {
      const payload = {
        puzzleId: activePuzzle.id,
        advocateId: advocate?.id || null,
        stageIdx,
        score,
        step,
      };
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      setSavedState(payload);
    }
    setPaused(false);
    setStep('lobby');
  };

  const exitClean = () => {
    setPaused(false);
    setShowSwitchModal(false);
    setShowPayConfirm(false);
    setStep('lobby');
  };

  const stage = activePuzzle?.stages?.[stageIdx] || null;
  const ending =
    activePuzzle && step === 'ending'
      ? score >= 9
        ? activePuzzle.endings.best
        : score >= 6
          ? activePuzzle.endings.neutral
          : activePuzzle.endings.bad
      : null;

  const progressPct =
    step === 'pay'
      ? 5
      : step === 'choose'
        ? 20
        : step === 'play'
          ? Math.round(((stageIdx + (lastOutcome ? 1 : 0.4)) / (activePuzzle?.stages.length || 3)) * 100)
          : step === 'ending'
            ? 100
            : 0;

  return (
    <main className="pz-page">
      <TownPageHero
        eyebrow="Town Twist · You Are Needed Here, Traveller"
        title="Pick an Ally &"
        accent="Solve the Twist."
        description="Three neighbours are waiting with completely different ideas, Traveller—and only your decisions can save the day! Enter the 99.5vh Town Twist stage, confirm your 100-coin ticket, navigate three branching rounds, and earn Legacy Points and collectible cards."
        image="/images/toffeetowns/commonwealth/caramel-cove-canal.jpg"
      />

      {/* CLEAN LOBBY ON THE PAGE */}
      <div className="pz-wrap">
        <TownFilterDropdown
          id="twist-town-filter"
          value={townFilter}
          onChange={setTownFilter}
          liveTownIds={['caramel-cove']}
          heading="Filter Mysteries by"
          accent="Town"
          hint="Pick a Commonwealth town to jump into its branching mystery case."
        />

        {notice ? (
          <div className="pz-notice" role="status">
            {notice}{' '}
            <Link href="/town-treasury">Visit Treasury →</Link>
          </div>
        ) : null}

        {savedState && (
          <div className="pz-resume-strip">
            <div>
              <strong>❚❚ Saved Puzzle Waiting!</strong>
              <p>
                You paused at Stage {(savedState.stageIdx || 0) + 1} with score{' '}
                <b>{savedState.score}/10</b>. Ready to jump back in, Traveller?
              </p>
            </div>
            <button type="button" className="tt-ph-btn-watch" onClick={resumeSaved}>
              ▶ Resume Saved Puzzle
            </button>
          </div>
        )}

        <div className="tt-dab-stack" style={{ marginTop: 18, marginBottom: 28 }}>
          {(townFilter === 'all' ? TOWN_PUZZLES : TOWN_PUZZLES.filter((p) => p.townId === townFilter)).map((p, idx) => {
            const owned = unlocked.includes(`puzzle:${p.id}`);
            const isRev = idx % 2 === 1;
            const mediaPane = (
              <div className="tt-dab-media">
                <img src={p.image} alt={p.title} />
                <span className="tt-dab-counter">
                  {p.status === 'live' ? (owned ? 'UNLOCKED ✓' : '● LIVE NOW') : 'OPENING SOON'}
                </span>
              </div>
            );
            const copyPane = (
              <div className="tt-dab-copy">
                <div className="tt-dab-fixed-top">
                  <div className="tt-dab-top" style={{ flexWrap: 'nowrap', gap: 6 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap', minWidth: 0 }}>
                      <span className="tt-dab-pill" style={{ whiteSpace: 'nowrap' }}>
                        🧩 Mystery Files
                      </span>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: '#fef3c7',
                          border: '1.5px solid #e7c56a',
                          color: '#92400e',
                          fontSize: 10.5,
                          fontWeight: 800,
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        📍 {p.townName}
                      </span>
                    </div>
                  </div>
                  <h3>{p.title}</h3>
                  <div className="tt-dab-meta">
                    <span><strong>Format:</strong> 3-Stage Branching Decision Mystery</span>
                    <span><strong>Entry:</strong> {owned ? 'Unlocked ✓' : `${p.entryCost} Coins`} · Alt path: +{p.switchCost} Coins</span>
                  </div>
                </div>

                <div className="tt-dab-scroll-body">
                  <p className="tt-dab-text">{p.hook}</p>
                  <p className="tt-dab-text">
                    Pick one of three townsfolk with wildly competing ideas, navigate three cheeky decision rounds, and unlock alternate endings — every previously unlocked path stays free to replay anytime!
                  </p>
                </div>

                <div className="tt-dab-foot">
                  <div className="tt-dab-nav">
                    <button
                      type="button"
                      className="tt-dab-nav-btn"
                      onClick={() => openPuzzleGateway(p)}
                      disabled={p.status !== 'live'}
                    >
                      {p.status === 'live' ? (owned ? 'Enter Mystery →' : 'Help Solve This →') : 'Coming Soon'}
                    </button>
                  </div>
                  <ShareLinkButton url={`/town-puzzles?puzzle=${p.id}`} title={p.title} compact />
                </div>
              </div>
            );
            return (
              <article
                key={p.id}
                className={`tt-dab-band${isRev ? ' is-reverse' : ''}`}
                style={{ '--dab-c': idx % 2 === 0 ? '#0d9488' : '#2563eb' }}
              >
                {isRev ? (
                  <>
                    {copyPane}
                    {mediaPane}
                  </>
                ) : (
                  <>
                    {mediaPane}
                    {copyPane}
                  </>
                )}
              </article>
            );
          })}
        </div>

        <ProductShowcaseBand product="puzzles" />
      </div>

      {/* STANDARDIZED 99.5dvh × 92vw STAGE — reuses <ChoiceStageShell>! */}
      <ChoiceStageShell
        open={Boolean(mounted && step !== 'lobby' && activePuzzle)}
        eyebrow={
          activePuzzle
            ? `${activePuzzle.townName.toUpperCase()} · ${step === 'pay'
              ? 'STEP 1 OF 4 · HARBOUR BRIEFING'
              : step === 'choose'
                ? 'STEP 2 OF 4 · CHOOSE YOUR ALLY'
                : step === 'play'
                  ? `STEP 3 OF 4 · STAGE ${stageIdx + 1} OF ${activePuzzle.stages.length}`
                  : 'STEP 4 OF 4 · FINAL OUTCOME & REWARDS'
            }`
            : ''
        }
        title={activePuzzle?.title || ''}
        onBack={step === 'choose' ? () => setStep('pay') : undefined}
        onPause={step === 'play' ? () => setPaused(true) : undefined}
        onExit={exitClean}
        footer={<TownDispatchBar compact />}
        extraControls={
          activePuzzle && step === 'play' ? (
            <>
              <span className="pz-score-pill">SCORE: <b>{score} / 10</b></span>
              {score < 9 && !switchUsed && (
                <button
                  type="button"
                  className="pz-switch-btn"
                  onClick={() => setShowSwitchModal(true)}
                >
                  ↻ Switch Ally (+{activePuzzle.switchCost})
                </button>
              )}
            </>
          ) : null
        }
      >
        <div className="tt-t92-body">
          {/* STEP 1: PAYMENT GATEWAY / DEDUCTION CONFIRM */}
          {step === 'pay' && (
            <div className="tt-t92-pay-grid">
              <div className="tt-t92-pay-art">
                <img src={activePuzzle.image} alt={activePuzzle.title} />
              </div>
              <div className="tt-t92-pay-copy">
                <span className="tt-ph-file-kicker"><i></i> Emergency Harbour Briefing · {activePuzzle.townName}</span>
                <h3>Lock Four Needs Your Help{displayName ? `, ${displayName}` : ''}!</h3>
                <p>{say(activePuzzle.hook)}</p>
                <div className="tt-ph-ledger-box">
                  <div><span>Current Cocoa Coin Balance</span><strong>{balance} coins</strong></div>
                  <div>
                    <span>Town Puzzle Ticket Cost</span>
                    <strong className="is-cost">
                      {unlocked.includes(`puzzle:${activePuzzle.id}`)
                        ? '0 coins (Pass Active!)'
                        : `− ${activePuzzle.entryCost} coins`}
                    </strong>
                  </div>
                  <div className="is-total">
                    <span>Balance After Entry</span>
                    <strong>
                      {unlocked.includes(`puzzle:${activePuzzle.id}`)
                        ? `${balance} coins`
                        : `${Math.max(0, balance - activePuzzle.entryCost)} coins`}
                    </strong>
                  </div>
                </div>
                <p className="tt-ph-confirm-note">
                  Your neighbours are waiting at the dock, Traveller! Step through three lively
                  decisions at your own pace, pause whenever you like, and earn <strong>Legacy Points</strong> plus a keepsake card for your Passport.
                </p>
                <div className="tt-ph-confirm-actions">
                  {!unlocked.includes(`puzzle:${activePuzzle.id}`) && balance < activePuzzle.entryCost ? (
                    <Link href="/town-treasury" className="pz-recharge-btn" onClick={exitClean}>
                      🪙 Want to Recharge? ({balance}/{activePuzzle.entryCost}) →
                    </Link>
                  ) : (
                    <button type="button" className="tt-ph-btn-watch" onClick={openPayConfirm}>
                      Step Inside the Harbour →
                    </button>
                  )}
                  <button type="button" className="tt-ph-btn-sec" onClick={exitClean}>
                    Maybe Later
                  </button>
                  {process.env.NODE_ENV === 'development' && unlocked.includes(`puzzle:${activePuzzle.id}`) && (
                    <button
                      type="button"
                      className="pz-dev-reset-btn"
                      onClick={() => revokeUnlock(`puzzle:${activePuzzle.id}`)}
                      title="Developer helper: clear this pass to re-test the 150-coin gate & recharge flow"
                    >
                      ↻ Reset Pass (Dev)
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: FULL-WIDTH CRISIS BRIEF + BIG HORIZONTAL ALLY CARDS */}
          {step === 'choose' && (
            <div className="pz-choose-full">
              <div className="pz-crisis-brief">
                <div className="pz-crisis-copy">
                  <span className="tt-ph-file-kicker"><i></i> Emergency Dispatch · {activePuzzle.townName}</span>
                  <p>{say(activePuzzle.hook)}</p>
                </div>
                <div className="pz-crisis-stats">
                  <span><strong>200</strong> Warm Pies</span>
                  <span><strong>3</strong> Rounds</span>
                  <span><strong>10/10</strong> Goal Score</span>
                </div>
              </div>

              <div className="pz-ally-stack">
                {activePuzzle.advocates.map((adv) => (
                  <button
                    key={adv.id}
                    type="button"
                    className="pz-ally-row"
                    style={{ '--adv-c': adv.accent }}
                    onClick={() => pickAdvocate(adv)}
                  >
                    <div className="pz-ally-portrait">
                      <img src={adv.avatar} alt={adv.name} draggable={false} />
                    </div>
                    <div className="pz-ally-info">
                      <div className="pz-ally-head">
                        <h3>{adv.name}</h3>
                        <span className="pz-ally-bonus">Starts +{adv.startScore}/10</span>
                      </div>
                      <small>{adv.role}</small>
                      <p>“{adv.pitch}”</p>
                      <span className="pz-adv-go">Back {adv.name.split(' ')[0]}’s Plan →</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: 3 DECISION STAGES */}
          {step === 'play' && stage && (
            <div className="pz-play-grid">
              <div className="pz-play-img">
                <img src={stage.image} alt={stage.prompt} />
              </div>
              <div className="pz-play-copy">
                <div className="pz-prompt-head">
                  <h3>{say(stage.prompt)}</h3>
                  {stage.hint && !lastOutcome && (
                    <button
                      type="button"
                      className={`pz-hint-btn${showHint ? ' is-open' : ''}`}
                      onClick={() => setShowHint((h) => !h)}
                    >
                      💡 {showHint ? 'Hide Hint' : 'Need a Hint?'}
                    </button>
                  )}
                </div>
                {showHint && stage.hint && !lastOutcome && (
                  <div className="pz-hint-box" role="note">
                    <strong>💡 {advocate ? `${advocate.name.split(' ')[0]}’s Tip` : 'Harbour Hint'}:</strong>{' '}
                    {say(stage.hint)}
                  </div>
                )}
                {!lastOutcome ? (
                  <div className="pz-options">
                    {stage.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="pz-option-btn pz-option-detailed"
                        onClick={() => pickOption(opt)}
                      >
                        <span className="pz-option-title">{opt.label}</span>
                        {opt.detail && (
                          <span className="pz-option-desc">{opt.detail}</span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="pz-outcome-box">
                    <span className="pz-outcome-tag">+{lastOutcome.points} pts · OUTCOME</span>
                    <p>{lastOutcome.outcome}</p>
                    <button type="button" className="tt-ph-btn-watch" onClick={advanceStage}>
                      {stageIdx + 1 >= activePuzzle.stages.length
                        ? 'See Final Outcome & Rewards →'
                        : 'Next Decision Stage →'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: OUTCOME + LP + COLLECTIBLE + 5-STAR FEEDBACK */}
          {step === 'ending' && ending && (
            <ShowFeedbackCard
              itemId={activePuzzle.id}
              itemTitle={activePuzzle.title}
              endingTitle={`${ending.title} · ${score}/10`}
              endingSummary={ending.summary}
              accentColor={ending.color}
              lpEarned={ending.lp}
              rewardCard={ending.rewardCard}
              treat={ending.treat}
              closeLabel="Exit to Puzzles Lobby"
              onClose={exitClean}
            />
          )}
        </div>
      </ChoiceStageShell>

      {/* 2-Column Payment Confirmation Card (opens only on clicking Step Inside the Harbour) */}
      {mounted && showPayConfirm && activePuzzle && createPortal(
        <div className="pz-payconfirm-backdrop" role="dialog" aria-modal="true" aria-label="Confirm Cocoa Coin Payment" onClick={() => setShowPayConfirm(false)}>
          <div className="pz-payconfirm-card" onClick={(e) => e.stopPropagation()}>
            <div className="pz-payconfirm-left">
              <span className="pz-payconfirm-stamp">📅 {confirmStamp}</span>
              <h2>Are You Sure to Pay?</h2>
              <p>
                Just a quick check before we open the Lock Four gate, Traveller! Confirm below and your ticket will be stamped immediately.
              </p>
            </div>
            <div className="pz-payconfirm-right">
              <span className="tt-ph-file-kicker"><i></i> Harbour Ticket Summary</span>
              <h4>{activePuzzle.title}</h4>
              <div className="tt-ph-ledger-box pz-payconfirm-ledger">
                <div><span>Town &amp; Format</span><strong>{activePuzzle.townName} · 3-Stage Puzzle</strong></div>
                <div><span>Ticket Cost</span><strong className="is-cost">{activePuzzle.entryCost} Cocoa Coins</strong></div>
                <div><span>Purse Balance</span><strong>{balance} coins</strong></div>
                <div className="is-total"><span>After Entry</span><strong>{Math.max(0, balance - activePuzzle.entryCost)} coins</strong></div>
              </div>
              <div className="pz-payconfirm-actions">
                <button type="button" className="tt-ph-btn-watch" onClick={confirmPuzzlePayment}>
                  Good to Pay · {activePuzzle.entryCost} Coins →
                </button>
                <button type="button" className="tt-ph-btn-sec" onClick={() => setShowPayConfirm(false)}>
                  Let Me Think
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Mid-game Switch Ally Modal */}
      {showSwitchModal && activePuzzle && (
        <div className="tt-pause-backdrop" onClick={() => setShowSwitchModal(false)}>
          <div className="tt-pause-card" onClick={(e) => e.stopPropagation()} style={{ gridTemplateColumns: '1fr', padding: 32 }}>
            <span className="tt-pause-kicker">↻ Plot Twist Pass · +{activePuzzle.switchCost} Cocoa Coins</span>
            <h2 style={{ fontFamily: 'Luckiest Guy, sans-serif', margin: '8px 0' }}>Switch Townsfolk for +3 Points?</h2>
            <p style={{ marginBottom: 18 }}>
              Your current score is <b>{score}/10</b>. Team up with another neighbour to chase a 10/10 Best Solution!
            </p>
            <div className="pz-advocate-grid">
              {activePuzzle.advocates
                .filter((a) => a.id !== advocate?.id)
                .map((adv) => (
                  <button
                    key={adv.id}
                    type="button"
                    className="pz-advocate-card"
                    style={{ '--adv-c': adv.accent }}
                    onClick={() => handleSwitchAdvocate(adv)}
                  >
                    <div className="pz-adv-avatar">
                      <img src={adv.avatar} alt={adv.name} draggable={false} />
                    </div>
                    <h3>{adv.name}</h3>
                    <small>{adv.role}</small>
                    <span className="pz-adv-go">Switch for {activePuzzle.switchCost} Coins →</span>
                  </button>
                ))}
            </div>
            <button
              type="button"
              className="tt-pause-btn-secondary"
              style={{ marginTop: 18, alignSelf: 'center' }}
              onClick={() => setShowSwitchModal(false)}
            >
              Keep Current Ally
            </button>
          </div>
        </div>
      )}

      {/* Shared 85×85 Pause Card */}
      {paused && activePuzzle && (
        <PauseCardModal
          title={activePuzzle.title}
          subtitle="Take a breather, Traveller! The canal barge is holding steady while you decide whether to resume or save your progress."
          progressLabel={`Stage ${stageIdx + 1} of ${activePuzzle.stages.length || 3}`}
          progressPercent={progressPct}
          detailLine={`Live Score: ${score} / 10${advocate ? ` · Ally: ${advocate.name}` : ''}`}
          onResume={() => setPaused(false)}
          onSaveAndExit={saveAndExit}
        />
      )}
    </main>
  );
}
