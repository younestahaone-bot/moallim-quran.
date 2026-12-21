const EVERYAYAH_HUSARY = "https://everyayah.com/data/Husary_128kbps/";

function verseAudioUrl(surah, ayah) {
  const s = String(surah).padStart(3, "0");
  const a = String(ayah).padStart(3, "0");
  return `${EVERYAYAH_HUSARY}${s}${a}.mp3`;
}

const rulesData = [
  {
    title: "الإظهار الحلقي",
    chapter: 6,
    desc: "نطق النون الساكنة أو التنوين نطقاً واضحاً من غير غنة كاملة إذا جاء بعدها حرف من حروف الحلق الستة: (ء، هـ، ع، ح، غ، خ).",
    examples: [
      { verse: "مَنْ آمَنَ", surah: "سورة البقرة • آية ٦٢", note: "نون ساكنة بعدها همزة", audio: verseAudioUrl(2, 62) },
      { verse: "مِنْ هَادٍ", surah: "سورة الرعد • آية ٣٣", note: "نون ساكنة بعدها هاء", audio: verseAudioUrl(13, 33) }
    ]
  },
  {
    title: "الإدغام (بغنة / بغير غنة)",
    chapter: 7,
    desc: "إدخال النون الساكنة أو التنوين في حرف من حروف (يرملون) بحيث يصيران حرفاً واحداً مشدداً.",
    examples: [
      { verse: "مَن يَعْمَلْ", surah: "سورة الزلزلة • آية ٧", note: "إدغام بغنة", audio: verseAudioUrl(99, 7) },
      { verse: "مِن رَّبِّهِمْ", surah: "سورة البقرة • آية ٥", note: "إدغام بغير غنة", audio: verseAudioUrl(2, 5) }
    ]
  },
  {
    title: "الإقلاب",
    chapter: 8,
    desc: "قلب النون الساكنة أو التنوين ميماً مخفاة بغنة إذا جاء بعدها حرف الباء.",
    examples: [
      { verse: "مِن بَعْدِ", surah: "سورة البقرة • آية ٢٧", note: "نون ساكنة بعدها باء", audio: verseAudioUrl(2, 27) }
    ]
  },
  {
    title: "الإخفاء الحقيقي",
    chapter: 9,
    desc: "نطق النون الساكنة أو التنوين بصفة بين الإظهار والإدغام عارياً عن التشديد مع بقاء الغنة في بقية حروف الهجاء.",
    examples: [
      { verse: "مِن كُلِّ", surah: "سورة البقرة • آية ١١٦", note: "نون ساكنة بعدها كاف", audio: verseAudioUrl(2, 116) }
    ]
  }
];

