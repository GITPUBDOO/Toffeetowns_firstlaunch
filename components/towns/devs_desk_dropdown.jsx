'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/devs_desk_dropdown.jsx
   Gorgeous custom Luckiest Guy dropdown with colorful text,
   vibrant option badges, tactile 3D button trigger, and smooth
   popover menu (replaces plain OS <select> everywhere on Desk).
   ============================================================ */
import { useEffect, useRef, useState } from 'react';

export default function DevsDeskDropdown({
  id,
  value,
  onChange,
  options = [],
  accent = '#c9921a',
  menuPlacement = 'down',
  ariaLabel,
  minWidth,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const selected = options.find((o) => o.value === value) || options[0];

  useEffect(() => {
    if (!open) return undefined;
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const activeColor = selected?.color || accent;

  return (
    <div
      ref={rootRef}
      className={`tt-cdrop${open ? ' is-open' : ''}${menuPlacement === 'up' ? ' is-up' : ''}`}
      style={{ '--cdrop-c': activeColor, minWidth }}
    >
      <button
        id={id}
        type="button"
        className="tt-cdrop-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="tt-cdrop-left">
          {selected?.icon && (
            <span className="tt-cdrop-icon" aria-hidden="true">
              {selected.icon}
            </span>
          )}
          <span className="tt-cdrop-val">{selected?.label || 'Choose...'}</span>
        </span>

        <span className="tt-cdrop-right">
          {selected?.badge && (
            <span className="tt-cdrop-badge">{selected.badge}</span>
          )}
          <svg
            className="tt-cdrop-chev"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {open && (
        <ul className="tt-cdrop-menu" role="listbox" aria-labelledby={id}>
          {options.map((opt) => {
            const isSel = opt.value === value;
            const c = opt.color || '#1d4ed8';
            return (
              <li key={opt.value} role="option" aria-selected={isSel}>
                <button
                  type="button"
                  className={`tt-cdrop-opt${isSel ? ' is-selected' : ''}`}
                  style={{ '--opt-c': c }}
                  onClick={() => {
                    onChange?.(opt.value);
                    setOpen(false);
                  }}
                >
                  <span className="tt-cdrop-opt-left">
                    {opt.icon && (
                      <span className="tt-cdrop-opt-icon" aria-hidden="true">
                        {opt.icon}
                      </span>
                    )}
                    <span className="tt-cdrop-opt-text">{opt.label}</span>
                  </span>
                  <span className="tt-cdrop-opt-right">
                    {opt.badge && (
                      <span className="tt-cdrop-opt-badge">{opt.badge}</span>
                    )}
                    {isSel && <span className="tt-cdrop-check" aria-hidden="true">✓</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

