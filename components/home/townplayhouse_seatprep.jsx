'use client';
/* ============================================================
   TOFFEETOWNS · components/home/townplayhouse_seatprep.jsx
   Luxury 20-second Cinema Seat Preparation Stage (Navy Blossom Stage):
     - Full velvet-curtain & brass-footlight storybook backdrop
     - Left: Ornate Vintage Gold-Foil Admission Ticket w/ barcode,
       scalloped perforation notches, starring pills & VALID wax seal
     - Right: Animated SVG 20s Brass Countdown Dial with twinkling
       accents, live curtain-lifting status & Enter Now CTA
   ============================================================ */
import TownPlayhousePortal from '@/components/home/townplayhouse_portal';
import StorybookVine from '@/components/common/storybook_vine';

const TOTAL_SECONDS = 20;
const RING_RADIUS = 72;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function TownPlayhouseSeatPrep({
  open,
  episode,
  ticket,
  countdown,
  passLabel = null,
  onSkip,
}) {
  if (!open || !episode) return null;

  const safeCount = Math.max(0, Math.min(TOTAL_SECONDS, Number(countdown ?? TOTAL_SECONDS)));
  const elapsed = TOTAL_SECONDS - safeCount;
  const pct = (elapsed / TOTAL_SECONDS) * 100;
  const dashOffset = RING_CIRCUMFERENCE * (safeCount / TOTAL_SECONDS);

  const stageMessage =
    safeCount > 15
      ? `Warming the antique brass projector in ${episode.townName}…`
      : safeCount > 10
        ? 'Tuning the crystal morning radio dial for crisp voices…'
        : safeCount > 5
          ? 'Dimming the aisle sconces & settling plush velvet seats…'
          : safeCount > 0
            ? 'Parting the sapphire velvet curtains — get comfy!'
            : 'SHOWTIME! Stepping inside the cinema…';

  const checks = [
    { label: 'Projector warmed', done: safeCount <= 16 },
    { label: 'Radio dial tuned', done: safeCount <= 11 },
    { label: 'Lights dimmed', done: safeCount <= 6 },
    { label: 'Curtains lifting', done: safeCount <= 2 },
  ];

  return (
    <TownPlayhousePortal>
      <div
        className="tt-ph-modal-backdrop is-cinema"
        data-stage="navy-blossom-stage"
      >
        <div className="tt-nbs-edge is-left" aria-hidden="true">
          <StorybookVine fit="xMidYMid slice" variant="lotus" />
        </div>
        <div className="tt-nbs-edge is-right" aria-hidden="true">
          <StorybookVine fit="xMidYMid slice" variant="lotus" />
        </div>

        <div
          className="tt-ph-seat-prep tt-sp20-frame"
          role="dialog"
          aria-modal="true"
          aria-label="Preparing your cinema seat"
        >
          {/* Illustrated velvet curtain cinema backdrop */}
          <div className="tt-sp20-bg" aria-hidden="true">
            <img src="/images/brand/cinema-curtain-stage.webp" alt="" />
            <div className="tt-sp20-scrim" />
          </div>

          <div className="tt-sp20-content">
            <header className="tt-sp20-top">
              <span className="tt-sp20-kicker">
                <i></i> YOUR SEAT IS CONFIRMED · {episode.townName?.toUpperCase()} AIRWAVES
              </span>
              <h2 className="tt-sp20-heading">
                Settle In — <em>The Curtains Lift Soon!</em>
              </h2>
            </header>

            <div className="tt-sp20-grid">
              {/* LEFT: Luxury Vintage Golden Cinema Admission Ticket */}
              <article className="tt-vt-ticket" aria-label="Cinema admission ticket">
                <div className="tt-vt-main">
                  <div className="tt-vt-brand">
                    <span className="tt-vt-brand-name">★ TOFFEETOWNS AIRWAVES</span>
                    <b className="tt-vt-brand-pill">
                      {passLabel ? `${passLabel.toUpperCase()} · INCLUDED` : 'ADMIT ONE · 90-DAY PASS'}
                    </b>
                  </div>

                  <div className="tt-vt-hero-row">
                    <div className="tt-vt-thumb">
                      <img src={episode.poster} alt={episode.title} />
                    </div>
                    <div className="tt-vt-title-col">
                      <h3 className="tt-vt-title">{episode.title}</h3>
                      <p className="tt-vt-sub">
                        {episode.townName} · {episode.categoryLabel} · {episode.scenes?.length || 16} Scenes
                      </p>
                      <div className="tt-vt-cast">
                        {(episode.starring || []).slice(0, 4).map((name) => (
                          <span key={name}>{name}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="tt-vt-meta">
                    <div>
                      <small>SEAT</small>
                      <strong>{ticket.seat}</strong>
                    </div>
                    <div>
                      <small>ROW</small>
                      <strong>{ticket.row}</strong>
                    </div>
                    <div>
                      <small>TICKET NO.</small>
                      <strong className="is-code">{ticket.code}</strong>
                    </div>
                    <div>
                      <small>{passLabel ? 'ACCESS' : 'PAID'}</small>
                      <strong className="is-paid">{passLabel ? 'PASS ✓' : `${episode.price} CC`}</strong>
                    </div>
                  </div>

                  <div className="tt-vt-checks" aria-label="Theatre readiness checklist">
                    {checks.map((c) => (
                      <span key={c.label} className={c.done ? 'is-ok' : ''}>
                        {c.done ? '✓' : '○'} {c.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Perforated Tear Divider with Semicircular Notches */}
                <div className="tt-vt-perf" aria-hidden="true">
                  <i className="tt-vt-notch is-top" />
                  <i className="tt-vt-notch is-bot" />
                </div>

                {/* Right Tear-Off Stub */}
                <aside className="tt-vt-stub">
                  <small className="tt-vt-stub-show">ADMIT ONE</small>
                  <strong className="tt-vt-stub-seat">{ticket.seat}</strong>
                  <span className="tt-vt-stub-row">{ticket.row}</span>

                  <svg
                    className="tt-vt-barcode"
                    viewBox="0 0 88 38"
                    aria-hidden="true"
                  >
                    {[2, 6, 10, 13, 18, 22, 24, 29, 34, 38, 41, 46, 51, 54, 59, 63, 66, 71, 75, 80, 84].map(
                      (x, i) => (
                        <rect
                          key={x}
                          x={x}
                          y="0"
                          width={i % 3 === 0 ? 3 : i % 2 === 0 ? 1.5 : 2.2}
                          height="38"
                          fill="#2b1810"
                        />
                      )
                    )}
                  </svg>

                  <span className="tt-vt-stub-code">{ticket.code}</span>
                  <span className="tt-vt-seal">VALID ✓</span>
                </aside>
              </article>

              {/* RIGHT: Glowing Animated 20s Brass Countdown Dial */}
              <aside className="tt-sp20-timer-card" aria-live="polite">
                <small className="tt-sp20-timer-kicker">SHOW STARTS IN</small>

                <div className="tt-sp20-dial">
                  <svg viewBox="0 0 180 180" className="tt-sp20-svg" aria-hidden="true">
                    <defs>
                      <linearGradient id="ttSp20Gold" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fef08a" />
                        <stop offset="50%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#ea580c" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="90"
                      cy="90"
                      r={RING_RADIUS}
                      fill="rgba(10, 22, 46, 0.72)"
                      stroke="rgba(255, 255, 255, 0.14)"
                      strokeWidth="12"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="url(#ttSp20Gold)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={dashOffset}
                      transform="rotate(-90 90 90)"
                      style={{ transition: 'stroke-dashoffset 0.85s linear' }}
                    />
                  </svg>
                  <div className="tt-sp20-dial-num">
                    <strong>{String(safeCount).padStart(2, '0')}</strong>
                    <span>SECONDS</span>
                  </div>
                </div>

                <p className="tt-sp20-status">{stageMessage}</p>

                <div className="tt-sp20-tip">
                  <span>💡</span>
                  <p>
                    Tap <strong>Hide Dialogue</strong> inside the cinema anytime to enjoy 100% full-screen artwork!
                  </p>
                </div>
              </aside>
            </div>

            <footer className="tt-sp20-foot">
              <div className="tt-sp20-bar" aria-hidden="true">
                <span style={{ width: `${pct}%` }} />
              </div>
              <p className="tt-sp20-wait-note">
                Please settle into Seat <strong>{ticket.seat}</strong> — the curtains lift automatically when the dial reaches zero.
              </p>
            </footer>
          </div>
        </div>
      </div>
    </TownPlayhousePortal>
  );
}
