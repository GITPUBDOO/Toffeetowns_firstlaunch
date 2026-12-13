'use client';
import { useRouter } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { I } from '@/components/Icons';
import GalleryCard from '@/components/home/GalleryCard';
import Titbit from '@/components/home/Titbit';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';

/* Gallery preview on the home page — a curated dozen, a way in,
   and the Pressroom titbit telling how prints are made. */
export default function GalleryStrip() {
  const artworks = useApp((s) => s.artworks);
  const setFilter = useUI((s) => s.setFilter);
  const router = useRouter();
  const shown = artworks.slice(0, 12);
  return (
    <section className="section band-2" id="gallery">
      <div className="section-inner">
        <div className="section-top">
          <Reveal className="section-head">
            <span className="eyebrow">The gallery</span>
            <h2>Which frame earns <em>your wall</em>?</h2>
            <p>{artworks.length} works across seven worlds — each numbered, giclée-printed on 308gsm cotton rag, and shipped with its story card. Any two prints take 15% off; any three, 20%. The house wants your wall composed, not lonely.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <button className="section-link" onClick={() => { setFilter('all', 'all'); router.push('/gallery'); }}>
              Open the full gallery {I.arrow({ width: 15, height: 15 })}
            </button>
          </Reveal>
        </div>
        <div className="masonry">
          {shown.map((img, i) => (
            <Reveal key={img.id} delay={(i % 3) * 0.08} className="rv-col">
              <GalleryCard img={img} />
            </Reveal>
          ))}
        </div>
        <Reveal className="gallery-more">
          <button className="btn" onClick={() => { setFilter('all', 'all'); router.push('/gallery'); }}>
            View all {artworks.length} works <span className="dot"></span>
          </button>
        </Reveal>
        <div className="tid-spot end">
          <Titbit set="gallery" kicker="From the pressroom" slim />
        </div>
      </div>
    </section>
  );
}
