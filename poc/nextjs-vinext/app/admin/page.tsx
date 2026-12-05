import { EnvironmentShell } from "../../components/environment-shell";

const workflow = [
  ["Create", "Draft structured activities against a learning objective."],
  ["Review", "Check educational quality, safety, accessibility and media rights."],
  ["Localise", "Prepare English, Arabic and Indonesian text and reviewed audio."],
  ["Publish", "Release an approved, immutable activity version."],
];

export default function AdminPage() {
  return (
    <EnvironmentShell
      audience="STAFF & CONTENT TEAM"
      title="Quality learning starts behind the scenes."
      description="A dedicated workspace for responsible content operations and platform stewardship."
    >
      <div className="workflow-grid">
        {workflow.map(([title, description], index) => (
          <article className="workflow-card" key={title}>
            <span className="workflow-step">STEP 0{index + 1}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <p className="prototype-notice">This route is public in the prototype. It has no staff authentication or administrative capabilities.</p>
    </EnvironmentShell>
  );
}
