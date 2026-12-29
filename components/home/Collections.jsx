'use client';
import { useRouter } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';

/* Collections in focus — themed sets the house has already
   composed for you. Opening one filters the gallery to its ids. */
export default function Collections() {
  const collections = useApp((s) => s.collections);
  const artworks = useApp((s) => s.artworks);
  const setFilter = useUI((s) => s.setFilter);
  const router = useRouter();
  const go = (slug) => { setFilter('col', slug); router.push('/gallery'); };
  return (
    <section className="section band-1" id="collections">
      <div className="section-inner">
        <div className="section-top">
          <Reveal className="section-head">
            <span className="eyebrow">Collections in focus</span>
            <h2>Why do some rooms feel <em>composed</em>?</h2>
            <p>Because someone chose the palette before the frames. Our curators assemble collections the way a gallery hangs a show — palette first, story second. Open one and the gallery wears it.</p>
          </Reveal>
        </div>
        <div className="col-grid">
          {collections.map((c, i) => {
            const cover = artworks.find((a) => a.id === c.coverId);
            if (!cover) return null;
            return (
              <Reveal as="button" key={c.slug} className="col-card" delay={i * 0.08} onClick={() => go(c.slug)}
                aria-label={'Open the ' + c.name + ' collection'}>
                <img src={cover.img} alt={c.name} loading="lazy" />
                <div className="info">
                  <div>
                    <span className="n">{c.ids.length} pieces</span>
                    <span className="name">{c.name}</span>
                  </div>
                  <span className="arr">{I.arrow({ width: 15, height: 15 })}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
