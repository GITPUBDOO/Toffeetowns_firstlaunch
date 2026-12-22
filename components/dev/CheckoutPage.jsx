'use client';
/* Private developer preview: a calm path, three steps and a greenlight.
   Your details → the payment (a demonstration gateway: no
   card is charged, nothing is stored) → the review. A quote
   keeps each step company; the concierge is one tap away. */
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import MaintenanceGate from '@/components/MaintenanceGate';
import Reveal from '@/components/Reveal';
import GLSeal from '@/components/GLSeal';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useCart, linePrice, cartSubtotal, bundleFor, bundleDiscount } from '@/store/useCartStore';
import { useUI } from '@/store/useUIStore';
import { money } from '@/lib/format';
import { CHECKOUT_QUOTES, quoteOfDay } from '@/content/quotes';

const STEPS = [
  { id: 'details', label: 'Your details', icon: I.id },
  { id: 'payment', label: 'The payment', icon: I.cam },
  { id: 'review', label: 'The review', icon: I.check },
];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const orderId = useCart((s) => s.orderId);
  const placeOrder = useCart((s) => s.placeOrder);
  const dismissOrder = useCart((s) => s.dismissOrder);
  const artworks = useApp((s) => s.artworks);
  const setAskTopic = useUI((s) => s.setAskTopic);
  const setConciergeOpen = useUI((s) => s.setConciergeOpen);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [errs, setErrs] = useState({});
  const [f, setF] = useState({ name: '', email: '', address: '', city: '', country: '', cardName: '', cardNo: '', exp: '', cvc: '' });
  const set = (k) => (e) => {
    let v = e.target.value;
    if (k === 'cardNo') v = v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    if (k === 'exp') { v = v.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); }
    if (k === 'cvc') v = v.replace(/\D/g, '').slice(0, 4);
    setF((s) => ({ ...s, [k]: v }));
    setErrs((s) => ({ ...s, [k]: undefined }));
  };

  const subtotal = cartSubtotal(items);
  const bundle = bundleFor(items);
  const discount = bundleDiscount(items);
  const total = subtotal - discount;
  const quote = done ? CHECKOUT_QUOTES.done : CHECKOUT_QUOTES[STEPS[step].id];

  const lines = useMemo(() => items.map((it) => ({
    ...it,
    name: it.kind === 'offering' ? it.name : (artworks.find((a) => a.id === it.id) || {}).t || 'Artwork',
    unit: linePrice(it),
  })), [items, artworks]);

  const validate = () => {
    const e = {};
    if (step === 0) {
      if (f.name.trim().length < 2) e.name = 'The house likes a name to greet';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'A real email — the receipt and the files travel there';
      if (f.address.trim().length < 4) e.address = 'Where should the light be delivered?';
      if (f.city.trim().length < 2) e.city = 'The city, please';
      if (f.country.trim().length < 2) e.country = 'The country, please';
    }
    if (step === 1) {
      if (f.cardName.trim().length < 2) e.cardName = 'The name pressed into the card';
      if (f.cardNo.replace(/\s/g, '').length !== 16) e.cardNo = 'Sixteen digits, in four calm groups';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.exp)) e.exp = 'MM/YY';
      else {
        const [mm, yy] = f.exp.split('/').map(Number);
        const exp = new Date(2000 + yy, mm, 0);
        if (exp < new Date()) e.exp = 'This card has drifted into the past';
      }
      if (f.cvc.length < 3) e.cvc = '3–4 digits';
    }
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, 2)); };
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const confirm = () => {
    if (!validate()) return;
    placeOrder();
    setDone(true);
    window.scrollTo(0, 0);
  };

  const field = (k, label, ph, opts = {}) => (
    <label className={'co-field' + (errs[k] ? ' err' : '') + (opts.half ? ' half' : '')}>
      <span>{label}</span>
      {opts.textarea ? (
        <textarea value={f[k]} onChange={set(k)} placeholder={ph} rows={2} />
      ) : (
        <input value={f[k]} onChange={set(k)} placeholder={ph} inputMode={opts.numeric ? 'numeric' : undefined} autoComplete={opts.ac} />
      )}
      {errs[k] ? <em>{errs[k]}</em> : null}
    </label>
  );

  return (
    <MaintenanceGate>
      <main className="page co-page">
        <div className="page-hero">
          <div className="glowbg"></div>
          <div className="section-inner">
            <div className="crumbs"><a href="/">Home</a><span className="sep">/</span><span className="cur">Checkout</span></div>
            <Reveal className="section-head">
              <span className="eyebrow">The quiet counter</span>
              <h2>Three steps, then <em>the greenlight</em></h2>
              <p className="co-q">“{quote.text}” <span>— {quote.by}</span></p>
            </Reveal>
          </div>
        </div>

        {done || (orderId && items.length === 0) ? (
          <div className="section-inner co-done">
            <Reveal className="co-done-card">
              <GLSeal size={110} dur={30} />
              <h3>You&apos;re greenlit.</h3>
              <p>Order <b>{orderId}</b> is confirmed — a receipt is on its way to <b>{f.email || 'your inbox'}</b>. The prints are being numbered; the story cards are being written.</p>
              <p className="co-q small">“{CHECKOUT_QUOTES.done.text}” <span>— {CHECKOUT_QUOTES.done.by}</span></p>
              <div className="co-done-row">
                <button className="btn btn-solid" onClick={() => { dismissOrder(); router.push('/gallery'); }}>Find the next light <span className="dot"></span></button>
                <button className="btn" onClick={() => { dismissOrder(); router.push('/'); }}>Back home</button>
              </div>
            </Reveal>
          </div>
        ) : items.length === 0 ? (
          <div className="section-inner co-done">
            <Reveal className="co-done-card">
              <h3>The counter is quiet.</h3>
              <p>Nothing has been chosen yet — the gallery is patient, and the pairing waits for two.</p>
              <p className="co-q small">“{quoteOfDay().text}” <span>— {quoteOfDay().by}</span></p>
              <div className="co-done-row">
                <button className="btn btn-solid" onClick={() => router.push('/gallery')}>Open the gallery <span className="dot"></span></button>
              </div>
            </Reveal>
          </div>
        ) : (
          <div className="section-inner co-grid">
            {/* the form rail */}
            <Reveal className="co-form">
              <div className="co-steps">
                {STEPS.map((s, i) => (
                  <button key={s.id} className={'co-step' + (i === step ? ' on' : '') + (i < step ? ' was' : '')}
                    onClick={() => { if (i < step) setStep(i); }} disabled={i > step}>
                    <span className="n">{i < step ? I.check({ width: 13, height: 13 }) : i + 1}</span>
                    <span className="l">{s.label}</span>
                  </button>
                ))}
              </div>

              {step === 0 ? (
                <div className="co-card">
                  <h4>Where the light should travel</h4>
                  <div className="co-fields">
                    {field('name', 'Your name', 'Amélie Roux', { ac: 'name' })}
                    {field('email', 'Email', 'you@somewhere.earth', { ac: 'email' })}
                    {field('address', 'Address', '12 Rue des Plantes', { textarea: true, ac: 'street-address' })}
                    {field('city', 'City', 'Paris', { half: true, ac: 'address-level2' })}
                    {field('country', 'Country', 'France', { half: true, ac: 'country-name' })}
                  </div>
                </div>
              ) : step === 1 ? (
                <div className="co-card">
                  <h4>The payment <span className="co-demo">demonstration gateway · no card is charged</span></h4>
                  <div className="co-fields">
                    {field('cardName', 'Name on card', 'AMÉLIE ROUX', { ac: 'cc-name' })}
                    {field('cardNo', 'Card number', '4242 4242 4242 4242', { numeric: true, ac: 'cc-number' })}
                    {field('exp', 'Expiry', 'MM/YY', { half: true, numeric: true, ac: 'cc-exp' })}
                    {field('cvc', 'CVC', '•••', { half: true, numeric: true, ac: 'cc-csc' })}
                  </div>
                  <p className="co-safe">{I.check({ width: 13, height: 13 })} This build is a concept — the form validates like a real gateway, but nothing is charged and nothing is stored anywhere.</p>
                </div>
              ) : (
                <div className="co-card">
                  <h4>One last look</h4>
                  <dl className="co-review">
                    <div><dt>Deliver to</dt><dd>{f.name} · {f.address}, {f.city}, {f.country}</dd></div>
                    <div><dt>Receipt to</dt><dd>{f.email}</dd></div>
                    <div><dt>Card</dt><dd>•••• •••• •••• {f.cardNo.replace(/\s/g, '').slice(-4)} · {f.exp}</dd></div>
                    <div><dt>Pairing</dt><dd>{bundle.label ? bundle.label + ' · −' + Math.round(bundle.pct * 100) + '%' : 'None yet — two prints take 15%'}</dd></div>
                  </dl>
                  <p className="co-safe">{I.check({ width: 13, height: 13 })} Carbon-neutral shipping · free over $150 · prints leave the house in 3–5 days.</p>
                </div>
              )}

              <div className="co-nav">
                {step > 0 ? <button className="btn" onClick={back}>{I.arrowLeft({ width: 15, height: 15 })} Back</button> : <span></span>}
                {step < 2 ? (
                  <button className="btn btn-solid" onClick={next}>Continue <span className="dot"></span></button>
                ) : (
                  <button className="btn btn-solid" onClick={confirm}>Greenlit — confirm the order <span className="dot"></span></button>
                )}
              </div>
            </Reveal>

            {/* the summary rail */}
            <Reveal delay={0.12} className="co-summary">
              <h4>Your cart <span className="cnt">{items.length}</span></h4>
              <div className="co-lines">
                {lines.map((l) => (
                  <div className="co-line" key={l.key}>
                    <span className="n">{l.name} × {l.qty}</span>
                    <span className="p">{money(l.unit * l.qty)}</span>
                  </div>
                ))}
              </div>
              {bundle.label ? (
                <div className="co-bundle">
                  <span>{bundle.label} · −{Math.round(bundle.pct * 100)}% on prints</span>
                  <b>−{money(discount)}</b>
                </div>
              ) : null}
              <div className="co-total">
                <span>Total{bundle.label ? ' after pairing' : ''}</span>
                <b>{money(total)}</b>
              </div>
              <button className="co-ask" onClick={() => { setAskTopic({ kind: 'checkout' }); setConciergeOpen(true); }}>
                {I.message({ width: 14, height: 14 })} Questions about payment? Ask the house
              </button>
            </Reveal>
          </div>
        )}
      </main>
    </MaintenanceGate>
  );
}
