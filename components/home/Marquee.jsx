'use client';
import { useApp } from '@/store/useAppStore';

export default function Marquee() {
  const artworks = useApp((s) => s.artworks);
  const cats = useApp((s) => s.cats);
  const items = cats
    .map((c) => ({ label: c.label, img: (artworks.find((a) => a.id === c.coverId) || artworks[0] || {}).img }))
    .filter((i) => i.img);
  const row = [...items, ...items];
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {row.map((it, i) => (
          <div className="marquee-item" key={i}>
            <img src={it.img} alt="" loading="lazy" />
            <span>{it.label}</span>
            <span className="spark"></span>
          </div>
        ))}
      </div>
    </div>
  );
}
