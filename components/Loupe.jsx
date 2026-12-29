'use client';
import { useEffect, useRef, useState } from 'react';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';
import { I } from '@/components/Icons';

/* The house glass. One magnifier engine, two personalities —
   choose with the switch at the bottom-left, press L, or
   right-click an image to open the radial zoom menu:
     · binoculars — the rangefinder: fine crosshair, gold
       centre, tick ring, a breath of glass light
     · camera lens — the viewfinder: knurled barrel, AF
       brackets, a focus point that breathes and blinks
       when the glass lands on new ground
   Over anything clickable — the cart, the wishlist, links —
   the glass steps aside and the ordinary pointer returns. */
export default function Loupe() {
  const ref = useRef(null);
  const [menu, setMenu] = useState(null);
  const mode = useApp((s) => s.loupeMode);
  const loupeEnabled = useApp((s) => s.flags.loupe);

  const chooseZoom = (option) => {
    const app = useApp.getState();
    if (option === 'off') {
      if (app.flags.loupe) app.setFlag('loupe', false);
    } else {
      if (!app.flags.loupe) app.setFlag('loupe', true);
      app.setLoupeMode(option);
    }
    setMenu(null);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    /* clickable ground: the glass yields here */
    const INTERACTIVE = 'button, a, input, select, textarea, label, summary, .qbtn, .no-loupe';
    const loupeOn = () => useApp.getState().flags.loupe;
    const st = {
      x: innerWidth / 2, y: innerHeight / 2, dx: innerWidth / 2, dy: innerHeight / 2,
      s: 0.35, ts: 0.35, o: 0, to: 0, px: 0, py: 0, rw: 1, rh: 1, url: '',
      mx: innerWidth / 2, my: innerHeight / 2,
      d: 160, maxD: Math.round(Math.max(132, Math.min(192, innerWidth * 0.13))),
    };
    let host = null;
    let focusT = null;
    const setGlass = (on) => { document.documentElement.dataset.loupe = on ? '1' : '0'; };
    const hide = () => {
      host = null;
      st.to = 0;
      st.o = 0;
      st.ts = 0.35;
      el.style.opacity = '0';
      setGlass(false);
    };
    const onOver = (e) => {
      if (useUI.getState().lbId || !loupeOn()) return hide();
      const t = e.target;
      if (t && t.closest && t.closest(INTERACTIVE)) return hide();
      const h = t && t.closest ? t.closest('[data-loupe]') : null;
      const imgEl = h && h.querySelector('img');
      if (!imgEl) return hide();
      const bounds = imgEl.getBoundingClientRect();
      if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) return hide();
      if (imgEl === host) return;
      host = imgEl;
      st.d = Math.min(st.maxD, Math.floor(Math.min(bounds.width, bounds.height) - 20));
      if (st.d < 120) return hide();
      const wasOff = st.to < 0.5;
      st.to = 1; st.ts = 1;
      setGlass(true);
      st.url = imgEl.currentSrc || imgEl.src;
      const art = useApp.getState().artworks.find((a) => a.img === st.url);
      const c = (art && art.c1) || '#46d68c';
      el.style.setProperty('--lc', c);
      el.style.setProperty('--lglow', c + '73');
      el.style.setProperty('--ld', st.d + 'px');
      /* focus lock — one blink as the glass lands */
      if (wasOff) {
        el.classList.remove('focus-in');
        void el.offsetWidth;
        el.classList.add('focus-in');
        clearTimeout(focusT);
        focusT = setTimeout(() => el.classList.remove('focus-in'), 1000);
      }
    };
    const onContextMenu = (e) => {
      const t = e.target;
      const h = t && t.closest ? t.closest('[data-loupe]') : null;
      const img = h && h.querySelector('img');
      if (!img) return;
      const bounds = img.getBoundingClientRect();
      if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) return;
      e.preventDefault();
      hide();
      setMenu({ x: e.clientX, y: e.clientY });
    };
    const onDismissMenu = (e) => {
      if (!e.target.closest?.('.loupe-menu')) setMenu(null);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenu(null);
    };
    const positionGlass = (x, y) => {
      if (!host) return;
      const r = host.getBoundingClientRect();
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) return hide();
      st.d = Math.min(st.maxD, Math.floor(Math.min(r.width, r.height) - 20));
      if (st.d < 120) return hide();
      el.style.setProperty('--ld', st.d + 'px');
      const inset = st.d / 2 + 10;
      st.x = Math.max(r.left + inset, Math.min(x, r.right - inset));
      st.y = Math.max(r.top + inset, Math.min(y, r.bottom - inset));
      st.px = st.x - r.left; st.py = st.y - r.top;
      st.rw = r.width; st.rh = r.height;
      const Z = useApp.getState().loupeMode === 'lens' ? 2.7 : 2.3; /* the lens reaches further */
      const D = st.d;
      el.style.backgroundImage = `url("${st.url}")`;
      el.style.backgroundSize = `${st.rw * Z}px ${st.rh * Z}px`;
      el.style.backgroundPosition = `${-(st.px * Z - D / 2)}px ${-(st.py * Z - D / 2)}px`;
    };
    const onMove = (e) => {
      if ((useUI.getState().lbId || !loupeOn()) && host) hide();
      st.mx = e.clientX; st.my = e.clientY;
      st.x = st.mx; st.y = st.my;
      positionGlass(st.mx, st.my);
    };
    const onScroll = () => positionGlass(st.mx, st.my);
    const loop = () => {
      st.dx += (st.x - st.dx) * 0.24; st.dy += (st.y - st.dy) * 0.24;
      st.s += (st.ts - st.s) * 0.18; st.o += (st.to - st.o) * 0.16;
      el.style.opacity = st.o.toFixed(3);
      el.style.transform = `translate(${st.dx.toFixed(1)}px, ${st.dy.toFixed(1)}px) translate(-50%, -50%) scale(${st.s.toFixed(3)})`;
      raf = requestAnimationFrame(loop);
    };
    let raf;
    document.addEventListener('pointerover', onOver);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('pointerdown', onDismissMenu);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('pointerdown', onDismissMenu);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(focusT);
      setGlass(false);
    };
  }, []);

  return (
    <>
      <div className="loupe" ref={ref} data-mode={mode} aria-hidden="true">
        <span className="lg-bino">
          <span className="lx lx-h"></span><span className="lx lx-v"></span>
          <span className="lx-c"></span>
          <span className="lx-ticks"></span>
          <span className="lx-glass"></span>
        </span>
        <span className="lg-lens">
          <span className="l-knurl"></span>
          <span className="l-br tl"></span><span className="l-br tr"></span>
          <span className="l-br bl"></span><span className="l-br br"></span>
          <span className="l-af"></span>
          <span className="l-glass"></span>
          <span className="l-meta">GL · 85mm · f/1.4</span>
        </span>
      </div>
      {menu && (
        <div
          className="loupe-menu"
          role="menu"
          aria-label="Choose zoom style"
          style={{
            left: `${Math.max(8, Math.min(menu.x + 20, window.innerWidth - 208))}px`,
            top: `${Math.max(8, Math.min(menu.y - 100, window.innerHeight - 208))}px`,
          }}
          onContextMenu={(e) => e.preventDefault()}
        >
          <span className="loupe-menu-title">Choose your view</span>
          <button className="lm-camera" role="menuitemradio" aria-checked={loupeEnabled && mode === 'lens'} onClick={() => chooseZoom('lens')}>
            {I.lens({ width: 18, height: 18 })}<span>Camera</span>
          </button>
          <button className="lm-binocular" role="menuitemradio" aria-checked={loupeEnabled && mode === 'binocular'} onClick={() => chooseZoom('binocular')}>
            {I.binocular({ width: 18, height: 18 })}<span>Binoculars</span>
          </button>
          <button className="lm-exit" role="menuitem" onClick={() => chooseZoom('off')}>
            <span className="lm-exit-icon" aria-hidden="true">×</span><span>Exit</span>
          </button>
        </div>
      )}
    </>
  );
}
