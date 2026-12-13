'use client';
/* The artwork page — not a listing, an acquisition.
   Sticky stage (art / on your wall / zoom), the full tier & frame
   atelier, the acquisition set, certificate, size scale, pairing
   bundles, related works, and — in studio mode — edit & annotate. */
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import MaintenanceGate from '@/components/MaintenanceGate';
import Reveal from '@/components/Reveal';
import GLSeal from '@/components/GLSeal';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useCart, linePrice } from '@/store/useCartStore';
import { useWish } from '@/store/useWishStore';
import { useUI } from '@/store/useUIStore';
import { TIERS, SIZES, FRAMES, WALLS, frameLabel } from '@/content/site';
import { money, usd, timeAgo } from '@/lib/format';
import { flyToCart } from '@/lib/nav';
import { celebrate } from '@/lib/celebrate';

const FH = { A2: 50, A1: 64, A0: 79 };

export default function ArtworkPage() {
  const { id } = useParams();
  const artworks = useApp((s) => s.artworks);
  const flags = useApp((s) => s.flags);
  const studioMode = useApp((s) => s.studioMode);
  const comments = useApp((s) => s.comments);
  const addComment = useApp((s) => s.addComment);
  const delComment = useApp((s) => s.delComment);
  const setEditFocus = useApp((s) => s.setEditFocus);
  const img = artworks.find((a) => a.id === id);
  const related = useMemo(
    () => (img ? artworks.filter((a) => a.cat === img.cat && a.id !== img.id).slice(0, 6) : []),
    [artworks, img]
  );
  const history = (img && comments[img.id]) || [];

  const [tier, setTier] = useState('print');
  const [size, setSize] = useState('A2');
  const [frame, setFrame] = useState('none');
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState({ author: 'Keeper', text: '' });
  const add = useCart((s) => s.add);
  const pushToast = useUI((s) => s.pushToast);
  const wishIds = useWish((s) => s.ids);
  const toggleWish = useWish((s) => s.toggle);
  const openLightbox = useUI((s) => s.openLightbox);
  const router = useRouter();

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!img) {
    return (
      <main className="page">
        <div className="page-hero"><div className="section-inner">
          <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 500 }}>This light has moved on.</h2>
          <p style={{ color: 'var(--ivory-dim)', margin: '10px 0 24px' }}>The piece you&apos;re looking for isn&apos;t in the house right now.</p>
          <Link className="btn btn-solid" href="/gallery">Back to the gallery <span className="dot"></span></Link>
        </div></div>
      </main>
    );
  }

  const wished = wishIds.includes(img.id);
  const unit = linePrice({ id: img.id, tier, size: tier === 'print' ? size : null, frame: tier === 'print' ? frame : null, price: img[TIERS[tier].key] });
  const editionNo = String((parseInt(img.id.slice(3), 36) % 21) + 4).padStart(2, '0');

  const addToCart = (e) => {
    if (!flags.cart) { pushToast('Enquiry noted —', 'the house will write back about this piece'); return; }
    add({ id: img.id, tier, size: tier === 'print' ? size : null, frame: tier === 'print' ? frame : null, qty, price: img[TIERS[tier].key] });
    const stageImg = document.querySelector('.stage-box img');
    flyToCart(stageImg, img.img);
    /* a whisper of gold where the light was taken */
    if (e && e.clientX) celebrate(e.clientX, e.clientY, { count: 14, radius: 58 });
    else if (stageImg) {
      const r = stageImg.getBoundingClientRect();
      celebrate(r.left + r.width / 2, r.top + r.height / 2, { count: 14, radius: 58 });
    }
    pushToast('Added to cart —', `${img.t}, ${TIERS[tier].label.toLowerCase()}${tier === 'print' && frame !== 'none' ? ' · ' + frameLabel(frame).toLowerCase() : ''}`);
  };

  return (
    <MaintenanceGate>
      <main className="page-fade page">
        <div className="page-hero" style={{ paddingBottom: 0 }}>
          <div className="glowbg"></div>
          <div className="section-inner">
            <div className="crumbs">
              <Link href="/">Home</Link><span className="sep">/</span>
              <Link href="/gallery">Gallery</Link><span className="sep">/</span>
              <Link href="/gallery" onClick={() => useUI.getState().setFilter('cat', img.cat)}>{img.catLabel}</Link><span className="sep">/</span>
              <span className="cur">{img.t}</span>
            </div>
          </div>
        </div>

        <div className="art-grid">
          <div className="art-stage">
            <Stage img={img} frame={frame} size={size} flags={flags} />
            <div className="acquire-band">
              <div className="acquire"><span className="ic">{I.image({})}</span><span className="n">Museum giclée</span><span className="d">308gsm cotton rag, century-rated pigment inks</span></div>
              <div className="acquire"><span className="ic">{I.id({})}</span><span className="n">Edition certificate</span><span className="d">Numbered, keeper-signed, with provenance card</span></div>
              <div className="acquire"><span className="ic">{I.mail({})}</span><span className="n">Story card</span><span className="d">Where the frame was made and why it worked</span></div>
              <div className="acquire"><span className="ic">{I.pin({})}</span><span className="n">Hanging & care kit</span><span className="d">Spacing card, gloves and a light-level note</span></div>
            </div>
            <div className="cert">
              <div className="c-head">
                <span className="t">Certificate of authenticity</span>
                <GLSeal size={54} dur={30} />
              </div>
              <div className="c-body">
                <div className="sig">
                  <div className="c-title">{img.t}</div>
                  <div className="c-meta">
                    Edition <b>№ {editionNo} / 25</b> · {img.by} · {img.loc} · {img.time}<br />
                    Giclée on Hahnemühle Photo Rag · verified by the house QC
                  </div>
                  <div className="c-sign">The Keeper, {new Date().getFullYear()}</div>
                </div>
              </div>
            </div>
            <SizeScale size={size} img={img} />
          </div>

          <div className="art-side">
            <span className="eyebrow">{img.catLabel} · {img.pal}</span>
            <h1>{img.t}</h1>
            <p className="by">by <b>{img.by}</b> · {img.loc} · {img.time}</p>
            {img.tale ? (
              <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '1.14rem', color: 'var(--gold-bright)', marginBottom: 12, lineHeight: 1.45 }}>{img.tale}</p>
            ) : null}
            <p className="art-story">{img.story} {img.ed ? <em>{img.ed}.</em> : null}</p>

            <div className="specs-band">
              <div className="spec-chip"><div className="k">Camera</div><div className="v">{img.cam}</div></div>
              <div className="spec-chip"><div className="k">Palette</div><div className="v">{img.pal}</div></div>
              <div className="spec-chip"><div className="k">Edition</div><div className="v">{img.ed || '№ ' + editionNo + ' / 25'}</div></div>
              <div className="spec-chip"><div className="k">World</div><div className="v">{img.catLabel}</div></div>
              <div className="spec-chip"><div className="k">Frame</div><div className="v">{img.w} × {img.h} px master</div></div>
              <div className="spec-chip"><div className="k">Licence</div><div className="v">Personal + commercial</div></div>
            </div>

            <div className="tiers" style={{ marginTop: 24 }}>
              {Object.entries(TIERS).map(([k, t]) => (
                <button key={k} className={'tier' + (tier === k ? ' sel' : '')} onClick={() => { setTier(k); if (k !== 'print') setSize('A2'); }}>
                  <span className="radio"></span>
                  <span className="ti"><span className="n">{t.label}</span><span className="d">{t.desc}</span></span>
                  {flags.prices ? <span className="pr">{money(img[t.key])}</span> : null}
                </button>
              ))}
            </div>

            {tier === 'print' ? (
              <>
                <div className="sizes" style={{ marginTop: 12 }}>
                  {SIZES.map((s) => (
                    <button key={s.id} className={'size-btn' + (size === s.id ? ' sel' : '')} onClick={() => setSize(s.id)}>
                      {s.label}{s.add ? ` +${money(s.add)}` : ''}
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: 12 }}>
                  <div className="fchips">
                    {FRAMES.map((f) => (
                      <button key={f.id} className={'fchip' + (frame === f.id ? ' sel' : '')} onClick={() => setFrame(f.id)}>
                        <span className="sw" style={{ background: f.sw }}></span>
                        <span className="fl">{f.label}</span>
                        <span className="fp">{f.add ? '+' + money(f.add) : 'included'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : null}

            <div className="lb-buy" style={{ marginTop: 18 }}>
              <div className="qty">
                <button aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span className="qv">{qty}</span>
                <button aria-label="Increase" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
              </div>
              <button className="btn btn-solid" style={{ flex: 1 }} onClick={addToCart}>
                {flags.cart ? 'Add to cart' : 'Request this piece'} <span className="dot"></span>
              </button>
              {flags.wishlist ? (
                <button className="icon-btn" aria-label="Wishlist" style={{ border: '1px solid var(--line-strong)', width: 46, height: 46, flex: 'none' }}
                  onClick={() => { toggleWish(img.id); pushToast(wished ? 'Removed from wishlist —' : 'Saved to wishlist —', img.t); }}>
                  {wished ? I.heartFill({ width: 17, height: 17, style: { color: 'var(--signal)' } }) : I.heart({ width: 17, height: 17 })}
                </button>
              ) : null}
            </div>

            <div className="bundle-note">
              {I.layers({})}
              <span><b>Pairings:</b> any 2 prints take <b>15% off</b> · any 3 take <b>20% off</b> — applied automatically at checkout.</span>
            </div>

            {flags.prices ? (
              <div className="lb-total">
                <span className="k">Total</span>
                <span className="v">{usd(unit * qty)}</span>
              </div>
            ) : null}

            <div className="iod-actions" style={{ marginTop: 8 }}>
              <button className="btn" onClick={() => openLightbox(img.id)}>Quick view in lightbox</button>
              <button className="btn" onClick={() => { useUI.getState().setFilter('cat', img.cat); router.push('/gallery'); }}>
                More {img.catLabel.toLowerCase()}
              </button>
            </div>

            {studioMode ? (
              <div className="studio-bar">
                <span><b>Studio mode</b> — this piece is yours to shape.</span>
                <button className="btn-ghost" onClick={() => { setEditFocus(img.id, 'content'); router.push('/studio'); }}>
                  {I.edit({})} Edit in Studio
                </button>
                <button className="btn-ghost" onClick={() => document.getElementById('studio-notes').scrollIntoView({ behavior: 'smooth' })}>
                  {I.message({})} Annotate
                </button>
              </div>
            ) : null}

            {studioMode ? (
              <div id="studio-notes" style={{ marginTop: 18 }}>
                <h3 style={{ fontFamily: 'var(--serif)', fontWeight: 500, fontSize: '1.15rem', marginBottom: 12 }}>Keeper&apos;s annotations</h3>
                <div className="cm-list">
                  {history.length === 0 ? <p style={{ color: 'var(--ivory-faint)', fontSize: '0.85rem' }}>No notes on this piece yet.</p> : history.map((c) => (
                    <div className="cm" key={c.id}>
                      <div className="cm-top">
                        <span className="cm-who">{c.author}</span>
                        <span className="cm-ago">{timeAgo(c.at)}</span>
                        <button className="cm-del" aria-label="Delete note" onClick={() => delComment(img.id, c.id)}>{I.trash({})}</button>
                      </div>
                      <p>{c.text}</p>
                    </div>
                  ))}
                </div>
                <div className="field" style={{ marginTop: 10 }}>
                  <label>Author</label>
                  <input value={note.author} onChange={(e) => setNote({ ...note, author: e.target.value })} style={{ maxWidth: 220 }} />
                </div>
                <div className="field">
                  <label>Note</label>
                  <textarea value={note.text} placeholder="Print check, framing advice, provenance…" onChange={(e) => setNote({ ...note, text: e.target.value })} />
                </div>
                <button className="btn" style={{ marginTop: 4 }} onClick={() => {
                  if (!note.text.trim()) return;
                  addComment(img.id, note.author, note.text.trim());
                  setNote({ author: 'Keeper', text: '' });
                  pushToast('Annotation saved —', 'visible in the Studio as well');
                }}>{I.message({})} Save note</button>
              </div>
            ) : null}
          </div>
        </div>

        {related.length ? (
          <div className="related">
            <h3>Hangs beautifully <em>beside</em></h3>
            <div className="rel-grid">
              {related.map((r) => (
                <Link key={r.id} href={'/artwork/' + r.id} className="rel-card">
                  <img src={r.img} alt={r.t} loading="lazy" />
                  <span className="rl"><span className="t">{r.t}</span><span className="s">{r.by} · {r.loc}</span></span>
                </Link>
              ))}
            </div>
            <div className="bundle-note" style={{ marginTop: 22 }}>
              {I.heart({})}
              <span>Add any two of these as prints and the <b>Pairing −15%</b> applies itself. Three, and it becomes <b>The Wall −20%</b>.</span>
            </div>
          </div>
        ) : null}

        <div className="next-page">
          <div className="np-copy">
            <span className="k">Beyond single frames</span>
            <h3>Ready for more than one wall? <em>The house composes sets.</em></h3>
          </div>
          <Link className="btn btn-solid" href="/offerings">See the offerings <span className="dot"></span></Link>
        </div>
      </main>
    </MaintenanceGate>
  );
}

/* ---------- sticky stage: artwork / on your wall, zoomable ---------- */
function Stage({ img, frame, size, flags }) {
  const [view, setView] = useState('art');
  const [wall, setWall] = useState('ivory');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef(null);
  const wrapRef = useRef(null);
  const wallC = (WALLS.find((w) => w.id === wall) || WALLS[0]).c;

  const clampPan = (x, y, s, r) => {
    const mx = (r.width * (s - 1)) / 2, my = (r.height * (s - 1)) / 2;
    return { x: Math.max(-mx, Math.min(mx, x)), y: Math.max(-my, Math.min(my, y)) };
  };
  const applyZoom = (ns, cx, cy) => {
    const r = wrapRef.current.getBoundingClientRect();
    const s = Math.min(4, Math.max(1, ns));
    const px = (cx != null ? cx : r.left + r.width / 2) - (r.left + r.width / 2);
    const py = (cy != null ? cy : r.top + r.height / 2) - (r.top + r.height / 2);
    const k = s / zoom;
    setZoom(s);
    setPan(s <= 1.001 ? { x: 0, y: 0 } : clampPan(px - (px - pan.x) * k, py - (py - pan.y) * k, s, r));
  };
  useEffect(() => {
    if (view !== 'art') return;
    const el = wrapRef.current; if (!el) return;
    const onWheel = (e) => { e.preventDefault(); applyZoom(zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY); };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  });
  const onDown = (e) => {
    if (view !== 'art' || zoom <= 1.001) return;
    if (e.target.closest('.zbtn, .lb-view-toggle')) return;
    e.preventDefault();
    setDragging(true);
    dragRef.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    const d = dragRef.current; if (!d) return;
    const r = wrapRef.current.getBoundingClientRect();
    setPan(clampPan(d.px + (e.clientX - d.sx), d.py + (e.clientY - d.sy), zoom, r));
  };
  const onUp = () => { dragRef.current = null; setDragging(false); };

  return (
    <div className="art-stage">
      <div
        className={'lb-img' + (zoom > 1.001 ? ' zoomed' : '') + (dragging ? ' dragging' : '')}
        style={{ borderRadius: 20, border: '1px solid var(--line-strong)', position: 'relative' }}
        ref={wrapRef}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        onDoubleClick={(e) => { if (e.target.closest('.zbtn, .lb-view-toggle')) return; zoom > 1.05 ? (setZoom(1), setPan({ x: 0, y: 0 })) : applyZoom(2.3, e.clientX, e.clientY); }}
      >
        {view === 'art' ? (
          <>
            <div className="stage-box" style={{ aspectRatio: (img.w / img.h).toFixed(4) }}>
              <img className="lb-art" src={img.img} alt={img.t} draggable={false} style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }} />
              <span style={{ position: 'absolute', right: 14, bottom: 14, opacity: 0.85 }} aria-hidden="true">
                <GLSeal size={64} dur={34} />
              </span>
            </div>
            <div className="lb-zoom">
              <button className="zbtn" aria-label="Zoom out" onClick={() => applyZoom(zoom / 1.35)}>{I.minus({})}</button>
              <span className="zpct">{Math.round(zoom * 100)}%</span>
              <button className="zbtn" aria-label="Zoom in" onClick={() => applyZoom(zoom * 1.35)}>{I.plus({})}</button>
              <button className="zbtn zreset" aria-label="Reset zoom" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}>fit</button>
            </div>
          </>
        ) : (
          <div className="room" style={{ '--wall': wallC, aspectRatio: 'auto', height: 'clamp(340px, 62vh, 620px)', borderRadius: 0, margin: 0 }}>
            <div className="rbase"></div>
            <div className="rfloor"></div>
            <div className={'framed f-' + frame} style={{ '--ar': (img.w / img.h).toFixed(4), '--fh': FH[size] || 50 }}>
              <div className="mat"><img src={img.img} alt={img.t} draggable={false} /></div>
            </div>
            <div className="rglow"></div>
            <div className="rvig"></div>
            <div className="wall-dots" role="group" aria-label="Wall colour">
              {WALLS.map((w) => (
                <button key={w.id} className={'wdot' + (wall === w.id ? ' on' : '')} style={{ background: w.c }}
                  title={w.label} aria-label={w.label + ' wall'} aria-pressed={wall === w.id} onClick={() => setWall(w.id)}></button>
              ))}
            </div>
            <div className="room-tag">{size} · {frameLabel(frame)}</div>
          </div>
        )}
        <div className="lb-view-toggle">
          <button className={view === 'art' ? 'on' : ''} aria-pressed={view === 'art'} onClick={() => setView('art')}>Artwork</button>
          <button className={view === 'room' ? 'on' : ''} aria-pressed={view === 'room'} onClick={() => { setView('room'); setZoom(1); setPan({ x: 0, y: 0 }); }}>On your wall</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- size scale: honest centimetres against eye level ---------- */
function SizeScale({ size, img }) {
  const px = (cm) => cm * 1.5;
  const base = 312, eye = base - px(145);
  const dims = { A2: [42, 59], A1: [59, 84], A0: [84, 119] };
  const items = [
    { id: 'A2', label: 'A2 · 42×59cm', x: 150 },
    { id: 'A1', label: 'A1 · 59×84cm', x: 262 },
    { id: 'A0', label: 'A0 · 84×119cm', x: 402 },
  ];
  return (
    <div className="scale-wrap">
      <div className="sw-head">
        <span className="t">True to the centimetre</span>
        <span className="n">dashed line = gallery eye level · 145 cm</span>
      </div>
      <svg className="scale-svg" viewBox="0 0 640 352" role="img" aria-label="Print size scale against a two-metre ruler">
        <g stroke="rgba(240, 234, 217, 0.25)" strokeWidth="1">
          <line x1="60" y1="12" x2="60" y2={base} />
          {[0, 25, 50, 75, 100, 125, 150, 175, 200].map((cm) => (
            <g key={cm}>
              <line x1="54" y1={base - px(cm)} x2="66" y2={base - px(cm)} />
              <text x="44" y={base - px(cm) + 3.5} textAnchor="end" fontSize="9" fill="#7d8f81" fontFamily="Jost, sans-serif">{cm}</text>
            </g>
          ))}
        </g>
        <line x1="60" y1={eye} x2="620" y2={eye} stroke="#46d68c" strokeWidth="1" strokeDasharray="5 7" opacity="0.8" />
        <text x="616" y={eye - 7} textAnchor="end" fontSize="9" fill="#46d68c" fontFamily="Jost, sans-serif" letterSpacing="2">EYE LEVEL</text>
        <line x1="60" y1={base} x2="620" y2={base} stroke="rgba(201, 161, 95, 0.5)" strokeWidth="1.4" />
        {items.map((it) => {
          const [w, h] = dims[it.id];
          const on = it.id === size;
          const stroke = on ? '#46d68c' : 'rgba(201, 161, 95, 0.55)';
          return (
            <g key={it.id} opacity={on ? 1 : 0.7}>
              <rect x={it.x} y={base - px(h)} width={px(w)} height={px(h)} fill="none" stroke={stroke} strokeWidth={on ? 2 : 1.2} />
              <rect x={it.x + 7} y={base - px(h) + 7} width={px(w) - 14} height={px(h) - 14} fill="none" stroke={stroke} strokeWidth="0.7" opacity="0.5" />
              <text x={it.x + px(w) / 2} y={base - px(h) - 10} textAnchor="middle" fontSize="10" fill={on ? '#46d68c' : '#a7b8a9'} fontFamily="Jost, sans-serif" letterSpacing="1.5">{it.id}</text>
              <text x={it.x + px(w) / 2} y={base + 24} textAnchor="middle" fontSize="9.5" fill="#7d8f81" fontFamily="Jost, sans-serif">{it.label.split('· ')[1]}</text>
              {on ? <text x={it.x + px(w) / 2} y={base + 38} textAnchor="middle" fontSize="9" fill="#c9a15f" fontFamily="Jost, sans-serif" letterSpacing="2">— yours —</text> : null}
            </g>
          );
        })}
        <text x="60" y="348" fontSize="9.5" fill="#7d8f81" fontFamily="Jost, sans-serif" letterSpacing="2">CENTIMETRES · FRAMES SHOWN UNFRAMED, MAT NOT INCLUDED</text>
      </svg>
    </div>
  );
}
