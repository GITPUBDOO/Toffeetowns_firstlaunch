'use client';
import { Fragment } from 'react';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';
import { useCart, linePrice, cartCount, cartSubtotal, bundleFor, bundleDiscount } from '@/store/useCartStore';
import GLSeal from '@/components/GLSeal';
import { SIZES, TIERS, frameLabel } from '@/content/site';
import { usd } from '@/lib/format';
import { goSection } from '@/lib/nav';
import { usePathname, useRouter } from 'next/navigation';

export default function CartDrawer() {
  const cartOpen = useUI((s) => s.cartOpen);
  const setCart = useUI((s) => s.setCart);
  const pushToast = useUI((s) => s.pushToast);
  const items = useCart((s) => s.items);
  const orderId = useCart((s) => s.orderId);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const dismissOrder = useCart((s) => s.dismissOrder);
  const openLightbox = useUI((s) => s.openLightbox);
  const artworks = useApp((s) => s.artworks);
  const pathname = usePathname();
  const router = useRouter();

  const subtotal = cartSubtotal(items);
  const bundle = bundleFor(items);
  const discount = bundleDiscount(items);
  const total = subtotal - discount;
  const checkout = () => {
    setCart(false);
    router.push('/checkout');
  };
  const browse = () => { setCart(false); goSection(router, pathname, '#gallery'); };

  const lineName = (it) => {
    if (it.kind === 'offering') return it.name;
    const img = artworks.find((a) => a.id === it.id);
    return img ? img.t : 'Artwork';
  };

  return (
    <Fragment>
      <div className={`drawer-veil ${cartOpen ? 'open' : ''}`} onClick={() => setCart(false)}></div>
      <aside className={`drawer ${cartOpen ? 'open' : ''}`} aria-label="Shopping cart">
        <div className="drawer-head">
          <h3>Your cart <span className="cnt">{cartCount(items)}</span></h3>
          <button className="icon-btn" aria-label="Close cart" onClick={() => setCart(false)}>{I.close({ width: 20, height: 20 })}</button>
        </div>
        {orderId ? (
          <div className="drawer-body">
            <div className="order-done">
              <GLSeal size={86} dur={30} />
              <h4>You&apos;re greenlit.</h4>
              <p>Order {orderId} confirmed. (Concept build — no payment was taken.)</p>
              <button className="btn" onClick={() => { dismissOrder(); setCart(false); }}>Keep browsing</button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer-body">
            <div className="drawer-empty">
              <span className="orb">{I.bag({ width: 26, height: 26 })}</span>
              <p>Your cart is waiting for its first green light.</p>
              <button className="btn" onClick={browse}>Browse the gallery</button>
            </div>
          </div>
        ) : (
          <Fragment>
            <div className="drawer-body">
              {items.map((it) => {
                const img = it.kind === 'offering' ? { img: it.img, t: it.name } : artworks.find((a) => a.id === it.id);
                if (!img) return null;
                return (
                  <div className="dline" key={it.key}>
                    <img src={img.img} alt={img.t} onClick={() => it.kind !== 'offering' && openLightbox(it.id)} style={{ cursor: 'pointer' }} />
                    <div>
                      <div className="t">{lineName(it)}</div>
                      <div className="m">
                        {it.kind === 'offering'
                          ? 'House offering'
                          : `${TIERS[it.tier].label}${it.size ? ' · ' + it.size : ''}${it.tier === 'print' && it.frame && it.frame !== 'none' ? ' · ' + frameLabel(it.frame) : ''}`}
                      </div>
                      <div className="row">
                        <div className="qty">
                          <button aria-label="Decrease" onClick={() => setQty(it.key, it.qty - 1)}>−</button>
                          <span className="qv">{it.qty}</span>
                          <button aria-label="Increase" onClick={() => setQty(it.key, it.qty + 1)}>+</button>
                        </div>
                        <span className="p">{usd(linePrice(it) * it.qty)}</span>
                      </div>
                      <button className="rm" onClick={() => remove(it.key)}>{I.trash({ width: 12, height: 12 })} remove</button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="drawer-foot">
              {bundle.pct > 0 ? (
                <div className="discount-row">
                  <span className="tag">{bundle.label} · −{Math.round(bundle.pct * 100)}% on prints</span>
                  <span>−{usd(discount)}</span>
                </div>
              ) : (
                <div className="bundle-meter">
                  <div className="bm-track">
                    <div className="bm-fill" style={{ width: Math.min(100, (bundle.printQty / 3) * 100) + '%' }}></div>
                  </div>
                  <div className="bm-label">
                    <span>Add <b>{bundle.need === 1 ? 'one more print' : bundle.need + ' more prints'}</b> — pairs take −15%, walls take −20%</span>
                    <span><b>{bundle.printQty}/2</b></span>
                  </div>
                </div>
              )}
              <div className="sumrow"><span className="k">Subtotal</span><span className="v">{usd(subtotal)}</span></div>
              {discount > 0 ? <div className="sumrow"><span className="k">Total after pairing</span><span className="v" style={{ color: 'var(--signal)' }}>{usd(total)}</span></div> : null}
              <span className="note">Free carbon-neutral shipping over $150 · prints ship in 3–5 days</span>
              <button className="btn btn-solid" style={{ width: '100%' }} onClick={checkout}>Greenlit — checkout <span className="dot"></span></button>
            </div>
          </Fragment>
        )}
      </aside>
    </Fragment>
  );
}
