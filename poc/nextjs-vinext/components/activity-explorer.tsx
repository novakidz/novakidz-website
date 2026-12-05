"use client";

import { useState } from "react";
import type { Locale } from "../lib/i18n";

const copy = {
  en: { heading:"Try a little activity", intro:"Choose one to explore. There are no scores and no rush.", choose:"Explore", sound:"Picture match", soundPrompt:"Which picture shows a bird?", bird:"Bird", cat:"Cat", count:"Count the fruit", countPrompt:"How many apples can you count?", garden:"Imagine a garden", gardenPrompt:"Choose something to add to your garden.", flower:"Flower", tree:"Tree", sun:"Sun", video:"From seed to plant", videoPrompt:"A short learning-video concept, followed by a real observation.", videoNote:"Video preview is not available yet. Explore the picture sequence with a grown-up.",sequenceLabel:"A seed, a sprout and a grown plant.", kindness:"A kindness moment", kindnessPrompt:"A friend dropped their blocks. What could you do?", help:"Help pick them up", laugh:"Laugh at them", success:"Lovely exploring!", tryAgain:"Let's try once more.", reset:"Start this activity again", kindnessHint:"You could help pick them up, or ask your friend what they need.", complete:"You did it together!", correct:"That’s right!", countHint:"Let’s count the apples together, one by one." },
  id: { heading:"Coba aktivitas kecil", intro:"Pilih satu untuk dijelajahi. Tidak ada nilai dan tidak perlu terburu-buru.", choose:"Jelajahi", sound:"Cocokkan gambar", soundPrompt:"Gambar mana yang menunjukkan burung?", bird:"Burung", cat:"Kucing", count:"Hitung buah", countPrompt:"Ada berapa apel yang bisa kamu hitung?", garden:"Bayangkan taman", gardenPrompt:"Pilih sesuatu untuk ditambahkan ke tamanmu.", flower:"Bunga", tree:"Pohon", sun:"Matahari", video:"Dari biji menjadi tanaman", videoPrompt:"Konsep video belajar singkat, dilanjutkan dengan pengamatan nyata.", videoNote:"Pratinjau video belum tersedia. Amati urutan gambar bersama orang dewasa.",sequenceLabel:"Biji, tunas, dan tanaman dewasa.", kindness:"Saatnya berbuat baik", kindnessPrompt:"Temanmu menjatuhkan baloknya. Apa yang bisa kamu lakukan?", help:"Membantu mengambilnya", laugh:"Menertawakannya", success:"Asyik sekali menjelajah!", tryAgain:"Ayo coba sekali lagi.", reset:"Ulangi aktivitas ini", kindnessHint:"Kamu bisa membantu mengambil baloknya atau bertanya apa yang dibutuhkan temanmu.", complete:"Kalian berhasil bersama!", correct:"Benar sekali!", countHint:"Ayo hitung apel bersama, satu per satu." },
  ar: { heading:"جرّب نشاطاً صغيراً", intro:"اختر نشاطاً للاستكشاف. لا توجد درجات ولا داعي للعجلة.", choose:"استكشف", sound:"مطابقة الصور", soundPrompt:"أي صورة تُظهر طائراً؟", bird:"طائر", cat:"قطة", count:"عدّ الفاكهة", countPrompt:"كم تفاحة تستطيع أن تعدّ؟", garden:"تخيّل حديقة", gardenPrompt:"اختر شيئاً لتضيفه إلى حديقتك.", flower:"زهرة", tree:"شجرة", sun:"شمس", video:"من بذرة إلى نبتة", videoPrompt:"فكرة فيديو تعليمي قصير يتبعها استكشاف واقعي.", videoNote:"معاينة الفيديو غير متاحة بعد. استكشف الصور مع شخص بالغ.",sequenceLabel:"بذرة وبرعم ونبتة مكتملة النمو.", kindness:"لحظة لطف", kindnessPrompt:"أسقط صديقك مكعباته. ماذا يمكنك أن تفعل؟", help:"ساعده في جمعها", laugh:"اضحك عليه", success:"أحسنت الاستكشاف!", tryAgain:"لنجرب مرة أخرى.", reset:"أعد هذا النشاط", kindnessHint:"يمكنك مساعدته في جمع المكعبات أو سؤاله عمّا يحتاج إليه.", complete:"لقد أنجزتما ذلك معاً!", correct:"إجابة صحيحة!", countHint:"لنعدّ التفاحات معاً، واحدة تلو الأخرى." }
} as const;

