"use client";

import { useState } from "react";
import type { Locale } from "../lib/i18n";
import type { AgeBand } from "../lib/learning-catalogue";
import { offlineGuideTranslations } from "../lib/offline-guide-locales";

type Guide = {
  id: string; title: string; age: string; minutes: number; idea: string;
  prep: string; materials: string; steps: string[]; alternatives: string[];
  safety: string[]; reflection: string[];
};

const guides: Guide[] = [
  { id: "sound", title: "The Little Sound Hunt", age: "2–3", minutes: 3,
    idea: "Notice a familiar sound together, then connect it with a picture or word.",
    prep: "Choose a quiet, familiar place and stay beside the child.",
    materials: "No materials needed. A grown-up may make a gentle bird sound or simply name a picture.",
    steps: ["Pause and listen for one familiar everyday sound.", "Invite the child to point, look, gesture or name what they noticed.", "If the child prefers quiet, name a picture together instead.", "Finish whenever the child is ready."],
    alternatives: ["Use picture naming instead of sound.", "Accept looking, pointing, gesture or caregiver narration."],
    safety: ["A grown-up makes any sound gently; avoid sudden or loud noises.", "Do not record or upload sounds."],
    reflection: ["What did you notice?", "Would you like to listen or look at another picture?"] },
  { id: "count", title: "Count the Fruit", age: "3–4", minutes: 4,
    idea: "Practise counting three pictured apples together.",
    prep: "Use the large pictures from the activity or point to three large, safe objects nearby.",
    materials: "No materials needed; use the pictured apples.",
    steps: ["Point to the first apple and say “one”.", "Point to the second apple and say “two”.", "Point to the third apple and say “three”.", "Invite the child to count with you, point, watch or stop."],
    alternatives: ["The grown-up can point and count aloud.", "Use the pictures only; no physical objects are required."],
    safety: ["Do not use small food pieces or loose objects.", "A grown-up supervises any objects used."],
    reflection: ["How many apples did we count?", "Would you like to count together once more?"] },
  { id: "garden", title: "Imagine a Garden", age: "4–5", minutes: 5,
    idea: "Imagine any kind of garden; there is no single expected picture.",
    prep: "Invite the child to imagine a garden. Drawing is optional.",
    materials: "Optional paper and age-appropriate drawing materials selected by a grown-up.",
    steps: ["Ask what the child might like in an imagined garden.", "Invite them to draw, describe, gesture, point or simply imagine.", "Follow their ideas without correcting or requiring a finished picture.", "Offer another idea or finish whenever they are ready."],
    alternatives: ["Imagine or describe a garden together.", "Point to features in a suitable picture or use caregiver-assisted drawing."],
    safety: ["Do not require seeds, soil, fertiliser, tools, unknown plants or small loose craft parts.", "A grown-up selects and supervises any drawing materials."],
    reflection: ["What would you like in your garden?", "Would you like to tell me about one idea?"] },
  { id: "seed", title: "From Seed to Plant", age: "4–5", minutes: 4,
    idea: "Notice visible features in a plant picture or an established plant.",
    prep: "Choose a suitable picture or established plant for the child to observe with you.",
    materials: "Optional picture of a plant or an established plant observed with a grown-up.",
    steps: ["Look together at a picture or established plant.", "Invite the child to notice a leaf, stem or colour.", "Compare what is visible with one of the growth pictures.", "Let the child point, describe, ask a question or finish."],
    alternatives: ["Use a clear picture and spoken description instead of touching a plant.", "Accept looking, pointing, gesture or caregiver narration."],
    safety: ["Do not handle loose seeds, small parts, soil additives, fertiliser, tools or unknown plants.", "Do not taste any plant or plant part; a grown-up supervises."],
    reflection: ["What looks different?", "What part of the plant did you notice?"] },
  { id: "kindness", title: "A Kindness Moment", age: "3–5", minutes: 4,
    idea: "Talk about a caring response to a simple everyday situation.",
    prep: "Choose a calm moment and let the child decide whether to join the conversation.",
    materials: "No materials needed.",
    steps: ["Describe a simple situation, such as blocks falling while a friend builds.", "Ask how the friend might feel; explain that different answers are possible.", "Invite one possible kind response, or simply listen.", "Remind the child that a trusted grown-up can help."],
    alternatives: ["The child may point to a feeling, listen, observe or skip.", "The grown-up may model a response without asking the child to disclose personal feelings."],
    safety: ["Never require personal disclosure.", "The child is not responsible for fixing another person's feelings or solving an unsafe situation."],
    reflection: ["What might someone need?", "Would you like to share an idea, or finish here?"] },
];

