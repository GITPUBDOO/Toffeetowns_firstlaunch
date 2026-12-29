'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/PauseCardModal.jsx
   Reusable 85vw × 85vh two-column Pause Card used by BOTH:
   - Town Puzzles
   - Town Airwaves (Playhouse)
   Shows live progress ring on the left and Save & Exit / Resume
   choices on the right.
   ============================================================ */
export default function PauseCardModal({
  title,
  subtitle,
  progressLabel,
  progressPercent = 0,
  detailLine,
  onResume,
  onSaveAndExit,
}) {
  const pct = Math.max(0, Math.min(100, Math.round(progressPercent)));

  return (
    <div className="tt-pause-backdrop" role="dialog" aria-modal="true" aria-label="Paused">
      <div className="tt-pause-card">
        {/* Left Column: Visual Progress */}
        <div className="tt-pause-left">
          <span className="tt-pause-badge">❚❚ PAUSED</span>
          <div className="tt-pause-ring" style={{ '--pct': `${pct}%` }}>
            <div className="tt-pause-ring-inner">
              <strong>{pct}%</strong>
              <small>Progress</small>
            </div>
          </div>
          <h3>{progressLabel}</h3>
          {detailLine ? <p>{detailLine}</p> : null}
        </div>

        {/* Right Column: Warm Save & Exit or Resume */}
        <div className="tt-pause-right">
          <span className="tt-pause-kicker">✦ Traveller Checkpoint</span>
          <h2>{title}</h2>
          <p>{subtitle}</p>

          <div className="tt-pause-actions">
            <button type="button" className="tt-pause-btn-primary" onClick={onResume}>
              ▶ Resume Right Here
            </button>
            <button type="button" className="tt-pause-btn-secondary" onClick={onSaveAndExit}>
              💾 Save Progress &amp; Exit
            </button>
          </div>
          <small className="tt-pause-note">
            Your progress stays safely tucked in this browser so you can revisit anytime.
          </small>
        </div>
      </div>
    </div>
  );
}

