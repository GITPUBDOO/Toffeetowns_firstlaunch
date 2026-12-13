import './globals.css';
import './command.css';
import { Playfair_Display, Jost } from 'next/font/google';
import Providers from '@/components/Providers';
import Nav from '@/components/Nav';
import MobileMenu from '@/components/MobileMenu';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});
const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata = {
  title: 'Greenlight — The World Says Go',
  description:
    'Greenlight is a curated photographic house — botanicals, automobiles, products, wall art, landscapes and wildlife as fine-art prints, commissions, curated walls and licensed exhibitions.',
  icons: { icon: '/favicon.svg' },
};

export const viewport = {
  themeColor: '#060d09',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${jost.variable}`}>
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
