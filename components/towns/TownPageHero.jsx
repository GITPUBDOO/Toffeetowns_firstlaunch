'use client';

/* Full-bleed immersive page hero: edge-to-edge storybook art with a
   smooth left-side scrim so the title and 3–4 grounded Traveller lines
   sit cleanly over the scene with zero cramped boxes or clipping. */
export default function TownPageHero({ eyebrow, title, accent, description, image }) {
  return (
    <section className="tt-imm-hero">
      <img className="tt-imm-hero-img" src={image} alt={`${title} ${accent || ''}`.trim()} />
      <div className="tt-imm-hero-scrim" aria-hidden="true" />
      <div className="tt-imm-hero-inner">
        <span className="tt-imm-hero-kicker"><i></i> {eyebrow}</span>
        <h1>
          {title} <em>{accent}</em>
        </h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
