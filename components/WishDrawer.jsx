'use client';
import { Fragment } from 'react';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { useWish } from '@/store/useWishStore';
import { useCart } from '@/store/useCartStore';
import { useApp } from '@/store/useAppStore';
import { money } from '@/lib/format';
import { goSection } from '@/lib/nav';
import { usePathname, useRouter } from 'next/navigation';

export default function WishDrawer() {
  const wishOpen = useUI((s) => s.wishOpen);
  const setWish = useUI((s) => s.setWish);
  const pushToast = useUI((s) => s.pushToast);
  const ids = useWish((s) => s.ids);
  const toggle = useWish((s) => s.toggle);
  const add = useCart((s) => s.add);
  const openLightbox = useUI((s) => s.openLightbox);
  const artworks = useApp((s) => s.artworks);
  const pathname = usePathname();
  const router = useRouter();

  const move = (img) => {
    add({ id: img.id, tier: 'digital', size: null, frame: null, qty: 1, price: img.pd });
    toggle(img.id);
    pushToast('Moved to cart —', img.t);
  };
  return (
    <Fragment>
      <div className={`drawer-veil ${wishOpen ? 'open' : ''}`} onClick={() => setWish(false)}></div>
      <aside className={`drawer ${wishOpen ? 'open' : ''}`} aria-label="Wishlist">
        <div className="drawer-head">
          <h3>Wishlist <span className="cnt">{ids.length}</span></h3>
          <button className="icon-btn" aria-label="Close wishlist" onClick={() => setWish(false)}>{I.close({ width: 20, height: 20 })}</button>
        </div>
        {ids.length === 0 ? (
          <div className="drawer-body">
            <div className="drawer-empty">
              <span className="orb">{I.heart({ width: 26, height: 26 })}</span>
              <p>Nothing saved yet — tap the heart on any image you love.</p>
              <button className="btn" onClick={() => { setWish(false); goSection(router, pathname, '#gallery'); }}>Find something lovely</button>
            </div>
          </div>
        ) : (
          <div className="drawer-body">
            {ids.map((id) => {
              const img = artworks.find((a) => a.id === id);
              if (!img) return null;
              return (
                <div className="dline" key={id}>
                  <img src={img.img} alt={img.t} onClick={() => openLightbox(id)} style={{ cursor: 'pointer' }} />
                  <div>
                    <div className="t">{img.t}</div>
                    <div className="m">{img.by} · {img.loc}</div>
                    <div className="row">
                      <button className="btn" style={{ padding: '8px 16px', fontSize: 10 }} onClick={() => move(img)}>Move to cart</button>
                      <span className="p">{money(img.pd)}</span>
                    </div>
                    <button className="rm" onClick={() => toggle(id)}>{I.trash({ width: 12, height: 12 })} remove</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </aside>
    </Fragment>
  );
}
