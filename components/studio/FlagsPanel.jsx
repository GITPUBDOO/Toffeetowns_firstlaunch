'use client';
import { Switch } from '@/components/studio/ui';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';
import { FLAG_META } from '@/content/sections';

/* Flags — the micro-feature plugboard. Flip a switch, the whole
   site changes behaviour; Ctrl K reaches the same switches from
   anywhere. */
export default function FlagsPanel() {
  const flags = useApp((s) => s.flags);
  const setFlag = useApp((s) => s.setFlag);
  const groups = Object.entries(FLAG_META).reduce((acc, [key, meta]) => {
    (acc[meta.group] = acc[meta.group] || []).push([key, meta]);
    return acc;
  }, {});
  return (
    <>
      {Object.entries(groups).map(([group, items]) => (
        <div key={group}>
          <div className="flag-group">{group}</div>
          {items.map(([key, meta]) => (
            <div className="flag-row" key={key}>
              <div className="fl-copy">
                <div className="n">{meta.label}</div>
                <div className="d">{meta.desc}</div>
              </div>
              <Switch on={!!flags[key]} onChange={(v) => setFlag(key, v)} label={meta.label} />
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
