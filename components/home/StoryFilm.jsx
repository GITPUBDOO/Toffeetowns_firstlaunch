'use client';

import { useState } from 'react';
import { MediaExpandButton, MediaPlaceholder } from '@/components/MediaViewer';

export default function StoryFilm({ home = false }) {
  const [filmUnavailable, setFilmUnavailable] = useState(false);

  return (
    <div className="tt-story-film">
      <div className="tt-story-player">
        {filmUnavailable ? (
          <MediaPlaceholder
            type="video"
            title="The harbour film is taking a breather"
            description="The short clip could not be loaded just now. Please try again later."
          />
        ) : (
          <>
            <video
              controls
              playsInline
              preload="none"
              poster="/images/toffeetowns/stories/baker-who-puffs-out-poster.webp"
              aria-label="Watch The Baker Who Puffs Out, a Caramel Cove story"
              onError={() => setFilmUnavailable(true)}
            >
              <source src="/videos/toffeetowns/the-baker-who-puffs-out.mp4" type="video/mp4" />
              Your browser does not support this video.
            </video>
            <MediaExpandButton
              src="/videos/toffeetowns/the-baker-who-puffs-out.mp4"
              type="video"
              poster="/images/toffeetowns/stories/baker-who-puffs-out-poster.webp"
              label="The Baker Who Puffed Out"
              caption="A short film from the harbour"
              className="tt-story-film-expand"
            />
          </>
        )}
        <span className="tt-player-caption">A short film from the harbour</span>
      </div>
      <div className="tt-story-copy">
        <span className="tt-story-episode">CARAMEL COVE · STORY 01</span>
        <h3>THE BAKER WHO PUFFED OUT!</h3>
        <p>A little bakery mystery, a harbour full of neighbours, and a delicious reason to find out what is rising.</p>
        <div className="tt-story-meta">
          <span><i>✦</i> Watch the short film, or open a fourteen-scene tale</span>
          <span><i>◷</i> The film loads only when you press play</span>
        </div>
        <a href={home ? '/town-playhouse' : '#story-files'} className="tt-story-link">
          {home ? 'Choose a town and story file' : 'Browse story files'} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </div>
  );
}
