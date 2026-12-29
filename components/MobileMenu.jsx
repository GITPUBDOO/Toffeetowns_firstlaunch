'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';

const PAGES = [
  { href: '/', label: 'ChocoBrook · Home', idx: '01' },
  { href: '/town-treasury', label: 'Town Treasury', idx: '02' },
  { href: '/town-playhouse', label: 'Town Playhouse · Stories', idx: '03' },
  { href: '/town-center', label: 'Town Center · Moments', idx: '04' },
  { href: '/town-newspaper', label: 'Town Newspaper', idx: '05' },
];

const PRIVATE_PAGES = [
  { href: '/#tt-towns', label: 'Town directory', idx: 'D1' },
  { href: '/towns/caramel-cove', label: 'Town profile', idx: 'D2' },
  { href: '/gallery', label: 'Story shelf', idx: 'D3' },
  { href: '/offerings', label: 'Offerings', idx: 'D4' },
  { href: '/checkout', label: 'Checkout rehearsal', idx: 'D5' },
  { href: '/studio', label: 'Studio controls', idx: 'D6' },
];

export default function MobileMenu() {
  const open = useUI((s) => s.menuOpen);
  const setMenu = useUI((s) => s.setMenu);
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <div className={`menu${open ? ' open' : ''}${isHome ? ' tt-menu' : ''}`}>
      <button className="icon-btn menu-close" aria-label="Close menu" onClick={() => setMenu(false)}>
        {I.close({ width: 22, height: 22 })}
      </button>
      <span className="tt-menu-group-label">PUBLIC · FIVE PAGES</span>
      {PAGES.map((l, i) => (
        <Link href={l.href} key={l.href} style={{ '--i': i }} onClick={() => setMenu(false)}>
          <span className="idx">{l.idx}</span>{l.label}
        </Link>
      ))}
      {process.env.NODE_ENV === 'development' ? (
        <>
          <span className="tt-menu-group-label is-private">PRIVATE · DEVELOPER PREVIEW</span>
          {PRIVATE_PAGES.map((l, i) => (
            <Link href={l.href} key={l.href} style={{ '--i': PAGES.length + i }} onClick={() => setMenu(false)}>
              <span className="idx">{l.idx}</span>{l.label}
            </Link>
          ))}
        </>
      ) : null}
    </div>
  );
}
