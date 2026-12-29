'use client';
/* ============================================================
   TOFFEETOWNS · components/games/ChoiceStageShell.jsx
   Standardized reusable 99.5dvh × 90vw Portal Modal Shell
   shared across Town products (Bytes, Faction, Anecdotes, etc.).
   Handles:
   - createPortal(..., document.body) so transforms never clip it
   - Body scroll lock + header/footer hiding (`data-theater-open`)
   - Default ← Back · ❚❚ Pause · Exit ✕ header controls
   - Optional subpage tabs bar
   ============================================================ */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import StorybookVine from '@/components/common/storybook_vine';

export default function ChoiceStageShell({
  open = false,
  eyebrow = '',
  title = '',
  tabs = [],
  activeTab = '',
  onTabChange,
  onBack,
  onPause,
  onExit,
  extraControls,
  children,
  footer,
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.dataset.theaterOpen = '1';
    window.__lenis?.stop();
    return () => {
      document.body.style.overflow = prev;
      delete document.body.dataset.theaterOpen;
      window.__lenis?.start();
    };
  }, [open]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="tt-reader-backdrop"
      data-stage="navy-blossom-stage"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="tt-nbs-edge is-left" aria-hidden="true">
        <StorybookVine fit="xMidYMid slice" variant="rose" />
      </div>
      <div className="tt-nbs-edge is-right" aria-hidden="true">
        <StorybookVine fit="xMidYMid slice" variant="rose" />
      </div>
      <div className="tt-std-modal-99">
        <header className="tt-std-head">
          <div>
            {eyebrow && (
              <span className="tt-ph-file-kicker">
                <i></i> {eyebrow}
              </span>
            )}
            <h3>{title}</h3>
          </div>

          {tabs.length > 0 && (
            <nav className="tt-an-subtabs" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={activeTab === t.id ? 'is-active' : ''}
                  onClick={() => onTabChange?.(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </nav>
          )}

          <div className="tt-t92-controls">
            {extraControls}
            {onBack && (
              <button type="button" className="tt-ctrl-btn is-back" onClick={onBack}>
                ← Back
              </button>
            )}
            {onPause && (
              <button type="button" className="tt-ctrl-btn is-pause" onClick={onPause}>
                ❚❚ Pause
              </button>
            )}
            {onExit && (
              <button type="button" className="tt-ctrl-btn is-exit" onClick={onExit}>
                EXIT ✕
              </button>
            )}
          </div>
        </header>

        {children}

        {footer && <footer className="tt-t92-footer">{footer}</footer>}
      </div>
    </div>,
    document.body
  );
}

