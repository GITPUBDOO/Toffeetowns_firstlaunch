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
        eyebrow="The storybook theatre"
        title="Pick a file."
        accent="Choose your episode."
        description={`Five story files. Every town gets its own fourteen-scene episode in each file. Read the preview freely; a complete episode ticket costs ${COCOA_PRODUCTS.storyTicket.price} Cocoa Coins, and unlocks repeat visits.`}
        image={TOFFEETOWNS[0].image}
      />
      <ToffeeStories townId={townId} initialFileId={initialFileId} />
    </TownDestination>
  );
}
