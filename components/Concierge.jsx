'use client';
/* The house concierge — glass, not flesh. A colourful little
   orb bottom-right; a whisper of a nudge that goes away if
   ignored; a mini chat that answers from the house's own
   pages (works by name, prices, shipping, pairings, the
   checkout). Five turns is the mini glass's limit — then it
   opens the grand view. Nothing said here is stored, sent
   anywhere, or remembered after closing. */
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useCart } from '@/store/useCartStore';
import { useWish } from '@/store/useWishStore';
import { useUI } from '@/store/useUIStore';
import { houseAnswer, QUICK_TOPICS } from '@/lib/concierge';

let seq = 0;

export default function Concierge() {
  const open = useUI((s) => s.conciergeOpen);
  const setOpen = useUI((s) => s.setConciergeOpen);
  const askTopic = useUI((s) => s.askTopic);
  const setAskTopic = useUI((s) => s.setAskTopic);
  const pathname = usePathname();
  const router = useRouter();

  const [mode, setMode] = useState('mini');          /* mini | big */
  const [messages, setMessages] = useState([]);      /* {who, text, chips} — never persisted */
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [nudge, setNudge] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const isStudio = pathname === '/studio';
  const nudgeHide = useRef(null);

  /* the nudge — once per session, goes off if unnoticed */
  useEffect(() => {
    if (isStudio) return;
    if (sessionStorage.getItem('gl-nudged')) return;
    const t1 = setTimeout(() => {
      setNudge(true);
      const t2 = setTimeout(() => setNudge(false), 14000);
      nudgeHide.current = t2;
    }, 9000);
    return () => { clearTimeout(t1); clearTimeout(nudgeHide.current); };
  }, [isStudio]);

  /* seeded first answer (from the product card or checkout) */
  useEffect(() => {
    if (!open || !askTopic) return;
    const artworks = useApp.getState().artworks;
    let seed;
    if (askTopic.kind === 'artwork') {
      const a = artworks.find((x) => x.id === askTopic.id);
      seed = a
        ? { text: `About “${a.t}” — ${a.by}, ${a.loc}, ${a.ed || 'open edition'}, palette ${a.pal}. The ladder sits on the card beside me; the full page has the wall preview and the certificate. Ask me anything about it — shipping, framing, the pairing.`,
            chips: [{ label: 'Wishlist it', act: 'wish-one', arg: a.id }] }
        : null;
    } else if (askTopic.kind === 'checkout') {
      seed = { text: 'You\u2019re at the checkout — three calm steps: your details, the payment, the greenlight. The gateway here is a demonstration: no card is charged, nothing is stored. Pairings (−15% for two prints, −20% for three) apply automatically.', chips: [] };
    }
    if (seed) setMessages((m) => [...m, { who: 'house', ...seed }]);
    setAskTopic(null);
  }, [open, askTopic, setAskTopic]);

  /* focus + autoscroll */
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current && inputRef.current.focus(), 60);
  }, [open, mode]);
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  /* escape closes — but only when the glass is the topmost thing open */
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key !== 'Escape') return;
      const ui = useUI.getState();
      if (ui.peekId || ui.lbId || ui.duetOpen || ui.cartOpen || ui.wishOpen || ui.menuOpen || ui.paletteOpen) return;
      close();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);

  /* closing means forgetting — nothing is kept */
  const close = () => { setOpen(false); setMessages([]); setInput(''); setTyping(false); setMode('mini'); };

  const send = (raw) => {
    const text = (raw !== undefined ? raw : input).trim();
    if (!text || typing) return;
    setInput('');
    setMessages((m) => [...m, { who: 'you', text }]);
    setTyping(true);
    const answer = houseAnswer(text, {
      artworks: useApp.getState().artworks,
      flags: useApp.getState().flags,
    });
    setTimeout(() => {
      setMessages((m) => [...m, { who: 'house', text: answer.text, chips: answer.chips || [] }]);
      setTyping(false);
    }, 420 + Math.random() * 280);
  };

  const runChip = (chip) => {
    if (chip.act === 'ask') { send(chip.arg); return; }
    const ui = useUI.getState();
    if (chip.act === 'peek') { ui.openPeek(chip.arg); close(); return; }
    if (chip.act === 'wish-one') {
      const w = useWish.getState();
      w.toggle(chip.arg);
      const a = useApp.getState().artworks.find((x) => x.id === chip.arg);
      ui.pushToast('Saved to wishlist —', a ? a.t : '');
      setMessages((m) => [...m, { who: 'house', text: 'Saved. The heart drawer keeps it warm — the wishlist button in the top bar.', chips: [] }]);
      return;
    }
    if (chip.act === 'cart') { close(); ui.setCart(true); return; }
    if (chip.act === 'duet') {
      if (ui.duet.length === 2) { close(); ui.setDuetOpen(true); }
      else ui.pushToast('The duet holds two —', 'pick works with the twin-frame icon on gallery cards');
      return;
    }
    if (chip.act === 'filter') { close(); ui.setFilter('cat', chip.arg); router.push('/gallery'); return; }
    close();
    if (chip.act === 'gallery') router.push('/gallery');
    if (chip.act === 'offerings') router.push('/offerings');
    if (chip.act === 'studio') router.push('/studio');
    if (chip.act === 'checkout') router.push('/checkout');
  };

  if (isStudio) return null;

  const userTurns = messages.filter((m) => m.who === 'you').length;
  const capped = mode === 'mini' && userTurns >= 5;

  const bubble = (m, i) => (
    <div key={i} className={'cg-msg ' + (m.who === 'you' ? 'you' : 'house')}>
      {m.who === 'house' ? <span className="cg-mark">{I.lens({ width: 12, height: 12 })}</span> : null}
      <div className="cg-bubble">
        {m.text}
        {m.chips && m.chips.length ? (
          <div className="cg-chips">
            {m.chips.map((c, j) => (
              <button key={j} className="cg-chip" onClick={() => runChip(c)}>{c.label}</button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );

  return (
    <>
      {/* the orb */}
      <button
        className={'cg-orb' + (open ? ' on' : '') + (nudge ? ' glow' : '')}
        onClick={() => { setNudge(false); sessionStorage.setItem('gl-nudged', '1'); open ? close() : setOpen(true); }}
        aria-label={open ? 'Close the concierge' : 'Ask the house — the concierge'}
        title="Ask the house"
      >
        <span className="cg-orb-core">{open ? I.close({ width: 18, height: 18 }) : I.message({ width: 19, height: 19 })}</span>
      </button>

      {/* the nudge */}
      {nudge && !open ? (
        <div className="cg-nudge" onClick={() => { setNudge(false); sessionStorage.setItem('gl-nudged', '1'); setOpen(true); }} role="status">
          Questions about the house? Ask away — <em>nothing is stored</em>.
          <i className="cg-nudge-x" onClick={(e) => { e.stopPropagation(); setNudge(false); sessionStorage.setItem('gl-nudged', '1'); }}>{I.close({ width: 12, height: 12 })}</i>
        </div>
      ) : null}

      {/* mini + big share one transcript */}
      {open ? (
        mode === 'mini' ? (
          <div className="cg-panel" role="dialog" aria-label="The concierge">
            <header className="cg-head">
              <span className="cg-head-orb">{I.lens({ width: 15, height: 15 })}</span>
              <div className="cg-head-t">
                <b>The concierge</b>
                <small>glass, not flesh · nothing stored</small>
              </div>
              <button className="cg-hbtn" onClick={() => setMode('big')} aria-label="Open the grand view" title="The grand view">{I.grid({ width: 15, height: 15 })}</button>
              <button className="cg-hbtn" onClick={close} aria-label="Close">{I.close({ width: 15, height: 15 })}</button>
            </header>
            <div className="cg-list" ref={listRef}>
              {messages.length === 0 && !typing ? (
                <div className="cg-hello">
                  <p>Ask about any work by name, the prints, shipping, the pairings — or tap a topic.</p>
                  <div className="cg-chips">
                    {QUICK_TOPICS.map((t, i) => (
                      <button key={i} className="cg-chip" onClick={() => send(t.q)}>{t.label}</button>
                    ))}
                  </div>
                </div>
              ) : null}
              {messages.map(bubble)}
              {typing ? <div className="cg-msg house"><span className="cg-mark">{I.lens({ width: 12, height: 12 })}</span><div className="cg-bubble cg-typing"><i></i><i></i><i></i></div></div> : null}
              {capped ? (
                <div className="cg-cap">
                  <p>Five turns is this glass's limit — the <b>grand view</b> answers in full light.</p>
                  <button className="cg-cap-btn" onClick={() => setMode('big')}>{I.grid({ width: 14, height: 14 })} Open the grand view</button>
                </div>
              ) : null}
            </div>
            <footer className="cg-foot">
              {capped ? (
                <span className="cg-cap-note">The conversation continues in the grand view.</span>
              ) : (
                <>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                    placeholder="Ask the house…"
                    aria-label="Ask the concierge"
                    maxLength={280}
                  />
                  <button className="cg-send" onClick={() => send()} aria-label="Send">{I.arrow({ width: 16, height: 16 })}</button>
                </>
              )}
            </footer>
          </div>
        ) : (
          <div className="cg-big-veil" onClick={close}>
            <div className="cg-big" role="dialog" aria-modal="true" aria-label="The concierge — grand view" onClick={(e) => e.stopPropagation()}>
              <header className="cg-head cg-head-big">
                <span className="cg-head-orb">{I.lens({ width: 17, height: 17 })}</span>
                <div className="cg-head-t">
                  <b>The concierge — grand view</b>
                  <small>glass, not flesh · nothing stored · ask anything</small>
                </div>
                <button className="cg-hbtn" onClick={() => setMode('mini')} aria-label="Back to the mini glass" title="Back to the mini glass">{I.chevronDown({ width: 15, height: 15 })}</button>
                <button className="cg-hbtn" onClick={close} aria-label="Close">{I.close({ width: 15, height: 15 })}</button>
              </header>
              <div className="cg-topics">
                {QUICK_TOPICS.map((t, i) => (
                  <button key={i} className="cg-chip" onClick={() => send(t.q)}>{t.label}</button>
                ))}
              </div>
              <div className="cg-list cg-list-big" ref={listRef}>
                {messages.length === 0 && !typing ? (
                  <div className="cg-hello">
                    <p>The grand view has room for the long answers. Ask about any work by name — “the red umbrella”, “where dragons sleep” — or the house itself.</p>
                  </div>
                ) : null}
                {messages.map(bubble)}
                {typing ? <div className="cg-msg house"><span className="cg-mark">{I.lens({ width: 12, height: 12 })}</span><div className="cg-bubble cg-typing"><i></i><i></i><i></i></div></div> : null}
              </div>
              <footer className="cg-foot">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                  placeholder="Ask the house…"
                  aria-label="Ask the concierge"
                  maxLength={280}
                />
                <button className="cg-send" onClick={() => send()} aria-label="Send">{I.arrow({ width: 16, height: 16 })}</button>
              </footer>
            </div>
          </div>
        )
      ) : null}
    </>
  );
}
