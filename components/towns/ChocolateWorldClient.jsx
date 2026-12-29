'use client';
/* ============================================================
   TOFFEETOWNS · components/towns/ChocolateWorldClient.jsx
   Private Creator-Only Route: /chocolate-world
   Acts as the living "Base Engine" of all 10 towns — separate
   from Dev's Desk (Control Center). Feeds Newspaper, Anecdotes
   & Playhouse story ideas automatically 3 times every day!
   ============================================================ */
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import DevsDeskWorldDossier from '@/components/towns/devs_desk_world_dossier';
import { useUserStore } from '@/store/useUserStore';

export default function ChocolateWorldClient() {
  const router = useRouter();
  const isRegistered = useUserStore((s) => s.isRegistered);
  const userName = useUserStore((s) => s.name);

  const isDev =
    process.env.NODE_ENV === 'development' ||
    (isRegistered && /yogesh|^dev\b/i.test(String(userName || '').trim()));

  useEffect(() => {
    if (!isDev) {
      router.replace('/');
    }
  }, [isDev, router]);

  if (!isDev) return null;

  return (
    <main
      style={{
        minHeight: '100dvh',
        padding: '28px clamp(16px, 3vw, 40px) 72px',
        background:
          'radial-gradient(circle at 12% 10%, rgba(253, 224, 71, 0.14) 0%, transparent 32%), linear-gradient(180deg, #0d1e3c 0%, #132a52 46%, #0f2344 100%)',
      }}
    >
      <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 999, background: 'rgba(250, 204, 21, 0.16)', border: '1.5px solid #facc15', color: '#fde047', fontSize: 10.5, fontWeight: 900, letterSpacing: '0.12em' }}>
              🔒 PRIVATE BASE ENGINE · DEV ONLY
            </span>
            <h1 style={{ margin: '6px 0 0', fontFamily: "'Luckiest Guy', var(--font-luckiest), cursive", fontSize: 'clamp(1.7rem, 3vw, 2.5rem)', color: '#ffffff', fontWeight: 400 }}>
              Chocolate <em style={{ fontStyle: 'normal', color: '#fde047' }}>World</em>
            </h1>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link
              href="/devs-desk"
              style={{ padding: '8px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.12)', border: '1.5px solid rgba(255,255,255,0.3)', color: '#ffffff', textDecoration: 'none', fontWeight: 800, fontSize: 12.5 }}
            >
              🛠️ Dev’s Desk (Control Center)
            </Link>
            <Link
              href="/town-newspaper"
              style={{ padding: '8px 16px', borderRadius: 999, background: '#f59e0b', border: '1.5px solid #fef08a', color: '#0f172a', textDecoration: 'none', fontWeight: 800, fontSize: 12.5 }}
            >
              📰 Open The Chocolate Daily →
            </Link>
          </div>
        </div>

        <DevsDeskWorldDossier />
      </div>
    </main>
  );
}

