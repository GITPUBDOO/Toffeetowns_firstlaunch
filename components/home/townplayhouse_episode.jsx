'use client';
/* ============================================================
   TOFFEETOWNS · components/home/townplayhouse_episode.jsx
   Dedicated 99.5dvh × 92vw 70/30 Episode Cinema Player for real
   16-panel Town Airwaves episodes ("The Day Tuesday Came Twice").
   - 70% crisp WebP panel / 30% sidelines narration + bold dialogues
   - "Hide Dialogue" toggles true 100% full-view image mode
   - Live "% Completed" progress bar
   - Pause / Save & Exit menu (with Resume + Save Progress + Exit)
   - Ending + 5-Star Feedback page returning cleanly to Airwaves
   ============================================================ */
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PauseCardModal from '@/components/towns/PauseCardModal';
import ShowFeedbackCard from '@/components/towns/ShowFeedbackCard';
import StorybookVine from '@/components/common/storybook_vine';
import { useProgressStore } from '@/store/useProgressStore';

function splitSentences(text = '') {
  return (text.match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g) || [text]).map((s) => s.trim()).filter(Boolean);
}

/* Maps any speaking character name to their real WebP portrait! */
const SPEAKER_AVATARS = [
  ['pipkin', '/images/caramel-cove/starcast/pipkin-nutterby.webp'],
  ['bella', '/images/caramel-cove/starcast/bella-daisy.webp'],
  ['bramble', '/images/caramel-cove/starcast/baker-bramble-mortimer.webp'],
  ['caramelia', '/images/caramel-cove/starcast/caramelia-salt.webp'],
  ['mayor', '/images/caramel-cove/starcast/caramelia-salt.webp'],
  ['sheriff', '/images/caramel-cove/starcast/sheriff-sterling.webp'],
  ['sterling', '/images/caramel-cove/starcast/sheriff-sterling.webp'],
  ['winston', '/images/caramel-cove/starcast/captain-winston-brine.webp'],
  ['captain', '/images/caramel-cove/starcast/captain-winston-brine.webp'],
  ['julie', '/images/caramel-cove/starcast/julie-frost.webp'],
  ['cedric', '/images/caramel-cove/starcast/dr-cedric-oakenhart.webp'],
  ['crumble', '/images/caramel-cove/starcast/blacksmith-crumblewise.webp'],
  ['milo', '/images/cocoa-canyon/starcast/milo-spark.webp'],
  ['tiya', '/images/cocoa-canyon/starcast/tiya-bright.webp'],
  ['caskwell', '/images/cocoa-canyon/starcast/mayor-clement-caskwell.webp'],
  ['copperpot', '/images/cocoa-canyon/starcast/sheriff-jolly-copperpot.webp'],
  ['basil', '/images/cocoa-canyon/starcast/dr-basil-bumbleson.webp'],
  ['hilda', '/images/cocoa-canyon/starcast/hilda-crumbleton.webp'],
  ['lila', '/images/cocoa-canyon/starcast/lila-larkwhistle.webp'],
  ['puddifoot', '/images/cocoa-canyon/starcast/professor-percival-puddifoot.webp'],
  ['beatrice', '/images/cocoa-canyon/starcast/beatrice-bellbrook.webp'],
  ['veyra', '/images/cocoa-canyon/starcast/veyra-gearwhistle.webp'],
  ['theo', '/images/cocoa-canyon/starcast/theo-tumblewick.webp'],
  ['owen', '/images/cocoa-canyon/starcast/owen-brassrail.webp'],
  ['mabel', '/images/cocoa-canyon/starcast/mabel-inkwell.webp'],
  ['rowan', '/images/cocoa-canyon/starcast/rowan-emberglow.webp'],
  ['barnaby', '/images/cocoa-canyon/starcast/barnaby-weirbrook.webp'],
  ['archie', '/images/cocoa-canyon/starcast/archie-podwell.webp'],
  ['crispin', '/images/cocoa-canyon/starcast/crispin-crumblewick.webp'],
  ['crumblewick', '/images/cocoa-canyon/starcast/crispin-crumblewick.webp'],
  ['hugo', '/images/banoffee-valley/starcast/hugo-glass.webp'],
  ['pippa', '/images/banoffee-valley/starcast/pippa-bolt.webp'],
  ['clara', '/images/banoffee-valley/starcast/clara-glass.webp'],
  ['bramblewood', '/images/banoffee-valley/starcast/delegate-bramblewood.webp'],
  ['buckle', '/images/banoffee-valley/starcast/sheriff-buckle.webp'],
  ['clove', '/images/banoffee-valley/starcast/clove-canopy.webp'],
  ['drumble', '/images/banoffee-valley/starcast/chef-drumble-bun.webp'],
  ['holly', '/images/banoffee-valley/starcast/harvest-holly.webp'],
  ['twiggle', '/images/banoffee-valley/starcast/timber-twiggle.webp'],
  ['alistair', '/images/banoffee-valley/starcast/alistair-archwick.webp'],
  ['sylvester', '/images/banoffee-valley/starcast/sylvester-skygage.webp'],
  ['nitty', '/images/banoffee-valley/starcast/nitty-butterjam.webp'],
  ['tilly', '/images/banoffee-valley/starcast/tilly-suncrest.webp'],
  ['gideon', '/images/banoffee-valley/starcast/gideon-trotter.webp'],
  ['nora', '/images/banoffee-valley/starcast/nora-nectarsill.webp'],
  ['bertie', '/images/banoffee-valley/starcast/bertie-windlass.webp'],
];

