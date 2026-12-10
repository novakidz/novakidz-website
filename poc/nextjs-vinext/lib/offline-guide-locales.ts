import type { Locale } from "./i18n";

export type OfflineGuideCopy = {
  title: string;
  idea: string;
  prep: string;
  materials: string;
  steps: string[];
  alternatives: string[];
  safety: string[];
  reflection: string[];
};

/**
 * Indonesian and Arabic copy reviewed by the project owner for language and meaning
 * on 10 Dec 2026. This does not constitute independent safeguarding approval.
 * Re-review after any material content change; retain safety review as a separate gate.
 */
export const offlineGuideTranslations: Partial<Record<Locale, Record<string, OfflineGuideCopy>>> = {
  id: {
    sound: {
      title: "Berburu Suara Kecil",
      idea: "Kenali bersama suara yang akrab, lalu hubungkan dengan gambar atau kata.",
      prep: "Pilih tempat yang tenang dan akrab, lalu dampingi anak selama kegiatan.",
      materials: "Tidak perlu alat. Orang dewasa dapat menirukan suara burung dengan lembut atau menyebutkan sebuah gambar.",
      steps: ["Berhenti sejenak dan dengarkan satu suara sehari-hari yang dikenal.", "Ajak anak menunjuk, melihat, memberi isyarat, atau menyebutkan apa yang ia perhatikan.", "Jika anak lebih suka suasana tenang, lihat dan sebutkan sebuah gambar bersama.", "Akhiri kapan pun anak sudah siap."],
      alternatives: ["Gunakan kegiatan menyebutkan gambar sebagai pengganti mendengarkan suara.", "Terima respons berupa melihat, menunjuk, memberi isyarat, atau mendengarkan penjelasan orang dewasa."],
      safety: ["Orang dewasa membuat suara dengan lembut; hindari suara mendadak atau keras.", "Jangan merekam atau mengunggah suara."],
      reflection: ["Apa yang kamu perhatikan?", "Maukah kita mendengarkan lagi atau melihat gambar lain?"]
    },
    count: {
      title: "Menghitung Buah",
      idea: "Berlatih menghitung tiga gambar apel bersama-sama.",
      prep: "Gunakan gambar besar dari kegiatan, atau tunjuk tiga benda besar dan aman di sekitar.",
      materials: "Tidak perlu alat; gunakan gambar apel.",
      steps: ["Tunjuk apel pertama dan ucapkan “satu”.", "Tunjuk apel kedua dan ucapkan “dua”.", "Tunjuk apel ketiga dan ucapkan “tiga”.", "Ajak anak menghitung bersama, menunjuk, mengamati, atau berhenti."],
      alternatives: ["Orang dewasa dapat menunjuk dan menghitung dengan suara.", "Gunakan gambar saja; tidak perlu benda sungguhan."],
      safety: ["Jangan gunakan potongan makanan kecil atau benda lepas yang kecil.", "Orang dewasa harus mendampingi jika menggunakan benda apa pun."],
      reflection: ["Ada berapa apel yang kita hitung?", "Maukah kita menghitung bersama sekali lagi?"]
    },
    garden: {
      title: "Membayangkan Taman",
      idea: "Bayangkan taman dalam bentuk apa pun; tidak ada satu gambaran yang paling benar.",
      prep: "Ajak anak membayangkan sebuah taman. Menggambar hanya pilihan, bukan keharusan.",
      materials: "Kertas dan alat gambar yang sesuai usia boleh digunakan jika dipilih dan disiapkan oleh orang dewasa.",
      steps: ["Tanyakan apa yang ingin anak hadirkan di taman khayalannya.", "Ajak anak menggambar, bercerita, memberi isyarat, menunjuk, atau membayangkannya saja.", "Ikuti gagasan anak tanpa mengoreksi atau menuntut gambar selesai.", "Tawarkan gagasan lain atau akhiri kapan pun anak siap."],
      alternatives: ["Bayangkan atau ceritakan taman bersama-sama.", "Tunjuk bagian-bagian pada gambar yang sesuai atau bantu anak menggambar."],
      safety: ["Tidak perlu menggunakan benih, tanah, pupuk, alat, tanaman yang tidak dikenal, atau potongan kerajinan kecil.", "Orang dewasa memilih dan mendampingi penggunaan alat gambar."],
      reflection: ["Apa yang ingin kamu ada di tamanmu?", "Maukah kamu bercerita tentang satu idemu?"]
    },
    seed: {
      title: "Dari Benih Menjadi Tanaman",
      idea: "Amati bagian-bagian yang terlihat pada gambar tanaman atau tanaman yang sudah tumbuh.",
      prep: "Pilih gambar yang sesuai atau tanaman yang sudah tumbuh untuk diamati bersama anak.",
      materials: "Gambar tanaman atau tanaman yang sudah tumbuh untuk diamati bersama orang dewasa, jika tersedia.",
      steps: ["Amati bersama gambar atau tanaman yang sudah tumbuh.", "Ajak anak memperhatikan daun, batang, atau warnanya.", "Bandingkan bagian yang terlihat dengan salah satu gambar tahap pertumbuhan.", "Biarkan anak menunjuk, bercerita, bertanya, atau mengakhiri kegiatan."],
      alternatives: ["Gunakan gambar yang jelas dan penjelasan lisan tanpa menyentuh tanaman.", "Terima respons berupa melihat, menunjuk, memberi isyarat, atau mendengarkan penjelasan orang dewasa."],
      safety: ["Jangan memegang benih lepas, benda kecil, bahan tambahan tanah, pupuk, alat, atau tanaman yang tidak dikenal.", "Jangan mencicipi tanaman atau bagiannya; orang dewasa tetap mendampingi."],
      reflection: ["Apa yang terlihat berbeda?", "Bagian tanaman mana yang kamu perhatikan?"]
    },
    kindness: {
      title: "Satu Momen Kebaikan",
      idea: "Bicarakan cara peduli dalam situasi sehari-hari yang sederhana.",
      prep: "Pilih waktu yang tenang dan biarkan anak memutuskan apakah ingin ikut berbincang.",
      materials: "Tidak perlu alat.",
      steps: ["Ceritakan situasi sederhana, misalnya balok-balok jatuh saat seorang teman sedang menyusunnya.", "Tanyakan bagaimana perasaan teman itu; jelaskan bahwa ada beberapa kemungkinan jawaban.", "Ajak anak memikirkan satu tindakan baik, atau cukup dengarkan bersama.", "Ingatkan anak bahwa orang dewasa tepercaya dapat membantu."],
      alternatives: ["Anak boleh menunjuk gambar perasaan, mendengarkan, mengamati, atau melewati kegiatan.", "Orang dewasa dapat memberi contoh tanpa meminta anak menceritakan perasaan pribadinya."],
      safety: ["Jangan pernah mewajibkan anak menceritakan pengalaman pribadi.", "Anak tidak bertanggung jawab memperbaiki perasaan orang lain atau menyelesaikan situasi yang tidak aman."],
      reflection: ["Apa yang mungkin dibutuhkan seseorang?", "Maukah kamu berbagi ide, atau kita akhiri di sini?"]
    }
  },
  ar: {
    sound: {
      title: "رحلة البحث عن الأصوات الصغيرة",
      idea: "لاحظوا معاً صوتاً مألوفاً، ثم اربطوه بصورة أو كلمة.",
      prep: "اختاروا مكاناً هادئاً ومألوفاً، وابقوا بجانب الطفل طوال النشاط.",
      materials: "لا حاجة إلى أدوات. يمكن للكبير تقليد صوت طائر بهدوء أو تسمية صورة.",
      steps: ["توقفوا قليلاً واستمعوا إلى صوت يومي مألوف.", "ادعوا الطفل إلى الإشارة أو النظر أو استخدام حركة أو تسمية ما لاحظه.", "إذا فضّل الطفل الهدوء، فتأملوا صورة وسمّوها معاً بدلاً من الاستماع.", "أنهوا النشاط عندما يكون الطفل مستعداً."],
      alternatives: ["استخدموا تسمية الصور بدلاً من الاستماع إلى الأصوات.", "اقبلوا النظر أو الإشارة أو الحركة أو وصف الكبير للنشاط."],
      safety: ["يصدر الكبير أي صوت بلطف؛ تجنبوا الأصوات المفاجئة أو المرتفعة.", "لا تسجلوا الأصوات ولا ترفعوها إلى الإنترنت."],
      reflection: ["ماذا لاحظت؟", "هل ترغب في الاستماع مرة أخرى أو النظر إلى صورة أخرى؟"]
    },
    count: {
      title: "نعدّ الفاكهة",
      idea: "تدرّبوا معاً على عدّ ثلاث صور للتفاح.",
      prep: "استخدموا الصور الكبيرة في النشاط، أو أشيروا إلى ثلاثة أشياء كبيرة وآمنة بالقرب منكم.",
      materials: "لا حاجة إلى أدوات؛ استخدموا صور التفاح.",
      steps: ["أشيروا إلى التفاحة الأولى وقولوا «واحد».", "أشيروا إلى التفاحة الثانية وقولوا «اثنان».", "أشيروا إلى التفاحة الثالثة وقولوا «ثلاثة».", "ادعوا الطفل إلى العد معكم أو الإشارة أو المشاهدة أو التوقف."],
      alternatives: ["يمكن للكبير أن يشير ويعدّ بصوت مسموع.", "استخدموا الصور فقط؛ لا حاجة إلى أشياء حقيقية."],
      safety: ["لا تستخدموا قطع طعام صغيرة أو أشياء صغيرة سائبة.", "يجب أن يشرف كبير على استخدام أي أشياء."],
      reflection: ["كم تفاحة عددنا؟", "هل ترغب في أن نعدّ معاً مرة أخرى؟"]
    },
    garden: {
      title: "لنتخيّل حديقة",
      idea: "تخيّلوا أي نوع من الحدائق؛ فلا توجد صورة واحدة صحيحة.",
      prep: "ادعوا الطفل إلى تخيّل حديقة. الرسم اختياري.",
      materials: "يمكن استخدام ورق وأدوات رسم مناسبة للعمر يختارها الكبير، إذا رغبتم.",
      steps: ["اسألوا الطفل عمّا يودّ وجوده في حديقة من خياله.", "ادعوه إلى الرسم أو الوصف أو الإشارة أو النظر أو الاكتفاء بالتخيّل.", "اتبعوا أفكاره دون تصحيحها أو مطالبته بإكمال رسم.", "اقترحوا فكرة أخرى أو أنهوا النشاط عندما يكون مستعداً."],
      alternatives: ["تخيّلوا الحديقة أو تحدثوا عنها معاً.", "أشيروا إلى عناصر في صورة مناسبة أو ساعدوا الطفل في الرسم."],
      safety: ["لا حاجة إلى بذور أو تربة أو سماد أو أدوات أو نباتات مجهولة أو قطع أشغال يدوية صغيرة.", "يختار الكبير أدوات الرسم ويشرف على استخدامها."],
      reflection: ["ماذا تودّ أن يكون في حديقتك؟", "هل ترغب في أن تخبرني عن إحدى أفكارك؟"]
    },
    seed: {
      title: "من بذرة إلى نبتة",
      idea: "لاحظوا السمات الظاهرة في صورة نبتة أو في نبتة مكتملة النمو.",
      prep: "اختاروا صورة مناسبة أو نبتة مكتملة النمو ليتأملها الطفل معكم.",
      materials: "يمكن استخدام صورة لنبتة أو نبتة مكتملة النمو لملاحظتها مع كبير.",
      steps: ["تأملوا معاً صورة أو نبتة مكتملة النمو.", "ادعوا الطفل إلى ملاحظة ورقة أو ساق أو لون.", "قارنوا ما ترونه بإحدى صور مراحل النمو.", "اتركوا للطفل حرية الإشارة أو الوصف أو طرح سؤال أو إنهاء النشاط."],
      alternatives: ["استخدموا صورة واضحة ووصفاً شفهياً بدلاً من لمس النبتة.", "اقبلوا النظر أو الإشارة أو الحركة أو وصف الكبير."],
      safety: ["لا تتعاملوا مع بذور سائبة أو أجزاء صغيرة أو إضافات التربة أو السماد أو الأدوات أو النباتات المجهولة.", "لا تتذوقوا أي نبات أو جزء منه؛ ويجب أن يشرف كبير على النشاط."],
      reflection: ["ما الشيء المختلف الذي تلاحظه؟", "أي جزء من النبتة لفت انتباهك؟"]
    },
    kindness: {
      title: "لحظة من اللطف",
      idea: "تحدثوا عن تصرف لطيف في موقف يومي بسيط.",
      prep: "اختاروا وقتاً هادئاً واتركوا للطفل حرية المشاركة في الحديث أو عدمها.",
      materials: "لا حاجة إلى أدوات.",
      steps: ["صفوا موقفاً بسيطاً، مثل سقوط المكعبات بينما يبني بها صديق.", "اسألوا كيف قد يشعر الصديق، واشرحوا أن الإجابات قد تختلف.", "ادعوا الطفل إلى اقتراح تصرف لطيف، أو اكتفوا بالاستماع معاً.", "ذكّروا الطفل بأن بإمكانه طلب المساعدة من كبير يثق به."],
      alternatives: ["يمكن للطفل الإشارة إلى شعور أو الاستماع أو الملاحظة أو تخطي النشاط.", "يمكن للكبير تقديم مثال دون مطالبة الطفل بالكشف عن مشاعره الشخصية."],
      safety: ["لا تطلبوا من الطفل أبداً الإفصاح عن تجارب شخصية.", "ليس الطفل مسؤولاً عن إصلاح مشاعر الآخرين أو حل موقف غير آمن."],
      reflection: ["ما الذي قد يحتاج إليه شخص ما؟", "هل ترغب في مشاركة فكرة أم نكتفي بهذا القدر؟"]
    }
  }
};
