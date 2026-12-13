'use client';
/* The wayfinding rail — quiet dots on the right edge that track
   where you are on the home page and glide you between sections.
   The home page is many rooms; this is the floor plan. */
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useApp } from '@/store/useAppStore';

const LABELS = {
  hero: 'The opening', categories: 'Seven worlds', iod: 'Today\u2019s image', offerings: 'House offerings',
  collections: 'Collections', gallery: 'The gallery', story: 'The Story Realm', wildlife: 'The wild ones',
  spotlight: 'The keeper', testimonials: 'Voices', newsletter: 'Join us',
};

export default function WayDots() {
  const sections = useApp((s) => s.sections);
  const pathname = usePathname();
  const [active, setActive] = useState('');

  const live = sections.filter((s) => s.on && s.id !== 'marquee' && LABELS[s.id]);

  useEffect(() => {
    if (pathname !== '/') return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    live.forEach((s) => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, sections]);

  if (pathname !== '/' || live.length < 3) return null;

  const jump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -64, duration: 1.5 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="waydots" aria-label="Section wayfinding">
      {live.map((s) => (
        <button key={s.id} className={'wd' + (active === s.id ? ' on' : '')} onClick={() => jump(s.id)} aria-label={LABELS[s.id]}>
          <span className="wd-tip">{LABELS[s.id]}</span>
          <span className="wd-dot" />
        </button>
      ))}
    </nav>
  );
}
