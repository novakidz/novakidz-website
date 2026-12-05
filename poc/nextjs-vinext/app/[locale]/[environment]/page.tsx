import { notFound } from "next/navigation";
import { EnvironmentShell } from "../../../components/environment-shell";
import { LearningRoom } from "../../../components/learning-room";
import { ShapeMatchActivity } from "../../../components/shape-match-activity";
import { GrownUpConfirmation } from "../../../components/grown-up-confirmation";
import { isEnvironment, isLocale, locales, messages, type Environment } from "../../../lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((locale) => (["platform","play","parents","admin"] as const).map((environment) => ({locale,environment})));
}
export default async function LocalisedEnvironmentPage({params}:{params:Promise<{locale:string;environment:string}>}) {
  const {locale:rawLocale,environment:rawEnvironment}=await params;
  if(!isLocale(rawLocale)||!isEnvironment(rawEnvironment)) notFound();
  const locale=rawLocale; const environment:Environment=rawEnvironment; const copy=messages[locale]; const page=copy.pages[environment];
  const gridClass=environment==="platform"?"environment-grid":environment==="admin"?"workflow-grid":"feature-list";
  const cardClass=environment==="platform"?"environment-card":environment==="admin"?"workflow-card":"feature-row";
  return <EnvironmentShell locale={locale} environment={environment} audience={copy.audience[environment]} title={page.title} description={page.description}>
    {environment === "parents" ? (
      <GrownUpConfirmation locale={locale}>
        <div className={gridClass}>{page.cards.map((card,index)=><article className={cardClass} key={card.title}>
          <span className="workflow-step" aria-hidden="true">0{index+1}</span><div><h2>{card.title}</h2><p>{card.description}</p></div>
        </article>)}</div>
      </GrownUpConfirmation>
    ) : environment === "play" ? (
      <>
        <LearningRoom locale={locale} />
        <ShapeMatchActivity copy={copy.activity} />
      </>
    ) : (
      <div className={gridClass}>{page.cards.map((card,index)=><article className={cardClass} key={card.title}>
        <span className="workflow-step" aria-hidden="true">0{index+1}</span><div><h2>{card.title}</h2><p>{card.description}</p></div>
        {environment==="platform"&&<a className="text-link" href={`/${locale}/${(["play","parents","admin"] as const)[index]}`}>{card.title} <span aria-hidden="true">→</span></a>}
      </article>)}</div>
    )}
    <p className="prototype-notice">{page.notice}</p>
  </EnvironmentShell>;
}
