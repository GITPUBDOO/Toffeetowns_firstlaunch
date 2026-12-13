'use client';
import { useApp } from '@/store/useAppStore';
import { useUI } from '@/store/useUIStore';

/* catalog lookups against the live (studio-editable) catalog */
export const byId = (id) =>
  useApp.getState().artworks.find((a) => a.id === id);

export const useFilteredList = () => {
  const artworks = useApp((s) => s.artworks);
  const collections = useApp((s) => s.collections);
  const filter = useUI((s) => s.filter);
  if (filter.type === 'cat') return artworks.filter((i) => i.cat === filter.value);
  if (filter.type === 'col') {
    const c = collections.find((x) => x.slug === filter.value);
    return c ? c.ids.map((id) => artworks.find((a) => a.id === id)).filter(Boolean) : artworks;
  }
  return artworks;
};
