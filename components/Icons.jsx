'use client';
/* Inline SVG icon set (feather-style) + the Greenlight mark */

const S = (p) => ({
  viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round',
  ...p,
});

export const I = {
  bag: (p) => <svg {...S(p)}><path d="M6 7h12l1 14H5L6 7z" /><path d="M9 10V6a3 3 0 0 1 6 0v4" /></svg>,
  heart: (p) => <svg {...S(p)}><path d="M20.8 4.6a5.6 5.6 0 0 0-7.9 0L12 5.5l-0.9-0.9a5.6 5.6 0 0 0-7.9 7.9l8.8 8.8 8.8-8.8a5.6 5.6 0 0 0 0-7.9z" /></svg>,
  heartFill: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.8 4.6a5.6 5.6 0 0 0-7.9 0L12 5.5l-0.9-0.9a5.6 5.6 0 0 0-7.9 7.9l8.8 8.8 8.8-8.8a5.6 5.6 0 0 0 0-7.9z" /></svg>,
  close: (p) => <svg {...S(p)}><path d="M18 6 6 18M6 6l12 12" /></svg>,
  arrow: (p) => <svg {...S(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  arrowLeft: (p) => <svg {...S(p)}><path d="M19 12H5M11 18l-6-6 6-6" /></svg>,
  arrowUp: (p) => <svg {...S(p)}><path d="M12 19V5M5 12l7-7 7 7" /></svg>,
  arrowDown: (p) => <svg {...S(p)}><path d="M12 5v14M6 13l6 6 6-6" /></svg>,
  menu: (p) => <svg {...S(p)}><path d="M4 7h16M4 12h16M4 17h10" /></svg>,
  plus: (p) => <svg {...S(p)}><path d="M12 5v14M5 12h14" /></svg>,
  minus: (p) => <svg {...S(p)}><path d="M5 12h14" /></svg>,
  check: (p) => <svg {...S(p)} strokeWidth={2}><path d="M20 6 9 17l-5-5" /></svg>,
  pin: (p) => <svg {...S(p)} strokeWidth={1.5}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>,
  cam: (p) => <svg {...S(p)} strokeWidth={1.5}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>,
  clock: (p) => <svg {...S(p)} strokeWidth={1.5}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>,
  trash: (p) => <svg {...S(p)} strokeWidth={1.5}><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /></svg>,
  search: (p) => <svg {...S(p)}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>,
  mail: (p) => <svg {...S(p)}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
  command: (p) => <svg {...S(p)}><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" /></svg>,
  grid: (p) => <svg {...S(p)}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>,
  layers: (p) => <svg {...S(p)}><path d="M12 2 2 7l10 5 10-5-10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg>,
  sliders: (p) => <svg {...S(p)}><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" /></svg>,
  inbox: (p) => <svg {...S(p)}><polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /></svg>,
  message: (p) => <svg {...S(p)}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>,
  id: (p) => <svg {...S(p)}><circle cx="12" cy="8" r="4" /><path d="M20 21a8 8 0 0 0-16 0" /><path d="M4.5 12h15" /></svg>,
  rocket: (p) => <svg {...S(p)}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>,
  gauge: (p) => <svg {...S(p)}><path d="M12 20a8 8 0 1 1 8-8" /><path d="M12 12l4.5-4.5" /><path d="M17 12h5" /></svg>,
  edit: (p) => <svg {...S(p)}><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>,
  chevronUp: (p) => <svg {...S(p)}><path d="m18 15-6-6-6 6" /></svg>,
  chevronDown: (p) => <svg {...S(p)}><path d="m6 9 6 6 6-6" /></svg>,
  power: (p) => <svg {...S(p)}><path d="M18.36 6.64a9 9 0 1 1-12.73 0" /><path d="M12 2v10" /></svg>,
  undo: (p) => <svg {...S(p)}><path d="M3 7v6h6" /><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6.36 2.64L3 13" /></svg>,
  download: (p) => <svg {...S(p)}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 10l5 5 5-5" /><path d="M12 15V3" /></svg>,
  upload: (p) => <svg {...S(p)}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M17 8l-5-5-5 5" /><path d="M12 3v12" /></svg>,
  external: (p) => <svg {...S(p)}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><path d="M15 3h6v6" /><path d="M10 14 21 3" /></svg>,
  refresh: (p) => <svg {...S(p)} strokeWidth={1.8}><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></svg>,
  home: (p) => <svg {...S(p)}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></svg>,
  image: (p) => <svg {...S(p)}><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></svg>,
  book: (p) => <svg {...S(p)}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /><path d="M9 7h7" /></svg>,
  eye: (p) => <svg {...S(p)}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>,
  duet: (p) => <svg {...S(p)}><rect x="3" y="3" width="12" height="12" rx="2" /><rect x="9" y="9" width="12" height="12" rx="2" /></svg>,
  binocular: (p) => <svg {...S(p)}><circle cx="7" cy="12.5" r="3.6" /><circle cx="17" cy="12.5" r="3.6" /><path d="M10.4 12.5h3.2" /><path d="M7.2 8.9 5 5.2M16.8 8.9 19 5.2" /><path d="M9.6 15.8 8 19.5M14.4 15.8 16 19.5" /></svg>,
  lens: (p) => <svg {...S(p)}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.6" /><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21" /><path d="m6.5 6.5 1.7 1.7M15.8 15.8l1.7 1.7M17.5 6.5l-1.7 1.7M8.2 15.8l-1.7 1.7" /></svg>,
  users: (p) => <svg {...S(p)}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  warn: (p) => <svg {...S(p)}><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><path d="M12 9v4M12 17h.01" /></svg>,
};

/* The Greenlight mark — a camera iris of six blades inside a gold
   lens ring, the green light glowing at its centre. */
export function LogoMark({ size = 30 }) {
  return (
    <svg className="gl-mark" width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="29" stroke="#c9a15f" strokeOpacity="0.5" strokeWidth="1.4" />
      <g className="gl-blades" stroke="#5fcf98" strokeWidth="2.2" strokeLinecap="round">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <line key={r} x1="32" y1="19.5" x2="54.5" y2="20" transform={`rotate(${r} 32 32)`} />
        ))}
      </g>
      <circle className="gl-halo" cx="32" cy="32" r="9.5" fill="#46d68c" />
      <circle cx="32" cy="32" r="5.4" fill="#46d68c" />
      <circle cx="30.2" cy="30.2" r="1.5" fill="#eafff3" opacity="0.9" />
    </svg>
  );
}
