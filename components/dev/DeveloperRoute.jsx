import { notFound } from 'next/navigation';

export default function DeveloperRoute({ children }) {
  if (process.env.NODE_ENV !== 'development') notFound();

  return (
    <div className="tt-dev-route">
      <div className="tt-access-badge is-private">PRIVATE · DEVELOPER PREVIEW</div>
      {children}
    </div>
  );
}
