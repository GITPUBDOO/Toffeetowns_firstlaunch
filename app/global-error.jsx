'use client';

import { useEffect } from 'react';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#060d09', color: '#f0ead9', fontFamily: 'Georgia, serif', textAlign: 'center' }}>
        <main style={{ padding: 32 }}>
          <h1 style={{ fontWeight: 500 }}>A light went out.</h1>
          <p style={{ color: '#c4bca7', fontFamily: 'Arial, sans-serif' }}>
            The house hit an unexpected snag. You can try again or return home.
          </p>
          <button onClick={reset} style={{ margin: 12, padding: '12px 18px', border: '1px solid #c9a15f', background: '#c9a15f', color: '#060d09', cursor: 'pointer' }}>
            Try again
          </button>
          <a href="/" style={{ margin: 12, color: '#e9cf96' }}>Back home</a>
        </main>
      </body>
    </html>
  );
}
