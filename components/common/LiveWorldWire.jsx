'use client';
/* ============================================================
   TOFFEETOWNS · components/common/LiveWorldWire.jsx
   Reusable 3× Daily Live World Wire strip fed directly from
   content/world-pulse-engine.js (same engine as /chocolate-world!).
   Strictly displays ONLY our 3 launch towns publicly:
     Caramel Cove · Cocoa Canyon · Banoffee Valley
   Used in /town-newspaper AND /town-anecdotes.
   ============================================================ */
import { useEffect, useMemo, useState } from 'react';
import { getWorldPulse } from '@/content/world-pulse-engine';

const LAUNCH_ORIGIN_MATCH = /caramel cove|cocoa canyon|banoffee valley/i;
const PUBLIC_TOWN_ORDER = ['Cocoa Canyon', 'Banoffee Valley', 'Caramel Cove'];

export default function LiveWorldWire({ compact = false }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = window.setInterval(refresh, 30_000);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    refresh();
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const pulse = useMemo(() => getWorldPulse(now), [now]);
  const publicRows = useMemo(
    () => pulse.marketRows
      .filter((r) => LAUNCH_ORIGIN_MATCH.test(r.origin))
      .sort((a, b) => PUBLIC_TOWN_ORDER.findIndex((town) => a.origin.includes(town)) - PUBLIC_TOWN_ORDER.findIndex((town) => b.origin.includes(town)))
      .slice(0, compact ? 4 : 5),
    [pulse, compact]
  );

  return (
    <aside
      style={{
        margin: compact ? '0 0 18px' : '0 0 22px',
        padding: compact ? '12px 16px' : '16px 20px',
        borderRadius: 18,
        background: 'linear-gradient(135deg, #102142 0%, #172f5c 100%)',
        border: '2px solid #f0c64d',
        color: '#f8fafc',
        boxShadow: '0 10px 26px rgba(16, 33, 66, 0.22)',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
      aria-label="Live daily market and street wire"
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <span style={{ padding: '3px 10px', borderRadius: 999, background: 'rgba(250, 204, 21, 0.18)', border: '1px solid #facc15', color: '#fde047', fontSize: 10, fontWeight: 900, letterSpacing: '0.1em' }}>
            {pulse.edition.icon} LIVE · {pulse.edition.label.toUpperCase()}
          </span>
          <strong style={{ fontSize: 13.5, color: '#ffffff' }}>
            {pulse.dateLabel} — ChocoBrook Market &amp; Street Wire
          </strong>
          <span style={{ fontSize: 10, color: '#cbd5e1' }}>
            Checked {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <span style={{ fontSize: 11, color: '#cbd5e1', fontWeight: 700 }}>
          Updates 3× Daily (06:00 · 13:00 · 20:00)
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 8 }}>
        {publicRows.map((m) => (
          <div
            key={m.id}
            style={{
              padding: '8px 11px',
              borderRadius: 12,
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#ffffff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {m.icon} {m.name}
              </div>
              <div style={{ fontSize: 10, color: '#cbd5e1' }}>{m.origin}</div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: '#fde047' }}>{m.price} CC</div>
              <div style={{ fontSize: 10, fontWeight: 800, color: m.trend === 'up' ? '#4ade80' : m.trend === 'down' ? '#fda4af' : '#fde047' }}>
                {m.trend === 'up' ? `▲ +${m.deltaPct.toFixed(1)}%` : m.trend === 'down' ? `▼ ${m.deltaPct.toFixed(1)}%` : '● Flat'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {!compact && (
        <div style={{ fontSize: 12, color: '#e2e8f0', borderTop: '1px dashed rgba(250, 204, 21, 0.3)', paddingTop: 8 }}>
          <strong style={{ color: '#fde047' }}>Street Whisper · {pulse.publicWhisper.town}:</strong> {pulse.publicWhisper.line}
        </div>
      )}
    </aside>
  );
}

