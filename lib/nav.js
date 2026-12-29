'use client';
/* cross-page navigation helpers (Lenis when present, router elsewhere) */

export const scrollToTop = (smooth = true) => {
  if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
};

/* glide to an on-page section; if we're not on home, route there first */
export const goSection = (router, pathname, hash) => {
  if (pathname === '/') {
    const el = document.querySelector(hash);
    if (!el) return;
    setTimeout(() => {
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -64, duration: 1.5 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  } else {
    router.push('/' + hash);
  }
};

/* fly-to-cart signature animation */
export function flyToCart(fromEl, imgSrc) {
  const target = document.getElementById('cartAnchor');
  if (!fromEl || !target || typeof document === 'undefined') return;
  const r = fromEl.getBoundingClientRect();
  const t = target.getBoundingClientRect();
  const img = document.createElement('img');
  img.src = imgSrc;
  img.alt = '';
  img.className = 'fly-img';
  const w = Math.max(56, Math.min(r.width * 0.55, 150));
  img.style.left = r.left + r.width / 2 - w / 2 + 'px';
  img.style.top = r.top + r.height / 2 - w / 2 + 'px';
  img.style.width = w + 'px';
  img.style.height = w + 'px';
  document.body.appendChild(img);
  const dx = t.left + t.width / 2 - (r.left + r.width / 2);
  const dy = t.top + t.height / 2 - (r.top + r.height / 2);
  const anim = img.animate(
    [
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.55 - 60}px) scale(0.5) rotate(6deg)`, opacity: 0.95, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.05) rotate(-4deg)`, opacity: 0.6 },
    ],
    { duration: 780, easing: 'cubic-bezier(0.5, -0.15, 0.65, 0.4)' }
  );
  anim.onfinish = () => {
    img.remove();
    document.dispatchEvent(new CustomEvent('greenlight:bump'));
  };
}
