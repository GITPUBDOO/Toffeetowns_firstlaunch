'use client';
import { useRouter } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';
import { money } from '@/lib/format';

function CategoryTile({ cat, delay }) {
  const setFilter = useUI((s) => s.setFilter);
  const router = useRouter();
  const go = () => { setFilter('cat', cat.id); router.push('/gallery'); };
  return (
    <Reveal as="button" className={'cat-tile' + (cat.big ? ' big' : '') + (cat.wide ? ' wide' : '')} delay={delay} onClick={go}
      aria-label={'Browse ' + cat.label}>
      <img src={cat.cover.img} alt={cat.label} loading="lazy" />
      {cat.badge ? <span className="flag">{cat.badge}</span> : null}
      <div className="tag">
        <span className="n">{cat.count} pieces · from {money(cat.cover.pd)}</span>
        <span className="name">{cat.label}</span>
      </div>
      <span className="go-arrow">{I.arrow({ width: 17, height: 17 })}</span>
    </Reveal>
  );
}

export default function Categories() {
  const artworks = useApp((s) => s.artworks);
  const cats = useApp((s) => s.cats);
  const collections = useApp((s) => s.collections);
  const setFilter = useUI((s) => s.setFilter);
  const router = useRouter();
  const tiles = cats
    .map((c) => ({
      ...c,
      cover: artworks.find((a) => a.id === c.coverId),
      count: artworks.filter((i) => i.cat === c.id).length,
      wide: c.id === 'wildlife',
      badge: c.big ? 'Flagship launch' : null,
    }))
    .filter((c) => c.cover);
  const picksCol = collections.find((c) => c.slug === 'picks');
  const picks = picksCol && {
    id: 'picks', label: 'Editor\u2019s Picks', wide: true,
    cover: artworks.find((a) => a.id === picksCol.coverId),
    count: picksCol.ids.length,
  };
  const all = picks && picks.cover ? [...tiles, picks] : tiles;
  return (
    <section className="section band-1" id="categories">
      <div className="section-inner">
        <div className="section-top">
          <Reveal className="section-head">
            <span className="eyebrow">The explorer</span>
            <h2>Which world is <em>yours</em>?</h2>
            <p>Seven worlds, one gallery — and one of them already feels like your room. Botanicals for the quiet corners, chrome for the bold ones, a whole Story Realm for the young dreamers. Where does your eye keep returning?</p>
          </Reveal>
          <Reveal delay={0.15}>
            <button className="section-link" onClick={() => { setFilter('all', 'all'); router.push('/gallery'); }}>
              Browse every image {I.arrow({ width: 15, height: 15 })}
            </button>
          </Reveal>
        </div>
        <div className="cat-grid">
          {all.map((c, i) => (
            <CategoryTile key={c.id} cat={c} delay={(i % 4) * 0.07} />
          ))}
        </div>
      </div>
    </section>
  );
}
