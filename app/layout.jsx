import './globals.css';
import './command.css';
import './toffeetowns.css';
import '@fontsource/luckiest-guy/400.css';
import '@fontsource/josefin-sans/300.css';
import '@fontsource/josefin-sans/400.css';
import '@fontsource/josefin-sans/500.css';
import '@fontsource/josefin-sans/600.css';
import '@fontsource/josefin-sans/700.css';
import Providers from '@/components/Providers';
import Nav from '@/components/Nav';
import MobileMenu from '@/components/MobileMenu';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'toffeetowns.fun',
  description:
    'Pick a town, meet its people, and follow a story wherever it wanders. Welcome to ToffeeTowns.',
  icons: { icon: '/favicon.svg' },
};

export const viewport = {
  themeColor: '#28140f',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body data-tt-theme="chocolate" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (localStorage.getItem('toffeetowns-theme') === 'greenlight') document.body.dataset.ttTheme = 'greenlight';`,
          }}
        />
        <Providers>
          <Nav />
          <MobileMenu />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
