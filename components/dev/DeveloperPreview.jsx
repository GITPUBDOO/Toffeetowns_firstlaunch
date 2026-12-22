export default function DeveloperPreview({ label, children }) {
  if (process.env.NODE_ENV !== 'development') return null;

  return (
    <div className="tt-dev-preview">
      <div className="tt-access-badge is-private">PRIVATE · DEVELOPER PREVIEW · {label}</div>
      {children}
    </div>
  );
}
