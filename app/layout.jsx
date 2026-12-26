import './greenlight-foundation.css';
import './greenlight-overlays.css';
import './greenlight-encore.css';
import './greenlight-commerce.css';
import './greenlight-starcast.css';
import './command.css';
import './townstories-base.css';
import './townthemes-home.css';
import './townthemes-components.css';
import './townnewspaper-layout.css';
import './townnewspaper-theme.css';
import './townnewspaper-anecdotes.css';
import './media-presentation.css';
import './toffeetowns-motion.css';
import './tt-01-reader-treasury.css';
import './tt-02-nav-playhouse.css';
import './tt-03-home.css';
import './tt-04-newspaper-footer.css';
import './tt-05-passport-puzzles.css';
import './tt-06-theatre-typography.css';
import './tt-07-products-legal.css';
import './tt-08-cinema-ticket.css';
import './tt-09-episode-reader.css';
import './tt-10-home-matchmaker.css';
import './tt-11-mobile-magic.css';
import './tt-12-step-into-town.css';
import '@fontsource/luckiest-guy/400.css';
import '@fontsource/josefin-sans/300.css';
import '@fontsource/josefin-sans/400.css';
import '@fontsource/josefin-sans/500.css';
import '@fontsource/josefin-sans/600.css';
import '@fontsource/josefin-sans/700.css';
import Providers from '@/components/Providers';
import Nav from '@/components/Nav';
import MobileMenu from '@/components/MobileMenu';
import MobileBottomNav from '@/components/common/mobile_bottom_nav';
import EntryFlowGuard from '@/components/common/entry_flow_guard';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'toffeetowns.fun',
  description:
    'Pick a town, meet its people, and follow a story wherever it wanders. Welcome to ToffeeTowns.',
  icons: { icon: '/favicon.svg' },
};

export const viewport = {
  themeColor: '#0d1e3c',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body data-tt-theme="chocolate" suppressHydrationWarning>
        <Providers>
          <Nav />
          <MobileMenu />
          {children}
          <Footer />
          <MobileBottomNav />
          <EntryFlowGuard />
        </Providers>
      </body>
    </html>
  );
}
