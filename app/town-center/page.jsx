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
        eyebrow="The Square · Welcome, Traveller"
        title="The Town"
        accent="Center."
        description="Good day, Traveller! The brass clocktower just chimed and the market square is buzzing with trams, bakery carts, and smiling neighbours. Browse the live town clock below freely—whenever a curious happening catches your eye, step inside the full moment for 10 Cocoa Coins."
        image="/images/toffeetowns/heroes/center-hero.jpg"
      />
      <TownMoments townId={townId} initialHour={initialHour} />
    </TownDestination>
  );
}
