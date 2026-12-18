import { EnvironmentShell } from "../../components/environment-shell";

const pillars = [
  ["Language & stories", "Words, sounds, listening and joyful storytelling."],
  ["Numbers & logic", "Counting, patterns, shapes and simple reasoning."],
  ["Creativity", "Drawing, music, imagination and open-ended making."],
  ["Science & discovery", "Nature, observation and curious experiments."],
  ["Growing together", "Emotions, empathy, cooperation and confidence."],
];

export default function PlayPage() {
  return (
    <EnvironmentShell
      audience="CHILDREN · AGES 2–5"
      title="What shall we discover today?"
      description="A gentle place to explore, practise and create. Grown-ups can join the adventure."
    >
      <div className="learning-grid">
        {pillars.map(([title, description], index) => (
          <article className="learning-card" key={title}>
            <span className="learning-number" aria-hidden="true">0{index + 1}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <p className="prototype-notice">Illustrative experience only. Activities are not yet playable and no child profile is created.</p>
    </EnvironmentShell>
  );
}
