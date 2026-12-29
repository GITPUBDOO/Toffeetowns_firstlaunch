'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/store/useAppStore';
import { MediaExpandButton, MediaImage } from '@/components/MediaViewer';

export default function Hero({
  slides: providedSlides,
  titleWords = ['The', 'world', 'says', 'go.'],
  accentWord = 'go.',
  eyebrowText,
  subtitleText,
  primaryLabel = 'Explore the gallery',
  primaryHref = '/gallery',
  secondaryLabel = "Today's image",
  secondaryHref = '/#iod',
  scrollTarget = '/#gallery',
  photoSlides = false,
}) {
  const artworks = useApp((s) => s.artworks);
  const identity = useApp((s) => s.identity);
  const flags = useApp((s) => s.flags);
  const heroSlideIds = ['gl-01', 'gl-03', 'gl-04', 'gl-07'];
  const slides = useMemo(
    () => providedSlides ?? heroSlideIds.map((id) => artworks.find((a) => a.id === id)).filter(Boolean),
    [artworks, providedSlides]
  );
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (slides.length < 2) return;
    const iv = setInterval(() => setActive((a) => (a + 1) % slides.length), 8000);
    return () => clearInterval(iv);
  }, [slides.length]);

  if (!slides.length) return null;
  return (
    <section className={`hero${ready ? ' go' : ''}${photoSlides ? ' gl-toffee-hero' : ''}`}>
      <div className="hero-media">
        {slides.map((s, i) => (
          <div className={`hero-slide${i === active ? ' is-active' : ''}`} key={s.id} style={{ zIndex: i === active ? 2 : 1 }}>
            <MediaImage
              src={s.img}
              alt={s.t}
              placeholderTitle={`${s.t} artwork is being prepared`}
              style={photoSlides || !flags.kenburns ? { animation: 'none', transform: 'none' } : undefined}
            />
          </div>
        ))}
      </div>
      <div className="hero-veil"></div>
      <MediaExpandButton
        src={slides[active].img}
        alt={slides[active].t}
        label={slides[active].t}
        className="tt-photo-hero-expand"
      />
      {flags.kenburns && !photoSlides && <div className="hero-beam"></div>}
      <div className="hero-content">
        <div className="hero-eyebrow"><span className="eyebrow">{eyebrowText || identity.eyebrow}</span></div>
        <h1 className="hero-title display">
          {titleWords.map((w, i) => (
            <span className="w" key={i}>
              <span className={'wi' + (w === accentWord ? ' accent' : '')} style={{ '--d': (0.12 + i * 0.11) + 's' }}>{w}</span>
            </span>
          ))}
        </h1>
        <p className="hero-sub">{subtitleText || identity.heroSub}</p>
        <div className="hero-cta">
          <Link className="btn btn-solid" href={primaryHref}>{primaryLabel} <span className="dot"></span></Link>
          <Link className="btn" href={secondaryHref}>{secondaryLabel}</Link>
        </div>
      </div>
      <div className="hero-slides-meta">
        {slides.map((s, i) => (
          <button type="button" className={'slide-tab' + (i === active ? ' active' : '')} key={s.id} onClick={() => setActive(i)}>
            <span className="t">{s.t}</span>
            <span className="bar">{i === active ? <i key={'b' + active}></i> : null}</span>
          </button>
        ))}
      </div>
      <Link className="scroll-cue" href={scrollTarget}><span>discover</span><span className="line"></span></Link>
    </section>
  );
}
