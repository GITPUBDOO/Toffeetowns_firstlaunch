import { CARAMEL_COVE_STARCAST } from '@/content/caramel-cove-starcast';

function findCharacterPortrait(name) {
  const query = name.toLowerCase();
  return CARAMEL_COVE_STARCAST.find((person) => {
    const fullName = person.name.toLowerCase();
    return fullName.includes(query) || query.includes(fullName);
  })?.image;
}

function characterInitials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('');
}

export default function CharacterAvatar({ name }) {
  const portrait = findCharacterPortrait(name);
  return (
    <span className="tt-character-avatar" aria-hidden="true">
      {portrait ? <img src={portrait} alt="" loading="lazy" decoding="async" /> : characterInitials(name)}
    </span>
  );
}
