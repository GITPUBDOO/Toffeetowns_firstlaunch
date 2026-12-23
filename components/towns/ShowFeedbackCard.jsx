'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/ShowFeedbackCard.jsx
   Reusable Completion Rewards (LP + Collectible Card/Treat —
   ZERO free Cocoa Coins!) & Interactive 5-Star Feedback Form.
   Used at the end of BOTH Town Puzzles and Town Airwaves shows.
   ============================================================ */
import { useState } from 'react';

const FEEDBACK_KEY = 'toffeetowns-show-feedback';

export default function ShowFeedbackCard({
  itemId,
  itemTitle,
  endingTitle = 'Show Complete!',
  endingSummary = 'Lovely job completing this ChocoBrook adventure, Traveller!',
  accentColor = '#16a34a',
  lpEarned = 80,
  rewardCard = 'ChocoBrook Story Card',
  treat = 'Warm Caramel Toffee',
  onClose,
  closeLabel = 'Back to Library',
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
    <div className="tt-fb-card" style={{ '--fb-c': accentColor }}>
      <div className="tt-fb-hero">
        <span className="tt-fb-badge">✦ {endingTitle}</span>
        <h2>{itemTitle}</h2>
        <p>{endingSummary}</p>

        {/* Rewards Row — Legacy Points + Collectible Card & Treat (NO free coins) */}
        <div className="tt-fb-rewards">
          <div className="tt-fb-reward">
            <small>Legacy Points</small>
            <strong>+{lpEarned} LP</strong>
          </div>
          <div className="tt-fb-reward">
            <small>Card Unlocked</small>
            <strong>🃏 {rewardCard}</strong>
          </div>
          <div className="tt-fb-reward">
            <small>Sweet Treat</small>
            <strong>🍫 {treat}</strong>
          </div>
        </div>
      </div>

      {/* Interactive 5-Star Rating & Feedback Form */}
      <div className="tt-fb-form-wrap">
        {submitted ? (
          <div className="tt-fb-thanks" role="status">
            <strong>💛 Thank you, Traveller!</strong>
            <p>
              Your {rating}-star review has been pinned inside the Playhouse Guestbook.
            </p>
            {onClose ? (
              <button type="button" className="tt-pause-btn-primary" onClick={onClose}>
                {closeLabel}
              </button>
            ) : null}
          </div>
        ) : (
          <form className="tt-fb-form" onSubmit={handleSubmit}>
            <h3>How did you enjoy this adventure?</h3>
            <div className="tt-fb-stars" role="radiogroup" aria-label="Rate this experience">
              {[1, 2, 3, 4, 5].map((star) => {
                const lit = star <= (hoverRating || rating);
                return (
                  <button
                    key={star}
                    type="button"
                    aria-label={`${star} star${star > 1 ? 's' : ''}`}
                    className={`tt-fb-star${lit ? ' is-lit' : ''}`}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </button>
                );
              })}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell the Mayor & townsfolk what made you laugh or surprised you…"
              rows={3}
              maxLength={260}
            />
            <div className="tt-fb-actions">
              <button type="submit" className="tt-pause-btn-primary">
                Send Feedback &amp; Stars
              </button>
              {onClose ? (
                <button type="button" className="tt-pause-btn-secondary" onClick={onClose}>
                  {closeLabel}
                </button>
              ) : null}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

