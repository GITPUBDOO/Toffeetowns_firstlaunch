import TownDestination from '@/components/towns/TownDestination';
import TownPageHero from '@/components/towns/TownPageHero';
import TownMoments from '@/components/home/TownMoments';
import { getTownMoment } from '@/content/story-engine';
import { TOFFEETOWNS } from '@/content/toffeetowns';

export default function TownCenterPage({ searchParams }) {
  const requestedHour = typeof searchParams?.hour === 'string' ? searchParams.hour : null;
  const initialHour = requestedHour && /^(?:[01]?\d|2[0-3])$/.test(requestedHour)
    ? Number(requestedHour)
    : null;
  const requestedTownId = typeof searchParams?.townId === 'string' ? searchParams.townId : null;
  const townId = TOFFEETOWNS.some((town) => town.id === requestedTownId) ? requestedTownId : null;

  return (
    <TownDestination className="tt-center-page">
      <TownPageHero
        eyebrow="Town Center"
        title="The town"
        accent="moments."
        description="A fresh funny happening is waiting each hour. Browse and preview the ticker for free; stepping into a full moment costs 5 Cocoa Coins."
        image={getTownMoment(2).image}
      />
      <TownMoments townId={townId} initialHour={initialHour} />
    </TownDestination>
  );
}
