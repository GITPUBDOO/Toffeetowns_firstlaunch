'use client';
/* The home page is composed at runtime from the ordered, pluggable
   section list — the Studio controls what's on and in which order. */
import { useEffect } from 'react';
import { useApp } from '@/store/useAppStore';
import MaintenanceGate from '@/components/MaintenanceGate';
import Hero from '@/components/home/Hero';
import Marquee from '@/components/home/Marquee';
import Categories from '@/components/home/Categories';
import ImageOfDay from '@/components/home/ImageOfDay';
import Offerings from '@/components/home/Offerings';
import Collections from '@/components/home/Collections';
import GalleryStrip from '@/components/home/GalleryStrip';
import StoryRealm from '@/components/home/StoryRealm';
import Wildlife from '@/components/home/Wildlife';
import Spotlight from '@/components/home/Spotlight';
import Testimonials from '@/components/home/Testimonials';
import Newsletter from '@/components/home/Newsletter';

const MAP = {
  hero: Hero,
  marquee: Marquee,
  categories: Categories,
  iod: ImageOfDay,
  offerings: Offerings,
  collections: Collections,
  gallery: GalleryStrip,
  story: StoryRealm,
  wildlife: Wildlife,
  spotlight: Spotlight,
  testimonials: Testimonials,
  newsletter: Newsletter,
};

export default function Home() {
  const sections = useApp((s) => s.sections);
  const active = sections.filter((s) => s.on);

  /* arriving from another page with #hash → glide to the section */
  useEffect(() => {
    if (!window.location.hash) return;
    const t = setTimeout(() => {
      const el = document.querySelector(window.location.hash);
      if (!el) return;
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -64, duration: 1.5 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }, 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <MaintenanceGate>
      <main className="page-fade">
        {active.map((s) => {
          const C = MAP[s.id];
          return C ? <C key={s.id} /> : null;
        })}
      </main>
    </MaintenanceGate>
  );
}
