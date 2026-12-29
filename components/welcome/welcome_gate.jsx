'use client';
/* ============================================================
   TOFFEETOWNS · components/welcome/welcome_gate.jsx
   Exact TOFFEETOWNS_FUN LoginPage + WelcomeShow aesthetic:
   - NO header · NO footer (92vw × 96vh container)
   - High-contrast dark-slate glass with crisp white/colored text
   - Explicit -webkit-autofill fix (zero ugly grey inputs!)
   - Real Firebase Auth sign-in & dedicated Registration inner view
   - Adaptive First-Time Drop-Cap Letter vs. Returning Daily Wire
   ============================================================ */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInCitizen, registerCitizen, resetCitizenPassword, syncCitizenProfile } from '@/lib/firebase-auth';
import StorybookVine from '@/components/common/storybook_vine';
import { useUserStore } from '@/store/useUserStore';
import CocoaCoin3D from '@/components/common/CocoaCoin3D';
import { formatToffeeDate } from '@/content/calendar';
import {
  getDailyAnecdoteFromEngine,
  getDailyCrossTownIncident,
  getDailyFactionBriefFromEngine,
  getLastFourDaysEvents,
} from '@/content/news-engine';
import { LITTLE_WONDERS } from '@/content/little-wonders';

function getDispatchEditionTitle(date) {
  const hr = date.getHours();
  if (hr >= 5 && hr < 12) return 'Daily Morning Dispatch';
  if (hr >= 12 && hr < 17) return 'Daily Afternoon Bulletin';
  return 'Daily Evening Chronicle';
}

const FLASH_ACCENTS = ['#34d399', '#fde047', '#60a5fa', '#f472b6', '#fb923c'];

const WELCOME_SEEN_KEY = 'toffeetowns-welcome-seen-v1';

const FIRST_TIME_DECREE = [
  'We’ve been expecting you... Word of your arrival reached us before the morning tram did.',
  'Our border squirrels spotted you carrying a suitcase of big dreams (and hopefully, cookies!).',
  'Welcome to the Commonwealth of ChocoBrook — a realistic early-modern civilisation powered by master craftsmanship and clean energy, not primitive medieval fantasy.',
  'Here, laughter drifts through the markets on the scent of warm cocoa. Hydro-electric trams chime along brass-capped timber rails, canvas-and-timber mail planes soar on clear seed-spirit, and warm electric harbour bulbs guide you home at dusk.',
  'Ready to jump in? Step into Caramel Cove or Cocoa Canyon, tune into Town Airwaves, and discover a living town packed with cheeky mysteries!',
  'Don’t get too comfy in that hammock! There’s plenty of neighbourhood drama to solve between the Bosses and the Rebels—all about space, sunlight, and footsteps.',
  'Get ready to meet unforgettable characters like Pipkin, Bella, Milo, Tiya, and the whole town starcast you’ll adore!',
  'Keep your Passport handy to log your presence, collect colourful stamps, and unlock prestigious badges as you explore.',
  'Use Cocoa Coins across Town Airwaves, Town Duos, Town Faction, and Town Twist—every choice adds a bright page to tomorrow’s headlines!',
  'Grab a warm cup of cocoa, check The Chocolate Daily, and let’s begin your journey across ChocoBrook!',
];

const DISCOVERIES = [
  'If you stand near Banoffee Valley’s Great Windmill at sunrise, the turning sails hum a soft lullaby over the orchard terraces.',
  'The arched stone bridges of Caramel Cove reflect golden lantern light across calm turquoise canals—turning every evening stroll into a postcard!',
  'At Caramel Cove Harbour, electric signal beacons blink twice to greet every early canal barge rolling past Lock Two.',
  'Deep inside Cocoa Canyon’s terraced orchards, roasting vents blow warm chocolate-scented wisps across the morning breeze.',
];

