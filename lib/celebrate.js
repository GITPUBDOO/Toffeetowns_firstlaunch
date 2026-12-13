'use client';
/* A whisper of gold — a small spark burst at a click point.
   Pure DOM: no React state, self-cleaning, reduced-motion aware.
   Used for the duet and the moment a work is acquired. */

export function celebrate(x, y, { count = 12, radius = 52 } = {}) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#e9cf96', '#c9a15f', '#46d68c'];
  const nodes = [];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i');
    p.className = 'gl-spark';
    const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const d = radius * (0.55 + Math.random() * 0.6);
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.setProperty('--tx', (Math.cos(a) * d).toFixed(1) + 'px');
    p.style.setProperty('--ty', (Math.sin(a) * d).toFixed(1) + 'px');
    p.style.background = colors[i % colors.length];
    const s = 2.5 + Math.random() * 3.5;
    p.style.width = s + 'px';
    p.style.height = s + 'px';
    p.style.animationDuration = (0.5 + Math.random() * 0.35).toFixed(2) + 's';
    nodes.push(p);
    frag.appendChild(p);
  }
  document.body.appendChild(frag);
  setTimeout(() => nodes.forEach((n) => n.remove()), 950);
}
