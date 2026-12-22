import TownDestination from '@/components/towns/TownDestination';
import TownPageHero from '@/components/towns/TownPageHero';
import TownTreasury from '@/components/towns/TownTreasury';
import { TOFFEETOWNS } from '@/content/toffeetowns';

export default function TownTreasuryPage() {
  return (
    <TownDestination className="tt-treasury-page">
      <TownPageHero
        eyebrow="Cocoa Coin counter"
        title="The Town"
        accent="Treasury."
        description="Your coins unlock story experiences, never the town itself. Browse the local prototype purse and find out what each ticket opens."
        image={TOFFEETOWNS[5].image}
      />
      <TownTreasury />
    </TownDestination>
  );
}