const bookChapters = [
  { title: "مقدمة في علم التجويد ومراتبه", summary: "تعريف التجويد لغة واصطلاحاً، وحكم تعلمه، ومراتب التلاوة (التحقيق، الحدر، التدوير).", text: "الذكر المرجعي: «إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ»", audio: verseAudioUrl(15, 9) },
  { title: "الاستعاذة والبسملة وأوجه القراءة", summary: "صيغ الاستعاذة والبسملة وأوجه الوصل والفصل بين السور.", text: "الذكر المرجعي: «فَإِذَا قَرَأْتَ الْقُرْآنَ فَاسْتَعِذْ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ»", audio: verseAudioUrl(16, 98) },
  { title: "مخارج الحروف الرئيسية والفرعية", summary: "الجوف، الحلق، اللسان، الشفتان، والخيشوم.", text: "الذكر المرجعي: «وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا»", audio: verseAudioUrl(73, 4) },
  { title: "صفات الحروف اللازمة التي لها ضد", summary: "الجهر والهمس، الشدة والتوسط والرخاوة، الاستعلاء والاستفال، الإطباق والانفتاح، الإذلاق والإصمات.", text: "الذكر المرجعي: «لَا يَمَسُّهُ إِلَّا الْمُطَهَّرُونَ»", audio: verseAudioUrl(56, 79) },
  { title: "صفات الحروف التي لا ضد لها", summary: "الصفير، القلقلة، اللين، الانحراف، التكرير، التفشي، الاستطالة، الغنة.", text: "الذكر المرجعي: «وَسَبِّحْ بِحَمْدِ رَبِّكَ قَبْلَ طُلُوعِ الشَّمْسِ»", audio: verseAudioUrl(50, 39) },
  { title: "أحكام النون الساكنة والتنوين: الإظهار الحلقي", summary: "إظهار النون الساكنة والتنوين بوضوح عند حروف الحلق الستة: ء، هـ، ع، ح، غ، خ.", text: "الذكر المرجعي: «مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ»", audio: verseAudioUrl(2, 62) },
  { title: "الإدغام بغنة وبغير غنة", summary: "إدغام النون الساكنة والتنوين في حروف (يرملون) مع التفريق بين إدغام بغنة وإدغام بغير غنة.", text: "الذكر المرجعي: «فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ»", audio: verseAudioUrl(99, 7) },
  { title: "الإقلاب", summary: "قلب النون الساكنة والتنوين ميماً مخفاة بغنة عند حرف الباء.", text: "الذكر المرجعي: «مِن بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ»", audio: verseAudioUrl(2, 27) },
  { title: "الإخفاء الحقيقي", summary: "نطق النون الساكنة أو التنوين بصفة بين الإظهار والإدغام مع الغنة عند بقية الحروف.", text: "الذكر المرجعي: «مِن كُلِّ ثَمَرَةٍ»", audio: verseAudioUrl(2, 116) },
  { title: "أحكام الميم الساكنة", summary: "الإخفاء الشفوي، الإدغام الشفوي، والإظهار الشفوي.", text: "الذكر المرجعي: «تَرْمِيهِم بِحِجَارَةٍ»", audio: verseAudioUrl(105, 4) },
  { title: "أحكام النون والميم المشددتين", summary: "وجوب إظهار الغنة بمقدار حركتين في كل من النون والميم المشددتين.", text: "الذكر المرجعي: «إِنَّ الْإِنسَانَ لَفِي خُسْرٍ»", audio: verseAudioUrl(103, 2) },
  { title: "أحكام اللام الساكنة (لام التعريف وغيرها)", summary: "اللام القمرية واللام الشمسية، ولام الفعل والاسم والحرف والأمر.", text: "الذكر المرجعي: «الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ»", audio: verseAudioUrl(1, 2) },
  { title: "المد الطبيعي والمد الفرعي", summary: "المد الأصلي الذي لا تقوم ذات الحرف إلا به، وتقسيم المد الفرعي بسبب الهمز أو السكون.", text: "الذكر المرجعي: «قَالُوا سُبْحَانَكَ»", audio: verseAudioUrl(2, 32) },
  { title: "المد المتصل والمنفصل", summary: "أحكام المد الواجب المتصل والمد الجائز المنفصل ومد الصلة.", text: "الذكر المرجعي: «إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ»", audio: verseAudioUrl(108, 1) },
  { title: "المد اللازم الكلمي والحرفي", summary: "أقسام المد اللازم ومقدار مده ست حركات.", text: "الذكر المرجعي: «الْحَاقَّةُ»", audio: verseAudioUrl(69, 1) },
  { title: "التفخيم والترقيق", summary: "مراتب التفخيم والحروف الدائرة بين التفخيم والترقيق.", text: "الذكر المرجعي: «اللَّهُ لَا إِلَهَ إِلَّا هُوَ»", audio: verseAudioUrl(2, 255) },
  { title: "أحكام الراءات", summary: "حالات تفخيم الراء وترقيقها وجواز الوجهين.", text: "الذكر المرجعي: «وَالْفَجْرِ»", audio: verseAudioUrl(89, 1) },
  { title: "المثلان والمتقاربان والمتجانسان والمتباعدان", summary: "علاقات الحروف وأحكام الإدغام والإظهار فيها.", text: "الذكر المرجعي: «اذْهَب بِّكِتَابِي هَٰذَا»", audio: verseAudioUrl(27, 28) },
  { title: "الوقف والابتداء", summary: "أنواع الوقف الاختياري (التام، الكافي، الحسن، القبيح) وضوابط الابتداء.", text: "الذكر المرجعي: «ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ»", audio: verseAudioUrl(2, 2) },
  { title: "المقطوع والموصول والتاءات", summary: "مواضع القطع والوصل في المصحف وتاء التأنيث المفتوحة والمربوطة.", text: "الذكر المرجعي: «أَلَّا تَعْبُدُوا الشَّيْطَانَ»", audio: verseAudioUrl(36, 60) },
  { title: "الهمزات والروم والإشمام والاختلاس", summary: "أحكام الهمز في الوصل والوقف وكيفيات الإشارة الحركية عند الوقف.", text: "الذكر المرجعي: «لَا تَأْمَنَّا عَلَىٰ يُوسُفَ»", audio: verseAudioUrl(12, 11) }
];

