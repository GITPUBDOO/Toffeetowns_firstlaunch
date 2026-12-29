import TownDestination from '@/components/towns/TownDestination';
import TownPageHero from '@/components/towns/TownPageHero';
import ToffeeStories from '@/components/home/ToffeeStories';
import { COCOA_PRODUCTS } from '@/content/cocoa-products';
import { STORY_FILES } from '@/content/story-engine';
import { TOFFEETOWNS } from '@/content/toffeetowns';

export default function TownPlayhousePage({ searchParams }) {
  const requestedTownId = typeof searchParams?.townId === 'string' ? searchParams.townId : null;
  const townId = TOFFEETOWNS.some((town) => town.id === requestedTownId) ? requestedTownId : null;
  const requestedFileId = typeof searchParams?.fileId === 'string' ? searchParams.fileId : null;
  const initialFileId = STORY_FILES.some((file) => file.id === requestedFileId)
    ? requestedFileId
    : STORY_FILES[0].id;

  return (
    <TownDestination className="tt-playhouse-page">
      <TownPageHero
        eyebrow="Imperial Playhouse · Welcome, Traveller"
        title="Take Your"
        accent="Seat Inside."
        description="Step beneath the velvet curtains, Traveller—the brass footlights are glowing and the orchestra pit is tuning up. Choose one of five story files below (Gossip, Politics, Trade, Transport, or Health), read every Traveller’s Brief, reserve your VIP seat, and enjoy a 14-scene show with 90-day rewatch validity."
        image="/images/toffeetowns/heroes/playhouse-hero.jpg"
      />
      <ToffeeStories townId={townId} initialFileId={initialFileId} />
    </TownDestination>
  );
}
