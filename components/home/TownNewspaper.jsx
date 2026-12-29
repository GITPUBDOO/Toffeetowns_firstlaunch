'use client';
/* ============================================================
   TOFFEETOWNS · components/home/TownNewspaper.jsx
   Consistent 3-column broadsheet across Front Page AND ALL 5
   section tabs (Gossip, Politics, Trade, Transport, Health).
   - Powered by the Daily News Rotation & Mutation Engine
     (content/news-engine.js) — zero sub-pages!
   - Keeps Transport lively with boats, air balloons, trains & trams.
   - Live interactive poll + Traveller Name spotlight ribbon.
   ============================================================ */
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { getTownMoment, STORY_FILES } from '@/content/story-engine';
import { TOFFEETOWNS } from '@/content/toffeetowns';
import { formatToffeeDate } from '@/content/calendar';
import {
  getSectionEdition,
  getLastFourDaysEvents,
  SECTION_POLLS,
} from '@/content/news-engine';
import { buildRiddleSet } from '@/content/riddles-data';
import RiddleBox from '@/components/games/RiddleBox';
import LiveWorldWire from '@/components/common/LiveWorldWire';

const SECTION_LABELS = {
  gossip: 'Gossip',
  politics: 'Politics',
  trade: 'Trade',
  transport: 'Transport',
  health: 'Health',
};

const NEWS_TABS = [
  { id: 'front', label: 'Front Page' },
  ...STORY_FILES.map((f) => ({ id: f.id, label: SECTION_LABELS[f.id] || f.label })),
  { id: 'riddles', label: 'Daily Riddle' },
];

const DEFAULT_VOICES = [
  { name: 'Toby Crumbwell', note: 'That air balloon drop right onto the bakery awning made my whole morning!', tag: 'BALLOON' },
  { name: 'Nora Kettleby', note: 'Voted in today’s poll — give the harbour gulls tiny brass hats already.', tag: 'POLL' },
];

const NAME_KEY = 'toffeetowns-reader-name';
const POLL_PREFIX = 'toffeetowns-poll-';
const VOICES_KEY = 'toffeetowns-newspaper-voices';

function flashRead(text, maxWords = 85) {
  const words = String(text || '').trim().split(/\s+/);
  if (words.length <= maxWords) return text;
  return `${words.slice(0, maxWords).join(' ')}…`;
}