const TRAVELLER_LOGS = [
  'Always keep a spare piece of toffee handy; the squirrels of Flower Meadow are fierce, sweet-toothed negotiators!',
  'Never make eye contact with a dockside duck wearing an explorer hat—you might accidentally start a parade!',
  'In Caramel Cove, canal boat skippers know every shortcut behind the bakery garden better than the town map.',
  'If Milo Spark picks up static on his analog radio in Cocoa Canyon, hold your breath—a story is about to begin!',
];

function WhiteFlowerSprig({ className = '' }) {
  return (
    <svg className={`tf-wl-flower ${className}`} viewBox="0 0 110 92" fill="none" aria-hidden="true">
      <path d="M12 80 C34 62, 62 44, 98 14" stroke="rgba(255,255,255,0.72)" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 58 C28 45, 22 35, 12 32 C17 45, 26 54, 40 58 Z" fill="rgba(255,255,255,0.38)" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
      <path d="M62 44 C70 57, 81 64, 92 63 C83 51, 73 45, 62 44 Z" fill="rgba(255,255,255,0.32)" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
      <g transform="translate(66 30)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse key={a} rx="4.8" ry="11" fill="rgba(255,255,255,0.92)" transform={`rotate(${a}) translate(0 -12)`} />
        ))}
        <circle r="6" fill="#fde047" />
      </g>
      <g transform="translate(28 60) scale(0.58)">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} rx="4.6" ry="10" fill="rgba(255,255,255,0.85)" transform={`rotate(${a}) translate(0 -10.5)`} />
        ))}
        <circle r="5" fill="#fde047" />
      </g>
    </svg>
  );
}

