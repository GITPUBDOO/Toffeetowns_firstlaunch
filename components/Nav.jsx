'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { useCoinStore } from '@/store/useCoinStore';
import { useUserStore } from '@/store/useUserStore';

/* Exactly the 5 products + Treasury neatly tucked at the bottom */
const SECTION_MENU = [
  { href: '/town-anecdotes', label: 'Town Anecdotes', meta: 'Daily market gossip and minor incidents' },
  { href: '/town-bytes', label: 'Town Bytes', meta: '7-card hero dossiers & backpack game' },
  { href: '/town-faction', label: 'Town Faction', meta: 'Bosses vs Rebels drama & treaty vote' },
  { href: '/town-playhouse?townId=caramel-cove', label: 'Town Airwaves', meta: 'Episodic stories across five files' },
  { href: '/town-puzzles', label: 'Town Puzzles', meta: 'Branching three-stage decision mysteries' },
  { href: '/town-treasury', label: 'Town Treasury', meta: 'Cocoa Coin bank, packs & brass ledger' },
];

const PROFILE_MENU = [
  { href: '/profile', label: 'My Passport', meta: 'Traveller passport & name' },
  { href: '/profile#bookmarks', label: 'Bookmarks & Saved', meta: 'Your saved story shelf' },
  { href: '/profile#watched', label: 'Watched & Validity', meta: 'Active 90-day watch passes' },
  { href: '/profile#wallet', label: 'Coin Ledger', meta: 'Balance & last 10 transactions' },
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
  const openRegisterModal = useUserStore((s) => s.openRegisterModal);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('toffeetowns-theme');
    setTownTheme(savedTheme === 'greenlight' ? 'greenlight' : 'chocolate');
    setThemeReady(true);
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
        <span className="tt-cn-wordmark">toffeetowns.fun</span>
        <span className="tt-cn-caption">Little towns · Big stories</span>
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
            Sections <span className={`tt-cn-caret${dropOpen ? ' is-open' : ''}`} aria-hidden="true">▾</span>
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
          Newspaper
        </Link>
      </nav>

      {/* Right: Exactly 3 balanced, matching pill controls — Theme · Coins · Passport */}
      <div className="tt-cn-right">
        <div className="tt-theme-switch" role="group" aria-label="Choose theme">
          <button
            type="button"
            className={townTheme === 'chocolate' ? 'is-active' : ''}
            aria-pressed={townTheme === 'chocolate'}
            onClick={() => switchTheme('chocolate')}
          >
            Chocolate
          </button>
          <button
            type="button"
            className={townTheme === 'greenlight' ? 'is-active' : ''}
            aria-pressed={townTheme === 'greenlight'}
            onClick={() => switchTheme('greenlight')}
          >
            Greenlight
          </button>
        </div>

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
            <span>{isRegistered && userName ? userName.split(' ')[0] : 'Passport'}</span>
            <span className={`tt-cn-caret${profileOpen ? ' is-open' : ''}`} aria-hidden="true">▾</span>
          </button>

          {profileOpen && (
            <div className="tt-cn-menu tt-cn-menu-right" role="menu">
              {!isRegistered && (
                <button
                  type="button"
                  role="menuitem"
                  className="tt-cn-menu-item tt-cn-reg-item"
                  onClick={() => {
                    setProfileOpen(false);
                    openRegisterModal('Register your free Passport so townsfolk greet you by name and unlock Cocoa Coin recharges!');
                  }}
                >
                  <strong>✨ Register Free</strong>
                  <small>Unlock recharges &amp; events</small>
                </button>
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
