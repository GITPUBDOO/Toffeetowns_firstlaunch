'use client';
/* Every route change is a curtain: the house ink covers the
   screen for a heartbeat, the mark glows, then the curtain
   lifts and the new page rises from below. Reduced motion
   simply gets the page. */
import { useEffect, useState } from 'react';

export default function Template({ children }) {
  const [veil, setVeil] = useState(true);
  const [enter, setEnter] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVeil(false);
      setEnter(true);
      return;
    }
    const t1 = setTimeout(() => setEnter(true), 80);
    const t2 = setTimeout(() => setVeil(false), 1250);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <>
      {veil && (
        <div className="route-veil" aria-hidden="true">
          <span className="rv-mark">Greenlight</span>
        </div>
      )}
      <div className={'route-enter' + (enter ? ' go' : '')}>{children}</div>
    </>
  );
}
