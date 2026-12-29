'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import GLSeal from '@/components/GLSeal';
import { I, LogoMark } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';

/* The Friday light — one image, one story, weekly. Subscribers
   land in the Studio inbox so the house can greet them. */
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [phase, setPhase] = useState('idle'); /* idle | bad | done */
  const pushToast = useUI((s) => s.pushToast);
  const addInbox = useApp((s) => s.addInbox);
  const flags = useApp((s) => s.flags);
  const identity = useApp((s) => s.identity);
  if (!flags.newsletter) return null;
  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setPhase('bad'); return; }
    addInbox({ kind: 'subscribe', email, offering: 'The Friday light' });
    setPhase('done');
    pushToast('Welcome to the collective —', 'the first Friday light is on its way');
  };
  return (
    <section className="section band-1 news" id="join">
      <div className="glowbg"></div>
      <div className="section-inner" style={{ position: 'relative' }}>
        <Reveal className="news-mark"><GLSeal size={118} dur={44} /></Reveal>
        <Reveal>
          <span className="eyebrow" style={{ display: 'block', textAlign: 'center' }}>Where does the light go on Fridays?</span>
          <h2 style={{ textAlign: 'center' }}>One image, one story,<br />every Friday at first light.</h2>
          <p style={{ textAlign: 'center' }}>
            The keeper sends a single green-lit frame — where it was made, why it worked, and how it would read on your wall. No noise, ever. One tap to leave, no hard feelings.
          </p>
          <form className={'news-form' + (phase === 'bad' ? ' bad' : phase === 'done' ? ' good' : '')} onSubmit={submit} noValidate>
            <span className="nf-mail">{I.mail({ width: 17, height: 17 })}</span>
            <input
              type="email" value={email} placeholder="you@somewhere.lovely" aria-label="Email address"
              onChange={(e) => { setEmail(e.target.value); setPhase('idle'); }}
            />
            <button className="btn btn-solid" type="submit">
              {phase === 'done' ? 'Greenlit' : 'Join the collective'} <span className="dot"></span>
            </button>
          </form>
          <div className="nf-hint" style={{ justifyContent: 'center' }}>
            {phase === 'bad'
              ? 'That address looks off — mind checking it once more?'
              : phase === 'done'
                ? 'You\u2019re in. Watch for the first light — Kyoto hour.'
                : 'Free forever · one email a week · unsubscribe in one tap'}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
