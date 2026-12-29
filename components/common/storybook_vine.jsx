'use client';
/* ============================================================
   TOFFEETOWNS · components/common/storybook_vine.jsx
   4 genuinely distinct hand-drawn botanical vine designs & palettes:
     - "rose"  : 5-petal wild roses (Pink · Coral · Sky · Gold · Sunset)
     - "daisy" : 8-petal sunny daisies (Gold · Cream · Mint · Peach · Blue)
     - "tulip" : Layered bell tulips (Plum · Orchid · Teal · Apricot · Berry)
     - "lotus" : Pointed star-lotus blooms (Emerald · Sea-Glass · Amber · Rose · Lavender)
   ============================================================ */

function RoseBlossom({ cx, cy, color, r = 14, rot = 0 }) {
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
      <circle r={r * 0.24} fill="#fde047" stroke="#2b1b12" strokeWidth="0.9" />
    </g>
  );
}

function DaisyBlossom({ cx, cy, color, center = '#f59e0b', r = 15, rot = 0 }) {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      {petals.map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy={-r * 0.72}
          rx={r * 0.27}
          ry={r * 0.62}
          fill={color}
          stroke="rgba(15,23,42,0.18)"
          strokeWidth="0.6"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={r * 0.34} fill={center} stroke="rgba(15,23,42,0.25)" strokeWidth="0.8" />
      <circle cx={-r * 0.1} cy={-r * 0.08} r={r * 0.08} fill="rgba(255,255,255,0.6)" />
    </g>
  );
}

function TulipBloom({ cx, cy, color, accent = '#fde68a', r = 15, rot = 0 }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      <path
        d={`M0 ${r * 0.7} C${-r * 0.95} ${r * 0.35}, ${-r * 0.85} ${-r * 0.65}, ${-r * 0.35} ${-r * 0.85} Q0 ${-r * 0.3}, ${r * 0.35} ${-r * 0.85} C${r * 0.85} ${-r * 0.65}, ${r * 0.95} ${r * 0.35}, 0 ${r * 0.7} Z`}
        fill={color}
        stroke="rgba(0,0,0,0.2)"
        strokeWidth="0.8"
      />
      <path
        d={`M0 ${r * 0.68} C${-r * 0.42} ${r * 0.1}, ${-r * 0.28} ${-r * 0.7}, 0 ${-r * 0.98} C${r * 0.28} ${-r * 0.7}, ${r * 0.42} ${r * 0.1}, 0 ${r * 0.68} Z`}
        fill={accent}
        opacity="0.82"
      />
      <circle cx="0" cy={r * 0.12} r={r * 0.16} fill="#ffffff" opacity="0.55" />
    </g>
  );
}

