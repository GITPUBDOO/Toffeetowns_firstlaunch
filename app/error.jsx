'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('[ToffeeTowns Error Boundary]', error);
  }, [error]);

  return (
    <main
      style={{
        minHeight: '78vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 20px',
        background: '#fbf6ec',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: 520,
          width: '100%',
          padding: '32px 28px',
          borderRadius: 26,
          background: '#fffdf8',
          border: '3px solid #c9921a',
          boxShadow: '0 0 0 2px #f6d77d, 0 18px 40px rgba(11, 21, 40, 0.14)',
        }}
      >
        <div style={{ fontSize: 42, lineHeight: 1, marginBottom: 10 }}>🚂</div>
        <h1
          style={{
            margin: '0 0 10px',
            fontFamily: "'Luckiest Guy', var(--font-luckiest), sans-serif",
            fontSize: 'clamp(1.75rem, 4.2vw, 2.3rem)',
            fontWeight: 400,
            color: '#3a2118',
            lineHeight: 1.08,
          }}
        >
          Oops! The Tram Hit a <span style={{ color: '#e6534a' }}>Bump</span>
        </h1>
        <p
          style={{
            margin: '0 0 22px',
            color: '#4b5563',
            fontSize: 15,
            lineHeight: 1.5,
            fontWeight: 500,
          }}
        >
          This page hit a quick snag in ToffeeTowns. Give it a fresh try, or hop back to ChocoBrook!
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={reset}
            style={{
              minHeight: 46,
              padding: '0 22px',
              borderRadius: 999,
              border: 'none',
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              color: '#fff',
              fontFamily: "'Luckiest Guy', var(--font-luckiest), sans-serif",
              fontSize: 15,
              letterSpacing: '0.04em',
              cursor: 'pointer',
              boxShadow: '0 4px 0 #14532d',
            }}
          >
            Try Again ↻
          </button>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 46,
              padding: '0 22px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
              color: '#fff',
              textDecoration: 'none',
              fontFamily: "'Luckiest Guy', var(--font-luckiest), sans-serif",
              fontSize: 15,
              letterSpacing: '0.04em',
              boxShadow: '0 4px 0 #1e3a8a',
            }}
          >
            Back Home →
          </Link>
        </div>
      </div>
    </main>
  );
}
