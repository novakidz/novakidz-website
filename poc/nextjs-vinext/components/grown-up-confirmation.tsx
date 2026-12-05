"use client";
import { useState, type ReactNode } from "react";
import type { Locale } from "../lib/i18n";
const copy: Record<Locale, { eyebrow: string; title: string; body: string; action: string; note: string }> = {
 en: { eyebrow: "GROWN-UPS", title: "A grown-up space", body: "The next section is for parents and guardians. Please ask a grown-up to continue.", action: "I'm a grown-up — continue", note: "This is a simple navigation prompt, not identity verification." },
 ar: { eyebrow: "للكبار", title: "مساحة للكبار", body: "القسم التالي مخصص للوالدين والأوصياء. يُرجى طلب المساعدة من شخص بالغ للمتابعة.", action: "أنا شخص بالغ — متابعة", note: "هذا تنبيه بسيط للتنقل، وليس تحققاً من الهوية." },
 id: { eyebrow: "ORANG DEWASA", title: "Ruang orang dewasa", body: "Bagian berikut ditujukan bagi orang tua dan wali. Mintalah orang dewasa untuk melanjutkan.", action: "Saya orang dewasa — lanjutkan", note: "Ini hanya pengingat navigasi, bukan verifikasi identitas." }
};
export function GrownUpConfirmation({ locale, children }: { locale: Locale; children: ReactNode }) {
 const [confirmed, setConfirmed] = useState(false); const text = copy[locale];
 if (confirmed) return <>{children}</>;
 return <section className="grown-up-gate" aria-labelledby="grown-up-title">
  <p className="eyebrow">{text.eyebrow}</p><h2 id="grown-up-title">{text.title}</h2><p>{text.body}</p>
  <button type="button" className="grown-up-confirm" onClick={() => setConfirmed(true)}>{text.action}</button>
  <p className="grown-up-note">{text.note}</p>
 </section>;
}