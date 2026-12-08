"use client";

import { useState } from "react";

type Shape = "circle" | "square" | "triangle";
type ActivityCopy = {
  title: string; instruction: string; prompt: string; correct: string; tryAgain: string;
  next: string; restart: string; complete: string; round: string;
  shapes: Record<Shape, string>;
};
const rounds: Shape[] = ["circle", "square", "triangle"];
const choices: Shape[] = ["circle", "square", "triangle"];

export function ShapeMatchActivity({ copy }: { copy: ActivityCopy }) {
  const [roundIndex, setRoundIndex] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "retry" | null>(null);
  const [complete, setComplete] = useState(false);
  const target = rounds[roundIndex];

  function choose(shape: Shape) {
    if (complete || feedback === "correct") return;
    setFeedback(shape === target ? "correct" : "retry");
  }
  function next() {
    if (roundIndex === rounds.length - 1) setComplete(true);
    else { setRoundIndex((value) => value + 1); setFeedback(null); }
  }
  function restart() { setRoundIndex(0); setFeedback(null); setComplete(false); }

  return (
    <section className="shape-activity" aria-labelledby="shape-activity-title">
      <h2 id="shape-activity-title">{copy.title}</h2>
      <p className="shape-instruction">{copy.instruction}</p>
      {complete ? (
        <>
          <p className="shape-feedback" role="status">{copy.complete}</p>
          <div className="shape-actions"><button type="button" onClick={restart}>{copy.restart}</button></div>
        </>
      ) : (
        <>
          <p className="shape-progress">{copy.round} {roundIndex + 1} of {rounds.length}</p>
          <div className="shape-target">
            <span>{copy.prompt}</span>
            <span className={`shape-symbol ${target}`} aria-hidden="true" />
            <strong className="shape-target-label">{copy.shapes[target]}</strong>
          </div>
          <div className="shape-options" role="group" aria-label={copy.prompt}>
            {choices.map((shape) => (
              <button className="shape-option" type="button" key={shape} onClick={() => choose(shape)} disabled={feedback === "correct"} aria-label={copy.shapes[shape]}>
                <span className={`shape-symbol ${shape}`} aria-hidden="true" />
                <span>{copy.shapes[shape]}</span>
              </button>
            ))}
          </div>
          <p className="shape-feedback" role="status" aria-live="polite">{feedback === "correct" ? copy.correct : feedback === "retry" ? copy.tryAgain : " "}</p>
          {feedback === "correct" && <div className="shape-actions"><button type="button" onClick={next}>{roundIndex === rounds.length - 1 ? copy.complete : copy.next}</button></div>}
        </>
      )}
    </section>
  );
}
