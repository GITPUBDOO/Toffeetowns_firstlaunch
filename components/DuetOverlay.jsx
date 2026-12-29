'use client';
/* The Duet — the house's side-by-side. Pick any two works
   (the twin-frames icon on a gallery card); a tray collects
   them, and the compare stage splits the screen with a
   draggable gold divider. Acquire the pair without leaving
   the curtain. Pure client-side, so even Studio-born works
   can be compared. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';
import { useCart } from '@/store/useCartStore';
import { money } from '@/lib/format';
import { flyToCart } from '@/lib/nav';
import { celebrate } from '@/lib/celebrate';

/* ---------- the tray (collects the two lights) ---------- */
function DuetTray() {
  const duet = useUI((s) => s.duet);
  const duetOpen = useUI((s) => s.duetOpen);
  const toggleDuet = useUI((s) => s.toggleDuet);
  const clearDuet = useUI((s) => s.clearDuet);
  const setDuetOpen = useUI((s) => s.setDuetOpen);
  const artworks = useApp((s) => s.artworks);
  const works = useMemo(
    () => duet.map((id) => artworks.find((a) => a.id === id)).filter(Boolean),
    [duet, artworks]
  );
  if (!works.length || duetOpen) return null;
  return (
    <div className="duet-tray" role="region" aria-label="The duet — pick two works to compare">
      <span className="dt-k">The duet</span>
      <div className="dt-thumbs">
        {works.map((w) => (
          <button key={w.id} className="dt-thumb" onClick={() => toggleDuet(w.id)}
            aria-label={'Release ' + w.t + ' from the duet'} title={'Release ' + w.t}>
            <img src={w.img} alt="" />
            <span className="x">{I.close({ width: 11, height: 11 })}</span>
          </button>
        ))}
        {works.length < 2 ? (
          <span className="dt-hint">Pick one more light<small>&nbsp;— any card&apos;s twin-frame icon</small></span>
        ) : (
          <span className="dt-hint">Two lights, one wall</span>
        )}
      </div>
      <button className="dt-compare" disabled={works.length < 2} onClick={() => { setDuetOpen(true); celebrate(window.innerWidth / 2, window.innerHeight / 2, { count: 8, radius: 40 }); }}>
        {I.duet({ width: 14, height: 14 })} Compare
      </button>
      <button className="dt-clear" onClick={clearDuet} aria-label="Clear the duet">Clear</button>
    </div>
  );
}

/* ---------- the compare stage ---------- */
function DuetCompare() {
  const duet = useUI((s) => s.duet);
  const duetOpen = useUI((s) => s.duetOpen);
  const setDuetOpen = useUI((s) => s.setDuetOpen);
  const clearDuet = useUI((s) => s.clearDuet);
  const artworks = useApp((s) => s.artworks);
  const flags = useApp((s) => s.flags);
  const add = useCart((s) => s.add);
  const pushToast = useUI((s) => s.pushToast);
  const [cut, setCut] = useState(50);
  const [drag, setDrag] = useState(false);
  const stageRef = useRef(null);
  const leftImgRef = useRef(null);
  const rightImgRef = useRef(null);

  const works = useMemo(
    () => duet.map((id) => artworks.find((a) => a.id === id)).filter(Boolean),
    [duet, artworks]
  );
  const open = duetOpen && works.length === 2;

  const fromEvent = useCallback((e) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    const p = ((e.clientX - r.left) / r.width) * 100;
    setCut(Math.max(6, Math.min(94, p)));
  }, []);

  useEffect(() => {
    if (!open) return;
    const move = (e) => { if (drag) fromEvent(e); };
    const up = () => setDrag(false);
    const key = (e) => {
      if (e.key === 'Escape') setDuetOpen(false);
      if (e.key === 'ArrowLeft') setCut((c) => Math.max(6, c - 3));
      if (e.key === 'ArrowRight') setCut((c) => Math.min(94, c + 3));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('keydown', key);
    };
  }, [open, drag, fromEvent, setDuetOpen]);

  const acquirePair = () => {
    if (!open) return;
    if (!flags.cart) { pushToast('Enquiry noted —', 'the house will write back about this pair'); return; }
    /* prints, not files — the pairing (−15%) is the house's rule for two */
    works.forEach((w) => add({ id: w.id, tier: 'print', size: 'A2', frame: 'none', qty: 1, price: w.pp }));
    flyToCart(leftImgRef.current, works[0].img);
    setTimeout(() => flyToCart(rightImgRef.current, works[1].img), 150);
    pushToast('The pairing is in your cart —', works[0].t + ' + ' + works[1].t + ' · two A2 prints, 15% back');
  };

  if (!open) return null;
  const [L, R] = works;
  const meta = (w, side) => (
    <div className={'duet-meta ' + side}>
      <div className="t">{w.t}</div>
      <div className="s">{w.by} · {w.loc}</div>
      <div className="n">
        {w.ed ? w.ed + ' · ' : ''}{w.pal}
        {flags.prices ? <span className="p">digital {money(w.pd)} · print {money(w.pp)} · extreme {money(w.px)}</span> : null}
      </div>
    </div>
  );

  return (
    <div className="duet-veil" role="dialog" aria-modal="true" aria-label="Compare two works">
      <div className="duet-head">
        <span className="eyebrow">The duet</span>
        <span className="dh-sub">Drag the light — or use ← →</span>
        <button className="dh-close" onClick={() => setDuetOpen(false)} aria-label="Close the duet">{I.close({ width: 18, height: 18 })}</button>
      </div>
      <div
        className={'duet-stage' + (drag ? ' dragging' : '')}
        ref={stageRef}
        onPointerDown={(e) => { setDrag(true); fromEvent(e); }}
      >
        <img className="duet-img l" ref={leftImgRef} src={L.img} alt={L.t} draggable={false} />
        <div className="duet-clip" style={{ clipPath: `inset(0 0 0 ${cut}%)` }}>
          <img className="duet-img r" ref={rightImgRef} src={R.img} alt={R.t} draggable={false} />
        </div>
        <div className="duet-divider" style={{ left: cut + '%' }}
          role="slider" tabIndex={0} aria-label="Comparison divider" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(cut)}>
          <span className="duet-handle">
            {I.arrowLeft({ width: 14, height: 14 })}
            {I.arrow({ width: 14, height: 14 })}
          </span>
        </div>
      </div>
      {meta(L, 'lm')}
      {meta(R, 'rm')}
      <div className="duet-foot">
        <button className="btn btn-solid" onClick={acquirePair}>Acquire the pair <span className="dot"></span></button>
        <span className="df-note">Any two prints leave the house 15% lighter — the cart does the rest.</span>
        <button className="df-release" onClick={clearDuet}>Release both</button>
      </div>
    </div>
  );
}

export default function DuetOverlay() {
  return (
    <>
      <DuetTray />
      <DuetCompare />
    </>
  );
}
