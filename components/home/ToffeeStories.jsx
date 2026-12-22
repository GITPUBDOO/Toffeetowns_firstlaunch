'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import StoryFilm from '@/components/home/StoryFilm';
import { TOFFEETOWNS } from '@/content/toffeetowns';
import CharacterAvatar from '@/components/home/CharacterAvatar';
import ShareLinkButton from '@/components/home/ShareLinkButton';
import { COCOA_PRODUCTS } from '@/content/cocoa-products';
import { useCoinStore } from '@/store/useCoinStore';
import {
  generateStory,
  STORY_FILES,
  STORY_WORLD,
  validateStoryEngine,
} from '@/content/story-engine';

validateStoryEngine();

export default function ToffeeStories({ townId = null, initialFileId = STORY_FILES[0].id }) {
  const [fileId, setFileId] = useState(initialFileId);
  const [activeStoryId, setActiveStoryId] = useState(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [showDialogue, setShowDialogue] = useState(true);
  const [imageOnly, setImageOnly] = useState(false);
  const [walletWarning, setWalletWarning] = useState(false);
  const closeButton = useRef(null);
  const storyTrigger = useRef(null);
  const activeFile = STORY_FILES.find((file) => file.id === fileId);
  const balance = useCoinStore((state) => state.balance);
  const unlocked = useCoinStore((state) => state.unlocked);
  const unlockOnce = useCoinStore((state) => state.unlockOnce);
  const episodePrice = COCOA_PRODUCTS.storyTicket.price;
  const towns = townId ? TOFFEETOWNS.filter((town) => town.id === townId) : TOFFEETOWNS;
  const activeStory = useMemo(() => {
    if (!activeStoryId) return null;
    return generateStory(activeStoryId.townId, activeStoryId.fileId);
  }, [activeStoryId]);
  const activeScene = activeStory?.scenes[sceneIndex] ?? null;

  useEffect(() => {
    if (!activeStory) {
      storyTrigger.current?.focus();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setActiveStoryId(null);
        setImageOnly(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setSceneIndex((current) => Math.min(current + 1, activeStory.scenes.length - 1));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setSceneIndex((current) => Math.max(current - 1, 0));
      } else if (event.key === 'Tab') {
        const dialog = closeButton.current?.closest('[role="dialog"]');
        const focusable = dialog?.querySelectorAll('button:not(:disabled), a[href]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeStory]);

  const openStory = (event, townId) => {
    const storyKey = `story:${townId}:${fileId}`;
    const result = unlockOnce(storyKey, episodePrice, `Story Episode · ${generateStory(townId, fileId).title}`);
    if (!result.ok) {
      setWalletWarning(true);
      return;
    }
    setWalletWarning(false);
    storyTrigger.current = event.currentTarget;
    setSceneIndex(0);
    setImageOnly(false);
    setShowDialogue(true);
    setActiveStoryId({ fileId, townId });
  };

  const closeStory = () => {
    setActiveStoryId(null);
    setImageOnly(false);
  };

  return (
    <section className="tt-section tt-stories tt-playhouse" id="tt-stories">
      <div className="tt-story-head">
        <div>
          <span className="tt-kicker"><i></i> Step into the storybook</span>
          <h2 className="tt-story-library-title">{townId ? `${towns[0]?.name ?? 'Your town'}.` : 'Ten towns.'} <em>Endless cocoa capers.</em></h2>
        </div>
        <span className="tt-story-label"><i></i> {STORY_WORLD.province} · {episodePrice} Cocoa Coins per episode</span>
      </div>

      <StoryFilm />

      <div className="tt-story-canon">
        <span className="tt-canon-stamp">THE COMMONWEALTH ERA · YEAR 801</span>
        <p>
          A storybook-medieval Commonwealth with steam trams, radios, dial phones,
          propeller mailplanes and early calculating engines. Ten towns share ingredients
          to make chocolate for the whole universe. Market councils, travelling makers and
          friendly rivals keep the roads busy; when a mix-up happens, neighbours settle it
          with fair trade, open ledgers and lively votes.
        </p>
      </div>

      <div className="tt-story-browser" id="story-files">
        <div className="tt-story-browser-heading">
          <div>
            <span className="tt-story-episode">PICK A FILE, THEN PICK A TOWN</span>
            <h3>What curious thing happened <em>this time?</em></h3>
          </div>
          <span className="tt-story-count">
            <b>{STORY_FILES.length}</b> story files · <b>{towns.length}</b> {towns.length === 1 ? 'town' : 'towns'} · <b>{episodePrice}</b> coins per episode
          </span>
        </div>

        <div className="tt-story-tabs" role="tablist" aria-label="Story file categories">
          {STORY_FILES.map((file) => (
            <button
              type="button"
              role="tab"
              id={`story-tab-${file.id}`}
              aria-selected={file.id === fileId}
              aria-controls="story-catalogue"
              className={file.id === fileId ? 'is-active' : ''}
              key={file.id}
              onClick={() => setFileId(file.id)}
            >
              <span>{file.label}</span>
              <small>
                <b>{towns.length}</b> {towns.length === 1 ? 'episode' : 'episodes'} · <b>{episodePrice}</b> coins each
              </small>
            </button>
          ))}
        </div>

        <div
          className="tt-story-file-note"
          role="tabpanel"
          id="story-catalogue"
          aria-labelledby={`story-tab-${fileId}`}
        >
          <div className="tt-story-file-intro">
            <p>{activeFile.tagline}</p>
            <span>Pick a town&apos;s episode below. Every ticket opens its complete fourteen-scene story; the same ticket unlocks future visits.</span>
          </div>
          <div className="tt-story-grid">
            {towns.map((town) => {
              const story = generateStory(town.id, fileId);
              const isOwned = unlocked.includes(`story:${town.id}:${fileId}`);
              return (
                <article className="tt-story-card" key={story.id}>
                  <div className="tt-story-card-art">
                    <img src={town.image} alt="" loading="lazy" />
                    <span className="tt-flip-flap" aria-hidden="true"></span>
                    <span className="tt-story-card-number">
                      <span>EPISODE</span>
                      <strong>14</strong>
                      <span>SCENES</span>
                    </span>
                    <ShareLinkButton
                      className="tt-story-share"
                      title={story.title}
                      text={`Discover ${story.title} from ${town.name} in the ToffeeTowns Playhouse.`}
                      url={`/town-playhouse?townId=${encodeURIComponent(town.id)}&fileId=${encodeURIComponent(activeFile.id)}#story-files`}
                    />
                  </div>
                  <div className="tt-story-card-copy">
                    <span className="tt-story-card-town">{town.name} · {activeFile.label}</span>
                    <h4>{story.title}</h4>
                    <p>{story.synopsis}</p>
                    <span className="tt-story-cast-count">{story.localCharacterCount} local characters · 1 visiting neighbour</span>
                    <button
                      type="button"
                      className="tt-story-open"
                      onClick={(event) => openStory(event, town.id)}
                      aria-haspopup="dialog"
                      aria-label={`Read ${story.title} from ${town.name}`}
                    >
                      {isOwned ? 'Revisit your episode' : `Unlock episode · ${episodePrice} Cocoa Coins`} <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {walletWarning ? (
        <p className="tt-wallet-warning" role="status">
          This episode costs {episodePrice} Cocoa Coins; your purse has {balance}. Visit the <Link href="/town-treasury">Town Treasury</Link> for more.
        </p>
      ) : null}

      <p className="tt-video-note">
        Each story draws its ingredients, routes, landmarks and cast from that town&apos;s DNA.
        The character roster rotates, so every tale has a different little team.
      </p>

      {activeStory && activeScene && (
        <div className="tt-reader-backdrop" onClick={closeStory}>
          <section
            className={`tt-reader ${imageOnly ? 'is-image-only' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tt-reader-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="tt-reader-toolbar">
              <div>
                <span className="tt-reader-world">{STORY_WORLD.province.toUpperCase()} · YEAR {STORY_WORLD.confectionYear}</span>
                <h2 id="tt-reader-title">{activeStory.title}</h2>
              </div>
              <div className="tt-reader-actions">
                <button
                  type="button"
                  className={showDialogue ? 'is-active' : ''}
                  aria-pressed={showDialogue}
                  onClick={() => setShowDialogue((visible) => !visible)}
                >
                  {showDialogue ? 'Hide dialogue' : 'Show dialogue'}
                </button>
                <button
                  type="button"
                  aria-pressed={imageOnly}
                  onClick={() => setImageOnly((visible) => !visible)}
                >
                  {imageOnly ? 'Show story text' : 'Image view'}
                </button>
                <button ref={closeButton} type="button" className="tt-reader-close" onClick={closeStory} aria-label="Close story">
                  <span aria-hidden="true">×</span>
                </button>
              </div>
            </header>

            <div className={`tt-reader-stage ${activeScene.layout}`}>
              <div className="tt-reader-art">
                <img src={activeScene.image} alt={activeScene.imageAlt} />
                <span className="tt-reader-art-caption">{activeStory.townName} · {activeScene.number} / 14</span>
                {imageOnly && showDialogue && (
                  <div className="tt-reader-dialogue tt-reader-dialogue-overlay">
                    {activeScene.dialogue.map((line) => (
                      <p key={`${activeScene.number}-${line.speaker}`}>
                        <b>{line.speaker}</b> {line.text}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {!imageOnly && (
                <article className="tt-reader-copy" key={`${activeStory.id}-${activeScene.number}`}>
                  <div className="tt-reader-scene-meta">
                    <span>SCENE {String(activeScene.number).padStart(2, '0')}</span>
                    <span>{activeStory.categoryLabel}</span>
                  </div>
                  <h3>{activeScene.title}</h3>
                  <p>{activeScene.text}</p>
                  {showDialogue && (
                    <div className="tt-reader-dialogue" aria-label="Character dialogue">
                      {activeScene.dialogue.map((line) => (
                        <div className="tt-reader-speech" key={`${activeScene.number}-${line.speaker}`}>
                          <CharacterAvatar name={line.speaker} />
                          <p><b>{line.speaker}</b>{line.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="tt-reader-cast" aria-label="Story characters">
                    {activeScene.participants.map((character) => (
                      <span key={character.name}>{character.name}</span>
                    ))}
                  </div>
                </article>
              )}
            </div>

            {!imageOnly && (
              <footer className="tt-reader-footer">
                <span className="tt-reader-progress" aria-live="polite">
                  {String(activeScene.number).padStart(2, '0')} <i>/</i> 14 scenes
                </span>
                <div className="tt-reader-dots" aria-label={`Scene ${activeScene.number} of 14`}>
                  {activeStory.scenes.map((scene, index) => (
                    <button
                      type="button"
                      key={scene.number}
                      aria-label={`Go to scene ${scene.number}`}
                      aria-current={index === sceneIndex ? 'step' : undefined}
                      className={index === sceneIndex ? 'is-active' : ''}
                      onClick={() => setSceneIndex(index)}
                    />
                  ))}
                </div>
                <div className="tt-reader-pagination">
                  <button type="button" disabled={sceneIndex === 0} onClick={() => setSceneIndex((current) => current - 1)}>
                    ← Previous
                  </button>
                  <button
                    type="button"
                    disabled={sceneIndex === activeStory.scenes.length - 1}
                    onClick={() => setSceneIndex((current) => Math.min(current + 1, activeStory.scenes.length - 1))}
                  >
                    Next scene →
                  </button>
                </div>
              </footer>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
