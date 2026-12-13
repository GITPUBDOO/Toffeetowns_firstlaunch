'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';
import { useApp } from '@/store/useAppStore';
import { goSection } from '@/lib/nav';

const PAGES = [
  { href: '/', label: 'Home', idx: '01' },
  { href: '/gallery', label: 'Gallery', idx: '02' },
  { href: '/offerings', label: 'Offerings', idx: '03' },
  { href: '/studio', label: 'Studio · command', idx: '04' },
];

/* the home rooms — anchor jumps rendered only when home has them on */
const ROOMS = [
  { id: 'iod', hash: '#iod', label: 'Today\u2019s image' },
  { id: 'offerings', hash: '#offerings', label: 'House offerings' },
  { id: 'story', hash: '#story', label: 'The Story Realm' },
  { id: 'gallery', hash: '#gallery', label: 'The gallery' },
  { id: 'wildlife', hash: '#wild', label: 'The wild ones' },
  { id: 'newsletter', hash: '#join', label: 'Join us' },
];

export default function MobileMenu() {
  const open = useUI((s) => s.menuOpen);
  const setMenu = useUI((s) => s.setMenu);
  const pathname = usePathname();
  const router = useRouter();
  const sections = useApp((s) => s.sections);
  const liveIds = new Set(sections.filter((s) => s.on).map((s) => s.id));
  const rooms = ROOMS.filter((r) => liveIds.has(r.id));

  return (
    <div className={`menu ${open ? 'open' : ''}`}>
      <button className="icon-btn menu-close" aria-label="Close menu" onClick={() => setMenu(false)}>
        {I.close({ width: 22, height: 22 })}
      </button>
      {PAGES.map((l, i) => (
        <Link href={l.href} key={l.href} style={{ '--i': i }} onClick={() => setMenu(false)}>
          <span className="idx">{l.idx}</span>{l.label}
        </Link>
      ))}
      {rooms.length ? (
        <div className="menu-rooms" style={{ '--i': PAGES.length }}>
          <span className="rooms-k">Rooms on this site</span>
          {rooms.map((r, i) => (
            <button key={r.id} className="rooms-link" style={{ '--i': PAGES.length + i + 1 }}
              onClick={() => { setMenu(false); goSection(router, pathname, r.hash); }}>
              <span className="rdot"></span>{r.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
