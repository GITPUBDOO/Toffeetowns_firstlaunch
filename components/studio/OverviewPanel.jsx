'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, Sparkline, Led } from '@/components/studio/ui';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';
import { timeAgo } from '@/lib/format';

const KIND_DOT = { edit: '', section: '', flag: '', comment: '', inbox: '', identity: '', deploy: 'deploy', undo: 'undo', delete: '' };

/* Overview — the living dashboard: KPIs, live visitors sim,
   activity feed with undo, quick actions. */
export default function OverviewPanel() {
  const artworks = useApp((s) => s.artworks);
  const sections = useApp((s) => s.sections);
  const inbox = useApp((s) => s.inbox);
  const activity = useApp((s) => s.activity);
  const undo = useApp((s) => s.undo);
  const history = useApp((s) => s.history);
  const flags = useApp((s) => s.flags);
  const setFlag = useApp((s) => s.setFlag);
  const exportContent = useApp((s) => s.exportContent);
  const [live, setLive] = useState(23);
  const [pulse, setPulse] = useState(0);

  /* simulated live visitors — demo data, clearly labelled */
  useEffect(() => {
    const iv = setInterval(() => {
      setLive((v) => Math.max(6, Math.min(61, v + Math.round((Math.random() - 0.48) * 5))));
      setPulse((p) => p + 1);
    }, 2400);
    return () => clearInterval(iv);
  }, []);

  const unread = inbox.filter((i) => !i.read).length;
  const on = sections.filter((s) => s.on).length;

  const exportJson = () => {
    const blob = new Blob([exportContent()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'greenlight-content.json';
    a.click();
    URL.revokeObjectURL(url);
    useUI.getState().pushToast('Content exported —', 'greenlight-content.json');
  };

  return (
    <>
      <div className="kpi-grid">
        <div className="kpi">
          <div className="k"><Led /> live visitors</div>
          <div className="v">{live}</div>
          <div className="d">simulated demo stream</div>
          <div className="spark"><Sparkline seed={1 + (pulse % 7)} /></div>
        </div>
        <div className="kpi">
          <div className="k">{I.grid({ width: 12, height: 12 })} artworks</div>
          <div className="v">{artworks.length}</div>
          <div className="d">across {new Set(artworks.map((a) => a.cat)).size} worlds</div>
          <div className="spark"><Sparkline seed={4} stroke="var(--gold)" /></div>
        </div>
        <div className="kpi">
          <div className="k">{I.layers({ width: 12, height: 12 })} sections live</div>
          <div className="v">{on}<span style={{ fontSize: '1rem', color: 'var(--ivory-faint)' }}>/{sections.length}</span></div>
          <div className="d">{sections.length - on} plugged out</div>
          <div className="spark"><Sparkline seed={11} /></div>
        </div>
        <div className="kpi">
          <div className="k">{I.inbox({ width: 12, height: 12 })} inbox</div>
          <div className="v">{unread}</div>
          <div className="d">{inbox.length} total requests</div>
          <div className="spark"><Sparkline seed={19} stroke="var(--gold)" /></div>
        </div>
      </div>

      <div className="st-2col">
        <Card title="Activity log" right={
          history.length ? (
            <button className="btn-ghost" style={{ padding: '7px 13px', fontSize: 9.5 }} onClick={() => undo()}>
              {I.undo({})} undo last
            </button>
          ) : null
        }>
          {activity.length === 0 ? (
            <p style={{ color: 'var(--ivory-faint)', fontSize: '0.88rem' }}>The log is quiet — every studio change lands here as it happens.</p>
          ) : (
            activity.slice(0, 12).map((a) => (
              <div className="act-item" key={a.id}>
                <span className={'dot ' + (KIND_DOT[a.kind] || '')}></span>
                <span className="lbl">{a.label}</span>
                <span className="ago">{timeAgo(a.at)}</span>
              </div>
            ))
          )}
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card title="Quick actions">
            <div className="qa-row">
              <button className="btn-ghost" onClick={() => setFlag('titbits', !flags.titbits)}>
                {I.message({})} titbits {flags.titbits ? 'off' : 'on'}
              </button>
              <button className="btn-ghost" onClick={() => setFlag('prices', !flags.prices)}>
                {I.gauge({})} prices {flags.prices ? 'off' : 'on'}
              </button>
              <button className="btn-ghost" onClick={exportJson}>
                {I.download({})} export content
              </button>
              <Link className="btn-ghost" href="/gallery">
                {I.external({})} open gallery
              </Link>
            </div>
          </Card>
          <Card title="System">
            <div className="act-item"><span className="dot deploy"></span><span className="lbl">Storage — browser localStorage (persistence layer, swappable)</span><span className="ago">auto</span></div>
            <div className="act-item"><span className="dot"></span><span className="lbl">Framework — Next.js app router · React 18 · Zustand</span><span className="ago">v1.0.0</span></div>
            <div className="act-item"><span className="dot"></span><span className="lbl">Command palette — Ctrl K anywhere on the site</span><span className="ago">live</span></div>
          </Card>
        </div>
      </div>
    </>
  );
}
