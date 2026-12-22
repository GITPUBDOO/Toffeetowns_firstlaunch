'use client';
/* Private developer preview: filterable, searchable, and sortable story shelf. */
import { useMemo, useState } from 'react';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';
import MaintenanceGate from '@/components/MaintenanceGate';
import GalleryCard from '@/components/home/GalleryCard';
import Reveal, { useMagnetic } from '@/components/Reveal';
import { I } from '@/components/Icons';

const SORTS = [
  { id: 'house', label: 'Storybook order' },
  { id: 'loved', label: 'Most adored' },
  { id: 'new', label: 'Just arrived' },
  { id: 'low', label: 'Little treats first' },
  { id: 'high', label: 'Grand keepsakes first' },
];

export default function GalleryPage() {
  const artworks = useApp((s) => s.artworks);
  const cats = useApp((s) => s.cats);
  const collections = useApp((s) => s.collections);
  const filter = useUI((s) => s.filter);
  const setFilter = useUI((s) => s.setFilter);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('house');
  const magNext = useMagnetic(0.25);

  const filtered = useMemo(() => {
    let list = artworks;
    if (filter.type === 'cat') list = list.filter((i) => i.cat === filter.value);
    if (filter.type === 'col') {
      const c = collections.find((x) => x.slug === filter.value);
      const ids = c ? c.ids : [];
      list = ids.map((id) => list.find((a) => a.id === id)).filter(Boolean);
    }
    const n = q.trim().toLowerCase();
    if (n) list = list.filter((i) =>
      (i.t + ' ' + i.by + ' ' + i.loc + ' ' + i.catLabel + ' ' + (i.pal || '')).toLowerCase().includes(n));
    const arr = list.slice();
    if (sort === 'low') arr.sort((a, b) => a.pd - b.pd);
    if (sort === 'high') arr.sort((a, b) => b.pd - a.pd);
    if (sort === 'new') arr.reverse();
    if (sort === 'loved') arr.sort((a, b) => (b.wildFact ? 1 : 0) - (a.wildFact ? 1 : 0));
    return arr;
  }, [artworks, collections, filter, q, sort]);

  const activeChip = (type, value) => filter.type === type && filter.value === value;

  return (
    <MaintenanceGate>
      <main className="page">
        <div className="page-hero">
          <div className="glowbg"></div>
          <div className="section-inner">
            <div className="crumbs">
              <a href="/">Home</a><span className="sep">/</span><span className="cur">Story shelf</span>
              {filter.type === 'cat' ? <><span className="sep">/</span><span className="cur">{(cats.find((c) => c.id === filter.value) || {}).label || filter.value}</span></> : null}
            </div>
            <Reveal className="section-head">
              <span className="eyebrow">A little ToffeeTowns gallery</span>
              <h2>Find your next <em>storybook treasure</em></h2>
              <p>{artworks.length} picture-book treasures from across ToffeeTowns. Wander through curious places, meet memorable characters, and choose a little wonder to bring home.</p>
            </Reveal>
          </div>
        </div>

        <div className="section-inner">
          <Reveal>
            <div className="g-toolbar">
              <div className="g-search">
                {I.search({ width: 15, height: 15 })}
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a title, town or storyteller…" aria-label="Search the story shelf" />
              </div>
              <div className="g-sort">
                <span>Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort order">
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </div>
              <span className="g-count">{filtered.length} treasures</span>
            </div>
            <div className="filter-row">
              <button className={'chip' + (filter.type === 'all' ? ' active' : '')} onClick={() => setFilter('all', 'all')}>
                All treasures <span className="cnt">{artworks.length}</span>
              </button>
              {cats.map((c) => (
                <button key={c.id} className={'chip' + (activeChip('cat', c.id) ? ' active' : '')} onClick={() => setFilter('cat', c.id)}>
                  {c.label} <span className="cnt">{artworks.filter((i) => i.cat === c.id).length}</span>
                </button>
              ))}
              {collections.map((c) => (
                <button key={c.slug} className={'chip' + (activeChip('col', c.slug) ? ' active' : '')} onClick={() => setFilter('col', c.slug)}>
                  {c.name} <span className="cnt">{c.ids.length}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="g-quote">
            <span className="q">“Every little corner has a story waiting to be found.”</span>
            <span className="a">— The ToffeeTowns Storykeepers</span>
          </Reveal>

          <div className="masonry">
            {filtered.map((img, i) => (
              <Reveal key={img.id} delay={(i % 3) * 0.06} className="rv-col">
                <GalleryCard img={img} />
              </Reveal>
            ))}
          </div>
          {filtered.length === 0 ? (
            <div className="drawer-empty" style={{ padding: '80px 20px' }}>
              <span className="orb">{I.search({ width: 24, height: 24 })}</span>
              <p>No treasures answer to “{q}” — try another title, town, or storyteller.</p>
            </div>
          ) : null}
        </div>

        <div className="next-page">
          <div className="np-copy">
            <span className="k">A little wonder for your nook</span>
            <h3>Take a storybook treasure home — <em>keep exploring</em></h3>
          </div>
          <a className="btn btn-solid" ref={magNext} href="/offerings">Explore little keepsakes <span className="dot"></span></a>
        </div>
      </main>
    </MaintenanceGate>
  );
}
