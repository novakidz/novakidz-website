"use client";

import { useMemo, useState } from "react";
import type { Locale } from "../lib/i18n";
import { ActivityExplorer } from "./activity-explorer";
import { ContinueBeyondScreen } from "./continue-beyond-screen";

type Topic = "abc" | "numbers" | "colours" | "animals" | "shapes";
type LearningLocale = "en" | "ar" | "id";
type LearningAgeBand = "2-3" | "3-4" | "4-5" | "6-8" | "9-12";
type Tile = { symbol: string; label: string; detail?: string; colour?: string; shape?: string };

const topicLabels: Record<Locale, Record<Topic, string>> = {
  en: { abc: "ABC", numbers: "123", colours: "Colours", animals: "Animals", shapes: "Shapes" },
  ar: { abc: "أ ب ت", numbers: "١٢٣", colours: "الألوان", animals: "الحيوانات", shapes: "الأشكال" },
  id: { abc: "ABC", numbers: "123", colours: "Warna", animals: "Hewan", shapes: "Bentuk" },
};

const interfaceCopy: Record<Locale, {
  title: string; intro: string; language: string; choose: string; selected: string; step: string; previous: string; next: string;
  languages: Record<LearningLocale, string>; topicsLabel: string; numberLabel: string;
  ageSettings: string; ageGroup: string; ageSettingsNote: string; ageBands: Record<LearningAgeBand, string>;
  ageUnavailableTitle: string; ageUnavailable: string;
}> = {
  en: {
    title: "Learning room", intro: "Little steps, big discoveries. Choose something to explore.",
    language: "Learning language", choose: "Choose a learning topic", selected: "You explored", step: "Letter set", previous: "Previous", next: "Next",
    languages: { en: "English", ar: "العربية", id: "Bahasa Indonesia" }, topicsLabel: "Learning topics", numberLabel: "Number",
    ageSettings: "Grown-up settings", ageGroup: "Child's age group",
    ageSettingsNote: "This preview setting is not identity verification and is not saved to a child profile.",
    ageBands: { "2-3": "Ages 2–3", "3-4": "Ages 3–4", "4-5": "Ages 4–5", "6-8": "Ages 6–8", "9-12": "Ages 9–12" },
    ageUnavailableTitle: "More age groups are on the way",
    ageUnavailable: "Activities for this age group are not available yet. The current learning experience is designed for ages 2–5. Choose an age group from 2–5 to explore the available activities.",
  },
  ar: {
    title: "غرفة التعلّم", intro: "خطوات صغيرة واكتشافات كبيرة. اختر موضوعاً لاستكشافه.",
    language: "لغة التعلّم", choose: "اختر موضوعاً للتعلّم", selected: "لقد استكشفت", step: "مجموعة الحروف", previous: "السابق", next: "التالي",
    languages: { en: "English", ar: "العربية", id: "Bahasa Indonesia" }, topicsLabel: "موضوعات التعلّم", numberLabel: "العدد",
    ageSettings: "إعدادات الكبار", ageGroup: "الفئة العمرية للطفل",
    ageSettingsNote: "هذا إعداد تجريبي، وليس تحققاً من هوية الوالدين، ولا يُحفظ في ملف للطفل.",
    ageBands: { "2-3": "من ٢ إلى ٣ سنوات", "3-4": "من ٣ إلى ٤ سنوات", "4-5": "من ٤ إلى ٥ سنوات", "6-8": "من ٦ إلى ٨ سنوات", "9-12": "من ٩ إلى ١٢ سنة" },
    ageUnavailableTitle: "المزيد من الفئات العمرية قادم",
    ageUnavailable: "لا تتوفر أنشطة لهذه الفئة العمرية بعد. تجربة التعلّم الحالية مصممة للأطفال من عمر سنتين إلى خمس سنوات. اختر فئة من عمر سنتين إلى خمس سنوات لاستكشاف الأنشطة المتاحة.",
  },
  id: {
    title: "Ruang Belajar", intro: "Langkah kecil, penemuan besar. Pilih sesuatu untuk dijelajahi.",
    language: "Bahasa pembelajaran", choose: "Pilih topik belajar", selected: "Kamu menjelajahi", step: "Kelompok huruf", previous: "Sebelumnya", next: "Berikutnya",
    languages: { en: "English", ar: "العربية", id: "Bahasa Indonesia" }, topicsLabel: "Topik belajar", numberLabel: "Angka",
    ageSettings: "Pengaturan Orang Dewasa", ageGroup: "Kelompok usia anak",
    ageSettingsNote: "Pengaturan pratinjau ini bukan verifikasi identitas orang tua dan tidak disimpan ke profil anak.",
    ageBands: { "2-3": "Usia 2–3 tahun", "3-4": "Usia 3–4 tahun", "4-5": "Usia 4–5 tahun", "6-8": "Usia 6–8 tahun", "9-12": "Usia 9–12 tahun" },
    ageUnavailableTitle: "Kelompok usia lainnya sedang disiapkan",
    ageUnavailable: "Aktivitas untuk kelompok usia ini belum tersedia. Pengalaman belajar saat ini dirancang untuk anak usia 2–5 tahun. Pilih kelompok usia 2–5 tahun untuk menjelajahi aktivitas yang tersedia.",
  },
};

