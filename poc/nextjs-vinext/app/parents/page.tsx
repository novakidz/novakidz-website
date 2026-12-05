import { EnvironmentShell } from "../../components/environment-shell";

const features = [
  ["Family profiles", "Manage parent-owned child profiles with minimal information."],
  ["Learning overview", "Understand skills being explored without labelling a child."],
  ["Family controls", "Set language, accessibility and healthy-use preferences."],
  ["Privacy & consent", "Review purpose-specific consent and family privacy choices."],
];

export default function ParentsPage() {
  return (
    <EnvironmentShell
      audience="PARENTS & GUARDIANS"
      title="A clearer view of their learning journey."
      description="A supportive family space for profiles, progress, privacy and healthy learning habits."
    >
      <div className="feature-list">
        {features.map(([title, description]) => (
          <article className="feature-row" key={title}>
            <span className="feature-dot" aria-hidden="true" />
            <div><h2>{title}</h2><p>{description}</p></div>
          </article>
        ))}
      </div>
      <p className="prototype-notice">No sign-in, family records, consent records or progress data are connected in this prototype.</p>
    </EnvironmentShell>
  );
}
