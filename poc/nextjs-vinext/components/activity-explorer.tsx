"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "../lib/i18n";
import type { AgeBand } from "../lib/learning-catalogue";
import { isMuted, playBirdChirp, setMuted, speak, speakThen, stopSpeech } from "../lib/narration";

type Activity = "sound" | "count" | "garden" | "seed" | "kindness";
type GardenChoice = "flower" | "tree" | "sun" | "butterfly";
type Feeling = "sad" | "surprised" | "frustrated" | "unsure";

const copy = {
  en: {
    eyebrow: "LEARN BY DOING",
    heading: "Little discoveries",
    intro: "Explore together. There are no scores, no rush and no need to finish.",
    choose: "Choose an activity",
    ageGuidance: {
      "2-3": "One short listening-and-language activity, with a grown-up nearby.",
      "3-4": "Practise counting and explore caring choices together.",
      "4-5": "Create, notice changes and explore different points of view."
    },
    activities: {
      sound: "The Little Sound Hunt",
      count: "Count the Fruit",
      garden: "Imagine a Garden",
      seed: "From Seed to Plant",
      kindness: "A Kindness Moment"
    },
    sound: {
      prompt: "A grown-up can gently make a bird sound or say “tweet-tweet”. Which picture might match?",
      nonAudio: "Prefer a quiet activity? A grown-up can name the picture instead. This explores words, not sound listening.",
      bird: "Bird",
      cat: "Cat",
      match: "You found the bird. Would you like to hear the sound again?",
      retry: "Let's listen or make the sound together once more. There is no rush.",
      noRecording: "Sounds are made by your grown-up. Nothing is recorded or uploaded."
    },
    count: {
      prompt: "Touch each apple once while counting together.",
      apple: "Apple",
      counted: "Apples counted",
      question: "How many apples did we count?",
      answers: ["2", "3", "4"],
      done: "We counted three apples together!",
      again: "Let's touch each apple once and count together again.",
      retryAction: "Count the apples again",
      helper: "A grown-up can point to each apple or count aloud with you."
    },
    garden: {
      prompt: "What might you like in your garden? Choose as many as you like, or just look.",
      flower: "Flower",
      tree: "Tree",
      sun: "Sun",
      butterfly: "Butterfly",
      empty: "Your garden can be anything you imagine.",
      selected: "In your garden",
      invitation: "Would you like to add another idea or finish here?",
      offline: "You can also draw or imagine your garden on paper with a grown-up.",
      privacy: "Your choices stay in this activity and are not saved, uploaded or shared."
    },
    seed: {
      intro: "Explore a simple picture sequence. A seed can begin to grow when it has water, air and suitable warmth.",
      steps: [
        { title: "A seed", text: "A seed contains the beginning of a new plant." },
        { title: "A root begins", text: "As the seed starts to grow, a small root can appear first." },
        { title: "A shoot appears", text: "A young shoot grows upward towards the light." },
        { title: "A young plant", text: "Leaves grow as the young plant develops." }
      ],
      previous: "Previous picture",
      next: "Next picture",
      step: "Picture",
      observe: "What looks different in these pictures?",
      adult: "Look at pictures or observe a plant with a grown-up. Do not handle loose seeds or small parts.",
      note: "This is a still-picture activity, not a video. Watching or pointing shows noticing; it does not prove that a child understands why a plant grows."
    },
    kindness: {
      scenario: "Talk together with a grown-up: some blocks have fallen over while a friend was building.",
      feelingsPrompt: "How might the friend feel? There can be more than one answer.",
      feelings: {
        sad: "Sad",
        surprised: "Surprised",
        frustrated: "Frustrated",
        unsure: "Not sure"
      },
      feelingsNote: "Different feelings are possible. You can choose more than one, or none.",
      actionPrompt: "What could someone do? You do not have to fix the problem.",
      actions: {
        ask: "Ask if they would like help",
        adult: "Ask a trusted grown-up for help",
        wait: "Wait nearby or give them space",
        unsure: "I'm not sure"
      },
      actionNote: "That is one possibility. A trusted grown-up can help too. It is always okay to pause or not answer.",
      reset: "Start this activity again"
    },
    common: {
      reset: "Start again",
      status: "Your choice"
    },
    child: {
      soundPrompt: "Which one says tweet-tweet?",
      countPrompt: "Let's count the apples together!",
      gardenPrompt: "What will you put in your garden?",
      seedPrompt: "Let's see how a seed grows.",
      kindnessPrompt: "Oh no! The blocks fell down. How might your friend feel?",
      numbers: ["one", "two", "three", "four"],
      hearAgain: "Hear it again",
      voiceOn: "Voice on",
      voiceOff: "Voice off",
      grownUps: "For grown-ups"
    }
  },
  id: {
    eyebrow: "BELAJAR SAMBIL BERMAIN",
    heading: "Penemuan kecil",
    intro: "Jelajahi bersama. Tidak ada nilai, tidak perlu terburu-buru, dan tidak harus selesai.",
    choose: "Pilih aktivitas",
    ageGuidance: {
      "2-3": "Satu aktivitas singkat tentang bunyi dan bahasa, dengan pendampingan orang dewasa.",
      "3-4": "Berlatih berhitung dan menjelajahi pilihan peduli bersama.",
      "4-5": "Berkreasi, mengamati perubahan, dan memahami berbagai sudut pandang."
    },
    activities: {
      sound: "Berburu Bunyi Kecil",
      count: "Menghitung Buah",
      garden: "Bayangkan Taman",
      seed: "Dari Biji Menjadi Tanaman",
      kindness: "Momen Kebaikan"
    },
    sound: {
      prompt: "Orang dewasa dapat menirukan suara burung dengan lembut atau berkata “cit-cit”. Gambar mana yang cocok?",
      nonAudio: "Ingin aktivitas yang tenang? Orang dewasa dapat menyebutkan nama gambar. Ini melatih kosakata, bukan mendengarkan bunyi.",
      bird: "Burung",
      cat: "Kucing",
      match: "Kamu menemukan burung. Mau mendengar atau menirukan bunyinya lagi?",
      retry: "Ayo dengarkan atau tirukan bunyinya bersama sekali lagi. Tidak perlu terburu-buru.",
      noRecording: "Bunyi dibuat oleh orang dewasa. Tidak ada suara yang direkam atau diunggah."
    },
    count: {
      prompt: "Sentuh setiap apel satu kali sambil berhitung bersama.",
      apple: "Apel",
      counted: "Apel yang dihitung",
      question: "Ada berapa apel yang kita hitung?",
      answers: ["2", "3", "4"],
      done: "Kita menghitung tiga apel bersama!",
      again: "Ayo sentuh setiap apel satu kali dan berhitung bersama lagi.",
      retryAction: "Ayo hitung apel lagi",
      helper: "Orang dewasa dapat menunjuk setiap apel atau berhitung bersama dengan suara."
    },
    garden: {
      prompt: "Apa yang ingin kamu lihat di tamanmu? Pilih sebanyak yang kamu suka, atau cukup melihat.",
      flower: "Bunga",
      tree: "Pohon",
      sun: "Matahari",
      butterfly: "Kupu-kupu",
      empty: "Tamanmu boleh menjadi apa saja yang kamu bayangkan.",
      selected: "Di tamanmu",
      invitation: "Mau menambahkan ide lain atau selesai sampai di sini?",
      offline: "Kamu juga bisa menggambar atau membayangkan tamanmu di kertas bersama orang dewasa.",
      privacy: "Pilihanmu hanya ada di aktivitas ini dan tidak disimpan, diunggah, atau dibagikan."
    },
    seed: {
      intro: "Jelajahi urutan gambar sederhana. Biji dapat mulai tumbuh jika mendapat air, udara, dan kehangatan yang sesuai.",
      steps: [
        { title: "Sebuah biji", text: "Di dalam biji terdapat awal dari tanaman baru." },
        { title: "Akar mulai tumbuh", text: "Saat biji mulai tumbuh, akar kecil dapat muncul lebih dahulu." },
        { title: "Tunas muncul", text: "Tunas muda tumbuh ke atas menuju cahaya." },
        { title: "Tanaman muda", text: "Daun tumbuh saat tanaman muda berkembang." }
      ],
      previous: "Gambar sebelumnya",
      next: "Gambar berikutnya",
      step: "Gambar",
      observe: "Apa yang terlihat berbeda pada gambar-gambar ini?",
      adult: "Lihat gambar atau amati tanaman bersama orang dewasa. Jangan memegang biji lepas atau benda kecil.",
      note: "Ini aktivitas gambar diam, bukan video. Melihat atau menunjuk menunjukkan pengamatan, bukan bukti bahwa anak memahami penyebab tanaman tumbuh."
    },
    kindness: {
      scenario: "Bicarakan bersama orang dewasa: beberapa balok jatuh saat seorang teman sedang bermain.",
      feelingsPrompt: "Bagaimana mungkin perasaan teman itu? Bisa ada lebih dari satu jawaban.",
      feelings: {
        sad: "Sedih",
        surprised: "Terkejut",
        frustrated: "Kesal",
        unsure: "Belum tahu"
      },
      feelingsNote: "Perasaan yang berbeda mungkin saja. Kamu boleh memilih lebih dari satu, atau tidak memilih.",
      actionPrompt: "Apa yang bisa dilakukan seseorang? Kamu tidak harus menyelesaikan masalahnya.",
      actions: {
        ask: "Tanyakan apakah ia ingin dibantu",
        adult: "Minta bantuan orang dewasa tepercaya",
        wait: "Menunggu di dekatnya atau memberi ruang",
        unsure: "Aku belum tahu"
      },
      actionNote: "Itu salah satu kemungkinan. Orang dewasa tepercaya juga bisa membantu. Kamu boleh berhenti atau tidak menjawab.",
      reset: "Mulai ulang aktivitas ini"
    },
    common: {
      reset: "Mulai lagi",
      status: "Pilihanmu"
    },
    child: {
      soundPrompt: "Mana yang berbunyi cit-cit?",
      countPrompt: "Ayo hitung apel bersama!",
      gardenPrompt: "Apa yang mau kamu taruh di tamanmu?",
      seedPrompt: "Ayo lihat bagaimana biji tumbuh.",
      kindnessPrompt: "Aduh! Baloknya jatuh. Bagaimana perasaan temanmu?",
      numbers: ["satu", "dua", "tiga", "empat"],
      hearAgain: "Dengar lagi",
      voiceOn: "Suara aktif",
      voiceOff: "Suara mati",
      grownUps: "Untuk orang dewasa"
    }
  },
  ar: {
    eyebrow: "تعلّم من خلال اللعب",
    heading: "اكتشافات صغيرة",
    intro: "استكشفوا معاً. لا توجد درجات ولا داعي للعجلة أو لإكمال النشاط.",
    choose: "اختر نشاطاً",
    ageGuidance: {
      "2-3": "نشاط قصير عن الأصوات واللغة، بمشاركة شخص بالغ.",
      "3-4": "تدرّب على العدّ واستكشف اختيارات الرعاية مع شخص بالغ.",
      "4-5": "أبدع ولاحظ التغيّرات واستكشف وجهات نظر مختلفة."
    },
    activities: {
      sound: "رحلة البحث عن الصوت",
      count: "عدّ الفاكهة",
      garden: "تخيّل حديقة",
      seed: "من بذرة إلى نبتة",
      kindness: "لحظة لطف"
    },
    sound: {
      prompt: "يمكن لشخص بالغ تقليد صوت طائر بهدوء أو قول «تويت تويت». أي صورة قد تناسب الصوت؟",
      nonAudio: "هل تفضّل نشاطاً هادئاً؟ يمكن لشخص بالغ تسمية الصورة. هذا يستكشف الكلمات وليس الاستماع إلى الأصوات.",
      bird: "طائر",
      cat: "قطة",
      match: "وجدت الطائر. هل ترغب في سماع الصوت أو تقليده مرة أخرى؟",
      retry: "لنستمع أو نقلّد الصوت معاً مرة أخرى. لا داعي للعجلة.",
      noRecording: "يصدر الشخص البالغ الصوت. لا يتم تسجيل أي صوت أو تحميله."
    },
    count: {
      prompt: "المس كل تفاحة مرة واحدة بينما نعدّ معاً.",
      apple: "تفاحة",
      counted: "التفاحات التي عُدّت",
      question: "كم تفاحة عددنا؟",
      answers: ["٢", "٣", "٤"],
      done: "لقد عددنا ثلاث تفاحات معاً!",
      again: "لنلمس كل تفاحة مرة واحدة ونعدّ معاً من جديد.",
      retryAction: "أعد عدّ التفاحات",
      helper: "يمكن لشخص بالغ الإشارة إلى كل تفاحة أو العدّ معك بصوت مسموع."
    },
    garden: {
      prompt: "ماذا تحب أن يكون في حديقتك؟ اختر ما تشاء أو اكتفِ بالمشاهدة.",
      flower: "زهرة",
      tree: "شجرة",
      sun: "شمس",
      butterfly: "فراشة",
      empty: "يمكن أن تكون حديقتك كما تتخيّلها.",
      selected: "في حديقتك",
      invitation: "هل ترغب في إضافة فكرة أخرى أم التوقف هنا؟",
      offline: "يمكنك أيضاً رسم حديقتك أو تخيّلها على الورق مع شخص بالغ.",
      privacy: "تبقى اختياراتك داخل هذا النشاط ولا تُحفظ أو تُرفع أو تُشارك."
    },
    seed: {
      intro: "استكشف تسلسلاً بسيطاً من الصور. يمكن للبذرة أن تبدأ بالنمو عندما يتوفر لها الماء والهواء والدفء المناسب.",
      steps: [
        { title: "بذرة", text: "تحتوي البذرة على بداية نبتة جديدة." },
        { title: "يبدأ الجذر", text: "عندما تبدأ البذرة بالنمو، قد يظهر جذر صغير أولاً." },
        { title: "يظهر البرعم", text: "ينمو البرعم الصغير إلى الأعلى باتجاه الضوء." },
        { title: "نبتة صغيرة", text: "تنمو الأوراق مع تطوّر النبتة الصغيرة." }
      ],
      previous: "الصورة السابقة",
      next: "الصورة التالية",
      step: "الصورة",
      observe: "ما الاختلاف الذي تلاحظه في هذه الصور؟",
      adult: "انظر إلى الصور أو راقب نبتة مع شخص بالغ. لا تمسك بذوراً سائبة أو قطعاً صغيرة.",
      note: "هذا نشاط بالصور الثابتة وليس فيديو. النظر أو الإشارة يدل على الملاحظة، ولا يثبت أن الطفل يفهم سبب نمو النبتة."
    },
    kindness: {
      scenario: "تحدّثوا مع شخص بالغ: سقطت بعض المكعبات بينما كان صديق يبني بها.",
      feelingsPrompt: "كيف قد يشعر الصديق؟ قد تكون هناك إجابات متعددة.",
      feelings: {
        sad: "حزين",
        surprised: "متفاجئ",
        frustrated: "منزعج",
        unsure: "لست متأكداً"
      },
      feelingsNote: "قد تكون المشاعر مختلفة. يمكنك اختيار أكثر من شعور أو عدم اختيار أي منها.",
      actionPrompt: "ماذا يمكن أن يفعل شخص ما؟ لست مسؤولاً عن حل المشكلة.",
      actions: {
        ask: "اسأله إن كان يرغب في المساعدة",
        adult: "اطلب المساعدة من شخص بالغ موثوق",
        wait: "انتظر بالقرب منه أو اترك له مساحة",
        unsure: "لست متأكداً"
      },
      actionNote: "هذا احتمال واحد. يمكن لشخص بالغ موثوق أن يساعد أيضاً. لا بأس بالتوقف أو عدم الإجابة.",
      reset: "ابدأ النشاط من جديد"
    },
    common: {
      reset: "ابدأ من جديد",
      status: "اختيارك"
    },
    child: {
      soundPrompt: "من يقول تويت تويت؟",
      countPrompt: "هيا نعدّ التفاح معاً!",
      gardenPrompt: "ماذا ستضع في حديقتك؟",
      seedPrompt: "هيا نرى كيف تنمو البذرة.",
      kindnessPrompt: "أوه! سقطت المكعبات. كيف قد يشعر صديقك؟",
      numbers: ["واحد", "اثنان", "ثلاثة", "أربعة"],
      hearAgain: "استمع مرة أخرى",
      voiceOn: "الصوت يعمل",
      voiceOff: "الصوت متوقف",
      grownUps: "إرشادات للكبار"
    }
  }
} as const;

