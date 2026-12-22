'use client';
/* The home page is composed at runtime from the ordered, pluggable
   section list — the Studio controls what's on and in which order. */
import { useEffect, useState } from 'react';
import { useApp } from '@/store/useAppStore';
import MaintenanceGate from '@/components/MaintenanceGate';
import ToffeeHero from '@/components/home/ToffeeHero';
import GreenlightToffeeHero from '@/components/home/GreenlightToffeeHero';
import TownExplorer from '@/components/home/TownExplorer';
import StoryHighlight from '@/components/home/StoryHighlight';
import CovePlaces from '@/components/home/CovePlaces';
import CaramelCoveStarcast from '@/components/home/CaramelCoveStarcast';
import DeveloperPreview from '@/components/dev/DeveloperPreview';

const MAP = {
  'tt-hero': ToffeeHero,
  'tt-towns': TownExplorer,
  'tt-stories': StoryHighlight,
  'tt-places': CovePlaces,
  starcast: CaramelCoveStarcast,
};
const PRIVATE_SECTIONS = new Set(['tt-towns', 'tt-places', 'starcast']);

export default function Home() {
  const sections = useApp((state) => state.sections);
  const active = sections.filter((section) => section.on);
  const [theme, setTheme] = useState('chocolate');

  useEffect(() => {
    const syncTheme = () => setTheme(document.body.dataset.ttTheme === 'greenlight' ? 'greenlight' : 'chocolate');
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-tt-theme'] });
    return () => observer.disconnect();
  }, []);

  /* Deep links from older town-square bookmarks still land on the matching section. */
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
      <main className="tt-home page-fade">
        {active.map((section) => {
          const Component = section.id === 'tt-hero' && theme === 'greenlight'
            ? GreenlightToffeeHero
            : MAP[section.id];
          if (!Component) return null;
          if (PRIVATE_SECTIONS.has(section.id)) {
            return <DeveloperPreview key={section.id} label={section.label}><Component /></DeveloperPreview>;
          }
          return <Component key={section.id} />;
        })}
      </main>
    </MaintenanceGate>
  );
}