const letters: Record<LearningLocale, Tile[]> = {
  en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter, i) => ({
    symbol: letter,
    label: ["Apple","Ball","Cat","Dog","Elephant","Fish","Grapes","Hat","Ice cream","Juice","Key","Lion","Moon","Nose","Orange","Pizza","Queen","Rainbow","Sun","Tree","Umbrella","Violin","Whale","Xylophone","Yellow","Zebra"][i],
    detail: ["🍎","⚽","🐱","🐶","🐘","🐟","🍇","🎩","🍦","🧃","🔑","🦁","🌙","👃","🍊","🍕","👑","🌈","☀️","🌳","☂️","🎻","🐳","🎶","💛","🦓"][i],
  })),
  ar: "أبتثجحخدذرزسشصضطظعغفقكلمنهوي".split("").map((letter, i) => ({
    symbol: letter,
    label: ["أرنب","بطة","تفاحة","ثعلب","جمل","حصان","خروف","دب","ذرة","رسم","زرافة","سمكة","شمس","صاروخ","ضفدع","طائرة","ظرف","عنب","غيمة","فيل","قمر","كتاب","ليمون","موز","نجمة","هدية","وردة","يد"][i],
    detail: ["🐰","🦆","🍎","🦊","🐫","🐴","🐑","🐻","🌽","🎨","🦒","🐟","☀️","🚀","🐸","✈️","✉️","🍇","☁️","🐘","🌙","📖","🍋","🍌","⭐","🎁","🌹","✋"][i],
  })),
  id: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter, i) => ({
    symbol: letter,
    label: ["Apel","Bola","Cabai","Domba","Es krim","Foto","Gajah","Harimau","Ikan","Jeruk","Kucing","Lebah","Mobil","Nanas","Orangutan","Payung","Quokka","Rusa","Singa","Topi","Ular","Vas","Wortel","Xilofon","Yoghurt","Zebra"][i],
    detail: ["🍎","⚽","🌶️","🐑","🍦","📷","🐘","🐯","🐟","🍊","🐱","🐝","🚗","🍍","🦧","☂️","🦘","🦌","🦁","🎩","🐍","🏺","🥕","🎶","🥛","🦓"][i],
  })),
};

