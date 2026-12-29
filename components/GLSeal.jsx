'use client';
/* The Greenlight seal — the mark that speaks where words can't fit.
   A slowly rotating ring of type around the iris, used as a brand
   stamp on the footer, the newsletter, artwork stages and receipts. */
export default function GLSeal({ size = 120, dur = 38, opacity = 1, className = '' }) {
  const text = 'GREENLIGHT · THE WORLD SAYS GO · ';
  return (
    <div className={'gl-seal ' + className} style={{ '--seal': size + 'px', '--seal-dur': dur + 's', opacity }} role="img" aria-label="The Greenlight seal — Greenlight, the world says go">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="gl-seal-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" fill="none" />
        </defs>
        <g className="seal-spin">
          <text className="seal-text">
            <textPath href="#gl-seal-path">{text + text}</textPath>
          </text>
        </g>
        <circle cx="60" cy="60" r="31" fill="none" stroke="#c9a15f" strokeOpacity="0.55" strokeWidth="0.9" />
        <g stroke="#5fcf98" strokeWidth="1.9" strokeLinecap="round" opacity="0.92">
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <line key={r} x1="60" y1="48" x2="77" y2="48.4" transform={`rotate(${r} 60 60)`} />
          ))}
        </g>
        <circle cx="60" cy="60" r="4.8" fill="#46d68c" />
        <circle cx="58.4" cy="58.4" r="1.3" fill="#eafff3" opacity="0.9" />
      </svg>
    </div>
  );
}
