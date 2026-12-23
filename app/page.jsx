'use client';
/* Two genuinely distinct worlds behind one theme toggle:
   - Chocolate: warm sunlit cream & honey ChocoBrook Dashboard
     (full-bleed square hero, Traveller's Talk, 3-col product bento,
     Caramel Cove Polaroid postcards, protected 10s character slider)
   - Greenlight: deep emerald & blossom-pink living-world studio
     (compact 3:2 hero, 70/30 ChocoBrook stage + list, sequential
     alternating 5-product explainers, Commonwealth grid & slider). */
import { useEffect, useState } from 'react';
import MaintenanceGate from '@/components/MaintenanceGate';
import ChocolateHome from '@/components/home/ChocolateHome';
import GreenlightWorld from '@/components/home/GreenlightWorld';

export default function Home() {
  const [theme, setTheme] = useState('chocolate');

  useEffect(() => {
    const syncTheme = () =>
      setTheme(document.body.dataset.ttTheme === 'greenlight' ? 'greenlight' : 'chocolate');
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-tt-theme'] });
    return () => observer.disconnect();
  }, []);

  /* Deep links glide straight to the matching section. */
  useEffect(() => {
    if (!window.location.hash) return;
    const t = setTimeout(() => {
      const el = document.querySelector(window.location.hash);
      if (!el) return;
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -74, duration: 1.2 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
    return () => clearTimeout(t);
  }, []);

  if (theme === 'greenlight') {
    return (
      <MaintenanceGate>
        <main className="gl-editorial-home page-fade">
          <GreenlightWorld />
        </main>
      </MaintenanceGate>
    );
  }

  return (
    <MaintenanceGate>
      <main className="ch-home-wrap page-fade">
        <ChocolateHome />
      </main>
    </MaintenanceGate>
  );
}
