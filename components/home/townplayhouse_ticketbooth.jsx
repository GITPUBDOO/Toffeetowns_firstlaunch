'use client';
/* ============================================================
   TOFFEETOWNS · components/home/townplayhouse_ticketbooth.jsx
   Reusable zero-scroll Ticket Booth Payment Gateway (92vw×99.5dvh)
   extracted from ToffeeStories.jsx so every module stays < 800 lines.
   ============================================================ */
import Link from 'next/link';
import TownPlayhousePortal from '@/components/home/townplayhouse_portal';
import StorybookVine from '@/components/common/storybook_vine';

export default function TownPlayhouseTicketBooth({
  open,
  episode,
  balance,
  onConfirm,
  onClose,
}) {
  if (!open || !episode) return null;

  return (
    <TownPlayhousePortal>
      <div
        className="tt-ph-modal-backdrop"
        data-stage="navy-blossom-stage"
        onClick={onClose}
      >
        <div className="tt-nbs-edge is-left" aria-hidden="true">
          <StorybookVine fit="xMidYMid slice" variant="tulip" />
        </div>
        <div className="tt-nbs-edge is-right" aria-hidden="true">
          <StorybookVine fit="xMidYMid slice" variant="tulip" />
        </div>
        <div
          className="tt-pay-booth"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm ticket payment"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="tt-pay-booth-head">
            <div className="tt-pay-booth-head-left">
              <span className="tt-ph-file-kicker"><i></i> Internal Cocoa Coin Gateway · Ticket Booth</span>
              <h2>{episode.townName} · {episode.categoryLabel}</h2>
            </div>
            <button type="button" className="tt-ctrl-btn is-exit" onClick={onClose}>
              EXIT ✕
            </button>
          </div>
          <div className="tt-pay-booth-body">
            <div className="tt-pay-booth-art">
              <img src={episode.poster} alt={episode.title} />
              <span className="tt-pay-booth-tag">PREMIERE · {episode.scenes?.length || 16} ILLUSTRATED SCENES</span>
            </div>
            <div className="tt-pay-booth-copy">
              <h3 className="tt-pay-booth-title">Ready to Unlock Your Ticket?</h3>
              <p className="tt-pay-booth-sub">
                <strong>{episode.title}</strong> — step into {episode.townName}’s morning mystery!
              </p>
              <div className="tt-pay-booth-starring">
                <small>Starring:</small>
                {(episode.starring || []).slice(0, 4).map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
              <div className="tt-pay-booth-ledger">
                <div><span>Current Balance</span><strong className="is-num">{balance} <em>coins</em></strong></div>
                <div><span>Episode Ticket</span><strong className="is-num is-cost">− {episode.price} <em>coins</em></strong></div>
                <div className="is-total"><span>Balance After</span><strong className="is-num is-after">{Math.max(0, balance - episode.price)} <em>coins</em></strong></div>
              </div>
              <div className="tt-pay-booth-perks">
                <div className="is-p1"><strong>{episode.scenes?.length || 16}</strong><span>Full HD Scenes</span></div>
                <div className="is-p2"><strong>90 Days</strong><span>Rewatch Pass</span></div>
                <div className="is-p3"><strong>70 / 30</strong><span>Cinema View</span></div>
              </div>
              <p className="tt-pay-booth-note">
                Includes <strong>unlimited rewatch for 90 days</strong>. Purchased Cocoa Coins never expire — unlocks are final and non-refundable.
              </p>
              <div className="tt-pay-booth-actions">
                {balance < episode.price ? (
                  <Link href="/town-treasury" className="pz-recharge-btn" onClick={onClose}>
                    🪙 Want to Recharge? ({balance}/{episode.price}) →
                  </Link>
                ) : (
                  <button type="button" className="tt-pay-booth-go" onClick={onConfirm}>
                    ✓ Good to Pay · {episode.price} Coins →
                  </button>
                )}
                <button type="button" className="tt-pay-booth-back" onClick={onClose}>
                  ← Let Me Think
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </TownPlayhousePortal>
  );
}

