'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/ShowFeedbackCard.jsx
   Zero-scroll, zero-crop 2-column Show Complete & Revenue Upsell:
     - Left: Bravo header, compact BIG +LP + Badges/Card/Treat row,
             and interactive 5-star feedback form (fills height cleanly!)
     - Right: "UP NEXT · RECOMMENDED FOR YOU" unwatched story poster
              (never repeats the finished show!) + Watch Next CTA
              + Leaders Board link
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';

const FEEDBACK_KEY = 'toffeetowns-show-feedback';

export default function ShowFeedbackCard({
  itemId,
  itemTitle,
  endingTitle = 'Show Complete!',
  endingSummary = 'Bravo — you finished watching the show! How was the story and the ending? Share your feedback — we would love to hear from you!',
  accentColor = '#16a34a',
  lpEarned = 100,
  badgeLabel = 'Commonwealth Story Watcher Badge',
  rewardCard = 'ChocoBrook Collector Card',
  treat = 'Warm Caramel Toffee',
  nextEpisode = null,
  onWatchNext,
  onClose,
  closeLabel = 'Return to Town Airwaves',
}) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(window.localStorage.getItem(FEEDBACK_KEY) || '[]');
      const entry = {
        id: `${itemId}-${Date.now()}`,
        itemId,
        itemTitle,
        rating,
        comment: comment.trim(),
        at: Date.now(),
      };
      window.localStorage.setItem(FEEDBACK_KEY, JSON.stringify([entry, ...existing].slice(0, 50)));
    } catch {
      /* ignore storage errors */
    }
    setSubmitted(true);
  };

  return (
    <div className="tt-fb2-shell" style={{ '--fb-c': accentColor }}>
      {/* LEFT COLUMN: Bravo + Rewards Strip + 5-Star Feedback */}
      <section className="tt-fb2-left">
        <div className="tt-fb2-top-copy">
          <span className="tt-fb2-kicker">✦ {endingTitle}</span>
          <h2 className="tt-fb2-title">{itemTitle}</h2>
          <p className="tt-fb2-bravo">{endingSummary}</p>
        </div>

        {/* Compact BIG LP + Rewards Grid (zero cropping!) */}
        <div className="tt-fb2-strip">
          <div className="tt-fb2-lp-pill">
            <small>LP ACHIEVED</small>
            <strong>+{lpEarned} <em>LP</em></strong>
          </div>
          <div className="tt-fb2-mini-rewards">
            <div><span>🏅</span><small>Badge</small><strong>{badgeLabel}</strong></div>
            <div><span>🃏</span><small>Card</small><strong>{rewardCard}</strong></div>
            <div><span>🍫</span><small>Treat</small><strong>{treat}</strong></div>
          </div>
        </div>

        <div className="tt-fb2-form-box">
          {submitted ? (
            <div className="tt-fb2-thanks" role="status">
              <span className="tt-fb2-thanks-icon">💛</span>
              <h3>Thank you so much, Traveller!</h3>
              <p>
                Your <strong>{rating}-star review</strong> has been warmly pinned inside the ChocoBrook Playhouse Guestbook!
              </p>
              <div className="tt-fb2-actions">
                <Link href="/leaders" className="tt-fb2-btn-gold" onClick={onClose}>
                  🏆 View Town Leaders →
                </Link>
                {onClose && (
                  <button type="button" className="tt-fb2-btn-ghost" onClick={onClose}>
                    {closeLabel}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form className="tt-fb2-form" onSubmit={handleSubmit}>
              <h3 className="tt-fb2-form-head">How was the story &amp; the ending?</h3>
              <div className="tt-fb2-stars" role="radiogroup" aria-label="Rate this show">
                {[1, 2, 3, 4, 5].map((star) => {
                  const lit = star <= (hoverRating || rating);
                  return (
                    <button
                      key={star}
                      type="button"
                      aria-label={`${star} star${star > 1 ? 's' : ''}`}
                      className={`tt-fb2-star${lit ? ' is-lit' : ''}`}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </button>
                  );
                })}
                <span className="tt-fb2-rating-lbl">
                  {(hoverRating || rating) === 5
                    ? 'Pure Magic!'
                    : (hoverRating || rating) === 4
                      ? 'Really Lovely!'
                      : (hoverRating || rating) === 3
                        ? 'Good Fun!'
                        : (hoverRating || rating) === 2
                          ? 'Needs More Caramel'
                          : 'Tell Us Why'}
                </span>
              </div>

              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell the Mayor & townsfolk what made you laugh or surprised you…"
                rows={3}
                maxLength={260}
              />

              <div className="tt-fb2-actions">
                <button type="submit" className="tt-fb2-btn-primary">
                  Send Feedback &amp; Stars
                </button>
                {onClose && (
                  <button type="button" className="tt-fb2-btn-ghost" onClick={onClose}>
                    {closeLabel}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </section>

      {/* RIGHT COLUMN: UP NEXT — Recommended Unwatched Show (Revenue Upsell!) */}
      <aside className="tt-fb2-right">
        <span className="tt-fb2-upnext-pill">✦ UP NEXT · RECOMMENDED FOR YOU</span>

        {nextEpisode ? (
          <>
            <div className="tt-fb2-poster is-contain">
              <img src={nextEpisode.poster} alt={nextEpisode.title} />
            </div>
            <div className="tt-fb2-next-copy">
              <h3>{nextEpisode.title}</h3>
              <small>
                {nextEpisode.townName} · {nextEpisode.categoryLabel} · {nextEpisode.scenes?.length || 14} Scenes
              </small>
              <p>
                {nextEpisode.synopsisPara1 ||
                  'Ready for your next adventure? Unlock this episode to earn another +100 LP toward the Top 10!'}
              </p>
            </div>
            <button
              type="button"
              className="tt-fb2-watch-next"
              onClick={() => (onWatchNext ? onWatchNext(nextEpisode) : onClose?.())}
            >
              ▶ Watch Next · {nextEpisode.price || 100} Coins →
            </button>
          </>
        ) : (
          <div className="tt-fb2-next-copy">
            <h3>More Stories Waiting in ChocoBrook!</h3>
            <p>Visit the Town Playhouse to explore more illustrated mysteries and climb past #10 Chef Drumble Bun.</p>
            <Link href="/town-playhouse?townId=caramel-cove" className="tt-fb2-watch-next" onClick={onClose}>
              ▶ Browse All Episodes →
            </Link>
          </div>
        )}

        <Link href="/leaders" className="tt-fb2-leader-cta" onClick={onClose}>
          🏆 See Your Spot on Town Leaders →
        </Link>
      </aside>
    </div>
  );
}
