'use client';
import { I } from '@/components/Icons';
import { useUI } from '@/store/useUIStore';

export default function Toasts() {
  const toasts = useUI((s) => s.toasts);
  return (
    <div className="toasts">
      {toasts.map((t) => (
        <div className="toast" key={t.id}>
          <span className="tick">{I.check({ width: 13, height: 13 })}</span>
          <span className="msg">{t.msg} <b>{t.bold || ''}</b></span>
        </div>
      ))}
    </div>
  );
}
