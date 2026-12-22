'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { I } from '@/components/Icons';
import { useCart, cartCount } from '@/store/useCartStore';
import { useWish } from '@/store/useWishStore';
import { useUI } from '@/store/useUIStore';
const TOFFEE_LINKS = [
  { href: '/', label: 'ChocoBrook' },
  { href: '/town-playhouse', label: 'Town Playhouse' },
  { href: '/town-center', label: 'Town Center' },
  { href: '/town-newspaper', label: 'Town Newspaper' },
  { href: '/town-treasury', label: 'Town Treasury' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(0);
  const [townTheme, setTownTheme] = useState(null);
  const [themeReady, setThemeReady] = useState(false);
  const items = useCart((s) => s.items);
  const wishIds = useWish((s) => s.ids);
  const menuOpen = useUI((s) => s.menuOpen);
  const setCart = useUI((s) => s.setCart);
  const setWish = useUI((s) => s.setWish);
  const setMenu = useUI((s) => s.setMenu);
  const setPalette = useUI((s) => s.setPalette);
  const pathname = usePathname();
  const nCart = cartCount(items);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const onBump = () => setBump((b) => b + 1);
    document.addEventListener('greenlight:bump', onBump);
    return () => document.removeEventListener('greenlight:bump', onBump);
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

  const isHome = pathname === '/';
  const links = TOFFEE_LINKS;
  const themeSwitch = (
    <div className="tt-theme-switch" role="group" aria-label="Choose the ToffeeTowns color theme">
      <button
        type="button"
        className={townTheme === 'chocolate' ? 'is-active' : ''}
        aria-pressed={townTheme === 'chocolate'}
        onClick={() => setTownTheme('chocolate')}
      >
        Chocolate
      </button>
      <button
        type="button"
        className={townTheme === 'greenlight' ? 'is-active' : ''}
        aria-pressed={townTheme === 'greenlight'}
        onClick={() => setTownTheme('greenlight')}
      >
        Greenlight
      </button>
    </div>
  );

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}${isHome ? ' tt-nav' : ''}`}>
      <Link className="brand" href="/" onClick={(event) => {
        if (!isHome) return;
        event.preventDefault();
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }}>
        <span>toffeetowns.fun</span>
      </Link>
      <nav className="nav-links">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={pathname === l.href || (isHome && l.href === '/') ? 'cur' : ''}>{l.label}</Link>
          </li>
        ))}
        {process.env.NODE_ENV === 'development' && <li><Link href="/studio" className="studio-link">Developer preview<span className="dev-dot"><i></i>private</span></Link></li>}
      </nav>
      {isHome && themeSwitch}
      {!isHome && <div className="nav-actions">
        {themeSwitch}
        {process.env.NODE_ENV === 'development' ? (
          <>
            <button className="icon-btn cp-btn" aria-label="Open developer command palette" title="Developer command palette (Ctrl K)" onClick={() => setPalette(true)}>
              {I.command({ width: 18, height: 18 })}
            </button>
            <button id="cartAnchor" className="icon-btn" aria-label="Open developer rehearsal cart" onClick={() => setCart(true)}>
              {I.bag({ width: 19, height: 19 })}
              <span className={`badge ${nCart > 0 ? 'show' : ''} ${bump ? 'pop' : ''}`} onAnimationEnd={() => setBump(0)}>{nCart}</span>
            </button>
            <button className="icon-btn" aria-label="Open developer rehearsal wishlist" onClick={() => setWish(true)}>
              {I.heart({ width: 19, height: 19 })}
              <span className={`badge ${wishIds.length > 0 ? 'show' : ''}`}>{wishIds.length}</span>
            </button>
          </>
        ) : null}
        <button className="icon-btn burger" aria-label="Open menu" onClick={() => setMenu(true)}>
          {I.menu({ width: 20, height: 20 })}
        </button>
      </div>}
      {isHome && <button className="tt-nav-menu" type="button" aria-label="Open menu" onClick={() => setMenu(true)}>{I.menu({ width: 20, height: 20 })}</button>}
    </header>
  );
}
