'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/anecdote_detail_panel.jsx
   Clean horizontal detail view for any Daily News / Anecdote:
   - Crisp 3:2 image on the LEFT, expansive funny story on the RIGHT
   - Explicitly shows WHO · WHICH TOWN · WHAT HAPPENED
   - Includes a Dev Verification Strip (visible to Dev/Yogesh or ?dev=1)
     showing Published / Unpublished status, Event ID, Date, Month,
     Domain, image path & ready-to-use 3:2 art prompt!
   ============================================================ */
import { useState } from 'react';
import Link from 'next/link';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import { formatToffeeDate } from '@/content/calendar';

export default function AnecdoteDetailPanel({
  event,
  domainMeta,
  isDev = false,
  onClose,
}) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  if (!event) return null;

  const dm = domainMeta || { icon: '📌', label: event.domain || 'Daily', color: '#2563eb' };
  const dateText = event.dateObj ? formatToffeeDate(event.dateObj, { includeWeekday: true }) : event.dateKey;
  const isPublished = event.published !== false;
  const shareUrl = `/town-anecdotes?event=${event.id}`;

  const copyPrompt = async () => {
    if (!event.imagePromptHint) return;
    try {
      await navigator.clipboard.writeText(event.imagePromptHint);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch { /* ignore */ }
  };

  return (
    <section
      id="anecdote-detail-view"
      className="tt-adp-wrap"
      style={{ '--adp-c': dm.color }}
      aria-label={`Details for ${event.title}`}
    >
      {/* Top Dev Verification Strip (visible to Dev or via ?dev=1) */}
      {isDev && (
        <div className="tt-adp-devbar" role="region" aria-label="Developer verification details">
          <div className="tt-adp-dev-badges">
            <span className={`tt-adp-pub ${isPublished ? 'is-live' : 'is-draft'}`}>
              {isPublished ? '● PUBLISHED' : '○ UNPUBLISHED / PREVIEW'}
            </span>
            <span><strong>ID:</strong> {event.id}</span>
            <span><strong>TOWN:</strong> {event.townName}</span>
            <span><strong>WHO:</strong> {event.actorName || 'Ensemble'}</span>
            <span><strong>DOMAIN:</strong> {dm.label}</span>
            <span><strong>DATE:</strong> {dateText}</span>
            <span><strong>RATIO:</strong> 3:2</span>
          </div>
          {event.imagePromptHint && (
            <button type="button" className="tt-adp-prompt-btn" onClick={copyPrompt}>
              {copiedPrompt ? '✓ Prompt Copied!' : 'Copy 3:2 Art Prompt'}
            </button>
          )}
        </div>
      )}

      {/* Horizontal Image-Left (3:2) / Text-Right Layout */}
      <div className="tt-adp-grid">
        <div className="tt-adp-media">
          <div className="tt-adp-frame">
            <img
              src={event.image}
              alt={`${event.actorName || event.townName} — ${event.title}`}
              className={event.isPortrait ? 'is-portrait' : ''}
            />
          </div>
          {isDev && (
            <div className="tt-adp-img-path">
              Image file: <code>{event.image}</code>
            </div>
          )}
        </div>

        <div className="tt-adp-copy">
          <div className="tt-adp-toprow">
            <span className="tt-adp-pill">{dm.icon} {dm.label} · {event.dayLabel}</span>
            <span className="tt-adp-date">{dateText}</span>
          </div>

          <h2>{event.title}</h2>

          <div className="tt-adp-who-row">
            <span><strong>Who:</strong> {event.actorName || 'Townsfolk'}{event.actorRole ? ` (${event.actorRole})` : ''}</span>
            <span><strong>Where:</strong> {event.townName}</span>
          </div>

          <p className="tt-adp-lead">{event.summary}</p>

          {Array.isArray(event.storyBeats) && event.storyBeats.length > 0 && (
            <ol className="tt-adp-beats">
              {event.storyBeats.map((beat, idx) => (
                <li key={idx}>
                  <span className="tt-adp-beat-num">{idx + 1}</span>
                  <span>{beat}</span>
                </li>
              ))}
            </ol>
          )}

          {isDev && event.imagePromptHint && (
            <div className="tt-adp-brief">
              <small>DEV · 3:2 IMAGE GENERATION BRIEF</small>
              <p>{event.imagePromptHint}</p>
            </div>
          )}

          <div className="tt-adp-actions">
            <button type="button" className="tt-adp-back" onClick={onClose}>
              ← Back to 4-Day Feed
            </button>
            <ShareLinkButton url={shareUrl} title={event.title} />
            {event.href && event.href !== '/town-anecdotes' && (
              <Link href={event.href} className="tt-adp-link">
                Visit {event.source || 'Related Page'} →
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

