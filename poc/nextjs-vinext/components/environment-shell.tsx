import type { ReactNode } from "react";
import Link from "next/link";

const destinations = [
  { href: "/platform", label: "Overview" },
  { href: "/play", label: "Play" },
  { href: "/parents", label: "Parents" },
  { href: "/admin", label: "Admin" },
];

export function EnvironmentShell({
  audience,
  title,
  description,
  children,
}: {
  audience: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="platform-shell">
      <header className="platform-header">
        <Link className="brand" href="/platform" aria-label="NovaKidz platform overview">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>NovaKidz</span>
        </Link>
        <nav className="platform-nav" aria-label="Platform environments">
          {destinations.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
      </header>
      <section className="platform-hero">
        <p className="eyebrow">{audience} · PLATFORM SKELETON</p>
        <h1>{title}</h1>
        <p className="intro">{description}</p>
      </section>
      <section className="platform-content">{children}</section>
      <footer className="platform-footer">
        Prototype only · Synthetic content · No accounts, tracking or child data
      </footer>
    </main>
  );
}
