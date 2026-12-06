"use client";

import { useEffect, useState } from "react";
import type { Locale } from "../lib/i18n";

type AgeBand = "2-3" | "3-4" | "4-5" | "6-8" | "9-12";
type Activity = "sound" | "count" | "garden" | "video" | "kindness";
type GardenChoice = "flower" | "tree" | "sun";

const copy = {
  en: {
    heading: "Try a little activity", intro: "Choose one to explore. There are no scores and no rush.", choose: "Explore",
    ageGuidance: { "2-3": "Short, simple choices. Explore together with a grown-up.", "3-4": "Try simple choices, naming and supported counting.", "4-5": "Explore more varied choices, simple reasoning and open-ended ideas.", "6-8": "", "9-12": "" },
    sound: "Picture match", soundPrompt: "Which picture shows a bird?", bird: "Bird", cat: "Cat",
    count: "Count the fruit", countPrompt: { "2-3": "Find the group with 2 apples.", "3-4": "Find the group with 3 apples.", "4-5": "Find the group with 4 apples.", "6-8": "", "9-12": "" },
    garden: "Imagine a garden", gardenPrompt: "Choose something to add to your garden.", flower: "Flower", tree: "Tree", sun: "Sun",
    video: "From seed to plant", videoPrompt: "A short learning-video concept, followed by a real observation.",
    videoNote: "Video preview is not available yet. Explore the picture sequence with a grown-up.", sequenceLabel: "A seed, a sprout and a grown plant.",
    kindness: "A kindness moment", kindnessPrompt: "A friend dropped their blocks. What could you do?",
    help: "Help pick them up", ask: "Ask what they need", unsure: "I'm not sure",
    success: "Lovely exploring!", pictureHint: "Let's look at both pictures together.",
    countHint: "Let's count the apples together, one by one.", kindnessHelp: "That is a caring idea. You can help together.",
    kindnessAsk: "Asking what your friend needs is a thoughtful way to start.",
    kindnessUnsure: "That's okay. You can take your time, listen, or ask a grown-up for help.",
    reset: "Start this activity again"
  },
  id: {
    heading: "Coba aktivitas kecil", intro: "Pilih satu untuk dijelajahi. Tidak ada nilai dan tidak perlu terburu-buru.", choose: "Jelajahi",
    ageGuidance: { "2-3": "Pilihan singkat dan sederhana. Jelajahi bersama orang dewasa.", "3-4": "Coba pilihan sederhana, menyebut nama benda, dan berhitung dengan pendampingan.", "4-5": "Jelajahi pilihan yang lebih beragam, penalaran sederhana, dan ide terbuka.", "6-8": "", "9-12": "" },
    sound: "Cocokkan gambar", soundPrompt: "Gambar mana yang menunjukkan burung?", bird: "Burung", cat: "Kucing",
    count: "Hitung buah", countPrompt: { "2-3": "Temukan kelompok yang berisi 2 apel.", "3-4": "Temukan kelompok yang berisi 3 apel.", "4-5": "Temukan kelompok yang berisi 4 apel.", "6-8": "", "9-12": "" },
    garden: "Bayangkan taman", gardenPrompt: "Pilih sesuatu untuk ditambahkan ke tamanmu.", flower: "Bunga", tree: "Pohon", sun: "Matahari",
    video: "Dari biji menjadi tanaman", videoPrompt: "Konsep video belajar singkat, dilanjutkan dengan pengamatan nyata.",
    videoNote: "Pratinjau video belum tersedia. Amati urutan gambar bersama orang dewasa.", sequenceLabel: "Biji, tunas, dan tanaman dewasa.",
    kindness: "Saatnya berbuat baik", kindnessPrompt: "Temanmu menjatuhkan baloknya. Apa yang bisa kamu lakukan?",
    help: "Membantu mengambilnya", ask: "Tanyakan apa yang dibutuhkan", unsure: "Aku belum tahu",
    success: "Asyik sekali menjelajah!", pictureHint: "Ayo lihat kedua gambar bersama.",
    countHint: "Ayo hitung apel bersama, satu per satu.", kindnessHelp: "Itu ide yang penuh perhatian. Kalian bisa membantu bersama.",
    kindnessAsk: "Menanyakan kebutuhan teman adalah awal yang baik.",
    kindnessUnsure: "Tidak apa-apa. Kamu boleh menunggu, mendengarkan, atau meminta bantuan orang dewasa.",
    reset: "Ulangi aktivitas ini"
  },
  ar: {
    heading: "جرّب نشاطاً صغيراً", intro: "اختر نشاطاً للاستكشاف. لا توجد درجات ولا داعي للعجلة.", choose: "استكشف",
    ageGuidance: { "2-3": "خيارات قصيرة وبسيطة. استكشف مع شخص بالغ.", "3-4": "جرّب خيارات بسيطة وتسمية الأشياء والعدّ بمساعدة شخص بالغ.", "4-5": "استكشف خيارات أكثر تنوعاً وتفكيراً بسيطاً وأفكاراً مفتوحة.", "6-8": "", "9-12": "" },
    sound: "مطابقة الصور", soundPrompt: "أي صورة تُظهر طائراً؟", bird: "طائر", cat: "قطة",
    count: "عدّ الفاكهة", countPrompt: { "2-3": "اختر المجموعة التي تضم تفاحتين.", "3-4": "اختر المجموعة التي تضم ثلاث تفاحات.", "4-5": "اختر المجموعة التي تضم أربع تفاحات.", "6-8": "", "9-12": "" },
    garden: "تخيّل حديقة", gardenPrompt: "اختر شيئاً لتضيفه إلى حديقتك.", flower: "زهرة", tree: "شجرة", sun: "شمس",
    video: "من بذرة إلى نبتة", videoPrompt: "فكرة فيديو تعليمي قصير يتبعها استكشاف واقعي.",
    videoNote: "معاينة الفيديو غير متاحة بعد. استكشف الصور مع شخص بالغ.", sequenceLabel: "بذرة وبرعم ونبتة مكتملة النمو.",
    kindness: "لحظة لطف", kindnessPrompt: "أسقط صديقك مكعباته. ماذا يمكنك أن تفعل؟",
    help: "ساعده في جمعها", ask: "اسأله عمّا يحتاج إليه", unsure: "لست متأكداً",
    success: "أحسنت الاستكشاف!", pictureHint: "لننظر إلى الصورتين معاً.",
    countHint: "لنعدّ التفاحات معاً، واحدة تلو الأخرى.", kindnessHelp: "هذه فكرة لطيفة. يمكنكما المساعدة معاً.",
    kindnessAsk: "سؤاله عمّا يحتاج إليه بداية طيبة.",
    kindnessUnsure: "لا بأس. يمكنك الانتظار أو الاستماع أو طلب المساعدة من شخص بالغ.",
    reset: "أعد هذا النشاط"
  }
} as const;

