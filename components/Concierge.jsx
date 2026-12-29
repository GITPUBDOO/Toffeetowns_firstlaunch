'use client';
/* The ToffeeTowns Guide — keeps the playful glassy orb, nudge,
   mini glass chat (5-turn upgrade to grand view), and forget-on-close
   mechanic, adapted 100% to ToffeeTowns in both Chocolate and
   Greenlight themes. Nothing said here is stored or sent anywhere. */
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { townGuideAnswer, QUICK_TOPICS } from '@/lib/concierge';

export default function Concierge() {
  const open = useUI((s) => s.conciergeOpen);
  const setOpen = useUI((s) => s.setConciergeOpen);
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

  /* the gentle nudge — once per session, hides itself if ignored */
  useEffect(() => {
    if (isStudio) return;
    if (sessionStorage.getItem('tt-guide-nudged')) return;
    const t1 = setTimeout(() => {
      setNudge(true);
      const t2 = setTimeout(() => setNudge(false), 12000);
      nudgeHide.current = t2;
    }, 8000);
    return () => {
      clearTimeout(t1);
      clearTimeout(nudgeHide.current);
    };
  }, [isStudio]);

  /* focus + autoscroll */
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current && inputRef.current.focus(), 60);
  }, [open, mode]);
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  /* escape closes — only when the guide is the topmost overlay */
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key !== 'Escape') return;
      const ui = useUI.getState();
      if (ui.peekId || ui.lbId || ui.duetOpen || ui.cartOpen || ui.wishOpen || ui.menuOpen || ui.paletteOpen || ui.starcastId) return;
      close();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);

  /* closing means forgetting — nothing is kept */
  const close = () => {
    setOpen(false);
    setMessages([]);
    setInput('');
    setTyping(false);
    setMode('mini');
  };

  const applyTheme = (nextTheme) => {
    document.body.dataset.ttTheme = nextTheme;
    window.localStorage.setItem('toffeetowns-theme', nextTheme);
    const themeColor = nextTheme === 'greenlight' ? '#0b2119' : '#28140f';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
    const label = nextTheme === 'greenlight' ? 'Greenlight (lantern-lit forest)' : 'Chocolate (sunny storybook)';
    setMessages((m) => [
      ...m,
      {
        who: 'house',
        text: `Switched to the ${label} theme! Notice how the whole town’s atmosphere changed.`,
        chips: [{ label: 'Switch back', act: 'toggle-theme' }],
      },
    ]);
  };

  const send = (raw) => {
    const text = (raw !== undefined ? raw : input).trim();
    if (!text || typing) return;
    setInput('');
    setMessages((m) => [...m, { who: 'you', text }]);
    setTyping(true);
    const answer = townGuideAnswer(text);
    setTimeout(() => {
      setMessages((m) => [...m, { who: 'house', text: answer.text, chips: answer.chips || [] }]);
      setTyping(false);
    }, 320 + Math.random() * 240);
  };

  const runChip = (chip) => {
    if (chip.act === 'ask') {
      send(chip.arg);
      return;
    }
    if (chip.act === 'toggle-theme') {
      const cur = document.body.dataset.ttTheme === 'greenlight' ? 'greenlight' : 'chocolate';
      applyTheme(cur === 'greenlight' ? 'chocolate' : 'greenlight');
      return;
    }
    if (chip.act === 'set-theme') {
      applyTheme(chip.arg);
      return;
    }
    const ui = useUI.getState();
    if (chip.act === 'starcast') {
      close();
      if (pathname !== '/') router.push('/#starcast');
      setTimeout(() => ui.openStarcast(chip.arg), pathname === '/' ? 80 : 350);
      return;
    }
    if (chip.act === 'nav') {
      close();
      router.push(chip.arg);
    }
  };

  if (isStudio) return null;

  const userTurns = messages.filter((m) => m.who === 'you').length;
  const capped = mode === 'mini' && userTurns >= 5;

  const bubble = (m, i) => (
    <div key={i} className={'cg-msg ' + (m.who === 'you' ? 'you' : 'house')}>
      {m.who === 'house' ? <span className="cg-mark" aria-hidden="true">✦</span> : null}
      <div className="cg-bubble">
        {m.text}
        {m.chips && m.chips.length ? (
          <div className="cg-chips">
            {m.chips.map((c, j) => (
              <button key={j} type="button" className="cg-chip" onClick={() => runChip(c)}>
                {c.label}
              </button>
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
        type="button"
        className={'cg-orb' + (open ? ' on' : '') + (nudge ? ' glow' : '')}
        onClick={() => {
          setNudge(false);
          sessionStorage.setItem('tt-guide-nudged', '1');
          open ? close() : setOpen(true);
        }}
        aria-label={open ? 'Close the Town Guide' : 'Ask the Town Guide'}
        title="Ask the Town Guide"
      >
        <span className="cg-orb-core">
          {open ? I.close({ width: 18, height: 18 }) : I.message({ width: 19, height: 19 })}
        </span>
      </button>

      {/* the gentle nudge */}
      {nudge && !open ? (
        <div
          className="cg-nudge"
          onClick={() => {
            setNudge(false);
            sessionStorage.setItem('tt-guide-nudged', '1');
            setOpen(true);
          }}
          role="status"
        >
          Lost in ChocoBrook? Ask the <em>Town Guide</em> — nothing is stored.
          <i
            className="cg-nudge-x"
            onClick={(e) => {
              e.stopPropagation();
              setNudge(false);
              sessionStorage.setItem('tt-guide-nudged', '1');
            }}
          >
            {I.close({ width: 12, height: 12 })}
          </i>
        </div>
      ) : null}

      {/* mini + big share one transcript */}
      {open ? (
        mode === 'mini' ? (
          <div className="cg-panel" role="dialog" aria-label="The Town Guide">
            <header className="cg-head">
              <span className="cg-head-orb" aria-hidden="true">✦</span>
              <div className="cg-head-t">
                <b>Town Guide</b>
                <small>pocket compass · nothing stored</small>
              </div>
              <button
                type="button"
                className="cg-hbtn"
                onClick={() => setMode('big')}
                aria-label="Open the big storybook view"
                title="Big view"
              >
                {I.grid({ width: 15, height: 15 })}
              </button>
              <button type="button" className="cg-hbtn" onClick={close} aria-label="Close">
                {I.close({ width: 15, height: 15 })}
              </button>
            </header>
            <div className="cg-list" ref={listRef}>
              {messages.length === 0 && !typing ? (
                <div className="cg-hello">
                  <p>Ask me about any of the ten towns, a Caramel Cove neighbour, stories, or switch themes!</p>
                  <div className="cg-chips">
                    {QUICK_TOPICS.map((t, i) => (
                      <button key={i} type="button" className="cg-chip" onClick={() => send(t.q)}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {messages.map(bubble)}
              {typing ? (
                <div className="cg-msg house">
                  <span className="cg-mark" aria-hidden="true">✦</span>
                  <div className="cg-bubble cg-typing"><i></i><i></i><i></i></div>
                </div>
              ) : null}
              {capped ? (
                <div className="cg-cap">
                  <p>Five questions fill this little pocket glass — open the <b>grand view</b> for more adventures!</p>
                  <button type="button" className="cg-cap-btn" onClick={() => setMode('big')}>
                    {I.grid({ width: 14, height: 14 })} Open grand view
                  </button>
                </div>
              ) : null}
            </div>
            <footer className="cg-foot">
              {capped ? (
                <span className="cg-cap-note">Continue chatting in the grand view.</span>
              ) : (
                <>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                    placeholder="Ask about a town or story…"
                    aria-label="Ask the Town Guide"
                    maxLength={280}
                  />
                  <button type="button" className="cg-send" onClick={() => send()} aria-label="Send">
                    {I.arrow({ width: 16, height: 16 })}
                  </button>
                </>
              )}
            </footer>
          </div>
        ) : (
          <div className="cg-big-veil" onClick={close}>
            <div
              className="cg-big"
              role="dialog"
              aria-modal="true"
              aria-label="Town Guide — grand view"
              onClick={(e) => e.stopPropagation()}
            >
              <header className="cg-head cg-head-big">
                <span className="cg-head-orb" aria-hidden="true">✦</span>
                <div className="cg-head-t">
                  <b>Town Guide — grand view</b>
                  <small>pocket compass · nothing stored · ask anything</small>
                </div>
                <button
                  type="button"
                  className="cg-hbtn"
                  onClick={() => setMode('mini')}
                  aria-label="Back to pocket view"
                  title="Back to pocket view"
                >
                  {I.chevronDown({ width: 15, height: 15 })}
                </button>
                <button type="button" className="cg-hbtn" onClick={close} aria-label="Close">
                  {I.close({ width: 15, height: 15 })}
                </button>
              </header>
              <div className="cg-topics">
                {QUICK_TOPICS.map((t, i) => (
                  <button key={i} type="button" className="cg-chip" onClick={() => send(t.q)}>
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="cg-list cg-list-big" ref={listRef}>
                {messages.length === 0 && !typing ? (
                  <div className="cg-hello">
                    <p>Plenty of room here for big curiosity! Ask about any town (“Cocoa Canyon”, “Banoffee Valley”), a neighbour (“Pipkin”, “Bella”), or how Cocoa Coins work.</p>
                  </div>
                ) : null}
                {messages.map(bubble)}
                {typing ? (
                  <div className="cg-msg house">
                    <span className="cg-mark" aria-hidden="true">✦</span>
                    <div className="cg-bubble cg-typing"><i></i><i></i><i></i></div>
                  </div>
                ) : null}
              </div>
              <footer className="cg-foot">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                  placeholder="Ask about a town, character, or story…"
                  aria-label="Ask the Town Guide"
                  maxLength={280}
                />
                <button type="button" className="cg-send" onClick={() => send()} aria-label="Send">
                  {I.arrow({ width: 16, height: 16 })}
                </button>
              </footer>
            </div>
          </div>
        )
      ) : null}
    </>
  );
}
