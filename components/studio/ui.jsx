'use client';
import { I } from '@/components/Icons';

/* shared studio atoms */
export function Switch({ on, onChange, label }) {
  return (
    <label className="sw" aria-label={label}>
      <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} />
      <span className="tk"></span>
    </label>
  );
}

export function Card({ title, right, children, className = '' }) {
  return (
    <div className={'st-card ' + className}>
      <div className="sc-head">
        <h3>{title}</h3>
        {right ? <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>{right}</div> : null}
      </div>
      <div className="sc-body">{children}</div>
    </div>
  );
}

export function Field({ label, value, onChange, type = 'text', placeholder, area, span, options }) {
  const cls = 'field' + (span ? ' span' : '');
  return (
    <div className={cls}>
      <label>{label}</label>
      {area ? (
        <textarea value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : options ? (
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : (
        <input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

/* tiny sparkline — seeded random walk so it's stable per mount */
export function Sparkline({ w = 120, h = 34, seed = 7, stroke = 'var(--signal)' }) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts = [];
  for (let i = 0; i < 24; i++) {
    pts.push(0.3 + rnd() * 0.6);
  }
  const d = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${(i / (pts.length - 1)) * w},${(h - 3) - p * (h - 8)}`)
    .join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

export function Led({ state = 'on' }) {
  return <span className={'led ' + state}></span>;
}

/* the studio boot sequence — once per session */
export function StudioBoot() {
  const lines = [
    'GREENLIGHT STUDIO v1.0',
    'authorizing keeper … ok',
    'loading content plane … 41 works',
    'syncing flags & sections … ok',
    'command center ready',
  ];
  return (
    <div className="stboot">
      <div className="sb-inner">
        {lines.map((l, i) => (
          <div className="sb-lines" key={i} style={{ animationDelay: i * 0.18 + 's' }}>
            <span className={i === 0 || i === lines.length - 1 ? 'ok' : ''} style={{ animationDelay: i * 0.18 + 's', opacity: 0 }}>
              {i === 0 ? '' : '> '}{l}
            </span>
          </div>
        ))}
        <div className="sb-bar"><i style={{ width: '100%', transitionDelay: '0.2s' }}></i></div>
      </div>
    </div>
  );
}
