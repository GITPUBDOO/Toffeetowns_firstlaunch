'use client';
/* Red moving half-line scroll indicator: never fills the whole bar —
   a sleek glowing crimson segment glides horizontally as you scroll. */
import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (ref.current) {
        /* Slide a crisp 42vw red half-line across the remaining 58vw track */
        const travelVw = ratio * 58;
        ref.current.style.transform = `translateX(${travelVw}vw)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="tt-red-scroll-track" aria-hidden="true">
      <div className="tt-red-scroll-half" ref={ref} />
    </div>
  );
}
