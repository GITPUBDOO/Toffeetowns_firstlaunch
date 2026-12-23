'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const MediaViewerContext = createContext(null);

export function MediaViewerProvider({ children }) {
  const [media, setMedia] = useState(null);
  const [unavailable, setUnavailable] = useState(false);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  const openMedia = useCallback((nextMedia) => {
    triggerRef.current = document.activeElement;
    setMedia(nextMedia);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (media && !dialog.open) dialog.showModal();
    else if (!media && dialog.open) dialog.close();
  }, [media]);

  useEffect(() => setUnavailable(false), [media?.src]);

  const closeMedia = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    else setMedia(null);
  };

  return (
    <MediaViewerContext.Provider value={openMedia}>
      {children}
      <dialog
        ref={dialogRef}
        className="tt-media-viewer"
        aria-labelledby="tt-media-viewer-title"
        onClose={() => {
          setMedia(null);
          requestAnimationFrame(() => triggerRef.current?.focus());
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeMedia();
        }}
      >
        {media ? (
          <div className="tt-media-viewer-content">
            <header className="tt-media-viewer-header">
              <div>
                <span>{media.type === 'video' ? 'SHORT FILM · LARGE VIEW' : 'STORY ART · LARGE VIEW'}</span>
                <h2 id="tt-media-viewer-title">{media.label || media.alt || 'ToffeeTowns media'}</h2>
              </div>
              <button type="button" onClick={closeMedia} aria-label="Close media view">×</button>
            </header>
            <div className={`tt-media-viewer-stage is-${media.type}`}>
              {media.type === 'video' ? (
                unavailable ? (
                  <MediaPlaceholder
                    type="video"
                    title={`${media.label || 'This short film'} is taking a breather`}
                    description="The clip could not be loaded just now. Please try again later."
                  />
                ) : (
                  <video
                    src={media.src}
                    poster={media.poster}
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => setUnavailable(true)}
                  />
                )
              ) : (
                unavailable ? (
                  <MediaPlaceholder
                    title={`${media.label || 'This illustration'} is taking a breather`}
                    description="The artwork could not be loaded just now. Please try again later."
                  />
                ) : (
                  <img src={media.src} alt={media.alt || ''} onError={() => setUnavailable(true)} />
                )
              )}
            </div>
            {media.caption ? <p className="tt-media-viewer-caption">{media.caption}</p> : null}
          </div>
        ) : null}
      </dialog>
    </MediaViewerContext.Provider>
  );
}

export function MediaExpandButton({
  src,
  type = 'image',
  alt = '',
  poster,
  label,
  caption,
  className = '',
}) {
  const openMedia = useContext(MediaViewerContext);
  if (!openMedia) throw new Error('MediaExpandButton must be rendered inside MediaViewerProvider.');

  return (
    <button
      type="button"
      className={`tt-media-expand ${className}`.trim()}
      aria-label={`View ${type} larger${label || alt ? `: ${label || alt}` : ''}`}
      title="Open a larger view"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        openMedia({ src, type, alt, poster, label, caption });
      }}
    >
      <span aria-hidden="true">⤢</span>
      <span className="tt-media-expand-label">View larger</span>
    </button>
  );
}

export function MediaImage({ src, alt = '', placeholderTitle, className = '', ...imageProps }) {
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => setUnavailable(false), [src]);

  if (!src || unavailable) {
    return (
      <MediaPlaceholder
        title={placeholderTitle || alt || 'A lovely view is on its way'}
        className={className}
      />
    );
  }

  return (
    <img
      {...imageProps}
      className={className}
      src={src}
      alt={alt}
      onError={() => setUnavailable(true)}
    />
  );
}

export function MediaPlaceholder({
  type = 'image',
  title = 'A lovely view is on its way',
  description = 'This storybook frame is ready for its next piece of art.',
  className = '',
}) {
  return (
    <div className={`tt-media-placeholder is-${type} ${className}`.trim()} role="img" aria-label={`${type} placeholder: ${title}`}>
      <span className="tt-media-placeholder-orbit" aria-hidden="true">{type === 'video' ? '▶' : '✦'}</span>
      <span className="tt-media-placeholder-label">
        {type === 'video' ? 'SHORT CLIP IN THE WORKSHOP' : 'ILLUSTRATION IN THE WORKSHOP'}
      </span>
      <strong>{title}</strong>
      <span className="tt-media-placeholder-copy">{description}</span>
    </div>
  );
}
