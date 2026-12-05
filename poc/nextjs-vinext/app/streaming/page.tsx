import { Suspense } from "react";

async function DelayedServerContent() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return <p data-testid="streamed-content">Delayed server content rendered successfully.</p>;
}

export default function StreamingPage() {
  return (
    <main className="shell">
      <p className="eyebrow">NOVAKIDZ · STREAMING TEST</p>
      <h1>Streaming SSR check</h1>
      <Suspense fallback={<p data-testid="stream-fallback">Loading streamed server content…</p>}>
        <DelayedServerContent />
      </Suspense>
    </main>
  );
}
