import { notFound } from "next/navigation";
import { EnvironmentShell } from "../../../components/environment-shell";
import { LearningRoom } from "../../../components/learning-room";
import { ShapeMatchActivity } from "../../../components/shape-match-activity";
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
  const grownUpCopy = {
    en: { eyebrow:"GROWN-UPS", title:"A grown-up space", body:"The next section is for parents and guardians. Please ask a grown-up to continue.", action:"I'm a grown-up — continue", note:"This is a simple navigation prompt, not identity verification." },
    ar: { eyebrow:"للكبار", title:"مساحة للكبار", body:"القسم التالي مخصص للوالدين والأوصياء. يُرجى طلب المساعدة من شخص بالغ للمتابعة.", action:"أنا شخص بالغ — متابعة", note:"هذا تنبيه بسيط للتنقل، وليس تحققاً من الهوية." },
    id: { eyebrow:"ORANG DEWASA", title:"Ruang orang dewasa", body:"Bagian berikut ditujukan bagi orang tua dan wali. Mintalah orang dewasa untuk melanjutkan.", action:"Saya orang dewasa — lanjutkan", note:"Ini hanya pengingat navigasi, bukan verifikasi identitas." }
  }[locale];
  return <EnvironmentShell locale={locale} environment={environment} audience={copy.audience[environment]} title={page.title} description={page.description}>
    {environment === "parents" ? (
      <details className="grown-up-gate">
        <summary className="grown-up-summary">
          <span className="eyebrow">{grownUpCopy.eyebrow}</span>
          <span className="grown-up-title">{grownUpCopy.title}</span>
          <span className="grown-up-body">{grownUpCopy.body}</span>
          <span className="grown-up-confirm">{grownUpCopy.action}</span>
          <span className="grown-up-note">{grownUpCopy.note}</span>
        </summary>
        <div className="grown-up-content">
          <div className={gridClass}>{page.cards.map((card,index)=><article className={cardClass} key={card.title}>
            <span className="workflow-step" aria-hidden="true">0{index+1}</span><div><h2>{card.title}</h2><p>{card.description}</p></div>
          </article>)}</div>
        </div>
      </details>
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
