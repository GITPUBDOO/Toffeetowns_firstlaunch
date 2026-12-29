'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  if (pathname === '/pocket' || pathname === '/welcome') return null;

  return (
    <footer className="tt-grand-footer">
      {/* Subtle Black & White Left Backdrop: Sheriff's Office */}
      <div className="tt-gf-bg tt-gf-left" aria-hidden="true">
        <img
          src="/images/toffeetowns/caramel-cove/sheriff-office.webp"
          alt=""
          loading="lazy"
          draggable={false}
        />
      </div>

      {/* Subtle Black & White Right Backdrop: Mayor / Coastal Governess */}
      <div className="tt-gf-bg tt-gf-right" aria-hidden="true">
        <img
          src="/images/caramel-cove/starcast/caramelia-salt.webp"
          alt=""
          loading="lazy"
          draggable={false}
        />
      </div>

      <div className="tt-gf-inner">
        {/* Top Row: Brand + Official Badges + Sleek Nav Links */}
        <div className="tt-gf-top">
          <div className="tt-gf-brand">
            <Link className="tt-gf-wordmark" href="/">toffeetowns.fun</Link>
            <p>Little towns. Big stories. Grounded in the Commonwealth of ToffeeTowns.</p>
          </div>

          <nav className="tt-gf-links" aria-label="Footer navigation">
            <Link href="/" className="is-c1">ChocoBrook</Link>
            <Link href="/town-anecdotes" className="is-c2">Anecdotes</Link>
            <Link href="/town-bytes" className="is-c3">Duos</Link>
            <Link href="/town-faction" className="is-c4">Faction</Link>
            <Link href="/town-playhouse" className="is-c1">Airwaves</Link>
            <Link href="/town-puzzles" className="is-c2">Twist</Link>
            <Link href="/town-newspaper" className="is-c3">The Chocolate Daily</Link>
            <Link href="/town-treasury" className="is-c4">Treasury</Link>
            <Link href="/terms" className="is-c1">Terms</Link>
            <Link href="/privacy" className="is-c2">Privacy</Link>
          </nav>
        </div>

        {/* Sleek Official Offices + Copyright Notice Row */}
        <div className="tt-gf-mid">
          <div className="tt-gf-office">
            <span className="tt-gf-seal">🛡️</span>
            <div>
              <strong>Sheriff’s Office Notice</strong>
              <small>Protecting all original town artwork &amp; residents.</small>
            </div>
          </div>

          <div className="tt-gf-disclaimer">
            <strong>Please Support Our Storymakers:</strong> All characters, illustrations,
            stories, dialogues, audio, and designs on <b>toffeetowns.fun</b> are lovingly crafted
            originals (all rights reserved). Please support us by not copying, downloading, or
            redistributing—it helps us keep baking many more joyful stories for you in the days
            to come! 💛
          </div>

          <div className="tt-gf-office is-right">
            <span className="tt-gf-seal">🏛️</span>
            <div>
              <strong>Mayor’s Office · Caramel Cove</strong>
              <small>Confection Year 801 · All Travellers Welcome.</small>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="tt-gf-bottom">
          <span>© {new Date().getFullYear()} toffeetowns.fun · All Rights Reserved</span>
          <span>
            Questions or feedback? Write to{' '}
            <a
              href="mailto:dev@toffeetowns.fun"
              style={{ color: '#ffd24d', fontWeight: 700, textDecoration: 'underline' }}
            >
              dev@toffeetowns.fun
            </a>
          </span>
          <span>Crafted with cocoa &amp; curiosity.</span>
        </div>
      </div>
    </footer>
  );
}
