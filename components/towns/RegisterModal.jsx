'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/RegisterModal.jsx
   Friendly 70vw × 70vh 2-column Firebase Registration / Sign-In Modal.
   - Left: Full-height Caramel Cove artwork + Passport badge
   - Right: Mode toggle (Register / Sign In), perks list,
     Firebase Auth form (Name, Email, Password), loading & error UI.
   - Mounted globally via createPortal so it floats cleanly above
     every page AND inside the 99.5dvh modal flows!
   ============================================================ */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useUserStore } from '@/store/useUserStore';

const PERKS = [
  'Townsfolk greet you by your real name across all 10 towns',
  'Unlock safe Cocoa Coin recharges & protect your balance',
  'Save bookmarks, 90-day watch passes & Legacy Points in the cloud',
  'Early invites to new towns, Town Puzzles & seasonal events',
];

export default function RegisterModal() {
  const modalOpen = useUserStore((s) => s.modalOpen);
  const modalReason = useUserStore((s) => s.modalReason);
  const closeRegisterModal = useUserStore((s) => s.closeRegisterModal);
  const register = useUserStore((s) => s.register);
  const signIn = useUserStore((s) => s.signIn);
  const isRegistered = useUserStore((s) => s.isRegistered);

  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState('register'); // 'register' | 'signin'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  /* Gently invite unregistered visitors once per session after 12s (never during a theatre show) */
  useEffect(() => {
    if (!mounted || isRegistered) return undefined;
    if (sessionStorage.getItem('tt-reg-invited')) return undefined;
    const timer = setTimeout(() => {
      if (document.body.dataset.theaterOpen === '1') return;
      if (useUserStore.getState().isRegistered) return;
      sessionStorage.setItem('tt-reg-invited', '1');
      useUserStore.getState().openRegisterModal(
        'Claim your free ToffeeTowns Passport so townsfolk can call you by name!'
      );
    }, 12000);
    return () => clearTimeout(timer);
  }, [mounted, isRegistered]);

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' && !busy) closeRegisterModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen, busy, closeRegisterModal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    const res = mode === 'register'
      ? await register({ name, email, password })
      : await signIn({ email, password });
    setBusy(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }
    setName('');
    setEmail('');
    setPassword('');
  };

  if (!mounted || !modalOpen) return null;

  return createPortal(
    <div
      className="tt-reg-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'register' ? 'Register for ToffeeTowns Passport' : 'Sign In to ToffeeTowns Passport'}
      onClick={() => { if (!busy) closeRegisterModal(); }}
    >
      <div className="tt-reg-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="tt-reg-close"
          aria-label="Close registration pop-up"
          onClick={() => { if (!busy) closeRegisterModal(); }}
        >
          ✕
        </button>

        {/* Left Column: Full-height Town Artwork */}
        <div className="tt-reg-art">
          <img
            src="/images/toffeetowns/heroes/center-hero.jpg"
            alt="Caramel Cove sunlit town square"
            draggable={false}
          />
          <div className="tt-reg-art-scrim" aria-hidden="true" />
          <div className="tt-reg-art-badge">
            <span>✦ OFFICIAL TRAVELLER PASSPORT</span>
            <strong>Join Toffee Towns</strong>
          </div>
        </div>

        {/* Right Column: Mode Switch + Features + Firebase Form */}
        <div className="tt-reg-body">
          <div className="tt-reg-head-row">
            <span className="tt-ph-file-kicker"><i></i> Welcome to ToffeeTowns</span>
            <div className="tt-reg-mode-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                className={mode === 'register' ? 'is-active' : ''}
                onClick={() => { setMode('register'); setError(''); }}
              >
                Register
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                className={mode === 'signin' ? 'is-active' : ''}
                onClick={() => { setMode('signin'); setError(''); }}
              >
                Sign In
              </button>
            </div>
          </div>

          <h2>{mode === 'register' ? 'Make It Official!' : 'Welcome Back!'}</h2>
          <p className="tt-reg-reason">
            {mode === 'register'
              ? (modalReason || 'Create your free ToffeeTowns Passport to unlock Cocoa Coin recharges and be greeted by name in every story.')
              : 'Sign in with your registered email and password to open your synced Citizen Passport.'}
          </p>

          {mode === 'register' && (
            <ul className="tt-reg-perks">
              {PERKS.map((perk) => (
                <li key={perk}><span>✓</span> {perk}</li>
              ))}
            </ul>
          )}

          <form className="tt-reg-form" onSubmit={handleSubmit}>
            <div className="tt-reg-fields">
              {mode === 'register' && (
                <input
                  type="text"
                  placeholder="Your Name (e.g. Aarav)"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setError(''); }}
                  autoComplete="name"
                  required
                />
              )}
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                autoComplete="email"
                required
              />
              <div
                className={mode === 'register' ? 'is-span-2' : ''}
                style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
              >
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder={mode === 'register' ? 'Password (min 6 chars)' : 'Your password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  minLength={mode === 'register' ? 6 : undefined}
                  required
                  style={{ width: '100%', paddingRight: 40 }}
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
                    color: showPw ? '#1d4ed8' : '#64748b',
                    cursor: 'pointer',
                    padding: 4,
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  {showPw ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error ? <p className="tt-reg-error" role="alert">{error}</p> : null}

            <div className="tt-reg-actions">
              <button type="submit" className="tt-ph-btn-watch tt-reg-submit" disabled={busy}>
                {busy
                  ? (mode === 'register' ? 'Creating Passport…' : 'Signing In…')
                  : (mode === 'register' ? 'Register Free & Continue →' : 'Sign In & Continue →')}
              </button>
              <button type="button" className="tt-ph-btn-sec" disabled={busy} onClick={closeRegisterModal}>
                Maybe Later
              </button>
            </div>
          </form>

          <small className="tt-reg-note">
            Safe, private, and ad-free for children, teens &amp; families.
          </small>
        </div>
      </div>
    </div>,
    document.body
  );
}
