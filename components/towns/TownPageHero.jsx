import Link from 'next/link';

export default function TownPageHero({ eyebrow, title, accent, description, image, access = 'public', backHref = '/', backLabel = 'Back to the town square' }) {
  return (
    <header className="tt-page-hero">
      {image ? <img className="tt-page-hero-image" src={image} alt="" aria-hidden="true" /> : null}
      <div className="tt-page-hero-copy">
        <Link className="tt-page-back" href={backHref}>← {backLabel}</Link>
        <span className={`tt-access-badge ${access === 'private' ? 'is-private' : 'is-public'}`}>
          {access === 'private' ? 'PRIVATE · DEVELOPER PREVIEW' : 'PUBLIC · OPEN TO EVERYONE'}
        </span>
        <span className="tt-kicker"><i></i> {eyebrow}</span>
        <h1>{title} <em>{accent}</em></h1>
        <p>{description}</p>
      </div>
      <span className="tt-page-hero-seal" aria-hidden="true">✦</span>
    </header>
  );
}
