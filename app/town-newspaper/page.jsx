import TownDestination from '@/components/towns/TownDestination';
import TownPageHero from '@/components/towns/TownPageHero';
import TownNewspaper from '@/components/home/TownNewspaper';
import { getTownMoment } from '@/content/story-engine';

export default function TownNewspaperPage() {
  return (
    <TownDestination className="tt-newspaper-page">
      <TownPageHero
        eyebrow="ChocoBrook Gazette · Morning Kiosk"
        title="The Chocolate"
        accent="Daily."
        description="Hot off the brass press, Traveller! Julie Frost just stacked warm morning editions at the harbour kiosk while the cocoa kettle steams beside her desk. Flip through town gossip, council notes, trade clues, health tips, and the daily riddle before heading to the Playhouse."
        image="/images/toffeetowns/heroes/newspaper-hero.jpg"
      />
      <TownNewspaper />
    </TownDestination>
  );
}