let currentIndex = 0;
let activeExampleIndex = null;
let currentChapterNum = 1;
let currentAudioSource = null;

const player = document.getElementById("reciterPlayer");

function updateExampleHighlight() {
  const boxes = document.querySelectorAll("#examplesList .example-box");
  const rule = rulesData[currentIndex];
  boxes.forEach((box, idx) => {
    const isPlaying = activeExampleIndex === idx && !player.paused;
    box.classList.toggle("playing", isPlaying);
    const metaLabel = box.querySelector(".example-meta span:last-child");
    if (metaLabel && rule?.examples?.[idx]) {
      metaLabel.textContent = isPlaying ? "⏸ يعمل الآن" : rule.examples[idx].note;
    }
  });
}

function updateAudioButtons() {
  const readerAudioBtn = document.getElementById("readerAudioBtn");
  const chapterBox = document.getElementById("chapterTextBox");
  const isChapterPlaying = currentAudioSource === `chapter-${currentChapterNum}` && !player.paused;

  if (readerAudioBtn) {
    readerAudioBtn.textContent = isChapterPlaying ? "⏸ إيقاف التلاوة" : "▶ تشغيل بصوت الحصري";
    readerAudioBtn.classList.toggle("playing", isChapterPlaying);
  }
  if (chapterBox) {
    chapterBox.classList.toggle("playing", isChapterPlaying);
  }
  updateExampleHighlight();
}

function playHusaryAudio(url, sourceId, label) {
  const status = document.getElementById("audioStatus");
  if (currentAudioSource === sourceId && !player.paused) {
    stopAudio();
    return;
  }

  if (!navigator.onLine) {
    if (status) status.textContent = "أنت في وضع عدم الاتصال (أوفلاين) — يتطلب تشغيل صوت الحصري اتصالاً بالإنترنت.";
    currentAudioSource = null;
    activeExampleIndex = null;
    updateAudioButtons();
    return;
  }

  currentAudioSource = sourceId;
  player.src = url;
  if (status) status.textContent = `جاري تشغيل: ${label} (بصوت الحصري)...`;

  player.play().then(() => {
    updateAudioButtons();
  }).catch(() => {
    if (status) status.textContent = "تعذر تشغيل الصوت (تأكد من الاتصال بالإنترنت لتشغيل تلاوة الحصري).";
    currentAudioSource = null;
    activeExampleIndex = null;
    updateAudioButtons();
  });
}

function stopAudio() {
  player.pause();
  player.currentTime = 0;
  currentAudioSource = null;
  activeExampleIndex = null;
  const status = document.getElementById("audioStatus");
  if (status) status.textContent = "تم إيقاف التشغيل.";
  updateAudioButtons();
}

player.addEventListener("ended", () => {
  currentAudioSource = null;
  activeExampleIndex = null;
  const status = document.getElementById("audioStatus");
  if (status) status.textContent = "انتهت التلاوة.";
  updateAudioButtons();
});

function renderRulesBar() {
  const bar = document.getElementById("rulesBar");
  bar.innerHTML = rulesData.map((rule, idx) => `
    <button type="button" class="rule-chip ${idx === currentIndex ? "active" : ""}" onclick="selectRule(${idx})">
      ${rule.title}
    </button>
  `).join("");
}

