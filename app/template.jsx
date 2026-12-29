'use client';
/* Every route change gets a quick, theme-aware storybook curtain:
   Chocolate flashes warm cocoa & caramel; Greenlight flashes deep
   forest & gold. Short enough (~420ms) that young readers stay in
   the flow, and instant for reduced-motion visitors. */
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Template({ children }) {
  const pathname = usePathname();
  const [veil, setVeil] = useState(true);
  const [enter, setEnter] = useState(false);

  useEffect(() => {
    if (pathname === '/pocket') {
      setVeil(false);
      setEnter(true);
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVeil(false);
      setEnter(true);
      return undefined;
    }
    const t1 = setTimeout(() => setEnter(true), 40);
    const t2 = setTimeout(() => setVeil(false), 520);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname]);

  if (pathname === '/pocket') return <>{children}</>;

  return (
    <>
      {veil && (
        <div className="route-veil" aria-hidden="true">
          <div className="rv-inner">
            <span className="rv-spark">✦</span>
            <span className="rv-mark">toffeetowns.fun</span>
            <span className="rv-sub">Little towns · Big stories</span>
          </div>
        </div>
      )}
      <div className={'route-enter' + (enter ? ' go' : '')}>{children}</div>
    </>
  );
}
