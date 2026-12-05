export const locales = ["en", "ar", "id"] as const;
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
      platform: { title: "A little world of big discoveries.", description: "A family-centred learning platform built around curiosity, confidence and meaningful play.", notice: "No advertising in the child environment, no public child rankings and no pressure to stay on screen.", cards: [{title:"Play",description:"A calm, age-appropriate learning space for children."},{title:"Parents",description:"Family profiles, progress, consent and healthy-use controls."},{title:"Admin",description:"Content creation, review, translation and publishing operations."}] },
      play: { title: "What shall we discover today?", description: "A gentle place to explore, practise and create. Grown-ups can join the adventure.", notice: "Activities are for shared exploration. No scores, accounts or saved child progress.", cards: [{title:"Language & stories",description:"Words, sounds, listening and joyful storytelling."},{title:"Numbers & logic",description:"Counting, patterns, shapes and simple reasoning."},{title:"Creativity",description:"Drawing, music, imagination and open-ended making."},{title:"Science & discovery",description:"Nature, observation and curious experiments."},{title:"Growing together",description:"Emotions, empathy, cooperation and confidence."}] },
      parents: { title: "A clearer view of their learning journey.", description: "A supportive family space for profiles, progress, privacy and healthy learning habits.", notice: "Prototype only. No sign-in, family records, consent records or progress data are connected.", cards: [{title:"Family profiles",description:"Manage parent-owned child profiles with minimal information."},{title:"Learning overview",description:"Understand skills being explored without labelling a child."},{title:"Family controls",description:"Set language, accessibility and healthy-use preferences."},{title:"Privacy & consent",description:"Review purpose-specific consent and family privacy choices."}] },
      admin: { title: "Quality learning starts behind the scenes.", description: "A dedicated workspace for responsible content operations and platform stewardship.", notice: "Prototype only. This route is public and has no staff authentication or administrative capabilities.", cards: [{title:"Create",description:"Draft structured activities against a learning objective."},{title:"Review",description:"Check educational quality, safety, accessibility and media rights."},{title:"Localise",description:"Prepare English, Arabic and Indonesian text and reviewed audio."},{title:"Publish",description:"Release an approved, immutable activity version."}] }
    }, footer: "Prototype only · Synthetic content · No accounts, tracking or child data"
  },
  ar: {
    activity: { title: "مستكشف الأشكال", instruction: "انظر إلى الشكل ثم اختر الشكل المطابق.", prompt: "ابحث عن هذا الشكل", correct: "أحسنت! لقد وجدته.", tryAgain: "ليس تماماً. حاول مرة أخرى.", next: "الشكل التالي", restart: "العب مرة أخرى", complete: "اكتشفت الأشكال الثلاثة. أحسنت!", round: "الشكل", shapes: { circle: "دائرة", square: "مربع", triangle: "مثلث" } },
    language: "العربية", direction: "rtl", brandLabel: "نوفاكيدز", languageLabel: "اللغة",
    nav: { platform: "نظرة عامة", play: "العب", parents: "الأهل", admin: "الإدارة" },
    audience: { platform: "نوفاكيدز", play: "للأطفال · من ٢ إلى ٥ سنوات", parents: "للآباء والأوصياء", admin: "للفريق والمحتوى" },
    pages: {
      platform: { title: "عالم صغير لاكتشافات كبيرة.", description: "منصة تعليمية عائلية تنمّي الفضول والثقة والتعلّم باللعب.", notice: "لا إعلانات في مساحة الطفل، ولا تصنيفات عامة للأطفال، ولا ضغط لإطالة وقت الشاشة.", cards: [{title:"العب",description:"مساحة تعلّم هادئة ومناسبة للأطفال."},{title:"الأهل",description:"ملفات الأسرة والتقدم والموافقة وضوابط الاستخدام الصحي."},{title:"الإدارة",description:"إنشاء المحتوى ومراجعته وترجمته ونشره."}] },
      play: { title: "ماذا نكتشف اليوم؟", description: "مساحة لطيفة للاستكشاف والتدرّب والإبداع، ويمكن للكبار المشاركة.", notice: "الأنشطة للاستكشاف معاً. لا توجد درجات أو حسابات أو بيانات تقدم محفوظة للأطفال.", cards: [{title:"اللغة والقصص",description:"الكلمات والأصوات والاستماع ورواية القصص."},{title:"الأرقام والمنطق",description:"العد والأنماط والأشكال والتفكير البسيط."},{title:"الإبداع",description:"الرسم والموسيقى والخيال وصناعة الأشياء."},{title:"العلوم والاكتشاف",description:"الطبيعة والملاحظة والتجارب الفضولية."},{title:"ننمو معاً",description:"المشاعر والتعاطف والتعاون والثقة."}] },
      parents: { title: "رؤية أوضح لرحلة تعلّمهم.", description: "مساحة عائلية داعمة للملفات والتقدم والخصوصية وعادات التعلّم الصحية.", notice: "نموذج أولي فقط. لا يوجد تسجيل دخول أو سجلات أسرية أو موافقات أو بيانات تقدم.", cards: [{title:"ملفات الأسرة",description:"إدارة ملفات الأطفال التابعة للوالدين بأقل قدر من المعلومات."},{title:"نظرة على التعلّم",description:"فهم المهارات التي يستكشفها الطفل دون إطلاق أحكام عليه."},{title:"ضوابط الأسرة",description:"تحديد اللغة وإمكانية الوصول وتفضيلات الاستخدام الصحي."},{title:"الخصوصية والموافقة",description:"مراجعة الموافقات المحددة والغرض وخيارات الخصوصية."}] },
      admin: { title: "يبدأ التعلّم الجيد من خلف الكواليس.", description: "مساحة مخصصة لإدارة المحتوى بمسؤولية والإشراف على المنصة.", notice: "نموذج أولي فقط. هذا المسار عام ولا يتضمن مصادقة للموظفين أو وظائف إدارية.", cards: [{title:"إنشاء",description:"إعداد أنشطة منظمة مرتبطة بهدف تعلّمي."},{title:"مراجعة",description:"فحص الجودة التعليمية والسلامة وإمكانية الوصول وحقوق الوسائط."},{title:"ترجمة",description:"إعداد النصوص والصوت بالإنجليزية والعربية والإندونيسية."},{title:"نشر",description:"إصدار نسخة محتوى معتمدة وثابتة."}] }
    }, footer: "نموذج أولي فقط · محتوى تجريبي · دون حسابات أو تتبع أو بيانات أطفال"
  },
  id: {
    activity: { title: "Penjelajah Bentuk", instruction: "Perhatikan bentuknya, lalu pilih bentuk yang sama.", prompt: "Temukan bentuk ini", correct: "Bagus sekali! Kamu menemukannya.", tryAgain: "Belum tepat. Coba lihat lagi.", next: "Bentuk berikutnya", restart: "Main lagi", complete: "Kamu sudah menjelajahi ketiga bentuk. Hebat!", round: "Bentuk", shapes: { circle: "Lingkaran", square: "Persegi", triangle: "Segitiga" } },
    language: "Bahasa Indonesia", direction: "ltr", brandLabel: "NovaKidz", languageLabel: "Bahasa",
    nav: { platform: "Ikhtisar", play: "Bermain", parents: "Orang Tua", admin: "Admin" },
    audience: { platform: "NOVA KIDZ", play: "ANAK · USIA 2–5 TAHUN", parents: "ORANG TUA & WALI", admin: "STAF & TIM KONTEN" },
    pages: {
      platform: { title: "Dunia kecil untuk penemuan besar.", description: "Platform belajar berbasis keluarga yang menumbuhkan rasa ingin tahu, percaya diri, dan bermain bermakna.", notice: "Tanpa iklan di ruang anak, tanpa peringkat anak untuk umum, dan tanpa tekanan untuk terus menatap layar.", cards: [{title:"Bermain",description:"Ruang belajar yang tenang dan sesuai usia anak."},{title:"Orang Tua",description:"Profil keluarga, perkembangan, persetujuan, dan kontrol penggunaan sehat."},{title:"Admin",description:"Pembuatan, peninjauan, penerjemahan, dan penerbitan konten."}] },
      play: { title: "Apa yang ingin kita temukan hari ini?", description: "Tempat yang nyaman untuk menjelajah, berlatih, dan berkreasi. Orang dewasa dapat ikut serta.", notice: "Aktivitas ini untuk dijelajahi bersama. Tidak ada nilai, akun, atau data perkembangan anak yang disimpan.", cards: [{title:"Bahasa & cerita",description:"Kata, bunyi, mendengarkan, dan bercerita dengan gembira."},{title:"Angka & logika",description:"Berhitung, pola, bentuk, dan penalaran sederhana."},{title:"Kreativitas",description:"Menggambar, musik, imajinasi, dan berkarya bebas."},{title:"Sains & penemuan",description:"Alam, pengamatan, dan eksperimen sederhana."},{title:"Tumbuh bersama",description:"Emosi, empati, kerja sama, dan percaya diri."}] },
      parents: { title: "Memahami perjalanan belajar mereka.", description: "Ruang keluarga yang mendukung profil, perkembangan, privasi, dan kebiasaan belajar sehat.", notice: "Hanya prototipe. Belum ada login, data keluarga, catatan persetujuan, atau data perkembangan.", cards: [{title:"Profil keluarga",description:"Kelola profil anak milik keluarga dengan informasi seminimal mungkin."},{title:"Ikhtisar belajar",description:"Pahami keterampilan yang dijelajahi tanpa memberi label pada anak."},{title:"Kontrol keluarga",description:"Atur bahasa, aksesibilitas, dan preferensi penggunaan sehat."},{title:"Privasi & persetujuan",description:"Tinjau persetujuan berdasarkan tujuan dan pilihan privasi keluarga."}] },
      admin: { title: "Pembelajaran berkualitas dimulai di balik layar.", description: "Ruang kerja khusus untuk pengelolaan konten yang bertanggung jawab dan pengawasan platform.", notice: "Hanya prototipe. Halaman ini bersifat publik dan belum memiliki autentikasi staf atau fungsi administrasi.", cards: [{title:"Buat",description:"Susun aktivitas terstruktur berdasarkan tujuan pembelajaran."},{title:"Tinjau",description:"Periksa mutu pendidikan, keamanan, aksesibilitas, dan hak media."},{title:"Lokalisasi",description:"Siapkan teks dan audio bahasa Inggris, Arab, dan Indonesia yang telah ditinjau."},{title:"Terbitkan",description:"Terbitkan versi aktivitas yang telah disetujui dan tidak berubah."}] }
    }, footer: "Hanya prototipe · Konten sintetis · Tanpa akun, pelacakan, atau data anak"
  }
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isEnvironment(value: string): value is Environment {
  return ["platform", "play", "parents", "admin"].includes(value);
}
