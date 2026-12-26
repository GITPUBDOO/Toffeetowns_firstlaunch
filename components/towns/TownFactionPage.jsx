'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/TownFactionPage.jsx
   Dedicated Town Faction product page (75 Cocoa Coins):
   - Full-viewport TownPageHero
   - Bosses vs. Rebels council card with Share + 99.5dvh × 90vw launch
   - Standardized 99.5dvh × 90vw portal modal with default
     ← Back · ❚❚ Pause · Exit ✕ buttons
   - 3 subpages:
     1) 12-Scene Council Dossier
     2) Tie-Breaker Vote Mini-Game (+40 LP)
     3) Allegiance Crest & Rewards (+20 LP = 60 LP total, ZERO free coins)
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';
import TownPageHero from '@/components/towns/TownPageHero';
import PauseCardModal from '@/components/towns/PauseCardModal';
import TravellersTalk from '@/components/towns/TravellersTalk';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import TownFilterDropdown from '@/components/towns/town_filter_dropdown';
import ChoiceStageShell from '@/components/games/ChoiceStageShell';
import { CARAMEL_COVE_COUNCIL_CAPERS, ECLAIR_SQUARE_FACTIONS, getFactionTagline } from '@/content/faction-eclair-square';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';

const FACTION_COST = 50;

const FACTION_FILES = [CARAMEL_COVE_COUNCIL_CAPERS, ...ECLAIR_SQUARE_FACTIONS];

