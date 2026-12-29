'use client';

import { useEffect } from 'react';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error('[ToffeeTowns Global Error]', error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: 20,
          background: '#fbf6ec',
          color: '#1c1917',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          textAlign: 'center',
        }}
      >
        <main
          style={{
            maxWidth: 500,
            width: '100%',
            padding: '34px 28px',
            borderRadius: 26,
            background: '#fffdf8',
            border: '3px solid #c9921a',
            boxShadow: '0 0 0 2px #f6d77d, 0 18px 40px rgba(11, 21, 40, 0.14)',
          }}
        >
          <div style={{ fontSize: 44, marginBottom: 10 }}>🍫</div>
          <h1 style={{ margin: '0 0 10px', fontSize: 28, color: '#3a2118' }}>
            Quick Detour at ChocoBrook
          </h1>
          <p style={{ margin: '0 0 22px', fontSize: 15, color: '#4b5563', lineHeight: 1.5 }}>
            Something unexpected happened on the line. Tap below to reload cleanly or head home.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={reset}
              style={{
                padding: '12px 22px',
                borderRadius: 999,
                border: 'none',
                background: '#16a34a',
                color: '#fff',
                fontWeight: 800,
                fontSize: 14,
                cursor: 'pointer',
              }}
            >
              Reload Page
            </button>
            <a
              href="/"
              style={{
                padding: '12px 22px',
                borderRadius: 999,
                background: '#2563eb',
                color: '#fff',
                fontWeight: 800,
                fontSize: 14,
                textDecoration: 'none',
              }}
            >
              Back Home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
