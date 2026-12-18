import type { ReactNode } from "react";
import Link from "next/link";
import { launchEnvironments, launchLocales, messages, type Locale, type Environment } from "../lib/i18n";
import { LocaleDocumentSync } from "./locale-document-sync";

export function EnvironmentShell({ audience, title, description, children, locale = "en", environment = "platform" }: {
  audience: string; title: string; description: string; children: ReactNode; locale?: Locale; environment?: Environment;
}) {
  const copy = messages[locale];
  return <div className="locale-frame" lang={locale} dir={copy.direction}>
    <LocaleDocumentSync locale={locale} />
    <main className="platform-shell">
      <header className="platform-header">
        <a className="brand" href="/" aria-label={copy.brandLabel}><span className="brand-mark" aria-hidden="true">★</span><span>{copy.brandLabel}</span></a>
        <div className="header-tools">
          <nav className="platform-nav" aria-label={copy.nav.platform}>
            <a className="home-link" href="/">{({en:"← Home",ar:"الرئيسية →",id:"← Beranda"} as const)[locale]}</a>
            {launchEnvironments.map((key) => <Link key={key} href={`/${locale}/${key}`} aria-current={key === environment ? "page" : undefined}>{copy.nav[key]}</Link>)}
          </nav>
          {launchLocales.length > 1 && <nav className="language-nav" aria-label={copy.languageLabel}>
            {launchLocales.map((item) => <Link key={item} href={`/${item}/${environment}`} hrefLang={item} aria-current={item === locale ? "page" : undefined}>{item.toUpperCase()}</Link>)}
          </nav>}
        </div>
      </header>
      <section className="platform-hero"><p className="eyebrow">{audience} · NOVAKIDZ</p><h1>{title}</h1><p className="intro">{description}</p></section>
      <section className="platform-content">{children}</section>
      <footer className="platform-footer">{copy.footer} · <a href="/privacy">Privacy</a></footer>
    </main>
  </div>;
}
