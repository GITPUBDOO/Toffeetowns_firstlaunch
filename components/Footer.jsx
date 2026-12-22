import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="tt-footer">
      <div className="tt-footer-inner">
        <div className="tt-footer-brand">
          <Link className="tt-footer-wordmark" href="/">toffeetowns.fun</Link>
          <p>Little towns. Big stories. Always another lovely corner to discover.</p>
        </div>
        <nav className="tt-footer-links" aria-label="Footer">
          <Link href="/town-playhouse">Town Playhouse</Link>
          <Link href="/town-center">Town Center</Link>
          <Link href="/town-newspaper">Town Newspaper</Link>
          <Link href="/town-treasury">Cocoa Coin Treasury</Link>
          {process.env.NODE_ENV === 'development' ? (
            <Link className="tt-footer-studio" href="/studio">Private developer preview</Link>
          ) : null}
        </nav>
        <div className="tt-footer-bottom">
          <span>© {new Date().getFullYear()} toffeetowns.fun</span>
          <span>A storybook world for curious minds.</span>
        </div>
      </div>
    </footer>
  );
}