function LotusStar({ cx, cy, color, core = '#fef08a', r = 16, rot = 0 }) {
  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      {angles.map((a) => (
        <path
          key={a}
          d={`M0 0 Q${-r * 0.38} ${-r * 0.55}, 0 ${-r * 1.05} Q${r * 0.38} ${-r * 0.55}, 0 0 Z`}
          fill={color}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="0.7"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={r * 0.28} fill={core} stroke="rgba(15,23,42,0.22)" strokeWidth="0.8" />
    </g>
  );
}

export default function StorybookVine({
  className = '',
  height = '100%',
  fit = 'xMidYMid slice',
  variant = 'rose',
}) {
  const stemColor =
    variant === 'daisy'
      ? '#16a34a'
      : variant === 'tulip'
        ? '#0f766e'
        : variant === 'lotus'
          ? '#059669'
          : '#22a549';

  const leafA =
    variant === 'tulip' ? '#2dd4bf' : variant === 'lotus' ? '#34d399' : '#4ade80';
  const leafB =
    variant === 'tulip' ? '#14b8a6' : variant === 'lotus' ? '#10b981' : '#22c55e';

  return (
    <svg
      className={`tt-vine-svg is-v-${variant} ${className}`}
      viewBox="0 0 84 620"
      preserveAspectRatio={fit}
      fill="none"
      style={{ height, width: '100%' }}
      aria-hidden="true"
    >
      {/* Flowing main stem */}
      <path
        d="M62 12 C30 38, 22 72, 38 112 C54 152, 24 190, 40 240 C56 290, 22 332, 42 384 C62 436, 26 482, 46 534 C56 560, 60 588, 50 608"
        stroke={stemColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Playful curlicue tendrils */}
      <path d="M36 140 C16 142, 12 162, 24 166 C32 168, 34 158, 28 154" stroke={stemColor} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M44 268 C66 266, 70 288, 56 292 C48 294, 46 284, 52 280" stroke={stemColor} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M36 392 C14 398, 12 418, 24 422 C32 424, 34 414, 28 410" stroke={stemColor} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M48 518 C68 516, 72 536, 58 542 C50 544, 48 534, 54 530" stroke={stemColor} strokeWidth="1.8" strokeLinecap="round" />

      {/* Leaf pairs */}
      <path d="M32 76 C12 68, 10 86, 28 90 Z" fill={leafA} stroke="#14532d" strokeWidth="1.1" />
      <path d="M42 128 C64 118, 66 136, 46 142 Z" fill={leafB} stroke="#14532d" strokeWidth="1.1" />
      <path d="M30 202 C10 194, 8 214, 26 218 Z" fill={leafA} stroke="#14532d" strokeWidth="1.1" />
      <path d="M46 256 C68 248, 70 266, 50 270 Z" fill={leafB} stroke="#14532d" strokeWidth="1.1" />
      <path d="M30 342 C10 334, 8 354, 28 358 Z" fill={leafA} stroke="#14532d" strokeWidth="1.1" />
      <path d="M48 398 C70 390, 72 408, 52 412 Z" fill={leafB} stroke="#14532d" strokeWidth="1.1" />
      <path d="M34 470 C14 464, 12 482, 30 486 Z" fill={leafA} stroke="#14532d" strokeWidth="1.1" />
      <path d="M52 534 C74 526, 76 544, 56 548 Z" fill={leafB} stroke="#14532d" strokeWidth="1.1" />

      {/* Decorative berries matching palette */}
      <circle cx="16" cy="112" r="3.4" fill={variant === 'tulip' ? '#c084fc' : variant === 'daisy' ? '#fde047' : variant === 'lotus' ? '#5eead4' : '#ef4444'} />
      <circle cx="24" cy="118" r="2.7" fill={variant === 'tulip' ? '#38bdf8' : '#ec4899'} />
      <circle cx="64" cy="196" r="3.4" fill={variant === 'daisy' ? '#fb923c' : '#38bdf8'} />
      <circle cx="58" cy="204" r="2.6" fill="#fde047" />
      <circle cx="18" cy="296" r="3.4" fill={variant === 'lotus' ? '#f472b6' : '#ec4899'} />
      <circle cx="26" cy="304" r="2.6" fill="#38bdf8" />
      <circle cx="66" cy="364" r="3.4" fill={variant === 'daisy' ? '#a3e635' : '#f97316'} />
      <circle cx="60" cy="372" r="2.7" fill="#c084fc" />
      <circle cx="18" cy="442" r="3.4" fill="#38bdf8" />
      <circle cx="64" cy="496" r="3.4" fill={variant === 'lotus' ? '#fde047' : '#ec4899'} />
      <circle cx="22" cy="566" r="3.4" fill="#fde047" />

      {/* Distinct flower shapes & palettes per variant */}
      {variant === 'daisy' && (
        <>
          <DaisyBlossom cx="42" cy="44" color="#fef08a" center="#ea580c" r={16} rot={8} />
          <DaisyBlossom cx="34" cy="166" color="#fff7ed" center="#f59e0b" r={17} rot={-12} />
          <DaisyBlossom cx="44" cy="304" color="#a7f3d0" center="#0284c7" r={17} rot={16} />
          <DaisyBlossom cx="36" cy="442" color="#fed7aa" center="#dc2626" r={18} rot={-6} />
          <DaisyBlossom cx="48" cy="576" color="#bfdbfe" center="#eab308" r={16} rot={18} />
        </>
      )}

      {variant === 'tulip' && (
        <>
          <TulipBloom cx="42" cy="46" color="#c084fc" accent="#f5d0fe" r={16} rot={-18} />
          <TulipBloom cx="34" cy="168" color="#f472b6" accent="#fde68a" r={17} rot={16} />
          <TulipBloom cx="44" cy="304" color="#2dd4bf" accent="#ccfbf1" r={17} rot={-14} />
          <TulipBloom cx="36" cy="442" color="#fb923c" accent="#fef08a" r={18} rot={18} />
          <TulipBloom cx="48" cy="574" color="#60a5fa" accent="#e0f2fe" r={16} rot={-16} />
        </>
      )}

      {variant === 'lotus' && (
        <>
          <LotusStar cx="42" cy="44" color="#5eead4" core="#fde047" r={17} rot={10} />
          <LotusStar cx="34" cy="166" color="#f472b6" core="#fef08a" r={18} rot={-12} />
          <LotusStar cx="44" cy="304" color="#fde047" core="#f97316" r={18} rot={20} />
          <LotusStar cx="36" cy="442" color="#c4b5fd" core="#ffffff" r={18} rot={-10} />
          <LotusStar cx="48" cy="576" color="#86efac" core="#f59e0b" r={17} rot={14} />
        </>
      )}

      {variant === 'rose' && (
        <>
          <RoseBlossom cx="42" cy="44" color="#ec4899" r={16} rot={-12} />
          <RoseBlossom cx="34" cy="166" color="#ef4444" r={17} rot={14} />
          <RoseBlossom cx="44" cy="304" color="#0ea5e9" r={18} rot={-10} />
          <RoseBlossom cx="36" cy="442" color="#facc15" r={18} rot={18} />
          <RoseBlossom cx="48" cy="578" color="#f97316" r={17} rot={-14} />
        </>
      )}
    </svg>
  );
}
