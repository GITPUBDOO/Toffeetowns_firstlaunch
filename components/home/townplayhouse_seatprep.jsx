'use client';
/* ============================================================
   TOFFEETOWNS · components/home/townplayhouse_seatprep.jsx
   Reusable 2-column 15-second Seat Preparation Stage:
     - Left: Realistic Vintage Cinema Ticket with barcode & checklist
     - Right: Standalone glowing countdown ring (Luckiest Guy)
   Extracted from ToffeeStories.jsx so every module stays < 800 lines.
   ============================================================ */
import TownPlayhousePortal from '@/components/home/townplayhouse_portal';

export default function TownPlayhouseSeatPrep({
  open,
  episode,
  ticket,
  countdown,
  passLabel = null,
  onSkip,
}) {
  if (!open || !episode) return null;

  return (
    <TownPlayhousePortal>
      <div className="tt-ph-modal-backdrop is-cinema">
        <div className="tt-ph-seat-prep" role="dialog" aria-modal="true" aria-label="Preparing your seat">
          <div className="tt-ph-prep-bg" aria-hidden="true">
            <img src={episode.poster} alt="" />
          </div>
          <div className="tt-ph-prep-inner tt-prep-stage-wrap">
            <span className="tt-ph-prep-badge">
              🎟️ YOUR SEAT IS CONFIRMED · {episode.townName?.toUpperCase()} AIRWAVES
            </span>

            <div className="tt-prep-grid">
              <div className="tt-cinema-ticket" aria-label="Cinema admission ticket">
                <div className="tt-ct-main">
                  <div className="tt-ct-brand">
                    <span>TOFFEETOWNS AIRWAVES</span>
                    <b>{passLabel ? `${passLabel.toUpperCase()} · INCLUDED` : 'ADMIT ONE · 90-DAY PASS'}</b>
                  </div>
                  <h2 className="tt-ct-title">{episode.title}</h2>
                  <p className="tt-ct-sub">
                    {episode.townName} · {episode.categoryLabel} · {episode.scenes?.length || 16} Illustrated Scenes
                  </p>
                  <div className="tt-ct-cast">
                    <small>Starring:</small>
                    {(episode.starring || []).slice(0, 4).map((c) => <span key={c}>{c}</span>)}
                  </div>
                  <div className="tt-ct-meta">
                    <div><small>SEAT</small><strong>{ticket.seat}</strong></div>
                    <div><small>ROW</small><strong>{ticket.row}</strong></div>
                    <div><small>TICKET</small><strong className="is-code">{ticket.code}</strong></div>
                    <div>
                      <small>{passLabel ? 'ACCESS' : 'PAID'}</small>
                      <strong className="is-paid">{passLabel ? 'PASS ✓' : `${episode.price} CC`}</strong>
                    </div>
                  </div>
                  <div className="tt-ct-checklist">
                    <span className={countdown <= 4 ? 'is-ok' : ''}>● Projector warmed</span>
                    <span className={countdown <= 3 ? 'is-ok' : ''}>● Radio dial tuned</span>
                    <span className={countdown <= 1 ? 'is-ok' : ''}>● Curtains lifting</span>
                  </div>
                </div>

                <div className="tt-ct-perf" aria-hidden="true">
                  <i className="tt-ct-notch is-top" />
                  <i className="tt-ct-notch is-bot" />
                </div>

                <div className="tt-ct-stub">
                  <small className="tt-ct-starts">SHOW #01</small>
                  <span className="tt-ct-stub-seat">{ticket.seat}</span>
                  <div className="tt-ct-barcode" aria-hidden="true" />
                  <span className="tt-ct-code">{ticket.code}</span>
                  <span className="tt-ct-stamp">VALID ✓</span>
                </div>
              </div>

              <div className="tt-big-timer-card" aria-live="polite">
                <small className="tt-bt-kicker">SHOW STARTS IN</small>
                <div className="tt-bt-ring">
                  <strong>{countdown}</strong>
                  <span>SEC</span>
                </div>
                <p className="tt-bt-status">
                  {countdown > 3
                    ? `Tuning into ${episode.townName}’s morning signal…`
                    : countdown > 0
                    ? 'Opening the velvet curtains — get ready!'
                    : 'SHOWTIME! Entering cinema…'}
                </p>
                <div className="tt-bt-tip">
                  <b>💡 Pro Tip:</b> Tap <strong>Hide Dialogue</strong> inside to enjoy 100% full-screen art!
                </div>
              </div>
            </div>

            <div className="tt-prep-bottom">
              <div className="tt-ph-prep-bar tt-prep-wide-bar">
                <span style={{ width: `${((5 - Math.min(5, countdown)) / 5) * 100}%` }} />
              </div>
              <button type="button" className="tt-ct-skip-btn" onClick={onSkip}>
                Skip wait &amp; enter cinema now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </TownPlayhousePortal>
  );
}

