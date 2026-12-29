'use client';

import { useState } from 'react';

export default function ShareLinkButton({ title, text, url, className = '' }) {
  const [status, setStatus] = useState('');

  const share = async (event) => {
    event.stopPropagation();
    const shareUrl = new URL(url, window.location.origin).toString();

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url: shareUrl });
        setStatus('Thanks for sharing!');
      } catch (error) {
        if (error?.name !== 'AbortError') {
          setStatus('Sharing did not open. You can copy the page link to share it.');
        }
      }
      return;
    }

    if (!navigator.clipboard?.writeText) {
      setStatus('Sharing is not available in this browser.');
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus('Link copied — invite a friend.');
    } catch {
      setStatus('Could not copy the link. Try copying the page address.');
    }
  };

  return (
    <span className={`tt-share-control ${className}`.trim()}>
      <button
        className="tt-share-button"
        type="button"
        onClick={share}
        aria-label={`Share ${title}`}
        title="Share"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.7 10.6 6.6-4.2M8.7 13.4l6.6 4.2" />
        </svg>
      </button>
      <span className="tt-share-status" role="status" aria-live="polite">{status}</span>
    </span>
  );
}