function renderChapterReader(chapterNum, keepListPosition = false) {
  currentChapterNum = Math.min(Math.max(Number(chapterNum) || 1, 1), bookChapters.length);
  const ch = bookChapters[currentChapterNum - 1];
  const reader = document.getElementById("chapterReader");
  reader.innerHTML = `
    <span class="chapter-reader-badge">الفصل ${currentChapterNum} من ${bookChapters.length}</span>
    <h3>${ch.title}</h3>
    <p>${ch.summary}</p>
    <div class="chapter-text-box" id="chapterTextBox" onclick="toggleCurrentChapterAudio()">${ch.text}</div>
  `;
  reader.scrollTop = 0;

  document.querySelectorAll(".chapter-card").forEach((el, i) => {
    el.classList.toggle("highlighted", i + 1 === currentChapterNum);
  });

  if (!keepListPosition) {
    const activeCard = document.getElementById(`chapter-${currentChapterNum}`);
    if (activeCard) {
      activeCard.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  updateAudioButtons();
}

function toggleCurrentChapterAudio() {
  const ch = bookChapters[currentChapterNum - 1];
  if (!ch) return;
  playHusaryAudio(ch.audio, `chapter-${currentChapterNum}`, `الفصل ${currentChapterNum}: ${ch.title}`);
}

function renderBookChapters() {
  const container = document.getElementById("bookChaptersList");
  container.innerHTML = bookChapters.map((ch, idx) => {
    const num = idx + 1;
    return `
      <button type="button" class="chapter-card ${num === currentChapterNum ? "highlighted" : ""}" id="chapter-${num}" onclick="selectChapterFromList(${num})">
        <strong>الفصل ${num}: ${ch.title}</strong>
        <span>${ch.summary}</span>
      </button>
    `;
  }).join("");
}

function renderIndexModalList() {
  const list = document.getElementById("indexModalList");
  list.innerHTML = bookChapters.map((ch, idx) => {
    const chapterNum = idx + 1;
    return `
      <button type="button" class="index-item" onclick="openBookAtChapter(${chapterNum})">
        <span>الفصل ${chapterNum}: ${ch.title}</span>
        <span>←</span>
      </button>
    `;
  }).join("");
}

function renderRuleCard() {
  const rule = rulesData[currentIndex];
  document.getElementById("ruleTitle").textContent = rule.title;
  document.getElementById("ruleDesc").textContent = rule.desc;

  const list = document.getElementById("examplesList");
  list.innerHTML = rule.examples.map((ex, idx) => {
    const isPlaying = activeExampleIndex === idx && !player.paused;
    return `
      <div class="example-box ${isPlaying ? "playing" : ""}" onclick="playExample(${idx})">
        <div class="example-verse">${ex.verse}</div>
        <div class="example-meta">
          <span>${ex.surah}</span>
          <span>${isPlaying ? "⏸ يعمل الآن" : ex.note}</span>
        </div>
      </div>
    `;
  }).join("");

  renderRulesBar();
}

function selectRule(idx) {
  currentIndex = idx;
  activeExampleIndex = null;
  renderRuleCard();
}

function prevRule() {
  currentIndex = (currentIndex - 1 + rulesData.length) % rulesData.length;
  activeExampleIndex = null;
  renderRuleCard();
}

function nextRule() {
  currentIndex = (currentIndex + 1) % rulesData.length;
  activeExampleIndex = null;
  renderRuleCard();
}

function playExample(idx) {
  const rule = rulesData[currentIndex];
  const ex = rule?.examples?.[idx];
  if (!ex) return;
  activeExampleIndex = idx;
  playHusaryAudio(ex.audio, `rule-${currentIndex}-${idx}`, `${ex.verse} (${ex.surah})`);
}

function selectChapterFromList(chapterNum) {
  renderChapterReader(chapterNum, true);
}

function openBookAtChapter(chapterNum) {
  closeIndexModal();
  const modal = document.getElementById("bookModal");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  renderChapterReader(chapterNum, false);
}

function prevChapterReader() {
  const prev = currentChapterNum > 1 ? currentChapterNum - 1 : bookChapters.length;
  renderChapterReader(prev, false);
}

function nextChapterReader() {
  const next = currentChapterNum < bookChapters.length ? currentChapterNum + 1 : 1;
  renderChapterReader(next, false);
}

function openBookModal() {
  const currentChapter = rulesData[currentIndex]?.chapter || 1;
  openBookAtChapter(currentChapter);
}

function closeBookModal() {
  document.getElementById("bookModal").classList.remove("open");
  document.body.style.overflow = "";
}

function openIndexModal() {
  closeBookModal();
  renderIndexModalList();
  document.getElementById("indexModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeIndexModal() {
  document.getElementById("indexModal").classList.remove("open");
  document.body.style.overflow = "";
}

function toggleIndexModal() {
  const modal = document.getElementById("indexModal");
  if (modal.classList.contains("open")) {
    closeIndexModal();
  } else {
    openIndexModal();
  }
}

document.getElementById("bookModal").addEventListener("click", (e) => {
  if (e.target.id === "bookModal") {
    closeBookModal();
  }
});

document.getElementById("indexModal").addEventListener("click", (e) => {
  if (e.target.id === "indexModal") {
    closeIndexModal();
  }
});

renderBookChapters();
renderIndexModalList();
renderChapterReader(1, true);
renderRuleCard();
