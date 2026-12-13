'use client';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';
import { useCart, linePrice } from '@/store/useCartStore';
import { useWish } from '@/store/useWishStore';
import { useFilteredList } from '@/lib/catalog';
import { TIERS, SIZES, FRAMES, WALLS, frameLabel } from '@/content/site';
import { money, usd } from '@/lib/format';
import { flyToCart } from '@/lib/nav';

export default function Lightbox() {
  const lbId = useUI((s) => s.lbId);
  const openLightbox = useUI((s) => s.openLightbox);
  const closeLightbox = useUI((s) => s.closeLightbox);
  const add = useCart((s) => s.add);
  const pushToast = useUI((s) => s.pushToast);
  const wishIds = useWish((s) => s.ids);
  const toggleWish = useWish((s) => s.toggle);
  const artworks = useApp((s) => s.artworks);
  const flags = useApp((s) => s.flags);
  const list = useFilteredList();
  const [shown, setShown] = useState(null);
  const [tier, setTier] = useState('print');
  const [size, setSize] = useState('A2');
  const [qty, setQty] = useState(1);
  const [view, setView] = useState('art');
  const [frame, setFrame] = useState('none');
  const [wall, setWall] = useState('ivory');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const wrapRef = useRef(null);
  const dragRef = useRef(null);
  const FH = { A2: 50, A1: 64, A0: 79 };

  const resetZoom = () => { setZoom(1); setPan({ x: 0, y: 0 }); };
  const clampPan = (x, y, s, r) => {
    const mx = (r.width * (s - 1)) / 2, my = (r.height * (s - 1)) / 2;
    return { x: Math.max(-mx, Math.min(mx, x)), y: Math.max(-my, Math.min(my, y)) };
  };
  const applyZoom = (ns, cx, cy) => {
    const el = wrapRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const s = Math.min(4, Math.max(1, ns));
    const px = (cx != null ? cx : r.left + r.width / 2) - (r.left + r.width / 2);
    const py = (cy != null ? cy : r.top + r.height / 2) - (r.top + r.height / 2);
    const k = s / zoom;
    const nx = px - (px - pan.x) * k;
    const ny = py - (py - pan.y) * k;
    setZoom(s);
    setPan(s <= 1.001 ? { x: 0, y: 0 } : clampPan(nx, ny, s, r));
  };

  useEffect(() => {
    if (lbId) {
      setShown(artworks.find((a) => a.id === lbId) || null);
      setQty(1); resetZoom();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lbId]);

  useEffect(() => {
    if (!lbId || view !== 'art') return;
    const el = wrapRef.current; if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      applyZoom(zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lbId, view, zoom, pan]);

  useEffect(() => {
    if (!lbId) return;
    const onKey = (e) => {
      const idx = list.findIndex((i) => i.id === lbId);
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight' && list.length > 1) openLightbox(list[(idx + 1) % list.length].id);
      if (e.key === 'ArrowLeft' && list.length > 1) openLightbox(list[(idx - 1 + list.length) % list.length].id);
      if ((e.key === '+' || e.key === '=') && view === 'art') applyZoom(zoom * 1.3);
      if ((e.key === '-' || e.key === '_') && view === 'art') applyZoom(zoom / 1.3);
      if (e.key === '0' && view === 'art') resetZoom();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lbId, list, view, zoom, pan, openLightbox, closeLightbox]);

  if (!lbId || !flags.lightbox) return null;
  const img = shown || artworks.find((a) => a.id === lbId);
  if (!img) return null;

  const idx = list.findIndex((i) => i.id === img.id);
  const go = (dir) => openLightbox(list[(idx + dir + list.length) % list.length].id);
  const unit = linePrice({ id: img.id, tier, size: tier === 'print' ? size : null, frame: tier === 'print' ? frame : null, price: img[TIERS[tier].key] });
  const wished = wishIds.includes(img.id);
  const wallC = (WALLS.find((w) => w.id === wall) || WALLS[0]).c;

  const addToCart = () => {
    if (!flags.cart) { pushToast('Enquiry noted —', 'the house will write back about this piece'); return; }
    add({
      id: img.id, tier, size: tier === 'print' ? size : null, frame: tier === 'print' ? frame : null,
      qty, price: img[TIERS[tier].key],
    });
    flyToCart(document.querySelector(view === 'art' ? '.lb-img img.lb-art' : '.framed'), img.img);
    pushToast('Added to cart —', `${img.t}, ${TIERS[tier].label.toLowerCase()}${tier === 'print' && frame !== 'none' ? ' · ' + frameLabel(frame).toLowerCase() : ''}`);
  };
  const pickFrame = (f) => {
    setFrame(f.id);
    if (tier !== 'print') setTier('print');
    if (f.id !== 'none' && view === 'art') setView('room');
  };
  const onDown = (e) => {
    if (view !== 'art' || zoom <= 1.001) return;
    if (e.target.closest('.zbtn, .lb-view-toggle, .nav-arrow, .lb-close')) return;
    e.preventDefault();
    setDragging(true);
    dragRef.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPanMove = (e) => {
    const d = dragRef.current; if (!d) return;
    const r = wrapRef.current.getBoundingClientRect();
    setPan(clampPan(d.px + (e.clientX - d.sx), d.py + (e.clientY - d.sy), zoom, r));
  };
  const onPanUp = () => { dragRef.current = null; setDragging(false); };

  return (
    <div className={`lightbox ${lbId ? 'open' : ''}`} role="dialog" aria-modal="true">
      <div className="veil" onClick={closeLightbox}></div>
      <div className="lb-panel">
        <button className="icon-btn lb-close" aria-label="Close" onClick={closeLightbox}>{I.close({ width: 20, height: 20 })}</button>
        <div
          className={'lb-img' + (zoom > 1.001 ? ' zoomed' : '') + (dragging ? ' dragging' : '')}
          ref={wrapRef}
          onPointerDown={onDown} onPointerMove={onPanMove} onPointerUp={onPanUp} onPointerCancel={onPanUp}
          onDoubleClick={(e) => {
            if (e.target.closest('.zbtn, .lb-view-toggle, .nav-arrow, .lb-close')) return;
            zoom > 1.05 ? resetZoom() : applyZoom(2.3, e.clientX, e.clientY);
          }}
        >
          {view === 'art' ? (
            <Fragment>
              <img className="lb-art" key={img.id} src={img.img} alt={img.t} draggable={false}
                style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }} />
              <div className="lb-zoom">
                <button className="zbtn" aria-label="Zoom out" onClick={() => applyZoom(zoom / 1.35)}>{I.minus({})}</button>
                <span className="zpct">{Math.round(zoom * 100)}%</span>
                <button className="zbtn" aria-label="Zoom in" onClick={() => applyZoom(zoom * 1.35)}>{I.plus({})}</button>
                <button className="zbtn zreset" aria-label="Reset zoom" onClick={resetZoom}>fit</button>
              </div>
            </Fragment>
          ) : (
            <Fragment>
              <div className="room" style={{ '--wall': wallC }}>
                <div className="rbase"></div>
                <div className="rfloor"></div>
                <div className={`framed f-${frame}`} style={{ '--ar': (img.w / img.h).toFixed(4), '--fh': FH[size] || 50 }}>
                  <div className="mat"><img src={img.img} alt={img.t} draggable={false} /></div>
                </div>
                <div className="rglow"></div>
                <div className="rvig"></div>
                <div className="wall-dots" role="group" aria-label="Wall colour">
                  {WALLS.map((w) => (
                    <button key={w.id} className={'wdot' + (wall === w.id ? ' on' : '')}
                      style={{ background: w.c }} title={w.label} aria-label={w.label + ' wall'} aria-pressed={wall === w.id}
                      onClick={() => setWall(w.id)}></button>
                  ))}
                </div>
                <div className="room-tag">{size} · {frameLabel(frame)}</div>
              </div>
            </Fragment>
          )}
          <div className="lb-view-toggle">
            <button className={view === 'art' ? 'on' : ''} aria-pressed={view === 'art'} onClick={() => setView('art')}>Artwork</button>
            <button className={view === 'room' ? 'on' : ''} aria-pressed={view === 'room'} onClick={() => { setView('room'); resetZoom(); }}>On your wall</button>
          </div>
          {list.length > 1 && <button className="nav-arrow prev" aria-label="Previous" onClick={() => go(-1)}>{I.arrowLeft({ width: 18, height: 18 })}</button>}
          {list.length > 1 && <button className="nav-arrow next" aria-label="Next" onClick={() => go(1)}>{I.arrow({ width: 18, height: 18 })}</button>}
        </div>
        <div className="lb-side">
          <div>
            <span className="eyebrow">{img.catLabel} · {img.pal}</span>
            <h3 style={{ marginTop: 12 }}>{img.t}</h3>
            <p className="by" style={{ marginTop: 6, color: 'var(--ivory-dim)', fontSize: '0.9rem' }}>
              by <b style={{ color: 'var(--gold-bright)', fontWeight: 500 }}>{img.by}</b> · {img.loc} · {img.time}
            </p>
          </div>
          <p className="lb-story">{img.story} {img.ed ? img.ed + '.' : ''}</p>
          <div className="tiers">
            {Object.entries(TIERS).map(([k, t]) => (
              <button key={k} className={`tier ${tier === k ? 'sel' : ''}`} onClick={() => { setTier(k); if (k !== 'print') setSize('A2'); }}>
                <span className="radio"></span>
                <span className="ti"><span className="n">{t.label}</span><span className="d">{t.desc}</span></span>
                {flags.prices ? <span className="pr">{money(img[t.key])}</span> : null}
              </button>
            ))}
          </div>
          {tier === 'print' ? (
            <div className="sizes">
              {SIZES.map((s) => (
                <button key={s.id} className={`size-btn ${size === s.id ? 'sel' : ''}`} onClick={() => setSize(s.id)}>
                  {s.label}{s.add ? ` +${money(s.add)}` : ''}
                </button>
              ))}
            </div>
          ) : null}
          {tier === 'print' ? (
            <div>
              <div className="lb-total" style={{ padding: '0 0 10px' }}>
                <span className="k">Frame</span>
                <span className="k" style={{ color: 'var(--gold-bright)', letterSpacing: '0.1em' }}>adds to any size</span>
              </div>
              <div className="fchips" role="group" aria-label="Frame style">
                {FRAMES.map((f) => (
                  <button key={f.id} className={'fchip' + (frame === f.id ? ' sel' : '')} onClick={() => pickFrame(f)}>
                    <span className="sw" style={{ background: f.sw }}></span>
                    <span className="fl">{f.label}</span>
                    <span className="fp">{f.add ? '+' + money(f.add) : 'included'}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          <div className="lb-buy">
            <div className="qty">
              <button aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span className="qv">{qty}</span>
              <button aria-label="Increase" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
            </div>
            <button className="btn btn-solid" style={{ flex: 1 }} onClick={addToCart}>
              {flags.cart ? 'Add to cart' : 'Request this piece'}
            </button>
            {flags.wishlist ? (
              <button className="icon-btn" aria-label="Wishlist" style={{ border: '1px solid var(--line-strong)', width: 46, height: 46, flex: 'none' }}
                onClick={() => { toggleWish(img.id); pushToast(wished ? 'Removed from wishlist —' : 'Saved to wishlist —', img.t); }}>
                {wished ? I.heartFill({ width: 17, height: 17, style: { color: 'var(--signal)' } }) : I.heart({ width: 17, height: 17 })}
              </button>
            ) : null}
          </div>
          {flags.prices ? (
            <div className="lb-total">
              <span className="k">Total</span>
              <span className="v">{usd(unit * qty)}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
