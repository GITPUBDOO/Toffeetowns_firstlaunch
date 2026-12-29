'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';

/* Exactly the 5 products + Treasury neatly tucked at the bottom */
const SECTION_MENU = [
  { href: '/town-anecdotes', label: 'Town Anecdotes', meta: 'Daily market gossip and minor incidents' },
  { href: '/town-bytes', label: 'Town Duos', meta: 'Hero duo spotlights & backpack game' },
  { href: '/town-faction', label: 'Town Sparks', meta: 'Bosses vs Rebels faction clashes & treaty vote' },
  { href: '/town-playhouse?townId=caramel-cove', label: 'Town Airwaves', meta: 'Episodic stories across five files' },
  { href: '/town-puzzles', label: 'Town Mysteries', meta: 'Branching three-stage scenario mysteries' },
  { href: '/leaders', label: 'Town Leaders', meta: 'Beat the Hero Duos & Townsfolk with LP' },
  { href: '/town-treasury', label: 'Town Treasury', meta: 'Cocoa Coin bank, packs & brass ledger' },
];

const PROFILE_MENU = [
  { href: '/profile', label: 'My Cottage', meta: 'Rooms, welcomes, library, badges & ledger' },
  { href: '/town-treasury', label: 'Coin Bank', meta: 'Cocoa Coins balance & packs' },
  { href: '/welcome', label: 'Welcome Letter', meta: 'Traveller greeting & daily dispatch' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [townTheme, setTownTheme] = useState(null);
  const [themeReady, setThemeReady] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropRef = useRef(null);
  const profileRef = useRef(null);
  const setMenu = useUI((s) => s.setMenu);
  const balance = useCoinStore((s) => s.balance);
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);
  const signOut = useUserStore((s) => s.signOut);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  const handleLogout = async () => {
    setProfileOpen(false);
    await signOut();
    router.push('/welcome');
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setTownTheme('chocolate');
    setThemeReady(true);
    document.body.dataset.ttTheme = 'chocolate';
    window.localStorage.setItem('toffeetowns-theme', 'chocolate');
  }, []);

  useEffect(() => {
    if (!themeReady || !townTheme) return;
    document.body.dataset.ttTheme = townTheme;
    window.localStorage.setItem('toffeetowns-theme', townTheme);
    const themeColor = townTheme === 'greenlight' ? '#0b2119' : '#28140f';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
  }, [townTheme, themeReady]);

  useEffect(() => {
    const sync = () => {
      const next = document.body.dataset.ttTheme === 'greenlight' ? 'greenlight' : 'chocolate';
      setTownTheme((cur) => (cur === next ? cur : next));
    };
    const obs = new MutationObserver(sync);
    obs.observe(document.body, { attributes: true, attributeFilter: ['data-tt-theme'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    setDropOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!dropOpen && !profileOpen) return undefined;
    const onDocClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDropOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropOpen, profileOpen]);

  const switchTheme = (next) => {
    setTownTheme(next);
    document.body.dataset.ttTheme = next;
    window.localStorage.setItem('toffeetowns-theme', next);
    if (typeof window !== 'undefined' && window.scrollY > 120) {
      if (window.__lenis) window.__lenis.scrollTo(0, { duration: 0.7 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (pathname === '/welcome' || pathname === '/pocket') return null;

  return (
    <header className={`tt-clean-nav${scrolled ? ' scrolled' : ''}`}>
      {/* Left: Brand + Caption */}
      <Link
        className="tt-cn-brand"
        href="/"
        onClick={(event) => {
          if (!isHome) return;
          event.preventDefault();
          if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <span className="tt-cn-brand-row">
          <img
            src="/images/brand/toffeetowns-logo.webp?v=2"
            alt=""
            className="tt-cn-brand-logo"
            draggable={false}
          />
          <span className="tt-cn-brand-text">
            <span className="tt-cn-wordmark">toffeetowns.fun</span>
            <span className="tt-cn-caption">Little towns · Big laughs</span>
          </span>
        </span>
      </Link>

      {/* Center: ChocoBrook · Sections (5 products) · Newspaper */}
      <nav className="tt-cn-center" aria-label="Primary navigation">
        <Link href="/" className={`tt-cn-link${isHome ? ' is-active' : ''}`}>
          ChocoBrook
        </Link>

        <div className="tt-cn-dropdown" ref={dropRef}>
          <button
            type="button"
            className={`tt-cn-link tt-cn-drop-btn${dropOpen ? ' is-active' : ''}`}
            aria-expanded={dropOpen}
            aria-haspopup="menu"
            onClick={() => {
              setDropOpen((o) => !o);
              setProfileOpen(false);
            }}
          >
            Town Files <span className={`tt-cn-caret${dropOpen ? ' is-open' : ''}`} aria-hidden="true">▾</span>
          </button>

          {dropOpen && (
            <div className="tt-cn-menu" role="menu">
              {SECTION_MENU.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  role="menuitem"
                  className="tt-cn-menu-item"
                  onClick={() => setDropOpen(false)}
                >
                  <strong>{item.label}</strong>
                  <small>{item.meta}</small>
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/town-newspaper"
          className={`tt-cn-link${pathname === '/town-newspaper' ? ' is-active' : ''}`}
        >
          The Chocolate Daily
        </Link>
      </nav>

      {/* Right: Cocoa Coins arc medallion · Passport ▾ */}
      <div className="tt-cn-right">
        <Link
          href="/town-treasury"
          className={`tt-cn-coin-medallion${pathname === '/town-treasury' ? ' is-active' : ''}`}
          title="Open the ChocoBrook Coin Bank (Treasury)"
        >
          <span className="tt-cn-coin-arc" aria-hidden="true">
            <svg viewBox="0 0 44 44" className="tt-cn-arc-svg">
              <circle cx="22" cy="22" r="19" className="tt-cn-arc-track" />
              <circle cx="22" cy="22" r="19" className="tt-cn-arc-ring" />
            </svg>
            <strong className="tt-cn-arc-num">{balance}</strong>
          </span>
          <span className="tt-cn-coin-label">
            <em>Cocoa</em>
            <em>Coins</em>
          </span>
        </Link>

        <div className="tt-cn-dropdown" ref={profileRef}>
          <button
            type="button"
            className={`tt-cn-profile-btn tt-cn-passport-btn${pathname === '/profile' || profileOpen ? ' is-active' : ''}`}
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            onClick={() => {
              setProfileOpen((o) => !o);
              setDropOpen(false);
            }}
          >
            <img
              className="tt-cn-avatar tt-cn-avatar-lg"
              src="/images/caramel-cove/starcast/pipkin-nutterby.webp"
              alt=""
              draggable={false}
            />
            <span>{isRegistered && userName ? userName.split(' ')[0] : 'My Cottage'}</span>
            <span className={`tt-cn-caret${profileOpen ? ' is-open' : ''}`} aria-hidden="true">▾</span>
          </button>

          {profileOpen && (
            <div className="tt-cn-menu tt-cn-menu-right" role="menu">
              {!isRegistered && (
                <Link
                  href="/welcome"
                  role="menuitem"
                  className="tt-cn-menu-item tt-cn-reg-item"
                  onClick={() => setProfileOpen(false)}
                >
                  <strong>✨ Sign In / Register</strong>
                  <small>Open your Passport &amp; daily wire</small>
                </Link>
              )}
              {PROFILE_MENU.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  className="tt-cn-menu-item"
                  onClick={() => setProfileOpen(false)}
                >
                  <strong>{item.label}</strong>
                  <small>{item.meta}</small>
                </Link>
              ))}
              {(process.env.NODE_ENV === 'development' ||
                (userName && userName.toLowerCase().startsWith('yogesh'))) && (
                  <Link
                    href="/devs-desk"
                    role="menuitem"
                    className="tt-cn-menu-item"
                    style={{ borderTop: '1px dashed rgba(217, 119, 6, 0.35)', background: '#fffbeb' }}
                    onClick={() => setProfileOpen(false)}
                  >
                    <strong style={{ color: '#b45309' }}>🛠️ Dev’s Desk</strong>
                    <small>Quality ratings, toggles &amp; notes</small>
                  </Link>
                )}
              {(process.env.NODE_ENV === 'development' ||
                (userName && userName.toLowerCase().startsWith('yogesh'))) && (
                  <Link
                    href="/chocolate-world"
                    role="menuitem"
                    className="tt-cn-menu-item"
                    style={{ borderTop: '1px dashed rgba(37, 99, 235, 0.35)', background: '#eff6ff' }}
                    onClick={() => setProfileOpen(false)}
                  >
                    <strong style={{ color: '#1d4ed8' }}>🌍 Chocolate World</strong>
                    <small>Private 10-town live engine &amp; prices</small>
                  </Link>
                )}
              {(process.env.NODE_ENV === 'development' ||
                (userName && userName.toLowerCase().startsWith('yogesh'))) && (
                  <Link
                    href="/pocket"
                    role="menuitem"
                    className="tt-cn-menu-item"
                    style={{ borderTop: '1px dashed rgba(13, 148, 136, 0.35)', background: '#f0fdfa' }}
                    onClick={() => setProfileOpen(false)}
                  >
                    <strong style={{ color: '#0f766e' }}>📱 Pocket Mobile View</strong>
                    <small>Dark-glass PWA preview (/pocket)</small>
                  </Link>
                )}
              {isRegistered && (
                <button
                  type="button"
                  role="menuitem"
                  className="tt-cn-menu-item"
                  style={{ borderTop: '1px solid rgba(220, 38, 38, 0.25)', background: '#fef2f2', width: '100%', textAlign: 'left', cursor: 'pointer' }}
                  onClick={handleLogout}
                >
                  <strong style={{ color: '#dc2626' }}>🚪 Log Out</strong>
                  <small style={{ color: '#991b1b' }}>Sign out &amp; return to Welcome</small>
                </button>
              )}
            </div>
          )}
        </div>

        <button
          className="tt-cn-burger"
          type="button"
          aria-label="Open menu"
          onClick={() => setMenu(true)}
        >
          {I.menu({ width: 20, height: 20 })}
        </button>
      </div>
    </header>
  );
}