export function ActivityExplorer({ locale, ageBand }: { locale: Locale; ageBand: AgeBand }) {
  const t = copy[locale];
  const [activity, setActivity] = useState<Activity>("sound");
  const [answer, setAnswer] = useState<string | null>(null);
  const [garden, setGarden] = useState<GardenChoice[]>([]);
  const [finished, setFinished] = useState(false);
  useEffect(() => { setActivity("sound"); setAnswer(null); setGarden([]); setFinished(false); }, [ageBand]);
  const activityOptions: Activity[] = ageBand === "2-3"
    ? ["sound", "count", "garden"]
    : ageBand === "3-4"
      ? ["sound", "count", "garden", "video"]
      : ["sound", "count", "garden", "video", "kindness"];
  const visibleActivity = activityOptions.includes(activity) ? activity : "sound";
  function chooseActivity(next: Activity) { setActivity(next); setAnswer(null); setGarden([]); setFinished(false); }
  function respond(value: string) { setAnswer(value); setFinished(true); }
  const countOptions = ageBand === "2-3" ? [1, 2, 3] : ageBand === "3-4" ? [1, 2, 3, 4] : [2, 3, 4, 5];
  const countTarget = ageBand === "2-3" ? 2 : ageBand === "3-4" ? 3 : 4;

  return <section className="activity-explorer" aria-labelledby="activity-explorer-title" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <div className="activity-heading"><div><p className="eyebrow">LEARN BY DOING</p><h2 id="activity-explorer-title">{t.heading}</h2><p>{t.intro}</p><p className="age-guidance">{t.ageGuidance[ageBand]}</p></div></div>
    <div className="activity-picker" role="group" aria-label={t.choose}>
      {activityOptions.map((item)=><button key={item} type="button" aria-pressed={visibleActivity===item} onClick={()=>chooseActivity(item)}>{t[item]}</button>)}
    </div>
    <div className="activity-stage">
      {visibleActivity==="sound" && <><h3>{t.sound}</h3><p>{t.soundPrompt}</p><div className="activity-choices" role="group" aria-label={t.soundPrompt}><button onClick={()=>respond("bird")} aria-pressed={answer==="bird"}>🐦 {t.bird}</button><button onClick={()=>respond("cat")} aria-pressed={answer==="cat"}>🐱 {t.cat}</button></div>{finished && <p role="status">{answer==="bird"?t.success:t.pictureHint}</p>}</>}
      {visibleActivity==="count" && <><h3>{t.count}</h3><p>{t.countPrompt[ageBand]}</p><div className="activity-choices" role="group" aria-label={t.countPrompt[ageBand]}>{countOptions.map(n=><button key={n} onClick={()=>respond(String(n))} aria-pressed={answer===String(n)}>{Array.from({length:n},(_,i)=><span key={i}>🍎</span>)}<strong>{n}</strong></button>)}</div>{finished && <p role="status">{answer===String(countTarget)?t.success:t.countHint}</p>}</>}
      {visibleActivity==="garden" && <><h3>{t.garden}</h3><p>{t.gardenPrompt}</p><div className="activity-choices" role="group" aria-label={t.gardenPrompt}>{(["flower","tree","sun"] as const).map((item,i)=><button key={item} aria-pressed={garden.includes(item)} onClick={()=>setGarden(current=>current.includes(item)?current.filter(x=>x!==item):[...current,item])}>{["🌼","🌳","☀️"][i]} {t[item]}</button>)}</div>{garden.length > 0 && <p className="garden-result" role="status">{garden.map(item=>t[item]).join(", ")} — {t.success}</p>}</>}
      {visibleActivity==="video" && <><h3>{t.video}</h3><p>{t.videoPrompt}</p><div className="video-placeholder" role="img" aria-label={t.sequenceLabel}>🌱　🌿　🌳</div><p>{t.videoNote}</p></>}
      {visibleActivity==="kindness" && <><h3>{t.kindness}</h3><p>{t.kindnessPrompt}</p><div className="activity-choices" role="group" aria-label={t.kindnessPrompt}><button onClick={()=>respond("help")} aria-pressed={answer==="help"}>🤝 {t.help}</button><button onClick={()=>respond("ask")} aria-pressed={answer==="ask"}>💬 {t.ask}</button><button onClick={()=>respond("unsure")} aria-pressed={answer==="unsure"}>🌱 {t.unsure}</button></div>{finished && <p role="status">{answer==="help"?t.kindnessHelp:answer==="ask"?t.kindnessAsk:t.kindnessUnsure}</p>}</>}
      <button className="activity-reset" type="button" onClick={()=>chooseActivity(visibleActivity)}>{t.reset}</button>
    </div>
  </section>;
}