export default function WelcomeGate() {
  const router = useRouter();
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const setFirebaseUser = useUserStore((s) => s.setFirebaseUser);

  const [step, setStep] = useState('login'); // 'login' | 'register' | 'letter' | 'voucher'
  const [isReturning, setIsReturning] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [starterTown, setStarterTown] = useState('caramel-cove');
  const [readerGroup, setReaderGroup] = useState('family');
  const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [now, setNow] = useState(() => new Date());
  const loginFormRef = useRef(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 30000);
    document.body.dataset.hideChrome = '1';
    try {
      const seen = window.localStorage.getItem(WELCOME_SEEN_KEY) === '1';
      setIsReturning(seen);
      if (isRegistered) setStep('letter');
    } catch { /* ignore */ }
    return () => {
      clearInterval(timer);
      delete document.body.dataset.hideChrome;
    };
  }, [isRegistered]);

  const quotes = useMemo(() => {
    const idx = now.getDate() % DISCOVERIES.length;
    return {
      discovery: DISCOVERIES[idx],
      log: TRAVELLER_LOGS[(idx + 1) % TRAVELLER_LOGS.length],
    };
  }, [now]);

  const flashDossier = useMemo(() => {
    const anecdote = getDailyAnecdoteFromEngine(now);
    const cross = getDailyCrossTownIncident(now);
    const faction = getDailyFactionBriefFromEngine(now);
    const recent = getLastFourDaysEvents(now);

    const wonder = LITTLE_WONDERS[now.getDate() % LITTLE_WONDERS.length];

    const candidates = [
      {
        id: anecdote.id,
        townName: anecdote.townName,
        tag: 'Street Update',
        title: anecdote.title,
        text: anecdote.summary,
      },
      {
        id: faction.id,
        townName: faction.townName,
        tag: 'Town Council',
        title: faction.title,
        text: faction.storyHook,
      },
      {
        id: cross.id,
        townName: 'Caramel Cove ↔ Cocoa Canyon',
        tag: 'Cross-Town Wire',
        title: cross.headline,
        text: cross.text,
      },
      ...recent.map((ev) => ({
        id: ev.id,
        townName: ev.townName,
        tag: ev.source || 'Daily Bulletin',
        title: ev.title,
        text: ev.summary,
      })),
      ...(wonder
        ? [{
            id: wonder.id,
            townName: wonder.townName,
            tag: `Little Wonder · ${wonder.kind}`,
            title: wonder.title,
            text: wonder.blurb,
          }]
        : []),
    ];

    const picked = [];
    const usedIds = new Set();
    const usedTitles = new Set();
    const usedTowns = new Set();

    // First pass: prefer 5 distinct titles & distinct towns/categories
    for (const item of candidates) {
      if (picked.length >= 5) break;
      const townKey = String(item.townName || '').toLowerCase();
      const titleKey = String(item.title || '').trim().toLowerCase();
      if (usedIds.has(item.id) || usedTitles.has(titleKey) || usedTowns.has(townKey)) continue;
      usedIds.add(item.id);
      usedTitles.add(titleKey);
      usedTowns.add(townKey);
      picked.push(item);
    }
    // Safety fill: still strictly deduplicate by title so updates NEVER repeat!
    for (const item of candidates) {
      if (picked.length >= 5) break;
      const titleKey = String(item.title || '').trim().toLowerCase();
      if (usedIds.has(item.id) || usedTitles.has(titleKey)) continue;
      usedIds.add(item.id);
      usedTitles.add(titleKey);
      picked.push(item);
    }

    return picked.map((item, idx) => ({
      ...item,
      num: String(idx + 1).padStart(2, '0'),
      color: FLASH_ACCENTS[idx % FLASH_ACCENTS.length],
    }));
  }, [now]);

  const markSeenAndGo = (href) => {
    try { window.localStorage.setItem(WELCOME_SEEN_KEY, '1'); } catch { /* ignore */ }
    router.push(href);
  };

  const readLoginFields = () => {
    const form = loginFormRef.current;
    const domEmail = form?.elements?.email?.value || '';
    const domPw = form?.elements?.password?.value || '';
    return {
      valEmail: (email || domEmail).trim(),
      valPassword: password || domPw,
    };
  };

  const handleForgotPassword = async () => {
    const { valEmail } = readLoginFields();
    setErrorMsg('');
    setInfoMsg('');
    setBusy(true);
    const res = await resetCitizenPassword(valEmail);
    setBusy(false);
    if (!res.ok) setErrorMsg(res.error);
    else setInfoMsg(res.message);
  };

  const handleLogin = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    const { valEmail, valPassword } = readLoginFields();
    setErrorMsg('');
    setInfoMsg('');
    if (!valEmail || !valPassword) {
      setErrorMsg('Please enter both your email address and password to log in.');
      return;
    }
    setBusy(true);
    const res = await signInCitizen({ email: valEmail, password: valPassword });
    setBusy(false);
    if (!res.ok) {
      setErrorMsg(res.error || 'Could not sign in right now. Please try again.');
      return;
    }
    setEmail(valEmail);
    setPassword(valPassword);
    setFirebaseUser(res.user);
    setStep('letter');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg('Please enter your Traveller name (at least 2 letters).');
      return;
    }
    setBusy(true);
    const res = await registerCitizen({ name, email, password });
    if (!res.ok) {
      setBusy(false);
      setErrorMsg(res.error || 'Could not register right now. Please try again.');
      return;
    }
    await syncCitizenProfile(res.user.uid, {
      starterTown,
      readerGroup,
      welcomeSeen: false,
    });
    setBusy(false);
    setFirebaseUser(res.user);
    setIsReturning(false);
    setStep('letter');
  };

  const displayName = userName || name || 'Traveller';

  return (
    <main className="tf-wl-bg">
      {/* Signature colourful hand-drawn vine borders along left & right edges */}
      <div className="tf-wl-floral-edge is-left" aria-hidden="true">
        <StorybookVine />
      </div>
      <div className="tf-wl-floral-edge is-right" aria-hidden="true">
        <StorybookVine />
      </div>
      <div className="tf-wl-shell">
        {step === 'login' && (
          <div className="tf-wl-split">
            {/* LEFT SIDE: Exact TOFFEETOWNS_FUN Brand Narrative */}
            <section className="tf-wl-left">
              <div className="tf-wl-eyebrow">NOT MEDIEVAL, NOT VICTORIAN, NOT 1900s. IT’S CONFECTION YEAR 801, CHOCOLATE ERA.</div>
              <h1 className="tf-wl-h1">
                <span className="tf-em">Welcome to</span>
                <span className="tf-yl">Toffee Towns</span>
              </h1>

              <div className="tf-wl-narrative">
                <p>
                  Step into a <b className="tf-cy">realistic early-modern civilisation</b> built on{' '}
                  <b>master craftsmanship and clean energy</b> — not primitive medieval fantasy.
                  Here, timber-and-brass hydro trams chime beside shimmering canals, analog radios
                  hum across sandstone ridges, and canvas mail planes soar on pure seed-spirit.
                </p>
                <p>
                  Here, <b className="tf-pk">ducks wear explorer hats</b>, neighbours debate warmly
                  over missing muffins and tram shadows, and fearless <b className="tf-or">Hero Duos</b>{' '}
                  chase clever mysteries across <b>Caramel Cove</b>, <b>Cocoa Canyon</b>, and new
                  towns arriving all the time.
                </p>
                <p>
                  Thoughtfully crafted as a <b style={{ color: '#34d399' }}>safe, ad-free haven</b>{' '}
                  for children, teens, and families alike—zero pop-up ads, zero harsh words, and
                  zero scary surprises. Just <b style={{ color: '#fde047' }}>warm laughs, gentle
                    mysteries, and joyful reading</b> every time you visit!
                </p>
              </div>

              <div className="tf-wl-motto">
                Visit every town · Follow every story · Share every laugh.
              </div>
            </section>

            {/* RIGHT SIDE: Exact TOFFEETOWNS_FUN Login Card */}
            <section className="tf-wl-right">
              <div className="tf-wl-formbox">
                <div className="tf-wl-logo-frame">
                  <img
                    src="/images/brand/toffeetowns-logo.webp?v=2"
                    alt="ToffeeTowns — Little Towns, Big Laughs"
                  />
                </div>

                <div className="tf-wl-poetic">
                  <span className="is-top">Kettle’s On. Stories Are Ready!</span>
                  <span className="is-bot">Step Inside — The Tram’s Waiting!</span>
                </div>

                <h2 className="tf-wl-h2">TRAVELLER LOGIN</h2>

                {errorMsg && <div className="tf-wl-err" role="alert">{errorMsg}</div>}
                {infoMsg && (
                  <div
                    role="status"
                    style={{
                      padding: '8px 11px',
                      borderRadius: 10,
                      background: 'rgba(16, 185, 129, 0.2)',
                      border: '1px solid #34d399',
                      color: '#d1fae5',
                      fontSize: 12,
                      textAlign: 'center',
                    }}
                  >
                    {infoMsg}
                  </div>
                )}

                <form ref={loginFormRef} onSubmit={handleLogin} className="tf-wl-form">
                  <div className="tf-wl-field">
                    <label htmlFor="tf-login-email">Email Address</label>
                    <input
                      id="tf-login-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. dev@toffeetowns.fun"
                      autoComplete="email"
                      required
                    />
                  </div>
                  <div className="tf-wl-field">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label htmlFor="tf-login-pw">Password</label>
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        disabled={busy}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          color: '#fde047',
                          fontSize: 11,
                          fontWeight: 700,
                          textDecoration: 'underline',
                          cursor: 'pointer',
                        }}
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <input
                        id="tf-login-pw"
                        name="password"
                        type={showPw ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        style={{ width: '100%', paddingRight: 42 }}
                        required
                      />
                      <button
                        type="button"
                        aria-label={showPw ? 'Hide password' : 'Show password'}
                        title={showPw ? 'Hide password' : 'Show password'}
                        onClick={() => setShowPw((v) => !v)}
                        style={{
                          position: 'absolute',
                          right: 8,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          color: showPw ? '#fde047' : '#93c5fd',
                          cursor: 'pointer',
                          padding: 4,
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                      >
                        {showPw ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <button
                      type="submit"
                      className="tf-wl-btn is-green"
                      disabled={busy}
                      style={{ margin: 0 }}
                    >
                      {busy ? 'Signing in...' : '🔑 Login'}
                    </button>
                    <button
                      type="button"
                      className="tf-wl-btn"
                      disabled={busy}
                      style={{
                        margin: 0,
                        background: 'linear-gradient(135deg, #facc15 0%, #f59e0b 100%)',
                        color: '#1e1b18',
                        border: '1.5px solid #fef08a',
                        boxShadow: '0 8px 20px rgba(245, 158, 11, 0.28)',
                      }}
                      onClick={() => {
                        setErrorMsg('');
                        setInfoMsg('');
                        setStep('register');
                      }}
                    >
                      ✨ Register
                    </button>
                  </div>
                  <Link
                    href="/"
                    className="tf-wl-btn is-blue"
                    onClick={() => {
                      try { window.localStorage.setItem('toffeetowns-enter-seen-v1', '1'); } catch { /* ignore */ }
                    }}
                  >
                    🧭 Free Roam →
                  </Link>
                  <p className="tf-wl-guest-note">
                    Guests roam free anytime — <b>register free</b> to claim welcome Cocoa Coins &amp; save progress.
                  </p>
                </form>
              </div>
            </section>
          </div>
        )}

        {step === 'register' && (
          <div
            className="tf-wl-reg"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              height: '100%',
              minHeight: 0,
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            {/* Header: Eyebrow + Back to Login pinned top-right, Single-Line Heading, Full-Width Desc */}
            <div
              style={{
                flexShrink: 0,
                paddingBottom: 12,
                borderBottom: '1px solid rgba(250, 204, 21, 0.22)',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <div className="tf-wl-eyebrow" style={{ margin: 0 }}>
                  NOT MEDIEVAL, NOT VICTORIAN, NOT 1900s. IT’S CONFECTION YEAR 801, CHOCOLATE ERA.
                </div>
                <button
                  type="button"
                  className="tf-wl-btn is-blue"
                  style={{ width: 'auto', height: 38, padding: '0 20px', flexShrink: 0, fontSize: 13 }}
                  onClick={() => {
                    setErrorMsg('');
                    setStep('login');
                  }}
                >
                  ← Back to Login
                </button>
              </div>
              <h2
                className="tf-wl-h2"
                style={{
                  textAlign: 'left',
                  margin: 0,
                  display: 'inline-flex',
                  flexDirection: 'row',
                  alignItems: 'baseline',
                  gap: 10,
                  whiteSpace: 'nowrap',
                  lineHeight: 1.05,
                }}
              >
                <span style={{ display: 'inline' }}>CREATE NEW</span>
                <span className="tf-yl" style={{ display: 'inline' }}>PASSPORT</span>
              </h2>
              <p style={{ margin: '2px 0 0', width: '100%', fontSize: 13.5, lineHeight: 1.45, color: '#cbd5e1' }}>
                Welcome to ToffeeTowns — a sunlit world of warm cocoa, clever neighbours, and cheerful chaos. Settle into your cottage, wander the lanes, read daily stories, earn badges, and overtake the Town Leaders.
              </p>
            </div>

            {errorMsg && <div className="tf-wl-err" role="alert" style={{ flexShrink: 0 }}>{errorMsg}</div>}

            <div
              style={{
                flex: 1,
                minHeight: 0,
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1.08fr) minmax(0, 0.92fr)',
                gap: 20,
                alignItems: 'stretch',
                paddingBottom: 6,
              }}
            >
              {/* LEFT PANE: Bounded 3:2 Welcome Poster Frame (ZERO text on image!) */}
              <div
                style={{
                  minHeight: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  padding: 12,
                  borderRadius: 20,
                  background: 'rgba(7, 14, 29, 0.72)',
                  border: '1.5px solid rgba(250, 204, 21, 0.48)',
                  boxShadow: '0 14px 34px rgba(0, 0, 0, 0.45)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    borderRadius: 14,
                    overflow: 'hidden',
                    border: '1.5px solid rgba(250, 204, 21, 0.45)',
                    background: 'linear-gradient(135deg, #102446 0%, #0b172e 100%)',
                  }}
                >
                  <img
                    src="/images/brand/toffeetowns-registerpage.webp"
                    alt="ToffeeTowns characters welcoming you"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      display: 'block',
                    }}
                  />
                </div>

                <div style={{ flexShrink: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                  {[
                    { icon: '🛡️', label: 'Safe & Ad-Free' },
                    { icon: '🚫', label: 'Zero Pop-Ups' },
                    { icon: '✨', label: 'ToffeeTowns World' },
                  ].map((pill) => (
                    <div
                      key={pill.label}
                      style={{
                        padding: '7px 8px',
                        borderRadius: 10,
                        textAlign: 'center',
                        fontSize: 11,
                        fontWeight: 700,
                        color: '#fde68a',
                        background: 'rgba(13, 25, 48, 0.9)',
                        border: '1px solid rgba(250, 204, 21, 0.28)',
                      }}
                    >
                      {pill.icon} {pill.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT PANE: Bounded Registration Form (visible border on all 4 sides!) */}
              <form
                onSubmit={handleRegister}
                style={{
                  minHeight: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '18px 20px',
                  borderRadius: 20,
                  background: 'rgba(7, 14, 29, 0.72)',
                  border: '1.5px solid rgba(250, 204, 21, 0.48)',
                  boxShadow: '0 14px 34px rgba(0, 0, 0, 0.45)',
                  overflowY: 'auto',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                  <div className="tf-wl-field">
                    <label htmlFor="tf-reg-name">Hero / Traveller Name</label>
                    <input
                      id="tf-reg-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Captain Giggles"
                      required
                    />
                  </div>

                  <div className="tf-wl-field">
                    <label htmlFor="tf-reg-email">Email Address</label>
                    <input
                      id="tf-reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div className="tf-wl-field">
                    <label htmlFor="tf-reg-pw">Password (min 6 chars)</label>
                    <div style={{ position: 'relative' }}>
                      <input
                        id="tf-reg-pw"
                        type={showPw ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a password"
                        style={{ width: '100%', paddingRight: 42 }}
                        required
                      />
                      <button
                        type="button"
                        aria-label={showPw ? 'Hide password' : 'Show password'}
                        onClick={() => setShowPw((v) => !v)}
                        style={{
                          position: 'absolute',
                          right: 8,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          color: showPw ? '#fde047' : '#93c5fd',
                          cursor: 'pointer',
                          padding: 4,
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                      >
                        {showPw ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="tf-wl-field">
                    <label htmlFor="tf-reg-group">Who Is Reading?</label>
                    <select id="tf-reg-group" value={readerGroup} onChange={(e) => setReaderGroup(e.target.value)}>
                      <option value="family">Family Reading Together</option>
                      <option value="kid">Young Explorer (6–10)</option>
                      <option value="teen">Tween / Teen Reader (11–16)</option>
                      <option value="adult">Parent / Adult Story Lover</option>
                      <option value="educator">Teacher / Storyteller</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="tf-wl-btn is-green" style={{ flexShrink: 0, marginTop: 4 }} disabled={busy}>
                  {busy ? 'Creating Passport...' : '✨ Claim My Passport →'}
                </button>
              </form>
            </div>
          </div>
        )}

        {step === 'letter' && (
          <div className="tf-wl-letter">
            <header className="tf-wl-letter-head">
              <div>
                <div className="tf-wl-eyebrow">
                  {isReturning ? `${getDispatchEditionTitle(now)} · Returning Traveller` : 'Toffee Towns Cocoa Entry'}
                </div>
                <h2
                  className="tf-wl-h1"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                    whiteSpace: 'nowrap',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '0.28em',
                  }}
                >
                  <span style={{ color: '#34d399', display: 'inline' }}>
                    {isReturning ? 'Welcome Back,' : 'Welcome'}
                  </span>
                  <span style={{ color: '#fde047', display: 'inline' }}>{displayName}!</span>
                </h2>
              </div>
              <span className="tf-wl-date-chip">{formatToffeeDate(now, { includeTime: true })}</span>
            </header>

            {!isReturning ? (
              <>
                <div className="tf-wl-decree">
                  <div>
                    {FIRST_TIME_DECREE.slice(0, 5).map((p, i) => (
                      <p key={i} className={i === 0 ? 'tf-drop' : ''}>{p}</p>
                    ))}
                    <div className="tf-wl-q is-amber">
                      <small>Traveller’s Discovery</small>
                      <p>“{quotes.discovery}”</p>
                    </div>
                  </div>
                  <div>
                    {FIRST_TIME_DECREE.slice(5).map((p, i) => <p key={i}>{p}</p>)}
                    <div className="tf-wl-q is-cyan">
                      <small>Traveller’s Log</small>
                      <p>“{quotes.log}”</p>
                    </div>
                  </div>
                </div>
                <div className="tf-wl-letter-foot" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ lineHeight: 1.35 }}>
                    <div style={{ fontSize: 13, fontStyle: 'italic', color: 'rgba(255,255,255,0.75)' }}>
                      With warm regards,
                    </div>
                    <div
                      style={{
                        fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive",
                        fontSize: 18,
                        letterSpacing: '0.04em',
                        color: '#fde047',
                      }}
                    >
                      ToffeeTowns Dev Team
                    </div>
                  </div>
                  <button
                    type="button"
                    className="tf-wl-btn is-green"
                    style={{ width: 'auto', padding: '0 28px' }}
                    onClick={() => setStep('voucher')}
                  >
                    Open Your 200-Coin Gift →
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="tf-wl-dossier">
                  <div className="tf-wl-dossier-title">
                    <span className="tf-wl-dossier-dot" aria-hidden="true" />
                    <span>While You Were Away · Top 5 Flash Updates Across ChocoBrook</span>
                  </div>

                  <ol className="tf-wl-flash-list">
                    {flashDossier.map((item) => (
                      <li
                        key={item.id}
                        className="tf-wl-flash-row"
                        style={{ '--fc': item.color }}
                      >
                        <span className="tf-wl-flash-num" aria-hidden="true">
                          {item.num}
                        </span>
                        <div className="tf-wl-flash-body">
                          <div className="tf-wl-flash-head">
                            <h3>{item.title}</h3>
                            <span className="tf-wl-flash-town">
                              {item.townName}
                            </span>
                          </div>
                          <p>{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="tf-wl-letter-foot">
                  <button
                    type="button"
                    className="tf-wl-btn is-blue"
                    style={{ width: 'auto', padding: '0 26px' }}
                    onClick={() => markSeenAndGo('/town-playhouse?townId=caramel-cove')}
                  >
                    Explore the World →
                  </button>
                  <button
                    type="button"
                    className="tf-wl-btn is-green"
                    style={{ width: 'auto', padding: '0 26px' }}
                    onClick={() => markSeenAndGo('/')}
                  >
                    Go to ChocoBrook →
                  </button>
                  <button type="button" className="tf-wl-maybe-link" onClick={() => setIsReturning(false)}>
                    Re-read First-Time Letter
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {step === 'voucher' && (
          <div
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '28px 20px',
            }}
          >
            <div className="sit-envelope" style={{ maxWidth: 480, width: '100%' }}>
              <div className="sit-wax-seal" aria-hidden="true">✦</div>
              <span className="sit-kicker is-center">OFFICIAL COMMONWEALTH VOUCHER</span>
              <h2>Welcome Gift for {displayName}!</h2>
              <p>
                Your Passport is stamped and ready! Here’s your starter voucher to explore the Commonwealth of ChocoBrook:
              </p>
              <div className="sit-coin-banner">
                <CocoaCoin3D size={80} />
                <strong>200</strong>
                <span>COCOA COINS</span>
              </div>
              <button
                type="button"
                className="sit-cta-main"
                onClick={() => markSeenAndGo('/')}
              >
                Enter ChocoBrook →
              </button>
              <small className="sit-guest-fine">
                Coins never expire — spend them anytime across stories, mysteries, and keepsakes.
              </small>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
