import type { ReactNode } from "react";
import type { Locale } from "../lib/i18n";
const copy: Record<Locale, { eyebrow: string; title: string; body: string; action: string; note: string }> = {
 en: { eyebrow: "GROWN-UPS", title: "A grown-up space", body: "The next section is for parents and guardians. Please ask a grown-up to continue.", action: "I'm a grown-up — continue", note: "This is a simple navigation prompt, not identity verification." },
 ar: { eyebrow: "للكبار", title: "مساحة للكبار", body: "القسم التالي مخصص للوالدين والأوصياء. يُرجى طلب المساعدة من شخص بالغ للمتابعة.", action: "أنا شخص بالغ — متابعة", note: "هذا تنبيه بسيط للتنقل، وليس تحققاً من الهوية." },
 id: { eyebrow: "ORANG DEWASA", title: "Ruang orang dewasa", body: "Bagian berikut ditujukan bagi orang tua dan wali. Mintalah orang dewasa untuk melanjutkan.", action: "Saya orang dewasa — lanjutkan", note: "Ini hanya pengingat navigasi, bukan verifikasi identitas." }
};
export function GrownUpConfirmation({ locale, children }: { locale: Locale; children: ReactNode }) {
 const text = copy[locale];
 return <details className="grown-up-gate">
  <summary className="grown-up-summary">
   <span className="eyebrow">{text.eyebrow}</span>
   <span className="grown-up-title">{text.title}</span>
   <span className="grown-up-body">{text.body}</span>
   <span className="grown-up-confirm">{text.action}</span>
   <span className="grown-up-note">{text.note}</span>
  </summary>
  <div className="grown-up-content">{children}</div>
 </details>;
}
