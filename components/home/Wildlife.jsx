'use client';
import { useRef } from 'react';
import Reveal from '@/components/Reveal';
import { I, LogoMark } from '@/components/Icons';
import Titbit from '@/components/home/Titbit';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';

/* The wild ones — a field reel of QC-passed wildlife, each frame
   carrying its own field note. Ends with the Field titbit. */
export default function Wildlife() {
  const artworks = useApp((s) => s.artworks);
  const openLightbox = useUI((s) => s.openLightbox);
  const reelRef = useRef(null);
  const wild = ['gl-36', 'gl-37', 'gl-38', 'gl-08', 'gl-39', 'gl-21', 'gl-40', 'gl-41', 'gl-28']
    .map((id) => artworks.find((a) => a.id === id))
    .filter(Boolean);
  if (!wild.length) return null;
  const scroll = (dir) => {
    const el = reelRef.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.7), behavior: 'smooth' });
  };
  return (
    <section className="section band-wild" id="wild">
      <div className="section-inner">
        <div className="section-top">
          <Reveal className="section-head">
            <span className="eyebrow">The wild ones</span>
            <h2>Who watches <em>back</em>?</h2>
            <p>Nine wild ones from the field programme — every frame inspected for authenticity under the loupe and stamped by the house QC. No captive shots, ever; only animals that chose to be seen.</p>
            <p className="section-quote">&ldquo;The greatest threat to our planet is the belief that someone else will save it.&rdquo; <span>&mdash; Robert Swan</span></p>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="section-link">scroll the reel {I.arrow({ width: 15, height: 15 })}</span>
          </Reveal>
        </div>
        <Reveal>
          <div className="reel-wrap">
            <div className="reel">
              <span className="reel-tag"><i></i>field reel · live from the wild</span>
              <div className="reel-track" ref={reelRef}>
                {wild.map((img, i) => (
                  <figure className="wframe" key={img.id} data-loupe onClick={() => openLightbox(img.id)}>
                    <img src={img.img} alt={img.t} loading="lazy" />
                    <figcaption className="wf-cap">
                      <span>
                        <span className="nm">{img.t}</span>
                        <span className="lc">{img.loc}</span>
                        {img.wildFact ? <span className="wf-fact">{img.wildFact}</span> : null}
                      </span>
                      <span className="no">{String(i + 1).padStart(2, '0')}/{String(wild.length).padStart(2, '0')}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <button className="reel-nav prev" aria-label="Scroll the reel back" onClick={() => scroll(-1)}>{I.arrowLeft({ width: 16, height: 16 })}</button>
              <button className="reel-nav next" aria-label="Scroll the reel forward" onClick={() => scroll(1)}>{I.arrow({ width: 16, height: 16 })}</button>
            </div>
          </div>
        </Reveal>
        <div className="wild-foot">
          <div className="wild-stats">
            <div className="wstat"><span className="n">{wild.length}</span><span className="l">wild ones in the reel</span></div>
            <div className="wstat"><span className="n">14<span className="u"> s</span></span><span className="l">QC checks per frame</span></div>
            <div className="wstat"><span className="n">4</span><span className="l">continents in the field</span></div>
            <div className="wstat"><span className="n">0</span><span className="l">captive shots — wild only</span></div>
          </div>
          <div className="tid-spot end">
            <Titbit set="wildlife" kicker="The Field titbit" slim />
          </div>
        </div>
      </div>
    </section>
  );
}
