import Link from 'next/link';
import { LogoMark } from '@/components/Icons';

export default function NotFound() {
  return (
    <main style={{ minHeight: '78vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, padding: '40px 20px', textAlign: 'center' }}>
      <LogoMark size={54} />
      <h1 style={{ fontFamily: 'var(--serif)', fontWeight: 500, fontSize: 'clamp(1.8rem, 5vw, 3rem)', lineHeight: 1.1 }}>
        This light is <em style={{ fontStyle: 'italic', color: 'var(--gold-bright)' }}>red</em>.
      </h1>
      <p style={{ color: 'var(--ivory-dim)', maxWidth: '44ch' }}>
        The page you asked for isn&apos;t hanging in the house. The gallery, however, is always open.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link className="btn btn-solid" href="/">Back home <span className="dot"></span></Link>
        <Link className="btn" href="/gallery">Open the gallery</Link>
      </div>
    </main>
  );
}
