'use client';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useCart } from '@/store/useCartStore';
import { useWish } from '@/store/useWishStore';
import { useUI } from '@/store/useUIStore';
import { flyToCart } from '@/lib/nav';
import { celebrate } from '@/lib/celebrate';
import { money } from '@/lib/format';
import { quoteFor } from '@/content/quotes';

/* The product card — the deep, quick read. 85×85 of the screen,
   60% light / 40% story: the image breathes on the left, the
   story, the price ladder and the way forward (wishlist, quick
   add, acquire-to-checkout, the full page, the concierge) all
   live in the scrollable right. */
export default function ProductCard() {
  const peekId = useUI((s) => s.peekId);
  const closePeek = useUI((s) => s.closePeek);
  const artworks = useApp((s) => s.artworks);
  const flags = useApp((s) => s.flags);
  const add = useCart((s) => s.add);
  const pushToast = useUI((s) => s.pushToast);
  const wishIds = useWish((s) => s.ids);
  const toggleWish = useWish((s) => s.toggle);
  const setAskTopic = useUI((s) => s.setAskTopic);
  const setConciergeOpen = useUI((s) => s.setConciergeOpen);
  const imgElRef = useRef(null);
  const router = useRouter();

  const img = peekId ? artworks.find((a) => a.id === peekId) : null;
  const open = !!img;
  const wished = img ? wishIds.includes(img.id) : false;
  const quote = img ? quoteFor(img.cat) : null;

  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape') closePeek(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open, closePeek]);

  if (!open) return null;

  const stop = (fn) => (e) => { e.stopPropagation(); fn(e); };

  const quickDigital = (e) => {
    if (!flags.cart) { pushToast('Enquiry noted —', 'the house will write back about this piece'); return; }
    add({ id: img.id, tier: 'digital', size: null, frame: null, qty: 1, price: img.pd });
    flyToCart(imgElRef.current, img.img);
    celebrate(e.clientX, e.clientY, { count: 12, radius: 54 });
    pushToast('Added to cart —', img.t + ' · digital download');
  };

  const acquirePrint = (e) => {
    if (!flags.cart) { pushToast('Enquiry noted —', 'the house will write back about this piece'); return; }
    add({ id: img.id, tier: 'print', size: 'A2', frame: 'none', qty: 1, price: img.pp });
    celebrate(e.clientX, e.clientY, { count: 16, radius: 64 });
    closePeek();
    router.push('/checkout');
  };

  return (
    <div className="pk-veil" role="dialog" aria-modal="true" aria-label={img.t} onClick={closePeek}>
      <article className="pk" style={{ '--pc': (img.c1 || '#46d68c') + 'cc' }} onClick={(e) => e.stopPropagation()}>
        <button className="pk-close" onClick={closePeek} aria-label="Close the product card">{I.close({ width: 20, height: 20 })}</button>

        {/* 60% — the light */}
        <div className="pk-light">
          <div className="pk-img-wrap">
            <img className="pk-img" ref={imgElRef} src={img.img} alt={img.t} draggable="false" />
            <span className="pk-corner tl"></span><span className="pk-corner tr"></span>
            <span className="pk-corner bl"></span><span className="pk-corner br"></span>
            {img.ed ? <span className="pk-ed">{img.ed}</span> : null}
          </div>
          {quote ? (
            <div className="pk-quote">
              <span className="q">“{quote.text}”</span>
              <span className="a">— {quote.by}</span>
            </div>
          ) : null}
        </div>

        {/* 40% — the story */}
        <div className="pk-text">
          <div className="pk-head">
            <span className="eyebrow">{img.catLabel} · {img.loc}</span>
            <h3 className="pk-title">{img.t}</h3>
            <p className="pk-by">{img.by} · {img.time}, {img.cam}</p>
          </div>

          <p className="pk-story">{img.story}</p>

          <dl className="pk-facts">
            <div><dt>Edition</dt><dd>{img.ed || 'Open'}</dd></div>
            <div><dt>Palette</dt><dd>{img.pal}</dd></div>
            <div><dt>Frame</dt><dd>{img.w}×{img.h}px master</dd></div>
            <div><dt>Printed</dt><dd>Hahnemühle 308gsm</dd></div>
          </dl>

          {flags.prices ? (
            <div className="pk-tiers">
              <div className="pk-tier"><span className="l">Digital download</span><span className="d">6000px master · licensed</span><span className="p">{money(img.pd)}</span></div>
              <div className="pk-tier"><span className="l">Fine-art print · A2</span><span className="d">Numbered giclée · from</span><span className="p">{money(img.pp)}</span></div>
              <div className="pk-tier"><span className="l">Exclusive buyout</span><span className="d">Full rights · withdrawn</span><span className="p">{money(img.px)}</span></div>
            </div>
          ) : null}

          <div className="pk-actions">
            {flags.cart ? (
              <button className="btn btn-solid" onClick={acquirePrint}>Acquire the print — checkout <span className="dot"></span></button>
            ) : (
              <button className="btn btn-solid" onClick={acquirePrint}>Enquire about this piece <span className="dot"></span></button>
            )}
            <div className="pk-row">
              {flags.cart ? (
                <button className="pk-ghost" onClick={quickDigital}>{I.download({ width: 15, height: 15 })} Digital · {money(img.pd)}</button>
              ) : null}
              {flags.wishlist ? (
                <button className={'pk-ghost' + (wished ? ' on' : '')} onClick={stop(() => {
                  toggleWish(img.id);
                  pushToast(wished ? 'Removed from wishlist —' : 'Saved to wishlist —', img.t);
                })}>
                  {wished ? I.heartFill({ width: 15, height: 15 }) : I.heart({ width: 15, height: 15 })} {wished ? 'Saved' : 'Wishlist'}
                </button>
              ) : null}
            </div>
            <div className="pk-row pk-links">
              <button className="pk-link" onClick={() => { closePeek(); router.push('/artwork/' + img.id); }}>
                Open the full story {I.arrow({ width: 14, height: 14 })}
              </button>
              <button className="pk-link" onClick={() => { setAskTopic({ kind: 'artwork', id: img.id }); setConciergeOpen(true); }}>
                {I.message({ width: 14, height: 14 })} Ask the house about this piece
              </button>
            </div>
          </div>
          <p className="pk-note">Any two prints take 15% off, any three 20% — the cart does the rest.</p>
        </div>
      </article>
    </div>
  );
}
