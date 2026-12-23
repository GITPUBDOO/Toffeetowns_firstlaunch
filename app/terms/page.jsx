import LegalPageShell from '@/components/towns/legal_page_shell';

export const metadata = {
  title: 'Terms of Use — ToffeeTowns.fun',
  description: 'Simple, parent-friendly terms for reading stories, playing Town Puzzles, and using Cocoa Coins on toffeetowns.fun.',
};

const SECTIONS = [
  {
    heading: '1. Welcome to ToffeeTowns',
    paragraphs: [
      'toffeetowns.fun publishes original interactive stories, Town Anecdotes, Town Bytes, Town Faction dossiers, Town Airwaves episodes, and Town Puzzles set in the fictional Commonwealth of ToffeeTowns.',
      'By registering or browsing the site, you agree to use the stories respectfully and follow the friendly rules below.',
    ],
  },
  {
    heading: '2. Citizen Accounts & Parent Supervision',
    paragraphs: [
      'Visitors under 18 should register and make Cocoa Coin purchases only with a parent or guardian’s permission and supervision.',
      'You are responsible for keeping your Passport email and password private.',
    ],
  },
  {
    heading: '3. Cocoa Coins & Digital Unlocks',
    paragraphs: [
      'Cocoa Coins are digital platform credits with zero cash value outside toffeetowns.fun. Coins do not expire while your account remains active.',
      'Airwaves episodes and other pass-based unlocks include the validity period displayed before purchase (such as 90 days for Airwaves rewatch passes).',
      'All Cocoa Coin purchases and in-app digital unlocks are strictly final and non-refundable once completed.',
    ],
  },
  {
    heading: '4. Original Content & Anti-Copy Notice',
    paragraphs: [
      'All characters, illustrations, names, dialogues, puzzles, soundtracks, and designs on toffeetowns.fun are protected original works. All rights reserved.',
      'Please do not copy, scrape, redistribute, or reuse our stories or artwork without written permission—supporting original creators helps us bring new towns to life!',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="Town Hall Charter · Legal"
      title="Terms of"
      accent="Use."
      description="Clear, plain-English rules for Citizens, Travellers, and Parents visiting the Commonwealth of ToffeeTowns."
      sections={SECTIONS}
    />
  );
}
