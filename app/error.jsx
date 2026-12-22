'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main style={{ minHeight: '78vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, padding: '40px 20px', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'var(--serif)', fontWeight: 500, fontSize: 'clamp(1.8rem, 5vw, 3rem)', lineHeight: 1.1 }}>
        A light went <em style={{ fontStyle: 'italic', color: 'var(--gold-bright)' }}>out</em>.
      </h1>
      <p style={{ color: 'var(--ivory-dim)', maxWidth: '44ch' }}>
        This page hit an unexpected snag. Try again, or head back to the house.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn btn-solid" onClick={reset}>Try again <span className="dot"></span></button>
        <Link className="btn" href="/">Back home</Link>
      </div>
    </main>
  );
}
