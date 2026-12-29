'use client';
/* The Greenlight Command — a global ⌘K palette over the whole app:
   jump to pages and sections, plug features and sections in and
   out, flip maintenance, export content. Keyboard-first. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';
import { goSection } from '@/lib/nav';
import { usePathname } from 'next/navigation';

export default function CommandPalette() {
  const open = useUI((s) => s.paletteOpen);
  const setPalette = useUI((s) => s.setPalette);
  const app = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette(!useUI.getState().paletteOpen);
      }
      if (e.key === 'Escape') setPalette(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setPalette]);

  useEffect(() => {
    if (open) {
      setQ(''); setSel(0);
      setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
    }
  }, [open]);

  const actions = useMemo(() => {
    const A = [];
    /* pages */
    [
      ['/', 'Home', I.home],
      ['/town-treasury', 'Town Treasury', I.bag],
      ['/town-playhouse', 'Town Playhouse', I.book],
      ['/town-center', 'Town Center', I.grid],
      ['/town-newspaper', 'Town Newspaper', I.layers],
      ['/gallery', 'Private · Story shelf', I.grid],
      ['/offerings', 'Private · Offerings', I.layers],
      ['/checkout', 'Private · Checkout rehearsal', I.bag],
      ['/studio', 'Private · Developer studio', I.command],
    ].forEach(([href, label, ic]) =>
      A.push({ group: 'Pages', label, icon: ic, hint: 'open', run: () => router.push(href) })
    );
    /* home sections */
    app.sections.forEach((s) =>
      A.push({
        group: 'Sections',
        label: (s.on ? 'Plug out' : 'Plug in') + ' · ' + s.label,
        icon: s.on ? I.power : I.power,
        hint: s.on ? 'on' : 'off',
        run: () => { app.toggleSection(s.id); },
      })
    );
    app.sections.filter((s) => s.on).forEach((s) =>
      A.push({ group: 'Sections', label: 'Scroll to · ' + s.label, icon: I.arrowDown, hint: 'go', run: () => { if (pathname !== '/') router.push('/#' + secHash(s.id)); else goSection(router, pathname, secHash(s.id)); } })
    );
    /* flags */
    Object.entries(app.flags).filter(([k]) => k !== 'loupe').forEach(([k, v]) =>
      A.push({
        group: 'Features',
        label: (v ? 'Switch off' : 'Switch on') + ' · ' + k,
        icon: I.sliders, hint: v ? 'on' : 'off',
        run: () => app.setFlag(k, !v),
      })
    );
    /* ops */
    A.push({ group: 'Operations', label: app.maintenance ? 'Take the site out of maintenance' : 'Enter maintenance mode', icon: I.warn, hint: app.maintenance ? 'live' : 'amber', run: () => app.setMaintenance(!app.maintenance) });
    A.push({ group: 'Operations', label: 'Export content backup (content.json)', icon: I.download, hint: 'file', run: () => downloadExport(app) });
    A.push({ group: 'Operations', label: 'Undo the last studio change', icon: I.undo, hint: app.history.length ? String(app.history.length) : '—', run: () => { app.undo(); } });
    return A;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [app.sections, app.flags, app.maintenance, app.history.length, pathname, router]);

  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (!n) return actions;
    return actions.filter((a) => a.label.toLowerCase().includes(n) || a.group.toLowerCase().includes(n));
  }, [q, actions]);

  useEffect(() => { setSel(0); }, [q]);

  if (!open || process.env.NODE_ENV !== 'development') return null;

  const fire = (i) => {
    const a = filtered[i];
    if (!a) return;
    setPalette(false);
    a.run();
  };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter') { e.preventDefault(); fire(sel); }
  };

  let lastGroup = '';
  return (
    <div className="cp" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="veil" onClick={() => setPalette(false)}></div>
      <div className="cp-panel">
        <div className="cp-head">
          {I.search({})}
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Type a command — pages, sections, features, operations…"
            aria-label="Command input"
          />
          <span className="cp-kbd"><span>esc</span></span>
        </div>
        <div className="cp-list" ref={listRef}>
          {filtered.length === 0 ? (
            <div className="cp-empty">No commands match “{q}”.</div>
          ) : (
            filtered.slice(0, 40).map((a, i) => {
              const head = a.group !== lastGroup ? ((lastGroup = a.group), a.group) : null;
              return (
                <div key={a.label + i}>
                  {head && <div className="cp-group">{head}</div>}
                  <button className={'cp-item' + (i === sel ? ' sel' : '')}
                    onMouseEnter={() => setSel(i)}
                    onClick={() => fire(i)}>
                    {a.icon({})}
                    <span className="t">{a.label}</span>
                    <span className="h">{a.hint}</span>
                  </button>
                </div>
              );
            })
          )}
        </div>
        <div className="cp-foot">
          <span><span className="kbd">↑↓</span> navigate</span>
          <span><span className="kbd">↵</span> run</span>
          <span><span className="kbd">ctrl k</span> toggle</span>
        </div>
      </div>
    </div>
  );
}

function secHash(id) {
  const map = { iod: '#iod', categories: '#categories', collections: '#collections', gallery: '#gallery', wildlife: '#wild', spotlight: '#stories', newsletter: '#join', offerings: '#offerings', hero: '', marquee: '' };
  return map[id] || '#';
}

function downloadExport(app) {
  const blob = new Blob([app.exportContent()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'greenlight-content.json';
  a.click();
  URL.revokeObjectURL(url);
}
