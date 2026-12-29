'use client';
import Link from 'next/link';
import { useApp } from '@/store/useAppStore';
import { LogoMark } from '@/components/Icons';

/* When maintenance mode is on, the public site is gated; the
   studio stays open so the operator can work. */
export default function MaintenanceGate({ children }) {
  const maintenance = useApp((s) => s.maintenance);
  const identity = useApp((s) => s.identity);
  if (!maintenance) return <>{children}</>;
  return (
    <div className="maint">
      <span className="m-mark"><LogoMark size={64} /></span>
      <h1>The light is <em>amber</em> for a moment.</h1>
      <p>{identity.name} is between hangs — the next collection is being mounted. The gallery reopens shortly.</p>
      <div className="m-meta"><span><i></i>maintenance</span><span>back soon</span></div>
      <Link className="btn" href="/studio">Open the studio</Link>
    </div>
  );
}
