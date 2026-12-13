'use client';
import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';
import { money } from '@/lib/format';

/* The Story Realm — semi-realistic 3D story art for children,
   teens and the grown-ups who read to them. Every card bobs in
   the night air; the stars keep time. */
const AGES = ['ages 3–7', 'ages 5–9', 'ages 7–11', 'for teens', 'ages 4–8', 'ages 6–10', 'all ages', 'ages 8–12', 'for dreamers'];

export default function StoryRealm() {
  const artworks = useApp((s) => s.artworks);
  const flags = useApp((s) => s.flags);
  const setFilter = useUI((s) => s.setFilter);
  const router = useRouter();
  const tales = artworks.filter((a) => a.cat === 'story');

  const stars = useMemo(
    () => Array.from({ length: 26 }, (_, i) => ({
      x: (i * 37.7 + 13) % 100,
      y: (i * 53.3 + 7) % 100,
      d: (i % 7) * 0.45 + 0.6,
      s: i % 3 === 0 ? 3 : 2,
    })),
    []
  );

  if (!tales.length) return null;

  const openShelf = () => { setFilter('cat', 'story'); router.push('/gallery'); };

  return (
    <section className="section band-story" id="story">
      <div className="story-sky" aria-hidden="true">
        {stars.map((st, i) => (
          <span key={i} className="star" style={{ left: st.x + '%', top: st.y + '%', animationDelay: st.d + 's', width: st.s, height: st.s }} />
        ))}
        <span className="story-moon" />
      </div>
      <div className="section-inner">
        <div className="section-top">
          <Reveal className="section-head">
            <span className="eyebrow">The Story Realm · new world</span>
            <h2>Where do dragons <em>sleep</em>?</h2>
            <p>Semi-realistic 3D story art — scenes that end bedtime at &ldquo;one more page.&rdquo; Made for children, teens and the grown-ups who read to them, printed like everything in the house: museum giclée, numbered, friendly prices. International families welcome; tales need no translation.</p>
            <p className="section-quote">&ldquo;Photography is a way of feeling, of touching, of loving.&rdquo; <span>&mdash; Aaron Siskind</span></p>
          </Reveal>
          <Reveal delay={0.15}>
            <button className="section-link" onClick={openShelf}>
              Open the story shelf {I.arrow({ width: 15, height: 15 })}
            </button>
          </Reveal>
        </div>

        <div className="story-shelf">
          {tales.map((t, i) => (
            <Reveal as="article" className="tale" key={t.id} delay={i * 0.08}
              style={{ '--bob': (i % 3) * 0.9 + 3.2 + 's', '--tale-glow': (t.c1 || '#7fb4ff') + '59' }}
              onClick={() => router.push('/artwork/' + t.id)}>
              <div className="tale-img" data-loupe>
                <img src={t.img} alt={t.t} loading="lazy" />
                <span className="tale-age">{AGES[i % AGES.length]}</span>
              </div>
              <div className="tale-body">
                <span className="tale-t">{t.t}</span>
                <span className="tale-line">{t.tale}</span>
                <span className="tale-meta">
                  {flags.prices ? <b>from {money(t.pd)}</b> : <b>enquire</b>}
                  <span className="tale-more">read the tale {I.arrow({ width: 12, height: 12 })}</span>
                </span>
              </div>
            </Reveal>
          ))}
          <Reveal as="article" className="tale tale-folio" delay={tales.length * 0.08} onClick={() => router.push('/offerings')}>
            <div className="tale-folio-inner">
              <span className="fi-seal">✦</span>
              <span className="fi-k">The Story Folio</span>
              <span className="fi-t">A bedtime wall in three frames</span>
              <span className="fi-d">Dragon, whale and lantern fox — chosen to be read in order as the lights go down. Three framed prints, three tale cards, one reading map.</span>
              <span className="fi-cta">From {money(129)} — see the folio {I.arrow({ width: 13, height: 13 })}</span>
            </div>
          </Reveal>
        </div>

        <Reveal className="gallery-more" style={{ marginTop: 30 }}>
          <button className="btn btn-solid" onClick={openShelf}>Open the story shelf <span className="dot"></span></button>
        </Reveal>
      </div>
    </section>
  );
}