const numberWords: Record<LearningLocale, string[]> = {
  en: ["One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"],
  ar: ["واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة","عشرة"],
  id: ["Satu","Dua","Tiga","Empat","Lima","Enam","Tujuh","Delapan","Sembilan","Sepuluh"],
};
const numberSymbols: Record<LearningLocale, string[]> = {
  en: ["1","2","3","4","5","6","7","8","9","10"],
  ar: ["١","٢","٣","٤","٥","٦","٧","٨","٩","١٠"],
  id: ["1","2","3","4","5","6","7","8","9","10"],
};
const colourNames: Record<LearningLocale, string[]> = {
  en: ["Red","Orange","Yellow","Green","Blue","Purple","Pink","Brown"],
  ar: ["أحمر","برتقالي","أصفر","أخضر","أزرق","بنفسجي","وردي","بني"],
  id: ["Merah","Oranye","Kuning","Hijau","Biru","Ungu","Merah muda","Cokelat"],
};
const colourValues = ["#c51f32","#ff7a00","#ffc400","#4f9d45","#1689cf","#7a4fd0","#ed6a9b","#8b5a2b"];
const animals: Record<LearningLocale, Tile[]> = {
  en: ["Dog","Cat","Cow","Pig","Duck","Lion","Elephant","Monkey","Fish","Frog","Horse","Sheep"].map((label,i)=>({symbol:["🐶","🐱","🐮","🐷","🦆","🦁","🐘","🐵","🐟","🐸","🐴","🐑"][i],label,detail:["Woof!","Meow!","Moo!","Oink!","Quack!","Roar!","Toot!","Ooh ooh!","Blub!","Ribbit!","Neigh!","Baa!"][i]})),
  ar: ["كلب","قطة","بقرة","خنزير","بطة","أسد","فيل","قرد","سمكة","ضفدع","حصان","خروف"].map((label,i)=>({symbol:["🐶","🐱","🐮","🐷","🦆","🦁","🐘","🐵","🐟","🐸","🐴","🐑"][i],label})),
  id: ["Anjing","Kucing","Sapi","Babi","Bebek","Singa","Gajah","Monyet","Ikan","Katak","Kuda","Domba"].map((label,i)=>({symbol:["🐶","🐱","🐮","🐷","🦆","🦁","🐘","🐵","🐟","🐸","🐴","🐑"][i],label})),
};
const shapes: Record<LearningLocale, string[]> = {
  en: ["Circle","Square","Triangle","Rectangle","Star","Heart","Diamond","Oval"],
  ar: ["دائرة","مربع","مثلث","مستطيل","نجمة","قلب","معيّن","بيضاوي"],
  id: ["Lingkaran","Persegi","Segitiga","Persegi panjang","Bintang","Hati","Belah ketupat","Oval"],
};
const shapeKinds = ["circle","square","triangle","rectangle","star","heart","diamond","oval"];

function getTiles(topic: Topic, locale: LearningLocale): Tile[] {
  if (topic === "abc") return letters[locale];
  if (topic === "numbers") return numberWords[locale].map((label,i)=>({symbol:numberSymbols[locale][i],label,detail:"⭐".repeat(i+1)}));
  if (topic === "colours") return colourNames[locale].map((label,i)=>({symbol:"",label,colour:colourValues[i]}));
  if (topic === "animals") return animals[locale];
  return shapes[locale].map((label,i)=>({symbol:"",label,shape:shapeKinds[i]}));
}

