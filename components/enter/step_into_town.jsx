'use client';
/* ============================================================
   TOFFEETOWNS · components/enter/step_into_town.jsx
   Pure Living Diorama Threshold (/enter):
   - Ambient panorama, sunlight dust motes, bobbing balloon,
     and one-tap Web Audio "Tune into Year 801" radio dial.
   - NO stories, NO characters, NO spoilers before arrival!
   - Step Into Town -> /welcome (Login -> Letter -> 200 Coins Voucher -> /)
   ============================================================ */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { formatToffeeDate } from '@/content/calendar';
import { ENTER_SEEN_KEY } from '@/components/common/entry_flow_guard';

export default function StepIntoTown() {
  const [radioOn, setRadioOn] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const audioCtxRef = useRef(null);
  const noiseRef = useRef(null);

  useEffect(() => {
    setNow(new Date());
    document.body.dataset.hideChrome = '1';
    return () => {
      delete document.body.dataset.hideChrome;
      try {
        noiseRef.current?.stop?.();
        audioCtxRef.current?.close?.();
      } catch { /* ignore */ }
    };
  }, []);

  // Gentle synthesized analog radio crackle + warm tram chime (zero external audio files!)
  const toggleRadio = () => {
    if (radioOn) {
      try {
        noiseRef.current?.stop?.();
        audioCtxRef.current?.close?.();
      } catch { /* ignore */ }
      noiseRef.current = null;
      audioCtxRef.current = null;
      setRadioOn(false);
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { setRadioOn(true); return; }
      const ctx = new AC();
      audioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const gainBell = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
      gainBell.gain.setValueAtTime(0.08, ctx.currentTime);
      gainBell.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
      osc.connect(gainBell).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.95);

      const bufSize = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * 0.012;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 620;
      const gainNoise = ctx.createGain();
      gainNoise.gain.value = 0.55;
      noise.connect(filter).connect(gainNoise).connect(ctx.destination);
      noise.start();
      noiseRef.current = noise;
      setRadioOn(true);
    } catch {
      setRadioOn(true);
    }
  };

  return (
    <main className="sit-root" data-stage="threshold">
      {/* Persistent Living Background Panorama */}
      <div className="sit-bg" aria-hidden="true">
        <img
          src="/images/toffeetowns/commonwealth/caramel-cove-canal.jpg"
          alt=""
          className="sit-bg-img"
        />
        <div className="sit-bg-scrim" />
        <span className="sit-mote is-m1" />
        <span className="sit-mote is-m2" />
        <span className="sit-mote is-m3" />
        <span className="sit-mote is-m4" />
        <span className="sit-mote is-m5" />
        <span className="sit-balloon">🎈</span>
        <span className="sit-steam" />
      </div>

      {/* Top Corner Analog Radio Dial Toggle (Muted by Default!) */}
      <header className="sit-topbar">
        <span className="sit-date-pill">✦ {formatToffeeDate(now)}</span>
        <button
          type="button"
          className={`sit-radio-dial${radioOn ? ' is-on' : ''}`}
          onClick={toggleRadio}
          aria-pressed={radioOn}
        >
          <span className="sit-dial-dot" aria-hidden="true" />
          <span>{radioOn ? 'Radio On · Year 801' : 'Tune into Year 801'}</span>
        </button>
      </header>

      {/* Pure Threshold: Logo + Warm Tagline + Direct Link to /welcome */}
      <section className="sit-threshold" aria-label="Welcome to Toffee Towns">
        <div className="sit-logo-wrap">
          <img
            src="/images/brand/toffeetowns-logo.webp?v=2"
            alt="ToffeeTowns — Little Towns, Big Laughs"
          />
        </div>
        <p className="sit-tagline">
          A cozy, ad-free storybook world of clean electric trams, laughing neighbours, and charming mysteries.
        </p>
        <Link
          href="/welcome"
          className="sit-cta-main"
          onClick={() => {
            try { window.localStorage.setItem(ENTER_SEEN_KEY, '1'); } catch { /* ignore */ }
          }}
        >
          Enter Toffee Towns →
        </Link>
      </section>
    </main>
  );
}
