'use client';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { I, LogoMark } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';

/* A titbit — a small note, signed with the mark. Each of the three
   houses tells its own specialised story: the Conservatory (living
   worlds & palette counsel), the Pressroom (how prints are made)
   and the Field (science of the wild ones). */
export default function Titbit({ set, kicker = 'Greenlight titbit', slim = false }) {
  const titbits = useApp((s) => s.titbits);
  const flags = useApp((s) => s.flags);
  const [fi, setFi] = useState(0);
  const [sw, setSw] = useState(-1);
  const t = titbits[set];
  if (!t || !flags.titbits) return null;
  const fact = t.facts[fi % t.facts.length];
  const swatch = sw >= 0 && t.palette[sw] ? t.palette[sw] : null;
  return (
    <Reveal className={'tidbit' + (slim ? ' slim' : '')}>
      <span className="tb-seal"><LogoMark size={slim ? 26 : 34} /></span>
      <div className="tb-body">
        <div className="tb-eyebrow">
          <span>{kicker}</span>
          {t.facts.length > 1 ? (
            <button className="tb-more" onClick={() => setFi((n) => n + 1)}>{I.refresh({})} one more</button>
          ) : null}
        </div>
        <p className="tb-fact" key={fi}>{fact}</p>
        <div className="tb-pal">
          {t.palette.map((p, i) => (
            <button key={p.name} className={'tb-dot' + (sw === i ? ' on' : '')} style={{ background: p.c }}
              title={p.name} aria-label={'Palette: ' + p.name} aria-pressed={sw === i}
              onClick={() => setSw(sw === i ? -1 : i)}></button>
          ))}
          <span className="tb-say" key={'s' + sw}>
            {swatch ? <><b>{swatch.name}</b> — {swatch.note}</> : t.tip}
          </span>
        </div>
      </div>
    </Reveal>
  );
}
