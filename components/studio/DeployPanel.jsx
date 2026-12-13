'use client';
import { useRef, useState } from 'react';
import { Card, Switch } from '@/components/studio/ui';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';
import { money } from '@/lib/format';

const PIPE = [
  { id: 'lint', label: 'Lint — house rules' },
  { id: 'types', label: 'Typecheck — JSDoc pass' },
  { id: 'build', label: 'Build — 41 pages & images' },
  { id: 'optimize', label: 'Optimize — images & fonts' },
  { id: 'deploy', label: 'Deploy — to the green light' },
];

/* Deploy — maintenance mode, environments, a simulated release
   pipeline, and the backup / restore / reset of all content. */
export default function DeployPanel() {
  const maintenance = useApp((s) => s.maintenance);
  const setMaintenance = useApp((s) => s.setMaintenance);
  const env = useApp((s) => s.env);
  const setEnv = useApp((s) => s.setEnv);
  const exportContent = useApp((s) => s.exportContent);
  const importContent = useApp((s) => s.importContent);
  const resetContent = useApp((s) => s.resetContent);
  const artworks = useApp((s) => s.artworks);
  const pushToast = useUI((s) => s.pushToast);
  const [step, setStep] = useState(-1);        /* -1 idle, 0..4 running, 5 done */
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef(null);
  const timerRef = useRef(null);

  const runRelease = () => {
    if (step >= 0 && step < 5) return;
    setStep(0);
    let i = 0;
    const tick = () => {
      i += 1;
      if (i >= PIPE.length + 1) {
        setStep(5);
        pushToast('Release greenlit —', 'the house is live on the new build');
        return;
      }
      setStep(i);
      timerRef.current = setTimeout(tick, 750 + Math.random() * 500);
    };
    timerRef.current = setTimeout(tick, 800);
  };

  const doExport = () => {
    const blob = new Blob([exportContent()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'greenlight-content.json';
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Content exported —', 'greenlight-content.json');
  };

  const doImport = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importContent(String(reader.result));
        pushToast('Content restored —', 'the backup is live');
      } catch (err) {
        pushToast('Import refused —', 'not a Greenlight content export');
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      <div className="st-2col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card title="Maintenance mode" right={<Switch on={maintenance} onChange={setMaintenance} label="Maintenance mode" />}>
            <p style={{ fontSize: '0.88rem', color: 'var(--ivory-dim)', lineHeight: 1.6, marginBottom: 10 }}>
              While on, every public page shows the amber screen — the studio, the palette and this console stay open so you can work.
            </p>
            <div className="act-item">
              <span className={'dot ' + (maintenance ? 'deploy' : '')}></span>
              <span className="lbl">{maintenance ? 'Public site gated — “back shortly”' : 'Public site is live and green'}</span>
              <span className="ago">{maintenance ? 'amber' : 'live'}</span>
            </div>
          </Card>

          <Card title="Release pipeline" right={
            <button className="btn-ghost" style={{ padding: '7px 14px', fontSize: 9.5 }} onClick={runRelease}>
              {step >= 0 && step < 5 ? 'running…' : 'run a release'}
            </button>
          }>
            <div className="pipe">
              {PIPE.map((p, i) => {
                const state = step > i ? 'done' : step === i ? 'run' : '';
                return (
                  <div className={'pipe-step ' + state} key={p.id}>
                    <span className="ps-n">0{i + 1}</span>
                    <span className="ps-t">{p.label}</span>
                    <span className="ps-st">{state === 'done' ? 'ok' : state === 'run' ? 'running' : 'queued'}</span>
                  </div>
                );
              })}
            </div>
            <div className="pipe-bar">
              <i style={{ width: step < 0 ? '0%' : step >= 5 ? '100%' : (step / PIPE.length) * 100 + '%' }}></i>
            </div>
            {step === 5 ? (
              <div className="deploy-stamp">
                {I.check({ width: 15, height: 15 })}
                Deployed {new Date().toLocaleString('en-US', { hour12: false })} · build GL-{Math.floor(1000 + Math.random() * 9000)} · {env}
              </div>
            ) : null}
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card title="Environment">
            <div className="env-pill" style={{ marginBottom: 12 }}>
              <button className={env === 'production' ? 'on' : ''} onClick={() => setEnv('production')}>production</button>
              <button className={env === 'preview' ? 'on' : ''} onClick={() => setEnv('preview')}>preview</button>
            </div>
            <div className="act-item"><span className="dot"></span><span className="lbl">Catalog — {artworks.length} works, cheapest from {money(Math.min(...artworks.map((a) => a.pd)))}</span></div>
            <div className="act-item"><span className="dot deploy"></span><span className="lbl">Analytics — demo stream (connect your provider)</span></div>
            <div className="act-item"><span className="dot"></span><span className="lbl">Storage — browser localStorage</span></div>
          </Card>

          <Card title="Backup & restore">
            <div className="qa-row">
              <button className="btn-ghost" onClick={doExport}>{I.download({})} export content</button>
              <button className="btn-ghost" onClick={() => fileRef.current && fileRef.current.click()}>{I.upload({})} import backup</button>
              <input ref={fileRef} type="file" accept="application/json" style={{ display: 'none' }}
                onChange={(e) => { const f = e.target.files[0]; if (f) doImport(f); e.target.value = ''; }} />
              {confirmReset ? (
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <button className="btn-ghost danger" onClick={() => { resetContent(); setConfirmReset(false); pushToast('Content reset —', 'back to the source catalog'); }}>
                    {I.trash({})} confirm reset
                  </button>
                  <button className="btn-ghost" onClick={() => setConfirmReset(false)}>keep mine</button>
                </span>
              ) : (
                <button className="btn-ghost danger" onClick={() => setConfirmReset(true)}>
                  {I.refresh({})} reset to source
                </button>
              )}
            </div>
            <p style={{ marginTop: 14, fontSize: '0.78rem', color: 'var(--ivory-faint)', lineHeight: 1.6 }}>
              The export carries the catalog, sections, flags, identity, inbox, annotations and maintenance state — drop it on any device to clone this house.
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
