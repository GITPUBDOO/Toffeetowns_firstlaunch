import Link from 'next/link';
import TownPageHero from '@/components/towns/TownPageHero';

export default function LegalPageShell({
  eyebrow,
  title,
  accent,
  description,
  updated = '23 Snowtruffle · CY 801 (December 2026)',
  sections = [],
}) {
  return (
    <main className="tt-an-page">
      <TownPageHero
        eyebrow={eyebrow}
        title={title}
        accent={accent}
        description={description}
        image="/images/toffeetowns/heroes/newspaper-hero.jpg"
      />

      <div className="tt-an-wrap" style={{ maxWidth: 960 }}>
        <div className="tt-legal-meta">
          <span>Last Updated: <strong>{updated}</strong></span>
          <nav className="tt-legal-nav" aria-label="Policy pages">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>

        <div className="tt-legal-list">
          {sections.map((sec) => (
            <article key={sec.heading} className="tt-legal-card">
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </article>
          ))}
        </div>

        <aside className="tt-coin-policy-note">
          <strong>Need a hand from Town Hall?</strong> Have a parent or guardian email us at{' '}
          <a href="mailto:hello@toffeetowns.fun">hello@toffeetowns.fun</a> and our team will respond
          kindly within 2 business days.
        </aside>
      </div>
    </main>
  );
}