const activityOptions: Record<AgeBand, Activity[]> = {
  "2-3": ["sound"],
  // Beta: Kindness removed until its clarity fix is made and checked (owner, 18 Dec).
  "3-4": ["count"],
  "4-5": ["garden", "seed"],
};

const gardenOptions: GardenChoice[] = ["flower", "tree", "sun", "butterfly"];
const gardenIcons: Record<GardenChoice, string> = { flower: "🌼", tree: "🌳", sun: "☀️", butterfly: "🦋" };
const feelingOptions: Feeling[] = ["sad", "surprised", "frustrated", "unsure"];
const feelingIcons: Record<Feeling, string> = { sad: "😢", surprised: "😮", frustrated: "😤", unsure: "🤔" };
const kindnessActionIcons = { ask: "🙋", adult: "👩‍👧", wait: "⏳", unsure: "🤔" } as const;
const seedIcons = ["🌰", "🌱", "🌿", "🪴"];

export function ActivityExplorer({ locale, ageBand }: { locale: Locale; ageBand: AgeBand }) {
  const t = copy[locale];
  const rtl = locale === "ar";
  const availableActivities = activityOptions[ageBand];
  const [activity, setActivity] = useState<Activity>("sound");
  const [soundAnswer, setSoundAnswer] = useState<string | null>(null);
  const [countedApples, setCountedApples] = useState<number[]>([]);
  const [countAnswer, setCountAnswer] = useState<string | null>(null);
  const [garden, setGarden] = useState<GardenChoice[]>([]);
  const [seedIndex, setSeedIndex] = useState(0);
  const [feelings, setFeelings] = useState<Feeling[]>([]);
  const [kindnessAction, setKindnessAction] = useState<string | null>(null);
  const [voiceOn, setVoiceOn] = useState(!isMuted());
  const speechTimer = useRef<number | null>(null);
  const cancelSequence = useRef<(() => void) | null>(null);

  useEffect(() => {
    setActivity(activityOptions[ageBand][0] ?? "sound");
    setSoundAnswer(null);
    setCountedApples([]);
    setCountAnswer(null);
    setGarden([]);
    setSeedIndex(0);
    setFeelings([]);
    setKindnessAction(null);
  }, [ageBand]);

  // When the age group or learning language changes, and when this component unmounts,
  // stop the speech that is playing and drop any queued Sound Hunt step.
  useEffect(() => () => cancelPending(), [ageBand, locale]);

  const visibleActivity = availableActivities.includes(activity) ? activity : (availableActivities[0] ?? "sound");

  /** Drop any queued Sound Hunt step (chirp or question), then stop the speech playing now. */
  function cancelPending() {
    if (speechTimer.current) { window.clearTimeout(speechTimer.current); speechTimer.current = null; }
    if (cancelSequence.current) { cancelSequence.current(); cancelSequence.current = null; }
    stopSpeech();
  }

  function say(text: string) {
    cancelPending();
    speak(text, locale);
  }

  function childPrompt(item: Activity) {
    if (item === "sound") return t.child.soundPrompt;
    if (item === "count") return t.child.countPrompt;
    if (item === "garden") return t.child.gardenPrompt;
    if (item === "seed") return t.child.seedPrompt;
    return t.child.kindnessPrompt;
  }

  /**
   * Sound Hunt runs strictly in order so nothing talks over the bird:
   * (title, when opening) -> chirp -> question. The chirp starts only after the
   * title has finished, and the question only after the chirp has finished.
   */
  function playSoundHunt(withTitle = false) {
    cancelPending();
    const chirpThenAsk = () => {
      cancelSequence.current = null;
      const delay = playBirdChirp();
      speechTimer.current = window.setTimeout(() => { speechTimer.current = null; speak(t.child.soundPrompt, locale); }, delay);
    };
    if (withTitle) cancelSequence.current = speakThen(t.activities.sound, locale, chirpThenAsk);
    else chirpThenAsk();
  }

  function hearAgain() {
    if (visibleActivity === "sound") playSoundHunt();
    else if (visibleActivity === "seed") say(`${t.child.seedPrompt} ${t.seed.steps[seedIndex].title}`);
    else say(childPrompt(visibleActivity));
  }

  function toggleVoice() {
    const next = !voiceOn;
    setMuted(!next);
    setVoiceOn(next);
    cancelPending();
    if (next) speak(t.child.voiceOn, locale);
  }

  function startAgain() {
    resetActivity();
    say(t.common.reset);
  }

  function retryCount() {
    setCountedApples([]);
    setCountAnswer(null);
    say(`${t.count.retryAction}. ${t.child.countPrompt}`);
  }

  function resetActivity() {
    setSoundAnswer(null);
    setCountedApples([]);
    setCountAnswer(null);
    setGarden([]);
    setSeedIndex(0);
    setFeelings([]);
    setKindnessAction(null);
  }

  function chooseActivity(next: Activity) {
    setActivity(next);
    resetActivity();
    if (next === "sound") playSoundHunt(true);
    else say(`${t.activities[next]}. ${childPrompt(next)}`);
  }

  function chooseSound(answer: "bird" | "cat") {
    setSoundAnswer(answer);
    say(`${t.sound[answer]}. ${answer === "bird" ? t.sound.match : t.sound.retry}`);
  }

  function countApple(index: number) {
    if (countedApples.includes(index)) { say(t.child.numbers[countedApples.indexOf(index)]); return; }
    say(t.child.numbers[countedApples.length]);
    setCountedApples([...countedApples, index]);
  }

  function answerCount(value: number) {
    setCountAnswer(String(value));
    say(`${t.child.numbers[value - 1]}. ${value === 3 ? t.count.done : t.count.again}`);
  }

  function toggleGarden(choice: GardenChoice) {
    say(t.garden[choice]);
    setGarden((current) => current.includes(choice) ? current.filter((item) => item !== choice) : [...current, choice]);
  }

  function moveSeed(next: number) {
    const bounded = Math.min(t.seed.steps.length - 1, Math.max(0, next));
    setSeedIndex(bounded);
    say(t.seed.steps[bounded].title);
  }

  function toggleFeeling(feeling: Feeling) {
    say(t.kindness.feelings[feeling]);
    setFeelings((current) => current.includes(feeling) ? current.filter((item) => item !== feeling) : [...current, feeling]);
  }

  function chooseKindnessAction(action: keyof typeof kindnessActionIcons) {
    setKindnessAction(action);
    say(`${t.kindness.actions[action]}. ${t.kindness.actionNote}`);
  }

  const seedStep = t.seed.steps[seedIndex];
  const speakButton = (
    <button type="button" className="speak-again" aria-label={t.child.hearAgain} title={t.child.hearAgain} onClick={hearAgain}>
      <span aria-hidden="true">🔊</span>
    </button>
  );
  const startAgainButton = (
    <button className="activity-reset activity-start-again" type="button" onClick={startAgain}><span aria-hidden="true">↺</span> {t.common.reset}</button>
  );
  const grownUps = (children: ReactNode) => (
    <details className="grown-up-zone" data-zone="grown-up">
      <summary>{t.child.grownUps}</summary>
      <div className="grown-up-body">
        <p>{t.intro}</p>
        <p className="age-guidance">{t.ageGuidance[ageBand]}</p>
        {children}
      </div>
    </details>
  );

  return (
    <section className="activity-explorer" aria-labelledby="activity-explorer-title" lang={locale} dir={rtl ? "rtl" : "ltr"}>
      <div className="activity-heading">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="activity-explorer-title">{t.heading}</h2>
        </div>
        <button type="button" className="voice-toggle" aria-pressed={voiceOn} onClick={toggleVoice}>
          <span aria-hidden="true">{voiceOn ? "🔊" : "🔇"}</span> {voiceOn ? t.child.voiceOn : t.child.voiceOff}
        </button>
      </div>

      {availableActivities.length > 0 && (
        <div className="activity-picker" role="group" aria-label={t.choose}>
          {availableActivities.map((item) => (
            <button key={item} type="button" data-activity={item} aria-pressed={visibleActivity === item} onClick={() => chooseActivity(item)}>
              {t.activities[item]}
            </button>
          ))}
        </div>
      )}

      <div className="activity-stage">
        {visibleActivity === "sound" && ageBand === "2-3" && (
          <>
            <div className="child-zone" data-zone="child" data-activity-zone="sound">
              <div className="child-title"><h3>{t.activities.sound}</h3>{speakButton}</div>
              <div className="activity-choices" role="group" aria-label={t.sound.prompt}>
                <button type="button" onClick={() => chooseSound("bird")} aria-pressed={soundAnswer === "bird"}><span aria-hidden="true">🐦</span> {t.sound.bird}</button>
                <button type="button" onClick={() => chooseSound("cat")} aria-pressed={soundAnswer === "cat"}><span aria-hidden="true">🐱</span> {t.sound.cat}</button>
              </div>
              {soundAnswer && <p role="status" className="child-status">{soundAnswer === "bird" ? t.sound.match : t.sound.retry}</p>}
              {startAgainButton}
            </div>
            {grownUps(<>
              <p>{t.sound.prompt}</p>
              <p>{t.sound.nonAudio}</p>
              <p className="activity-note">{t.sound.noRecording}</p>
            </>)}
          </>
        )}

        {visibleActivity === "count" && ageBand === "3-4" && (
          <>
            <div className="child-zone" data-zone="child" data-activity-zone="count">
              <div className="child-title"><h3>{t.activities.count}</h3>{speakButton}</div>
              <div className="count-apples" role="group" aria-label={t.count.prompt}>
                {[0, 1, 2].map((index) => (
                  <button
                    key={index}
                    type="button"
                    className="count-apple"
                    aria-label={t.count.apple + " " + (index + 1)}
                    aria-pressed={countedApples.includes(index)}
                    onClick={() => countApple(index)}
                  >
                    <span aria-hidden="true">🍎</span>
                    <small aria-hidden="true">{countedApples.includes(index) ? "✓" : index + 1}</small>
                  </button>
                ))}
              </div>
              <p className="count-progress child-status" role="status" aria-live="polite">
                {t.count.counted}: {countedApples.length} / 3
              </p>
              {countedApples.length === 3 && (
                <>
                  <h4>{t.count.question}</h4>
                  <div className="activity-choices count-answers" role="group" aria-label={t.count.question}>
                    {t.count.answers.map((answer, index) => (
                      <button key={answer} type="button" aria-pressed={countAnswer === String(index + 2)} onClick={() => answerCount(index + 2)}>
                        {answer}<span className="count-dots" aria-hidden="true">{"●".repeat(index + 2)}</span>
                      </button>
                    ))}
                  </div>
                  {countAnswer && (
                    <>
                      <p role="status" className="child-status">{countAnswer === "3" ? t.count.done : t.count.again}</p>
                      {countAnswer !== "3" && (
                        <button className="activity-reset" type="button" onClick={retryCount}>
                          <span aria-hidden="true">↺</span> {t.count.retryAction}
                        </button>
                      )}
                    </>
                  )}
                </>
              )}
              {startAgainButton}
            </div>
            {grownUps(<>
              <p>{t.count.prompt}</p>
              <p>{t.count.helper}</p>
            </>)}
          </>
        )}

        {visibleActivity === "garden" && ageBand === "4-5" && (
          <>
            <div className="child-zone" data-zone="child" data-activity-zone="garden">
              <div className="child-title"><h3>{t.activities.garden}</h3>{speakButton}</div>
              <div className="activity-choices garden-choices" role="group" aria-label={t.garden.prompt}>
                {gardenOptions.map((item) => (
                  <button key={item} type="button" aria-pressed={garden.includes(item)} onClick={() => toggleGarden(item)}>
                    <span aria-hidden="true">{gardenIcons[item]}</span> {t.garden[item]}
                  </button>
                ))}
              </div>
              <div className="garden-preview" role="status" aria-live="polite">
                <span className="garden-preview-label">{t.garden.selected}</span>
                {garden.length > 0 ? (
                  <ul>{garden.map((item) => <li key={item}><span aria-hidden="true">{gardenIcons[item]}</span> {t.garden[item]}</li>)}</ul>
                ) : <span className="garden-preview-empty">{t.garden.empty}</span>}
              </div>
              {startAgainButton}
            </div>
            {grownUps(<>
              <p>{t.garden.prompt}</p>
              <p>{t.garden.invitation}</p>
              <p>{t.garden.offline}</p>
              <p className="activity-note">{t.garden.privacy}</p>
            </>)}
          </>
        )}

        {visibleActivity === "seed" && ageBand === "4-5" && (
          <>
            <div className="child-zone" data-zone="child" data-activity-zone="seed">
              <div className="child-title"><h3>{t.activities.seed}</h3>{speakButton}</div>
              <div className="seed-sequence" aria-live="polite">
                <span className="seed-illustration" role="img" aria-label={seedStep.title}>{seedIcons[seedIndex]}</span>
                <span className="seed-dots" aria-hidden="true">{seedIcons.map((_, index) => <i key={index} className={index === seedIndex ? "is-current" : undefined} />)}</span>
              </div>
              <div className="seed-step-actions">
                <button type="button" className="activity-reset" aria-label={t.seed.previous} disabled={seedIndex === 0} onClick={() => moveSeed(seedIndex - 1)}><span aria-hidden="true">{rtl ? "▶" : "◀"}</span></button>
                <button type="button" className="activity-reset" aria-label={t.seed.next} disabled={seedIndex === t.seed.steps.length - 1} onClick={() => moveSeed(seedIndex + 1)}><span aria-hidden="true">{rtl ? "◀" : "▶"}</span></button>
              </div>
              {startAgainButton}
            </div>
            {grownUps(<>
              <p>{t.seed.intro}</p>
              <p className="seed-step-count">{t.seed.step} {seedIndex + 1} / {t.seed.steps.length}</p>
              <h4>{seedStep.title}</h4>
              <p>{seedStep.text}</p>
              <p>{t.seed.observe}</p>
              <p className="activity-note">{t.seed.adult}</p>
              <p className="activity-note">{t.seed.note}</p>
            </>)}
          </>
        )}

        {visibleActivity === "kindness" && (ageBand === "3-4" || ageBand === "4-5") && (
          <>
            <div className="child-zone" data-zone="child" data-activity-zone="kindness">
              <div className="child-title"><h3>{t.activities.kindness}</h3>{speakButton}</div>
              <div className="kindness-scene" aria-hidden="true"><span>🧒</span><span className="kindness-blocks">🧱🧱🧱</span><span>😮</span></div>
              <div className="activity-choices kindness-faces" role="group" aria-label={t.kindness.feelingsPrompt}>
                {feelingOptions.map((item) => (
                  <button key={item} type="button" aria-pressed={feelings.includes(item)} onClick={() => toggleFeeling(item)}>
                    <span aria-hidden="true">{feelingIcons[item]}</span> {t.kindness.feelings[item]}
                  </button>
                ))}
              </div>
              <div className="activity-choices" role="group" aria-label={t.kindness.actionPrompt}>
                {(Object.keys(kindnessActionIcons) as (keyof typeof kindnessActionIcons)[]).map((action) => (
                  <button key={action} type="button" aria-pressed={kindnessAction === action} onClick={() => chooseKindnessAction(action)}>
                    <span aria-hidden="true">{kindnessActionIcons[action]}</span> {t.kindness.actions[action]}
                  </button>
                ))}
              </div>
              {kindnessAction && <p role="status" className="child-status">{t.kindness.actionNote}</p>}
              {startAgainButton}
            </div>
            {grownUps(<>
              <p>{t.kindness.scenario}</p>
              <p>{t.kindness.feelingsPrompt}</p>
              <p>{t.kindness.feelingsNote}</p>
              <p>{t.kindness.actionPrompt}</p>
              <p className="activity-note">{t.kindness.actionNote}</p>
            </>)}
          </>
        )}

      </div>
    </section>
  );
}
