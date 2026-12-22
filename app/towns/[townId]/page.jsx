import { notFound } from 'next/navigation';
import TownDestination from '@/components/towns/TownDestination';
import TownPageHero from '@/components/towns/TownPageHero';
import TownMoments from '@/components/home/TownMoments';
import ToffeeStories from '@/components/home/ToffeeStories';
import CaramelCoveStarcast from '@/components/home/CaramelCoveStarcast';
import { TOFFEETOWNS } from '@/content/toffeetowns';

const DEPARTMENTS = [
  { id: 'clinic', name: 'The Town Clinic', description: 'Meet the local healers and herbalists.' },
  { id: 'sheriff', name: "The Sheriff's Office", description: 'Visit the keepers of town peace and fair play.' },
  { id: 'playground', name: 'The Playground', description: 'Find games, friendly challenges and room to play.' },
  { id: 'park', name: 'The Town Park', description: 'Follow the paths around a favourite local landmark.' },
];

export function generateStaticParams() {
  return TOFFEETOWNS.map((town) => ({ townId: town.id }));
}

export default async function TownProfilePage({ params }) {
  if (process.env.NODE_ENV !== 'development') notFound();

  const town = TOFFEETOWNS.find((item) => item.id === params.townId);
  if (!town) notFound();

  return (
    <TownDestination className="tt-town-profile-page">
      <TownPageHero
        access="private"
        eyebrow={town.mood}
        title={town.name}
        accent="has a story."
        description={town.description}
        image={town.image}
      />
      <section className="tt-town-profile">
        <div className="tt-town-profile-art">
          <img src={town.image} alt={`${town.name} illustration`} />
          <span>{town.name} · VISITOR&apos;S ATLAS</span>
        </div>
        <div className="tt-town-profile-copy">
          <span className="tt-kicker"><i></i> A taste of this town</span>
          <h2>{town.treat}</h2>
          <p><b>Local ingredients:</b> {town.ingredient}</p>
          <p><b>Made here:</b> {town.exports}</p>
          <p><b>Getting around:</b> {town.transport}</p>
          <p><b>Landmark:</b> {town.landmark}</p>
          <p><b>Annual gathering:</b> {town.festival}</p>
          <div className="tt-town-people">
            {[...town.heroes, ...town.supporting].slice(0, 5).map((person) => (
              <span key={person.name}>{person.name} <i>· {person.role}</i></span>
            ))}
          </div>
        </div>
      </section>

      <section className="tt-town-departments" aria-labelledby="tt-town-departments-title">
        <div className="tt-directory-heading">
          <div>
            <span className="tt-kicker"><i></i> Open doors · all free to explore</span>
            <h2 id="tt-town-departments-title">Where next in <em>{town.name}?</em></h2>
          </div>
        </div>
        <div className="tt-department-grid">
          {DEPARTMENTS.map((department, index) => (
            <article className="tt-department-card" key={department.id}>
              <span className="tt-department-index">{String(index + 1).padStart(2, '0')}</span>
              <strong>{department.name}</strong>
              <span>{department.description}</span>
              <i>Free to wander</i>
            </article>
          ))}
        </div>
      </section>

      <TownMoments townId={town.id} />
      <ToffeeStories townId={town.id} />
      {town.id === 'caramel-cove' ? <CaramelCoveStarcast /> : null}
    </TownDestination>
  );
}
