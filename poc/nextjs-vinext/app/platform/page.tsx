import Link from "next/link";
import { EnvironmentShell } from "../../components/environment-shell";

const areas = [
  { href: "/play", title: "Play", detail: "A calm, age-appropriate learning space for children." },
  { href: "/parents", title: "Parents", detail: "Family profiles, progress, consent and healthy-use controls." },
  { href: "/admin", title: "Admin", detail: "Content creation, review, translation and publishing operations." },
];

export default function PlatformOverview() {
  return (
    <EnvironmentShell
      audience="NOVA KIDZ"
      title="A little world of big discoveries."
      description="A family-centred learning platform built around curiosity, confidence and meaningful play."
    >
      <div className="environment-grid">
        {areas.map((area) => (
          <article className="environment-card" key={area.href}>
            <h2>{area.title}</h2>
            <p>{area.detail}</p>
            <Link className="text-link" href={area.href}>Explore environment <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
      <aside className="principle-note">
        <strong>Designed around childhood.</strong>
        <p>No advertising in the child environment, no public child rankings and no pressure to stay on screen.</p>
      </aside>
    </EnvironmentShell>
  );
}
