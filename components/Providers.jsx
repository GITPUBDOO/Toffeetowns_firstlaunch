'use client';
/* App chrome: fonts rehydrate, Lenis smooth scroll, preloader,
   body scroll lock, and the global overlays (drawers, lightbox,
   toasts, loupe, command palette, maintenance gate). */
import { useEffect, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { useApp } from '@/store/useAppStore';
import { useCart } from '@/store/useCartStore';
import { useWish } from '@/store/useWishStore';
import { useUI } from '@/store/useUIStore';
import Preloader from '@/components/Preloader';
import Loupe from '@/components/Loupe';
import Toasts from '@/components/Toasts';
import ScrollProgress from '@/components/ScrollProgress';
import CartDrawer from '@/components/CartDrawer';
import WishDrawer from '@/components/WishDrawer';
import Lightbox from '@/components/Lightbox';
import CommandPalette from '@/components/CommandPalette';
import WayDots from '@/components/WayDots';
import Cursor from '@/components/Cursor';
import DuetOverlay from '@/components/DuetOverlay';
import LoupePicker from '@/components/LoupePicker';
import ProductCard from '@/components/ProductCard';
import Concierge from '@/components/Concierge';

export default function Providers({ children }) {
  const pathname = usePathname();
  const isStudio = pathname === '/studio';
  const [booted, setBooted] = useState(false);

  /* hydrate persisted stores once, on the client */
  useEffect(() => {
    useApp.persist.rehydrate();
    useCart.persist.rehydrate();
    useWish.persist.rehydrate();
  }, []);

  /* preloader: once per session, home first visit */
  useEffect(() => {
    if (sessionStorage.getItem('gl-booted')) setBooted(true);
  }, []);

  /* Lenis smooth scrolling — everywhere except the studio console */
  useEffect(() => {
    if (isStudio || !booted) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1.05 });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null; };
  }, [isStudio, booted]);

  /* scroll velocity → a whisper of skew on the masonry
     (the gallery leans into the direction you travel; ±0.6° max) */
  useEffect(() => {
    if (isStudio || !booted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf, cur = 0;
    const tick = () => {
      const v = window.__lenis?.velocity || 0;
      const target = Math.max(-0.6, Math.min(0.6, v * 0.05));
      cur += (target - cur) * 0.14;
      document.documentElement.style.setProperty('--vskew', cur.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.documentElement.style.removeProperty('--vskew'); };
  }, [isStudio, booted]);

  /* body scroll lock while overlays are open */
  const cartOpen = useUI((s) => s.cartOpen);
  const wishOpen = useUI((s) => s.wishOpen);
  const lbId = useUI((s) => s.lbId);
  const menuOpen = useUI((s) => s.menuOpen);
  const paletteOpen = useUI((s) => s.paletteOpen);
  const duetOpen = useUI((s) => s.duetOpen);
  const peekId = useUI((s) => s.peekId);
  const conciergeOpen = useUI((s) => s.conciergeOpen);
  const lock = !booted || cartOpen || wishOpen || !!lbId || menuOpen || paletteOpen || duetOpen || !!peekId || conciergeOpen;
  useEffect(() => {
    if (window.__lenis) { lock ? window.__lenis.stop() : window.__lenis.start(); }
    document.body.style.overflow = lock ? 'hidden' : '';
  }, [lock]);

  return (
    <>
      {!booted && <Preloader onDone={() => { sessionStorage.setItem('gl-booted', '1'); setBooted(true); }} />}
      <Loupe />
      <ScrollProgress />
      <WayDots />
      {children}
      <CartDrawer />
      <WishDrawer />
      <Lightbox />
      <CommandPalette />
      <DuetOverlay />
      <ProductCard />
      <Toasts />
      <div className="grain" />
      <Cursor />
      <LoupePicker />
      <Concierge />
    </>
  );
}
