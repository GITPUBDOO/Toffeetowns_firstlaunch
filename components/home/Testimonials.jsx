'use client';
import Reveal, { useCountUp, useInView } from '@/components/Reveal';
import { useApp } from '@/store/useAppStore';

function Stat({ n, suf, lab }) {
  const [ref, inView] = useInView();
  const v = useCountUp(n, inView, 1900);
  return (
    <div ref={ref} className={'stat' + (inView ? ' in' : '')}>
      <span className="num">{v}{suf ? <span className="suf">{suf}</span> : null}</span>
      <span className="lab">{lab}</span>
    </div>
  );
}

/* Testimonials & the house stats band. */
export default function Testimonials() {
  const testis = useApp((s) => s.testimonials);
  const artworks = useApp((s) => s.artworks);
  const collections = useApp((s) => s.collections);
  const cats = useApp((s) => s.cats);
  return (
    <section className="section band-2" id="voices">
      <div className="section-inner">
        <div className="section-top">
          <Reveal className="section-head">
            <span className="eyebrow">The collective speaks</span>
            <h2>Who else got <em>the light</em>?</h2>
          </Reveal>
        </div>
        <Reveal>
          <div className="stats-band">
            <Stat n={artworks.length} lab="works in the house" />
            <Stat n={140} lab="countries combed" />
            <Stat n={collections.length * 12 + 34} suf="k" lab="prints delivered" />
            <Stat n={97} suf="%" lab="would hang again" />
          </div>
        </Reveal>
        <div className="testi-grid">
          {testis.map((t, i) => (
            <Reveal as="figure" className="testi" key={t.name} delay={i * 0.1}>
              <span className="stars" aria-label="Five stars">★★★★★</span>
              <blockquote>{t.quote}</blockquote>
              <figcaption className="who">
                <span className="avatar">{t.initials}</span>
                <span className="nm">{t.name}<span className="rl">{t.role}</span></span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
