'use client';

/* ============================================================
   TOFFEETOWNS · components/common/CocoaCoin3D.jsx
   Exact faithful port of ToffeeCoin (pure CSS 3D coin):
   - Front face: rich gold gradient, double concentric rings, ★
   - Back face: matching gold gradient, circular rings,
     "TOFFEE * TOWNS * TOFFEE * TOWNS", center ★
   - Smooth 3D Y-axis rotation + 540° hover flair flip
   ============================================================ */
import { useId } from 'react';
import '@/app/tt-13-cocoa-coin-3d.css';

const SIZE_MAP = {
  sm: 28,
  md: 44,
  lg: 64,
  xl: 96,
};

const STAR_FONT_MAP = {
  sm: '12px',
  md: '18px',
  lg: '1.5rem',
  xl: '2.2rem',
};

export default function CocoaCoin3D({
  type = 'gold',
  size = 86,
  className = '',
  bouncing = false,
}) {
  const circleId = useId().replace(/:/g, '');
  const px = typeof size === 'number' ? size : SIZE_MAP[size] || 64;
  const starSize =
    typeof size === 'number'
      ? `${Math.max(12, Math.round(size * 0.36))}px`
      : STAR_FONT_MAP[size] || '1.5rem';

  return (
    <span
      className={`coin-3d-container ${bouncing ? 'is-bouncing' : ''} ${className}`}
      style={{ width: px, height: px, display: 'inline-block', flexShrink: 0 }}
      aria-label="ToffeeTowns Gold Coin"
    >
      <span className="coin-3d-inner">
        <span className={`coin-3d-face coin-3d-face-front coin-theme-${type}`}>
          <span className="coin-ring-outer">
            <span className="coin-ring-inner">
              <span className="coin-star" style={{ fontSize: starSize }}>
                ★
              </span>
            </span>
          </span>
        </span>

        <span className={`coin-3d-face coin-3d-face-back coin-theme-${type}`}>
          <svg viewBox="0 0 100 100" className="coin-back-svg" aria-hidden="true">
            <path
              id={`ring-${circleId}`}
              d="M 50,50 m -33,0 a 33,33 0 1,1 66,0 a 33,33 0 1,1 -66,0"
              fill="none"
            />
            <circle cx="50" cy="50" r="42" fill="transparent" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="50" cy="50" r="36" fill="transparent" stroke="#9ca3af" strokeWidth="2" />
            <text className={`coin-back-text coin-text-${type}`}>
              <textPath href={`#ring-${circleId}`} startOffset="50%" textAnchor="middle">
                TOFFEE * TOWNS * TOFFEE * TOWNS
              </textPath>
            </text>
            <text
              x="50"
              y="54"
              textAnchor="middle"
              className={`coin-back-star coin-text-${type}`}
            >
              ★
            </text>
          </svg>
        </span>

        <span className={`coin-3d-edge coin-3d-edge-${type}`} aria-hidden="true" />
      </span>
    </span>
  );
}