const PETAL_THEMES = ['daisy', 'blossom', 'mint'];

function getSpeakerAvatar(speaker = '') {
  const key = String(speaker).toLowerCase();
  const hit = SPEAKER_AVATARS.find(([k]) => key.includes(k));
  return hit ? hit[1] : null;
}

function DaisySprig({ className = '' }) {
  return (
    <svg className={`tt-pm-sprig ${className}`} viewBox="0 0 92 78" fill="none" aria-hidden="true">
      <path d="M12 66 C28 52, 52 38, 82 14" stroke="#6aa05a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M36 49 C28 38, 22 30, 14 28 C18 39, 25 46, 36 49 Z" fill="#8bc273" opacity="0.88" />
      <path d="M53 38 C59 49, 68 55, 76 54 C69 44, 62 39, 53 38 Z" fill="#77b160" opacity="0.88" />
      <g transform="translate(56 26)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse key={a} rx="4.6" ry="10.2" fill="#fffdf6" stroke="#f0dfb8" strokeWidth="0.9" transform={`rotate(${a}) translate(0 -11)`} />
        ))}
        <circle r="6.4" fill="#f5b832" stroke="#d98e14" strokeWidth="1" />
      </g>
      <g transform="translate(26 52) scale(0.58)">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} rx="4.5" ry="9.5" fill="#fff4f0" stroke="#f3cbd0" strokeWidth="0.9" transform={`rotate(${a}) translate(0 -10)`} />
        ))}
        <circle r="5.5" fill="#f5b832" />
      </g>
    </svg>
  );
}

function buildNovelBlocks(narration, dialogue = []) {
  const sentences = splitSentences(narration);
  const paras = [];
  for (let i = 0; i < sentences.length; i += 2) {
    paras.push(sentences.slice(i, i + 2).join(' '));
  }
  const blocks = [];
  const dList = Array.isArray(dialogue) ? dialogue : [];
  let pIdx = 0;
  let dIdx = 0;

  // Opening paragraph (drop-cap first letter)
  if (pIdx < paras.length) {
    blocks.push({ type: 'para', text: paras[pIdx++], isFirst: true });
  }
  // Interleave dialogues and short 2-sentence paragraphs evenly
  while (pIdx < paras.length || dIdx < dList.length) {
    if (dIdx < dList.length) {
      blocks.push({ type: 'dialogue', item: dList[dIdx], colorIdx: dIdx % 3 });
      dIdx++;
    }
    if (pIdx < paras.length) {
      blocks.push({ type: 'para', text: paras[pIdx++], isFirst: false });
    }
  }
  return blocks;
}

