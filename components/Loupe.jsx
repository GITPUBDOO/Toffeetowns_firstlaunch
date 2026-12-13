'use client';
import { useEffect, useRef } from 'react';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';

/* The house glass. One magnifier engine, two personalities —
   choose with the switch at the bottom-right (or press L):
     · binoculars — the rangefinder: fine crosshair, gold
       centre, tick ring, a breath of glass light
     · camera lens — the viewfinder: knurled barrel, AF
       brackets, a focus point that breathes and blinks
       when the glass lands on new ground
   Over anything clickable — the cart, the wishlist, links —
   the glass steps aside and the ordinary pointer returns. */
export default function Loupe() {
  const ref = useRef(null);
  const mode = useApp((s) => s.loupeMode);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    /* clickable ground: the glass yields here */
    const INTERACTIVE = 'button, a, input, select, textarea, label, summary, .qbtn, .no-loupe';
    const loupeOn = () => useApp.getState().flags.loupe;
    const st = {
      x: innerWidth / 2, y: innerHeight / 2, dx: innerWidth / 2, dy: innerHeight / 2,
      s: 0.35, ts: 0.35, o: 0, to: 0, px: 0, py: 0, rw: 1, rh: 1, url: '',
      d: Math.round(Math.max(150, Math.min(212, innerWidth * 0.14))), Z: 2.3,
    };
    let host = null;
    let focusT = null;
    const setGlass = (on) => { document.documentElement.dataset.loupe = on ? '1' : '0'; };
    const hide = () => { host = null; st.to = 0; st.ts = 0.35; setGlass(false); };
    const onOver = (e) => {
      if (useUI.getState().lbId || !loupeOn()) return hide();
      const t = e.target;
      if (t && t.closest && t.closest(INTERACTIVE)) return hide();
      const h = t && t.closest ? t.closest('[data-loupe]') : null;
      if (h === host) return;
      host = h;
      if (!h) { st.to = 0; st.ts = 0.35; setGlass(false); return; }
      const imgEl = h.querySelector('img');
      if (!imgEl) return hide();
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
    const onMove = (e) => {
      if (useUI.getState().lbId && host) hide();
      st.x = e.clientX; st.y = e.clientY;
      if (!host) return;
      const r = host.getBoundingClientRect();
      st.px = e.clientX - r.left; st.py = e.clientY - r.top;
      st.rw = r.width; st.rh = r.height;
      const Z = useApp.getState().loupeMode === 'lens' ? 2.7 : 2.3; /* the lens reaches further */
      const D = st.d;
      el.style.backgroundImage = `url("${st.url}")`;
      el.style.backgroundSize = `${st.rw * Z}px ${st.rh * Z}px`;
      el.style.backgroundPosition = `${-(st.px * Z - D / 2)}px ${-(st.py * Z - D / 2)}px`;
    };
    const loop = () => {
      st.dx += (st.x - st.dx) * 0.24; st.dy += (st.y - st.dy) * 0.24;
      st.s += (st.ts - st.s) * 0.18; st.o += (st.to - st.o) * 0.16;
      el.style.opacity = st.o.toFixed(3);
      el.style.transform = `translate(${st.dx.toFixed(1)}px, ${st.dy.toFixed(1)}px) translate(-50%, -50%) scale(${st.s.toFixed(3)})`;
      requestAnimationFrame(loop);
    };
    document.addEventListener('pointerover', onOver);
    window.addEventListener('pointermove', onMove, { passive: true });
    const raf = requestAnimationFrame(loop);
    return () => {
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
      clearTimeout(focusT);
      setGlass(false);
    };
  }, []);

  return (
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
  );
}
