'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { I, LogoMark } from '@/components/Icons';
import { useCart, cartCount } from '@/store/useCartStore';
import { useWish } from '@/store/useWishStore';
import { useUI } from '@/store/useUIStore';
import { goSection } from '@/lib/nav';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/offerings', label: 'Offerings' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(0);
  const items = useCart((s) => s.items);
  const wishIds = useWish((s) => s.ids);
  const menuOpen = useUI((s) => s.menuOpen);
  const setCart = useUI((s) => s.setCart);
  const setWish = useUI((s) => s.setWish);
  const setMenu = useUI((s) => s.setMenu);
  const setPalette = useUI((s) => s.setPalette);
  const pathname = usePathname();
  const router = useRouter();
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

  const isHome = pathname === '/';

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <Link className="brand" href="/" onClick={(e) => { e.preventDefault(); if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 }); else window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        <LogoMark size={27} /><span>Greenlight</span>
      </Link>
      <nav className="nav-links">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={isHome === (l.href === '/') ? 'cur' : ''}>{l.label}</Link>
          </li>
        ))}
        <li><Link href="/studio" className="studio-link">Studio<span className="dev-dot"><i></i>dev</span></Link></li>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn cp-btn" aria-label="Open command palette" title="Command palette (Ctrl K)" onClick={() => setPalette(true)}>
          {I.command({ width: 18, height: 18 })}
        </button>
        <button id="cartAnchor" className="icon-btn" aria-label="Open cart" onClick={() => setCart(true)}>
          {I.bag({ width: 19, height: 19 })}
          <span className={`badge ${nCart > 0 ? 'show' : ''} ${bump ? 'pop' : ''}`} onAnimationEnd={() => setBump(0)}>{nCart}</span>
        </button>
        <button className="icon-btn" aria-label="Open wishlist" onClick={() => setWish(true)}>
          {I.heart({ width: 19, height: 19 })}
          <span className={`badge ${wishIds.length > 0 ? 'show' : ''}`}>{wishIds.length}</span>
        </button>
        <button className="icon-btn burger" aria-label="Open menu" onClick={() => setMenu(true)}>
          {I.menu({ width: 20, height: 20 })}
        </button>
      </div>
    </header>
  );
}
