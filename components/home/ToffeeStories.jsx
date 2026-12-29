'use client';
/* ============================================================
   TOFFEETOWNS · components/home/ToffeeStories.jsx
   Redesigned Town Playhouse:
   1. Single-row bar: Town Selector + 5 Story Files (Gossip,
      Politics, Trade, Transport, Health)
   2. Big heading + 2-line expectation summary for the active file
   3. Clean horizontal Story Rows (Synopsis & Actions Left ↔ Poster Right)
      with Bookmark/Wishlist, green Already Watched (90-day validity),
      Share, and Watch buttons
   4. Confirmation Card before coin deduction ("Are you sure?")
   5. 15-second animated Seat Preparation Screen (e.g. Seat H12, 3rd Row)
   6. Grand 99.5vh × 92vw Cinematic Reading Screen
   ============================================================ */
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import StoryFilm from '@/components/home/StoryFilm';
import { TOFFEETOWNS } from '@/content/toffeetowns';
import CharacterAvatar from '@/components/home/CharacterAvatar';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import TravellersTalk from '@/components/towns/TravellersTalk';
import PauseCardModal from '@/components/towns/PauseCardModal';
import ShowFeedbackCard from '@/components/towns/ShowFeedbackCard';
import ProductShowcaseBand from '@/components/towns/ProductShowcaseBand';
import TownPlayhousePortal from '@/components/home/townplayhouse_portal';
import TownPlayhouseEpisode from '@/components/home/townplayhouse_episode';
import TownPlayhouseTicketBooth from '@/components/home/townplayhouse_ticketbooth';
import TownPlayhouseSeatPrep from '@/components/home/townplayhouse_seatprep';
import { TUESDAY_CAME_TWICE } from '@/content/episodes/tuesday-came-twice';
import { MISSING_PECANS_LOCK_TWO } from '@/content/episodes/missing-pecans-lock-two';
import { PIER_BAKERY_MISHAP } from '@/content/episodes/pier-bakery-mishap';
import { RADIO_THAT_FOOLED_EVERYONE } from '@/content/episodes/radio-that-fooled-everyone';
import { TUBE_THAT_TEASED_EVERYONE } from '@/content/episodes/tube-that-teased-everyone';
import { POCKET_CARAMEL_COVE_EPISODES } from '@/content/episodes/pocket-caramel-cove';

const REAL_EPISODES = [
  TUBE_THAT_TEASED_EVERYONE,
  RADIO_THAT_FOOLED_EVERYONE,
  ...POCKET_CARAMEL_COVE_EPISODES,
  TUESDAY_CAME_TWICE,
  PIER_BAKERY_MISHAP,
  MISSING_PECANS_LOCK_TWO,
];
import { COCOA_PRODUCTS } from '@/content/cocoa-products';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';
import {
  generateStory,
  STORY_FILES,
  STORY_WORLD,
  validateStoryEngine,
} from '@/content/story-engine';

validateStoryEngine();

const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;
const BOOKMARK_KEY = 'toffeetowns-playhouse-bookmarks';
const WATCHED_KEY = 'toffeetowns-playhouse-watched';
const FILE_GREETINGS = {
  gossip: 'Step closer, Traveller — Julie Frost pinned fresh whispers from the harbour switchboard onto the noticeboard. Check every clue before the evening bell rings.',
  politics: 'The Mayor left word at the gate, Traveller — the council chairs are warm and a lively vote awaits inside the hall. Take your seat and weigh both sides.',
  trade: 'Good morning, Traveller! The morning barge just docked with sweet cane and spices. Open the ledger before the market stalls run out of pies.',
  transport: 'All aboard, Traveller! The steam tram conductor blew the whistle twice—every route across the fourteen locks has a curious tale today.',
  health: 'Please visit the Town Physician, Traveller — Dr. Cedric Oakenhart is waiting with a steaming kettle and warm herbal remedies for every weary visitor.',
};
const SEATS = ['H12', 'F08', 'D14', 'G05', 'J11', 'C09'];
const ROWS = ['1st Row', '2nd Row', '3rd Row', '4th Row'];

function makeTicket() {
  const seat = SEATS[Math.floor(Math.random() * SEATS.length)];
  const row = ROWS[Math.floor(Math.random() * ROWS.length)];
  const code = `TT-${Math.floor(100000 + Math.random() * 899999)}`;
  return { seat, row, code };
}

