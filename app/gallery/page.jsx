'use client';
/* The full gallery — every work in the house, filterable by world
   or collection, searchable, sortable. Cards open the artwork page. */
import { useMemo, useState } from 'react';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';
import MaintenanceGate from '@/components/MaintenanceGate';
import GalleryCard from '@/components/home/GalleryCard';
import Reveal, { useMagnetic } from '@/components/Reveal';
import { I } from '@/components/Icons';
import { quoteFor, quoteOfDay } from '@/content/quotes';

const SORTS = [
  { id: 'house', label: 'House order' },
  { id: 'loved', label: 'Most loved' },
  { id: 'new', label: 'Newest first' },
  { id: 'low', label: 'Price · low to high' },
  { id: 'high', label: 'Price · high to low' },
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
              <a href="/">Home</a><span className="sep">/</span><span className="cur">Gallery</span>
              {filter.type === 'cat' ? <><span className="sep">/</span><span className="cur">{(cats.find((c) => c.id === filter.value) || {}).label || filter.value}</span></> : null}
            </div>
            <Reveal className="section-head">
              <span className="eyebrow">The full gallery</span>
              <h2>Every green light, <em>in one room</em></h2>
              <p>{artworks.length} works across six worlds. Pair any two prints for 15% off, any three for 20% — the house wants your wall composed, not lonely.</p>
            </Reveal>
          </div>
        </div>

        <div className="section-inner">
          <Reveal>
            <div className="g-toolbar">
              <div className="g-search">
                {I.search({ width: 15, height: 15 })}
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a title, a place, a keeper…" aria-label="Search the gallery" />
              </div>
              <div className="g-sort">
                <span>Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort order">
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </div>
              <span className="g-count">{filtered.length} works</span>
            </div>
            <div className="filter-row">
              <button className={'chip' + (filter.type === 'all' ? ' active' : '')} onClick={() => setFilter('all', 'all')}>
                All <span className="cnt">{artworks.length}</span>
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

          {/* a line for the world you're standing in */}
          <Reveal className="g-quote">
            <span className="q">“{(filter.type === 'cat' ? quoteFor(filter.value) : quoteOfDay()).text}”</span>
            <span className="a">— {(filter.type === 'cat' ? quoteFor(filter.value) : quoteOfDay()).by}</span>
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
              <p>Nothing answers to “{q}” — try a world, a place, or the keeper&apos;s name.</p>
            </div>
          ) : null}
        </div>

        <div className="next-page">
          <div className="np-copy">
            <span className="k">Beyond single frames</span>
            <h3>The house composes whole walls — <em>see the offerings</em></h3>
          </div>
          <a className="btn btn-solid" ref={magNext} href="/offerings">Explore the offerings <span className="dot"></span></a>
        </div>
      </main>
    </MaintenanceGate>
  );
}