export function LearningRoom({ locale }: { locale: Locale }) {
  const [topic, setTopic] = useState<Topic>("abc");
  const [learningLocale, setLearningLocale] = useState<LearningLocale>(locale);
  const [selected, setSelected] = useState<string | null>(null);
  const [letterStep, setLetterStep] = useState(0);
  const [ageBand, setAgeBand] = useState<LearningAgeBand>("4-5");
  const copy = interfaceCopy[locale];
  const allTiles = useMemo(() => getTiles(topic, learningLocale), [topic, learningLocale]);
  const ageTiles = useMemo(() => {
    // Keep the age progression visible at a glance: fewer, simpler choices for
    // ages 2–3; a moderate set for 3–4; the full set for 4–5.
    if (ageBand === "2-3") return allTiles.slice(0, topic === "abc" ? 3 : topic === "numbers" ? 3 : topic === "colours" ? 3 : topic === "animals" ? 4 : 3);
    if (ageBand === "3-4") return allTiles.slice(0, topic === "abc" ? 6 : topic === "numbers" ? 5 : topic === "colours" ? 5 : topic === "animals" ? 8 : 5);
    return allTiles;
  }, [allTiles, ageBand, topic]);
  const lettersPerStep = 6;
  const totalLetterSteps = Math.ceil(ageTiles.length / lettersPerStep);
  const tiles = topic === "abc" ? ageTiles.slice(letterStep * lettersPerStep, (letterStep + 1) * lettersPerStep) : ageTiles;
  const ageBandSupported = ageBand === "2-3" || ageBand === "3-4" || ageBand === "4-5";

  function changeTopic(next: Topic) {
    setTopic(next);
    setSelected(null);
    setLetterStep(0);
  }

  function changeAgeBand(next: LearningAgeBand) {
    setAgeBand(next);
    setSelected(null);
    setLetterStep(0);
  }

  return (
    <>
    <section className="learning-room" aria-labelledby="learning-room-title">
      <div className="learning-room-heading">
        <div>
          <p className="eyebrow">PLAY · EXPLORE · GROW</p>
          <h2 id="learning-room-title">{copy.title}</h2>
          <p className="learning-room-intro">{copy.intro}</p>
        </div>
        <label className="learning-language-control">
          <span>{copy.language}</span>
          <select value={learningLocale} onChange={(event) => { setLearningLocale(event.target.value as LearningLocale); setSelected(null); setLetterStep(0); }}>
            {(["en","ar","id"] as const).map((item)=><option key={item} value={item}>{copy.languages[item]}</option>)}
          </select>
        </label>
      </div>
      <details className="age-settings">
        <summary><span>{copy.ageSettings}</span><strong>{copy.ageBands[ageBand]}</strong></summary>
        <div className="age-settings-panel">
          <label>
            <span>{copy.ageGroup}</span>
            <select value={ageBand} onChange={(event) => changeAgeBand(event.target.value as LearningAgeBand)}>
              {(["2-3", "3-4", "4-5", "6-8", "9-12"] as const).map((item)=><option key={item} value={item}>{copy.ageBands[item]}</option>)}
            </select>
          </label>
          <p>{copy.ageSettingsNote}</p>
        </div>
      </details>
      {ageBandSupported ? (
        <>
          <div className="learning-tabs" role="tablist" aria-label={copy.topicsLabel}>
            {(["abc","numbers","colours","animals","shapes"] as const).map((item)=>(
              <button key={item} type="button" role="tab" id={`learning-tab-${item}`} aria-selected={topic===item} aria-controls="learning-tiles" tabIndex={topic===item?0:-1} onClick={()=>changeTopic(item)} onKeyDown={(event)=>{ if (!["ArrowRight","ArrowLeft","Home","End"].includes(event.key)) return; event.preventDefault(); const tabs=Array.from(event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? []); const current=tabs.indexOf(event.currentTarget); const rtl=locale==="ar"; const next=event.key==="Home"?0:event.key==="End"?tabs.length-1:(current+(event.key===(rtl?"ArrowLeft":"ArrowRight")?1:-1)+tabs.length)%tabs.length; tabs[next]?.focus(); tabs[next]?.click(); }}>
                {topicLabels[locale][item]}
              </button>
            ))}
          </div>
          {topic === "abc" && <div className="letter-stepper" aria-label={copy.step}>
            <span className="letter-step-count">{copy.step} {letterStep + 1} / {totalLetterSteps}</span>
            <div className="letter-step-actions">
              <button type="button" className="letter-step-button" onClick={() => { setLetterStep((step) => Math.max(0, step - 1)); setSelected(null); }} disabled={letterStep === 0}>{copy.previous}</button>
              <button type="button" className="letter-step-button" onClick={() => { setLetterStep((step) => Math.min(totalLetterSteps - 1, step + 1)); setSelected(null); }} disabled={letterStep === totalLetterSteps - 1}>{copy.next}</button>
            </div>
          </div>}
          <div className="learning-selection" aria-live="polite" aria-atomic="true">
            {selected ? <>{copy.selected}: <strong>{selected}</strong> ✨</> : copy.choose}
          </div>
          <div id="learning-tiles" className="learning-tiles" role="tabpanel" aria-labelledby={`learning-tab-${topic}`} lang={learningLocale} dir={learningLocale==="ar"?"rtl":"ltr"}>
            {tiles.map((tile,index)=>(
              <button className={`learning-tile${selected===tile.label?" is-selected":""}`} type="button" key={`${topic}-${index}`} aria-pressed={selected===tile.label} onClick={()=>setSelected(tile.label)}>
                {topic==="colours" ? <span className="learning-colour" style={{backgroundColor:tile.colour}} aria-hidden="true"/> :
                 topic==="shapes" ? <span className={`learning-shape ${tile.shape}`} aria-hidden="true"/> :
                 <span className={`learning-symbol${topic==="abc"?" is-letter":""}`} aria-hidden="true">{tile.symbol}</span>}
                <span className="learning-tile-label">{tile.label}</span>
                {topic === "numbers" ? <span className="learning-number-count" role="img" aria-label={`${copy.numberLabel} ${numberSymbols[learningLocale][index]}`}>{Array.from({length:index + 1},(_,dot)=><i key={dot}/>)}</span> : tile.detail && <span className="learning-tile-detail">{tile.detail}</span>}
              </button>
            ))}
          </div>
          <ActivityExplorer locale={learningLocale} ageBand={ageBand} />
          <ContinueBeyondScreen locale={learningLocale} ageBand={ageBand === "2-3" || ageBand === "3-4" || ageBand === "4-5" ? ageBand : "4-5"} />
        </>
      ) : (
        <div className="age-unavailable" role="status">
          <h3>{copy.ageUnavailableTitle}</h3>
          <p>{copy.ageUnavailable}</p>
        </div>
      )}
    </section>
    </>
  );
}