const ui = {
  en: { eyebrow: "BEYOND THE SCREEN", title: "Continue beyond the screen", intro: "The screen introduces an idea. The next discovery can happen together, away from the screen.", open: "See the offline idea", close: "Close guide", time: "About", grown: "For grown-ups", prep: "Before you begin", materials: "What you may need", steps: "Try these steps", alternatives: "Make it accessible", safety: "Safety and supervision", reflect: "Optional reflection", no: "No special materials needed", finish: "You can pause or finish whenever you like.", languageNote: "These are draft Indonesian translations. Native-language review is required before publication.", finishButton: "Finish for now", languageNote: "Activity titles, descriptions and instructions are currently in English. Indonesian translation and review are pending." },
  id: { eyebrow: "LEBIH DARI LAYAR", title: "Lanjutkan di luar layar", intro: "Layar memperkenalkan sebuah ide. Penemuan berikutnya bisa dilakukan bersama, jauh dari layar.", open: "Lihat kegiatan di luar layar", close: "Tutup panduan", time: "Sekitar", grown: "Untuk orang dewasa", prep: "Sebelum mulai", materials: "Yang mungkin diperlukan", steps: "Coba langkah berikut", alternatives: "Sesuaikan agar mudah diikuti", safety: "Keamanan dan pendampingan", reflect: "Refleksi opsional", no: "Tidak memerlukan bahan khusus", finish: "Anda dapat berhenti atau mengakhiri kapan saja.", languageNote: "Petunjuk kegiatan di bawah ini saat ini tersedia dalam bahasa Inggris. Terjemahan dan peninjauan bahasa Indonesia masih berlangsung.", finishButton: "Selesaikan untuk sekarang", languageNote: "Terjemahan ini masih berupa draf dan harus ditinjau oleh penutur asli sebelum diterbitkan." },
  ar: { eyebrow: "ما بعد الشاشة", title: "لنواصل التعلّم بعيداً عن الشاشة", intro: "تقدّم الشاشة الفكرة، ويمكن أن يحدث الاكتشاف التالي معاً بعيداً عنها.", open: "اعرض النشاط خارج الشاشة", close: "أغلق الدليل", time: "حوالي", grown: "للكبار", prep: "قبل البدء", materials: "ما قد تحتاج إليه", steps: "جرّب هذه الخطوات", alternatives: "طرق بديلة للمشاركة", safety: "السلامة والإشراف", reflect: "تأمل اختياري", no: "لا حاجة إلى مواد خاصة", finish: "يمكنكم التوقف أو الانتهاء في أي وقت.", languageNote: "تعليمات النشاط أدناه متاحة حالياً باللغة الإنجليزية. ترجمة اللغة العربية ومراجعتها لا تزالان قيد الإنجاز.", finishButton: "إنهاء الآن", languageNote: "هذه ترجمات عربية أولية، ويجب أن يراجعها متحدث باللغة العربية قبل النشر." }
};

export function ContinueBeyondScreen({ locale, ageBand }: { locale: Locale; ageBand: AgeBand }) {
  const [opened, setOpened] = useState<string | null>(null);
  const t = ui[locale];
  const translations = offlineGuideTranslations[locale];
  const available = guides.filter((guide) => ageBand === "2-3" ? guide.id === "sound" : ageBand === "3-4" ? ["count", "kindness"].includes(guide.id) : ageBand === "4-5" ? ["garden", "seed", "kindness"].includes(guide.id) : false);
  if (!available.length) return null;
  return (
    <section className="beyond-screen" aria-labelledby="beyond-screen-title" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <p className="eyebrow">{t.eyebrow}</p>
      <h2 id="beyond-screen-title">{t.title}</h2>
      <p className="beyond-intro">{t.intro}</p>\n      {locale !== "en" && <p className="beyond-language-note" role="note">{t.languageNote}</p>}
      <div className="beyond-cards">
        {available.map((guide) => (
          <article className="beyond-card" key={guide.id}>
            <div className="beyond-card-heading"><div><h3>{translations?.[guide.id]?.title ?? guide.title}</h3><p>{guide.age} · {t.time} {guide.minutes} min</p></div><span aria-hidden="true">↗</span></div>
            <p>{translations?.[guide.id]?.idea ?? guide.idea}</p>
            <button type="button" className="beyond-toggle" aria-expanded={opened === guide.id} aria-controls={`beyond-guide-${guide.id}`} onClick={() => setOpened(opened === guide.id ? null : guide.id)}>{opened === guide.id ? t.close : t.open}</button>
            {opened === guide.id && (
              <div className="beyond-guide" id={`beyond-guide-${guide.id}`} role="region" aria-label={`${translations?.[guide.id]?.title ?? guide.title} caregiver guide`} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
                <p className="beyond-grownup">{t.grown}</p>
                <h4>{t.prep}</h4><p>{translations?.[guide.id]?.prep ?? guide.prep}</p>
                <h4>{t.materials}</h4><p>{translations?.[guide.id]?.materials ?? guide.materials || t.no}</p>
                <h4>{t.steps}</h4><ol>{(translations?.[guide.id]?.steps ?? guide.steps).map((step) => <li key={step}>{step}</li>)}</ol>
                <h4>{t.alternatives}</h4><ul>{(translations?.[guide.id]?.alternatives ?? guide.alternatives).map((item) => <li key={item}>{item}</li>)}</ul>
                <h4>{t.safety}</h4><ul>{(translations?.[guide.id]?.safety ?? guide.safety).map((item) => <li key={item}>{item}</li>)}</ul>
                <h4>{t.reflect}</h4><ul>{(translations?.[guide.id]?.reflection ?? guide.reflection).map((item) => <li key={item}>{item}</li>)}</ul>
                <p className="beyond-finish">{t.finish}</p>\n                <button type="button" className="beyond-finish-button" onClick={() => setOpened(null)}>{t.finishButton}</button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
