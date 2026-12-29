import ChocolateWorldClient from '@/components/towns/ChocolateWorldClient';

export const metadata = {
  title: 'Chocolate World (Private Engine) — ToffeeTowns.fun',
  description: 'Private creator-only 10-town living simulation: market prices, taxes, defence, faction balance & story sparks.',
};

export default function Page() {
  return <ChocolateWorldClient />;
}

