'use client';
/* ============================================================
   TOFFEETOWNS · components/common/storybook_vine.jsx
   Signature hand-drawn colourful 5-petal vine border motif:
   Pink · Red · Sky Blue · Sunny Yellow · Orange blossoms along
   a single curling green stem with leaves, spirals & berry dots.
   Reusable along left & right outer edges of 90×90 / 99.5×92 frames!
   ============================================================ */

function Blossom({ cx, cy, color, r = 13, rot = 0 }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      {petals.map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy={-r * 0.78}
          rx={r * 0.44}
          ry={r * 0.72}
          fill={color}
          stroke="rgba(0,0,0,0.22)"
          strokeWidth="0.7"
          transform={`rotate(${a})`}
        />
      ))}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line
          key={`st-${a}`}
          x1="0"
          y1="0"
          x2="0"
          y2={-r * 0.55}
          stroke="#2b1b12"
          strokeWidth="1.2"
          strokeLinecap="round"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={r * 0.22} fill="#2b1b12" />
    </g>
  );
}

export default function StorybookVine({ className = '', height = '100%', fit = 'xMidYMid meet' }) {
  return (
    <svg
      className={`tt-vine-svg ${className}`}
      viewBox="0 0 84 620"
      preserveAspectRatio={fit}
      fill="none"
      style={{ height, width: '100%' }}
      aria-hidden="true"
    >
      {/* Flowing main stem */}
      <path
        d="M66 10 C32 32, 22 68, 38 110 C54 152, 24 188, 40 238 C56 288, 22 330, 42 382 C62 434, 26 482, 46 535 C56 562, 62 590, 52 612"
        stroke="#22a549"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Playful curlicue tendrils */}
      <path d="M36 140 C16 142, 12 162, 24 166 C32 168, 34 158, 28 154" stroke="#22a549" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M44 268 C66 266, 70 288, 56 292 C48 294, 46 284, 52 280" stroke="#22a549" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M36 392 C14 398, 12 418, 24 422 C32 424, 34 414, 28 410" stroke="#22a549" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M48 518 C68 516, 72 536, 58 542 C50 544, 48 534, 54 530" stroke="#22a549" strokeWidth="1.8" strokeLinecap="round" />

      {/* Leaf pairs */}
      <path d="M32 76 C12 68, 10 86, 28 90 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.2" />
      <path d="M42 128 C64 118, 66 136, 46 142 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.2" />
      <path d="M30 202 C10 194, 8 214, 26 218 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.2" />
      <path d="M46 256 C68 248, 70 266, 50 270 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.2" />
      <path d="M30 342 C10 334, 8 354, 28 358 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.2" />
      <path d="M48 398 C70 390, 72 408, 52 412 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.2" />
      <path d="M34 470 C14 464, 12 482, 30 486 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.2" />
      <path d="M52 534 C74 526, 76 544, 56 548 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.2" />

      {/* Colourful berry dot clusters */}
      <circle cx="16" cy="112" r="3.4" fill="#ef4444" />
      <circle cx="24" cy="118" r="2.8" fill="#ef4444" />
      <circle cx="18" cy="124" r="2.5" fill="#ec4899" />

      <circle cx="64" cy="196" r="3.6" fill="#0ea5e9" />
      <circle cx="58" cy="204" r="2.8" fill="#ec4899" />
      <circle cx="68" cy="208" r="2.4" fill="#facc15" />

      <circle cx="18" cy="296" r="3.5" fill="#ec4899" />
      <circle cx="26" cy="304" r="2.8" fill="#0ea5e9" />
      <circle cx="16" cy="308" r="2.5" fill="#facc15" />

      <circle cx="66" cy="364" r="3.4" fill="#ef4444" />
      <circle cx="60" cy="372" r="2.8" fill="#8b5cf6" />

      <circle cx="18" cy="442" r="3.6" fill="#0ea5e9" />
      <circle cx="24" cy="450" r="2.8" fill="#ec4899" />

      <circle cx="64" cy="496" r="3.5" fill="#ec4899" />
      <circle cx="58" cy="504" r="2.7" fill="#ef4444" />

      <circle cx="22" cy="566" r="3.4" fill="#0ea5e9" />
      <circle cx="30" cy="576" r="2.6" fill="#facc15" />

      {/* 5 Signature Joyful 5-Petal Blossoms */}
      <Blossom cx="42" cy="44" color="#ec4899" r={16} rot={-12} />
      <Blossom cx="34" cy="166" color="#ef4444" r={17} rot={14} />
      <Blossom cx="44" cy="304" color="#0ea5e9" r={18} rot={-10} />
      <Blossom cx="36" cy="442" color="#facc15" r={18} rot={18} />
      <Blossom cx="48" cy="578" color="#f97316" r={17} rot={-14} />
    </svg>
  );
}

