import Hero from '@/components/home/Hero';
import { TOFFEETOWNS } from '@/content/toffeetowns';

const FEATURED_TOWNS = TOFFEETOWNS.slice(0, 4).map((town) => ({
  id: town.id,
  t: town.name,
  img: town.image,
}));

export default function GreenlightToffeeHero() {
  return (
    <Hero
      slides={FEATURED_TOWNS}
      titleWords={['Little', 'towns.', 'Big', 'stories.']}
      accentWord="stories."
      eyebrowText="PUBLIC · TOFFEETOWNS PHOTOGRAPHIC STORYBOOK"
      subtitleText="A vivid world of ten little towns, generous characters and curious stories. Wander through the images, choose an episode, and see where the next chapter leads."
      primaryLabel="Enter the Playhouse"
      primaryHref="/town-playhouse"
      secondaryLabel="Visit the Town Center"
      secondaryHref="/town-center"
      scrollTarget="/#tt-stories"
      photoSlides
    />
  );
}
