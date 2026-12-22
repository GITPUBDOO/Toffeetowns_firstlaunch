/* The artwork route — server wrapper for static export.
   Every work in the catalog (photography worlds + Story Realm)
   gets its own statically generated page; the experience itself
   is fully client-side (see components/ArtworkPageClient). */
import ArtworkPageClient from '@/components/ArtworkPageClient';
import DeveloperRoute from '@/components/dev/DeveloperRoute';
import { CATALOG } from '@/content/artworks';
import { STORY_WORKS } from '@/content/story';

export function generateStaticParams() {
  return [...STORY_WORKS, ...CATALOG].map((a) => ({ id: a.id }));
}

export default function Page() {
  return <DeveloperRoute><ArtworkPageClient /></DeveloperRoute>;
}