type Activity = "sound" | "count" | "garden" | "video" | "kindness";

export function ActivityExplorer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [activity, setActivity] = useState<Activity>("sound");
  const [answer, setAnswer] = useState<string | null>(null);
  const [garden, setGarden] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  function chooseActivity(next: Activity) { setActivity(next); setAnswer(null); setGarden([]); setFinished(false); }
  function respond(value: string) { setAnswer(value); setFinished(true); }
  return <section className="activity-explorer" aria-labelledby="activity-explorer-title" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <div className="activity-heading"><div><p className="eyebrow">LEARN BY DOING</p><h2 id="activity-explorer-title">{t.heading}</h2><p>{t.intro}</p></div></div>
    <div className="activity-picker" role="group" aria-label={t.choose}>
      {(["sound","count","garden","video","kindness"] as const).map((item)=><button key={item} type="button" aria-pressed={activity===item} onClick={()=>chooseActivity(item)}>{t[item]}</button>)}
    </div>
    <div className="activity-stage">
      {activity==="sound" && <><h3>{t.sound}</h3><p>{t.soundPrompt}</p><div className="activity-choices"><button onClick={()=>respond("bird")} aria-pressed={answer==="bird"}>🐦 {t.bird}</button><button onClick={()=>respond("cat")} aria-pressed={answer==="cat"}>🐱 {t.cat}</button></div>{finished && <p role="status">{answer==="bird"?t.success:t.tryAgain}</p>}</>}
      {activity==="count" && <><h3>{t.count}</h3><p>{t.countPrompt}</p><div className="activity-choices">{[2,3,4].map(n=><button key={n} onClick={()=>respond(String(n))} aria-pressed={answer===String(n)}>{Array.from({length:n},(_,i)=><span key={i}>🍎</span>)}<strong>{n}</strong></button>)}</div>{finished && <p role="status">{answer==="3"?t.correct:t.countHint}</p>}</>}
      {activity==="garden" && <><h3>{t.garden}</h3><p>{t.gardenPrompt}</p><div className="activity-choices">{(["flower","tree","sun"] as const).map((item,i)=><button key={item} aria-pressed={garden.includes(item)} onClick={()=>setGarden(current=>current.includes(item)?current.filter(x=>x!==item):[...current,item])}>{["🌼","🌳","☀️"][i]} {t[item]}</button>)}</div>{garden.length >  0 && <p className="garden-result" aria-live="polite">{garden.map(item=>({flower:"🌼",tree:"🌳",sun:"☀️"}[item])).join(" ")}　{t.success}</p>}</>}
      {activity==="video" && <><h3>{t.video}</h3><p>{t.videoPrompt}</p><div className="video-placeholder" role="img" aria-label={t.sequenceLabel}>🌱　🌿　🌳</div><p>{t.videoNote}</p></>}
      {activity==="kindness" && <><h3>{t.kindness}</h3><p>{t.kindnessPrompt}</p><div className="activity-choices"><button onClick={()=>respond("help")} aria-pressed={answer==="help"}>🤝 {t.help}</button><button onClick={()=>respond("laugh")} aria-pressed={answer==="laugh"}>😕 {t.laugh}</button></div>{finished && <p role="status">{answer==="help"?t.success:t.kindnessHint}</p>}</>}
      <button className="activity-reset" type="button" onClick={()=>chooseActivity(activity)}>{t.reset}</button>
    </div>
  </section>;
}