export default function TownPlayhouseEpisode({
  episode,
  ticket,
  initialScene = 0,
  nextEpisode = null,
  onWatchNext,
  onSaveProgress,
  onExit,
}) {
  const [mounted, setMounted] = useState(false);
  const [idx, setIdx] = useState(initialScene);
  const [hideDialogue, setHideDialogue] = useState(false);
  const [fullCinema, setFullCinema] = useState(false);
  const [imagePct, setImagePct] = useState(70); // 50% (max dialogue) .. 70% (max image)
  const [autoPlay, setAutoPlay] = useState(false);
  const [paused, setPaused] = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState(initialScene > 0 ? 'playing' : 'opening'); // 'opening' | 'title' | 'starring' | 'playing' | 'closing'
  const stageRef = useRef(null);
  const draggingRef = useRef(false);
  const lpAwardedRef = useRef(false);
  const earnLp = useProgressStore((s) => s.earnLp);

  const total = episode?.scenes?.length || 16;
  const scene = episode?.scenes?.[idx] || episode?.scenes?.[0];
  const pct = Math.round(((idx + 1) / total) * 100);

  useEffect(() => { setMounted(true); }, []);

  // Theatrical Velvet Curtain Sequence:
  //   opening  (5.0s) : Closed curtains slowly part across dark stage (no image peek!)
  //   title    (3.5s) : Grand Story Title shines center stage
  //   starring (4.5s) : Up to 6 BIG starcast portraits in 2 crisp rows (3×2)
  //   closing  (4.8s) : Curtains sweep slowly closed w/ slanting "The End" -> Feedback
  useEffect(() => {
    if (curtainPhase === 'opening') {
      const t = window.setTimeout(() => setCurtainPhase('title'), 5000);
      return () => window.clearTimeout(t);
    }
    if (curtainPhase === 'title') {
      const t = window.setTimeout(() => setCurtainPhase('starring'), 3500);
      return () => window.clearTimeout(t);
    }
    if (curtainPhase === 'starring') {
      const t = window.setTimeout(() => setCurtainPhase('playing'), 4500);
      return () => window.clearTimeout(t);
    }
    if (curtainPhase === 'closing') {
      if (!lpAwardedRef.current) {
        lpAwardedRef.current = true;
        earnLp(100, `Finished · ${episode?.title || 'Town Airwaves'}`, { showId: episode?.id });
      }
      const t = window.setTimeout(() => {
        setCurtainPhase('playing');
        setShowComplete(true);
      }, 4800);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [curtainPhase, earnLp, episode]);

  // Auto-play advances every 8s when active
  useEffect(() => {
    if (!autoPlay || paused || showComplete) return undefined;
    const t = setInterval(() => {
      setIdx((c) => {
        if (c < total - 1) return c + 1;
        setAutoPlay(false);
        setShowComplete(true);
        return c;
      });
    }, 8000);
    return () => clearInterval(t);
  }, [autoPlay, paused, showComplete, total]);

  // Smooth drag handler for center splitter (clamped 50%..70% image width)
  useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const raw = ((e.clientX - rect.left) / rect.width) * 100;
      setImagePct(Math.max(50, Math.min(70, Math.round(raw))));
    };
    const onUp = () => { draggingRef.current = false; };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.dataset.theaterOpen = '1';
    window.__lenis?.stop();

    const onKey = (e) => {
      if (paused || showComplete) return;
      if (e.key === 'Escape') setPaused(true);
      else if (e.key === 'ArrowRight') setIdx((c) => Math.min(total - 1, c + 1));
      else if (e.key === 'ArrowLeft') setIdx((c) => Math.max(0, c - 1));
      else if (e.key === ' ') { e.preventDefault(); setAutoPlay((v) => !v); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      delete document.body.dataset.theaterOpen;
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [paused, showComplete, total]);

  if (!mounted || !episode || !scene) return null;

  const handleSaveAndExit = () => {
    onSaveProgress?.({ episodeId: episode.id, sceneIdx: idx, pct, at: Date.now() });
    setPaused(false);
    onExit?.();
  };

  const isFullArt = fullCinema || hideDialogue;
  const stageStyle = isFullArt
    ? { gridTemplateColumns: '1fr' }
    : { gridTemplateColumns: `minmax(0, ${imagePct}%) 14px minmax(0, ${100 - imagePct}%)` };

  const petalTheme = PETAL_THEMES[idx % PETAL_THEMES.length];

  return createPortal(
    <div
      className={`tt-ep-backdrop tt-petal-margin is-theme-${petalTheme}${fullCinema ? ' is-true-cinema' : ''}`}
      data-frame="petal-margin"
      role="dialog"
      aria-modal="true"
      aria-label={episode.title}
    >
      {/* Full top-to-bottom vine rails matching Login (varied flower designs & palettes) */}
      <div className="tt-pm-edge is-left" aria-hidden="true">
        <StorybookVine
          fit="xMidYMid slice"
          variant={petalTheme === 'blossom' ? 'tulip' : petalTheme === 'mint' ? 'lotus' : 'daisy'}
        />
      </div>
      <div className="tt-pm-edge is-right" aria-hidden="true">
        <StorybookVine
          fit="xMidYMid slice"
          variant={petalTheme === 'blossom' ? 'tulip' : petalTheme === 'mint' ? 'lotus' : 'daisy'}
        />
      </div>
      <div className={`tt-ep-frame${fullCinema ? ' is-true-cinema' : ''}`}>
        {/* Top Cinema Bar (hides cleanly in Full Cinema mode!) */}
        {!fullCinema && (
        <header className="tt-ep-head">
          <div className="tt-ep-head-title">
            <span className="tt-ph-file-kicker">
              <i></i> {episode.townName} · {episode.categoryLabel} · Seat {ticket?.seat || 'H12'}, {ticket?.row || '3rd Row'}
            </span>
            <h2>{episode.title}</h2>
          </div>

          <div className="tt-ep-controls">
            <span className="tt-ep-pct-pill">
              {autoPlay ? '▶ AUTO · ' : ''}Scene {idx + 1}/{total} · {pct}%
            </span>
            {!hideDialogue && (
              <div className="tt-ep-split-pills" role="group" aria-label="Layout split">
                <button type="button" className={imagePct <= 52 ? 'is-active' : ''} onClick={() => setImagePct(50)}>50/50</button>
                <button type="button" className={imagePct >= 68 ? 'is-active' : ''} onClick={() => setImagePct(70)}>70/30</button>
              </div>
            )}
            <button
              type="button"
              className={`tt-ep-toggle-btn${hideDialogue ? ' is-full' : ''}`}
              onClick={() => setHideDialogue((v) => !v)}
            >
              {hideDialogue ? 'Show Text' : 'Hide Text'}
            </button>
            <button
              type="button"
              className="tt-ep-toggle-btn is-cinema-full"
              title="Hide header, footer & text for 100% pure cinema"
              onClick={() => setFullCinema(true)}
            >
              ⛶ Full Cinema
            </button>
            <button type="button" className="tt-ctrl-btn is-pause" onClick={() => setPaused(true)}>
              ❚❚ Pause
            </button>
            <button type="button" className="tt-ctrl-btn is-exit" onClick={onExit}>
              EXIT ✕
            </button>
          </div>
        </header>
        )}

        {/* Discreet floating Exit Full Cinema pill when top/bottom chrome are hidden */}
        {fullCinema && (
          <div className="tt-true-cinema-hud">
            <span className="tt-tc-scene">
              Scene {idx + 1}/{total}
            </span>
            <button type="button" onClick={() => setIdx((c) => Math.max(0, c - 1))} disabled={idx === 0} aria-label="Previous scene">
              ← Prev
            </button>
            <button type="button" onClick={() => (idx < total - 1 ? setIdx((c) => c + 1) : setCurtainPhase('closing'))} aria-label="Next scene">
              {idx < total - 1 ? 'Next →' : 'Finish ★'}
            </button>
            <button type="button" className="is-exit-full" onClick={() => setFullCinema(false)}>
              Exit Full ✕
            </button>
          </div>
        )}

        {/* Main Stage: Resizable 50–70% Image ↔ 30–50% Dialogue, or true 100% uncropped Image */}
        <div ref={stageRef} className={`tt-ep-stage${isFullArt ? ' is-full-image' : ''}`} style={stageStyle}>
          <div className="tt-ep-media">
            <img key={scene.image} src={scene.image} alt={scene.imageAlt} />

            {/* Auto-hiding Glassy Left-Side Control Dock (appears on hover) */}
            <div className="tt-ep-hover-dock" role="toolbar" aria-label="Cinema quick controls">
              <button
                type="button"
                className="is-play-item"
                title="Play / Next Scene"
                onClick={() => {
                  setPaused(false);
                  if (idx < total - 1) setIdx((c) => c + 1);
                  else setShowComplete(true);
                }}
              >
                ▶
                <span>Play</span>
              </button>
              <button
                type="button"
                title="Pause & Save"
                onClick={() => { setAutoPlay(false); setPaused(true); }}
              >
                ❚❚
                <span>Pause</span>
              </button>
              <button
                type="button"
                title="Previous Scene"
                disabled={idx === 0}
                onClick={() => setIdx((c) => Math.max(0, c - 1))}
              >
                ◀
                <span>Prev</span>
              </button>
              <button
                type="button"
                className={autoPlay ? 'is-on' : ''}
                title={autoPlay ? 'Turn Auto-Play Off' : 'Auto-Play (8s/scene)'}
                onClick={() => setAutoPlay((v) => !v)}
              >
                ∞
                <span>{autoPlay ? 'Auto On' : 'Auto'}</span>
              </button>
              <button
                type="button"
                title="Restart from Scene 1"
                onClick={() => { setAutoPlay(false); setIdx(0); }}
              >
                ↺
                <span>Restart</span>
              </button>
              <button
                type="button"
                className="is-exit-item"
                title="Exit Cinema"
                onClick={onExit}
              >
                ✕
                <span>Exit</span>
              </button>
            </div>
          </div>

          {!isFullArt && (
            <div
              className="tt-ep-splitter"
              role="separator"
              aria-orientation="vertical"
              aria-label="Drag to resize dialogue and image panes"
              title="Drag left/right (50%–70%) or double-click to toggle"
              onPointerDown={() => { draggingRef.current = true; }}
              onDoubleClick={() => setImagePct((p) => (p > 60 ? 50 : 70))}
            >
              <span className="tt-ep-splitter-grip">⋮</span>
            </div>
          )}

          {!isFullArt && (
            <aside
              className="tt-ep-sidebar tt-novel-pane tt-storybook-pane"
              aria-label="Scene narration and dialogues"
              data-lenis-prevent
            >
              <div className="tt-ep-scene-head">
                <div className="tt-sb-head-row">
                  <span className="tt-sb-pill">📖 SCENE {scene.number}</span>
                  <small className="tt-sb-ep-name">{episode.title}</small>
                </div>
                <h3>{scene.title}</h3>
              </div>

              <div className="tt-novel-flow">
                {buildNovelBlocks(scene.narration, scene.dialogue).map((blk, i) => {
                  if (blk.type === 'para') {
                    return (
                      <p
                        key={`p-${scene.number}-${i}`}
                        className={`tt-novel-para${blk.isFirst ? ' is-dropcap' : ''}`}
                      >
                        {blk.text}
                      </p>
                    );
                  }
                  const avatar = getSpeakerAvatar(blk.item.speaker);
                  const alignRight = blk.colorIdx % 2 === 1;
                  return (
                    <div
                      key={`d-${scene.number}-${i}`}
                      className={`tt-sb-chat${alignRight ? ' is-right' : ''} is-c${blk.colorIdx}`}
                    >
                      {avatar ? (
                        <img
                          className="tt-sb-avatar"
                          src={avatar}
                          alt={blk.item.speaker}
                          loading="lazy"
                        />
                      ) : (
                        <span className="tt-sb-avatar-fallback" aria-hidden="true">
                          {(blk.item.speaker || '?').charAt(0)}
                        </span>
                      )}
                      <div className="tt-sb-bubble">
                        <strong>{blk.item.speaker}</strong>
                        <p>“{blk.item.line}”</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="tt-sb-dots" aria-label={`Scene ${idx + 1} of ${total}`}>
                {Array.from({ length: total }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Jump to scene ${i + 1}`}
                    className={`tt-sb-dot${i === idx ? ' is-active' : i < idx ? ' is-done' : ''}`}
                    onClick={() => setIdx(i)}
                  >
                    {i === idx ? i + 1 : ''}
                  </button>
                ))}
              </div>
            </aside>
          )}
        </div>

        {/* Sleek Progress & Playback Footer (hides cleanly in Full Cinema mode!) */}
        {!fullCinema && (
        <footer className="tt-ep-foot">
          <button
            type="button"
            className="tt-wt-nav-btn is-prev"
            disabled={idx === 0}
            onClick={() => setIdx((c) => Math.max(0, c - 1))}
          >
            ← Prev Scene
          </button>

          <div className="tt-ep-progress-wrap">
            <div className="tt-ep-progress-bar" aria-label={`${pct}% completed`}>
              <span style={{ width: `${pct}%` }} />
            </div>
            <small>{pct}% Completed</small>
          </div>

          <button
            type="button"
            className="tt-wt-nav-btn is-next"
            onClick={() => (idx < total - 1 ? setIdx((c) => c + 1) : setCurtainPhase('closing'))}
          >
            {idx < total - 1 ? 'Next Scene →' : 'Finish & Close Curtains ★'}
          </button>
        </footer>
        )}

        {/* GRAND PLEATED VELVET CURTAIN OVERLAY (Slow 5s Open -> Title -> 6-Char Starring -> Scene 1 | Slow Close -> Slanting "The End" -> Feedback) */}
        {curtainPhase !== 'playing' && (
          <div
            className={`tt-curtain-overlay is-${curtainPhase}`}
            role="presentation"
          >
            <div className="tt-curtain-panel is-left" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <i key={i} className="tt-curtain-fold" style={{ left: `${i * 12.5}%` }} />
              ))}
              <b className="tt-curtain-trim" />
            </div>
            <div className="tt-curtain-panel is-right" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <i key={i} className="tt-curtain-fold" style={{ right: `${i * 12.5}%` }} />
              ))}
              <b className="tt-curtain-trim" />
            </div>
            <div className="tt-curtain-valance" aria-hidden="true" />

            {curtainPhase === 'title' && (
              <div className="tt-curtain-card">
                <span className="tt-curtain-kicker">✦ NOW PRESENTING ✦</span>
                <h2 className="tt-curtain-title">{episode.title}</h2>
                <p className="tt-curtain-sub">
                  {episode.townName} · {episode.categoryLabel} · {total} Illustrated Scenes
                </p>
                <div className="tt-curtain-divider" />
              </div>
            )}

            {curtainPhase === 'starring' && (
              <div className="tt-curtain-card is-cast-card">
                <span className="tt-curtain-kicker">⭐ STARRING ⭐</span>
                <div className="tt-curtain-cast is-grid-6">
                  {(episode.starring || []).slice(0, 6).map((name) => {
                    const av = getSpeakerAvatar(name);
                    return (
                      <div key={name} className="tt-curtain-actor is-big">
                        <div className="tt-curtain-actor-ring is-big">
                          {av ? <img src={av} alt={name} /> : <span>{name.charAt(0)}</span>}
                        </div>
                        <strong>{name}</strong>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {curtainPhase === 'closing' && (
              <div className="tt-curtain-card is-end">
                <span className="tt-curtain-kicker">🎭 CHOCOBROOK AIRWAVES THEATRE</span>
                <h2 className="tt-curtain-end-word is-slanted">The End</h2>
                <p className="tt-curtain-sub">✨ THANK YOU FOR WATCHING THIS PERFORMANCE ✨</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pause + Save & Exit Menu showing % Completed */}
      {paused && (
        <PauseCardModal
          title={episode.title}
          subtitle="Take a breather, Traveller! Your VIP seat stays warm—resume anytime or save your exact scene progress."
          progressLabel={`Scene ${idx + 1} of ${total}`}
          progressPercent={pct}
          detailLine={`Seat ${ticket?.seat || 'H12'}, ${ticket?.row || '3rd Row'} · ${pct}% Completed`}
          onResume={() => setPaused(false)}
          onSaveAndExit={handleSaveAndExit}
        />
      )}

      {/* Ending Screen + 5-Star Feedback Page inside 99.5dvh × 92vw Navy Blossom Stage */}
      {showComplete && (
        <div
          className="tt-ph-modal-backdrop tt-fb2-backdrop"
          data-stage="navy-blossom-stage"
          onClick={onExit}
        >
          <div className="tt-nbs-edge is-left" aria-hidden="true">
            <StorybookVine fit="xMidYMid slice" variant="lotus" />
          </div>
          <div className="tt-nbs-edge is-right" aria-hidden="true">
            <StorybookVine fit="xMidYMid slice" variant="lotus" />
          </div>
          <div className="tt-fb2-frame" onClick={(e) => e.stopPropagation()}>
            <ShowFeedbackCard
              itemId={episode.id}
              itemTitle={episode.title}
              endingTitle="SHOW COMPLETE · CURTAINS CLOSED!"
              endingSummary={`Bravo — you finished watching all ${total} scenes of "${episode.title}" from Seat ${ticket?.seat || 'H12'}! How was the story and the ending? Share your feedback — we would love to hear from you!`}
              accentColor="#16a34a"
              lpEarned={100}
              badgeLabel={`${episode.townName} Watcher Badge`}
              rewardCard="Golden Clock Gear Card"
              treat="Two Honeyberry Loaves"
              nextEpisode={nextEpisode}
              onWatchNext={(ep) => {
                setShowComplete(false);
                if (onWatchNext) onWatchNext(ep);
                else onExit?.();
              }}
              closeLabel="Return to Town Airwaves"
              onClose={onExit}
            />
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}

