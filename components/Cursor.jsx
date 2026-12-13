'use client';
/* The house cursor — a dot that keeps pace and a ring that
   follows a breath behind. Over artwork cards it opens into
   a small "View" seal; over links it breathes wider.
   Precision pointers only; never under reduced motion. */
import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const [on, setOn] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setOn(true);
    document.documentElement.classList.add('cursor-on');
    const dot = dotRef.current;
    const ring = ringRef.current;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, rx = x, ry = y, raf;
    let mode = 'default';

    const setMode = (m) => { if (mode !== m) { mode = m; ring.dataset.mode = m; } };
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      dot.style.opacity = 1; ring.style.opacity = 1;
    };
    const over = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest('[data-cursor="view"]')) setMode('view');
      else if (t.closest('a, button, [role="button"], [role="link"], label, summary, [data-cursor="link"]')) setMode('link');
      else setMode('default');
    };
    const down = () => ring.classList.add('press');
    const up = () => ring.classList.remove('press');
    const leave = () => { dot.style.opacity = 0; ring.style.opacity = 0; };
    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerdown', down);
    document.addEventListener('pointerup', up);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('cursor-on');
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  if (!on) return null;
  return (
    <>
      <div className="gl-cursor-dot" ref={dotRef} aria-hidden="true"><i /></div>
      <div className="gl-cursor-ring" ref={ringRef} data-mode="default" aria-hidden="true">
        <span className="in"><span className="lab">View</span></span>
      </div>
    </>
  );
}