export default function ToffeeStories({ townId: initialTownId = null, initialFileId = STORY_FILES[0].id }) {
  const [selectedTownId, setSelectedTownId] = useState(initialTownId || 'all');
  const [fileId, setFileId] = useState(
    STORY_FILES.some((f) => f.id === initialFileId) ? initialFileId : STORY_FILES[0].id
  );
  const [bookmarks, setBookmarks] = useState([]);
  const [watchedMap, setWatchedMap] = useState({});
  const [walletWarning, setWalletWarning] = useState('');

  /* Modal flow states: confirm → seatPrep (15s) → cinema (99.5vh × 92vw) */
  const [confirmStory, setConfirmStory] = useState(null);
  const [prepStory, setPrepStory] = useState(null);
  const [prepCountdown, setPrepCountdown] = useState(15);
  const [ticket, setTicket] = useState({ seat: 'H12', row: '3rd Row', code: 'TT-801420' });
  const [activeStoryId, setActiveStoryId] = useState(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [showDialogue, setShowDialogue] = useState(true);
  const [imageOnly, setImageOnly] = useState(false);
  const [cinemaPaused, setCinemaPaused] = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  const [realEpisodeOpen, setRealEpisodeOpen] = useState(false);
  const [realStartScene, setRealStartScene] = useState(0);
  const [realSaved, setRealSaved] = useState(null);
  const [realConfirm, setRealConfirm] = useState(false);
  const [realPrep, setRealPrep] = useState(false);
  const [realCountdown, setRealCountdown] = useState(20);

  const closeButton = useRef(null);
  const activeFile = STORY_FILES.find((file) => file.id === fileId) || STORY_FILES[0];
  const balance = useCoinStore((state) => state.balance);
  const unlocked = useCoinStore((state) => state.unlocked);
  const unlockOnce = useCoinStore((state) => state.unlockOnce);
  const episodePrice = COCOA_PRODUCTS.storyTicket.price;

  /* Hydrate local bookmarks & 90-day watched map */
  useEffect(() => {
    try {
      const savedBm = JSON.parse(window.localStorage.getItem(BOOKMARK_KEY) || '[]');
      if (Array.isArray(savedBm)) setBookmarks(savedBm);
      const savedWatched = JSON.parse(window.localStorage.getItem(WATCHED_KEY) || '{}');
      if (savedWatched && typeof savedWatched === 'object') setWatchedMap(savedWatched);
      const savedReal = JSON.parse(window.localStorage.getItem('toffeetowns-tuesday-progress') || 'null');
      if (savedReal && typeof savedReal.sceneIdx === 'number') setRealSaved(savedReal);
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  const visibleTowns = useMemo(
    () => (selectedTownId === 'all' ? TOFFEETOWNS : TOFFEETOWNS.filter((t) => t.id === selectedTownId)),
    [selectedTownId]
  );

  const activeStory = useMemo(() => {
    if (!activeStoryId) return null;
    return generateStory(activeStoryId.townId, activeStoryId.fileId);
  }, [activeStoryId]);
  const activeScene = activeStory?.scenes[sceneIndex] ?? null;

  /* 15-second seat prep countdown timer */
  useEffect(() => {
    if (!prepStory) return undefined;
    if (prepCountdown <= 0) {
      setActiveStoryId({ townId: prepStory.townId, fileId: prepStory.fileId });
      setSceneIndex(0);
      setImageOnly(false);
      setShowDialogue(true);
      setPrepStory(null);
      return undefined;
    }
    const t = window.setTimeout(() => setPrepCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [prepStory, prepCountdown]);

  /* Lock scroll, hide header/footer & handle keyboard controls in cinema modal */
  useEffect(() => {
    const anyModal = Boolean(confirmStory || prepStory || activeStory);
    if (!anyModal) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.dataset.theaterOpen = '1';
    window.__lenis?.stop();
    if (activeStory) closeButton.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (activeStory) setActiveStoryId(null);
        else if (confirmStory) setConfirmStory(null);
      } else if (activeStory && e.key === 'ArrowRight') {
        setSceneIndex((c) => Math.min(c + 1, activeStory.scenes.length - 1));
      } else if (activeStory && e.key === 'ArrowLeft') {
        setSceneIndex((c) => Math.max(c - 1, 0));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      delete document.body.dataset.theaterOpen;
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [confirmStory, prepStory, activeStory]);

  const toggleBookmark = (storyKey) => {
    setBookmarks((cur) => {
      const next = cur.includes(storyKey) ? cur.filter((k) => k !== storyKey) : [...cur, storyKey];
      window.localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
      return next;
    });
  };

  const getWatchedDaysLeft = (storyKey) => {
    const ts = watchedMap[storyKey];
    if (!ts) return 0;
    const remaining = ts + NINETY_DAYS_MS - Date.now();
    return remaining > 0 ? Math.ceil(remaining / (24 * 60 * 60 * 1000)) : 0;
  };

  const markWatched = (storyKey) => {
    setWatchedMap((cur) => {
      const next = { ...cur, [storyKey]: Date.now() };
      window.localStorage.setItem(WATCHED_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleWatchClick = (town, story) => {
    setWalletWarning('');
    const storyKey = `story:${town.id}:${fileId}`;
    const alreadyValid = unlocked.includes(storyKey) || getWatchedDaysLeft(storyKey) > 0;
    if (alreadyValid) {
      /* Already paid / within 90-day watch window → go straight to seat prep */
      setTicket(makeTicket());
      setPrepCountdown(15);
      setPrepStory({ townId: town.id, fileId, title: story.title, townName: town.name, image: town.image });
      return;
    }
    setConfirmStory({ town, story, storyKey });
  };

  const handleConfirmPayment = () => {
    if (!confirmStory) return;
    const { town, story, storyKey } = confirmStory;
    const result = unlockOnce(storyKey, episodePrice, `Town Airwaves · ${story.title}`);
    if (!result.ok) {
      setConfirmStory(null);
      setWalletWarning(
        `You need ${episodePrice} Cocoa Coins to watch "${story.title}". Your purse has ${balance} coins.`
      );
      return;
    }
    markWatched(storyKey);
    setTicket(makeTicket());
    setConfirmStory(null);
    setPrepCountdown(15);
    setPrepStory({ townId: town.id, fileId, title: story.title, townName: town.name, image: town.image });
  };

  const startCinemaNow = () => {
    if (!prepStory) return;
    setActiveStoryId({ townId: prepStory.townId, fileId: prepStory.fileId });
    setSceneIndex(0);
    setImageOnly(false);
    setShowDialogue(true);
    setPrepStory(null);
  };

  const prepMessage =
    prepCountdown > 11
      ? `Preparing your Balcony VIP seat ${ticket.seat}, ${ticket.row} overlooking ${prepStory?.townName || 'the harbour'}...`
      : prepCountdown > 7
        ? 'Orchestra pit ensemble tuning flutes & warm brass instruments...'
        : prepCountdown > 3
          ? 'Stage footlights glowing amber... Director and cast taking positions!'
          : 'Camera rolling... Stand by for the grand curtain call!';

  /* 20-second seat prep countdown for the real 16-panel episode */
  useEffect(() => {
    if (!realPrep) return undefined;
    if (realCountdown <= 0) {
      setRealPrep(false);
      setRealEpisodeOpen(true);
      return undefined;
    }
    const t = window.setTimeout(() => setRealCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [realPrep, realCountdown]);

  const [activeRealEp, setActiveRealEp] = useState(TUESDAY_CAME_TWICE);

  const activePass = useCoinStore((s) => s.activePass);
  const passActive = Boolean(activePass && activePass.expiresAt > Date.now());
  const isRegistered = useUserStore((s) => s.isRegistered);
  const openRegisterModal = useUserStore((s) => s.openRegisterModal);

  const launchRealEpisode = (ep = TUESDAY_CAME_TWICE, startAt = 0) => {
    if (!isRegistered) {
      openRegisterModal?.(
        'Free roaming Travellers can browse previews — please register your free ToffeeTowns Passport to unlock and watch shows!'
      );
      return;
    }
    setActiveRealEp(ep);
    setWalletWarning('');
    const owned = passActive || unlocked.includes(`story:${ep.id}`);
    setRealStartScene(startAt);
    if (owned) {
      setTicket(makeTicket());
      setRealCountdown(20);
      setRealPrep(true);
    } else {
      setRealConfirm(true);
    }
  };

  const confirmRealPayment = () => {
    const ep = activeRealEp || TUESDAY_CAME_TWICE;
    const res = unlockOnce(`story:${ep.id}`, ep.price, `Town Airwaves · ${ep.title}`);
    if (!res.ok) {
      setWalletWarning(`This 16-scene episode costs ${ep.price} Cocoa Coins. Your purse holds ${balance}.`);
      setRealConfirm(false);
      return;
    }
    const nextWatched = { ...watchedMap, [ep.id]: Date.now() };
    setWatchedMap(nextWatched);
    try { window.localStorage.setItem(WATCHED_KEY, JSON.stringify(nextWatched)); } catch { /* ignore */ }
    setTicket(makeTicket());
    setRealConfirm(false);
    setRealCountdown(20);
    setRealPrep(true);
  };

  const matchingRealEpisodes = REAL_EPISODES.filter(
    (ep) => ep.categoryId === fileId && (selectedTownId === 'all' || selectedTownId === ep.townId)
  );

  return (
    <section className="tt-section tt-stories tt-playhouse" id="tt-stories">
      <StoryFilm />

      <div className="tt-ph-browser" id="story-files">
        {/* Single clean row: Town Selector + All 5 Story Files */}
        <div className="tt-ph-filter-row" role="region" aria-label="Choose town and story file">
          <label className="tt-ph-town-select">
            <span>TOWN</span>
            <select
              value={selectedTownId}
              onChange={(e) => setSelectedTownId(e.target.value)}
              aria-label="Filter episodes by town"
            >
              <option value="all">All 10 Towns</option>
              {TOFFEETOWNS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}{t.id === 'caramel-cove' ? ' (LIVE)' : ''}
                </option>
              ))}
            </select>
          </label>

          <div className="tt-ph-file-tabs" role="tablist" aria-label="Story file categories">
            {STORY_FILES.map((file) => (
              <button
                key={file.id}
                type="button"
                role="tab"
                aria-selected={file.id === fileId}
                className={`tt-ph-file-tab${file.id === fileId ? ' is-active' : ''}`}
                onClick={() => setFileId(file.id)}
              >
                {file.label.replace(' Files', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Selected File Big Heading + 2-Line Grounded Traveller Welcome */}
        <header className="tt-ph-file-hero tt-grounded-box">
          <span className="tt-ph-file-kicker">
            <i></i> Dispatch for the Traveller · {visibleTowns.length} {visibleTowns.length === 1 ? 'Story' : 'Stories'} · {episodePrice} Cocoa Coins
          </span>
          <h2>{activeFile.label}</h2>
          <p className="tt-ph-file-desc">
            {FILE_GREETINGS[activeFile.id] || activeFile.tagline}
          </p>
        </header>

        {walletWarning ? (
          <div className="tt-ph-warning" role="status">
            {walletWarning}{' '}
            <Link href="/town-treasury">Top up at Town Treasury →</Link>
          </div>
        ) : null}

        {/* FEATURED REAL 16-PANEL EPISODES — Gorgeous 65% Poster / 35% Synopsis · 550px Zig-Zag! */}
        <div className="tt-dab-stack" style={{ marginBottom: 28 }}>
          {matchingRealEpisodes.map((ep, epIdx) => {
            const epDaysLeft = getWatchedDaysLeft(ep.id);
            const epOwned = passActive || unlocked.includes(`story:${ep.id}`) || epDaysLeft > 0;
            const epSaved = realSaved?.episodeId === ep.id ? realSaved : null;
            const isRev = epIdx % 2 === 1;
            const posterPane = (
              <div className="tt-dab-media">
                <img src={ep.poster} alt={ep.title} />
                <span className="tt-dab-counter">{ep.badge || 'PREMIERE'}</span>
              </div>
            );
            const copyPane = (
              <div className="tt-dab-copy">
                <div className="tt-dab-fixed-top">
                  <div className="tt-dab-top" style={{ flexWrap: 'nowrap', gap: 6 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap', minWidth: 0 }}>
                      <span className="tt-dab-pill" style={{ whiteSpace: 'nowrap' }}>
                        📻 {ep.categoryLabel}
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
                        📍 {ep.townName}
                      </span>
                    </div>
                  </div>
                  <h3>{ep.title}</h3>
                  <div className="tt-dab-meta">
                    <span><strong>Starring:</strong> {(ep.starring || []).slice(0, 4).join(' · ')}</span>
                    <span><strong>Format:</strong> {ep.scenes?.length || 16} Illustrated Scenes · {epOwned ? 'Unlocked ✓' : `${ep.price} Cocoa Coins`}</span>
                  </div>
                </div>

                <div className="tt-dab-scroll-body">
                  <p className="tt-dab-text">{ep.synopsisPara1}</p>
                  <p className="tt-dab-text">{ep.synopsisPara2}</p>
                  {epSaved && epSaved.sceneIdx > 0 && epOwned && (
                    <button
                      type="button"
                      className="tt-ph-btn-sec is-saved"
                      style={{ alignSelf: 'flex-start' }}
                      onClick={() => launchRealEpisode(ep, epSaved.sceneIdx)}
                    >
                      ❚❚ Resume ({epSaved.pct}%)
                    </button>
                  )}
                </div>

                <div className="tt-dab-foot">
                  <div className="tt-dab-nav">
                    <button
                      type="button"
                      className="tt-dab-nav-btn"
                      onClick={() => launchRealEpisode(ep, 0)}
                    >
                      {epOwned ? '▶ Watch Now →' : `▶ Watch · ${ep.price} Coins`}
                    </button>
                    <button
                      type="button"
                      className={`tt-ph-btn-sec${bookmarks.includes(ep.id) ? ' is-saved' : ''}`}
                      onClick={() => toggleBookmark(ep.id)}
                    >
                      {bookmarks.includes(ep.id) ? '★ Saved' : '☆ Save'}
                    </button>
                  </div>
                  <ShareLinkButton url={`/town-playhouse?townId=${ep.townId}&fileId=${ep.categoryId}#${ep.id}`} title={ep.title} compact />
                </div>
              </div>
            );
            return (
              <article
                className={`tt-dab-band${isRev ? ' is-reverse' : ''}`}
                style={{ '--dab-c': epIdx % 2 === 0 ? '#16a34a' : '#2563eb' }}
                id={ep.id}
                key={ep.id}
              >
                {isRev ? (
                  <>
                    {copyPane}
                    {posterPane}
                  </>
                ) : (
                  <>
                    {posterPane}
                    {copyPane}
                  </>
                )}
              </article>
            );
          })}
        </div>

        {/* Organized Zig-Zag Story Rows + Colorful Accents + Traveller's Talk Strips */}
        <div className="tt-ph-story-list">
          {visibleTowns.map((town, rowIdx) => {
            const story = generateStory(town.id, fileId);
            const storyKey = `story:${town.id}:${fileId}`;
            const isBookmarked = bookmarks.includes(storyKey);
            const daysLeft = getWatchedDaysLeft(storyKey);
            const isOwned = unlocked.includes(storyKey) || daysLeft > 0;
            const rowColors = ['#1f8a5b', '#2f5bb8', '#c4880c'];
            const rowAccent = rowColors[rowIdx % rowColors.length];
            const isFlip = rowIdx % 2 === 1;

            return (
              <div key={story.id} className="tt-ph-row-group">
                <article
                  className={`tt-ph-story-row${isFlip ? ' is-flip' : ''}`}
                  style={{ '--ph-accent': rowAccent }}
                >
                  <div className="tt-ph-story-info">
                    <div className="tt-ph-story-meta">
                      <span className="tt-ph-town-pill">{town.name}</span>
                      <span className="tt-ph-file-pill">{activeFile.label}</span>
                      <span className="tt-ph-cast-pill">
                        {story.localCharacterCount} locals + 1 visitor
                      </span>
                      {town.id === 'caramel-cove' ? (
                        <span className="tt-ph-live-pill">LIVE</span>
                      ) : null}
                    </div>

                    <h3 className="tt-ph-colored-title">{story.title}</h3>
                    <div className="tt-ph-synopsis-box">
                      <span className="tt-ph-synopsis-tag">✦ Story Synopsis · {town.name}</span>
                      {(story.synopsisParas || [story.synopsis]).map((para, pIdx) => (
                        <p className="tt-ph-synopsis" key={pIdx}>{para}</p>
                      ))}
                      <span className="tt-ph-word-count">
                        {story.synopsis.trim().split(/\s+/).length} words
                      </span>
                    </div>

                    <div className="tt-ph-actions">
                      <button
                        type="button"
                        className="tt-ph-btn-watch"
                        onClick={() => handleWatchClick(town, story)}
                      >
                        ▶ {isOwned ? 'Watch Again' : `Watch · ${episodePrice} Coins`}
                      </button>

                      {daysLeft > 0 || isOwned ? (
                        <span className="tt-ph-btn-watched" title="90-day watch validity active">
                          ✓ Already Watched ({daysLeft > 0 ? `${daysLeft}d left` : '90d valid'})
                        </span>
                      ) : null}

                      <button
                        type="button"
                        className={`tt-ph-btn-sec${isBookmarked ? ' is-saved' : ''}`}
                        onClick={() => toggleBookmark(storyKey)}
                        aria-pressed={isBookmarked}
                      >
                        {isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
                      </button>

                      <ShareLinkButton
                        className="tt-ph-btn-share"
                        title={story.title}
                        text={`Watch ${story.title} from ${town.name} at the ToffeeTowns Playhouse!`}
                        url={`/town-playhouse?townId=${encodeURIComponent(town.id)}&fileId=${encodeURIComponent(activeFile.id)}#story-files`}
                      />
                    </div>
                  </div>

                  <div className="tt-ph-story-poster">
                    <img src={town.image} alt={`${story.title} poster`} loading="lazy" />
                    <div className="tt-ph-poster-scrim" aria-hidden="true" />
                    <div className="tt-ph-poster-overlay">
                      <span className="tt-ph-poster-brand">toffeetowns.fun</span>
                      <strong className="tt-ph-poster-title">{story.title}</strong>
                      <span className="tt-ph-poster-sub">{town.name} · 14 Scenes</span>
                    </div>
                  </div>
                </article>

                {/* Weave topic-scoped single-strip Traveller's Talk between rows */}
                {(rowIdx === 1 || rowIdx === 4 || rowIdx === 7) && (
                  <TravellersTalk topic="playhouse" start={rowIdx === 4 ? 1 : 0} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: Payment Confirmation Card ("Are you sure?") — mounted via Portal */}
      {confirmStory && (
        <TownPlayhousePortal>
        <div className="tt-ph-modal-backdrop" onClick={() => setConfirmStory(null)}>
          <div
            className="tt-ph-confirm-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tt-confirm-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tt-ph-confirm-art">
              <img src={confirmStory.town.image} alt={confirmStory.story.title} />
              <span className="tt-ph-poster-tag">{confirmStory.town.name}</span>
            </div>
            <div className="tt-ph-confirm-body">
              <span className="tt-ph-file-kicker"><i></i> Confirm Coin Deduction</span>
              <h3 id="tt-confirm-title">Are you sure you want to pay?</h3>
              <p className="tt-ph-confirm-story">
                <strong>{confirmStory.story.title}</strong> ({activeFile.label})
              </p>

              <div className="tt-ph-ledger-box">
                <div><span>Current Cocoa Coin Balance</span><strong>{balance} coins</strong></div>
                <div><span>Episode Ticket Cost</span><strong className="is-cost">− {episodePrice} coins</strong></div>
                <div className="is-total">
                  <span>Balance After Payment</span>
                  <strong>{balance - episodePrice} coins</strong>
                </div>
              </div>

              <p className="tt-ph-confirm-note">
                Includes <strong>90 days unlimited rewatch validity</strong>. Your VIP seat will be
                prepared right after confirmation!
              </p>

              <div className="tt-ph-confirm-actions">
                <button type="button" className="tt-ph-btn-watch" onClick={handleConfirmPayment}>
                  Yes, Pay {episodePrice} Coins &amp; Reserve Seat →
                </button>
                <button type="button" className="tt-ph-btn-sec" onClick={() => setConfirmStory(null)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
        </TownPlayhousePortal>
      )}

      {/* STEP 2: 15-Second Seat Preparation Screen — mounted via Portal */}
      {prepStory && (
        <TownPlayhousePortal>
        <div className="tt-ph-modal-backdrop is-cinema">
          <div className="tt-ph-seat-prep" role="dialog" aria-modal="true" aria-label="Preparing your seat">
            <div className="tt-ph-prep-bg" aria-hidden="true">
              <img src={prepStory.image} alt="" />
            </div>
            <div className="tt-ph-prep-inner">
              <span className="tt-ph-prep-badge">🎟️ YOUR SEAT IS CONFIRMED · GET READY!</span>
              <div className="tt-ph-prep-seat-pill">
                SEAT <strong>{ticket.seat}</strong> · {ticket.row} · Ticket {ticket.code}
              </div>

              <h2>Show Starts In <em>{prepCountdown}s</em></h2>

              <div className="tt-ph-prep-ring" aria-label={`${prepCountdown} seconds remaining`}>
                <span>{prepCountdown}</span>
              </div>

              <p className="tt-ph-prep-msg">{prepMessage}</p>
              <p className="tt-ph-prep-title">
                Now presenting: <strong>{prepStory.title}</strong> ({prepStory.townName})
              </p>

              <div className="tt-ph-prep-bar" aria-hidden="true">
                <span style={{ width: `${((15 - prepCountdown) / 15) * 100}%` }} />
              </div>

              <button type="button" className="tt-ph-btn-sec" onClick={startCinemaNow}>
                Skip wait &amp; enter cinema now →
              </button>
            </div>
          </div>
        </div>
        </TownPlayhousePortal>
      )}

      {/* STEP 3: Grand 99.5vh × 92vw Cinematic Reading Screen — mounted via Portal */}
      {activeStory && activeScene && (
        <TownPlayhousePortal>
        <div className="tt-reader-backdrop" onClick={() => setActiveStoryId(null)}>
          <section
            className={`tt-reader tt-ph-cinema-92${imageOnly ? ' is-image-only' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tt-reader-title"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="tt-reader-toolbar">
              <div>
                <span className="tt-reader-world">
                  {STORY_WORLD.province.toUpperCase()} · SEAT {ticket.seat}, {ticket.row.toUpperCase()} · {activeStory.categoryLabel.toUpperCase()}
                </span>
                <h2 id="tt-reader-title">{activeStory.title}</h2>
              </div>
              <div className="tt-reader-actions">
                <button
                  type="button"
                  className={showDialogue ? 'is-active' : ''}
                  onClick={() => setShowDialogue((v) => !v)}
                >
                  {showDialogue ? 'Hide Dialogue' : 'Show Dialogue'}
                </button>
                <button
                  type="button"
                  className={imageOnly ? 'is-active' : ''}
                  onClick={() => setImageOnly((v) => !v)}
                >
                  {imageOnly ? 'Show Story' : 'Image Only'}
                </button>
                <button
                  type="button"
                  className="is-luckiest-green"
                  onClick={() => setCinemaPaused(true)}
                >
                  ❚❚ Pause
                </button>
                <button
                  type="button"
                  className="tt-reader-close is-luckiest-red"
                  ref={closeButton}
                  onClick={() => {
                    setCinemaPaused(false);
                    setShowComplete(false);
                    setActiveStoryId(null);
                  }}
                >
                  Exit ✕
                </button>
              </div>
            </header>

            <div className={`tt-reader-stage ${activeScene.layout}`}>
              <div className="tt-reader-art">
                <img src={activeScene.image} alt={activeScene.imageAlt} />
              </div>
              {!imageOnly && (
                <div className="tt-reader-copy">
                  <span className="tt-story-episode">
                    SCENE {activeScene.number} OF {activeStory.scenes.length}
                  </span>
                  <h3>{activeScene.title}</h3>
                  <p>{activeScene.text}</p>
                  {showDialogue && (
                    <div className="tt-reader-dialogue">
                      {activeScene.dialogue.map((line, i) => (
                        <div className="tt-reader-speech" key={i}>
                          <CharacterAvatar name={line.speaker} />
                          <p>
                            <b>{line.speaker}</b>
                            {line.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <footer className="tt-reader-footer">
              <span className="tt-reader-progress">
                Scene {activeScene.number} / {activeStory.scenes.length}
              </span>
              <div className="tt-reader-dots" role="tablist" aria-label="Jump to scene">
                {activeStory.scenes.map((scene, i) => (
                  <button
                    key={scene.number}
                    type="button"
                    aria-label={`Scene ${scene.number}`}
                    className={i === sceneIndex ? 'is-active' : ''}
                    onClick={() => setSceneIndex(i)}
                  />
                ))}
              </div>
              <div className="tt-reader-pagination">
                <button
                  type="button"
                  disabled={sceneIndex === 0}
                  onClick={() => setSceneIndex((c) => Math.max(c - 1, 0))}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (sceneIndex === activeStory.scenes.length - 1) {
                      setShowComplete(true);
                    } else {
                      setSceneIndex((c) => Math.min(c + 1, activeStory.scenes.length - 1));
                    }
                  }}
                >
                  {sceneIndex === activeStory.scenes.length - 1 ? 'Finish & Rewards ★' : 'Next Scene →'}
                </button>
              </div>
            </footer>
          </section>
        </div>
        </TownPlayhousePortal>
      )}

      {/* Shared 85×85 Pause Card for Town Airwaves */}
      {cinemaPaused && activeStory && (
        <PauseCardModal
          title={activeStory.title}
          subtitle="Your Balcony VIP seat is held warm while you step away. Resume right at this scene or save your progress and exit."
          progressLabel={`Scene ${sceneIndex + 1} of ${activeStory.scenes.length}`}
          progressPercent={Math.round(((sceneIndex + 1) / activeStory.scenes.length) * 100)}
          detailLine={`Seat ${ticket.seat}, ${ticket.row} · Ticket ${ticket.code}`}
          onResume={() => setCinemaPaused(false)}
          onSaveAndExit={() => {
            setCinemaPaused(false);
            setActiveStoryId(null);
          }}
        />
      )}

      {/* Shared Completion + LP + 5-Star Feedback Modal */}
      {showComplete && activeStory && (
        <div className="tt-pause-backdrop" onClick={() => { setShowComplete(false); setActiveStoryId(null); }}>
          <div style={{ width: 'min(820px, 94vw)' }} onClick={(e) => e.stopPropagation()}>
            <ShowFeedbackCard
              itemId={activeStory.id}
              itemTitle={activeStory.title}
              endingTitle="CURTAIN CALL · SHOW COMPLETE!"
              endingSummary={`Splendid! You finished all ${activeStory.scenes.length} scenes of this ${activeStory.townName} episode from Seat ${ticket.seat}.`}
              accentColor="#16a34a"
              lpEarned={100}
              rewardCard={`${activeStory.townName} Airwaves Card`}
              treat="Sea-Salt Caramel Truffle"
              closeLabel="Return to Playhouse"
              onClose={() => {
                setShowComplete(false);
                setActiveStoryId(null);
              }}
            />
          </div>
        </div>
      )}
      {/* REAL EPISODE: Payment Confirm -> 15s Seat Prep -> 99.5dvh × 92vw 70/30 Cinema */}
      <TownPlayhouseTicketBooth
        open={realConfirm}
        episode={activeRealEp}
        balance={balance}
        onConfirm={confirmRealPayment}
        onClose={() => setRealConfirm(false)}
      />

      <TownPlayhouseSeatPrep
        open={realPrep}
        episode={activeRealEp}
        ticket={ticket}
        countdown={realCountdown}
        passLabel={passActive ? activePass.shortName : null}
        onSkip={() => { setRealPrep(false); setRealEpisodeOpen(true); }}
      />

      {realEpisodeOpen && (
        <TownPlayhouseEpisode
          episode={activeRealEp}
          ticket={ticket}
          initialScene={realStartScene}
          nextEpisode={REAL_EPISODES.find((ep) => ep.id !== activeRealEp?.id) || null}
          onWatchNext={(nextEp) => {
            setRealEpisodeOpen(false);
            window.setTimeout(() => launchRealEpisode(nextEp, 0), 80);
          }}
          onSaveProgress={(prog) => {
            setRealSaved(prog);
            try { window.localStorage.setItem('toffeetowns-tuesday-progress', JSON.stringify(prog)); } catch { /* ignore */ }
          }}
          onExit={() => setRealEpisodeOpen(false)}
        />
      )}

      <div style={{ maxWidth: 1280, margin: '36px auto 0', padding: '0 clamp(18px, 4vw, 36px)' }}>
        <ProductShowcaseBand productId="airwaves" />
      </div>
    </section>
  );
}
