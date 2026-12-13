'use client';
import { Switch } from '@/components/studio/ui';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';

/* Sections — plug any home section in or out, and reorder the
   flow. The change is live the moment you touch it. */
export default function SectionsPanel() {
  const sections = useApp((s) => s.sections);
  const toggleSection = useApp((s) => s.toggleSection);
  const moveSection = useApp((s) => s.moveSection);
  return (
    <>
      <p style={{ color: 'var(--ivory-faint)', fontSize: '0.85rem', letterSpacing: '0.04em', marginBottom: 18 }}>
        Plugged-out sections vanish from the home page instantly — nothing is lost, and the arrow keys reorder the story.
      </p>
      {sections.map((s, i) => (
        <div className={'sec-row' + (s.on ? '' : ' off')} key={s.id}>
          <span className="num">{String(i + 1).padStart(2, '0')}</span>
          <span className="lbl">{s.label}</span>
          <span className={'state ' + (s.on ? 'on' : 'off2')}>{s.on ? 'live' : 'plugged out'}</span>
          <button className="mini" aria-label="Move up" disabled={i === 0} onClick={() => moveSection(s.id, -1)}>{I.chevronUp({})}</button>
          <button className="mini" aria-label="Move down" disabled={i === sections.length - 1} onClick={() => moveSection(s.id, 1)}>{I.chevronDown({})}</button>
          <Switch on={s.on} onChange={() => toggleSection(s.id)} label={'Toggle ' + s.label} />
        </div>
      ))}
    </>
  );
}