export default function TownFactionPage() {
  const balance = useCoinStore((s) => s.balance);
  const unlocked = useCoinStore((s) => s.unlocked);
  const unlockOnce = useCoinStore((s) => s.unlockOnce);
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const greetingName = isRegistered && userName ? userName : 'Traveller';

  const [townFilter, setTownFilter] = useState('all');
  const [activeFile, setActiveFile] = useState(null);
  const [tab, setTab] = useState('dossier'); // 'dossier' | 'vote' | 'crest'
  const [sceneIdx, setSceneIdx] = useState(0);
  const [votes, setVotes] = useState({});
  const [paused, setPaused] = useState(false);
  const [notice, setNotice] = useState('');

  const visibleFiles = townFilter === 'all'
    ? FACTION_FILES
    : FACTION_FILES.filter((f) => {
        if (townFilter === 'caramel-cove') return f.id === CARAMEL_COVE_COUNCIL_CAPERS.id;
        if (townFilter === 'eclairs-square') return f.id !== CARAMEL_COVE_COUNCIL_CAPERS.id;
        return false;
      });

  const openFile = (file) => {
    setNotice('');
    if (!unlocked.includes(`faction:${file.id}`)) {
      const res = unlockOnce(`faction:${file.id}`, FACTION_COST, `Town Faction · ${file.title}`);
      if (!res.ok) {
        setNotice(`This ${file.scenes.length}-scene Faction collection costs ${FACTION_COST} Cocoa Coins, ${greetingName}. Your purse holds ${balance}.`);
        return;
      }
    }
    setActiveFile(file);
    setTab('dossier');
    setSceneIdx(0);
    setVotes({});
    setPaused(false);
  };

  const voteCount = Object.keys(votes).length;
  const bossVotes = Object.values(votes).filter((v) => v === 'bosses').length;
  const rebelVotes = Object.values(votes).filter((v) => v === 'rebels').length;
  const allegiance = voteCount === 3 ? (bossVotes > rebelVotes ? 'Bosses Stamp Crest' : 'Rebels Radio Crest') : 'Undecided Citizen';
  const totalLP = (sceneIdx >= 2 ? 20 : 10) + (voteCount === 3 ? 40 : 0);

  const handleBack = () => {
    if (tab === 'crest') setTab('vote');
    else if (tab === 'vote') setTab('dossier');
    else setActiveFile(null);
  };

  return (
    <main className="tt-an-page">
      <TownPageHero
        eyebrow={`Town Faction · ${getFactionTagline()}`}
        title="Big Speeches."
        accent="Tiny Town Problem."
        description={`Step inside the council hall, ${greetingName}! ${getFactionTagline(1)} Unseal twelve scenes of cheeky rivalry between the Bosses and Rebels, cast your tie-breaking votes on three treaty clauses, and claim your Allegiance Crest for ${FACTION_COST} Cocoa Coins.`}
        image="/images/toffeetowns/towns/cocoa-canyon.webp"
      />

      <div className="tt-an-wrap">
        <TownFilterDropdown
          id="faction-town-filter"
          value={townFilter}
          onChange={setTownFilter}
          liveTownIds={['caramel-cove', 'eclairs-square']}
          heading="Choose a Council"
          accent="Town"
          hint="Filter council capers between Caramel Cove, Éclair Square, and upcoming towns."
        />

        {notice && (
          <div className="pz-notice" role="status">
            {notice} <Link href="/town-treasury">Want to Recharge? →</Link>
          </div>
        )}

        <div className="tt-dab-stack" style={{ marginTop: 18, marginBottom: 28 }}>
          {visibleFiles.map((file, idx) => {
            const owned = unlocked.includes(`faction:${file.id}`);
            const isRev = idx % 2 === 1;
            const mediaPane = (
              <div className="tt-dab-media">
                <img src={file.image} alt={file.title} />
                <span className="tt-dab-counter">
                  {owned ? 'UNLOCKED ✓' : `${file.scenes.length} SCENES`}
                </span>
              </div>
            );
            const copyPane = (
              <div className="tt-dab-copy">
                <div className="tt-dab-fixed-top">
                  <div className="tt-dab-top" style={{ flexWrap: 'nowrap', gap: 6 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap', minWidth: 0 }}>
                      <span className="tt-dab-pill" style={{ whiteSpace: 'nowrap' }}>
                        ⚖️ Civic Files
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
                        📍 {file.townName}
                      </span>
                    </div>
                  </div>
                  <h3>{file.title}</h3>
                  <div className="tt-dab-meta">
                    <span><strong>Format:</strong> {file.scenes.length} Illustrated Scenes · Tie-Breaker Vote</span>
                    <span><strong>Entry:</strong> {owned ? 'Unlocked ✓' : `${FACTION_COST} Cocoa Coins`}</span>
                  </div>
                </div>

                <div className="tt-dab-scroll-body">
                  <p className="tt-dab-text">{file.hook}</p>
                  <p className="tt-dab-text">
                    Step inside the council chamber where the Bosses and Rebels debate every inch of sunlight, bridge space, and timetable — then cast your three deciding tie-breaker votes to shape the treaty!
                  </p>
                </div>

                <div className="tt-dab-foot">
                  <div className="tt-dab-nav">
                    <button
                      type="button"
                      className="tt-dab-nav-btn"
                      onClick={() => openFile(file)}
                    >
                      {owned ? 'Enter Chamber →' : `Unlock · ${FACTION_COST} Coins →`}
                    </button>
                  </div>
                  <ShareLinkButton url={`/town-faction?file=${file.id}`} title={file.title} compact />
                </div>
              </div>
            );
            return (
              <article
                key={file.id}
                className={`tt-dab-band${isRev ? ' is-reverse' : ''}`}
                style={{ '--dab-c': idx % 2 === 0 ? '#7c3aed' : '#db2777' }}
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

        {visibleFiles.length === 0 && (
          <p className="tt-an-empty">
            This town’s council chamber is still warming up the biscuit tin! Choose <strong>All 10 Towns</strong>, <strong>Caramel Cove</strong>, or <strong>Éclair Square</strong>.
          </p>
        )}

        <TravellersTalk topic="faction" start={0} />
        <ProductShowcaseBand product="faction" />

        <aside className="tt-coin-policy-note">
          <strong>🪙 Quick Coin Policy:</strong> Town Faction dossiers unlock immediately for <strong>{FACTION_COST} Cocoa Coins</strong>. Unlocks are final &amp; non-refundable. Track all entries in <Link href="/profile#wallet">My Passport → Coin Ledger</Link>.
        </aside>
      </div>

      {/* STANDARDIZED 99.5dvh × 90vw TOWN FACTION CHAMBER (reuses ChoiceStageShell) */}
      <ChoiceStageShell
        open={Boolean(activeFile)}
        eyebrow={activeFile ? `${activeFile.townName} · Town Faction · ${activeFile.scenes.length} Scenes` : ''}
        title={activeFile?.title || ''}
        activeTab={tab}
        onTabChange={setTab}
        onBack={handleBack}
        onPause={tab !== 'crest' ? () => setPaused(true) : undefined}
        onExit={() => setActiveFile(null)}
        tabs={
          activeFile
            ? [
                { id: 'dossier', label: `⚖️ ${activeFile.scenes.length}-Scene Dossier` },
                { id: 'vote', label: `🗳️ Tie-Breaker (${voteCount}/3)` },
                { id: 'crest', label: `🏅 Crest & ${totalLP} LP` },
              ]
            : []
        }
      >
        {activeFile && tab === 'dossier' && (
              <div className="tt-an-90-body">
                <div className="tt-an-90-media">
                  <img
                    src={sceneIdx % 2 === 0 ? activeFile.image : activeFile.altImage}
                    alt={activeFile.scenes[sceneIdx].title}
                  />
                  <span className="tt-an-spot-badge">Scene {sceneIdx + 1} of 12 · {sceneIdx % 2 === 0 ? 'Bosses Memo' : 'Rebels Note'}</span>
                  <div className="tt-an-90-nav">
                    <button type="button" onClick={() => setSceneIdx((i) => (i - 1 + 12) % 12)}>‹ Prev</button>
                    <span style={{ color: '#fff', fontFamily: 'Luckiest Guy, sans-serif', fontSize: 15 }}>
                      {String(sceneIdx + 1).padStart(2, '0')} / 12
                    </span>
                    <button type="button" onClick={() => setSceneIdx((i) => (i + 1) % 12)}>Next ›</button>
                  </div>
                </div>
                <div className="tt-an-90-copy">
                  <div className="tt-an-game-box">
                    <span className="tt-ph-file-kicker"><i></i> {sceneIdx % 2 === 0 ? '🎩 Bosses Dispatch' : '🏮 Rebels Dispatch'}</span>
                    <h4>{activeFile.scenes[sceneIdx].title}</h4>
                    <p className="tt-an-clue">{activeFile.scenes[sceneIdx].text}</p>
                    <p style={{ fontSize: 14, color: '#475569' }}>
                      Read carefully, {greetingName}! Each memo explains why both sides care deeply about Caramel Cove before you cast your three deciding votes.
                    </p>
                  </div>
                  <button type="button" className="tt-an-goto-btn" onClick={() => setTab('vote')}>
                    Cast Your 3 Tie-Breaker Votes (+40 LP) →
                  </button>
                </div>
              </div>
            )}

        {activeFile && tab === 'vote' && (
              <div className="tt-an-90-body" style={{ gridTemplateColumns: '1fr', overflowY: 'auto' }}>
                <div className="tt-an-90-copy" style={{ maxWidth: 960, margin: '0 auto', width: '100%' }}>
                  <div className="tt-an-game-box">
                    <span className="tt-ph-file-kicker"><i></i> Council Chamber · {voteCount} of 3 Clauses Decided</span>
                    <h4>Tip the Balance Between Bosses &amp; Rebels, {greetingName}!</h4>
                    <div className="tt-faction-clauses">
                      {activeFile.clauses.map((cl) => (
                        <div key={cl.id} className="tt-clause-row">
                          <strong>{cl.topic}</strong>
                          <div className="tt-clause-btns">
                            <button
                              type="button"
                              className={votes[cl.id] === 'bosses' ? 'is-bosses' : ''}
                              onClick={() => setVotes((v) => ({ ...v, [cl.id]: 'bosses' }))}
                            >
                              🎩 Bosses: {cl.bosses}
                            </button>
                            <button
                              type="button"
                              className={votes[cl.id] === 'rebels' ? 'is-rebels' : ''}
                              onClick={() => setVotes((v) => ({ ...v, [cl.id]: 'rebels' }))}
                            >
                              🏮 Rebels: {cl.rebels}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button type="button" className="tt-an-goto-btn is-green" onClick={() => setTab('crest')}>
                    Seal Treaty &amp; Claim Crest ({totalLP}/60 LP) →
                  </button>
                </div>
              </div>
            )}

        {activeFile && tab === 'crest' && (
              <div className="tt-an-90-body">
                <div className="tt-an-reward-hero">
                  <span className="tt-an-reward-medal">{voteCount === 3 && bossVotes > rebelVotes ? '🎩' : '🏮'}</span>
                  <small>ALLEGIANCE SEALED</small>
                  <strong>{totalLP} / 60 LP</strong>
                  <p>
                    {voteCount === 3
                      ? `History made, ${greetingName}! Your treaty earned the ${allegiance}!`
                      : `Vote on all 3 clauses to unlock your official crest and the full 60 LP!`}
                  </p>
                  <div className="tt-an-reward-treats">
                    <span>🏅 {allegiance}</span>
                    <span>🍬 Spiced Cinnamon Fudge</span>
                  </div>
                </div>
                <div className="tt-an-90-copy">
                  <div className="tt-an-checklist">
                    <div className="tt-an-check-row is-done">
                      <span>✅</span>
                      <div><strong>12-Scene Council Dossier</strong><small>Up to +20 LP earned as you browse</small></div>
                    </div>
                    <div className={`tt-an-check-row${voteCount === 3 ? ' is-done' : ''}`}>
                      <span>{voteCount === 3 ? '✅' : '⬜'}</span>
                      <div><strong>Cast All 3 Tie-Breaker Votes</strong><small>{voteCount === 3 ? 'Completed · +40 LP earned!' : `${voteCount}/3 votes cast so far`}</small></div>
                      {voteCount < 3 && <button type="button" onClick={() => setTab('vote')}>Vote →</button>}
                    </div>
                  </div>
                  <Link href="/profile" className="tt-an-goto-btn is-blue" onClick={() => setActiveFile(null)}>
                    Display Crest in My Passport →
                  </Link>
                </div>
              </div>
            )}
      </ChoiceStageShell>

      {paused && activeFile && (
        <PauseCardModal
          title={activeFile.title}
          subtitle={`Council recessed, ${greetingName}! Your votes and reading position are saved right here.`}
          progressLabel={`Scene ${sceneIdx + 1}/12 · Votes ${voteCount}/3`}
          progressPercent={Math.round(((sceneIdx + 1) / 12) * 100)}
          detailLine={`Current Reward Score: ${totalLP} / 60 LP`}
          onResume={() => setPaused(false)}
          onSaveAndExit={() => { setPaused(false); setActiveFile(null); }}
        />
      )}
    </main>
  );
}

