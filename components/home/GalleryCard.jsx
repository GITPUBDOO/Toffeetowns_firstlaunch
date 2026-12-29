'use client';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useCart } from '@/store/useCartStore';
import { useWish } from '@/store/useWishStore';
import { useUI } from '@/store/useUIStore';
import { flyToCart } from '@/lib/nav';
import { celebrate } from '@/lib/celebrate';
import { money } from '@/lib/format';

/* The workhorse card — masonry cell for any artwork list.
   Click opens the product card (the deep, quick read); the quick
   row keeps the lightbox, the wishlist, the one-tap add for the
   entry tier and the duet (compare any two side by side). */
export default function GalleryCard({ img, list }) {
  const flags = useApp((s) => s.flags);
  const add = useCart((s) => s.add);
  const pushToast = useUI((s) => s.pushToast);
  const openLightbox = useUI((s) => s.openLightbox);
  const openPeek = useUI((s) => s.openPeek);
  const wishIds = useWish((s) => s.ids);
  const toggleWish = useWish((s) => s.toggle);
  const wished = wishIds.includes(img.id);
  const duetIds = useUI((s) => s.duet);
  const toggleDuet = useUI((s) => s.toggleDuet);
  const inDuet = duetIds.includes(img.id);

  const toggleDuet_ = (e) => {
    e.stopPropagation();
    const joining = !inDuet;
    toggleDuet(img.id);
    if (joining) celebrate(e.clientX, e.clientY, { count: 10, radius: 44 });
    pushToast(joining ? 'Joined the duet —' : 'Released from the duet —', img.t + (joining && duetIds.length >= 2 ? ' · the first light steps back' : ''));
  };

  const quickAdd = (e) => {
    e.stopPropagation();
    if (!flags.cart) { pushToast('Enquiry noted —', 'the house will write back about this piece'); return; }
    add({ id: img.id, tier: 'digital', size: null, frame: null, qty: 1, price: img.pd });
    flyToCart(e.currentTarget.closest('.gcard').querySelector('img'), img.img);
    pushToast('Added to cart —', img.t + ' · digital download');
  };
  const stop = (fn) => (e) => { e.stopPropagation(); fn(e); };

  return (
    <article
      className={'gcard' + (inDuet ? ' in-duet' : '')}
      style={{ '--dc': (img.c1 || '#46d68c') + 'cc' }}
      data-cursor="view"
      onClick={() => openPeek(img.id)}
      role="button"
      aria-label={'View ' + img.t + ' by ' + img.by}
    >
      <div className="ph" data-loupe>
        <img src={img.img} alt={img.t} loading="lazy" />
        <span className="frame-draw"></span>
        {img.ed ? <span className="badge-ed">{img.ed}</span> : null}
        <div className="quick" onClick={(e) => e.stopPropagation()}>
          <button className={'qbtn' + (inDuet ? ' on' : '')} aria-label="Add to the duet" title="Compare in the duet"
            onClick={stop(toggleDuet_)}>
            {I.duet({})}
          </button>
          {flags.wishlist ? (
            <button className={'qbtn' + (wished ? ' on' : '')} aria-label="Wishlist" title="Wishlist"
              onClick={stop(() => { toggleWish(img.id); pushToast(wished ? 'Removed from wishlist —' : 'Saved to wishlist —', img.t); })}>
              {wished ? I.heartFill({}) : I.heart({})}
            </button>
          ) : null}
          <button className="qbtn" aria-label="Quick view" title="Quick view"
            onClick={stop(() => openLightbox(img.id))}>
            {I.eye({})}
          </button>
          {flags.cart ? (
            <button className="qbtn" aria-label="Add digital download" title="Add digital download" onClick={quickAdd}>
              {I.bag({})}
            </button>
          ) : null}
        </div>
        <div className="info">
          <div>
            <div className="t">{img.t}</div>
            <div className="s">{img.by} · {img.loc}</div>
          </div>
          {flags.prices ? <div className="p">from {money(img.pd)}</div> : null}
        </div>
      </div>
    </article>
  );
}
