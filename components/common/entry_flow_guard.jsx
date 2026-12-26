'use client';
/* ============================================================
   TOFFEETOWNS · components/common/entry_flow_guard.jsx
   1) First-time visitor rule:
      - Brand-new unregistered visitor landing on "/" -> "/enter"
      - Once seen (or logged in), never forces /enter again!
   2) Gentle periodic Passport Reminder popup for free-roaming
      unregistered Travellers (never blocks /enter, /welcome, legal).
      Every 90 seconds of active roaming invites them warmly to
      register free (with a clean "Continue Free Roaming" skip!).
   ============================================================ */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useUserStore } from '@/store/useUserStore';

export const ENTER_SEEN_KEY = 'toffeetowns-enter-seen-v1';
const REMINDER_INTERVAL_MS = 90 * 1000; // 90s gentle reminder while roaming

export default function EntryFlowGuard() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const isRegistered = useUserStore((s) => s.isRegistered);
  const hasHydrated = useUserStore((s) => s.hasHydrated);
  const [showReminder, setShowReminder] = useState(false);

  const isAuthFreeRoute =
    pathname.startsWith('/enter') ||
    pathname.startsWith('/welcome') ||
    pathname.startsWith('/terms') ||
    pathname.startsWith('/privacy') ||
    pathname.startsWith('/devs-desk');

  // 1. First-time visitor redirect: "/" -> "/enter"
  useEffect(() => {
    if (!hasHydrated) return;
    if (isRegistered) return;
    if (pathname !== '/') return;
    try {
      const seenEnter = window.localStorage.getItem(ENTER_SEEN_KEY) === '1';
      if (!seenEnter) {
        router.replace('/enter');
      }
    } catch {
      /* ignore storage errors */
    }
  }, [hasHydrated, isRegistered, pathname, router]);

  // 2. Periodic warm Passport reminder while free-roaming as a guest
  useEffect(() => {
    if (!hasHydrated || isRegistered || isAuthFreeRoute) {
      setShowReminder(false);
      return;
    }
    const timer = window.setInterval(() => {
      setShowReminder(true);
    }, REMINDER_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [hasHydrated, isRegistered, isAuthFreeRoute, pathname]);

  if (!showReminder || isRegistered || isAuthFreeRoute) return null;

  return (
    <div
      className="tt-guest-pop-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Free Traveller Passport Reminder"
      onClick={() => setShowReminder(false)}
    >
      <div
        className="tt-guest-pop-card"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src="/images/brand/toffeetowns-logo.webp?v=2"
          alt="ToffeeTowns"
          className="tt-guest-pop-logo"
        />
        <span className="tt-guest-pop-pill">✦ FREE TRAVELLER PASSPORT</span>
        <h3>Enjoying the Stroll?</h3>
        <p>
          You’re currently <strong>free roaming</strong> — you can browse our towns anytime, but shows and welcome coins are reserved for registered Passport holders.
        </p>
        <ul className="tt-guest-pop-list">
          <li><span>✓</span> Register free in 20 seconds</li>
          <li><span>✓</span> Claim your Passport &amp; save progress</li>
          <li><span>✓</span> Unlock shows, mysteries &amp; keepsakes</li>
        </ul>
        <div className="tt-guest-pop-actions">
          <Link
            href="/welcome"
            className="tt-guest-pop-btn is-go"
            onClick={() => setShowReminder(false)}
          >
            Register Free Passport →
          </Link>
          <button
            type="button"
            className="tt-guest-pop-btn is-skip"
            onClick={() => setShowReminder(false)}
          >
            Continue Free Roaming
          </button>
        </div>
      </div>
    </div>
  );
}

