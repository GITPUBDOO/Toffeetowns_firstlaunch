'use client';

import { MediaExpandButton, MediaImage } from '@/components/MediaViewer';

export default function ToffeeHero() {
  return (
    <section className="tt-hero" id="top">
      <div className="tt-hero-copy">
        <span className="tt-access-badge is-public">PUBLIC · OPEN TO EVERYONE</span>
        <span className="tt-kicker"><i></i> ChocoBrook · a storybook world with room for you</span>
        <h1>Little towns.<br />Big <em>imagination.</em></h1>
        <p>Pick a place, meet its people, and follow a story wherever it wanders. There’s always another corner to discover in ToffeeTowns.</p>
        <div className="tt-hero-actions">
          <a className="tt-button tt-button-primary" href="/town-anecdotes">Explore Anecdotes <span aria-hidden="true">↗</span></a>
          <a className="tt-button tt-button-quiet" href="/town-playhouse"><span className="tt-play-dot" aria-hidden="true">▶</span> Watch a story</a>
        </div>
        <div className="tt-hero-footnote"><span>10 storybook stops</span><i></i><span>Made for curious minds</span></div>
      </div>
      <div className="tt-hero-art">
        <div className="tt-hero-glow"></div>
        <div className="tt-hero-image-frame">
          <MediaImage
            src="/images/toffeetowns/towns/storybook-balloon.webp"
            alt="A hot-air balloon floating above a colourful storybook valley"
            fetchPriority="high"
            placeholderTitle="A balloon is on its way to the valley"
          />
          <MediaExpandButton
            src="/images/toffeetowns/towns/storybook-balloon.webp"
            alt="A hot-air balloon floating above a colourful storybook valley"
            label="The ToffeeTowns storybook valley"
            className="tt-hero-media-expand"
          />
          <div className="tt-hero-image-shade"></div>
          <div className="tt-hero-caption">
            <span className="tt-caption-pin" aria-hidden="true">✦</span>
            <span><b>Take the scenic route</b><small>Your next favourite place is out there.</small></span>
          </div>
        </div>
        <div className="tt-float-note tt-float-note-top"><span>✿</span> Pick a path</div>
        <div className="tt-float-note tt-float-note-bottom"><span>↗</span> Stay curious</div>
        <span className="tt-spark tt-spark-one" aria-hidden="true">✦</span>
        <span className="tt-spark tt-spark-two" aria-hidden="true">✧</span>
      </div>
      <a className="tt-scroll-cue" href="/#tt-stories"><span>Start exploring</span><i aria-hidden="true"></i></a>
    </section>
  );
}
