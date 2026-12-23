'use client';
/* ============================================================
   TOFFEETOWNS · components/AntiCopyShield.jsx
   Global polite anti-copy shield across the entire app:
   - Blocks copy / cut / right-click / drag-to-save / Ctrl+C,U,S,A
     on public content while keeping <input> and <textarea> usable
     so Travellers can still vote in polls & share opinions.
   - Displays a warm, pleasing reminder toast instead of scolding.
   ============================================================ */
import { useEffect } from 'react';
import { useUI } from '@/store/useUIStore';

function isEditable(target) {
  if (!target || typeof target.closest !== 'function') return false;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
}

export default function AntiCopyShield() {
  const pushToast = useUI((s) => s.pushToast);

  useEffect(() => {
    let lastToastAt = 0;
    const remind = () => {
      const now = Date.now();
      if (now - lastToastAt < 2500) return;
      lastToastAt = now;
      pushToast(
        '💛 Please don’t copy —',
        'support our storymakers so we can keep baking lovely stories!'
      );
    };

    const onCopy = (e) => {
      if (isEditable(e.target)) return;
      e.preventDefault();
      remind();
    };
    const onCut = (e) => {
      if (isEditable(e.target)) return;
      e.preventDefault();
      remind();
    };
    const onContext = (e) => {
      if (isEditable(e.target)) return;
      e.preventDefault();
      remind();
    };
    const onDrag = (e) => {
      if (e.target && e.target.tagName === 'IMG') {
        e.preventDefault();
      }
    };
    const onKeyDown = (e) => {
      if (isEditable(e.target)) return;
      const key = (e.key || '').toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 'u', 's'].includes(key)) {
        e.preventDefault();
        remind();
      }
    };

    document.addEventListener('copy', onCopy);
    document.addEventListener('cut', onCut);
    document.addEventListener('contextmenu', onContext);
    document.addEventListener('dragstart', onDrag);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('copy', onCopy);
      document.removeEventListener('cut', onCut);
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('dragstart', onDrag);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [pushToast]);

  return null;
}

