'use client';
/* ============================================================
   TOFFEETOWNS · components/home/townplayhouse_portal.jsx
   Tiny SSR-safe portal wrapper for Town Playhouse modals
   (Confirm Card, 15s Seat Prep, 99.5dvh Cinema, Pause, Complete)
   so CSS transforms on parent containers never clip them.
   ============================================================ */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function TownPlayhousePortal({ children }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted || !children) return null;
  return createPortal(children, document.body);
}

