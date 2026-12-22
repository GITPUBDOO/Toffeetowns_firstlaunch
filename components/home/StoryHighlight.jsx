import StoryFilm from '@/components/home/StoryFilm';

export default function StoryHighlight() {
  return (
    <section className="tt-section tt-stories tt-story-highlight" id="tt-stories">
      <div className="tt-story-head">
        <div>
          <span className="tt-kicker"><i></i> A little tale from the harbour</span>
          <h2 className="tt-story-library-title">A curious smell. <em>A very puffy baker.</em></h2>
        </div>
        <span className="tt-story-label"><i></i> A free short-film preview</span>
      </div>
      <StoryFilm home />
      <div className="tt-story-canon">
        <span className="tt-canon-stamp">YOUR NEXT CHAPTER</span>
        <p>Meet the towns, choose a story file, and enjoy a complete fourteen-scene episode for 100 Cocoa Coins in the Town Playhouse.</p>
      </div>
    </section>
  );
}
