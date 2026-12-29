'use client';
import Reveal from '@/components/Reveal';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';

/* Photographer spotlight — the keeper behind the botanicals. */
export default function Spotlight() {
  const sp = useApp((s) => s.spotlight);
  const artworks = useApp((s) => s.artworks);
  const openLightbox = useUI((s) => s.openLightbox);
  const works = (sp.works || []).map((id) => artworks.find((a) => a.id === id)).filter(Boolean);
  return (
    <section className="section band-1" id="stories">
      <div className="section-inner">
        <div className="section-top">
          <Reveal className="section-head">
            <span className="eyebrow">Photographer spotlight</span>
            <h2>Who keeps <em>the green hour</em>?</h2>
          </Reveal>
        </div>
        <div className="spot">
          <Reveal className="spot-portrait" delay={0.05}>
            <span className="ring"></span>
            <img src={sp.img} alt={sp.name} />
            <span className="stx"><b>{sp.loc.split(',')[0]}</b>{sp.loc.split(',')[1] || ''}</span>
          </Reveal>
          <Reveal className="spot-copy" delay={0.15}>
            <span className="role">{sp.role}</span>
            <h2>{sp.name}</h2>
            <p className="bio">{sp.bio}</p>
            <div className="spot-stats">
              {(sp.stats || []).map(([n, l]) => (
                <div className="st" key={l}><span className="n">{n}</span><span className="l">{l}</span></div>
              ))}
            </div>
            <div className="port-strip">
              {works.map((w) => (
                <figure key={w.id} data-loupe onClick={() => openLightbox(w.id)}>
                  <img src={w.img} alt={w.t} loading="lazy" />
                  <figcaption>{w.t} — {w.loc}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
