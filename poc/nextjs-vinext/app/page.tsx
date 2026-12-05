import RuntimeCheck from "./runtime-check";

export default function Home() {
  const renderedAt = new Date().toISOString();

  return (
    <main className="shell">
      <p className="eyebrow">NOVAKIDZ · ENGINEERING POC</p>
      <h1>Platform foundation test</h1>
      <p className="intro">
        This isolated application tests the Next.js App Router and Cloudflare Workers
        runtime. It is not the public NovaKidz website.
      </p>

      <section className="panel">
        <h2>Server component</h2>
        <p>This timestamp was rendered by the server component:</p>
        <code>{renderedAt}</code>
      </section>

      <section className="panel">
        <h2>Client hydration</h2>
        <RuntimeCheck />
      </section>

      <section className="panel">
        <h2>Route handler</h2>
        <p>Open <a href="/api/health">/api/health</a> to inspect the JSON endpoint.</p>
      </section>

      <p className="footnote">Synthetic test only · No accounts · No database · No child data</p>
    </main>
  );
}