export default function TownNewspaper() {
  const [townId, setTownId] = useState('caramel-cove');
  const [sectionId, setSectionId] = useState('front');
  const [today, setToday] = useState(() => new Date());

  const [readerName, setReaderName] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [votes, setVotes] = useState({});
  const [opinionInput, setOpinionInput] = useState('');
  const [voices, setVoices] = useState(DEFAULT_VOICES);

  useEffect(() => {
    const refreshEdition = () => setToday(new Date());
    const timer = window.setInterval(refreshEdition, 30_000);
    window.addEventListener('pageshow', refreshEdition);
    document.addEventListener('visibilitychange', refreshEdition);
    refreshEdition();
    try {
      const savedName = window.localStorage.getItem(NAME_KEY) || '';
      if (savedName) {
        setReaderName(savedName);
        setNameInput(savedName);
      }
      const loadedVotes = {};
      ['gossip', 'politics', 'trade', 'transport', 'health'].forEach((k) => {
        const v = window.localStorage.getItem(POLL_PREFIX + k);
        if (v) loadedVotes[k] = v;
      });
      setVotes(loadedVotes);
      const savedVoices = JSON.parse(window.localStorage.getItem(VOICES_KEY) || 'null');
      if (Array.isArray(savedVoices) && savedVoices.length) setVoices(savedVoices);
    } catch {
      /* ignore corrupt storage */
    }
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pageshow', refreshEdition);
      document.removeEventListener('visibilitychange', refreshEdition);
    };
  }, []);

  const town = TOFFEETOWNS.find((t) => t.id === townId) || TOFFEETOWNS[0];
  const dateLabel = formatToffeeDate(today, { includeWeekday: true });
  const riddles = useMemo(
    () =>
      buildRiddleSet({
        townId: town.id,
        townName: town.name,
        treat: town.treat,
        landmark: town.landmark || `${town.name}’s square clocktower`,
        event: `${dateLabel} market edition`,
      }),
    [town.id, town.name, town.treat, town.landmark, dateLabel]
  );

  const activeKey = sectionId === 'front' ? 'gossip' : sectionId === 'riddles' ? 'gossip' : sectionId;
  const activePoll = SECTION_POLLS[activeKey] || SECTION_POLLS.gossip;
  const myVote = votes[activeKey] || '';

  const allMoments = useMemo(() => Array.from({ length: 24 }, (_, h) => getTownMoment(h)), []);
  const wireItems = allMoments.slice(0, 5);

  const todayEvents = useMemo(
    () => getLastFourDaysEvents(today).filter((e) => e.dayOffset === 0),
    [today]
  );
  const editionBeats = useMemo(() => getSectionEdition(activeKey, today), [activeKey, today]);

  // Single live source of truth:
  // - Front Page leads with today's #1 live event (same story expanded into 2–3 scenes in Town Anecdotes)
  // - Section tabs lead with today's rotated/generated lead beat for that section
  const leadDispatch = useMemo(() => {
    if (sectionId === 'front') {
      const ev = todayEvents[0] || null;
      if (ev) {
        return {
          kicker: `TODAY’S LIVE DISPATCH · ${ev.townName.toUpperCase()}`,
          badge: `${ev.source.toUpperCase()} · SYNCED WITH ANECDOTES`,
          title: ev.title,
          img: ev.image,
          isPortrait: Boolean(ev.isPortrait),
          copy: flashRead(ev.summary, 80),
          byline: `By Gazette Desk · ${ev.dateKey} · Who: ${ev.actorName || ev.townName}`,
          href: `/town-anecdotes?event=${ev.id}`,
          cta: 'Read Full 3:2 Story →',
          ctaClass: 'is-anecdotes',
        };
      }
    }
    const topBeat = editionBeats[0];
    if (topBeat) {
      return {
        kicker: topBeat.product,
        badge: `${topBeat.badge} · UNDER 100 WORDS`,
        title: topBeat.title,
        img: topBeat.img,
        isPortrait: Boolean(topBeat.isPortrait),
        copy: flashRead(`${topBeat.text} ${topBeat.angle}`, 80),
        byline: `By Gazette Desk · ${topBeat.townTag || town.name} · ${topBeat.dateKey}`,
        href: topBeat.href,
        cta: 'Open Full Story →',
        ctaClass: topBeat.productClass || 'is-airwaves',
      };
    }
    return {
      kicker: `GAZETTE DESK · ${town.name.toUpperCase()}`,
      badge: 'FRESH TODAY',
      title: `${town.name} Morning Bulletin`,
      img: town.image,
      isPortrait: false,
      copy: `Fresh morning dispatch from ${town.name}.`,
      byline: `By Gazette Desk · ${town.name}`,
      href: '/town-anecdotes',
      cta: 'Read 2–3 Scene Anecdote →',
      ctaClass: 'is-anecdotes',
    };
  }, [sectionId, todayEvents, editionBeats, town.name, town.image]);

  const gridBeats = useMemo(() => {
    if (sectionId === 'front') {
      // Show today's remaining live events first, then top rotated beats so Front Page feels completely alive today
      const extraToday = todayEvents.slice(1).map((ev) => ({
        id: ev.id,
        beat: ev.source.toUpperCase(),
        title: ev.title,
        product: `TODAY · ${ev.domain.toUpperCase()}`,
        productClass: ev.domain === 'politics' ? 'is-faction' : 'is-anecdotes',
        href: ev.href || '/town-anecdotes',
        img: ev.image,
        isPortrait: Boolean(ev.isPortrait),
        badge: 'FRESH TODAY',
        text: ev.summary,
        angle: `Expanded into 2–3 illustrated scenes inside Things Happening Every Day.`,
      }));
      return [...extraToday, ...editionBeats.slice(0, 1)].slice(0, 4);
    }
    return editionBeats.slice(1, 5);
  }, [sectionId, todayEvents, editionBeats]);

  const totalVotes = activePoll.options.reduce(
    (sum, o) => sum + o.base + (myVote === o.id ? 1 : 0),
    0
  );
  const votedLabel = activePoll.options.find((o) => o.id === myVote)?.label || '';

  const saveName = (raw) => {
    const clean = (raw || nameInput).trim().slice(0, 28);
    if (!clean) return;
    setReaderName(clean);
    window.localStorage.setItem(NAME_KEY, clean);
  };

  const castVote = (optId) => {
    setVotes((cur) => ({ ...cur, [activeKey]: optId }));
    window.localStorage.setItem(POLL_PREFIX + activeKey, optId);
    if (nameInput.trim() && !readerName) saveName(nameInput);
  };

  const submitOpinion = (e) => {
    e.preventDefault();
    const text = opinionInput.trim();
    if (!text) return;
    const author = (nameInput.trim() || readerName || 'Visiting Traveller').slice(0, 28);
    if (!readerName && nameInput.trim()) saveName(nameInput);
    const tag = activeKey.toUpperCase();
    const next = [{ name: author, note: text, tag, isYou: true }, ...voices].slice(0, 6);
    setVoices(next);
    window.localStorage.setItem(VOICES_KEY, JSON.stringify(next));
    setOpinionInput('');
  };

  return (
    <section className="cd-wrap" aria-label="The Chocolate Daily broadsheet">
      <LiveWorldWire />
      <div className="cd-paper">
        {/* Masthead */}
        <header className="cd-masthead">
          <div className="cd-ears">
            <span className="cd-ear">
              <strong>FLASH-READ EDITION</strong>
              <small>Every brief under 100 words</small>
            </span>
            <label className="cd-town-ear">
              <span>TOWN EDITION</span>
              <select
                className="tt-styled-select"
                value={townId}
                onChange={(e) => {
                  setTownId(e.target.value);
                }}
              >
                {TOFFEETOWNS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}{t.id === 'caramel-cove' ? ' (LIVE)' : ''}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <h2 className="cd-logo">The Chocolate Daily</h2>
          <p className="cd-motto">
            “All the Whispers, Boats, Balloons, Trains, Politics &amp; Health Worth Knowing”
          </p>

          <div className="cd-dateline">
            <span>VOL. 104 · NO. {today.getDate() + 12}</span>
            <span>✦</span>
            <span>{dateLabel.toUpperCase()}</span>
            <span>✦</span>
            <span>{town.name.toUpperCase()} EDITION</span>
          </div>
        </header>

        {/* Live Reader Recognition Spotlight */}
        {(readerName || myVote) && (
          <div className="cd-recognition-banner" role="status">
            <span>✦ PRESS DESK SPOTLIGHT:</span>{' '}
            <strong>{readerName || 'A fellow Traveller'}</strong>{' '}
            {myVote
              ? `also participated in today’s ${SECTION_LABELS[activeKey]} poll and voted “${votedLabel}”!`
              : `is reading today’s ${town.name} edition!`}
          </div>
        )}

        {/* Section Tabs */}
        <nav className="cd-tabs" aria-label="Newspaper sections">
          {NEWS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={sectionId === tab.id ? 'is-active' : ''}
              onClick={() => {
                setSectionId(tab.id);
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* IDENTICAL 3-COLUMN BROADSHEET FOR FRONT PAGE + ALL 5 SECTIONS */}
        {sectionId !== 'riddles' ? (
          <div className="cd-3col-grid">
            {/* LEFT COLUMN: Section Poll + Analysis + Opinion Form */}
            <aside className="cd-left-col" aria-label="Poll and opinion">
              <div className="cd-box">
                <h3 className="cd-side-head">
                  {sectionId === 'front' ? 'Today’s Town Poll' : `${SECTION_LABELS[activeKey]} Poll`}
                </h3>
                <p className="cd-poll-q">{activePoll.question}</p>

                <label className="cd-name-field">
                  <span>Your Traveller Name</span>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    onBlur={() => nameInput.trim() && saveName(nameInput)}
                    placeholder="e.g. Toby or Nora"
                    maxLength={28}
                  />
                </label>

                <div className="cd-poll-options">
                  {activePoll.options.map((opt) => {
                    const count = opt.base + (myVote === opt.id ? 1 : 0);
                    const pct = Math.round((count / totalVotes) * 100);
                    const active = myVote === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`cd-poll-btn${active ? ' is-active' : ''}`}
                        onClick={() => castVote(opt.id)}
                      >
                        <div className="cd-poll-btn-top">
                          <span>{active ? '✓ ' : ''}{opt.label}</span>
                          <b>{pct}%</b>
                        </div>
                        <div className="cd-poll-bar">
                          <span style={{ width: `${pct}%` }} />
                        </div>
                      </button>
                    );
                  })}
                </div>
                <small className="cd-poll-total">{totalVotes} Commonwealth votes tallied</small>
              </div>

              <div className="cd-box">
                <h3 className="cd-side-head">Press Desk Analysis</h3>
                <p className="cd-analysis-text">
                  Our daily rotation engine refreshes every morning with mutated follow-ups across{' '}
                  <strong>{town.name}</strong> and neighbour routes—boats, balloons, trams, and
                  bakeries all running cheerful today!
                </p>
              </div>

              <form className="cd-box cd-opinion-form" onSubmit={submitOpinion}>
                <h3 className="cd-side-head">Print Your Opinion</h3>
                <textarea
                  value={opinionInput}
                  onChange={(e) => setOpinionInput(e.target.value)}
                  placeholder="Share a quick thought for today’s paper…"
                  rows={3}
                  maxLength={180}
                />
                <button type="submit" className="cd-cta is-airwaves" disabled={!opinionInput.trim()}>
                  Publish in Today’s Paper
                </button>
              </form>
            </aside>

            {/* CENTER COLUMN: Lead Story + 2×2 Rotating Sub-Beats (Always Full Height!) */}
            <div className="cd-main-col">
              <article className="cd-lead">
                <div className="cd-tag-row">
                  <span className={`cd-prod-tag ${leadDispatch.ctaClass}`}>
                    {leadDispatch.kicker}
                  </span>
                  <span className="cd-word-cap">
                    {leadDispatch.badge}
                  </span>
                </div>
                <h3>{leadDispatch.title}</h3>
                <div className="cd-lead-grid">
                  <div className="cd-lead-img">
                    <img
                      src={leadDispatch.img}
                      alt={leadDispatch.title}
                      className={leadDispatch.isPortrait ? 'is-portrait' : ''}
                    />
                  </div>
                  <div className="cd-lead-copy">
                    <p>{leadDispatch.copy}</p>
                    <div className="cd-byline">{leadDispatch.byline}</div>
                    <Link
                      href={leadDispatch.href}
                      className={`cd-cta ${leadDispatch.ctaClass}`}
                    >
                      {leadDispatch.cta}
                    </Link>
                  </div>
                </div>
              </article>

              {/* 4 Rotating Sub-Beat Flash Cards (Boat, Balloon, Train, Tram, etc.) */}
              <div className="cd-brief-grid">
                {gridBeats.map((item) => (
                  <article className="cd-brief" key={item.id}>
                    <div className="cd-tag-row" style={{ marginBottom: 2 }}>
                      <span className={`cd-prod-tag ${item.productClass}`}>{item.product}</span>
                      <span className="cd-word-cap">{item.badge}</span>
                    </div>
                    <h4>{item.title}</h4>
                    <div className="cd-brief-img">
                      <img
                        src={item.img}
                        alt={item.title}
                        className={item.isPortrait ? 'is-portrait' : ''}
                        loading="lazy"
                      />
                    </div>
                    <p>{flashRead(`${item.text} ${item.angle}`, 56)}</p>
                    <Link href={item.href} className="cd-link">
                      {item.beat} · Explore →
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Community Voices + Commonwealth Wire */}
            <aside className="cd-sidebar" aria-label="Voices and flash wire">
              <div className="cd-box">
                <h3 className="cd-side-head">Community Voices</h3>
                <ul className="cd-voices-list">
                  {voices.map((v, i) => (
                    <li key={`${v.name}-${i}`} className={v.isYou ? 'is-you' : ''}>
                      <div className="cd-voice-top">
                        <strong>{v.name}</strong>
                        <span>{v.tag}</span>
                      </div>
                      <p>“{v.note}”</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cd-box">
                <h3 className="cd-side-head">Commonwealth Wire</h3>
                <ul className="cd-wire-list">
                  {wireItems.map((m) => (
                    <li key={m.id}>
                      <small>{String(m.hour).padStart(2, '0')}:00 · {m.townName}</small>
                      <strong>{m.title}</strong>
                      <Link href={`/town-center?townId=${m.townId}&hour=${m.hour}`}>
                        Flash detail →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        ) : (
          /* 6 DATA-DRIVEN DAILY RIDDLES — REUSABLE RiddleBox COMPONENT */
          <RiddleBox
            riddles={riddles}
            storageKey="toffeetowns-riddle-attempts"
            dailyLock
            showClue
            readerName={readerName || 'Traveller'}
            kicker={`MORNING GAZETTE PUZZLES · ${town.name.toUpperCase()}`}
          />
        )}
      </div>
    </section>
  );
}
