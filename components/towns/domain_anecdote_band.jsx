'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/domain_anecdote_band.jsx
   Signature 65% Image / 35% Story Text · 550px-tall showcase
   for ONE domain anecdote with 3 interactive scenes to scroll/step
   through and read! Reusable cleanly across Caramel Cove,
   Cocoa Canyon & Banoffee Valley.
   ============================================================ */
import { useEffect, useState } from 'react';
import ShareLinkButton from '@/components/home/ShareLinkButton';

export default function DomainAnecdoteBand({
  domain,
  anecdote,
  townName,
  editionLabel = '',
  editionDate = '',
  reverse = false,
  isDev = false,
}) {
  const [sceneIdx, setSceneIdx] = useState(0);

  // Reset cleanly back to Scene 1 whenever the user switches town
  useEffect(() => {
    setSceneIdx(0);
  }, [anecdote?.id]);

  if (!anecdote || !Array.isArray(anecdote.scenes) || !anecdote.scenes.length) {
    return null;
  }

  const total = anecdote.scenes.length;
  const active = anecdote.scenes[sceneIdx] || anecdote.scenes[0];

  // Rich, funny 3-paragraph copy for every single scene (uses custom paragraphs if provided)
  const paragraphs = Array.isArray(active.paragraphs) && active.paragraphs.length >= 2
    ? active.paragraphs
    : [
        active.text,
        `By the time word reached the nearest corner bench in ${townName}, everyone had already invented three wildly exaggerated theories about how ${anecdote.who} pulled it off. Even the sleepy harbour pigeons stopped pecking breadcrumbs just to listen in with curious tilted heads.`,
        `As always in ${townName}, the real cure for the commotion turned out to be warm mugs of cocoa, loud belly laughs, and a solemn town promise that “next Tuesday will definitely be quieter”—a promise nobody in the lane actually believes for a second!`,
      ];

  const prevScene = () => setSceneIdx((i) => (i - 1 + total) % total);
  const nextScene = () => setSceneIdx((i) => (i + 1) % total);

  const mediaPane = (
    <div className="tt-dab-media">
      <img
        src={active.image}
        alt={active.caption || anecdote.title}
        className={active.isPortrait ? 'is-portrait' : ''}
      />
      <span className="tt-dab-counter">
        {sceneIdx + 1} / {total}
      </span>

      <button
        type="button"
        className="tt-dab-arrow is-prev"
        onClick={prevScene}
        aria-label="Previous scene"
      >
        ‹
      </button>
      <button
        type="button"
        className="tt-dab-arrow is-next"
        onClick={nextScene}
        aria-label="Next scene"
      >
        ›
      </button>

      <div className="tt-dab-dots" role="tablist" aria-label="Choose scene">
        {anecdote.scenes.map((sc, idx) => (
          <button
            key={sc.label}
            type="button"
            role="tab"
            aria-selected={idx === sceneIdx}
            className={idx === sceneIdx ? 'is-active' : ''}
            onClick={() => setSceneIdx(idx)}
            aria-label={`View scene ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );

  const copyPane = (
    <div className="tt-dab-copy">
      <div className="tt-dab-fixed-top">
        <div className="tt-dab-top" style={{ flexWrap: 'nowrap', gap: 6 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap', minWidth: 0 }}>
            <span className="tt-dab-pill" style={{ whiteSpace: 'nowrap' }}>
              {domain.icon} {domain.label}
            </span>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: 999,
                background: '#fef3c7',
                border: '1.5px solid #e7c56a',
                color: '#92400e',
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              📍 {townName}
            </span>
          </div>
          {isDev && (
            <span className="tt-dab-dev-tag" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
              ● LIVE · {anecdote.id}
            </span>
          )}
        </div>

        <h3 id={`dab-title-${anecdote.id}`}>{anecdote.title}</h3>

        <div className="tt-dab-meta">
          <span><strong>Who:</strong> {anecdote.who}</span>
          <span><strong>Where:</strong> {anecdote.where || townName}</span>
        </div>

        <div className="tt-dab-scene-label">{active.label}</div>
      </div>

      {/* Scrollable 3-paragraph story body (top header & bottom buttons stay pinned!) */}
      <div className="tt-dab-scroll-body">
        {paragraphs.map((p, idx) => (
          <p key={idx} className="tt-dab-text">{p}</p>
        ))}
        {active.caption && (
          <small className="tt-dab-caption">“{active.caption}”</small>
        )}
      </div>

      <div className="tt-dab-foot">
        <div className="tt-dab-nav">
          <button type="button" onClick={prevScene} className="tt-dab-nav-btn">
            ← Prev
          </button>
          <button type="button" onClick={nextScene} className="tt-dab-nav-btn is-main">
            Next Scene →
          </button>
        </div>
        <ShareLinkButton url={`/town-anecdotes?event=${anecdote.id}`} title={anecdote.title} compact />
      </div>
    </div>
  );

  return (
    <section
      className={`tt-dab-band${reverse ? ' is-reverse' : ''}`}
      style={{ '--dab-c': domain.color }}
      aria-labelledby={`dab-title-${anecdote.id}`}
    >
      {reverse ? (
        <>
          {copyPane}
          {mediaPane}
        </>
      ) : (
        <>
          {mediaPane}
          {copyPane}
        </>
      )}
    </section>
  );
}

