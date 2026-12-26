'use client';
/* ============================================================
   TOFFEETOWNS · components/common/mobile_bottom_nav.jsx
   Floating tactile mobile app dock (mobile ONLY: <= 768px).
   Hidden automatically on /welcome (data-hide-chrome="1") so
   the login/welcome letter stays spotless.
   5 quick tabs: Home · Airwaves · Daily · Treasury · Passport
   ============================================================ */
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/', label: 'Home', icon: '🏠', match: (p) => p === '/' },
  { href: '/town-playhouse', label: 'Airwaves', icon: '📻', match: (p) => p.startsWith('/town-playhouse') },
  { href: '/town-anecdotes', label: 'Daily', icon: '📰', match: (p) => p.startsWith('/town-anecdotes') || p.startsWith('/town-newspaper') },
  { href: '/town-treasury', label: 'Coins', icon: '🪙', match: (p) => p.startsWith('/town-treasury') },
  { href: '/profile', label: 'Passport', icon: '🛂', match: (p) => p.startsWith('/profile') },
];

export default function MobileBottomNav() {
  const pathname = usePathname() || '/';
  if (pathname.startsWith('/welcome')) return null;

  return (
    <nav className="tt-mob-dock" aria-label="Mobile quick navigation">
      {TABS.map((tab) => {
        const active = tab.match(pathname);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`tt-mob-tab${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            <span className="tt-mob-ico" aria-hidden="true">{tab.icon}</span>
            <span className="tt-mob-lbl">{tab.label}</span>
            {active && <span className="tt-mob-dot" aria-hidden="true" />}
          </Link>
        );
      })}
    </nav>
  );
}

