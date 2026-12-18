export const locales = ["en", "ar", "id"] as const;
// Beta launch (Option B): English first; Indonesian added after a native-speaker review.
export const launchLocales = ["en"] as const;
export const launchEnvironments = ["play", "parents"] as const;
export type Locale = (typeof locales)[number];
export type Environment = "platform" | "play" | "parents" | "admin";

type Copy = {
  language: string;
  direction: "ltr" | "rtl";
  nav: Record<Environment, string>;
  audience: Record<Environment, string>;
  pages: Record<Environment, { title: string; description: string; notice: string; cards: { title: string; description: string }[] }>;
  brandLabel: string;
  languageLabel: string;
  footer: string;
  activity: { title: string; instruction: string; prompt: string; correct: string; tryAgain: string; next: string; restart: string; complete: string; round: string; shapes: { circle: string; square: string; triangle: string } };
};

export const messages: Record<Locale, Copy> = {
  en: {
    activity: { title: "Shape explorer", instruction: "Look at the shape, then choose the matching one.", prompt: "Find this shape", correct: "Well done! You found it.", tryAgain: "Not quite. Have another look.", next: "Next shape", restart: "Play again", complete: "You explored all three shapes. Lovely work!", round: "Shape", shapes: { circle: "Circle", square: "Square", triangle: "Triangle" } },
    language: "English", direction: "ltr", brandLabel: "NovaKidz", languageLabel: "Language",
    nav: { platform: "Overview", play: "Play", parents: "Parents", admin: "Admin" },
    audience: { platform: "NOVA KIDZ", play: "CHILDREN · AGES 2–5", parents: "PARENTS & GUARDIANS", admin: "STAFF & CONTENT TEAM" },
    pages: {
      platform: { title: "A little world of big discoveries.", description: "A family-centred learning platform built around curiosity, confidence and meaningful play.", notice: "No advertising in the child environment, no public child rankings and no pressure to stay on screen.", cards: [{title:"Play",description:"A calm, age-appropriate learning space for children."},{title:"Parents",description:"Planned family features; profiles, learning summaries, consent and healthy-use controls are not available yet."},{title:"Admin",description:"A proposed content workflow; staff tools and publishing are not available yet."}] },
      play: { title: "What shall we discover today?", description: "A gentle place to explore, practise and create. Grown-ups can join the adventure.", notice: "Activities are for shared exploration. No scores, accounts or saved child progress.", cards: [{title:"Language & stories",description:"Words, sounds, listening and joyful storytelling."},{title:"Numbers & logic",description:"Counting, patterns, shapes and simple reasoning."},{title:"Creativity",description:"Drawing, music, imagination and open-ended making."},{title:"Science & discovery",description:"Nature, observation and curious experiments."},{title:"Growing together",description:"Emotions, empathy, cooperation and confidence."}] },
      parents: { title: "A clearer view of their learning journey.", description: "A preview of possible parent features. Family accounts, profiles, progress and controls are not available yet.", notice: "Prototype only. No sign-in, family records, consent records or progress data are connected.", cards: [{title:"Planned: Family profiles",description:"Planned feature — family-managed child profiles with minimal information."},{title:"Planned: Learning overview",description:"Planned feature — a learning overview that avoids labelling children."},{title:"Planned: Family controls",description:"Planned feature — family language, accessibility and healthy-use preferences."},{title:"Planned: Privacy & consent",description:"Planned feature — purpose-specific consent and family privacy choices."}] },
      admin: { title: "Quality learning starts behind the scenes.", description: "A preview of a proposed staff workflow. No content-management or publishing tools are available yet.", notice: "Prototype only. This route is public and has no staff authentication or administrative capabilities.", cards: [{title:"Proposed: Create",description:"Proposed step — draft structured activities against a learning objective."},{title:"Proposed: Review",description:"Proposed step — review educational quality, safety, accessibility and media rights."},{title:"Proposed: Localise",description:"Proposed step — prepare and review English, Arabic and Indonesian content."},{title:"Proposed: Publish",description:"Proposed step — publish an approved, versioned activity."}] }
    }, footer: "Beta · No accounts and no data about your child · Privacy: novakidz.pages.dev/privacy"
  },
  ar: {
    activity: { title: "مستكشف الأشكال", instruction: "انظر إلى الشكل ثم اختر الشكل المطابق.", prompt: "ابحث عن هذا الشكل", correct: "أحسنت! لقد وجدته.", tryAgain: "ليس تماماً. حاول مرة أخرى.", next: "الشكل التالي", restart: "العب مرة أخرى", complete: "اكتشفت الأشكال الثلاثة. أحسنت!", round: "الشكل", shapes: { circle: "دائرة", square: "مربع", triangle: "مثلث" } },
    language: "العربية", direction: "rtl", brandLabel: "نوفاكيدز", languageLabel: "اللغة",
    nav: { platform: "نظرة عامة", play: "العب", parents: "الأهل", admin: "الإدارة" },
    audience: { platform: "نوفاكيدز", play: "للأطفال · من ٢ إلى ٥ سنوات", parents: "للآباء والأوصياء", admin: "للفريق والمحتوى" },
    pages: {
      platform: { title: "عالم صغير لاكتشافات كبيرة.", description: "منصة تعليمية عائلية تنمّي الفضول والثقة والتعلّم باللعب.", notice: "لا إعلانات في مساحة الطفل، ولا تصنيفات عامة للأطفال، ولا ضغط لإطالة وقت الشاشة.", cards: [{title:"العب",description:"مساحة تعلّم هادئة ومناسبة للأطفال."},{title:"الأهل",description:"ميزات أسرية مقترحة؛ ملفات الأسرة والتقدم والموافقات والضوابط غير متاحة حالياً."},{title:"الإدارة",description:"مسار عمل مقترح؛ أدوات الموظفين ونشر المحتوى غير متاحة حالياً."}] },
      play: { title: "ماذا نكتشف اليوم؟", description: "مساحة لطيفة للاستكشاف والتدرّب والإبداع، ويمكن للكبار المشاركة.", notice: "الأنشطة للاستكشاف معاً. لا توجد درجات أو حسابات أو بيانات تقدم محفوظة للأطفال.", cards: [{title:"اللغة والقصص",description:"الكلمات والأصوات والاستماع ورواية القصص."},{title:"الأرقام والمنطق",description:"العد والأنماط والأشكال والتفكير البسيط."},{title:"الإبداع",description:"الرسم والموسيقى والخيال وصناعة الأشياء."},{title:"العلوم والاكتشاف",description:"الطبيعة والملاحظة والتجارب الفضولية."},{title:"ننمو معاً",description:"المشاعر والتعاطف والتعاون والثقة."}] },
      parents: { title: "رؤية أوضح لرحلة تعلّمهم.", description: "معاينة لميزات أسرية محتملة. حسابات الأسرة والملفات والتقدم والضوابط غير متاحة حالياً.", notice: "نموذج أولي فقط. لا يوجد تسجيل دخول أو سجلات أسرية أو موافقات أو بيانات تقدم.", cards: [{title:"ملفات الأسرة (ميزة مقترحة)",description:"ميزة مقترحة — إدارة ملفات الأطفال التابعة للأسرة بأقل قدر من المعلومات."},{title:"نظرة على التعلّم (ميزة مقترحة)",description:"ميزة مقترحة — عرض المهارات التي يستكشفها الطفل دون إطلاق أحكام عليه."},{title:"ضوابط الأسرة (ميزة مقترحة)",description:"ميزة مقترحة — تفضيلات الأسرة للغة وإمكانية الوصول والاستخدام الصحي."},{title:"الخصوصية والموافقة (ميزة مقترحة)",description:"ميزة مقترحة — مراجعة الموافقات المحددة وخيارات الخصوصية الأسرية."}] },
      admin: { title: "يبدأ التعلّم الجيد من خلف الكواليس.", description: "معاينة لمسار عمل مقترح للموظفين. أدوات إدارة المحتوى والنشر غير متاحة حالياً.", notice: "نموذج أولي فقط. هذا المسار عام ولا يتضمن مصادقة للموظفين أو وظائف إدارية.", cards: [{title:"إنشاء (خطوة مقترحة)",description:"خطوة مقترحة — إعداد أنشطة منظمة مرتبطة بهدف تعلّمي."},{title:"مراجعة (خطوة مقترحة)",description:"خطوة مقترحة — مراجعة الجودة التعليمية والسلامة وإمكانية الوصول وحقوق الوسائط."},{title:"ترجمة (خطوة مقترحة)",description:"خطوة مقترحة — إعداد المحتوى بالإنجليزية والعربية والإندونيسية ومراجعته."},{title:"نشر (خطوة مقترحة)",description:"خطوة مقترحة — نشر نسخة محتوى معتمدة ومحددة الإصدار."}] }
    }, footer: "نموذج أولي فقط · محتوى تجريبي · دون حسابات أو تتبع أو بيانات أطفال"
  },
  id: {
    activity: { title: "Penjelajah Bentuk", instruction: "Perhatikan bentuknya, lalu pilih bentuk yang sama.", prompt: "Temukan bentuk ini", correct: "Bagus sekali! Kamu menemukannya.", tryAgain: "Belum tepat. Coba lihat lagi.", next: "Bentuk berikutnya", restart: "Main lagi", complete: "Kamu sudah menjelajahi ketiga bentuk. Hebat!", round: "Bentuk", shapes: { circle: "Lingkaran", square: "Persegi", triangle: "Segitiga" } },
    language: "Bahasa Indonesia", direction: "ltr", brandLabel: "NovaKidz", languageLabel: "Bahasa",
    nav: { platform: "Ikhtisar", play: "Bermain", parents: "Orang Tua", admin: "Admin" },
    audience: { platform: "NOVA KIDZ", play: "ANAK · USIA 2–5 TAHUN", parents: "ORANG TUA & WALI", admin: "STAF & TIM KONTEN" },
    pages: {
      platform: { title: "Dunia kecil untuk penemuan besar.", description: "Platform belajar berbasis keluarga yang menumbuhkan rasa ingin tahu, percaya diri, dan bermain bermakna.", notice: "Tanpa iklan di ruang anak, tanpa peringkat anak untuk umum, dan tanpa tekanan untuk terus menatap layar.", cards: [{title:"Bermain",description:"Ruang belajar yang tenang dan sesuai usia anak."},{title:"Orang Tua",description:"Fitur keluarga yang direncanakan; profil, ringkasan belajar, persetujuan, dan kontrol penggunaan belum tersedia."},{title:"Admin",description:"Alur kerja konten yang diusulkan; alat staf dan penerbitan belum tersedia."}] },
      play: { title: "Apa yang ingin kita temukan hari ini?", description: "Tempat yang nyaman untuk menjelajah, berlatih, dan berkreasi. Orang dewasa dapat ikut serta.", notice: "Aktivitas ini untuk dijelajahi bersama. Tidak ada nilai, akun, atau data perkembangan anak yang disimpan.", cards: [{title:"Bahasa & cerita",description:"Kata, bunyi, mendengarkan, dan bercerita dengan gembira."},{title:"Angka & logika",description:"Berhitung, pola, bentuk, dan penalaran sederhana."},{title:"Kreativitas",description:"Menggambar, musik, imajinasi, dan berkarya bebas."},{title:"Sains & penemuan",description:"Alam, pengamatan, dan eksperimen sederhana."},{title:"Tumbuh bersama",description:"Emosi, empati, kerja sama, dan percaya diri."}] },
      parents: { title: "Memahami perjalanan belajar mereka.", description: "Pratinjau fitur orang tua yang mungkin dikembangkan. Akun keluarga, profil, perkembangan, dan kontrol belum tersedia.", notice: "Hanya prototipe. Belum ada login, data keluarga, catatan persetujuan, atau data perkembangan.", cards: [{title:"Profil keluarga (fitur rencana)",description:"Fitur yang direncanakan — profil anak yang dikelola keluarga dengan informasi seminimal mungkin."},{title:"Ikhtisar belajar (fitur rencana)",description:"Fitur yang direncanakan — ringkasan keterampilan tanpa memberi label pada anak."},{title:"Kontrol keluarga (fitur rencana)",description:"Fitur yang direncanakan — preferensi bahasa, aksesibilitas, dan penggunaan sehat."},{title:"Privasi & persetujuan (fitur rencana)",description:"Fitur yang direncanakan — persetujuan berdasarkan tujuan dan pilihan privasi keluarga."}] },
      admin: { title: "Pembelajaran berkualitas dimulai di balik layar.", description: "Pratinjau alur kerja staf yang diusulkan. Alat pengelolaan konten dan penerbitan belum tersedia.", notice: "Hanya prototipe. Halaman ini bersifat publik dan belum memiliki autentikasi staf atau fungsi administrasi.", cards: [{title:"Buat (langkah usulan)",description:"Langkah yang diusulkan — susun aktivitas terstruktur berdasarkan tujuan pembelajaran."},{title:"Tinjau (langkah usulan)",description:"Langkah yang diusulkan — tinjau mutu pendidikan, keamanan, aksesibilitas, dan hak media."},{title:"Lokalisasi (langkah usulan)",description:"Langkah yang diusulkan — siapkan dan tinjau konten bahasa Inggris, Arab, dan Indonesia."},{title:"Terbitkan (langkah usulan)",description:"Langkah yang diusulkan — terbitkan aktivitas yang disetujui dengan versi yang tercatat."}] }
    }, footer: "Hanya prototipe · Konten sintetis · Tanpa akun, pelacakan, atau data anak"
  }
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isEnvironment(value: string): value is Environment {
  return ["platform", "play", "parents", "admin"].includes(value);
}
