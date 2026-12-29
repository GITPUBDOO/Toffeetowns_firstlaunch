'use client';
import Reveal from '@/components/Reveal';
import { I } from '@/components/Icons';
import Titbit from '@/components/home/Titbit';
import { useApp } from '@/store/useAppStore';
import { useCart } from '@/store/useCartStore';
import { useUI } from '@/store/useUIStore';
import { flyToCart } from '@/lib/nav';
import { money } from '@/lib/format';
import { todayLabel } from '@/lib/format';

/* The image of the day — today's green light, with its story,
   its meta grid, and the Conservatory titbit beneath. */
export default function ImageOfDay() {
  const artworks = useApp((s) => s.artworks);
  const flags = useApp((s) => s.flags);
  const pushToast = useUI((s) => s.pushToast);
  const openLightbox = useUI((s) => s.openLightbox);
  const add = useCart((s) => s.add);
  const img = artworks.find((a) => a.id === 'gl-02') || artworks[0];
  if (!img) return null;
  const addPrint = (e) => {
    if (!flags.cart) { pushToast('Enquiry noted —', 'the house will write back about this piece'); return; }
    const card = e.currentTarget.closest('.iod');
    add({ id: img.id, tier: 'print', size: 'A2', frame: 'none', qty: 1, price: img.pp });
    flyToCart(card.querySelector('.iod-frame img'), img.img);
    pushToast('Added to cart —', img.t + ' · fine-art print');
  };
  return (
    <section className="section band-2" id="iod">
      <div className="section-inner">
        <div className="iod">
          <Reveal className="iod-frame" img>
            <div className="ribbon"><i></i>Today · {todayLabel()}</div>
            <img src={img.img} alt={img.t} />
            <span className="corner c-tl"></span><span className="corner c-tr"></span>
            <span className="corner c-bl"></span><span className="corner c-br"></span>
          </Reveal>
          <div>
            <Reveal className="iod-copy" delay={0.1}>
              <span className="eyebrow">Image of the day</span>
              <h2>{img.t}</h2>
              <p className="by">by <b>{img.by}</b> · {img.loc} · {img.time}</p>
              <p className="iod-story">{img.story}</p>
              <div className="meta-grid">
                <div className="meta-cell"><div className="k">Camera</div><div className="v">{img.cam}</div></div>
                <div className="meta-cell"><div className="k">Palette</div><div className="v">{img.pal}</div></div>
                <div className="meta-cell"><div className="k">World</div><div className="v">{img.catLabel}</div></div>
                <div className="meta-cell"><div className="k">Edition</div><div className="v">{img.ed || 'Open'}</div></div>
              </div>
              <div className="iod-actions">
                {flags.prices ? (
                  <div className="iod-price">{money(img.pp)}<small>fine-art print · unframed</small></div>
                ) : null}
                <button className="btn btn-solid" onClick={addPrint}>Add today&apos;s print <span className="dot"></span></button>
                <button className="btn" onClick={() => openLightbox(img.id)}>Full story</button>
              </div>
            </Reveal>
            <Titbit set="worlds" kicker="The Conservatory titbit" />
          </div>
        </div>
      </div>
    </section>
  );
}
