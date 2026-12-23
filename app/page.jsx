'use client';
import { useEffect } from 'react';
import MaintenanceGate from '@/components/MaintenanceGate';
import ChocolateHome from '@/components/home/ChocolateHome';

export default function Home() {
  useEffect(() => {
    document.body.dataset.ttTheme = 'chocolate';
    window.localStorage.setItem('toffeetowns-theme', 'chocolate');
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

  return (
    <MaintenanceGate>
      <main className="ch-home-wrap page-fade">
        <ChocolateHome />
      </main>
    </MaintenanceGate>
  );
}
