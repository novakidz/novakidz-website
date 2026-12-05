import Link from "next/link";
import { EnvironmentShell } from "../../components/environment-shell";

const areas = [
  {
    href: "/play",
    title: "Play",
    label: "Explore",
    detail: "A calm, age-appropriate learning space for children.",
    status: "Interactive preview",
  },
  {
    href: "/parents",
    title: "Parents",
    label: "For grown-ups",
    detail: "Read the current family guidance and see which family tools are still planned.",
    status: "Information only",
  },
  {
    href: "/admin",
    title: "Admin",
    label: "Behind the scenes",
    detail: "Review the proposed content workflow. Staff accounts and publishing tools are not active.",
    status: "Concept preview",
  },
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
            <p className="environment-card-label">{area.label}</p>
            <h2>{area.title}</h2>
            <p>{area.detail}</p>
            <div className="environment-card-footer">
              <span className="environment-status">{area.status}</span>
              <Link className="text-link" href={area.href}>Explore <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </div>
      <aside className="principle-note">
        <strong>Designed around childhood.</strong>
        <p>No advertising in the child environment, no public child rankings and no pressure to stay on screen.</p>
      </aside>
      <p className="preview-disclaimer">This is an isolated product preview. Parent accounts, child profiles, staff access and publishing are not enabled.</p>
    </EnvironmentShell>
  );
}
