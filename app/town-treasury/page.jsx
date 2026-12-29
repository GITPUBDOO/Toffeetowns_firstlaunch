import TownDestination from '@/components/towns/TownDestination';
import TownPageHero from '@/components/towns/TownPageHero';
import TownTreasury from '@/components/towns/TownTreasury';

export default function TownTreasuryPage() {
  return (
    <TownDestination className="tt-treasury-page">
      <TownPageHero
        eyebrow="The Oak Counter · Welcome, Traveller"
        title="The Town"
        accent="Treasury."
        description="The Bank Keeper heard your tram pull into the square, Traveller! Step inside the sunlit Cocoa Coin Bank where friendly tellers count shiny embossed coins on wooden trays. Check your brass ledger below and pick a coin pouch before visiting the Mayor or stopping by the Physician."
        image="/images/toffeetowns/treasury/cocoa-coin-bank-interior.jpg"
      />
      <TownTreasury />
    </TownDestination>
  );
}
