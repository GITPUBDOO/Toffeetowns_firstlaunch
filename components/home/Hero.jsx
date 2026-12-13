'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/store/useAppStore';
import { useMagnetic } from '@/components/Reveal';
import { goSection } from '@/lib/nav';

export default function Hero() {
  const artworks = useApp((s) => s.artworks);
  const identity = useApp((s) => s.identity);
  const flags = useApp((s) => s.flags);
  const heroSlideIds = ['gl-01', 'gl-03', 'gl-04', 'gl-07'];
  const slides = useMemo(
    () => heroSlideIds.map((id) => artworks.find((a) => a.id === id)).filter(Boolean),
    [artworks]
  );
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const magA = useMagnetic(0.28);
  const magB = useMagnetic(0.28);
  const mediaRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (slides.length < 2) return;
    const iv = setInterval(() => setActive((a) => (a + 1) % slides.length), 8000);
    return () => clearInterval(iv);
  }, [slides.length]);

  const onHeroMove = (e) => {
    if (!flags.kenburns) return;
    const el = mediaRef.current; if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `translate(${(nx * 16).toFixed(1)}px, ${(ny * 10).toFixed(1)}px) scale(1.02)`;
  };
  const words = ['The', 'world', 'says', 'go.'];
  if (!slides.length) return null;
  return (
    <section className={`hero ${ready ? 'go' : ''}`} onPointerMove={onHeroMove}>
      <div className="hero-media" ref={mediaRef}>
        {slides.map((s, i) => (
          <div className="hero-slide" key={s.id} style={{ zIndex: i === active ? 2 : 1 }}>
            <img src={s.img} alt={s.t} style={flags.kenburns ? undefined : { animation: 'none', opacity: i === 0 ? 1 : 0 }} />
          </div>
        ))}
      </div>
      <div className="hero-veil"></div>
      {flags.kenburns && <div className="hero-beam"></div>}
      <div className="hero-content">
        <div className="hero-eyebrow"><span className="eyebrow">{identity.eyebrow}</span></div>
        <h1 className="hero-title display">
          {words.map((w, i) => (
            <span className="w" key={i}>
              <span className={'wi' + (w === 'go.' ? ' accent' : '')} style={{ '--d': (0.12 + i * 0.11) + 's' }}>{w}</span>
            </span>
          ))}
        </h1>
        <p className="hero-sub">{identity.heroSub}</p>
        <div className="hero-cta">
          <button className="btn btn-solid" ref={magA} onClick={() => goSection(router, '/', '#gallery')}>Explore the gallery <span className="dot"></span></button>
          <button className="btn" ref={magB} onClick={() => goSection(router, '/', '#iod')}>Today&apos;s image</button>
        </div>
      </div>
      <div className="hero-slides-meta">
        {slides.map((s, i) => (
          <div className={'slide-tab' + (i === active ? ' active' : '')} key={s.id} onClick={() => setActive(i)}>
            <span className="t">{s.t}</span>
            <span className="bar">{i === active ? <i key={'b' + active}></i> : null}</span>
          </div>
        ))}
      </div>
      <div className="scroll-cue"><span>scroll</span><span className="line"></span></div>
    </section>
  );
}
