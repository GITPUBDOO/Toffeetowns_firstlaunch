import TownDestination from '@/components/towns/TownDestination';
import TownPageHero from '@/components/towns/TownPageHero';
import TownNewspaper from '@/components/home/TownNewspaper';
import { getTownMoment } from '@/content/story-engine';

export default function TownNewspaperPage() {
  return (
    <TownDestination className="tt-newspaper-page">
      <TownPageHero
        eyebrow="ChocoBrook Gazette"
        title="The Chocolate"
        accent="Daily."
        description="News, oddities and stories from every town—plus a daily riddle for curious readers. Browse the edition for free, then continue to the Playhouse for complete episodes."
        image={getTownMoment(4).image}
      />
      <TownNewspaper />
    </TownDestination>
  );
}
