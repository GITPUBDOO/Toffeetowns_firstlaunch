/* ============================================================
   GREENLIGHT · content/quotes.js
   The house quote book — real, attributed words about seeing,
   making and keeping photographs. Sprinkled in small chunks:
   the gallery rail, the product card, the wild ones, the
   Story Realm, and every step of checkout. Add freely.
   ============================================================ */

/* quotes by world (gallery filter keys) */
export const WORLD_QUOTES = {
  botanicals: { text: 'I decided that if I could paint that flower in a huge scale, you could not ignore its beauty.', by: 'Georgia O\u2019Keeffe' },
  wildlife: { text: 'The greatest threat to our planet is the belief that someone else will save it.', by: 'Robert Swan' },
  products: { text: 'Photography is an art of observation. It has little to do with the things you see and everything to do with the way you see them.', by: 'Elliott Erwitt' },
  automobiles: { text: 'You don\u2019t take a photograph, you make it.', by: 'Ansel Adams' },
  landscapes: { text: 'The camera is an instrument that teaches people how to see without a camera.', by: 'Dorothea Lange' },
  story: { text: 'Photography is a way of feeling, of touching, of loving.', by: 'Aaron Siskind' },
};

/* for any surface that isn\u2019t one world in particular */
export const HOUSE_QUOTES = [
  { text: 'Your first 10,000 photographs are your worst.', by: 'Henri Cartier-Bresson' },
  { text: 'There are always two people in every picture: the photographer and the viewer.', by: 'Ansel Adams' },
  { text: 'Photography is a way of feeling, of touching, of loving.', by: 'Aaron Siskind' },
  { text: 'Photography is an art of observation. It has little to do with the things you see and everything to do with the way you see them.', by: 'Elliott Erwitt' },
  { text: 'The camera is an instrument that teaches people how to see without a camera.', by: 'Dorothea Lange' },
];

/* one gentle line for each step of checkout */
export const CHECKOUT_QUOTES = {
  details: { text: 'It\u2019s one thing to make a picture of what a person looks like, it\u2019s another thing to make a portrait of who they are.', by: 'Paul Caponigro' },
  payment: { text: 'You don\u2019t take a photograph, you make it.', by: 'Ansel Adams' },
  review: { text: 'There are always two people in every picture: the photographer and the viewer.', by: 'Ansel Adams' },
  done: { text: 'Which of my photographs is my favourite? The one I\u2019m going to take tomorrow.', by: 'Imogen Cunningham' },
};

/* the quote for a world key, or a calm fallback */
export const quoteFor = (key) => WORLD_QUOTES[key] || HOUSE_QUOTES[0];

/* a stable quote of the day (same all day, any page) */
export const quoteOfDay = () => {
  const d = new Date();
  const n = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
  return HOUSE_QUOTES[n % HOUSE_QUOTES.length];
};
