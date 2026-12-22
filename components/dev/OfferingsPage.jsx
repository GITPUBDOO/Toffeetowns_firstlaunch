'use client';
/* Private developer preview. */
import { useState } from 'react';
import MaintenanceGate from '@/components/MaintenanceGate';
import Reveal from '@/components/Reveal';
import GLSeal from '@/components/GLSeal';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useCart } from '@/store/useCartStore';
import { useUI } from '@/store/useUIStore';
import { OFFERINGS, HOUSE_WAY } from '@/content/offerings';
import { money } from '@/lib/format';
import { flyToCart } from '@/lib/nav';

export default function OfferingsPage() {
  const artworks = useApp((s) => s.artworks);
  const flags = useApp((s) => s.flags);
  const add = useCart((s) => s.add);
  const pushToast = useUI((s) => s.pushToast);
  const [consult, setConsult] = useState(null); /* offering being consulted */

  const byId = (id) => artworks.find((a) => a.id === id);
  const addOffering = (o, e) => {
    if (!flags.cart) { setConsult(o); return; }
    const cover = byId(o.coverId);
    add({ kind: 'offering', id: o.id, name: o.name, price: o.from, img: cover ? cover.img : '', qty: 1 });
    if (e && e.currentTarget) flyToCart(e.currentTarget.closest('.offer-card')?.querySelector('img'), cover ? cover.img : '');
    pushToast('Added to cart —', o.name);
  };

  return (
    <MaintenanceGate>
      <main className="page-fade page">
        <div className="page-hero">
          <div className="glowbg"></div>
          <div className="section-inner">
            <div className="crumbs">
              <a href="/">Home</a><span className="sep">/</span><span className="cur">Offerings</span>
            </div>
            <Reveal className="section-head" style={{ maxWidth: 860 }}>
              <span className="eyebrow">What the house offers</span>
              <h2>Anyone can sell a print.<br /><em>We deliver the moment it was taken.</em></h2>
              <p style={{ maxWidth: '62ch' }}>
                Greenlight is a photographic house, not a photo store. The prints are museum-grade and friendly-priced — but what people actually buy from us is composition: a wall curated for your room, a story commissioned around your people, an edition that closes at twenty-five, and exhibitions licensed whole.
              </p>
            </Reveal>
            <Reveal delay={0.12} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10 }}>
              <span className="dev-dot" style={{ color: 'var(--ivory-dim)', borderColor: 'var(--line-strong)' }}><i style={{ background: 'var(--signal)' }}></i>prints from $19</span>
              <span className="dev-dot" style={{ color: 'var(--ivory-dim)', borderColor: 'var(--line-strong)' }}><i style={{ background: 'var(--gold)' }}></i>pairs −15% · walls −20%</span>
              <span className="dev-dot" style={{ color: 'var(--ivory-dim)', borderColor: 'var(--line-strong)' }}><i style={{ background: 'var(--signal)' }}></i>consultations are free</span>
            </Reveal>
          </div>
        </div>

        <div className="section-inner">
          <Reveal className="shelf-strip" aria-label="Everything you can buy here">
            {[
              { icon: 'image', t: 'Digital masters', p: 'from $19' },
              { icon: 'layers', t: 'Fine-art prints', p: 'from $49' },
              { icon: 'heart', t: 'Framed pairs', p: '2 prints −15%' },
              { icon: 'book', t: 'Story Folios', p: 'from $129' },
              { icon: 'grid', t: 'Signature Walls', p: 'from $890' },
              { icon: 'cam', t: 'Commissions', p: 'from $1,900' },
              { icon: 'download', t: 'Vault editions', p: 'from $120' },
              { icon: 'id', t: 'Field Pass', p: '$79 / year' },
              { icon: 'gauge', t: 'Exhibitions', p: 'from $990' },
            ].map((s) => (
              <span className="shelf-chip" key={s.t}>
                {I[s.icon]({})}
                <span className="sc-t">{s.t}</span>
                <span className="sc-p">{s.p}</span>
              </span>
            ))}
          </Reveal>
          <div className="offer-grid">
            {OFFERINGS.map((o, i) => {
              const cover = byId(o.coverId);
              return (
                <Reveal key={o.id} delay={(i % 2) * 0.1} className="offer-card" style={{ gridColumn: i < 2 ? 'auto' : undefined }}>
                  <div className="oc-media">
                    {cover ? <img src={cover.img} alt={o.name} loading="lazy" /> : null}
                    <span className="oc-kicker">{o.kicker}</span>
                  </div>
                  <div className="oc-body">
                    <h3>{o.name}</h3>
                    <span className="oc-tg">{o.tagline}</span>
                    <p className="oc-sum">{o.summary}</p>
                    <ul className="oc-includes">
                      {o.includes.map((inc) => <li key={inc}>{inc}</li>)}
                    </ul>
                    <div className="oc-meta">
                      <span className="oc-price">
                        <span className="p">{money(o.from)}</span>
                        <span className="u">{o.unit}</span>
                      </span>
                      {o.cta === 'consult' ? (
                        <button className="btn btn-solid" onClick={() => setConsult(o)}>Free consultation <span className="dot"></span></button>
                      ) : (
                        <button className="btn btn-solid" onClick={(e) => addOffering(o, e)}>Add to cart</button>
                      )}
                      <span className="oc-time">{o.timeline}</span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="section-top" style={{ marginTop: 'clamp(50px, 8vh, 90px)' }}>
            <Reveal className="section-head">
              <span className="eyebrow">The house way</span>
              <h2>Three steps, <em>no surprises</em></h2>
            </Reveal>
          </div>
          <div className="way-grid">
            {HOUSE_WAY.map((w, i) => (
              <Reveal key={w.n} className="way" delay={i * 0.1}>
                <span className="n">{w.n}</span>
                <h4>{w.t}</h4>
                <p>{w.d}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="cert" style={{ marginTop: 'clamp(40px, 6vh, 60px)' }}>
            <div className="c-head">
              <span className="t">A note from the keeper</span>
              <GLSeal size={58} dur={32} />
            </div>
            <div className="c-body">
              <div className="sig">
                <div className="c-title" style={{ fontSize: '1.15rem' }}>
                  &ldquo;The house prices kindly on purpose — a first print should feel like a first green light, not an investment committee. The craft stays museum-grade; the door stays open.&rdquo;
                </div>
                <div className="c-sign">Mira Tanaka · Keeper of the green hour</div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="next-page">
          <div className="np-copy">
            <span className="k">Start with a single frame</span>
            <h3>Every offering begins <em>in the gallery</em></h3>
          </div>
          <a className="btn btn-solid" href="/gallery">Browse the gallery <span className="dot"></span></a>
        </div>
      </main>

      <ConsultModal offering={consult} onClose={() => setConsult(null)} />
    </MaintenanceGate>
  );
}

/* ---------- consultation modal → lands in the Studio inbox ---------- */
function ConsultModal({ offering, onClose }) {
  const addInbox = useApp((s) => s.addInbox);
  const pushToast = useUI((s) => s.pushToast);
  const [form, setForm] = useState({ name: '', email: '', notes: '' });
  const [bad, setBad] = useState(false);
  const open = !!offering;
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) { setBad(true); return; }
    addInbox({ kind: 'consult', name: form.name.trim(), email: form.email, offering: offering.name, notes: form.notes.trim() });
    pushToast('Request received —', 'the house writes back within a day');
    setForm({ name: '', email: '', notes: '' });
    setBad(false);
    onClose();
  };
  return (
    <div className={'modal-veil' + (open ? ' open' : '')} onClick={onClose} role="dialog" aria-modal="true" aria-label="Consultation request">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn" aria-label="Close" style={{ position: 'absolute', top: 14, right: 14 }} onClick={onClose}>
          {I.close({ width: 18, height: 18 })}
        </button>
        <span className="eyebrow">{offering ? offering.kicker : ''}</span>
        <h3>{offering ? 'A word about ' + offering.name : ''}</h3>
        <p className="sub">
          {offering
            ? `Tell us a little about the room or the story. The consultation is free, and the house writes back within a day. (${offering.timeline}.)`
            : ''}
        </p>
        <form onSubmit={submit} noValidate>
          <div className="f2">
            <div className={'field' + (bad && !form.name.trim() ? ' bad' : '')}>
              <label>Your name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Amara Diallo" />
            </div>
            <div className={'field' + (bad && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email) ? ' bad' : '')}>
              <label>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@somewhere.lovely" />
            </div>
          </div>
          <div className="field">
            <label>About the wall — or the story</label>
            <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="A three-metre wall, sage green, morning light — or: my grandmother's garden in June…" />
          </div>
          {bad ? <p style={{ color: '#ff8b7b', fontSize: '0.8rem', marginBottom: 12 }}>A name and a valid email, and we&apos;re away.</p> : null}
          <button className="btn btn-solid" style={{ width: '100%' }} type="submit">
            Send to the house <span className="dot"></span>
          </button>
        </form>
      </div>
    </div>
  );
}
