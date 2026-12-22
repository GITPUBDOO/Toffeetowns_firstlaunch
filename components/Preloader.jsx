'use client';
import { useState, useEffect } from 'react';
import { LogoMark, I } from '@/components/Icons';

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState('count'); // count → hold → done → gone
  useEffect(() => {
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / 1900, 1);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setPhase('hold');
        setTimeout(() => { setPhase('done'); onDone(); }, 420);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (phase === 'gone') return null;
  return (
    <div
      className={`preloader ${phase === 'count' ? 'go' : 'done'}`}
      onTransitionEnd={(e) => { if (phase === 'done' && e.propertyName === 'transform') setPhase('gone'); }}
    >
      <div className="pre-inner">
        <div className="pre-brand">
          {'TOFFEETOWNS'.split('').map((c, i) => (
            <span className="lt" key={i} style={{ '--i': i }}>{c}</span>
          ))}
          <span className="pre-mark"><LogoMark size={30} /></span>
        </div>
        <div className="pre-track"><div className="pre-fill"></div></div>
        <div className="pre-meta"><span>your next story is waiting</span><span className="pre-count">{count}%</span></div>
      </div>
    </div>
  );
}
