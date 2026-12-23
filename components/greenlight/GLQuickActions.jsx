'use client';
/* ============================================================
   TOFFEETOWNS · components/greenlight/GLQuickActions.jsx
   Authentic original Greenlight `.quick` / `.qbtn` hover buttons
   (Wishlist Heart · Share · Quick View Eye).
   Visible strictly in `body[data-tt-theme="greenlight"]` so the
   Chocolate theme stays 100% untouched!
   ============================================================ */
import { useState } from 'react';
import { I } from '@/components/Icons';
import { useWish } from '@/store/useWishStore';

export default function GLQuickActions({ itemId, title, shareUrl, onView }) {
  const wishIds = useWish((s) => s.ids);
  const toggleWish = useWish((s) => s.toggle);
  const wished = wishIds.includes(itemId);
  const [copied, setCopied] = useState(false);

  const stop = (fn) => (e) => {
    e.stopPropagation();
    fn(e);
  };

  const handleShare = () => {
    try {
      const full = typeof window !== 'undefined' ? `${window.location.origin}${shareUrl}` : shareUrl;
      navigator.clipboard?.writeText(full);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore clipboard error */
    }
  };

  return (
    <div className="gl-quick-row" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        className={`qbtn${wished ? ' on' : ''}`}
        aria-label={wished ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
        title={wished ? 'Saved to wishlist' : 'Wishlist'}
        onClick={stop(() => toggleWish(itemId))}
      >
        {wished ? I.heartFill({}) : I.heart({})}
      </button>

      <button
        type="button"
        className={`qbtn${copied ? ' on' : ''}`}
        aria-label={`Share ${title}`}
        title={copied ? 'Link copied!' : 'Share'}
        onClick={stop(handleShare)}
      >
        {I.share ? I.share({}) : I.arrow({})}
      </button>

      {onView && (
        <button
          type="button"
          className="qbtn"
          aria-label={`Open ${title}`}
          title="Quick view"
          onClick={stop(onView)}
        >
          {I.eye({})}
        </button>
      )}
    </div>
  );
}
