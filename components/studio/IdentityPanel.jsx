'use client';
import { Card, Field } from '@/components/studio/ui';
import { useApp } from '@/store/useAppStore';

/* Identity — the words the house speaks. Live in the nav, the
   footer, the hero and the maintenance screen. */
export default function IdentityPanel() {
  const identity = useApp((s) => s.identity);
  const setIdentity = useApp((s) => s.setIdentity);
  return (
    <Card title="House identity" right={
      <span style={{ fontSize: '0.7rem', color: 'var(--ivory-faint)', letterSpacing: '0.14em' }}>edits are live</span>
    }>
      <div className="f2">
        <Field label="House name" value={identity.name} onChange={(v) => setIdentity({ name: v })} />
        <Field label="Tagline" value={identity.tagline} onChange={(v) => setIdentity({ tagline: v })} />
      </div>
      <div style={{ marginTop: 12 }}>
        <Field label="Hero eyebrow" span value={identity.eyebrow} onChange={(v) => setIdentity({ eyebrow: v })} />
      </div>
      <div style={{ marginTop: 12 }}>
        <Field label="Hero sub-line" area span value={identity.heroSub} onChange={(v) => setIdentity({ heroSub: v })} />
      </div>
      <div className="f2" style={{ marginTop: 12 }}>
        <Field label="House email" value={identity.email} onChange={(v) => setIdentity({ email: v })} />
      </div>
      <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <span className="dev-dot"><i /></span>
        <span style={{ fontSize: '0.82rem', color: 'var(--ivory-dim)' }}>
          Right now the site reads: <b style={{ color: 'var(--gold-bright)', fontWeight: 500 }}>{identity.name}</b> — {identity.tagline}
        </span>
      </div>
    </Card>
  );
}
