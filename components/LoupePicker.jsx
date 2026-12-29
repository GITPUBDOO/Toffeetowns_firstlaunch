'use client';
/* The glass switch — binoculars or camera lens, bottom-right.
   Quiet by default; the L key flips it from anywhere. */
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { I } from '@/components/Icons';
import { useApp } from '@/store/useAppStore';

export default function LoupePicker() {
  const mode = useApp((s) => s.loupeMode) || 'binocular';
  const setLoupeMode = useApp((s) => s.setLoupeMode);
  const loupeFlag = useApp((s) => s.flags.loupe);
  const pathname = usePathname();

  useEffect(() => {
    const key = (e) => {
      if (e.key !== 'l' && e.key !== 'L') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const app = useApp.getState();
      app.setLoupeMode(app.loupeMode === 'lens' ? 'binocular' : 'lens');
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  if (!loupeFlag || pathname === '/studio') return null;
  return (
    <div className="loupe-picker" role="group" aria-label="Choose the loupe glass">
      <span className="lp-k">Glass</span>
      <button
        className={'lp-btn' + (mode === 'binocular' ? ' on' : '')}
        onClick={() => setLoupeMode('binocular')}
        title="Binoculars · L"
        aria-label="Binocular glass"
        aria-pressed={mode === 'binocular'}
      >
        {I.binocular({})}
      </button>
      <button
        className={'lp-btn' + (mode === 'lens' ? ' on' : '')}
        onClick={() => setLoupeMode('lens')}
        title="Camera lens · L"
        aria-label="Camera lens glass"
        aria-pressed={mode === 'lens'}
      >
        {I.lens({})}
      </button>
    </div>
  );
}
