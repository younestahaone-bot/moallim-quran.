window.addEventListener("error", function(ev) {
    try { console.warn("App error guarded:", ev.message || ev); } catch (_) {}
});
const STORAGE_KEY = "younis_quran_last_reading_v4";
const TOTAL_PAGES = 604;

// فهرس الـ 114 سورة بالترتيب حسب مصحف المدينة المنورة
const surahCatalog = [
    { num: 1, name: "الفاتحة", juz: 1, page: 1, type: "مكية", verses: 7 },
    { num: 2, name: "البقرة", juz: 1, page: 2, type: "مدنية", verses: 286 },
    { num: 3, name: "آل عمران", juz: 3, page: 50, type: "مدنية", verses: 200 },
    { num: 4, name: "النساء", juz: 4, page: 77, type: "مدنية", verses: 176 },
    { num: 5, name: "المائدة", juz: 6, page: 106, type: "مدنية", verses: 120 },
    { num: 6, name: "الأنعام", juz: 7, page: 128, type: "مكية", verses: 165 },
    { num: 7, name: "الأعراف", juz: 8, page: 151, type: "مكية", verses: 206 },
    { num: 8, name: "الأنفال", juz: 9, page: 177, type: "مدنية", verses: 75 },
    { num: 9, name: "التوبة", juz: 10, page: 187, type: "مدنية", verses: 129 },
    { num: 10, name: "يونس", juz: 11, page: 208, type: "مكية", verses: 109 },
    { num: 11, name: "هود", juz: 11, page: 221, type: "مكية", verses: 123 },
    { num: 12, name: "يوسف", juz: 12, page: 235, type: "مكية", verses: 111 },
    { num: 13, name: "الرعد", juz: 13, page: 249, type: "مدنية", verses: 43 },
    { num: 14, name: "إبراهيم", juz: 13, page: 255, type: "مكية", verses: 52 },
    { num: 15, name: "الحجر", juz: 14, page: 262, type: "مكية", verses: 99 },
    { num: 16, name: "النحل", juz: 14, page: 267, type: "مكية", verses: 128 },
    { num: 17, name: "الإسراء", juz: 15, page: 282, type: "مكية", verses: 111 },
    { num: 18, name: "الكهف", juz: 15, page: 293, type: "مكية", verses: 110 },
    { num: 19, name: "مريم", juz: 16, page: 305, type: "مكية", verses: 98 },
    { num: 20, name: "طه", juz: 16, page: 312, type: "مكية", verses: 135 },
    { num: 21, name: "الأنبياء", juz: 17, page: 322, type: "مكية", verses: 112 },
    { num: 22, name: "الحج", juz: 17, page: 332, type: "مدنية", verses: 78 },
    { num: 23, name: "المؤمنون", juz: 18, page: 342, type: "مكية", verses: 118 },
    { num: 24, name: "النور", juz: 18, page: 350, type: "مدنية", verses: 64 },
    { num: 25, name: "الفرقان", juz: 18, page: 359, type: "مكية", verses: 77 },
    { num: 26, name: "الشعراء", juz: 19, page: 367, type: "مكية", verses: 227 },
    { num: 27, name: "النمل", juz: 19, page: 377, type: "مكية", verses: 93 },
    { num: 28, name: "القصص", juz: 20, page: 385, type: "مكية", verses: 88 },
    { num: 29, name: "العنكبوت", juz: 20, page: 396, type: "مكية", verses: 69 },
    { num: 30, name: "الروم", juz: 21, page: 404, type: "مكية", verses: 60 },
    { num: 31, name: "لقمان", juz: 21, page: 411, type: "مكية", verses: 34 },
    { num: 32, name: "السجدة", juz: 21, page: 415, type: "مكية", verses: 30 },
    { num: 33, name: "الأحزاب", juz: 21, page: 418, type: "مدنية", verses: 73 },
    { num: 34, name: "سبأ", juz: 22, page: 428, type: "مكية", verses: 54 },
    { num: 35, name: "فاطر", juz: 22, page: 434, type: "مكية", verses: 45 },
    { num: 36, name: "يس", juz: 22, page: 440, type: "مكية", verses: 83 },
    { num: 37, name: "الصافات", juz: 23, page: 446, type: "مكية", verses: 182 },
    { num: 38, name: "ص", juz: 23, page: 453, type: "مكية", verses: 88 },
    { num: 39, name: "الزمر", juz: 23, page: 458, type: "مكية", verses: 75 },
    { num: 40, name: "غافر", juz: 24, page: 467, type: "مكية", verses: 85 },
    { num: 41, name: "فصلت", juz: 24, page: 477, type: "مكية", verses: 54 },
    { num: 42, name: "الشورى", juz: 25, page: 483, type: "مكية", verses: 53 },
    { num: 43, name: "الزخرف", juz: 25, page: 489, type: "مكية", verses: 89 },
    { num: 44, name: "الدخان", juz: 25, page: 496, type: "مكية", verses: 59 },
    { num: 45, name: "الجاثية", juz: 25, page: 499, type: "مكية", verses: 37 },
    { num: 46, name: "الأحقاف", juz: 26, page: 502, type: "مكية", verses: 35 },
    { num: 47, name: "محمد", juz: 26, page: 507, type: "مدنية", verses: 38 },
    { num: 48, name: "الفتح", juz: 26, page: 511, type: "مدنية", verses: 29 },
    { num: 49, name: "الحجرات", juz: 26, page: 515, type: "مدنية", verses: 18 },
    { num: 50, name: "ق", juz: 26, page: 518, type: "مكية", verses: 45 },
    { num: 51, name: "الذاريات", juz: 26, page: 520, type: "مكية", verses: 60 },
    { num: 52, name: "الطور", juz: 27, page: 523, type: "مكية", verses: 49 },
    { num: 53, name: "النجم", juz: 27, page: 526, type: "مكية", verses: 62 },
    { num: 54, name: "القمر", juz: 27, page: 528, type: "مكية", verses: 55 },
    { num: 55, name: "الرحمن", juz: 27, page: 531, type: "مدنية", verses: 78 },
    { num: 56, name: "الواقعة", juz: 27, page: 534, type: "مكية", verses: 96 },
    { num: 57, name: "الحديد", juz: 27, page: 537, type: "مدنية", verses: 29 },
    { num: 58, name: "المجادلة", juz: 28, page: 542, type: "مدنية", verses: 22 },
    { num: 59, name: "الحشر", juz: 28, page: 545, type: "مدنية", verses: 24 },
    { num: 60, name: "الممتحنة", juz: 28, page: 549, type: "مدنية", verses: 13 },
    { num: 61, name: "الصف", juz: 28, page: 551, type: "مدنية", verses: 14 },
    { num: 62, name: "الجمعة", juz: 28, page: 553, type: "مدنية", verses: 11 },
    { num: 63, name: "المنافقون", juz: 28, page: 554, type: "مدنية", verses: 11 },
    { num: 64, name: "التغابن", juz: 28, page: 556, type: "مدنية", verses: 18 },
    { num: 65, name: "الطلاق", juz: 28, page: 558, type: "مدنية", verses: 12 },
    { num: 66, name: "التحريم", juz: 28, page: 560, type: "مدنية", verses: 12 },
    { num: 67, name: "الملك", juz: 29, page: 562, type: "مكية", verses: 30 },
    { num: 68, name: "القلم", juz: 29, page: 564, type: "مكية", verses: 52 },
    { num: 69, name: "الحاقة", juz: 29, page: 566, type: "مكية", verses: 52 },
    { num: 70, name: "المعارج", juz: 29, page: 568, type: "مكية", verses: 44 },
    { num: 71, name: "نوح", juz: 29, page: 570, type: "مكية", verses: 28 },
    { num: 72, name: "الجن", juz: 29, page: 572, type: "مكية", verses: 28 },
    { num: 73, name: "المزمل", juz: 29, page: 574, type: "مكية", verses: 20 },
    { num: 74, name: "المدثر", juz: 29, page: 575, type: "مكية", verses: 56 },
    { num: 75, name: "القيامة", juz: 29, page: 577, type: "مكية", verses: 40 },
    { num: 76, name: "الإنسان", juz: 29, page: 578, type: "مدنية", verses: 31 },
    { num: 77, name: "المرسلات", juz: 29, page: 580, type: "مكية", verses: 50 },
    { num: 78, name: "النبأ", juz: 30, page: 582, type: "مكية", verses: 40 },
    { num: 79, name: "النازعات", juz: 30, page: 583, type: "مكية", verses: 46 },
    { num: 80, name: "عبس", juz: 30, page: 585, type: "مكية", verses: 42 },
    { num: 81, name: "التكوير", juz: 30, page: 586, type: "مكية", verses: 29 },
    { num: 82, name: "الانفطار", juz: 30, page: 587, type: "مكية", verses: 19 },
    { num: 83, name: "المطففين", juz: 30, page: 587, type: "مكية", verses: 36 },
    { num: 84, name: "الانشقاق", juz: 30, page: 589, type: "مكية", verses: 25 },
    { num: 85, name: "البروج", juz: 30, page: 590, type: "مكية", verses: 22 },
    { num: 86, name: "الطارق", juz: 30, page: 591, type: "مكية", verses: 17 },
    { num: 87, name: "الأعلى", juz: 30, page: 591, type: "مكية", verses: 19 },
    { num: 88, name: "الغاشية", juz: 30, page: 592, type: "مكية", verses: 26 },
    { num: 89, name: "الفجر", juz: 30, page: 593, type: "مكية", verses: 30 },
    { num: 90, name: "البلد", juz: 30, page: 594, type: "مكية", verses: 20 },
    { num: 91, name: "الشمس", juz: 30, page: 595, type: "مكية", verses: 15 },
    { num: 92, name: "الليل", juz: 30, page: 595, type: "مكية", verses: 21 },
    { num: 93, name: "الضحى", juz: 30, page: 596, type: "مكية", verses: 11 },
    { num: 94, name: "الشرح", juz: 30, page: 596, type: "مكية", verses: 8 },
    { num: 95, name: "التين", juz: 30, page: 597, type: "مكية", verses: 8 },
    { num: 96, name: "العلق", juz: 30, page: 597, type: "مكية", verses: 19 },
    { num: 97, name: "القدر", juz: 30, page: 598, type: "مكية", verses: 5 },
    { num: 98, name: "البينة", juz: 30, page: 598, type: "مدنية", verses: 8 },
    { num: 99, name: "الزلزلة", juz: 30, page: 599, type: "مدنية", verses: 8 },
    { num: 100, name: "العاديات", juz: 30, page: 599, type: "مكية", verses: 11 },
    { num: 101, name: "القارعة", juz: 30, page: 600, type: "مكية", verses: 11 },
    { num: 102, name: "التكاثر", juz: 30, page: 600, type: "مكية", verses: 8 },
    { num: 103, name: "العصر", juz: 30, page: 601, type: "مكية", verses: 3 },
    { num: 104, name: "الهمزة", juz: 30, page: 601, type: "مكية", verses: 9 },
    { num: 105, name: "الفيل", juz: 30, page: 601, type: "مكية", verses: 5 },
    { num: 106, name: "قريش", juz: 30, page: 602, type: "مكية", verses: 4 },
    { num: 107, name: "الماعون", juz: 30, page: 602, type: "مكية", verses: 7 },
    { num: 108, name: "الكوثر", juz: 30, page: 602, type: "مكية", verses: 3 },
    { num: 109, name: "الكافرون", juz: 30, page: 603, type: "مكية", verses: 6 },
    { num: 110, name: "النصر", juz: 30, page: 603, type: "مدنية", verses: 3 },
    { num: 111, name: "المسد", juz: 30, page: 603, type: "مكية", verses: 5 },
    { num: 112, name: "الإخلاص", juz: 30, page: 604, type: "مكية", verses: 4 },
    { num: 113, name: "الفلق", juz: 30, page: 604, type: "مكية", verses: 5 },
    { num: 114, name: "الناس", juz: 30, page: 604, type: "مكية", verses: 6 }
];

const localPages = {
    1: {
        page: 1,
        juz: "الجزء ١",
        hizb: "الحزب ١",
        blocks: [
            { type: "surah", surahNum: 1, name: "سُورَةُ الْفَاتِحَة", basmala: false },
            { type: "ayah", surahNum: 1, ayahNum: 1, audioId: "001001", html: `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِي<span class="t-madd">مِ</span>`, tafsir: "أبتدئ قراءتي باسم الله مستعيناً به.", reason: "افتتاح الكتاب بالبسملة." },
            { type: "ayah", surahNum: 1, ayahNum: 2, audioId: "001002", html: `الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِي<span class="t-madd">نَ</span>`, tafsir: "الثناء الكامل والشكر لله وحده.", reason: "تقرير ربوبية الله للعالمين." },
            { type: "ayah", surahNum: 1, ayahNum: 3, audioId: "001003", html: `الرَّحْمَٰنِ الرَّحِي<span class="t-madd">مِ</span>`, tafsir: "تأكيد على سعة رحمة الله.", reason: "بيان رحمة الله بعباده." },
            { type: "ayah", surahNum: 1, ayahNum: 4, audioId: "001004", html: `مَالِكِ يَوْمِ الدِّي<span class="t-madd">نِ</span>`, tafsir: "المتصرف وحده يوم الحساب.", reason: "التذكير بيوم الجزاء." },
            { type: "ayah", surahNum: 1, ayahNum: 5, audioId: "001005", html: `إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِي<span class="t-madd">نُ</span>`, tafsir: "نخصك وحدك بالعبادة والاستعانة.", reason: "جوهر التوحيد والإخلاص." },
            { type: "ayah", surahNum: 1, ayahNum: 6, audioId: "001006", html: `اهْدِنَا الصِّرَاطَ الْمُسْتَقِي<span class="t-madd">مَ</span>`, tafsir: "ثبتنا على الطريق المستقيم.", reason: "أعظم دعاء في الصلاة." },
            { type: "ayah", surahNum: 1, ayahNum: 7, audioId: "001007", html: `صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّ<span class="t-madd">الِّي</span><span class="t-madd">نَ</span>`, tafsir: "طريق الصالحين لا أهل الغضب والضلال.", reason: "بيان منهج النجاة." }
        ]
    }
};

const RECITERS = [
    { id: "Husary_128kbps", name: "محمود خليل الحصري" },
    { id: "Husary_Mujawwad_128kbps", name: "الحصري (مجود)" },
    { id: "Husary_128kbps_Muallim", name: "الحصري (المعلم)" },
    { id: "Minshawy_Murattal_128kbps", name: "محمد صديق المنشاوي" },
    { id: "Minshawy_Mujawwad_128kbps", name: "المنشاوي (مجود)" },
    { id: "Alafasy_128kbps", name: "مشاري راشد العفاسي" },
    { id: "Abdul_Basit_Murattal_192kbps", name: "عبد الباسط عبد الصمد" },
    { id: "Abdul_Basit_Mujawwad_128kbps", name: "عبد الباسط (مجود)" },
    { id: "Maher_AlMuaiqly_128kbps", name: "ماهر المعيقلي" },
    { id: "Sudais_128kbps", name: "عبد الرحمن السديس" },
    { id: "Shuraym_128kbps", name: "سعود الشريم" },
    { id: "Abu_Bakr_Ash-Shaatree_128kbps", name: "أبو بكر الشاطري" },
    { id: "Ghamadi_40kbps", name: "سعد الغامدي" },
    { id: "Hani_Rifai_192kbps", name: "هاني الرفاعي" },
    { id: "Hudhaify_128kbps", name: "علي الحذيفي" },
    { id: "Ajamy_128kbps", name: "أحمد العجمي" },
    { id: "Muhammad_Ayyoub_128kbps", name: "محمد أيوب" },
    { id: "Muhammad_Jibreel_128kbps", name: "محمد جبريل" },
    { id: "Mahmoud_Ali_Al_Banna_32kbps", name: "محمود علي البنا" },
    { id: "Mustafa_Ismail_128kbps", name: "مصطفى إسماعيل" },
    { id: "Khalefa_Al_Tunaiji_128kbps", name: "خليفة الطنيجي" },
    { id: "Yasser_Ad-Dussary_128kbps", name: "ياسر الدوسري" },
    { id: "Nasser_Alqatami_128kbps", name: "ناصر القطامي" },
    { id: "Fares_Abbad_64kbps", name: "فارس عباد" },
    { id: "Akram_AlAlaqimy_128kbps", name: "أكرم العلاقمي" },
    { id: "Abdullah_Basfar_192kbps", name: "عبد الله بصفر" },
    { id: "Abdullah_Matroud_128kbps", name: "عبد الله مطرود" },
    { id: "Saood_ash-Shuraym_128kbps", name: "سعود الشريم (جودة عالية)" },
    { id: "Sahl_Yassin_128kbps", name: "سهل ياسين" },
    { id: "Salah_Al_Budair_128kbps", name: "صلاح البدير" },
    { id: "Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net", name: "أحمد العجمي (كتاب الله)" },
    { id: "Muhsin_Al_Qasim_192kbps", name: "عبد المحسن القاسم" },
    { id: "Khalid_Al_Qahtani_192kbps", name: "خالد القحطاني" },
    { id: "Idrees_Abkar_128kbps", name: "إدريس أبكر" },
    { id: "Ali_Hajjaj_AlSuesy_128kbps", name: "علي حجاج السويس" },
    { id: " Ibrahim_Akhdar_32kbps".trim(), name: "إبراهيم الأخضر" },
    { id: "Karim_Mansoori_40kbps", name: "كريم منصوري" },
    { id: "Aziz_Alili_128kbps", name: "عزيز عليلي" },
    { id: "Ayman_Sowaid_64kbps", name: "أيمن سويد (تجويد)" },
    { id: "Mohammad_al_Tablaway_128kbps", name: "محمد الطبلاوي" }
];

const RECITER_STORAGE_KEY = "younis_quran_reciter_v1";

function populateReciters() {
    const sel = document.getElementById("reciter-select");
    if (!sel) return;
    const saved = localStorage.getItem(RECITER_STORAGE_KEY) || "Husary_128kbps";
    sel.innerHTML = RECITERS.map(r => `<option value="${r.id}">${r.name}</option>`).join("");
    sel.value = RECITERS.some(r => r.id === saved) ? saved : "Husary_128kbps";
    sel.addEventListener("change", () => {
        localStorage.setItem(RECITER_STORAGE_KEY, sel.value);
    });
}
window.addEventListener("DOMContentLoaded", populateReciters);

const pageCache = { ...localPages };
const tafsirCache = {};

let currentPage = 1;
let currentIndexTab = "surah";
let currentPageAyahs = [];
let audioPlayer = new Audio();
let pressTimer = null;
let isLongPress = false;
let isPlayingSequence = false;
let currentRepeatCount = 1;
let activeRangeConfig = null; // { startIdx, endIdx, repeatCount, mode, cycle }

// ضبط حجم الخط تلقائياً لتناسب الصفحة الشاشة بالكامل بدون أي اسكرول
function fitMushafToScreen() {
    const frame = document.getElementById("mushaf-page-frame");
    const content = document.getElementById("mushaf-page-content");
    if (!frame || !content) return;

    const frameStyle = getComputedStyle(frame);
    const padY = parseFloat(frameStyle.paddingTop) + parseFloat(frameStyle.paddingBottom);
    const maxHeight = frame.clientHeight - padY - 2;
    if (maxHeight <= 40) return;

    let low = 10;
    let high = 32;
    let best = 14;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        content.style.fontSize = `${mid}px`;
        content.style.lineHeight = mid <= 15 ? "1.68" : (mid <= 19 ? "1.82" : "1.95");

        if (content.scrollHeight <= maxHeight) {
            best = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    content.style.fontSize = `${best}px`;
    content.style.lineHeight = best <= 15 ? "1.68" : (best <= 19 ? "1.82" : "1.95");
}

window.addEventListener("resize", () => {
    const quranScreen = document.getElementById("quran-screen");
    if (quranScreen && quranScreen.classList.contains("active")) {
        fitMushafToScreen();
    }
});

function getLastReading() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch {
        return null;
    }
}

function saveLastReading(page, surahNum, ayahNum) {
    const surah = surahCatalog.find(s => s.num === surahNum) || surahCatalog[0];
    const data = { page, surahNum, surahName: surah.name, ayahNum, savedAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function clearLastReading() {
    localStorage.removeItem(STORAGE_KEY);
    loadAndRenderPage(currentPage);
    document.getElementById("status-text").textContent = "تم مسح علامة آخر قراءة";
}

function openIndexWithResumeCheck() {
    navigateTo("index-screen");
    const last = getLastReading();
    if (last && last.page >= 1 && last.page <= TOTAL_PAGES) {
        document.getElementById("resume-summary").textContent =
            `آخر قراءة: سورة ${last.surahName} — صفحة ${last.page} — آية ${last.ayahNum}`;
        document.getElementById("resume-modal").classList.add("active");
    }
}

function confirmResumeYes() {
    document.getElementById("resume-modal").classList.remove("active");
    const last = getLastReading();
    if (last) {
        currentPage = last.page;
        navigateTo("quran-screen");
    }
}

function confirmResumeNo() {
    document.getElementById("resume-modal").classList.remove("active");
    navigateTo("index-screen");
}

function resumeLastReading() {
    const last = getLastReading();
    if (!last) {
        alert("لا توجد علامة قراءة محفوظة بعد. المس أي آية داخل المصحف لحفظ موضعك.");
        return;
    }
    currentPage = last.page;
    navigateTo("quran-screen");
}

function navigateTo(screenId) {
    try { if (typeof stopAudio === "function") stopAudio(); } catch (_) {}
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    const target = document.getElementById(screenId);
    if (target) target.classList.add("active");
    if (screenId === "index-screen" && typeof renderIndexList === "function") renderIndexList();
    if (screenId === "quran-screen" && typeof loadAndRenderPage === "function") loadAndRenderPage(currentPage);
}

function switchIndexTab(tab) {
    currentIndexTab = tab;
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    const input = document.getElementById("index-search");
    const placeholders = {
        surah: "ابحث عن السورة بالاسم أو الرقم...",
        juz: "ابحث عن رقم الجزء (1 - 30)...",
        page: "ابحث عن رقم الصفحة (1 - 604)...",
        rub: "ابحث عن رقم الربع..."
    };
    input.placeholder = placeholders[tab] || "بحث";
    renderIndexList();
}

function filterIndexList() {
    renderIndexList();
}

function renderIndexList() {
    const listEl = document.getElementById("index-list");
    const query = (document.getElementById("index-search").value || "").trim();
    listEl.innerHTML = "";

    let items = [];
    if (currentIndexTab === "surah") {
        items = surahCatalog
            .filter(s => !query || s.name.includes(query) || String(s.num).includes(query))
            .map(s => ({
                title: `${s.num}. ${s.name}`,
                sub: `${s.type} • ${s.verses} آية • صفحة ${s.page}`,
                targetPage: s.page
            }));
    } else if (currentIndexTab === "juz") {
        const juzStarts = [
            1, 22, 42, 62, 82, 102, 121, 142, 162, 182,
            201, 222, 242, 262, 282, 302, 322, 342, 362, 382,
            402, 422, 442, 462, 482, 502, 522, 542, 562, 582
        ];
        items = juzStarts
            .map((page, i) => ({ juz: i + 1, page }))
            .filter(j => !query || String(j.juz).includes(query))
            .map(j => ({
                title: `الجزء ${j.juz}`,
                sub: `يبدأ من صفحة ${j.page}`,
                targetPage: j.page
            }));
    } else if (currentIndexTab === "page") {
        for (let p = 1; p <= TOTAL_PAGES; p++) {
            if (!query || String(p).includes(query)) {
                items.push({
                    title: `صفحة ${p}`,
                    sub: `مصحف المدينة المنورة`,
                    targetPage: p
                });
            }
            if (items.length >= 60 && !query) break;
        }
    } else {
        for (let r = 1; r <= 240; r++) {
            if (!query || String(r).includes(query)) {
                const approxPage = Math.min(TOTAL_PAGES, Math.max(1, Math.round((r - 1) * 2.51) + 1));
                items.push({
                    title: `الربع ${r}`,
                    sub: `صفحة ${approxPage} تقريباً`,
                    targetPage: approxPage
                });
            }
            if (items.length >= 40 && !query) break;
        }
    }

    items.forEach(item => {
        const row = document.createElement("div");
        row.className = "index-row";
        row.innerHTML = `
            <div>
                <div class="index-row-title">${item.title}</div>
                <div class="index-row-sub">${item.sub}</div>
            </div>
            <div class="index-dots">•••</div>
        `;
        row.onclick = () => {
            currentPage = item.targetPage;
            navigateTo("quran-screen");
        };
        listEl.appendChild(row);
    });
}

function openMushafAtCurrentPage() {
    const last = getLastReading();
    if (last && last.page) currentPage = last.page;
    navigateTo("quran-screen");
}

function openKhatmaInfo() {
    alert("متابعة الختمة: سيتم إضافة جدول الختمة اليومية في التطوير القادم.");
}

function openBookmarkInfo() {
    const last = getLastReading();
    if (!last) {
        alert("لا توجد علامات محفوظة حالياً.");
        return;
    }
    currentPage = last.page;
    navigateTo("quran-screen");
}

async function loadAndRenderPage(pageNum) {
    currentPage = Math.min(TOTAL_PAGES, Math.max(1, pageNum));
    document.getElementById("footer-page-num").textContent = toArabicDigits(currentPage);

    if (pageCache[currentPage]) {
        renderMushafPage(pageCache[currentPage]);
        return;
    }

    const container = document.getElementById("mushaf-page-content");
    container.innerHTML = `<div class="page-loading">جاري تحميل صفحة ${toArabicDigits(currentPage)} من مصحف المدينة...</div>`;

    try {
        const res = await fetch(`https://api.alquran.cloud/v1/page/${currentPage}/quran-uthmani`);
        const json = await res.json();
        if (!json || json.code !== 200 || !json.data || !json.data.ayahs) {
            throw new Error("Invalid API response");
        }

        const blocks = [];
        let lastSurahNum = null;

        json.data.ayahs.forEach(a => {
            const sNum = a.surah.number;
            if (sNum !== lastSurahNum) {
                lastSurahNum = sNum;
                if (a.numberInSurah === 1) {
                    blocks.push({
                        type: "surah",
                        surahNum: sNum,
                        name: a.surah.name,
                        basmala: sNum !== 1 && sNum !== 9
                    });
                }
            }
            const audioId = String(sNum).padStart(3, "0") + String(a.numberInSurah).padStart(3, "0");
            blocks.push({
                type: "ayah",
                surahNum: sNum,
                ayahNum: a.numberInSurah,
                audioId,
                html: a.text,
                tafsir: null,
                reason: "اضغط مع الاستمرار مع توفر الإنترنت لجلب التفسير الميسر."
            });
        });

        const firstAyah = json.data.ayahs[0];
        const pageObj = {
            page: currentPage,
            juz: `الجزء ${toArabicDigits(firstAyah.juz)}`,
            hizb: `الحزب ${toArabicDigits(Math.ceil(firstAyah.hizbQuarter / 4))}`,
            blocks
        };
        pageCache[currentPage] = pageObj;
        renderMushafPage(pageObj);
    } catch {
        container.innerHTML = `<div class="page-fallback">تعذر تحميل صفحة ${toArabicDigits(currentPage)} بدون إنترنت.<br>اتصل بالإنترنت لفتح جميع صفحات المصحف (٦٠٤ صفحة) بالرسم العثماني.</div>`;
    }
}

function renderMushafPage(pageData) {
    const last = getLastReading();
    document.getElementById("topbar-juz").textContent = pageData.juz;
    document.getElementById("footer-hizb").textContent = pageData.hizb;
    document.getElementById("footer-page-num").textContent = toArabicDigits(pageData.page);

    const container = document.getElementById("mushaf-page-content");
    container.innerHTML = "";

    currentPageAyahs = pageData.blocks.filter(b => b.type === "ayah");
    const firstSurah = surahCatalog.find(s => s.num === (currentPageAyahs[0]?.surahNum || 1));
    document.getElementById("topbar-surah").textContent = `سورة ${firstSurah ? firstSurah.name : "الفاتحة"}`;

    pageData.blocks.forEach(block => {
        if (block.type === "surah") {
            const sInfo = surahCatalog.find(s => s.num === block.surahNum);
            const banner = document.createElement("div");
            banner.className = "surah-banner";
            banner.innerHTML = `
                <span class="surah-meta-badge"><span>ترتيبها</span><strong>${toArabicDigits(block.surahNum)}</strong></span>
                <span class="surah-banner-title">${block.name}</span>
                <span class="surah-meta-badge"><span>آياتها</span><strong>${toArabicDigits(sInfo ? sInfo.verses : "")}</strong></span>
            `;
            container.appendChild(banner);

            if (block.basmala) {
                const basmala = document.createElement("div");
                basmala.className = "basmala-line";
                basmala.textContent = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
                container.appendChild(basmala);
            }
            return;
        }

        const key = `${pageData.page}-${block.surahNum}-${block.ayahNum}`;
        const span = document.createElement("span");
        span.className = "ayah-inline";
        span.dataset.key = key;

        const isLastRead = last && last.page === pageData.page && last.surahNum === block.surahNum && last.ayahNum === block.ayahNum;
        if (isLastRead) span.classList.add("last-read");

        span.innerHTML = `${applyTajweedHighlights(block.html)} <span class="ayah-medal">${toArabicDigits(block.ayahNum)}</span> `;

        const startPress = () => {
            isLongPress = false;
            pressTimer = setTimeout(() => {
                isLongPress = true;
                openTafsir(block);
            }, 600);
        };
        const cancelPress = () => clearTimeout(pressTimer);
        const endPress = () => {
            clearTimeout(pressTimer);
            if (!isLongPress) {
                isPlayingSequence = false;
                saveLastReading(pageData.page, block.surahNum, block.ayahNum);
                highlightLastRead(key);
                playAyahSequence(currentPageAyahs, currentPageAyahs.indexOf(block), true);
            }
        };

        span.addEventListener("touchstart", startPress, { passive: true });
        span.addEventListener("touchend", endPress);
        span.addEventListener("touchmove", cancelPress);
        span.addEventListener("mousedown", startPress);
        span.addEventListener("mouseup", endPress);
        span.addEventListener("mouseleave", cancelPress);

        container.appendChild(span);
    });

    requestAnimationFrame(() => {
        fitMushafToScreen();
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => fitMushafToScreen());
        }
    });
}

function highlightLastRead(key) {
    document.querySelectorAll(".ayah-inline").forEach(el => {
        el.classList.toggle("last-read", el.dataset.key === key);
    });
}

function getRepeatInputValue() {
    const inp = document.getElementById("repeat-input");
    const val = parseInt(inp ? inp.value : "1", 10);
    return Number.isFinite(val) && val >= 1 ? Math.min(99, val) : 1;
}

function openRepeatRangeModal() {
    if (!currentPageAyahs.length) return;
    const fromSel = document.getElementById("range-from-select");
    const toSel = document.getElementById("range-to-select");
    const optionsHtml = currentPageAyahs
        .map((b, idx) => `<option value="${idx}">سورة ${b.surahNum} — آية ${b.ayahNum}</option>`)
        .join("");

    fromSel.innerHTML = optionsHtml;
    toSel.innerHTML = optionsHtml;

    const last = getLastReading();
    let startIdx = 0;
    if (last && last.page === currentPage) {
        const found = currentPageAyahs.findIndex(b => b.surahNum === last.surahNum && b.ayahNum === last.ayahNum);
        if (found >= 0) startIdx = found;
    }

    fromSel.value = String(activeRangeConfig ? activeRangeConfig.startIdx : startIdx);
    toSel.value = String(activeRangeConfig ? activeRangeConfig.endIdx : startIdx);
    document.getElementById("range-repeat-count").value = String(activeRangeConfig ? activeRangeConfig.repeatCount : getRepeatInputValue());
    document.getElementById("range-mode-select").value = activeRangeConfig ? activeRangeConfig.mode : "group";
    document.getElementById("repeat-surah-hint").textContent = `صفحة ${toArabicDigits(currentPage)} • ${currentPageAyahs.length} آية متاحة`;
    document.getElementById("repeat-modal").classList.add("active");
}

function closeRepeatRangeModal(e) {
    if (e.target.id === "repeat-modal") forceCloseRepeatRangeModal();
}

function forceCloseRepeatRangeModal() {
    document.getElementById("repeat-modal").classList.remove("active");
}

function clearRangeRepeat() {
    activeRangeConfig = null;
    forceCloseRepeatRangeModal();
    document.getElementById("status-text").textContent = "تم إلغاء نطاق التكرار";
}

function startRangeRepeat() {
    const startIdx = parseInt(document.getElementById("range-from-select").value, 10);
    const endIdx = parseInt(document.getElementById("range-to-select").value, 10);
    const repeatCount = Math.min(99, Math.max(1, parseInt(document.getElementById("range-repeat-count").value, 10) || 1));
    const mode = document.getElementById("range-mode-select").value;

    const s = Math.min(startIdx, endIdx);
    const e = Math.max(startIdx, endIdx);

    activeRangeConfig = { startIdx: s, endIdx: e, repeatCount, mode, cycle: 1 };
    if (document.getElementById("repeat-input")) {
        document.getElementById("repeat-input").value = String(repeatCount);
    }

    forceCloseRepeatRangeModal();
    isPlayingSequence = true;
    currentRepeatCount = 1;
    const first = currentPageAyahs[s];
    saveLastReading(currentPage, first.surahNum, first.ayahNum);
    highlightLastRead(`${currentPage}-${first.surahNum}-${first.ayahNum}`);
    playAyahSequence(currentPageAyahs, s, true);
}

function playAyahSequence(ayahBlocks, index, resetRepeat = true) {
    const block = ayahBlocks[index];
    if (!block) return;

    const reciter = document.getElementById("reciter-select").value;
    const useRange = activeRangeConfig && index >= activeRangeConfig.startIdx && index <= activeRangeConfig.endIdx;
    const maxRepeats = useRange ? activeRangeConfig.repeatCount : getRepeatInputValue();

    if (resetRepeat) currentRepeatCount = 1;

    const key = `${currentPage}-${block.surahNum}-${block.ayahNum}`;
    document.querySelectorAll(".ayah-inline").forEach(el => {
        el.classList.toggle("playing", el.dataset.key === key);
    });

    audioPlayer.src = `https://everyayah.com/data/${reciter}/${block.audioId}.mp3`;
    audioPlayer.play().catch(() => {
        document.getElementById("status-text").textContent = "تحقق من الاتصال بالإنترنت للصوت";
    });

    if (useRange && activeRangeConfig.mode === "group") {
        document.getElementById("status-text").textContent =
            `نطاق (${ayahBlocks[activeRangeConfig.startIdx].ayahNum}←${ayahBlocks[activeRangeConfig.endIdx].ayahNum}) • دورة ${activeRangeConfig.cycle}/${maxRepeats}`;
    } else {
        document.getElementById("status-text").textContent =
            `آية ${block.ayahNum} (تكرار ${currentRepeatCount}/${maxRepeats})`;
    }

    audioPlayer.onended = () => {
        if (useRange && activeRangeConfig.mode === "group") {
            if (index < activeRangeConfig.endIdx) {
                const nextBlock = ayahBlocks[index + 1];
                saveLastReading(currentPage, nextBlock.surahNum, nextBlock.ayahNum);
                highlightLastRead(`${currentPage}-${nextBlock.surahNum}-${nextBlock.ayahNum}`);
                playAyahSequence(ayahBlocks, index + 1, false);
            } else if (activeRangeConfig.cycle < activeRangeConfig.repeatCount) {
                activeRangeConfig.cycle++;
                const firstBlock = ayahBlocks[activeRangeConfig.startIdx];
                saveLastReading(currentPage, firstBlock.surahNum, firstBlock.ayahNum);
                highlightLastRead(`${currentPage}-${firstBlock.surahNum}-${firstBlock.ayahNum}`);
                playAyahSequence(ayahBlocks, activeRangeConfig.startIdx, false);
            } else {
                document.querySelectorAll(".ayah-inline").forEach(el => el.classList.remove("playing"));
                document.getElementById("status-text").textContent = "اكتمل تكرار المجموعة";
            }
            return;
        }

        if (currentRepeatCount < maxRepeats) {
            currentRepeatCount++;
            playAyahSequence(ayahBlocks, index, false);
        } else if (isPlayingSequence && index + 1 < ayahBlocks.length) {
            const nextBlock = ayahBlocks[index + 1];
            saveLastReading(currentPage, nextBlock.surahNum, nextBlock.ayahNum);
            highlightLastRead(`${currentPage}-${nextBlock.surahNum}-${nextBlock.ayahNum}`);
            playAyahSequence(ayahBlocks, index + 1, true);
        } else {
            document.querySelectorAll(".ayah-inline").forEach(el => el.classList.remove("playing"));
            document.getElementById("status-text").textContent = "انتهت التلاوة";
        }
    };
}

function playCurrentPage() {
    if (!currentPageAyahs.length) return;
    isPlayingSequence = true;
    if (activeRangeConfig) {
        activeRangeConfig.cycle = 1;
        const startBlock = currentPageAyahs[activeRangeConfig.startIdx] || currentPageAyahs[0];
        saveLastReading(currentPage, startBlock.surahNum, startBlock.ayahNum);
        highlightLastRead(`${currentPage}-${startBlock.surahNum}-${startBlock.ayahNum}`);
        playAyahSequence(currentPageAyahs, activeRangeConfig.startIdx, true);
        return;
    }
    const first = currentPageAyahs[0];
    saveLastReading(currentPage, first.surahNum, first.ayahNum);
    highlightLastRead(`${currentPage}-${first.surahNum}-${first.ayahNum}`);
    playAyahSequence(currentPageAyahs, 0, true);
}

function stopAudio() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    isPlayingSequence = false;
    document.querySelectorAll(".ayah-inline").forEach(el => el.classList.remove("playing"));
    const st = document.getElementById("status-text");
    if (st) st.textContent = "تم الإيقاف";
}

function nextPage() {
    if (currentPage < TOTAL_PAGES) loadAndRenderPage(currentPage + 1);
}

function prevPage() {
    if (currentPage > 1) loadAndRenderPage(currentPage - 1);
}

function openPageJump() {
    const p = prompt(`اكتب رقم الصفحة (من 1 إلى ${TOTAL_PAGES}):`);
    const num = parseInt(p, 10);
    if (num >= 1 && num <= TOTAL_PAGES) {
        loadAndRenderPage(num);
    }
}

async function openTafsir(block) {
    const surah = surahCatalog.find(s => s.num === block.surahNum);
    document.getElementById("modal-ayah-title").textContent =
        `سورة ${surah ? surah.name : ""} — آية (${block.ayahNum})`;
    document.getElementById("modal-reason-text").textContent = block.reason || "—";
    document.getElementById("tafsir-modal").classList.add("active");

    if (block.tafsir) {
        document.getElementById("modal-tafsir-text").textContent = block.tafsir;
        return;
    }

    const cacheKey = `${block.surahNum}:${block.ayahNum}`;
    if (tafsirCache[cacheKey]) {
        document.getElementById("modal-tafsir-text").textContent = tafsirCache[cacheKey];
        return;
    }

    document.getElementById("modal-tafsir-text").textContent = "جاري جلب التفسير الميسر...";
    try {
        const res = await fetch(`https://api.alquran.cloud/v1/ayah/${cacheKey}/ar.muyassar`);
        const json = await res.json();
        const text = json?.data?.text || "لم يتم العثور على التفسير.";
        tafsirCache[cacheKey] = text;
        document.getElementById("modal-tafsir-text").textContent = text;
    } catch {
        document.getElementById("modal-tafsir-text").textContent = "تعذر جلب التفسير بدون اتصال بالإنترنت.";
    }
}

function closeTafsir(e) {
    if (e.target.id === "tafsir-modal") forceCloseTafsir();
}

function forceCloseTafsir() {
    document.getElementById("tafsir-modal").classList.remove("active");
}

function checkAnswer(btn, isCorrect) {
    const feedback = document.getElementById("quiz-feedback");
    feedback.textContent = isCorrect ? "أحسنت! إجابة صحيحة 🌟" : "حاول مرة أخرى 💪";
    feedback.style.color = isCorrect ? "#1b8a42" : "#c62828";
}

function incrementZikr(btn) {
    const span = btn.querySelector("span");
    span.textContent = parseInt(span.textContent, 10) + 1;
}


function applyTajweedHighlights(text) {
    if (text.includes('class="t-')) return text;
    return text
        .replace(/([نّمّ])(?=\u0651)/g, '<span class="t-ghunna">$1\u0651</span>')
        .replace(/([اوىٰ])([\u0653\u06e4])/g, '<span class="t-madd">$1$2</span>')
        .replace(/([قطبجد])(?=\u0652)/g, '<span class="t-qalqala">$1</span>');
}

function toArabicDigits(num) {
    return String(num).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
}


// === منطق شاشة اختبار حفظك (التسميع الصوتي وإخفاء الآيات) ===
let tasmeePage = 582; // سورة النبأ كما في الصورة
let tasmeeWords = []; // [{ el, raw, norm, ayahNum, status: 'hidden'|'revealed'|'error' }]
let tasmeeCursor = 0;
let tasmeeRecognition = null;
let isTasmeeListening = false;

// إزالة التشكيل وتوحيد الحروف للمقارنة الدقيقة أثناء التسميع
function normalizeArabic(text) {
    return (text || "")
        .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
        .replace(/[أإآٱ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/[،؛؟۔۝۞]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

// ربط فتح شاشة quiz-screen بتحميل صفحة التسميع
const _origNavigateTo = navigateTo;
navigateTo = function(screenId) {
    if (isTasmeeListening && screenId !== "quiz-screen") {
        stopTasmeeMic();
    }
    _origNavigateTo(screenId);
    if (screenId === "quiz-screen") {
        loadTasmeePage(tasmeePage);
    }
};

async function loadTasmeePage(pageNum) {
    tasmeePage = Math.min(TOTAL_PAGES, Math.max(1, pageNum));
    document.getElementById("tasmee-page-num").textContent = toArabicDigits(tasmeePage);

    const container = document.getElementById("tasmee-page-content");
    container.innerHTML = `<div class="page-loading">جاري تجهيز صفحة التسميع (${toArabicDigits(tasmeePage)})...</div>`;

    try {
        if (!pageCache[tasmeePage]) {
            const res = await fetch(`https://api.alquran.cloud/v1/page/${tasmeePage}/quran-uthmani`);
            const json = await res.json();
            if (!json || json.code !== 200 || !json.data || !json.data.ayahs) throw new Error("API error");

            const blocks = [];
            let lastSurahNum = null;
            json.data.ayahs.forEach(a => {
                const sNum = a.surah.number;
                if (sNum !== lastSurahNum) {
                    lastSurahNum = sNum;
                    if (a.numberInSurah === 1) {
                        blocks.push({
                            type: "surah",
                            surahNum: sNum,
                            name: a.surah.name,
                            basmala: sNum !== 1 && sNum !== 9
                        });
                    }
                }
                blocks.push({
                    type: "ayah",
                    surahNum: sNum,
                    ayahNum: a.numberInSurah,
                    html: a.text
                });
            });
            const firstAyah = json.data.ayahs[0];
            pageCache[tasmeePage] = {
                page: tasmeePage,
                juz: `الجزء ${toArabicDigits(firstAyah.juz)}`,
                hizb: `الحزب ${toArabicDigits(Math.ceil(firstAyah.hizbQuarter / 4))}`,
                blocks
            };
        }
        renderTasmeePage(pageCache[tasmeePage]);
    } catch {
        container.innerHTML = `<div class="page-fallback">تعذر تحميل الصفحة للتسميع بدون إنترنت. جرّب صفحة 1 أو اتصل بالإنترنت.</div>`;
    }
}

function renderTasmeePage(pageData) {
    const container = document.getElementById("tasmee-page-content");
    container.innerHTML = "";
    tasmeeWords = [];
    tasmeeCursor = 0;

    document.getElementById("tasmee-juz").textContent = pageData.juz;
    const firstAyah = pageData.blocks.find(b => b.type === "ayah");
    const sInfo = surahCatalog.find(s => s.num === (firstAyah?.surahNum || 1));
    document.getElementById("tasmee-surah").textContent = `سورة ${sInfo ? sInfo.name : ""}`;

    pageData.blocks.forEach(block => {
        if (block.type === "surah") {
            const banner = document.createElement("div");
            banner.className = "tasmee-surah-banner";
            banner.textContent = block.name;
            container.appendChild(banner);
            if (block.basmala) {
                const basmala = document.createElement("div");
                basmala.className = "tasmee-basmala";
                basmala.textContent = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
                container.appendChild(basmala);
            }
            return;
        }

        const plain = block.html.replace(/<[^>]+>/g, "");
        const words = plain.split(/\s+/).filter(Boolean);

        words.forEach(w => {
            const span = document.createElement("span");
            span.className = "t-word hidden";
            span.textContent = w;

            const idx = tasmeeWords.length;
            span.onclick = () => {
                // الضغط على أي كلمة مخفية يظهرها كمساعدة يدوية
                if (span.classList.contains("hidden")) {
                    span.classList.remove("hidden");
                    span.classList.add("revealed");
                    tasmeeWords[idx].status = "revealed";
                } else {
                    span.classList.toggle("error");
                }
            };

            tasmeeWords.push({ el: span, raw: w, norm: normalizeArabic(w), ayahNum: block.ayahNum, status: "hidden" });
            container.appendChild(span);
        });

        const medal = document.createElement("span");
        medal.className = "ayah-medal";
        medal.textContent = toArabicDigits(block.ayahNum);
        container.appendChild(medal);
        container.appendChild(document.createTextNode(" "));
    });

    highlightTasmeeCursor();
    setTasmeeStatus("اضغط زر المايك وابدأ التسميع — الكلمات تظهر تلقائياً عند قراءتها", false);
}

function highlightTasmeeCursor() {
    tasmeeWords.forEach((w, i) => w.el.classList.toggle("current-target", i === tasmeeCursor && w.status === "hidden"));
}

function setTasmeeStatus(text, listening) {
    const el = document.getElementById("tasmee-status-bar");
    if (!el) return;
    el.textContent = text;
    el.classList.toggle("listening", !!listening);
}

function toggleTasmeeMic() {
    if (isTasmeeListening) {
        stopTasmeeMic();
    } else {
        startTasmeeMic();
    }
}

function startTasmeeMic() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
        setTasmeeStatus("المتصفح الحالي لا يدعم التعرّف الصوتي. استخدم أزرار (+) / (-) للمراجعة اليدوية.", false);
        return;
    }

    tasmeeRecognition = new SpeechRec();
    tasmeeRecognition.lang = "ar-EG";
    tasmeeRecognition.continuous = true;
    tasmeeRecognition.interimResults = true;

    tasmeeRecognition.onstart = () => {
        isTasmeeListening = true;
        document.getElementById("tasmee-mic-btn").classList.add("listening");
        setTasmeeStatus("جاري الاستماع لتلاوتك... سمّع بصوت واضح", true);
    };

    tasmeeRecognition.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            const spokenTokens = normalizeArabic(transcript).split(/\s+/).filter(Boolean);
            const isFinal = event.results[i].isFinal;
            processTasmeeTokens(spokenTokens, isFinal);
        }
    };

    tasmeeRecognition.onerror = () => {
        setTasmeeStatus("تعذر الوصول للميكروفون — تأكد من إعطاء صلاحية المايك.", false);
        stopTasmeeMic();
    };

    tasmeeRecognition.onend = () => {
        if (isTasmeeListening) {
            try { tasmeeRecognition.start(); } catch {}
        }
    };

    try {
        tasmeeRecognition.start();
    } catch {
        setTasmeeStatus("اضغط مرة أخرى لتشغيل الميكروفون.", false);
    }
}

function stopTasmeeMic() {
    isTasmeeListening = false;
    const btn = document.getElementById("tasmee-mic-btn");
    if (btn) btn.classList.remove("listening");
    if (tasmeeRecognition) {
        try { tasmeeRecognition.stop(); } catch {}
        tasmeeRecognition = null;
    }
    setTasmeeStatus("تم إيقاف التسميع", false);
}

function processTasmeeTokens(spokenTokens, isFinal) {
    if (tasmeeCursor >= tasmeeWords.length) return;

    spokenTokens.forEach(token => {
        if (tasmeeCursor >= tasmeeWords.length) return;
        const target = tasmeeWords[tasmeeCursor];

        // مطابقة الكلمة الحالية أو الكلمة التالية مباشرة
        if (token === target.norm || target.norm.includes(token) || token.includes(target.norm)) {
            target.el.classList.remove("hidden", "error");
            target.el.classList.add("revealed");
            target.status = "revealed";
            tasmeeCursor++;
        } else if (isFinal && token.length >= 2) {
            // إذا لم تطابق الكلمة عند اكتمال الجملة، نُظهرها باللون الأحمر لتنبيه القارئ بالخطأ
            target.el.classList.remove("hidden");
            target.el.classList.add("error");
            target.status = "error";
            tasmeeCursor++;
            setTasmeeStatus(`تنبيه خطأ في الآية ${toArabicDigits(target.ayahNum)} — الكلمة مميزة باللون الأحمر`, true);
        }
    });

    highlightTasmeeCursor();
    if (tasmeeCursor >= tasmeeWords.length) {
        setTasmeeStatus("ما شاء الله! أنهيت تسميع الصفحة كاملة.", false);
        stopTasmeeMic();
    }
}

function tasmeeRevealNextAyah() {
    if (tasmeeCursor >= tasmeeWords.length) return;
    const targetAyah = tasmeeWords[tasmeeCursor].ayahNum;
    while (tasmeeCursor < tasmeeWords.length && tasmeeWords[tasmeeCursor].ayahNum === targetAyah) {
        const w = tasmeeWords[tasmeeCursor];
        w.el.classList.remove("hidden");
        w.el.classList.add("revealed");
        w.status = "revealed";
        tasmeeCursor++;
    }
    highlightTasmeeCursor();
}

function tasmeeHideLastAyah() {
    if (tasmeeCursor <= 0) return;
    const lastAyah = tasmeeWords[tasmeeCursor - 1].ayahNum;
    while (tasmeeCursor > 0 && tasmeeWords[tasmeeCursor - 1].ayahNum === lastAyah) {
        tasmeeCursor--;
        const w = tasmeeWords[tasmeeCursor];
        w.el.classList.remove("revealed", "error");
        w.el.classList.add("hidden");
        w.status = "hidden";
    }
    highlightTasmeeCursor();
}

function tasmeeResetPage() {
    tasmeeWords.forEach(w => {
        w.el.classList.remove("revealed", "error");
        w.el.classList.add("hidden");
        w.status = "hidden";
    });
    tasmeeCursor = 0;
    highlightTasmeeCursor();
    setTasmeeStatus("تم إخفاء الآيات لإعادة التسميع", false);
}

function tasmeePrevPage() {
    if (tasmeePage > 1) loadTasmeePage(tasmeePage - 1);
}

function tasmeeNextPage() {
    if (tasmeePage < TOTAL_PAGES) loadTasmeePage(tasmeePage + 1);
}

function tasmeeJumpPage() {
    const p = prompt(`اكتب رقم الصفحة للتسميع (1 إلى ${TOTAL_PAGES}):`, String(tasmeePage));
    const num = parseInt(p, 10);
    if (num >= 1 && num <= TOTAL_PAGES) loadTasmeePage(num);
}


const TASMEE_ERRORS_KEY = "younis_tasmee_errors_v1";
let tasmeeOfflineMode = false;

function getTasmeeErrorsStore() {
    try {
        return JSON.parse(localStorage.getItem(TASMEE_ERRORS_KEY) || "{}");
    } catch {
        return {};
    }
}

function saveTasmeePageErrors(pageNum, errorIndices) {
    const store = getTasmeeErrorsStore();
    if (errorIndices.length) {
        store[pageNum] = errorIndices;
    } else {
        delete store[pageNum];
    }
    localStorage.setItem(TASMEE_ERRORS_KEY, JSON.stringify(store));
    updateTasmeeErrorsBadge();
}

function updateTasmeeErrorsBadge() {
    const badge = document.getElementById("tasmee-errors-badge");
    if (!badge) return;
    const count = tasmeeWords.filter(w => w.status === "error").length;
    badge.textContent = `أخطاء الصفحة: ${toArabicDigits(count)}`;
}

function tasmeeToggleOfflineMode() {
    tasmeeOfflineMode = !tasmeeOfflineMode;
    const btn = document.getElementById("tasmee-offline-btn");
    if (btn) {
        btn.textContent = tasmeeOfflineMode ? "وضع أوفلاين: مفعّل" : "وضع أوفلاين: تلقائي";
        btn.classList.toggle("active-mode", tasmeeOfflineMode);
    }
    if (tasmeeOfflineMode && isTasmeeListening) {
        stopTasmeeMic();
    }
    setTasmeeStatus(
        tasmeeOfflineMode
            ? "وضع التسميع الأوفلاين مفعّل: المس الكلمة لإظهارها أو اضغط «تعليم خطأ»"
            : "الوضع التلقائي: يجرّب المايك وعند عدم توفره يعمل الأوفلاين",
        false
    );
}

function tasmeePersistCurrentErrors() {
    const indices = [];
    tasmeeWords.forEach((w, i) => {
        if (w.status === "error") indices.push(i);
    });
    saveTasmeePageErrors(tasmeePage, indices);
}

function tasmeeMarkCurrentError() {
    if (!tasmeeWords.length) return;
    const targetIdx = Math.min(tasmeeCursor, tasmeeWords.length - 1);
    const w = tasmeeWords[targetIdx];
    w.el.classList.remove("hidden", "revealed", "current-target");
    w.el.classList.add("error");
    w.status = "error";
    if (tasmeeCursor === targetIdx && tasmeeCursor < tasmeeWords.length - 1) {
        tasmeeCursor++;
    }
    highlightTasmeeCursor();
    tasmeePersistCurrentErrors();
    setTasmeeStatus(`تم تعليم خطأ في الآية ${toArabicDigits(w.ayahNum)} وحفظه للمراجعة`, true);
}

function tasmeeShowErrorsSummary() {
    const store = getTasmeeErrorsStore();
    const pagesWithErrors = Object.keys(store);
    if (!pagesWithErrors.length) {
        alert("لا توجد أخطاء محفوظة في سجل التسميع حتى الآن.");
        return;
    }
    const summary = pagesWithErrors
        .map(p => `صفحة ${p}: ${store[p].length} كلمة`)
        .join("\n");
    alert(`سجل أخطاء التسميع المحفوظة:\n${summary}`);
}

const _origRenderTasmeePage = renderTasmeePage;
renderTasmeePage = function(pageData) {
    _origRenderTasmeePage(pageData);
    const store = getTasmeeErrorsStore();
    const savedErrors = store[pageData.page] || [];
    savedErrors.forEach(idx => {
        if (tasmeeWords[idx]) {
            const w = tasmeeWords[idx];
            w.el.classList.remove("hidden", "revealed", "current-target");
            w.el.classList.add("error");
            w.status = "error";
        }
    });
    updateTasmeeErrorsBadge();
};

const _origStartTasmeeMic = startTasmeeMic;
startTasmeeMic = function() {
    if (tasmeeOfflineMode || !navigator.onLine) {
        tasmeeOfflineMode = true;
        const btn = document.getElementById("tasmee-offline-btn");
        if (btn) {
            btn.textContent = "وضع أوفلاين: مفعّل";
            btn.classList.add("active-mode");
        }
        setTasmeeStatus("لا يوجد اتصال بالإنترنت — تم تفعيل وضع التسميع الأوفلاين تلقائياً", false);
        return;
    }
    _origStartTasmeeMic();
};

const _origTasmeeResetPage = tasmeeResetPage;
tasmeeResetPage = function() {
    _origTasmeeResetPage();
    saveTasmeePageErrors(tasmeePage, []);
};


// === كتاب أحكام التجويد التفاعلي (تلاوة مرجعية: الشيخ محمود خليل الحصري) ===
const HUSARY_RECITER = "Husary_128kbps";

const tajweedChapters = [
    {
        id: "ghunna",
        title: "الغنة (الأخضر)",
        colorClass: "bg-ghunna",
        explanation: "صوت يخرج من الخيشوم بمقدار حركتين، ويظهر بوضوح في النون والميم المشددتين. عند لمس أي مثال قرآني يتم تشغيل الآية تلقائياً بصوت الشيخ الحصري.",
        examples: [
            {
                surah: "النبأ",
                ayahNum: 4,
                audioId: "078004",
                html: `كَلَّا سَيَعْلَمُو<span class="t-ghunna">نَ</span> • <span class="t-ghunna">عَمَّ</span> يَتَسَاءَلُو<span class="t-ghunna">نَ</span>`,
                note: "مثال على الميم والنون المشددتين"
            },
            {
                surah: "الناس",
                ayahNum: 4,
                audioId: "114004",
                html: `مِنْ شَرِّ الْوَسْوَاسِ الْخَ<span class="t-ghunna">نَّا</span>سِ`,
                note: "مثال على النون المشددة"
            }
        ]
    },
    {
        id: "madd",
        title: "المدود (الأحمر)",
        colorClass: "bg-madd",
        explanation: "إطالة الصوت بحرف من حروف المد (الألف، الواو، الياء) بحسب نوع المد (طبيعي أو متصل أو منفصل أو عارض للسكون). المس الآية للاستماع بصوت الشيخ الحصري.",
        examples: [
            {
                surah: "الفاتحة",
                ayahNum: 7,
                audioId: "001007",
                html: `غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّ<span class="t-madd">الِّي</span>نَ`,
                note: "مد لازم كلمي مثقل"
            },
            {
                surah: "القارعة",
                ayahNum: 1,
                audioId: "101001",
                html: `الْقَارِعَ<span class="t-madd">ةُ</span>`,
                note: "مد طبيعي"
            }
        ]
    },
    {
        id: "qalqala",
        title: "القلقلة (الأزرق)",
        colorClass: "bg-qalqala",
        explanation: "اضطراب واهتزاز في مخرج الحرف الساكن عند النطق به، وحروفها خمسة مجموعة في (قُطْبُ جَدٍّ). المس الآية لتشغيلها تلقائياً بصوت الشيخ الحصري.",
        examples: [
            {
                surah: "الإخلاص",
                ayahNum: 1,
                audioId: "112001",
                html: `قُلْ هُوَ اللَّهُ أَحَ<span class="t-qalqala">دٌ</span>`,
                note: "قلقلة كبرى عند الوقف"
            },
            {
                surah: "الفلق",
                ayahNum: 1,
                audioId: "113001",
                html: `قُلْ أَعُوذُ بِرَبِّ الْفَلَ<span class="t-qalqala">قِ</span>`,
                note: "قلقلة في حرف القاف"
            }
        ]
    },
    {
        id: "ikhfa",
        title: "الإخفاء والإدغام (البرتقالي)",
        colorClass: "bg-ikhfa",
        explanation: "نطق النون الساكنة أو التنوين بحالة متوسطة بين الإظهار والإدغام مع غنة عند حروف الإخفاء، أو إدغامها في حروف (يرملون). المس الآية للاستماع بصوت الشيخ الحصري.",
        examples: [
            {
                surah: "الإخلاص",
                ayahNum: 4,
                audioId: "112004",
                html: `وَلَمْ يَكُ<span class="t-ikhfa">نْ لَ</span>هُ كُفُوًا أَحَدٌ`,
                note: "إدغام بغير غنة في اللام"
            },
            {
                surah: "النبأ",
                ayahNum: 12,
                audioId: "078012",
                html: `وَبَنَيْنَا فَوْقَكُمْ سَبْعًا شِدَا<span class="t-ikhfa">دًا</span>`,
                note: "إخفاء حقيقي"
            }
        ]
    }
];

let currentTajweedIndex = 0;
let tajweedAudio = new Audio();

const _origNavigateToTajweed = navigateTo;
navigateTo = function(screenId) {
    if (screenId !== "tajweed-screen") {
        stopTajweedAudio();
    }
    _origNavigateToTajweed(screenId);
    if (screenId === "tajweed-screen") {
        renderTajweedBook();
    }
};

function renderTajweedBook() {
    const strip = document.getElementById("tajweed-chapters-strip");
    if (strip) {
        strip.innerHTML = tajweedChapters
            .map((ch, i) => `<button type="button" class="book-tab-chip ${i === currentTajweedIndex ? "active" : ""}" onclick="selectTajweedChapter(${i})">${ch.title}</button>`)
            .join("");
    }

    const ch = tajweedChapters[currentTajweedIndex] || tajweedChapters[0];
    document.getElementById("tajweed-page-counter").textContent =
        `${toArabicDigits(currentTajweedIndex + 1)} / ${toArabicDigits(tajweedChapters.length)}`;

    const dot = document.getElementById("tajweed-dot");
    dot.className = `color-dot ${ch.colorClass}`;

    document.getElementById("tajweed-rule-title").textContent = ch.title;
    document.getElementById("tajweed-rule-explanation").textContent = ch.explanation;

    const listEl = document.getElementById("tajweed-examples-list");
    listEl.innerHTML = "";

    ch.examples.forEach((ex, exIdx) => {
        const card = document.createElement("div");
        card.className = "tajweed-example-card";
        card.dataset.exIdx = String(exIdx);
        card.innerHTML = `
            <div class="tajweed-example-ayah">${ex.html}</div>
            <div class="tajweed-example-meta">
                <span>سورة ${ex.surah} • آية ${toArabicDigits(ex.ayahNum)}</span>
                <span>${ex.note}</span>
            </div>
        `;
        card.onclick = () => playTajweedExample(ex, card);
        listEl.appendChild(card);
    });
}

function selectTajweedChapter(idx) {
    stopTajweedAudio();
    currentTajweedIndex = Math.max(0, Math.min(tajweedChapters.length - 1, idx));
    renderTajweedBook();
}

function nextTajweedChapter() {
    selectTajweedChapter((currentTajweedIndex + 1) % tajweedChapters.length);
}

function prevTajweedChapter() {
    selectTajweedChapter((currentTajweedIndex - 1 + tajweedChapters.length) % tajweedChapters.length);
}

function playTajweedExample(ex, cardEl) {
    stopAudio();
    if (typeof stopTasmeeMic === "function" && isTasmeeListening) {
        stopTasmeeMic();
    }

    document.querySelectorAll(".tajweed-example-card").forEach(el => el.classList.remove("playing"));
    if (cardEl) cardEl.classList.add("playing");

    tajweedAudio.src = `https://everyayah.com/data/${HUSARY_RECITER}/${ex.audioId}.mp3`;
    tajweedAudio.play().catch(() => {
        document.getElementById("tajweed-audio-status").dataset.wasPlaying = "1"; document.getElementById("tajweed-audio-status").textContent = "تعذر تشغيل الصوت — تحقق من الاتصال بالإنترنت";
    });

    document.getElementById("tajweed-audio-status").dataset.wasPlaying = "1"; document.getElementById("tajweed-audio-status").textContent =
        `جاري تشغيل سورة ${ex.surah} (آية ${toArabicDigits(ex.ayahNum)}) بصوت الشيخ الحصري...`;

    tajweedAudio.onended = () => {
        document.querySelectorAll(".tajweed-example-card").forEach(el => el.classList.remove("playing"));
        document.getElementById("tajweed-audio-status").dataset.wasPlaying = "1"; document.getElementById("tajweed-audio-status").textContent = "انتهت التلاوة المرجعية";
    };
}

function stopTajweedAudio() {
    tajweedAudio.pause();
    tajweedAudio.currentTime = 0;
    document.querySelectorAll(".tajweed-example-card").forEach(el => el.classList.remove("playing"));
    const statusEl = document.getElementById("tajweed-audio-status");
    if (statusEl && statusEl.dataset.wasPlaying === "1") { statusEl.textContent = "تم إيقاف التلاوة"; statusEl.dataset.wasPlaying = "0"; }
}


// === توسيع كتاب أحكام التجويد ليشمل الأحكام الكاملة مع أمثلة متعددة بصوت الشيخ الحصري ===
tajweedChapters.splice(0, tajweedChapters.length,
    {
        id: "noon-izhar",
        title: "الإظهار الحلقي",
        colorClass: "bg-ghunna",
        explanation: "نطق النون الساكنة أو التنوين نطقاً واضحاً من غير غنة كاملة إذا جاء بعدها حرف من حروف الحلق الستة: (ء، هـ، ع، ح، غ، خ).",
        examples: [
            { surah: "البقرة", ayahNum: 13, audioId: "002013", html: `مَنْ آمَنَ`, note: "نون ساكنة بعدها همزة" },
            { surah: "الأنعام", ayahNum: 26, audioId: "006026", html: `وَيَنْهَوْنَ عَنْهُ`, note: "نون ساكنة بعدها هاء" },
            { surah: "الكوثر", ayahNum: 2, audioId: "108002", html: `فَصَلِّ لِرَبِّكَ وَانْحَرْ`, note: "نون ساكنة بعدها حاء" }
        ]
    },
    {
        id: "noon-idgham",
        title: "الإدغام (بغنة / بغير غنة)",
        colorClass: "bg-ikhfa",
        explanation: "إدخال النون الساكنة أو التنوين في حرف من حروف (يرملون): بغنة في (ينمو)، وبغير غنة في (ل، ر) بشرط أن يكونا في كلمتين.",
        examples: [
            { surah: "الزلزلة", ayahNum: 7, audioId: "099007", html: `فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ`, note: "إدغام بغنة في الياء" },
            { surah: "الإخلاص", ayahNum: 4, audioId: "112004", html: `وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ`, note: "إدغام بغير غنة في اللام" },
            { surah: "الهمزة", ayahNum: 1, audioId: "104001", html: `وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ`, note: "إدغام بغير غنة في اللام" }
        ]
    },
    {
        id: "noon-iqlab",
        title: "الإقلاب",
        colorClass: "bg-qalqala",
        explanation: "قلب النون الساكنة أو التنوين ميماً خالصة عند ملاقاتها لحرف الباء مع إخفائها بغنة مقدارها حركتان.",
        examples: [
            { surah: "الهمزة", ayahNum: 4, audioId: "104004", html: `لَيُنْبَذَنَّ فِي الْحُطَمَةِ`, note: "نون ساكنة بعدها باء" },
            { surah: "البقرة", ayahNum: 18, audioId: "002018", html: `صُمٌّ بُكْمٌ عُمْيٌ`, note: "تنوين بعده باء" }
        ]
    },
    {
        id: "noon-ikhfa",
        title: "الإخفاء الحقيقي",
        colorClass: "bg-ikhfa",
        explanation: "نطق النون الساكنة أو التنوين بحالة متوسطة بين الإظهار والإدغام عارية عن التشديد مع بقاء الغنة في بقية حروف الهجاء (١٥ حرفاً).",
        examples: [
            { surah: "النبأ", ayahNum: 12, audioId: "078012", html: `وَبَنَيْنَا فَوْقَكُمْ سَبْعًا شِدَادًا`, note: "إخفاء حقيقي عند الشين" },
            { surah: "الفلق", ayahNum: 2, audioId: "113002", html: `مِنْ شَرِّ مَا خَلَقَ`, note: "إخفاء حقيقي عند الشين" },
            { surah: "القدر", ayahNum: 1, audioId: "097001", html: `إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ`, note: "إخفاء حقيقي عند الزاي" }
        ]
    },
    {
        id: "meem-rules",
        title: "أحكام الميم الساكنة",
        colorClass: "bg-ghunna",
        explanation: "للميم الساكنة ثلاثة أحكام: الإخفاء الشفوي (عند الباء)، والإدغام الشفوي / مثلين صغير (عند الميم)، والإظهار الشفوي (عند باقي الحروف).",
        examples: [
            { surah: "الفيل", ayahNum: 4, audioId: "105004", html: `تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ`, note: "إخفاء شفوي عند الباء" },
            { surah: "قريش", ayahNum: 4, audioId: "106004", html: `الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ`, note: "إظهار شفوي" },
            { surah: "النبأ", ayahNum: 4, audioId: "078004", html: `كَلَّا سَيَعْلَمُونَ • عَمَّ يَتَسَاءَلُونَ`, note: "غنة الميم المشددة" }
        ]
    },
    {
        id: "ghunna",
        title: "الغنة والمشددات",
        colorClass: "bg-ghunna",
        explanation: "صوت أغن يخرج من الخيشوم بمقدار حركتين، ويظهر بوضوح في النون والميم المشددتين.",
        examples: [
            { surah: "الناس", ayahNum: 4, audioId: "114004", html: `مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ`, note: "نون مشددة" },
            { surah: "المسد", ayahNum: 1, audioId: "111001", html: `تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ`, note: "باء مشددة ومواضع التلاوة" }
        ]
    },
    {
        id: "madd",
        title: "المدود (الطبيعي والفرعي)",
        colorClass: "bg-madd",
        explanation: "إطالة الصوت بحرف المد (ا، و، ي)؛ فمنه الطبيعي (حركتان)، ومنه الفرعي كالمتصل والمنفصل واللازم والعارض للسكون.",
        examples: [
            { surah: "الفاتحة", ayahNum: 7, audioId: "001007", html: `غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ`, note: "مد لازم كلمي مثقل" },
            { surah: "القارعة", ayahNum: 1, audioId: "101001", html: `الْقَارِعَةُ`, note: "مد طبيعي" },
            { surah: "النصر", ayahNum: 1, audioId: "110001", html: `إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ`, note: "مد واجب متصل" }
        ]
    },
    {
        id: "qalqala",
        title: "القلقلة",
        colorClass: "bg-qalqala",
        explanation: "اضطراب المخرج عند النطق بحروف القلقلة الساكنة (ق، ط، ب، ج، د) وتكون صغرى في الوسط وكبرى عند الوقف.",
        examples: [
            { surah: "الإخلاص", ayahNum: 1, audioId: "112001", html: `قُلْ هُوَ اللَّهُ أَحَدٌ`, note: "قلقلة كبرى عند الوقف" },
            { surah: "الفلق", ayahNum: 1, audioId: "113001", html: `قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ`, note: "قلقلة في القاف" },
            { surah: "الطارق", ayahNum: 1, audioId: "086001", html: `وَالسَّمَاءِ وَالطَّارِقِ`, note: "قلقلة عند الوقف" }
        ]
    },
    {
        id: "lam-rules",
        title: "لام التعريف ولام الفعل",
        colorClass: "bg-madd",
        explanation: "تُظهر لام (أل) القمرية قبل (ابغ حجك وخف عقيمه)، وتُدغم الشمسية في أوائل بقية الحروف.",
        examples: [
            { surah: "الفاتحة", ayahNum: 2, audioId: "001002", html: `الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ`, note: "لام قمرية مظهرة" },
            { surah: "الشمس", ayahNum: 1, audioId: "091001", html: `وَالشَّمْسِ وَضُحَاهَا`, note: "لام شمسية مدغمة" }
        ]
    },
    {
        id: "ra-rules",
        title: "تفخيم الراء وترقيقها",
        colorClass: "bg-qalqala",
        explanation: "تُفخّم الراء إذا كانت مفتوحة أو مضمومة أو ساكنة بعد فتح/ضم، وتُرقّق إذا كانت مكسورة أو ساكنة بعد كسر أصلي.",
        examples: [
            { surah: "الفجر", ayahNum: 1, audioId: "089001", html: `وَالْفَجْرِ`, note: "ترقيق الراء الساكنة للوقف" },
            { surah: "العصر", ayahNum: 1, audioId: "103001", html: `وَالْعَصْرِ`, note: "أحوال الراء في التلاوة" }
        ]
    }
);

// === مكتبة المتون العلمية: غلاف + فتح/تحميل وتثبيت في ذاكرة البرنامج (IndexedDB) + رجوع ===
const MUTOON_PDF_META_KEY = "younis_mutoon_pdf_meta_v2";
const MUTOON_DB_NAME = "younis_mutoon_storage_db";
const MUTOON_DB_STORE = "pdfs";

const MUTOON_BOOKS = [
    {
        id: "tuhfat",
        title: "تحفة الأطفال",
        author: "الشيخ سليمان الجمزوري",
        category: "متن تجويد • PDF",
        remotePdfUrl: "https://ia800305.us.archive.org/18/items/tohfat_atfal/tohfat_atfal.pdf",
          verses: `
يَقُولُ رَاجِي رَحْمَةِ الْغَفُورِ * دَوْمًا سُلَيْمَانُ هُوَ الْجَمْزُورِي
الْحَمْدُ لِلَّهِ مُصَلِّيًا عَلَى * مُحَمَّدٍ وَآلِهِ وَمَنْ تَلَا
وَبَعْدُ هَذَا النَّظْمُ لِلْمُرِيدِ * فِي النُّونِ وَالتَّنْوِينِ وَالْمُدُودِ
سَمَّيْتُهُ بِتُحْفَةِ الْأَطْفَالِ * عَنْ شَيْخِنَا الْمِيهِيِّ ذِي الْكَمَالِ
أَرْجُو بِهِ أَنْ يَنْفَعَ الطُّلَّابَا * وَالْأَجْرَ وَالْقَبُولَ وَالثَّوَابَا

[أَحْكَامُ النُّونِ السَّاكِنَةِ وَالتَّنْوِينِ]
لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ * أَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي
فَالْأَوَّلُ الْإِظْهَارُ قَبْلَ أَحْرُفِ * لِلْحَلْقِ سِتٌّ رُتِّبَتْ فَلْتَعْرِفِ
هَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ * مُهْمَلَتَانِ ثُمَّ غَيْنٌ خَاءُ
وَالثَّانِ إِدْغَامٌ بِسِتَّةٍ أَتَتْ * فِي يَرْمَلُونَ عِنْدَهُمْ قَدْ ثَبَتَتْ
لَكِنَّهَا قِسْمَانِ قِسْمٌ يُدْغَمَا * فِيهِ بِغُنَّةٍ بِيَنْمُو عُلِمَا
إِلَّا إِذَا كَانَا بِكِلْمَةٍ فَلَا * تُدْغِمْ كَدُنْيَا ثُمَّ صِنْوَانٍ تَلَا
وَالثَّانِ إِدْغَامٌ بِغَيْرِ غُنَّةْ * فِي اللَّامِ وَالرَّا ثُمَّ كَرِّرَنَّهْ
وَالثَّالِثُ الْإِقْلَابُ عِنْدَ الْبَاءِ * مِيمًا بِغُنَّةٍ مَعَ الْإِخْفَاءِ
وَالرَّابِعُ الْإِخْفَاءُ عِنْدَ الْفَاضِلِ * مِنَ الْحُرُوفِ وَاجِبٌ لِلْفَاضِلِ
فِي خَمْسَةٍ مِنْ بَعْدِ عَشْرٍ رَمْزُهَا * فِي كِلْمِ هَذَا الْبَيْتِ قَدْ ضَمَّنْتُهَا
صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا * دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا

[أَحْكَامُ النُّونِ وَالْمِيمِ الْمُشَدَّدَتَيْنِ]
وَغُنَّ مِيمًا ثُمَّ نُونًا شُدِّدَا * وَسَمِّ كُلًّا حَرْفَ غُنَّةٍ بَدَا

[أَحْكَامُ الْمِيمِ السَّاكِنَةِ]
وَالْمِيمُ إِنْ تَسْكُنْ تَجِي قَبْلَ الْهِجَا * لَا أَلِفٍ لَيِّنَةٍ لِذِي الْحِجَا
أَحْكَامُهَا ثَلَاثَةٌ لِمَنْ ضَبَطْ * إِخْفَاءٌ ادْغَامٌ وَإِظْهَارٌ فَقَطْ
فَالْأَوَّلُ الْإِخْفَاءُ عِنْدَ الْبَاءِ * وَسَمِّهِ الشَّفْوِيَّ لِلْقُرَّاءِ
وَالثَّانِ إِدْغَامٌ بِمِثْلِهَا أَتَى * وَسَمِّ إِدْغَامًا صَغِيرًا يَا فَتَى
وَالثَّالِثُ الْإِظْهَارُ فِي الْبَقِيَّةْ * مِنْ أَحْرُفٍ وَسَمِّهَا شَفْوِيَّةْ
وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي * لِقُرْبِهَا وَالِاتِّحَادِ فَاعْرِفِ

[حُكْمُ لَامِ أَلْ وَلَامِ الْفِعْلِ]
لِلَامِ أَلْ حَالَانِ قَبْلَ الْأَحْرُفِ * أُولَاهُمَا إِظْهَارُهَا فَلْتَعْرِفِ
قَبْلَ ارْبَعٍ مَعْ عَشْرَةٍ خُذْ عِلْمَهُ * مِنِ ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ
ثَانِيهِمَا إِدْغَامُهَا فِي أَرْبَعِ * وَعَشْرَةٍ أَيْضًا وَرَمْزَهَا فَعِ
طِبْ ثُمَّ صِلْ رَحْمًا تَفُزْ ضِفْ ذَا نِعَمْ * دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ
وَاللَّامَ الْأُولَى سَمِّهَا قَمَرِيَّةْ * وَاللَّامَ الْأُخْرَى سَمِّهَا شَمْسِيَّةْ
وَأَظْهِرَنَّ لَامَ فِعْلٍ مُطْلَقَا * فِي نَحْوِ قُلْ نَعَمْ وَقُلْنَا وَالْتَقَى

[فِي الْمِثْلَيْنِ وَالْمُتَقَارِبَيْنِ وَالْمُتَجَانِسَيْنِ]
إِنْ فِي الصِّفَاتِ وَالْمَخَارِجِ اتَّفَقْ * حَرْفَانِ فَالْمِثْلَانِ فِيهِمَا أَحَقّْ
وَإِنْ يَكُونَا مَخْرَجًا تَقَارَبَا * وَفِي الصِّفَاتِ اخْتَلَفَا يُلَقَّبَا
مُتَقَارِبَيْنِ أَوْ يَكُونَا اتَّفَقَا * فِي مَخْرَجٍ دُونَ الصِّفَاتِ حُقِّقَا
بِالْمُتَجَانِسَيْنِ ثُمَّ إِنْ سَكَنْ * أَوَّلُ كُلٍّ فَالصَّغِيرَ سَمِّيَنْ
أَوْ حُرِّكَ الْحَرْفَانِ فِي كُلٍّ فَقُلْ * كُلٌّ كَبِيرٌ وَافْهَمَنْهُ بِالْمُثُلْ

[أَقْسَامُ الْمَدِّ]
وَالْمَدُّ أَصْلِيٌّ وَفَرْعِيٌّ لَهُ * وَسَمِّ أَوَّلًا طَبِيعِيًّا وَهُو
مَا لَا تَوَقُّفٌ لَهُ عَلَى سَبَبْ * وَلَا بِدُونِهِ الْحُرُوفُ تُجْتَلَبْ
بَلْ أَيُّ حَرْفٍ غَيْرِ هَمْزٍ أَوْ سُكُونْ * جَا بَعْدَ مَدٍّ فَالطَّبِيعِيَّ يَكُونْ
وَالْآخَرُ الْفَرْعِيُّ مَوْقُوفٌ عَلَى * سَبَبْ كَهَمْزٍ أَوْ سُكُونٍ مُسْجَلَا
حُرُوفُهُ ثَلَاثَةٌ فَعِيهَا * مِنْ لَفْظِ وَايٍ وَهْيَ فِي نُوحِيهَا
وَالْكَسْرُ قَبْلَ الْيَا وَقَبْلَ الْوَاوِ ضَمّْ * شَرْطٌ وَفَتْحٌ قَبْلَ أَلْفٍ يُلْتَزَمْ
وَاللِّينُ مِنْهَا الْيَا وَوَاوٌ سَكَنَا * إِنِ انْفِتَاحٌ قَبْلَ كُلٍّ أُعْلِنَا

[أَحْكَامُ الْمَدِّ]
لِلْمَدِّ أَحْكَامٌ ثَلَاثَةٌ تَدُومْ * وَهْيَ الْوُجُوبُ وَالْجَوَازُ وَاللُّزُومْ
فَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدّْ * فِي كِلْمَةٍ وَذَا بِمُتَّصِلٍ يُعَدّْ
وَجَائِزٌ مَدٌّ وَقَصْرٌ إِنْ فُصِلْ * كُلٌّ بِكِلْمَةٍ وَهَذَا الْمُنْفَصِلْ
وَمِثْلُ ذَا إِنْ عَرَضَ السُّكُونُ * وَقْفًا كَتَعْلَمُونَ نَسْتَعِينُ
أَوْ قُدِّمَ الْهَمْزُ عَلَى الْمَدِّ وَذَا * بَدَلْ كَآمَنُوا وَإِيمَانًا خُذَا
وَلَازِمٌ إِنِ السُّكُونُ أُصِّلَا * وَصْلًا وَوَقْفًا بَعْدَ مَدٍّ طُوِّلَا

[أَقْسَامُ الْمَدِّ اللَّازِمِ]
أَقْسَامُ لَازِمٍ لَدَيْهِمْ أَرْبَعَهْ * وَتِلْكَ كِلْمِيٌّ وَحَرْفِيٌّ مَعَهْ
كِلَاهُمَا مُخَفَّفٌ مُثَقَّلُ * فَهَذِهِ أَرْبَعَةٌ تُفَصَّلُ
فَإِنْ بِكِلْمَةٍ سُكُونٌ اجْتَمَعْ * مَعْ حَرْفِ مَدٍّ فَهْوَ كِلْمِيٌّ وَقَعْ
أَوْ فِي ثُلَاثِيِّ الْحُرُوفِ وُجِدَا * وَالْمَدُّ وَسْطُهُ فَحَرْفِيٌّ بَدَا
كِلَاهُمَا مُثَقَّلٌ إِنْ أُدْغِمَا * مُخَفَّفٌ كُلٌّ إِذَا لَمْ يُدْغَمَا
وَاللَّازِمُ الْحَرْفِيُّ أَوَّلَ السُّوَرْ * وُجُودُهُ وَفِي ثَمَانٍ انْحَصَرْ
يَجْمَعُهَا حُرُوفُ كَمْ عَسَلْ نَقَصْ * وَعَيْنُ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصّْ
وَمَا سِوَى الْحَرْفِ الثُّلَاثِي لَا أَلِفْ * فَمَدُّهُ مَدًّا طَبِيعِيًّا أُلِفْ
وَذَاكَ أَيْضًا فِي فَوَاتِحِ السُّوَرْ * فِي لَفْظِ حَيٍّ طَاهِرٍ قَدِ انْحَصَرْ
وَيَجْمَعُ الْفَوَاتِحَ الْأَرْبَعْ عَشَرْ * صِلْهُ سُحَيْرًا مَنْ قَطَعْكَ ذَا اشْتَهَرْ

[الْخَاتِمَةُ]
وَتَمَّ ذَا النَّظْمُ بِحَمْدِ اللَّهِ * عَلَى تَمَامِهِ بِلَا تَنَاهِي
أَبْيَاتُهُ نَدٌّ بَدَا لِذِي النُّهَى * تَارِيخُهَا بُشْرَى لِمَنْ يُتْقِنُهَا
ثُمَّ الصَّلَاةُ وَالسَّلَامُ أَبَدَا * عَلَى خِتَامِ الْأَنْبِيَاءِ أَحْمَدَا
وَالْآلِ وَالصَّحْبِ وَكُلِّ تَابِعِ * وَكُلِّ قَارِئٍ وَكُلِّ سَامِعِ
`.trim()
    },
    {
        id: "jazariyyah",
        title: "الجزرية",
        author: "الإمام ابن الجزري",
        category: "متن تجويد • PDF",
        remotePdfUrl: "https://ia800201.us.archive.org/27/items/jazaria/jazaria.pdf",
        verses: [
            "يَقُولُ رَاجِي عَفْوِ رَبٍّ سَامِعِ * مُحَمَّدُ بْنُ الْجَزَرِي الشَّافِعِي",
            "الْحَمْدُ لِلَّهِ وَصَلَّى اللَّهُ * عَلَى نَبِيِّهِ وَمُصْطَفَاهُ",
            "وَبَعْدُ إِنَّ هَذِهِ مُقَدِّمَةْ * فِيَمَا عَلَى قَارِئِهِ أَنْ يَعْلَمَهْ"
        ]
    },
    {
        id: "shatibiyyah",
        title: "الشاطبية",
        author: "الإمام الشاطبي",
        category: "القراءات • PDF",
        remotePdfUrl: "",
        verses: [
            "بَدَأْتُ بِبِسْمِ اللَّهِ فِي النَّظْمِ أَوَّلًا * تَبَارَكَ رَحْمَانًا رَحِيمًا وَمَوْئِلَا",
            "وَثَنَّيْتُ صَلَّى اللَّهُ رَبِّي عَلَى الرِّضَا * مُحَمَّدٍ الْمَحْمُودِ أَحْمَدَ مَرْسَلَا"
        ]
    },
    {
        id: "salsabil",
        title: "السلسبيل الشافي",
        author: "الشيخ عثمان مراد",
        category: "متن تجويد • PDF",
        remotePdfUrl: "",
        verses: [
            "يَقُولُ رَاجِي الْعَفْوِ وَالْغُفْرَانِ * عُثْمَانُ ذُو الْعَجْزِ وَالنُّقْصَانِ",
            "هَذَا كِتَابُ السَّلْسَبِيلِ الشَّافِي * فِي حُكْمِ تَجْوِيدِ الْقُرْآنِ الْكَافِي"
        ]
    },
    {
        id: "bayquniyyah",
        title: "البيقونية",
        author: "عمر بن محمد البيقوني",
        category: "مصطلح الحديث • PDF",
        remotePdfUrl: "",
        verses: [
            "أَبْدَأُ بِالْحَمْدِ مُصَلِّيًا عَلَى * مُحَمَّدٍ خَيْرِ نَبِيٍّ أُرْسِلَا",
            "وَذِي مِنَ أَقْسَامِ الْحَدِيثِ عِدَّةْ * وَكُلُّ وَاحِدٍ أَتَى وَحَدَّهُ"
        ]
    },
    {
        id: "qawaid-fiqhiyyah",
        title: "القواعد الفقهية",
        author: "منظومة القواعد الفقهية",
        category: "فقه وأصول • PDF",
        remotePdfUrl: "",
        verses: [
            "الْأُمُورُ بِمَقَاصِدِهَا • وَالْيَقِينُ لَا يُزَالُ بِالشَّكِّ • وَالْمَشَقَّةُ تَجْلِبُ التَّيْسِيرَ"
        ]
    },
    {
        id: "rahabiyyah",
        title: "الرحبية",
        author: "الإمام الرحبي",
        category: "الفرائض • PDF",
        remotePdfUrl: "",
        verses: [
            "أَوَّلُ مَا نَسْتَفْتِحُ الْمَقَالَا * بِذِكْرِ حَمْدِ رَبِّنَا تَعَالَى"
        ]
    }
];

let activeMutoonBook = null;
let activeMutoonPdfUrl = null;

function openMutoonDb() {
    return new Promise((resolve, reject) => {
        if (!("indexedDB" in window)) return reject(new Error("IndexedDB unsupported"));
        const req = indexedDB.open(MUTOON_DB_NAME, 1);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(MUTOON_DB_STORE)) {
                db.createObjectStore(MUTOON_DB_STORE, { keyPath: "id" });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function saveMutoonBlobToStorage(bookId, blob, fileName) {
    const db = await openMutoonDb();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(MUTOON_DB_STORE, "readwrite");
        tx.objectStore(MUTOON_DB_STORE).put({ id: bookId, blob, name: fileName, savedAt: Date.now() });
        tx.oncomplete = () => {
            const meta = getMutoonPdfMeta();
            meta[bookId] = fileName;
            localStorage.setItem(MUTOON_PDF_META_KEY, JSON.stringify(meta));
            resolve();
        };
        tx.onerror = () => reject(tx.error);
    });
}

async function getMutoonBlobFromStorage(bookId) {
    try {
        const db = await openMutoonDb();
        return await new Promise((resolve, reject) => {
            const tx = db.transaction(MUTOON_DB_STORE, "readonly");
            const req = tx.objectStore(MUTOON_DB_STORE).get(bookId);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
        });
    } catch {
        return null;
    }
}

async function deleteMutoonBlobFromStorage(bookId) {
    try {
        const db = await openMutoonDb();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(MUTOON_DB_STORE, "readwrite");
            tx.objectStore(MUTOON_DB_STORE).delete(bookId);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch {}
    const meta = getMutoonPdfMeta();
    delete meta[bookId];
    localStorage.setItem(MUTOON_PDF_META_KEY, JSON.stringify(meta));
}

function getMutoonPdfMeta() {
    try {
        return JSON.parse(localStorage.getItem(MUTOON_PDF_META_KEY) || "{}");
    } catch {
        return {};
    }
}

async function openMutoonLibrary() {
    const meta = getMutoonPdfMeta();
    document.getElementById("mutoon-shelf-view").style.display = "grid";
    document.getElementById("mutoon-reader-view").style.display = "none";
    document.getElementById("mutoon-modal-title").textContent = "المتون العلمية";

    const shelf = document.getElementById("mutoon-shelf-view");
    shelf.innerHTML = MUTOON_BOOKS.map((book, idx) => {
        const installed = !!meta[book.id];
        return `
            <div class="mutoon-book-card" onclick="openMutoonBook(${idx})">
                <div class="mutoon-book-cover">
                    <div class="mutoon-cover-frame-top">✦ ۞ ✦</div>
                    <div class="mutoon-cover-book-title">${book.title}</div>
                    <div class="mutoon-cover-badge">${installed ? "مثبّت" : book.category}</div>
                </div>
                <div class="mutoon-book-label">${book.title}</div>
            </div>
        `;
    }).join("");

    document.getElementById("mutoon-modal").classList.add("active");
}

async function openMutoonBook(idx) {
    const book = MUTOON_BOOKS[idx];
    if (!book) return;
    activeMutoonBook = book;
    clearMutoonPdfViewOnly();

    document.getElementById("mutoon-shelf-view").style.display = "none";
    document.getElementById("mutoon-reader-view").style.display = "block";
    document.getElementById("mutoon-cover-stage").style.display = "flex";
    document.getElementById("mutoon-book-content-stage").style.display = "none";

    document.getElementById("mutoon-modal-title").textContent = `غلاف ${book.title}`;
    document.getElementById("mutoon-reader-title").textContent = book.title;
    document.getElementById("mutoon-reader-sub").textContent = book.author;
    document.getElementById("mutoon-author-label").textContent = book.author;

    const stored = await getMutoonBlobFromStorage(book.id);
    const statusEl = document.getElementById("mutoon-install-status");
    const openBtn = document.getElementById("mutoon-open-btn");
    if (stored && stored.blob) {
        statusEl.textContent = "الكتاب موجود ومثبّت في ذاكرة البرنامج — جاهز للفتح";
        openBtn.textContent = "فتح الكتاب";
    } else if (book.remotePdfUrl) {
        statusEl.textContent = "الكتاب غير موجود محلياً — عند الضغط على فتح سيتم تنزيله وتثبيته تلقائياً";
        openBtn.textContent = "فتح الكتاب (تنزيل وتثبيت)";
    } else {
        statusEl.textContent = "الكتاب غير موجود محلياً — عند الضغط على فتح يمكنك تثبيت ملف PDF من هاتفك";
        openBtn.textContent = "فتح الكتاب";
    }
}

async function openSelectedMutoonBook() {
    if (!activeMutoonBook) return;
    const statusEl = document.getElementById("mutoon-install-status");
    const book = activeMutoonBook;

    let stored = await getMutoonBlobFromStorage(book.id);
    if (stored && stored.blob) {
        statusEl.textContent = "الكتاب بالفتح...";
        await presentMutoonBookContent(book, stored.blob, stored.name || `${book.title}.pdf`);
        return;
    }

    if (book.remotePdfUrl) {
        statusEl.textContent = "الكتاب غير موجود — جاري التنزيل من الإنترنت والتثبيت في ذاكرة البرنامج...";
        try {
            const resp = await fetch(book.remotePdfUrl);
            if (!resp.ok) throw new Error("Download failed");
            const blob = await resp.blob();
            const fileName = `${book.id}.pdf`;
            await saveMutoonBlobToStorage(book.id, blob, fileName);
            statusEl.textContent = "تم التنزيل والتثبيت — جاري الفتح...";
            await presentMutoonBookContent(book, blob, fileName);
            return;
        } catch {
            statusEl.textContent = "تعذر التنزيل التلقائي — افتح نافذة الكتاب لرفع ملف PDF وتثبيته محلياً.";
        }
    } else {
        statusEl.textContent = "الكتاب غير موجود — افتح نافذة الكتاب لرفع ملف PDF وتثبيته محلياً.";
    }

    await presentMutoonBookContent(book, null, "");
}

async function presentMutoonBookContent(book, blob, fileName) {
    document.getElementById("mutoon-cover-stage").style.display = "none";
    document.getElementById("mutoon-book-content-stage").style.display = "block";
    document.getElementById("mutoon-modal-title").textContent = book.title;

    const versesBox = document.getElementById("mutoon-verses-box");
    versesBox.innerHTML = book.verses
        .map((v, i) => `<div class="mutoon-verse-row">${toArabicDigits(i + 1)}. ${v}</div>`)
        .join("");

    if (blob) {
        if (activeMutoonPdfUrl && activeMutoonPdfUrl.startsWith("blob:")) {
            URL.revokeObjectURL(activeMutoonPdfUrl);
        }
        activeMutoonPdfUrl = URL.createObjectURL(blob);
        showMutoonPdf(activeMutoonPdfUrl, `مثبّت في ذاكرة البرنامج: ${fileName}`);
    } else {
        clearMutoonPdfViewOnly();
        document.getElementById("mutoon-audio-status").textContent = "لا يوجد ملف PDF مثبّت بعد — استخدم «تثبيت/استبدال PDF»";
    }
}

function returnToBookCover() {
    clearMutoonPdfViewOnly();
    if (!activeMutoonBook) {
        backToMutoonShelf();
        return;
    }
    const idx = MUTOON_BOOKS.findIndex(b => b.id === activeMutoonBook.id);
    openMutoonBook(idx >= 0 ? idx : 0);
}

async function handleMutoonPdfUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file || !activeMutoonBook) return;
    await saveMutoonBlobToStorage(activeMutoonBook.id, file, file.name);
    if (activeMutoonPdfUrl && activeMutoonPdfUrl.startsWith("blob:")) {
        URL.revokeObjectURL(activeMutoonPdfUrl);
    }
    activeMutoonPdfUrl = URL.createObjectURL(file);
    showMutoonPdf(activeMutoonPdfUrl, `تم التثبيت في ذاكرة البرنامج: ${file.name}`);
    event.target.value = "";
}

function showMutoonPdf(url, label) {
    activeMutoonPdfUrl = url;
    const wrap = document.getElementById("mutoon-pdf-viewer-wrap");
    const iframe = document.getElementById("mutoon-pdf-iframe");
    iframe.src = url;
    wrap.style.display = "block";
    document.getElementById("mutoon-audio-status").textContent = label;
}

function openMutoonPdfInTab() {
    if (!activeMutoonPdfUrl) {
        document.getElementById("mutoon-audio-status").textContent = "حمّل ملف PDF أولاً من زر «تثبيت/استبدال PDF».";
        return;
    }
    window.open(activeMutoonPdfUrl, "_blank");
}

function clearMutoonPdfViewOnly() {
    const wrap = document.getElementById("mutoon-pdf-viewer-wrap");
    const iframe = document.getElementById("mutoon-pdf-iframe");
    if (iframe) iframe.src = "";
    if (wrap) wrap.style.display = "none";
}

async function clearMutoonPdf() {
    if (activeMutoonPdfUrl && activeMutoonPdfUrl.startsWith("blob:")) {
        URL.revokeObjectURL(activeMutoonPdfUrl);
    }
    activeMutoonPdfUrl = null;
    if (activeMutoonBook) {
        await deleteMutoonBlobFromStorage(activeMutoonBook.id);
    }
    clearMutoonPdfViewOnly();
    document.getElementById("mutoon-audio-status").textContent = "تم حذف الكتاب من ذاكرة البرنامج";
}

function backToMutoonShelf() {
    clearMutoonPdfViewOnly();
    document.getElementById("mutoon-reader-view").style.display = "none";
    document.getElementById("mutoon-shelf-view").style.display = "grid";
    document.getElementById("mutoon-modal-title").textContent = "المتون العلمية";
}

function closeMutoonModal(e) {
    if (e.target.id === "mutoon-modal") forceCloseMutoonModal();
}

function forceCloseMutoonModal() {
    clearMutoonPdfViewOnly();
    document.getElementById("mutoon-modal").classList.remove("active");
}

if (document.getElementById("tajweed-screen")?.classList.contains("active")) {
    renderTajweedBook();
}


// === حصن المسلم: أذكار الصباح والمساء منفصلة بصوت الشيخ مشاري العفاسي ===
const ALAFASY_RECITER = "Alafasy_128kbps";
const ADHKAR_COUNTS_KEY = "younis_adhkar_counts_v1";

const ADHKAR_DATA = {
    morning: [
        { id: "m1", title: "آية الكرسي", bg: "bg-protection", repeat: 1, audioAyahs: ["002255"], text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.", benefit: "من قالها حين يصبح أُجير من الجن حتى يمسي." },
        { id: "m2", title: "سورة الإخلاص", bg: "bg-protection", repeat: 3, audioAyahs: ["112001","112002","112003","112004"], text: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ.", benefit: "تكفيك من كل شيء ثلاث مرات صباحاً ومساءً." },
        { id: "m3", title: "سورة الفلق", bg: "bg-protection", repeat: 3, audioAyahs: ["113001","113002","113003","113004","113005"], text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ.", benefit: "حفظ من الشرور والحسد." },
        { id: "m4", title: "سورة الناس", bg: "bg-protection", repeat: 3, audioAyahs: ["114001","114002","114003","114004","114005","114006"], text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ.", benefit: "استعاذة شاملة من الوسواس." },
        { id: "m5", title: "أصبحنا وأصبح الملك لله", bg: "bg-dawn", repeat: 1, text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ.", benefit: "استفتاح اليوم بالحمد والاستعاذة والتوكل على الله." },
        { id: "m6", title: "اللهم بك أصبحنا", bg: "bg-dawn", repeat: 1, text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", benefit: "إقرار بالافتقار إلى الله في كل حال." },
        { id: "m7", title: "سيّد الاستغفار", bg: "bg-mercy", repeat: 1, text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", benefit: "من قالها موقناً بها فمات من يومه دخل الجنة." },
        { id: "m8", title: "رضيت بالله رباً", bg: "bg-peace", repeat: 3, text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.", benefit: "كان حقاً على الله أن يرضيه يوم القيامة." },
        { id: "m9", title: "اللهم إني أسألك العافية", bg: "bg-peace", repeat: 3, text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي.", benefit: "سؤال الله الحفظ في الدين والدنيا والأهل والمال." },
        { id: "m10", title: "اللهم عافني في بدني", bg: "bg-peace", repeat: 3, text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ.", benefit: "حفظ الجوارح والسلامة." },
        { id: "m11", title: "بسم الله الذي لا يضر مع اسمه شيء", bg: "bg-protection", repeat: 3, text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", benefit: "لم يضره شيء من الله حتى يمسي." },
        { id: "m12", title: "أعوذ بكلمات الله التامات", bg: "bg-protection", repeat: 3, text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", benefit: "تحصين من شر المخلوقات." },
        { id: "m13", title: "يا حي يا قيوم برحمتك أستغيث", bg: "bg-mercy", repeat: 3, text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ.", benefit: "استغاثة وإصلاح للقلب والعمل." },
        { id: "m14", title: "أصبحنا على فطرة الإسلام", bg: "bg-dawn", repeat: 1, text: "أَصْبَحْنَا عَلَىٰ فِطْرَةِ الْإِسْلَامِ، وَعَلَىٰ كَلِمَةِ الْإِخْلَاصِ، وَعَلَىٰ دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَىٰ مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.", benefit: "ثبات على الفطرة والتوحيد." },
        { id: "m15", title: "سبحان الله وبحمده عدد خلقه", bg: "bg-mercy", repeat: 3, text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", benefit: "تسبيح عظيم مضاعف." },
        { id: "m16", title: "اللهم إني أعوذ بك من الهم والحزن", bg: "bg-peace", repeat: 3, text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ.", benefit: "تفريج الهموم وقضاء الدين." },
        { id: "m17", title: "اللهم إني أصبحت أشهدك", bg: "bg-dawn", repeat: 4, text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", benefit: "أعتقه الله من النار." },
        { id: "m18", title: "اللهم ما أصبح بي من نعمة", bg: "bg-mercy", repeat: 1, text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", benefit: "أداء شكر يومه." },
        { id: "m19", title: "حسبي الله لا إله إلا هو", bg: "bg-protection", repeat: 7, text: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", benefit: "كفاه الله ما أهمه." },
        { id: "m20", title: "اللهم إني أسألك علماً نافعاً", bg: "bg-dawn", repeat: 1, text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", benefit: "دعاء البركة في العلم والرزق والعمل." },
        { id: "m21", title: "سبحان الله وبحمده", bg: "bg-mercy", repeat: 100, text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", benefit: "حُطّت خطاياه وإن كانت مثل زبد البحر." }
    ],
    evening: [
        { id: "e1", title: "آية الكرسي", bg: "bg-protection", repeat: 1, audioAyahs: ["002255"], text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.", benefit: "من قالها حين يمسي أُجير من الجن حتى يصبح." },
        { id: "e2", title: "سورة الإخلاص", bg: "bg-protection", repeat: 3, audioAyahs: ["112001","112002","112003","112004"], text: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ.", benefit: "تكفيك من كل شيء ثلاث مرات صباحاً ومساءً." },
        { id: "e3", title: "سورة الفلق", bg: "bg-protection", repeat: 3, audioAyahs: ["113001","113002","113003","113004","113005"], text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ.", benefit: "حفظ من الشرور والحسد." },
        { id: "e4", title: "سورة الناس", bg: "bg-protection", repeat: 3, audioAyahs: ["114001","114002","114003","114004","114005","114006"], text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ.", benefit: "استعاذة شاملة من الوسواس." },
        { id: "e5", title: "أمسينا وأمسى الملك لله", bg: "bg-night", repeat: 1, text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.", benefit: "استقبال الليل بالحمد والاستعاذة." },
        { id: "e6", title: "اللهم بك أمسينا", bg: "bg-night", repeat: 1, text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", benefit: "تفويض الأمر إلى الله." },
        { id: "e7", title: "سيّد الاستغفار", bg: "bg-mercy", repeat: 1, text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", benefit: "من قالها موقناً بها فمات من ليلته دخل الجنة." },
        { id: "e8", title: "رضيت بالله رباً", bg: "bg-peace", repeat: 3, text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.", benefit: "رضا وطمأنينة القلب." },
        { id: "e9", title: "اللهم إني أسألك العافية", bg: "bg-peace", repeat: 3, text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي.", benefit: "سؤال العفو والعافية." },
        { id: "e10", title: "اللهم عافني في بدني", bg: "bg-peace", repeat: 3, text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ.", benefit: "حفظ البدن والحواس." },
        { id: "e11", title: "بسم الله الذي لا يضر مع اسمه شيء", bg: "bg-protection", repeat: 3, text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", benefit: "حماية حتى الصباح." },
        { id: "e12", title: "أعوذ بكلمات الله التامات من شر ما خلق", bg: "bg-protection", repeat: 3, text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", benefit: "لم تضره حمة تلك الليلة." },
        { id: "e13", title: "يا حي يا قيوم برحمتك أستغيث", bg: "bg-mercy", repeat: 3, text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ.", benefit: "استغاثة وطلب العون." },
        { id: "e14", title: "أمسينا على فطرة الإسلام", bg: "bg-night", repeat: 1, text: "أَمْسَيْنَا عَلَىٰ فِطْرَةِ الْإِسْلَامِ، وَعَلَىٰ كَلِمَةِ الْإِخْلَاصِ، وَعَلَىٰ دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَىٰ مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.", benefit: "ثبات على التوحيد." },
        { id: "e15", title: "سبحان الله وبحمده عدد خلقه", bg: "bg-mercy", repeat: 3, text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", benefit: "تسبيح عظيم." },
        { id: "e16", title: "اللهم إني أعوذ بك من الهم والحزن", bg: "bg-peace", repeat: 3, text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ.", benefit: "سكينة وطمأنينة." },
        { id: "e17", title: "اللهم إني أمسيت أشهدك", bg: "bg-night", repeat: 4, text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", benefit: "أعتقه الله من النار." },
        { id: "e18", title: "اللهم ما أمسى بي من نعمة", bg: "bg-mercy", repeat: 1, text: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", benefit: "أداء شكر الليلة." },
        { id: "e19", title: "حسبي الله لا إله إلا هو", bg: "bg-protection", repeat: 7, text: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", benefit: "كفاية وحفظ." },
        { id: "e20", title: "سبحان الله وبحمده", bg: "bg-mercy", repeat: 100, text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", benefit: "مغفرة للذنوب." }
    ],
    sleep: [
        { id: "s1", title: "آية الكرسي عند النوم", bg: "bg-protection", repeat: 1, audioAyahs: ["002255"], text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.", benefit: "لا يزال عليه من الله حافظ ولا يقربه شيطان حتى يصبح." },
        { id: "s2", title: "المعوّذات في الكفين", bg: "bg-protection", repeat: 3, audioAyahs: ["112001","112002","112003","112004","113001","113002","113003","113004","113005","114001","114002","114003","114004","114005","114006"], text: "قُلْ هُوَ اللَّهُ أَحَدٌ • قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ • قُلْ أَعُوذُ بِرَبِّ النَّاسِ.", benefit: "يجمع كفيه ثم ينفث فيهما ويمسح بهما ما استطاع من جسده." },
        { id: "s3", title: "باسمك اللهم أموت وأحيا", bg: "bg-night", repeat: 1, text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", benefit: "دعاء عند وضع الجنب للنوم." },
        { id: "s4", title: "باسمك ربي وضعت جنبي", bg: "bg-night", repeat: 1, text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", benefit: "حفظ النفس عند النوم." },
        { id: "s5", title: "اللهم قني عذابك يوم تبعث عبادك", bg: "bg-protection", repeat: 3, text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", benefit: "استعاذة من عذاب الآخرة." },
        { id: "s6", title: "اللهم أسلمت نفسي إليك", bg: "bg-peace", repeat: 1, text: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ.", benefit: "من قالها ثم مات من ليلته فهو على الفطرة." },
        { id: "s7", title: "سبحان الله والحمد لله والله أكبر", bg: "bg-mercy", repeat: 1, text: "سُبْحَانَ اللَّهِ (٣٣) • الْحَمْدُ لِلَّهِ (٣٣) • اللَّهُ أَكْبَرُ (٣٤).", benefit: "خير من خادم ويعين على القوة والراحة." },
        { id: "s8", title: "اللهم رب السموات ورب الأرض", bg: "bg-protection", repeat: 1, text: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ وَرَبَّ الْأَرْضِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَىٰ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ.", benefit: "أمان وسكينة قبل النوم." }
    ]
};

function getAdhkarCountsStore() {
    try {
        return JSON.parse(localStorage.getItem(ADHKAR_COUNTS_KEY) || "{}");
    } catch {
        return {};
    }
}

function saveAdhkarCount(id, val) {
    const store = getAdhkarCountsStore();
    store[id] = val;
    localStorage.setItem(ADHKAR_COUNTS_KEY, JSON.stringify(store));
}

const _origNavigateToHisn = navigateTo;
navigateTo = function(screenId) {
    if (screenId !== "hisn-screen") {
        stopAdhkarAudio();
    }
    _origNavigateToHisn(screenId);
    if (screenId === "hisn-screen") {
        renderAdhkarScreen();
    }
};

function switchAdhkarPeriod(period) {
    if (adhkarPeriod === period) return;
    stopAdhkarAudio();
    adhkarPeriod = period;
    adhkarIndex = 0;
    renderAdhkarScreen();
}

function renderAdhkarScreen() {
    const list = ADHKAR_DATA[adhkarPeriod] || ADHKAR_DATA.morning;
    const item = list[adhkarIndex] || list[0];

    document.getElementById("tab-morning").classList.toggle("active", adhkarPeriod === "morning");
    document.getElementById("tab-evening").classList.toggle("active", adhkarPeriod === "evening");

    document.getElementById("adhkar-counter-badge").textContent =
        `${toArabicDigits(adhkarIndex + 1)} / ${toArabicDigits(list.length)}`;

    const card = document.getElementById("adhkar-card");
    card.className = `adhkar-card ${item.bg || "bg-dawn"}`;

    document.getElementById("adhkar-period-chip").textContent =
        adhkarPeriod === "morning" ? "☀️ أذكار الصباح" : (adhkarPeriod === "evening" ? "🌙 أذكار المساء" : "🛏️ أذكار النوم");
    document.getElementById("adhkar-repeat-target").textContent =
        `التكرار المطلوب: ${toArabicDigits(item.repeat)}`;
    document.getElementById("adhkar-title").textContent = item.title;
    document.getElementById("adhkar-text").textContent = item.text;
    document.getElementById("adhkar-benefit").textContent = item.benefit || "";

    const counts = getAdhkarCountsStore();
    const done = counts[item.id] || 0;
    document.getElementById("adhkar-done-count").textContent = toArabicDigits(done);
    document.getElementById("adhkar-goal-count").textContent = toArabicDigits(item.repeat);

    const counterBtn = document.getElementById("adhkar-counter-btn");
    counterBtn.classList.toggle("completed", done >= item.repeat);

    document.getElementById("adhkar-play-btn").textContent = "🔊 استماع بصوت العفاسي";
    document.getElementById("adhkar-audio-status").textContent =
        "جاهز للاستماع بصوت الشيخ مشاري العفاسي";
}

function incrementAdhkarCount() {
    const list = ADHKAR_DATA[adhkarPeriod] || ADHKAR_DATA.morning;
    const item = list[adhkarIndex];
    const counts = getAdhkarCountsStore();
    const nextVal = (counts[item.id] || 0) + 1;
    saveAdhkarCount(item.id, nextVal);
    renderAdhkarScreen();
}

function resetCurrentAdhkarCount() {
    const list = ADHKAR_DATA[adhkarPeriod] || ADHKAR_DATA.morning;
    const item = list[adhkarIndex];
    saveAdhkarCount(item.id, 0);
    renderAdhkarScreen();
}

function nextAdhkar() {
    stopAdhkarAudio();
    const list = ADHKAR_DATA[adhkarPeriod] || ADHKAR_DATA.morning;
    adhkarIndex = (adhkarIndex + 1) % list.length;
    renderAdhkarScreen();
}

function prevAdhkar() {
    stopAdhkarAudio();
    const list = ADHKAR_DATA[adhkarPeriod] || ADHKAR_DATA.morning;
    adhkarIndex = (adhkarIndex - 1 + list.length) % list.length;
    renderAdhkarScreen();
}

function toggleAdhkarAudio() {
    if (!adhkarAudio.paused) {
        adhkarAudio.pause();
        document.getElementById("adhkar-play-btn").textContent = "▶ استئناف";
        document.getElementById("adhkar-audio-status").textContent = "متوقف مؤقتاً";
        return;
    }

    stopAudio();
    stopTajweedAudio();

    const list = ADHKAR_DATA[adhkarPeriod] || ADHKAR_DATA.morning;
    const item = list[adhkarIndex];

    if (item.audioAyahs && item.audioAyahs.length) {
        adhkarQueue = item.audioAyahs.map(id => `https://everyayah.com/data/${ALAFASY_RECITER}/${id}.mp3`);
        adhkarQueuePos = 0;
        playNextAdhkarInQueue(item.title);
        return;
    }

    if (item.audioUrl) {
        adhkarQueue = [item.audioUrl];
        adhkarQueuePos = 0;
        playNextAdhkarInQueue(item.title);
        return;
    }

    document.getElementById("adhkar-audio-status").textContent = "لا يوجد ملف صوتي متاح لهذا الذكر حالياً.";
}

function playNextAdhkarInQueue(title) {
    if (adhkarQueuePos >= adhkarQueue.length) {
        document.getElementById("adhkar-play-btn").textContent = "🔊 استماع بصوت العفاسي";
        document.getElementById("adhkar-audio-status").textContent = "انتهت التلاوة";
        return;
    }

    adhkarAudio.src = adhkarQueue[adhkarQueuePos];
    adhkarAudio.play().then(() => {
        document.getElementById("adhkar-play-btn").textContent = "⏸ إيقاف مؤقت";
        document.getElementById("adhkar-audio-status").textContent =
            `جاري تشغيل «${title}» بصوت الشيخ العفاسي...`;
    }).catch(() => {
        const list = ADHKAR_DATA[adhkarPeriod] || ADHKAR_DATA.morning;
        const item = list[adhkarIndex];
        if (item && item.text && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(item.text);
            utter.lang = "ar-SA";
            utter.onend = () => {
                document.getElementById("adhkar-play-btn").textContent = "🔊 استماع بصوت العفاسي";
                document.getElementById("adhkar-audio-status").textContent = "انتهت القراءة الصوتية";
            };
            document.getElementById("adhkar-audio-status").textContent = `قراءة صوتية لـ «${title}»...`;
            window.speechSynthesis.speak(utter);
        } else {
            document.getElementById("adhkar-audio-status").textContent = "تعذر تشغيل الصوت — تحقق من الاتصال بالإنترنت";
        }
    });

    adhkarAudio.onended = () => {
        adhkarQueuePos++;
        playNextAdhkarInQueue(title);
    };
}

function stopAdhkarAudio() {
    adhkarAudio.pause();
    adhkarAudio.currentTime = 0;
    adhkarQueue = [];
    adhkarQueuePos = 0;
    const btn = document.getElementById("adhkar-play-btn");
    if (btn) btn.textContent = "🔊 استماع بصوت العفاسي";
}


// === مواقيت الصلاة التلقائية (تصميم كحلي ملكي ومُذهّب + ساعة حية + هجري + ضحى) ===
const PRAYER_CITIES = {
    cairo:    { name: "الجيزة / القاهرة", lat: 30.0131, lng: 31.2089, tz: 2 },
    alex:     { name: "الإسكندرية",      lat: 31.2001, lng: 29.9187, tz: 2 },
    makkah:   { name: "مكة المكرمة",     lat: 21.4225, lng: 39.8262, tz: 3 },
    madinah:  { name: "المدينة المنورة",  lat: 24.5247, lng: 39.5692, tz: 3 },
    riyadh:   { name: "الرياض",           lat: 24.7136, lng: 46.6753, tz: 3 },
    dubai:    { name: "دبي",              lat: 25.2048, lng: 55.2708, tz: 4 },
    amman:    { name: "عمّان",            lat: 31.9454, lng: 35.9284, tz: 3 },
    istanbul: { name: "إسطنبول",         lat: 41.0082, lng: 28.9784, tz: 3 }
};

const PRAYER_STORAGE_KEY = "younis_prayer_loc_v1";
let prayerLocation = { ...PRAYER_CITIES.cairo, cityKey: "cairo", method: "egypt" };
let prayerCountdownTimer = null;
let todayPrayerSchedule = [];
let sunriseHoursVal = 6.75;

function deg2rad(d) { return (d * Math.PI) / 180; }
function rad2deg(r) { return (r * 180) / Math.PI; }

function julianDate(year, month, day) {
    if (month <= 2) { year -= 1; month += 12; }
    const A = Math.floor(year / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

function sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = deg2rad((357.529 + 0.98560028 * D) % 360);
    const q = (280.459 + 0.98564736 * D) % 360;
    const L = deg2rad((q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) % 360);
    const e = deg2rad(23.439 - 0.00000036 * D);
    const RA = rad2deg(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L))) / 15;
    const eqT = q / 15 - ((RA % 24 + 24) % 24);
    const decl = rad2deg(Math.asin(Math.sin(e) * Math.sin(L)));
    return { eqT, decl };
}

function hourAngle(lat, decl, angle) {
    const cosH = (Math.sin(deg2rad(angle)) - Math.sin(deg2rad(lat)) * Math.sin(deg2rad(decl))) /
                 (Math.cos(deg2rad(lat)) * Math.cos(deg2rad(decl)));
    return rad2deg(Math.acos(Math.max(-1, Math.min(1, cosH)))) / 15;
}

function computePrayerTimes(date, lat, lng, tz, method) {
    const jd = julianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / 360;
    const { eqT, decl } = sunPosition(jd);
    const dhuhr = 12 + tz - (lng / 15) - eqT;

    const angles = {
        egypt:     { fajr: 19.5, isha: 17.5 },
        ummalqura: { fajr: 18.5, isha: 90, ishaIsMins: true },
        mwl:       { fajr: 18.0, isha: 17.0 },
        isna:      { fajr: 15.0, isha: 15.0 }
    }[method] || { fajr: 19.5, isha: 17.5 };

    const fajr = dhuhr - hourAngle(lat, decl, -angles.fajr);
    const sunrise = dhuhr - hourAngle(lat, decl, -0.833);
    const sunset = dhuhr + hourAngle(lat, decl, -0.833);
    const maghrib = sunset;
    const isha = angles.ishaIsMins ? sunset + angles.isha / 60 : dhuhr + hourAngle(lat, decl, -angles.isha);

    const tanDiff = Math.abs(lat - decl);
    const asrFactor = Math.atan(1 / (1 + Math.tan(deg2rad(tanDiff))));
    const asrAngle = rad2deg(asrFactor);
    const cosAsr = (Math.sin(deg2rad(asrAngle)) - Math.sin(deg2rad(lat)) * Math.sin(deg2rad(decl))) /
                   (Math.cos(deg2rad(lat)) * Math.cos(deg2rad(decl)));
    const asr = dhuhr + rad2deg(Math.acos(Math.max(-1, Math.min(1, cosAsr)))) / 15;

    sunriseHoursVal = sunrise;

    return [
        { key: "fajr",    name: "الفجر",  hours: fajr },
        { key: "sunrise", name: "الشروق", hours: sunrise },
        { key: "dhuhr",   name: "الظهر",  hours: dhuhr },
        { key: "asr",     name: "العصر",  hours: asr },
        { key: "maghrib", name: "المغرب", hours: maghrib },
        { key: "isha",    name: "العشاء", hours: isha }
    ];
}

function computeQiblaAngle(lat, lng) {
    const kaabaLat = deg2rad(21.4225);
    const kaabaLng = deg2rad(39.8262);
    const dLng = kaabaLng - deg2rad(lng);
    const y = Math.sin(dLng);
    const x = Math.cos(deg2rad(lat)) * Math.tan(kaabaLat) - Math.sin(deg2rad(lat)) * Math.cos(dLng);
    return Math.round((rad2deg(Math.atan2(y, x)) + 360) % 360);
}

function formatPrayerHoursEnglish(h) {
    const norm = ((h % 24) + 24) % 24;
    const totalMins = Math.round(norm * 60);
    const h24 = Math.floor(totalMins / 60) % 24;
    const mins = totalMins % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${String(h12).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${period}`;
}

function loadPrayerPrefs() {
    try {
        const saved = JSON.parse(localStorage.getItem(PRAYER_STORAGE_KEY) || "null");
        if (saved && saved.lat && saved.lng) prayerLocation = saved;
    } catch {}
}

function savePrayerPrefs() {
    localStorage.setItem(PRAYER_STORAGE_KEY, JSON.stringify(prayerLocation));
}

function onPrayerCityChange() {
    const key = document.getElementById("prayer-city-select").value;
    const c = PRAYER_CITIES[key] || PRAYER_CITIES.cairo;
    prayerLocation = { ...prayerLocation, ...c, cityKey: key };
    savePrayerPrefs();
    recalculatePrayerTimes();
}

function detectPrayerLocationGPS() {
    const note = document.getElementById("prayer-source-note");
    if (!navigator.geolocation) {
        if (note) note.textContent = "GPS غير مدعوم — يتم الحساب حسب المدينة المختارة";
        return;
    }
    if (note) note.textContent = "جاري تحديد موقعك عبر GPS...";
    navigator.geolocation.getCurrentPosition(
        pos => {
            const tz = -new Date().getTimezoneOffset() / 60;
            prayerLocation = {
                ...prayerLocation,
                name: "موقعي الحالي (GPS)",
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
                tz
            };
            savePrayerPrefs();
            recalculatePrayerTimes();
            const n = document.getElementById("prayer-source-note");
            if (n) n.textContent = "تم التحديث تلقائياً حسب إحداثيات GPS";
        },
        () => {
            if (note) note.textContent = "تعذر الوصول لـ GPS — تم الإبقاء على المدينة المختارة";
        }
    );
}

function updateLiveClockAndDates() {
    const now = new Date();
    const h24 = now.getHours();
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    const mins = String(now.getMinutes()).padStart(2, "0");
    const secs = String(now.getSeconds()).padStart(2, "0");
    const ampm = h24 >= 12 ? "PM" : "AM";

    const clk = document.getElementById("prayer-live-clock");
    const ap = document.getElementById("prayer-live-ampm");
    const sc = document.getElementById("prayer-live-sec");
    if (clk) clk.textContent = `${String(h12).padStart(2, "0")}:${mins}`;
    if (ap) ap.textContent = ampm;
    if (sc) sc.textContent = secs;

    try {
        const hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
            weekday: "long", day: "numeric", month: "long", year: "numeric"
        }).format(now);
        const hEl = document.getElementById("prayer-hijri-date");
        if (hEl) hEl.textContent = `${hijri} هـ`;

        const greg = new Intl.DateTimeFormat("ar-EG", {
            day: "numeric", month: "long", year: "numeric"
        }).format(now);
        const gEl = document.getElementById("prayer-greg-loc-date");
        if (gEl) gEl.textContent = `${greg} م • ${prayerLocation.name}`;
    } catch {}
}

function recalculatePrayerTimes() {
    const methodSel = document.getElementById("prayer-method-select");
    if (methodSel) prayerLocation.method = methodSel.value;
    savePrayerPrefs();

    const now = new Date();
    const raw = computePrayerTimes(now, prayerLocation.lat, prayerLocation.lng, prayerLocation.tz, prayerLocation.method);

    const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    const mainKeys = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
    let nextKey = mainKeys.find(k => {
        const item = raw.find(p => p.key === k);
        return item && (((item.hours % 24) + 24) % 24) * 60 > nowMinutes;
    });
    if (!nextKey) nextKey = "fajr";

    todayPrayerSchedule = raw.map(p => ({ ...p, isNext: p.key === nextKey }));

    const qiblaEl = document.getElementById("prayer-qibla-label");
    const duhaEl = document.getElementById("prayer-duha-label");
    const sunEl = document.getElementById("prayer-sunrise-label");
    if (qiblaEl) qiblaEl.textContent = `القبلة: ${computeQiblaAngle(prayerLocation.lat, prayerLocation.lng)}°`;
    if (duhaEl) duhaEl.textContent = `الضحى: ${formatPrayerHoursEnglish(sunriseHoursVal + 0.25)}`;
    if (sunEl) sunEl.textContent = `الشروق: ${formatPrayerHoursEnglish(sunriseHoursVal)}`;

    const listEl = document.getElementById("prayer-times-list");
    if (listEl) {
        const displayed = todayPrayerSchedule.filter(p => mainKeys.includes(p.key));
        let html = "";
        displayed.forEach(p => {
            html += `
                <div class="prayer-hex-row ${p.isNext ? "next-prayer" : ""}">
                    <span class="p-name">${p.name}</span>
                    <span class="p-time">${formatPrayerHoursEnglish(p.hours)}</span>
                </div>
            `;
            if (p.isNext) {
                html += `<div class="prayer-countdown-hex" id="prayer-next-countdown">المتبقي على صلاة ${p.name} --:--:--</div>`;
            }
        });
        listEl.innerHTML = html;
    }

    updateLiveClockAndDates();
    updatePrayerCountdown();
}

function updatePrayerCountdown() {
    if (!todayPrayerSchedule.length) return;
    const nextP = todayPrayerSchedule.find(p => p.isNext) || todayPrayerSchedule[0];
    const cdEl = document.getElementById("prayer-next-countdown");

    const now = new Date();
    const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    let targetSec = Math.round((((nextP.hours % 24) + 24) % 24) * 3600);
    if (targetSec <= nowSec) targetSec += 24 * 3600;
    const diff = targetSec - nowSec;

    const hh = String(Math.floor(diff / 3600)).padStart(2, "0");
    const mm = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const ss = String(diff % 60).padStart(2, "0");
    if (cdEl) cdEl.textContent = `المتبقي على صلاة ${nextP.name} ${hh}:${mm}:${ss}`;
}

const _origNavigateToPrayer = navigateTo;
navigateTo = function(screenId) {
    _origNavigateToPrayer(screenId);
    if (screenId === "prayer-screen") {
        loadPrayerPrefs();
        const citySel = document.getElementById("prayer-city-select");
        const methodSel = document.getElementById("prayer-method-select");
        if (citySel && prayerLocation.cityKey && PRAYER_CITIES[prayerLocation.cityKey]) {
            citySel.value = prayerLocation.cityKey;
        }
        if (methodSel && prayerLocation.method) {
            methodSel.value = prayerLocation.method;
        }
        recalculatePrayerTimes();
        if (prayerCountdownTimer) clearInterval(prayerCountdownTimer);
        prayerCountdownTimer = setInterval(() => {
            updateLiveClockAndDates();
            updatePrayerCountdown();
        }, 1000);
    } else if (prayerCountdownTimer) {
        clearInterval(prayerCountdownTimer);
        prayerCountdownTimer = null;
    }
};


// === ربط الكتاب الكامل لحصن المسلم (132 بابًا + أذكار النوم الموسّعة) داخل hisn-screen ===
const HISN_FULL_BOOK = [{"id": 1, "badgeAr": "الباب 1", "badgeEn": "Chapter 1", "titleAr": "أذكار الاستيقاظ من النوم", "titleEn": "When waking up", "descAr": "الأذكار والآيات الثابتة عند الاستيقاظ من النوم.", "descEn": "Supplications upon waking up.", "items": [{"num": 1, "textAr": "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.", "textEn": "All praise is for Allah who gave us life after having taken it from us and unto Him is the resurrection.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 11/113 ومسلم 4/2083", "sourceEn": "Al-Bukhari & Muslim"}, {"num": 2, "textAr": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، رَبِّ اغْفِرْ لِي.", "textEn": "None has the right to be worshipped except Allah, alone, without partner. To Him belongs all sovereignty and praise. Glory be to Allah, praise be to Allah, none has the right to be worshipped except Allah, Allah is the greatest, no power nor might except with Allah. My Lord, forgive me.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "noteAr": "من قال ذلك غُفر له، فإن دعا استُجيب له، فإن قام فتوضأ ثم صلى قُبلت صلاته.", "noteEn": "Whoever says this will be forgiven.", "sourceAr": "البخاري مع الفتح 3/39 وابن ماجه", "sourceEn": "Al-Bukhari & Ibn Majah"}, {"num": 3, "textAr": "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.", "textEn": "All praise is for Allah who restored to me my health and returned my soul and allowed me to remember Him.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 5/473", "sourceEn": "At-Tirmidhi 5/473"}, {"num": 4, "textAr": "آيات أواخر سورة آل عمران (190 - 200): ﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ...﴾.", "textEn": "The last ten verses of Surah Al-'Imran (3:190-200).", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 8/237 ومسلم 1/530", "sourceEn": "Al-Bukhari & Muslim"}]}, {"id": 2, "badgeAr": "الباب 2", "badgeEn": "Chapter 2", "titleAr": "دعاء لبس الثوب", "titleEn": "When wearing a garment", "descAr": "ما يُقال عند لبس الثوب.", "descEn": "Supplication when putting on clothes.", "items": [{"num": 5, "textAr": "الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا (الثَّوْبَ) وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.", "textEn": "All praise is for Allah who has clothed me with this garment and provided it for me.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أهل السنن إلا النسائي، إرواء الغليل 7/47", "sourceEn": "Sunan compilers except An-Nasa'i"}]}, {"id": 3, "badgeAr": "الباب 3", "badgeEn": "Chapter 3", "titleAr": "دعاء لبس الثوب الجديد", "titleEn": "When wearing a new garment", "descAr": "الذكر المأثور عند لبس ثوب جديد.", "descEn": "Supplication for a new garment.", "items": [{"num": 6, "textAr": "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ.", "textEn": "O Allah, praise be to You; You clothed me with it. I ask You for its good and seek refuge from its evil.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود والترمذي والبغوي", "sourceEn": "Abu Dawud, At-Tirmidhi & Al-Baghawi"}]}, {"id": 4, "badgeAr": "الباب 4", "badgeEn": "Chapter 4", "titleAr": "الدعاء لمن لبس ثوبًا جديدًا", "titleEn": "Supplication for one who wears a new garment", "descAr": "ما يُقال لمن يُرى عليه ثوب جديد.", "descEn": "What to say to someone wearing new clothes.", "items": [{"num": 7, "textAr": "تُبْلِي وَيُخْلِفُ اللَّهُ تَعَالَى.", "textEn": "May you wear it out and may Allah replace it.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/41", "sourceEn": "Abu Dawud 4/41"}, {"num": 8, "textAr": "الْبَسْ جَدِيدًا، وَعِشْ حَمِيدًا، وَمُتْ شَهِيدًا.", "textEn": "Wear it anew, live praiseworthily, and die a martyr.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "ابن ماجه 2/1178 والبغوي", "sourceEn": "Ibn Majah & Al-Baghawi"}]}, {"id": 5, "badgeAr": "الباب 5", "badgeEn": "Chapter 5", "titleAr": "ما يقول إذا وضع ثوبه", "titleEn": "Before undressing", "descAr": "الذكر عند خلع الثياب.", "descEn": "Remembrance when taking off clothes.", "items": [{"num": 9, "textAr": "بِسْمِ اللَّهِ.", "textEn": "In the name of Allah.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 2/505", "sourceEn": "At-Tirmidhi 2/505"}]}, {"id": 6, "badgeAr": "الباب 6", "badgeEn": "Chapter 6", "titleAr": "دعاء دخول الخلاء", "titleEn": "Before entering the toilet", "descAr": "ما يُقال عند دخول الخلاء.", "descEn": "Supplication before entering the restroom.", "items": [{"num": 10, "textAr": "بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ.", "textEn": "In the name of Allah. O Allah, I seek refuge in You from male and female devils.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 1/45 ومسلم 1/283", "sourceEn": "Al-Bukhari & Muslim"}]}, {"id": 7, "badgeAr": "الباب 7", "badgeEn": "Chapter 7", "titleAr": "دعاء الخروج من الخلاء", "titleEn": "After leaving the toilet", "descAr": "ما يُقال بعد الخروج من الخلاء.", "descEn": "Supplication upon exiting the restroom.", "items": [{"num": 11, "textAr": "غُفْرَانَكَ.", "textEn": "I seek Your forgiveness.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أصحاب السنن إلا النسائي", "sourceEn": "Sunan compilers except An-Nasa'i"}]}, {"id": 8, "badgeAr": "الباب 8", "badgeEn": "Chapter 8", "titleAr": "الذكر قبل الوضوء", "titleEn": "When starting ablution", "descAr": "ما يُقال عند الشروع في الوضوء.", "descEn": "Remembrance before wudu.", "items": [{"num": 12, "textAr": "بِسْمِ اللَّهِ.", "textEn": "In the name of Allah.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود وابن ماجه وأحمد", "sourceEn": "Abu Dawud, Ibn Majah & Ahmad"}]}, {"id": 9, "badgeAr": "الباب 9", "badgeEn": "Chapter 9", "titleAr": "الذكر بعد الفراغ من الوضوء", "titleEn": "Upon completing ablution", "descAr": "الأذكار الثابتة بعد الانتهاء من الوضوء.", "descEn": "Supplications after completing wudu.", "items": [{"num": 13, "textAr": "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.", "textEn": "I bear witness that none has the right to be worshipped except Allah alone, and Muhammad is His servant and Messenger.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 1/209", "sourceEn": "Muslim 1/209"}, {"num": 14, "textAr": "اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ.", "textEn": "O Allah, make me among those who repent and purify themselves.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 1/78", "sourceEn": "At-Tirmidhi 1/78"}, {"num": 15, "textAr": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ.", "textEn": "Glory be to You, O Allah, and praise; I seek Your forgiveness and repent to You.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "النسائي في عمل اليوم والليلة", "sourceEn": "An-Nasa'i"}]}, {"id": 10, "badgeAr": "الباب 10", "badgeEn": "Chapter 10", "titleAr": "الذكر عند الخروج من المنزل", "titleEn": "Upon leaving the home", "descAr": "ما يُقال عند مغادرة البيت.", "descEn": "Supplications when leaving the house.", "items": [{"num": 16, "textAr": "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", "textEn": "In the name of Allah, I place my trust in Allah, and there is no might nor power except with Allah.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/325 والترمذي 5/490", "sourceEn": "Abu Dawud & At-Tirmidhi"}, {"num": 17, "textAr": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ.", "textEn": "O Allah, I seek refuge in You lest I stray or be led astray, slip or be slipped, oppress or be oppressed.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أهل السنن", "sourceEn": "Sunan compilers"}]}, {"id": 11, "badgeAr": "الباب 11", "badgeEn": "Chapter 11", "titleAr": "الذكر عند دخول المنزل", "titleEn": "Upon entering the home", "descAr": "الأذكار والآداب الواردة في باب الذكر عند دخول المنزل من حصن المسلم.", "descEn": "Supplications and etiquette for Upon entering the home.", "items": [{"num": 18, "textAr": "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا، ثُمَّ لِيُسَلِّمْ عَلَى أَهْلِهِ.", "textEn": "Upon entering the home", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/325 ومسلم 2018", "sourceEn": "أبو داود 4/325 ومسلم 2018"}]}, {"id": 12, "badgeAr": "الباب 12", "badgeEn": "Chapter 12", "titleAr": "دعاء الذهاب إلى المسجد", "titleEn": "Going to the mosque", "descAr": "الأذكار والآداب الواردة في باب دعاء الذهاب إلى المسجد من حصن المسلم.", "descEn": "Supplications and etiquette for Going to the mosque.", "items": [{"num": 19, "textAr": "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا...", "textEn": "Going to the mosque", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 11/116 ومسلم 1/526", "sourceEn": "البخاري 11/116 ومسلم 1/526"}]}, {"id": 13, "badgeAr": "الباب 13", "badgeEn": "Chapter 13", "titleAr": "دعاء دخول المسجد", "titleEn": "Entering the mosque", "descAr": "الأذكار والآداب الواردة في باب دعاء دخول المسجد من حصن المسلم.", "descEn": "Supplications and etiquette for Entering the mosque.", "items": [{"num": 20, "textAr": "أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ. اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.", "textEn": "Entering the mosque", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 1/126 ومسلم 1/494", "sourceEn": "أبو داود 1/126 ومسلم 1/494"}]}, {"id": 14, "badgeAr": "الباب 14", "badgeEn": "Chapter 14", "titleAr": "دعاء الخروج من المسجد", "titleEn": "Leaving the mosque", "descAr": "الأذكار والآداب الواردة في باب دعاء الخروج من المسجد من حصن المسلم.", "descEn": "Supplications and etiquette for Leaving the mosque.", "items": [{"num": 21, "textAr": "بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ، اللَّهُمَّ اعْصِمْنِي مِنَ الشَّيْطَانِ الرَّجِيمِ.", "textEn": "Leaving the mosque", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 1/494 وابن ماجه", "sourceEn": "مسلم 1/494 وابن ماجه"}]}, {"id": 15, "badgeAr": "الباب 15", "badgeEn": "Chapter 15", "titleAr": "أذكار الأذان", "titleEn": "Remembrances for the Adhan", "descAr": "الأذكار والآداب الواردة في باب أذكار الأذان من حصن المسلم.", "descEn": "Supplications and etiquette for Remembrances for the Adhan.", "items": [{"num": 22, "textAr": "يَقُولُ مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ إِلَّا فِي حَيَّ عَلَى الصَّلَاةِ وَحَيَّ عَلَى الْفَلَاحِ فَيَقُولُ: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", "textEn": "Remembrances for the Adhan", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 1/152 ومسلم 1/288", "sourceEn": "البخاري 1/152 ومسلم 1/288"}]}, {"id": 16, "badgeAr": "الباب 16", "badgeEn": "Chapter 16", "titleAr": "دعاء الاستفتاح", "titleEn": "Opening supplication in prayer", "descAr": "الأذكار والآداب الواردة في باب دعاء الاستفتاح من حصن المسلم.", "descEn": "Supplications and etiquette for Opening supplication in prayer.", "items": [{"num": 27, "textAr": "اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ...", "textEn": "Opening supplication in prayer", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 1/181 ومسلم 1/419", "sourceEn": "البخاري 1/181 ومسلم 1/419"}]}, {"id": 17, "badgeAr": "الباب 17", "badgeEn": "Chapter 17", "titleAr": "دعاء الركوع", "titleEn": "During bowing (Ruku')", "descAr": "الأذكار والآداب الواردة في باب دعاء الركوع من حصن المسلم.", "descEn": "Supplications and etiquette for During bowing (Ruku').", "items": [{"num": 33, "textAr": "سُبْحَانَ رَبِّيَ الْعَظِيمِ.", "textEn": "During bowing (Ruku')", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "أهل السنن وأحمد", "sourceEn": "أهل السنن وأحمد"}]}, {"id": 18, "badgeAr": "الباب 18", "badgeEn": "Chapter 18", "titleAr": "دعاء الرفع من الركوع", "titleEn": "Rising from bowing", "descAr": "الأذكار والآداب الواردة في باب دعاء الرفع من الركوع من حصن المسلم.", "descEn": "Supplications and etiquette for Rising from bowing.", "items": [{"num": 38, "textAr": "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ. رَبَّنَا وَلَكَ الْحَمْدُ، حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ.", "textEn": "Rising from bowing", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 2/282", "sourceEn": "البخاري مع الفتح 2/282"}]}, {"id": 19, "badgeAr": "الباب 19", "badgeEn": "Chapter 19", "titleAr": "دعاء السجود", "titleEn": "During prostration (Sujud)", "descAr": "الأذكار والآداب الواردة في باب دعاء السجود من حصن المسلم.", "descEn": "Supplications and etiquette for During prostration (Sujud).", "items": [{"num": 41, "textAr": "سُبْحَانَ رَبِّيَ الْأَعْلَى.", "textEn": "During prostration (Sujud)", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "مسلم 1/346 وأهل السنن", "sourceEn": "مسلم 1/346 وأهل السنن"}]}, {"id": 20, "badgeAr": "الباب 20", "badgeEn": "Chapter 20", "titleAr": "من أدعية الجلسة بين السجدتين", "titleEn": "Between two prostrations", "descAr": "الأذكار والآداب الواردة في باب من أدعية الجلسة بين السجدتين من حصن المسلم.", "descEn": "Supplications and etiquette for Between two prostrations.", "items": [{"num": 48, "textAr": "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي. اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَاجْبُرْنِي، وَعَافِنِي، وَارْزُقْنِي، وَارْفَعْنِي.", "textEn": "Between two prostrations", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 1/352 وأبو داود", "sourceEn": "مسلم 1/352 وأبو داود"}]}, {"id": 21, "badgeAr": "الباب 21", "badgeEn": "Chapter 21", "titleAr": "دعاء سجود التلاوة", "titleEn": "Prostration of recitation", "descAr": "الأذكار والآداب الواردة في باب دعاء سجود التلاوة من حصن المسلم.", "descEn": "Supplications and etiquette for Prostration of recitation.", "items": [{"num": 50, "textAr": "سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ، فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ.", "textEn": "Prostration of recitation", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 2/474 وأحمد", "sourceEn": "الترمذي 2/474 وأحمد"}]}, {"id": 22, "badgeAr": "الباب 22", "badgeEn": "Chapter 22", "titleAr": "التشهد", "titleEn": "At-Tashahhud", "descAr": "الأذكار والآداب الواردة في باب التشهد من حصن المسلم.", "descEn": "Supplications and etiquette for At-Tashahhud.", "items": [{"num": 52, "textAr": "التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ، وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ...", "textEn": "At-Tashahhud", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري ومسلم 1/301", "sourceEn": "البخاري ومسلم 1/301"}]}, {"id": 23, "badgeAr": "الباب 23", "badgeEn": "Chapter 23", "titleAr": "الصلاة على النبي ﷺ بعد التشهد", "titleEn": "Blessings on the Prophet after Tashahhud", "descAr": "الأذكار والآداب الواردة في باب الصلاة على النبي ﷺ بعد التشهد من حصن المسلم.", "descEn": "Supplications and etiquette for Blessings on the Prophet after Tashahhud.", "items": [{"num": 53, "textAr": "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.", "textEn": "Blessings on the Prophet after Tashahhud", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري ومسلم 1/306", "sourceEn": "البخاري ومسلم 1/306"}]}, {"id": 24, "badgeAr": "الباب 24", "badgeEn": "Chapter 24", "titleAr": "الدعاء بعد التشهد الأخير قبل السلام", "titleEn": "After the last Tashahhud before Salam", "descAr": "الأذكار والآداب الواردة في باب الدعاء بعد التشهد الأخير قبل السلام من حصن المسلم.", "descEn": "Supplications and etiquette for After the last Tashahhud before Salam.", "items": [{"num": 55, "textAr": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ عَذَابِ جَهَنَّمَ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ.", "textEn": "After the last Tashahhud before Salam", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري ومسلم 1/412", "sourceEn": "البخاري ومسلم 1/412"}]}, {"id": 25, "badgeAr": "الباب 25", "badgeEn": "Chapter 25", "titleAr": "الأذكار بعد السلام من الصلاة", "titleEn": "After finishing prayer", "descAr": "الأذكار والآداب الواردة في باب الأذكار بعد السلام من الصلاة من حصن المسلم.", "descEn": "Supplications and etiquette for After finishing prayer.", "items": [{"num": 66, "textAr": "أَسْتَغْفِرُ اللَّهَ (ثَلَاثًا). اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", "textEn": "After finishing prayer", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 1/414", "sourceEn": "مسلم 1/414"}]}, {"id": 26, "badgeAr": "الباب 26", "badgeEn": "Chapter 26", "titleAr": "دعاء صلاة الاستخارة", "titleEn": "Prayer for guidance (Istikharah)", "descAr": "الأذكار والآداب الواردة في باب دعاء صلاة الاستخارة من حصن المسلم.", "descEn": "Supplications and etiquette for Prayer for guidance (Istikharah).", "items": [{"num": 74, "textAr": "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ...", "textEn": "Prayer for guidance (Istikharah)", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 7/162", "sourceEn": "البخاري 7/162"}]}, {"id": 27, "badgeAr": "الباب 27", "badgeEn": "Chapter 27", "titleAr": "أذكار الصباح والمساء", "titleEn": "Morning and evening remembrances", "descAr": "الأذكار والآيات الثابتة في الصباح والمساء من حصن المسلم (موسّع).", "descEn": "Expanded authentic morning and evening adhkar from Hisn al-Muslim.", "items": [{"num": 75, "textAr": "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: ﴿اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.", "textEn": "Ayat Al-Kursi (Al-Baqarah 2:255).", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "noteAr": "من قالها حين يصبح أُجير من الجن حتى يمسي، ومن قالها حين يمسي أُجير منهم حتى يصبح.", "noteEn": "Protected from jinn until evening/morning.", "sourceAr": "الحاكم 1/562، وصححه الألباني", "sourceEn": "Al-Hakim 1/562"}, {"num": 76, "textAr": "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ...﴾، ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...﴾، ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ...﴾.", "textEn": "Surah Al-Ikhlas, Al-Falaq, and An-Nas.", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "noteAr": "من قالها حين يصبح وحين يمسي كفته من كل شيء.", "noteEn": "Sufficient for everything morning and evening.", "sourceAr": "أبو داود 4/322 والترمذي 5/567", "sourceEn": "Abu Dawud & At-Tirmidhi"}, {"num": 77, "textAr": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ... (وفي المساء: أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ).", "textEn": "We have reached the morning and at this very time unto Allah belongs all sovereignty...", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2088", "sourceEn": "Muslim 4/2088"}, {"num": 78, "textAr": "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ... (وفي المساء: وَإِلَيْكَ الْمَصِيرُ).", "textEn": "O Allah, by You we enter the morning and by You we enter the evening...", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 5/466", "sourceEn": "At-Tirmidhi 5/466"}, {"num": 79, "textAr": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", "textEn": "Sayyid Al-Istighfar (Master Supplication for Forgiveness).", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "noteAr": "من قالها موقنًا بها حين يمسي فمات من ليلته دخل الجنة، وكذلك إذا أصبح.", "noteEn": "Whoever recites it with certainty morning or evening and dies enters Paradise.", "sourceAr": "البخاري 7/150", "sourceEn": "Al-Bukhari 7/150"}, {"num": 80, "textAr": "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", "textEn": "O Allah, I have reached the morning and call You and the bearers of Your Throne to witness...", "repeatCount": 4, "repeatLabelAr": "4 مرات", "repeatLabelEn": "4 times", "sourceAr": "أبو داود 4/317", "sourceEn": "Abu Dawud 4/317"}, {"num": 81, "textAr": "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", "textEn": "O Allah, whatever blessing has come to me or any of Your creation is from You alone...", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/318", "sourceEn": "Abu Dawud 4/318"}, {"num": 82, "textAr": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ.", "textEn": "O Allah, grant my body health, my hearing health, and my sight health.", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "أبو داود 4/324", "sourceEn": "Abu Dawud 4/324"}, {"num": 83, "textAr": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.", "textEn": "O Allah, I seek refuge in You from disbelief, poverty, and the punishment of the grave.", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "أبو داود 4/324", "sourceEn": "Abu Dawud 4/324"}, {"num": 84, "textAr": "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", "textEn": "Allah is sufficient for me; there is no deity worthy of worship except Him.", "repeatCount": 7, "repeatLabelAr": "7 مرات", "repeatLabelEn": "7 times", "sourceAr": "ابن السني وعمل اليوم والليلة", "sourceEn": "Ibn As-Sunni"}, {"num": 85, "textAr": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ...", "textEn": "O Allah, I ask You for pardon and well-being in this life and the next.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود وابن ماجه", "sourceEn": "Abu Dawud & Ibn Majah"}, {"num": 86, "textAr": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", "textEn": "In the name of Allah, with whose name nothing can cause harm on earth or in heaven.", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "أبو داود 4/323 والترمذي 5/465", "sourceEn": "Abu Dawud & At-Tirmidhi"}, {"num": 87, "textAr": "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.", "textEn": "I am pleased with Allah as Lord, Islam as religion, and Muhammad ﷺ as Prophet.", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "أبو داود 4/318 والترمذي 5/465", "sourceEn": "Abu Dawud & At-Tirmidhi"}, {"num": 88, "textAr": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", "textEn": "O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify all my affairs.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الحاكم وصححه الألباني", "sourceEn": "Al-Hakim"}, {"num": 91, "textAr": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", "textEn": "Glory be to Allah and praise Him.", "repeatCount": 100, "repeatLabelAr": "100 مرة", "repeatLabelEn": "100 times", "sourceAr": "مسلم 4/2071", "sourceEn": "Muslim 4/2071"}, {"num": 92, "textAr": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", "textEn": "None has the right to be worshipped except Allah alone, without partner.", "repeatCount": 100, "repeatLabelAr": "100 مرة", "repeatLabelEn": "100 times", "noteAr": "في الصباح (أو 10 مرات عند الكسل)، تعدل عتق عشر رقاب.", "noteEn": "Equivalent to freeing ten slaves.", "sourceAr": "البخاري 4/95 ومسلم 4/2071", "sourceEn": "Al-Bukhari & Muslim"}, {"num": 94, "textAr": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", "textEn": "Glory be to Allah and praise Him, as numerous as His creation...", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "مسلم 4/2090", "sourceEn": "Muslim 4/2090"}, {"num": 95, "textAr": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", "textEn": "O Allah, I ask You for beneficial knowledge, goodly provision, and acceptable deeds.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة (في الصباح)", "repeatLabelEn": "Once (Morning)", "sourceAr": "ابن ماجه 925", "sourceEn": "Ibn Majah 925"}, {"num": 96, "textAr": "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.", "textEn": "I seek the forgiveness of Allah and repent to Him.", "repeatCount": 100, "repeatLabelAr": "100 مرة", "repeatLabelEn": "100 times", "sourceAr": "البخاري مع الفتح 11/101 ومسلم 4/2075", "sourceEn": "Al-Bukhari & Muslim"}, {"num": 97, "textAr": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", "textEn": "I seek refuge in the perfect words of Allah from the evil of what He has created.", "repeatCount": 3, "repeatLabelAr": "3 مرات (في المساء)", "repeatLabelEn": "3 times (Evening)", "sourceAr": "أحمد 2/290 ومسلم 4/2080", "sourceEn": "Ahmad & Muslim"}, {"num": 98, "textAr": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", "textEn": "O Allah, send prayers and peace upon our Prophet Muhammad.", "repeatCount": 10, "repeatLabelAr": "10 مرات", "repeatLabelEn": "10 times", "sourceAr": "الطبراني وحسنه الألباني", "sourceEn": "At-Tabarani"}]}, {"id": 28, "badgeAr": "الباب 28", "badgeEn": "Chapter 28", "titleAr": "أذكار النوم", "titleEn": "Before sleeping", "descAr": "الأذكار والآيات المستحبة قبل النوم من حصن المسلم (موسّع).", "descEn": "Expanded authentic supplications before sleeping from Hisn al-Muslim.", "items": [{"num": 99, "textAr": "يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ فِيهِمَا: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾، ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ﴾، ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ﴾، ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ مِنْ جَسَدِهِ.", "textEn": "Cup hands, blow lightly, recite Al-Ikhlas, Al-Falaq, and An-Nas, and wipe over the body.", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "البخاري مع الفتح 9/62 ومسلم 4/1723", "sourceEn": "Al-Bukhari & Muslim"}, {"num": 100, "textAr": "قراءة آية الكرسي: ﴿اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...﴾.", "textEn": "Recite Ayat Al-Kursi (Al-Baqarah 2:255).", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "noteAr": "لم يزل عليه من الله حافظ ولا يقربه شيطان حتى يصبح.", "noteEn": "A guardian from Allah remains over you until morning.", "sourceAr": "البخاري مع الفتح 4/487", "sourceEn": "Al-Bukhari"}, {"num": 101, "textAr": "قراءة الآيتين من آخر سورة البقرة: ﴿آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ...﴾.", "textEn": "Last two verses of Surah Al-Baqarah (2:285-286).", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 9/94 ومسلم 1/555", "sourceEn": "Al-Bukhari & Muslim"}, {"num": 102, "textAr": "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", "textEn": "In Your name, my Lord, I lie down and by You I raise myself...", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 11/126 ومسلم 4/2084", "sourceEn": "Al-Bukhari & Muslim"}, {"num": 103, "textAr": "اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ.", "textEn": "O Allah, You created my soul and You will take it back...", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2083", "sourceEn": "Muslim 4/2083"}, {"num": 104, "textAr": "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", "textEn": "O Allah, save me from Your punishment on the Day You resurrect Your servants.", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "أبو داود 4/311", "sourceEn": "Abu Dawud 4/311"}, {"num": 105, "textAr": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", "textEn": "In Your name, O Allah, I die and I live.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 11/113 ومسلم 4/2083", "sourceEn": "Al-Bukhari & Muslim"}, {"num": 106, "textAr": "سُبْحَانَ اللَّهِ (33)، وَالْحَمْدُ لِلَّهِ (33)، وَاللَّهُ أَكْبَرُ (34).", "textEn": "SubhanAllah (33), Alhamdulillah (33), Allahu Akbar (34).", "repeatCount": 1, "repeatLabelAr": "مرة واحدة (مجموعة)", "repeatLabelEn": "Once (set)", "sourceAr": "البخاري مع الفتح 7/71 ومسلم 4/2091", "sourceEn": "Al-Bukhari & Muslim"}, {"num": 107, "textAr": "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ... أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ.", "textEn": "O Allah, Lord of the seven heavens and Lord of the Mighty Throne...", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2084", "sourceEn": "Muslim 4/2084"}, {"num": 108, "textAr": "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ.", "textEn": "All praise is for Allah who fed us, gave us drink, sufficed us, and gave us shelter.", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2085", "sourceEn": "Muslim 4/2085"}, {"num": 109, "textAr": "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ...", "textEn": "O Allah, Knower of the unseen and the seen...", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/317 والترمذي 3/142", "sourceEn": "Abu Dawud & At-Tirmidhi"}, {"num": 111, "textAr": "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ...", "textEn": "O Allah, I submit my soul to You and entrust my affair to You...", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 11/113 ومسلم 4/2081", "sourceEn": "Al-Bukhari & Muslim"}]}, {"id": 29, "badgeAr": "الباب 29", "badgeEn": "Chapter 29", "titleAr": "الدعاء إذا تقلب ليلًا", "titleEn": "Turning over at night", "descAr": "الأذكار والآداب الواردة في باب الدعاء إذا تقلب ليلًا من حصن المسلم.", "descEn": "Supplications and etiquette for Turning over at night.", "items": [{"num": 112, "textAr": "لَا إِلَهَ إِلَّا اللَّهُ الْوَاحِدُ الْقَهَّارُ، رَبُّ السَّمَوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا الْعَزِيزُ الْغَفَّارُ.", "textEn": "Turning over at night", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الحاكم 1/540 والنسائي", "sourceEn": "الحاكم 1/540 والنسائي"}]}, {"id": 30, "badgeAr": "الباب 30", "badgeEn": "Chapter 30", "titleAr": "دعاء الفزع في النوم ومن بُلي بالوحشة", "titleEn": "Anxiety/loneliness in sleep", "descAr": "الأذكار والآداب الواردة في باب دعاء الفزع في النوم ومن بُلي بالوحشة من حصن المسلم.", "descEn": "Supplications and etiquette for Anxiety/loneliness in sleep.", "items": [{"num": 113, "textAr": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ.", "textEn": "Anxiety/loneliness in sleep", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/12", "sourceEn": "أبو داود 4/12"}]}, {"id": 31, "badgeAr": "الباب 31", "badgeEn": "Chapter 31", "titleAr": "ما يفعل من رأى الرؤيا أو الحلم", "titleEn": "Seeing a bad dream", "descAr": "الأذكار والآداب الواردة في باب ما يفعل من رأى الرؤيا أو الحلم من حصن المسلم.", "descEn": "Supplications and etiquette for Seeing a bad dream.", "items": [{"num": 114, "textAr": "ينفث عن يساره ثلاثًا، ويستعيذ بالله من الشيطان ومن شر ما رأى (3 مرات)، ولا يحدث بها أحدًا.", "textEn": "Seeing a bad dream", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/1772", "sourceEn": "مسلم 4/1772"}]}, {"id": 32, "badgeAr": "الباب 32", "badgeEn": "Chapter 32", "titleAr": "دعاء قنوت الوتر", "titleEn": "Qunut of Witr", "descAr": "الأذكار والآداب الواردة في باب دعاء قنوت الوتر من حصن المسلم.", "descEn": "Supplications and etiquette for Qunut of Witr.", "items": [{"num": 116, "textAr": "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ...", "textEn": "Qunut of Witr", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أصحاب السنن الأربعة", "sourceEn": "أصحاب السنن الأربعة"}]}, {"id": 33, "badgeAr": "الباب 33", "badgeEn": "Chapter 33", "titleAr": "الذكر عقب السلام من الوتر", "titleEn": "After Witr prayer", "descAr": "الأذكار والآداب الواردة في باب الذكر عقب السلام من الوتر من حصن المسلم.", "descEn": "Supplications and etiquette for After Witr prayer.", "items": [{"num": 119, "textAr": "سُبْحَانَ الْمَلِكِ الْقُدُّوسِ (ثلاث مرات، ويمد صوته في الثالثة).", "textEn": "After Witr prayer", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "النسائي 3/244", "sourceEn": "النسائي 3/244"}]}, {"id": 34, "badgeAr": "الباب 34", "badgeEn": "Chapter 34", "titleAr": "دعاء الهم والحزن", "titleEn": "Anxiety and sorrow", "descAr": "الأذكار والآداب الواردة في باب دعاء الهم والحزن من حصن المسلم.", "descEn": "Supplications and etiquette for Anxiety and sorrow.", "items": [{"num": 120, "textAr": "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ... اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ.", "textEn": "Anxiety and sorrow", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أحمد 1/391 والبخاري 7/158", "sourceEn": "أحمد 1/391 والبخاري 7/158"}]}, {"id": 35, "badgeAr": "الباب 35", "badgeEn": "Chapter 35", "titleAr": "دعاء الكرب", "titleEn": "Distress", "descAr": "الأذكار والآداب الواردة في باب دعاء الكرب من حصن المسلم.", "descEn": "Supplications and etiquette for Distress.", "items": [{"num": 122, "textAr": "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ.", "textEn": "Distress", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 7/154 ومسلم 4/2092", "sourceEn": "البخاري 7/154 ومسلم 4/2092"}]}, {"id": 36, "badgeAr": "الباب 36", "badgeEn": "Chapter 36", "titleAr": "دعاء لقاء العدو وذي السلطان", "titleEn": "Meeting the enemy or authority", "descAr": "الأذكار والآداب الواردة في باب دعاء لقاء العدو وذي السلطان من حصن المسلم.", "descEn": "Supplications and etiquette for Meeting the enemy or authority.", "items": [{"num": 126, "textAr": "اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ. حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ.", "textEn": "Meeting the enemy or authority", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 2/89 والبخاري", "sourceEn": "أبو داود 2/89 والبخاري"}]}, {"id": 37, "badgeAr": "الباب 37", "badgeEn": "Chapter 37", "titleAr": "دعاء من خاف ظلم السلطان", "titleEn": "Fear of unjust ruler", "descAr": "الأذكار والآداب الواردة في باب دعاء من خاف ظلم السلطان من حصن المسلم.", "descEn": "Supplications and etiquette for Fear of unjust ruler.", "items": [{"num": 129, "textAr": "اللَّهُمَّ رَبَّ السَّمَوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، كُنْ لِي جَارًا...", "textEn": "Fear of unjust ruler", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الأدب المفرد 707", "sourceEn": "الأدب المفرد 707"}]}, {"id": 38, "badgeAr": "الباب 38", "badgeEn": "Chapter 38", "titleAr": "الدعاء على العدو", "titleEn": "Against the enemy", "descAr": "الأذكار والآداب الواردة في باب الدعاء على العدو من حصن المسلم.", "descEn": "Supplications and etiquette for Against the enemy.", "items": [{"num": 131, "textAr": "اللَّهُمَّ مُنْزِلَ الْكِتَابِ، سَرِيعَ الْحِسَابِ، اهْزِمِ الْأَحْزَابَ، اللَّهُمَّ اهْزِمْهُمْ وَزَلْزِلْهُمْ.", "textEn": "Against the enemy", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 3/1362", "sourceEn": "مسلم 3/1362"}]}, {"id": 39, "badgeAr": "الباب 39", "badgeEn": "Chapter 39", "titleAr": "ما يقول من خاف قومًا", "titleEn": "Fear of a people", "descAr": "الأذكار والآداب الواردة في باب ما يقول من خاف قومًا من حصن المسلم.", "descEn": "Supplications and etiquette for Fear of a people.", "items": [{"num": 132, "textAr": "اللَّهُمَّ اكْفِنِيهِمْ بِمَا شِئْتَ.", "textEn": "Fear of a people", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2300", "sourceEn": "مسلم 4/2300"}]}, {"id": 40, "badgeAr": "الباب 40", "badgeEn": "Chapter 40", "titleAr": "دعاء من أصابه شك في الإيمان", "titleEn": "Doubt in faith", "descAr": "الأذكار والآداب الواردة في باب دعاء من أصابه شك في الإيمان من حصن المسلم.", "descEn": "Supplications and etiquette for Doubt in faith.", "items": [{"num": 133, "textAr": "يستعيذ بالله، وينتهي عما شك فيه، ويقول: آمَنْتُ بِاللَّهِ وَرُسُلِهِ.", "textEn": "Doubt in faith", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري ومسلم", "sourceEn": "البخاري ومسلم"}]}, {"id": 41, "badgeAr": "الباب 41", "badgeEn": "Chapter 41", "titleAr": "دعاء قضاء الدين", "titleEn": "Settling a debt", "descAr": "الأذكار والآداب الواردة في باب دعاء قضاء الدين من حصن المسلم.", "descEn": "Supplications and etiquette for Settling a debt.", "items": [{"num": 136, "textAr": "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.", "textEn": "Settling a debt", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 5/560", "sourceEn": "الترمذي 5/560"}]}, {"id": 42, "badgeAr": "الباب 42", "badgeEn": "Chapter 42", "titleAr": "دعاء الوسوسة في الصلاة والقراءة", "titleEn": "Whisperings in prayer", "descAr": "الأذكار والآداب الواردة في باب دعاء الوسوسة في الصلاة والقراءة من حصن المسلم.", "descEn": "Supplications and etiquette for Whisperings in prayer.", "items": [{"num": 138, "textAr": "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ، ويتفل على يساره (3 مرات).", "textEn": "Whisperings in prayer", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/1729", "sourceEn": "مسلم 4/1729"}]}, {"id": 43, "badgeAr": "الباب 43", "badgeEn": "Chapter 43", "titleAr": "دعاء من استصعب عليه أمر", "titleEn": "When something is difficult", "descAr": "الأذكار والآداب الواردة في باب دعاء من استصعب عليه أمر من حصن المسلم.", "descEn": "Supplications and etiquette for When something is difficult.", "items": [{"num": 139, "textAr": "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا.", "textEn": "When something is difficult", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "ابن حبان وابن السني", "sourceEn": "ابن حبان وابن السني"}]}, {"id": 44, "badgeAr": "الباب 44", "badgeEn": "Chapter 44", "titleAr": "ما يقول ويفعل من أذنب ذنبًا", "titleEn": "After committing a sin", "descAr": "الأذكار والآداب الواردة في باب ما يقول ويفعل من أذنب ذنبًا من حصن المسلم.", "descEn": "Supplications and etiquette for After committing a sin.", "items": [{"num": 140, "textAr": "يحسن الطهور ثم يصلي ركعتين ثم يستغفر الله.", "textEn": "After committing a sin", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 2/86 والترمذي", "sourceEn": "أبو داود 2/86 والترمذي"}]}, {"id": 45, "badgeAr": "الباب 45", "badgeEn": "Chapter 45", "titleAr": "دعاء طرد الشيطان ووساوسه", "titleEn": "Expelling Satan", "descAr": "الأذكار والآداب الواردة في باب دعاء طرد الشيطان ووساوسه من حصن المسلم.", "descEn": "Supplications and etiquette for Expelling Satan.", "items": [{"num": 141, "textAr": "الاستعاذة بالله منه، والأذان، وقراءة القرآن والأذكار.", "textEn": "Expelling Satan", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود ومسلم", "sourceEn": "أبو داود ومسلم"}]}, {"id": 46, "badgeAr": "الباب 46", "badgeEn": "Chapter 46", "titleAr": "الدعاء حينما يقع ما لا يرضاه أو غُلب على أمره", "titleEn": "When something undesirable happens", "descAr": "الأذكار والآداب الواردة في باب الدعاء حينما يقع ما لا يرضاه أو غُلب على أمره من حصن المسلم.", "descEn": "Supplications and etiquette for When something undesirable happens.", "items": [{"num": 144, "textAr": "قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ.", "textEn": "When something undesirable happens", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2052", "sourceEn": "مسلم 4/2052"}]}, {"id": 47, "badgeAr": "الباب 47", "badgeEn": "Chapter 47", "titleAr": "تهنئة المولود له وجوابه", "titleEn": "Congratulating on a newborn", "descAr": "الأذكار والآداب الواردة في باب تهنئة المولود له وجوابه من حصن المسلم.", "descEn": "Supplications and etiquette for Congratulating on a newborn.", "items": [{"num": 145, "textAr": "بَارَكَ اللَّهُ لَكَ فِي الْمَوْهُوبِ لَكَ، وَشَكَرْتَ الْوَاهِبَ، وَبَلَغَ أَشُدَّهُ، وَرُزِقْتَ بِرَّهُ.", "textEn": "Congratulating on a newborn", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الأذكار للنووي", "sourceEn": "الأذكار للنووي"}]}, {"id": 48, "badgeAr": "الباب 48", "badgeEn": "Chapter 48", "titleAr": "ما يُعوّذ به الأولاد", "titleEn": "Seeking protection for children", "descAr": "الأذكار والآداب الواردة في باب ما يُعوّذ به الأولاد من حصن المسلم.", "descEn": "Supplications and etiquette for Seeking protection for children.", "items": [{"num": 146, "textAr": "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ.", "textEn": "Seeking protection for children", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 4/119", "sourceEn": "البخاري 4/119"}]}, {"id": 49, "badgeAr": "الباب 49", "badgeEn": "Chapter 49", "titleAr": "الدعاء للمريض في عيادته", "titleEn": "Visiting the sick", "descAr": "الأذكار والآداب الواردة في باب الدعاء للمريض في عيادته من حصن المسلم.", "descEn": "Supplications and etiquette for Visiting the sick.", "items": [{"num": 147, "textAr": "لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ. أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ (7 مرات).", "textEn": "Visiting the sick", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري والترمذي", "sourceEn": "البخاري والترمذي"}]}, {"id": 50, "badgeAr": "الباب 50", "badgeEn": "Chapter 50", "titleAr": "فضل عيادة المريض", "titleEn": "Virtue of visiting the sick", "descAr": "الأذكار والآداب الواردة في باب فضل عيادة المريض من حصن المسلم.", "descEn": "Supplications and etiquette for Virtue of visiting the sick.", "items": [{"num": 149, "textAr": "من عاد أخاه المسلم مشى في خرافة الجنة حتى يجلس، وصلى عليه سبعون ألف ملك.", "textEn": "Virtue of visiting the sick", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي وابن ماجه", "sourceEn": "الترمذي وابن ماجه"}]}, {"id": 51, "badgeAr": "الباب 51", "badgeEn": "Chapter 51", "titleAr": "دعاء المريض الذي يئس من حياته", "titleEn": "Patient who despairs of life", "descAr": "الأذكار والآداب الواردة في باب دعاء المريض الذي يئس من حياته من حصن المسلم.", "descEn": "Supplications and etiquette for Patient who despairs of life.", "items": [{"num": 150, "textAr": "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَأَلْحِقْنِي بِالرَّفِيقِ الْأَعْلَى.", "textEn": "Patient who despairs of life", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 7/10 ومسلم", "sourceEn": "البخاري 7/10 ومسلم"}]}, {"id": 52, "badgeAr": "الباب 52", "badgeEn": "Chapter 52", "titleAr": "تلقين المحتضر", "titleEn": "Prompting the dying", "descAr": "الأذكار والآداب الواردة في باب تلقين المحتضر من حصن المسلم.", "descEn": "Supplications and etiquette for Prompting the dying.", "items": [{"num": 153, "textAr": "مَنْ كَانَ آخِرُ كَلَامِهِ لَا إِلَهَ إِلَّا اللَّهُ دَخَلَ الْجَنَّةَ.", "textEn": "Prompting the dying", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 3/190", "sourceEn": "أبو داود 3/190"}]}, {"id": 53, "badgeAr": "الباب 53", "badgeEn": "Chapter 53", "titleAr": "دعاء من أُصيب بمصيبة", "titleEn": "When struck by calamity", "descAr": "الأذكار والآداب الواردة في باب دعاء من أُصيب بمصيبة من حصن المسلم.", "descEn": "Supplications and etiquette for When struck by calamity.", "items": [{"num": 154, "textAr": "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا.", "textEn": "When struck by calamity", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 2/632", "sourceEn": "مسلم 2/632"}]}, {"id": 54, "badgeAr": "الباب 54", "badgeEn": "Chapter 54", "titleAr": "الدعاء عند إغماض الميت", "titleEn": "Closing the eyes of the deceased", "descAr": "الأذكار والآداب الواردة في باب الدعاء عند إغماض الميت من حصن المسلم.", "descEn": "Supplications and etiquette for Closing the eyes of the deceased.", "items": [{"num": 155, "textAr": "اللَّهُمَّ اغْفِرْ لِفُلَانٍ وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ...", "textEn": "Closing the eyes of the deceased", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 2/634", "sourceEn": "مسلم 2/634"}]}, {"id": 55, "badgeAr": "الباب 55", "badgeEn": "Chapter 55", "titleAr": "الدعاء للميت في الصلاة عليه", "titleEn": "Funeral prayer for the deceased", "descAr": "الأذكار والآداب الواردة في باب الدعاء للميت في الصلاة عليه من حصن المسلم.", "descEn": "Supplications and etiquette for Funeral prayer for the deceased.", "items": [{"num": 156, "textAr": "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ، وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ...", "textEn": "Funeral prayer for the deceased", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 2/663", "sourceEn": "مسلم 2/663"}]}, {"id": 56, "badgeAr": "الباب 56", "badgeEn": "Chapter 56", "titleAr": "الدعاء للفرط في الصلاة عليه", "titleEn": "Funeral prayer for a child", "descAr": "الأذكار والآداب الواردة في باب الدعاء للفرط في الصلاة عليه من حصن المسلم.", "descEn": "Supplications and etiquette for Funeral prayer for a child.", "items": [{"num": 160, "textAr": "اللَّهُمَّ اجْعَلْهُ فَرَطًا وَذُخْرًا لِوَالِدَيْهِ، وَشَفِيعًا مُجَابًا.", "textEn": "Funeral prayer for a child", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الحاكم 1/359", "sourceEn": "الحاكم 1/359"}]}, {"id": 57, "badgeAr": "الباب 57", "badgeEn": "Chapter 57", "titleAr": "دعاء التعزية", "titleEn": "Condolences", "descAr": "الأذكار والآداب الواردة في باب دعاء التعزية من حصن المسلم.", "descEn": "Supplications and etiquette for Condolences.", "items": [{"num": 162, "textAr": "إِنَّ لِلَّهِ مَا أَخَذَ، وَلَهُ مَا أَعْطَى، وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى...", "textEn": "Condolences", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 2/80 ومسلم", "sourceEn": "البخاري 2/80 ومسلم"}]}, {"id": 58, "badgeAr": "الباب 58", "badgeEn": "Chapter 58", "titleAr": "الدعاء عند إدخال الميت القبر", "titleEn": "Placing deceased in grave", "descAr": "الأذكار والآداب الواردة في باب الدعاء عند إدخال الميت القبر من حصن المسلم.", "descEn": "Supplications and etiquette for Placing deceased in grave.", "items": [{"num": 163, "textAr": "بِسْمِ اللَّهِ وَعَلَى سُنَّةِ رَسُولِ اللَّهِ.", "textEn": "Placing deceased in grave", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 3/314", "sourceEn": "أبو داود 3/314"}]}, {"id": 59, "badgeAr": "الباب 59", "badgeEn": "Chapter 59", "titleAr": "الدعاء بعد دفن الميت", "titleEn": "After burial", "descAr": "الأذكار والآداب الواردة في باب الدعاء بعد دفن الميت من حصن المسلم.", "descEn": "Supplications and etiquette for After burial.", "items": [{"num": 164, "textAr": "اللَّهُمَّ اغْفِرْ لَهُ، اللَّهُمَّ ثَبِّتْهُ.", "textEn": "After burial", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 3/315", "sourceEn": "أبو داود 3/315"}]}, {"id": 60, "badgeAr": "الباب 60", "badgeEn": "Chapter 60", "titleAr": "دعاء زيارة القبور", "titleEn": "Visiting graves", "descAr": "الأذكار والآداب الواردة في باب دعاء زيارة القبور من حصن المسلم.", "descEn": "Supplications and etiquette for Visiting graves.", "items": [{"num": 165, "textAr": "السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ...", "textEn": "Visiting graves", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 2/671", "sourceEn": "مسلم 2/671"}]}, {"id": 61, "badgeAr": "الباب 61", "badgeEn": "Chapter 61", "titleAr": "دعاء الريح", "titleEn": "Wind", "descAr": "الأذكار والآداب الواردة في باب دعاء الريح من حصن المسلم.", "descEn": "Supplications and etiquette for Wind.", "items": [{"num": 166, "textAr": "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا.", "textEn": "Wind", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/326 ومسلم", "sourceEn": "أبو داود 4/326 ومسلم"}]}, {"id": 62, "badgeAr": "الباب 62", "badgeEn": "Chapter 62", "titleAr": "دعاء الرعد", "titleEn": "Thunder", "descAr": "الأذكار والآداب الواردة في باب دعاء الرعد من حصن المسلم.", "descEn": "Supplications and etiquette for Thunder.", "items": [{"num": 168, "textAr": "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ.", "textEn": "Thunder", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الموطأ 2/992", "sourceEn": "الموطأ 2/992"}]}, {"id": 63, "badgeAr": "الباب 63", "badgeEn": "Chapter 63", "titleAr": "من أدعية الاستسقاء", "titleEn": "Seeking rain", "descAr": "الأذكار والآداب الواردة في باب من أدعية الاستسقاء من حصن المسلم.", "descEn": "Supplications and etiquette for Seeking rain.", "items": [{"num": 169, "textAr": "اللَّهُمَّ أَسْقِنَا غَيْثًا مُغِيثًا مَرِيئًا مَرِيعًا، نَافِعًا غَيْرَ ضَارٍّ...", "textEn": "Seeking rain", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 1/303", "sourceEn": "أبو داود 1/303"}]}, {"id": 64, "badgeAr": "الباب 64", "badgeEn": "Chapter 64", "titleAr": "الدعاء إذا رأى المطر", "titleEn": "Seeing rain", "descAr": "الأذكار والآداب الواردة في باب الدعاء إذا رأى المطر من حصن المسلم.", "descEn": "Supplications and etiquette for Seeing rain.", "items": [{"num": 172, "textAr": "اللَّهُمَّ صَيِّبًا نَافِعًا.", "textEn": "Seeing rain", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 2/518", "sourceEn": "البخاري مع الفتح 2/518"}]}, {"id": 65, "badgeAr": "الباب 65", "badgeEn": "Chapter 65", "titleAr": "الذكر بعد نزول المطر", "titleEn": "After rainfall", "descAr": "الأذكار والآداب الواردة في باب الذكر بعد نزول المطر من حصن المسلم.", "descEn": "Supplications and etiquette for After rainfall.", "items": [{"num": 173, "textAr": "مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ.", "textEn": "After rainfall", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 1/205 ومسلم", "sourceEn": "البخاري 1/205 ومسلم"}]}, {"id": 66, "badgeAr": "الباب 66", "badgeEn": "Chapter 66", "titleAr": "من أدعية الاستصحاء", "titleEn": "For rain to clear", "descAr": "الأذكار والآداب الواردة في باب من أدعية الاستصحاء من حصن المسلم.", "descEn": "Supplications and etiquette for For rain to clear.", "items": [{"num": 174, "textAr": "اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الْآكَامِ وَالظِّرَابِ...", "textEn": "For rain to clear", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 1/224 ومسلم", "sourceEn": "البخاري 1/224 ومسلم"}]}, {"id": 67, "badgeAr": "الباب 67", "badgeEn": "Chapter 67", "titleAr": "دعاء رؤية الهلال", "titleEn": "Sighting the crescent moon", "descAr": "الأذكار والآداب الواردة في باب دعاء رؤية الهلال من حصن المسلم.", "descEn": "Supplications and etiquette for Sighting the crescent moon.", "items": [{"num": 175, "textAr": "اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ وَالسَّلَامَةِ وَالْإِسْلَامِ...", "textEn": "Sighting the crescent moon", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 5/504", "sourceEn": "الترمذي 5/504"}]}, {"id": 68, "badgeAr": "الباب 68", "badgeEn": "Chapter 68", "titleAr": "الدعاء عند إفطار الصائم", "titleEn": "Breaking fast", "descAr": "الأذكار والآداب الواردة في باب الدعاء عند إفطار الصائم من حصن المسلم.", "descEn": "Supplications and etiquette for Breaking fast.", "items": [{"num": 176, "textAr": "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ.", "textEn": "Breaking fast", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 2/306", "sourceEn": "أبو داود 2/306"}]}, {"id": 69, "badgeAr": "الباب 69", "badgeEn": "Chapter 69", "titleAr": "الدعاء قبل الطعام", "titleEn": "Before eating", "descAr": "الأذكار والآداب الواردة في باب الدعاء قبل الطعام من حصن المسلم.", "descEn": "Supplications and etiquette for Before eating.", "items": [{"num": 178, "textAr": "إِذَا أَكَلَ أَحَدُكُمْ طَعَامًا فَلْيَقُلْ بِسْمِ اللَّهِ، فَإِنْ نَسِيَ فِي أَوَّلِهِ فَلْيَقُلْ بِسْمِ اللَّهِ فِي أَوَّلِهِ وَآخِرِهِ.", "textEn": "Before eating", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 3/347 والترمذي", "sourceEn": "أبو داود 3/347 والترمذي"}]}, {"id": 70, "badgeAr": "الباب 70", "badgeEn": "Chapter 70", "titleAr": "الدعاء عند الفراغ من الطعام", "titleEn": "After eating", "descAr": "الأذكار والآداب الواردة في باب الدعاء عند الفراغ من الطعام من حصن المسلم.", "descEn": "Supplications and etiquette for After eating.", "items": [{"num": 180, "textAr": "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.", "textEn": "After eating", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أصحاب السنن إلا النسائي", "sourceEn": "أصحاب السنن إلا النسائي"}]}, {"id": 71, "badgeAr": "الباب 71", "badgeEn": "Chapter 71", "titleAr": "دعاء الضيف لصاحب الطعام", "titleEn": "Guest praying for host", "descAr": "الأذكار والآداب الواردة في باب دعاء الضيف لصاحب الطعام من حصن المسلم.", "descEn": "Supplications and etiquette for Guest praying for host.", "items": [{"num": 182, "textAr": "اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ.", "textEn": "Guest praying for host", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 3/1615", "sourceEn": "مسلم 3/1615"}]}, {"id": 72, "badgeAr": "الباب 72", "badgeEn": "Chapter 72", "titleAr": "الدعاء إذا أراد الطعام أو الشراب", "titleEn": "Asking for food/drink", "descAr": "الأذكار والآداب الواردة في باب الدعاء إذا أراد الطعام أو الشراب من حصن المسلم.", "descEn": "Supplications and etiquette for Asking for food/drink.", "items": [{"num": 183, "textAr": "اللَّهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي وَاسْقِ مَنْ سَقَانِي.", "textEn": "Asking for food/drink", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 3/1626", "sourceEn": "مسلم 3/1626"}]}, {"id": 73, "badgeAr": "الباب 73", "badgeEn": "Chapter 73", "titleAr": "الدعاء إذا أفطر عند أهل بيت", "titleEn": "Breaking fast with a family", "descAr": "الأذكار والآداب الواردة في باب الدعاء إذا أفطر عند أهل بيت من حصن المسلم.", "descEn": "Supplications and etiquette for Breaking fast with a family.", "items": [{"num": 184, "textAr": "أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ.", "textEn": "Breaking fast with a family", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 3/367", "sourceEn": "أبو داود 3/367"}]}, {"id": 74, "badgeAr": "الباب 74", "badgeEn": "Chapter 74", "titleAr": "دعاء الصائم إذا حضر الطعام ولم يفطر", "titleEn": "Fasting person invited to food", "descAr": "الأذكار والآداب الواردة في باب دعاء الصائم إذا حضر الطعام ولم يفطر من حصن المسلم.", "descEn": "Supplications and etiquette for Fasting person invited to food.", "items": [{"num": 185, "textAr": "إِذَا دُعِيَ أَحَدُكُمْ فَلْيُجِبْ، فَإِنْ كَانَ صَائِمًا فَلْيُصَلِّ، وَإِنْ كَانَ مُفْطِرًا فَلْيَطْعَمْ.", "textEn": "Fasting person invited to food", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 2/1054", "sourceEn": "مسلم 2/1054"}]}, {"id": 75, "badgeAr": "الباب 75", "badgeEn": "Chapter 75", "titleAr": "ما يقول الصائم إذا سابّه أحد", "titleEn": "If provoked while fasting", "descAr": "الأذكار والآداب الواردة في باب ما يقول الصائم إذا سابّه أحد من حصن المسلم.", "descEn": "Supplications and etiquette for If provoked while fasting.", "items": [{"num": 186, "textAr": "إِنِّي صَائِمٌ، إِنِّي صَائِمٌ.", "textEn": "If provoked while fasting", "repeatCount": 2, "repeatLabelAr": "2 مرات", "repeatLabelEn": "2 times", "sourceAr": "البخاري ومسلم 2/806", "sourceEn": "البخاري ومسلم 2/806"}]}, {"id": 76, "badgeAr": "الباب 76", "badgeEn": "Chapter 76", "titleAr": "الدعاء عند رؤية باكورة الثمر", "titleEn": "Early fruit", "descAr": "الأذكار والآداب الواردة في باب الدعاء عند رؤية باكورة الثمر من حصن المسلم.", "descEn": "Supplications and etiquette for Early fruit.", "items": [{"num": 187, "textAr": "اللَّهُمَّ بَارِكْ لَنَا فِي ثَمَرِنَا، وَبَارِكْ لَنَا فِي مَدِينَتِنَا...", "textEn": "Early fruit", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 2/1000", "sourceEn": "مسلم 2/1000"}]}, {"id": 77, "badgeAr": "الباب 77", "badgeEn": "Chapter 77", "titleAr": "دعاء العطاس", "titleEn": "Sneezing", "descAr": "الأذكار والآداب الواردة في باب دعاء العطاس من حصن المسلم.", "descEn": "Supplications and etiquette for Sneezing.", "items": [{"num": 188, "textAr": "الْحَمْدُ لِلَّهِ. يَرْحَمُكَ اللَّهُ. يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ.", "textEn": "Sneezing", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 7/125", "sourceEn": "البخاري 7/125"}]}, {"id": 78, "badgeAr": "الباب 78", "badgeEn": "Chapter 78", "titleAr": "ما يقال للكافر إذا عطس فحمد الله", "titleEn": "Non-Muslim sneezing", "descAr": "الأذكار والآداب الواردة في باب ما يقال للكافر إذا عطس فحمد الله من حصن المسلم.", "descEn": "Supplications and etiquette for Non-Muslim sneezing.", "items": [{"num": 189, "textAr": "يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ.", "textEn": "Non-Muslim sneezing", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 5/82", "sourceEn": "الترمذي 5/82"}]}, {"id": 79, "badgeAr": "الباب 79", "badgeEn": "Chapter 79", "titleAr": "الدعاء للمتزوج", "titleEn": "For the newlywed", "descAr": "الأذكار والآداب الواردة في باب الدعاء للمتزوج من حصن المسلم.", "descEn": "Supplications and etiquette for For the newlywed.", "items": [{"num": 190, "textAr": "بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ.", "textEn": "For the newlywed", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أصحاب السنن إلا النسائي", "sourceEn": "أصحاب السنن إلا النسائي"}]}, {"id": 80, "badgeAr": "الباب 80", "badgeEn": "Chapter 80", "titleAr": "دعاء المتزوج وشراء الدابة", "titleEn": "Marriage and buying a mount", "descAr": "الأذكار والآداب الواردة في باب دعاء المتزوج وشراء الدابة من حصن المسلم.", "descEn": "Supplications and etiquette for Marriage and buying a mount.", "items": [{"num": 191, "textAr": "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ...", "textEn": "Marriage and buying a mount", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 2/248", "sourceEn": "أبو داود 2/248"}]}, {"id": 81, "badgeAr": "الباب 81", "badgeEn": "Chapter 81", "titleAr": "الدعاء قبل إتيان الزوجة", "titleEn": "Before intimacy", "descAr": "الأذكار والآداب الواردة في باب الدعاء قبل إتيان الزوجة من حصن المسلم.", "descEn": "Supplications and etiquette for Before intimacy.", "items": [{"num": 192, "textAr": "بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا.", "textEn": "Before intimacy", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 6/141 ومسلم", "sourceEn": "البخاري 6/141 ومسلم"}]}, {"id": 82, "badgeAr": "الباب 82", "badgeEn": "Chapter 82", "titleAr": "دعاء الغضب", "titleEn": "Anger", "descAr": "الأذكار والآداب الواردة في باب دعاء الغضب من حصن المسلم.", "descEn": "Supplications and etiquette for Anger.", "items": [{"num": 193, "textAr": "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ.", "textEn": "Anger", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 7/99 ومسلم", "sourceEn": "البخاري 7/99 ومسلم"}]}, {"id": 83, "badgeAr": "الباب 83", "badgeEn": "Chapter 83", "titleAr": "دعاء من رأى مبتلى", "titleEn": "Seeing someone afflicted", "descAr": "الأذكار والآداب الواردة في باب دعاء من رأى مبتلى من حصن المسلم.", "descEn": "Supplications and etiquette for Seeing someone afflicted.", "items": [{"num": 194, "textAr": "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاكَ بِهِ وَفَضَّلَنِي عَلَى كَثِيرٍ مِمَّنْ خَلَقَ تَفْضِيلًا.", "textEn": "Seeing someone afflicted", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 5/494", "sourceEn": "الترمذي 5/494"}]}, {"id": 84, "badgeAr": "الباب 84", "badgeEn": "Chapter 84", "titleAr": "ما يقال في المجلس", "titleEn": "In a gathering", "descAr": "الأذكار والآداب الواردة في باب ما يقال في المجلس من حصن المسلم.", "descEn": "Supplications and etiquette for In a gathering.", "items": [{"num": 195, "textAr": "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الْغَفُورُ.", "textEn": "In a gathering", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي وابن ماجه", "sourceEn": "الترمذي وابن ماجه"}]}, {"id": 85, "badgeAr": "الباب 85", "badgeEn": "Chapter 85", "titleAr": "كفارة المجلس", "titleEn": "Expiation of a gathering", "descAr": "الأذكار والآداب الواردة في باب كفارة المجلس من حصن المسلم.", "descEn": "Supplications and etiquette for Expiation of a gathering.", "items": [{"num": 196, "textAr": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ.", "textEn": "Expiation of a gathering", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أصحاب السنن", "sourceEn": "أصحاب السنن"}]}, {"id": 86, "badgeAr": "الباب 86", "badgeEn": "Chapter 86", "titleAr": "الدعاء لمن قال غفر الله لك", "titleEn": "Reply to 'May Allah forgive you'", "descAr": "الأذكار والآداب الواردة في باب الدعاء لمن قال غفر الله لك من حصن المسلم.", "descEn": "Supplications and etiquette for Reply to 'May Allah forgive you'.", "items": [{"num": 197, "textAr": "وَلَكَ.", "textEn": "Reply to 'May Allah forgive you'", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أحمد 5/82 والنسائي", "sourceEn": "أحمد 5/82 والنسائي"}]}, {"id": 87, "badgeAr": "الباب 87", "badgeEn": "Chapter 87", "titleAr": "الدعاء لمن صنع إليك معروفًا", "titleEn": "Repaying a favor", "descAr": "الأذكار والآداب الواردة في باب الدعاء لمن صنع إليك معروفًا من حصن المسلم.", "descEn": "Supplications and etiquette for Repaying a favor.", "items": [{"num": 198, "textAr": "جَزَاكَ اللَّهُ خَيْرًا.", "textEn": "Repaying a favor", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي 2035", "sourceEn": "الترمذي 2035"}]}, {"id": 88, "badgeAr": "الباب 88", "badgeEn": "Chapter 88", "titleAr": "ما يعصم الله به من الدجال", "titleEn": "Protection from Dajjal", "descAr": "الأذكار والآداب الواردة في باب ما يعصم الله به من الدجال من حصن المسلم.", "descEn": "Supplications and etiquette for Protection from Dajjal.", "items": [{"num": 199, "textAr": "مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الْكَهْفِ عُصِمَ مِنَ الدَّجَّالِ.", "textEn": "Protection from Dajjal", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 1/555", "sourceEn": "مسلم 1/555"}]}, {"id": 89, "badgeAr": "الباب 89", "badgeEn": "Chapter 89", "titleAr": "الدعاء لمن قال إني أحبك في الله", "titleEn": "Reply to 'I love you for Allah'", "descAr": "الأذكار والآداب الواردة في باب الدعاء لمن قال إني أحبك في الله من حصن المسلم.", "descEn": "Supplications and etiquette for Reply to 'I love you for Allah'.", "items": [{"num": 200, "textAr": "أَحَبَّكَ الَّذِي أَحْبَبْتَنِي لَهُ.", "textEn": "Reply to 'I love you for Allah'", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/333", "sourceEn": "أبو داود 4/333"}]}, {"id": 90, "badgeAr": "الباب 90", "badgeEn": "Chapter 90", "titleAr": "الدعاء لمن عرض عليك ماله", "titleEn": "Offered wealth", "descAr": "الأذكار والآداب الواردة في باب الدعاء لمن عرض عليك ماله من حصن المسلم.", "descEn": "Supplications and etiquette for Offered wealth.", "items": [{"num": 201, "textAr": "بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ.", "textEn": "Offered wealth", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 4/288", "sourceEn": "البخاري مع الفتح 4/288"}]}, {"id": 91, "badgeAr": "الباب 91", "badgeEn": "Chapter 91", "titleAr": "الدعاء لمن أقرض عند القضاء", "titleEn": "Repaying a loan", "descAr": "الأذكار والآداب الواردة في باب الدعاء لمن أقرض عند القضاء من حصن المسلم.", "descEn": "Supplications and etiquette for Repaying a loan.", "items": [{"num": 202, "textAr": "بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ، إِنَّمَا جَزَاءُ السَّلَفِ الْحَمْدُ وَالْأَدَاءُ.", "textEn": "Repaying a loan", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "النسائي وابن ماجه", "sourceEn": "النسائي وابن ماجه"}]}, {"id": 92, "badgeAr": "الباب 92", "badgeEn": "Chapter 92", "titleAr": "دعاء الخوف من الشرك", "titleEn": "Fear of shirk", "descAr": "الأذكار والآداب الواردة في باب دعاء الخوف من الشرك من حصن المسلم.", "descEn": "Supplications and etiquette for Fear of shirk.", "items": [{"num": 203, "textAr": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ.", "textEn": "Fear of shirk", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أحمد 4/403", "sourceEn": "أحمد 4/403"}]}, {"id": 93, "badgeAr": "الباب 93", "badgeEn": "Chapter 93", "titleAr": "الدعاء لمن قال بارك الله فيك", "titleEn": "Reply to 'May Allah bless you'", "descAr": "الأذكار والآداب الواردة في باب الدعاء لمن قال بارك الله فيك من حصن المسلم.", "descEn": "Supplications and etiquette for Reply to 'May Allah bless you'.", "items": [{"num": 204, "textAr": "وَفِيكَ بَارَكَ اللَّهُ.", "textEn": "Reply to 'May Allah bless you'", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "ابن السني 138", "sourceEn": "ابن السني 138"}]}, {"id": 94, "badgeAr": "الباب 94", "badgeEn": "Chapter 94", "titleAr": "دعاء كراهية الطيرة", "titleEn": "Aversion to omens", "descAr": "الأذكار والآداب الواردة في باب دعاء كراهية الطيرة من حصن المسلم.", "descEn": "Supplications and etiquette for Aversion to omens.", "items": [{"num": 205, "textAr": "اللَّهُمَّ لَا طَيْرَ إِلَّا طَيْرُكَ، وَلَا خَيْرَ إِلَّا خَيْرُكَ، وَلَا إِلَهَ غَيْرُكَ.", "textEn": "Aversion to omens", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أحمد 2/220", "sourceEn": "أحمد 2/220"}]}, {"id": 95, "badgeAr": "الباب 95", "badgeEn": "Chapter 95", "titleAr": "دعاء الركوب", "titleEn": "Mounting a vehicle/animal", "descAr": "الأذكار والآداب الواردة في باب دعاء الركوب من حصن المسلم.", "descEn": "Supplications and etiquette for Mounting a vehicle/animal.", "items": [{"num": 206, "textAr": "بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ...", "textEn": "Mounting a vehicle/animal", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 3/34 والترمذي", "sourceEn": "أبو داود 3/34 والترمذي"}]}, {"id": 96, "badgeAr": "الباب 96", "badgeEn": "Chapter 96", "titleAr": "دعاء السفر", "titleEn": "Travel", "descAr": "الأذكار والآداب الواردة في باب دعاء السفر من حصن المسلم.", "descEn": "Supplications and etiquette for Travel.", "items": [{"num": 207, "textAr": "اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا... اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى...", "textEn": "Travel", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 2/998", "sourceEn": "مسلم 2/998"}]}, {"id": 97, "badgeAr": "الباب 97", "badgeEn": "Chapter 97", "titleAr": "دعاء دخول القرية أو البلدة", "titleEn": "Entering a town", "descAr": "الأذكار والآداب الواردة في باب دعاء دخول القرية أو البلدة من حصن المسلم.", "descEn": "Supplications and etiquette for Entering a town.", "items": [{"num": 208, "textAr": "اللَّهُمَّ رَبَّ السَّمَوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ... أَسْأَلُكَ خَيْرَ هَذِهِ الْقَرْيَةِ...", "textEn": "Entering a town", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الحاكم 2/100", "sourceEn": "الحاكم 2/100"}]}, {"id": 98, "badgeAr": "الباب 98", "badgeEn": "Chapter 98", "titleAr": "دعاء دخول السوق", "titleEn": "Entering the market", "descAr": "الأذكار والآداب الواردة في باب دعاء دخول السوق من حصن المسلم.", "descEn": "Supplications and etiquette for Entering the market.", "items": [{"num": 209, "textAr": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ...", "textEn": "Entering the market", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي وابن ماجه", "sourceEn": "الترمذي وابن ماجه"}]}, {"id": 99, "badgeAr": "الباب 99", "badgeEn": "Chapter 99", "titleAr": "الدعاء إذا تعس المركوب", "titleEn": "Stumbling mount/vehicle", "descAr": "الأذكار والآداب الواردة في باب الدعاء إذا تعس المركوب من حصن المسلم.", "descEn": "Supplications and etiquette for Stumbling mount/vehicle.", "items": [{"num": 210, "textAr": "بِسْمِ اللَّهِ.", "textEn": "Stumbling mount/vehicle", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/296", "sourceEn": "أبو داود 4/296"}]}, {"id": 100, "badgeAr": "الباب 100", "badgeEn": "Chapter 100", "titleAr": "دعاء المسافر للمقيم", "titleEn": "Traveler for resident", "descAr": "الأذكار والآداب الواردة في باب دعاء المسافر للمقيم من حصن المسلم.", "descEn": "Supplications and etiquette for Traveler for resident.", "items": [{"num": 211, "textAr": "أَسْتَوْدِعُكُمُ اللَّهُ الَّذِي لَا تَضِيعُ وَدَائِعُهُ.", "textEn": "Traveler for resident", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أحمد 2/403 وابن ماجه", "sourceEn": "أحمد 2/403 وابن ماجه"}]}, {"id": 101, "badgeAr": "الباب 101", "badgeEn": "Chapter 101", "titleAr": "دعاء المقيم للمسافر", "titleEn": "Resident for traveler", "descAr": "الأذكار والآداب الواردة في باب دعاء المقيم للمسافر من حصن المسلم.", "descEn": "Supplications and etiquette for Resident for traveler.", "items": [{"num": 212, "textAr": "أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ.", "textEn": "Resident for traveler", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أحمد 2/7 والترمذي", "sourceEn": "أحمد 2/7 والترمذي"}]}, {"id": 102, "badgeAr": "الباب 102", "badgeEn": "Chapter 102", "titleAr": "التكبير والتسبيح في سير السفر", "titleEn": "Takbir and Tasbih while traveling", "descAr": "الأذكار والآداب الواردة في باب التكبير والتسبيح في سير السفر من حصن المسلم.", "descEn": "Supplications and etiquette for Takbir and Tasbih while traveling.", "items": [{"num": 214, "textAr": "كُنَّا إِذَا صَعَدْنَا كَبَّرْنَا، وَإِذَا نَزَلْنَا سَبَّحْنَا.", "textEn": "Takbir and Tasbih while traveling", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري مع الفتح 6/135", "sourceEn": "البخاري مع الفتح 6/135"}]}, {"id": 103, "badgeAr": "الباب 103", "badgeEn": "Chapter 103", "titleAr": "دعاء المسافر إذا أسحر", "titleEn": "Traveler at dawn", "descAr": "الأذكار والآداب الواردة في باب دعاء المسافر إذا أسحر من حصن المسلم.", "descEn": "Supplications and etiquette for Traveler at dawn.", "items": [{"num": 215, "textAr": "سَمَّعَ سَامِعٌ بِحَمْدِ اللَّهِ، وَحُسْنِ بَلَائِهِ عَلَيْنَا...", "textEn": "Traveler at dawn", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2086", "sourceEn": "مسلم 4/2086"}]}, {"id": 104, "badgeAr": "الباب 104", "badgeEn": "Chapter 104", "titleAr": "الدعاء إذا نزل منزلًا في سفر أو غيره", "titleEn": "Stopping at a place", "descAr": "الأذكار والآداب الواردة في باب الدعاء إذا نزل منزلًا في سفر أو غيره من حصن المسلم.", "descEn": "Supplications and etiquette for Stopping at a place.", "items": [{"num": 216, "textAr": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", "textEn": "Stopping at a place", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2080", "sourceEn": "مسلم 4/2080"}]}, {"id": 105, "badgeAr": "الباب 105", "badgeEn": "Chapter 105", "titleAr": "ذكر الرجوع من السفر", "titleEn": "Returning from travel", "descAr": "الأذكار والآداب الواردة في باب ذكر الرجوع من السفر من حصن المسلم.", "descEn": "Supplications and etiquette for Returning from travel.", "items": [{"num": 217, "textAr": "يُكَبِّرُ عَلَى كُلِّ شَرَفٍ ثَلَاثَ تَكْبِيرَاتٍ ثُمَّ يَقُولُ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ...", "textEn": "Returning from travel", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 7/163 ومسلم", "sourceEn": "البخاري 7/163 ومسلم"}]}, {"id": 106, "badgeAr": "الباب 106", "badgeEn": "Chapter 106", "titleAr": "ما يقول من أتاه أمر يسره أو يكرهه", "titleEn": "Good or bad news", "descAr": "الأذكار والآداب الواردة في باب ما يقول من أتاه أمر يسره أو يكرهه من حصن المسلم.", "descEn": "Supplications and etiquette for Good or bad news.", "items": [{"num": 218, "textAr": "الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ. الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ.", "textEn": "Good or bad news", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "ابن السني والحاكم", "sourceEn": "ابن السني والحاكم"}]}, {"id": 107, "badgeAr": "الباب 107", "badgeEn": "Chapter 107", "titleAr": "فضل الصلاة على النبي ﷺ", "titleEn": "Virtue of sending blessings on the Prophet", "descAr": "الأذكار والآداب الواردة في باب فضل الصلاة على النبي ﷺ من حصن المسلم.", "descEn": "Supplications and etiquette for Virtue of sending blessings on the Prophet.", "items": [{"num": 219, "textAr": "مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا.", "textEn": "Virtue of sending blessings on the Prophet", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 1/288", "sourceEn": "مسلم 1/288"}]}, {"id": 108, "badgeAr": "الباب 108", "badgeEn": "Chapter 108", "titleAr": "إفشاء السلام", "titleEn": "Spreading Salam", "descAr": "الأذكار والآداب الواردة في باب إفشاء السلام من حصن المسلم.", "descEn": "Supplications and etiquette for Spreading Salam.", "items": [{"num": 224, "textAr": "أَفْشُوا السَّلَامَ بَيْنَكُمْ.", "textEn": "Spreading Salam", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 1/74", "sourceEn": "مسلم 1/74"}]}, {"id": 109, "badgeAr": "الباب 109", "badgeEn": "Chapter 109", "titleAr": "كيف يرد السلام على الكافر إذا سلم", "titleEn": "Replying to non-Muslim greeting", "descAr": "الأذكار والآداب الواردة في باب كيف يرد السلام على الكافر إذا سلم من حصن المسلم.", "descEn": "Supplications and etiquette for Replying to non-Muslim greeting.", "items": [{"num": 227, "textAr": "إِذَا سَلَّمَ عَلَيْكُمْ أَهْلُ الْكِتَابِ فَقُولُوا: وَعَلَيْكُمْ.", "textEn": "Replying to non-Muslim greeting", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 11/42 ومسلم", "sourceEn": "البخاري 11/42 ومسلم"}]}, {"id": 110, "badgeAr": "الباب 110", "badgeEn": "Chapter 110", "titleAr": "الدعاء عند سماع صياح الديك ونهيق الحمار", "titleEn": "Rooster crowing and donkey braying", "descAr": "الأذكار والآداب الواردة في باب الدعاء عند سماع صياح الديك ونهيق الحمار من حصن المسلم.", "descEn": "Supplications and etiquette for Rooster crowing and donkey braying.", "items": [{"num": 228, "textAr": "اسألوا الله من فضله عند صياح الديك، وتعوذوا بالله من الشيطان عند نهيق الحمار.", "textEn": "Rooster crowing and donkey braying", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 6/350 ومسلم", "sourceEn": "البخاري 6/350 ومسلم"}]}, {"id": 111, "badgeAr": "الباب 111", "badgeEn": "Chapter 111", "titleAr": "الدعاء عند سماع نباح الكلاب بالليل", "titleEn": "Dogs barking at night", "descAr": "الأذكار والآداب الواردة في باب الدعاء عند سماع نباح الكلاب بالليل من حصن المسلم.", "descEn": "Supplications and etiquette for Dogs barking at night.", "items": [{"num": 229, "textAr": "فَتَعَوَّذُوا بِاللَّهِ مِنْهُنَّ فَإِنَّهُنَّ يَرَيْنَ مَا لَا تَرَوْنَ.", "textEn": "Dogs barking at night", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 4/327", "sourceEn": "أبو داود 4/327"}]}, {"id": 112, "badgeAr": "الباب 112", "badgeEn": "Chapter 112", "titleAr": "الدعاء لمن سببته", "titleEn": "For one you insulted", "descAr": "الأذكار والآداب الواردة في باب الدعاء لمن سببته من حصن المسلم.", "descEn": "Supplications and etiquette for For one you insulted.", "items": [{"num": 230, "textAr": "اللَّهُمَّ فَأَيُّمَا مُؤْمِنٍ سَبَبْتُهُ فَاجْعَلْ ذَلِكَ لَهُ قُرْبَةً إِلَيْكَ يَوْمَ الْقِيَامَةِ.", "textEn": "For one you insulted", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 11/171 ومسلم", "sourceEn": "البخاري 11/171 ومسلم"}]}, {"id": 113, "badgeAr": "الباب 113", "badgeEn": "Chapter 113", "titleAr": "ما يقول المسلم إذا مدح المسلم", "titleEn": "Praising a Muslim", "descAr": "الأذكار والآداب الواردة في باب ما يقول المسلم إذا مدح المسلم من حصن المسلم.", "descEn": "Supplications and etiquette for Praising a Muslim.", "items": [{"num": 231, "textAr": "أَحْسِبُ فُلَانًا وَاللَّهُ حَسِيبُهُ وَلَا أُزَكِّي عَلَى اللَّهِ أَحَدًا.", "textEn": "Praising a Muslim", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/2296", "sourceEn": "مسلم 4/2296"}]}, {"id": 114, "badgeAr": "الباب 114", "badgeEn": "Chapter 114", "titleAr": "ما يقول المسلم إذا زُكّي", "titleEn": "When praised", "descAr": "الأذكار والآداب الواردة في باب ما يقول المسلم إذا زُكّي من حصن المسلم.", "descEn": "Supplications and etiquette for When praised.", "items": [{"num": 232, "textAr": "اللَّهُمَّ لَا تُؤَاخِذْنِي بِمَا يَقُولُونَ، وَاغْفِرْ لِي مَا لَا يَعْلَمُونَ.", "textEn": "When praised", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الأدب المفرد 761", "sourceEn": "الأدب المفرد 761"}]}, {"id": 115, "badgeAr": "الباب 115", "badgeEn": "Chapter 115", "titleAr": "كيف يلبي المحرم في الحج أو العمرة", "titleEn": "Talbiyah in Hajj/Umrah", "descAr": "الأذكار والآداب الواردة في باب كيف يلبي المحرم في الحج أو العمرة من حصن المسلم.", "descEn": "Supplications and etiquette for Talbiyah in Hajj/Umrah.", "items": [{"num": 233, "textAr": "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ...", "textEn": "Talbiyah in Hajj/Umrah", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 3/408 ومسلم", "sourceEn": "البخاري 3/408 ومسلم"}]}, {"id": 116, "badgeAr": "الباب 116", "badgeEn": "Chapter 116", "titleAr": "التكبير إذا أتى الركن الأسود", "titleEn": "Black Stone", "descAr": "الأذكار والآداب الواردة في باب التكبير إذا أتى الركن الأسود من حصن المسلم.", "descEn": "Supplications and etiquette for Black Stone.", "items": [{"num": 234, "textAr": "يُكَبِّرُ كُلَّمَا أَتَى الرُّكْنَ.", "textEn": "Black Stone", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 3/476", "sourceEn": "البخاري 3/476"}]}, {"id": 117, "badgeAr": "الباب 117", "badgeEn": "Chapter 117", "titleAr": "الدعاء بين الركن اليماني والحجر الأسود", "titleEn": "Between Yemeni Corner and Black Stone", "descAr": "الأذكار والآداب الواردة في باب الدعاء بين الركن اليماني والحجر الأسود من حصن المسلم.", "descEn": "Supplications and etiquette for Between Yemeni Corner and Black Stone.", "items": [{"num": 235, "textAr": "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.", "textEn": "Between Yemeni Corner and Black Stone", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 2/179 وأحمد", "sourceEn": "أبو داود 2/179 وأحمد"}]}, {"id": 118, "badgeAr": "الباب 118", "badgeEn": "Chapter 118", "titleAr": "دعاء الوقوف على الصفا والمروة", "titleEn": "Safa and Marwah", "descAr": "الأذكار والآداب الواردة في باب دعاء الوقوف على الصفا والمروة من حصن المسلم.", "descEn": "Supplications and etiquette for Safa and Marwah.", "items": [{"num": 236, "textAr": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", "textEn": "Safa and Marwah", "repeatCount": 3, "repeatLabelAr": "3 مرات", "repeatLabelEn": "3 times", "sourceAr": "مسلم 2/888", "sourceEn": "مسلم 2/888"}]}, {"id": 119, "badgeAr": "الباب 119", "badgeEn": "Chapter 119", "titleAr": "الدعاء يوم عرفة", "titleEn": "Day of Arafah", "descAr": "الأذكار والآداب الواردة في باب الدعاء يوم عرفة من حصن المسلم.", "descEn": "Supplications and etiquette for Day of Arafah.", "items": [{"num": 237, "textAr": "خَيْرُ الدُّعَاءِ دُعَاءُ يَوْمِ عَرَفَةَ، وَخَيْرُ مَا قُلْتُ أَنَا وَالنَّبِيُّونَ مِنْ قَبْلِي: لَا إِلَهَ إِلَّا اللَّهُ...", "textEn": "Day of Arafah", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "الترمذي وحسنه الألباني", "sourceEn": "الترمذي وحسنه الألباني"}]}, {"id": 120, "badgeAr": "الباب 120", "badgeEn": "Chapter 120", "titleAr": "الذكر عند المشعر الحرام", "titleEn": "Al-Mash'ar Al-Haram", "descAr": "الأذكار والآداب الواردة في باب الذكر عند المشعر الحرام من حصن المسلم.", "descEn": "Supplications and etiquette for Al-Mash'ar Al-Haram.", "items": [{"num": 238, "textAr": "دعا وكبر وهلل ووحد وظل واقفًا حتى أسفر جدًا.", "textEn": "Al-Mash'ar Al-Haram", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 2/891", "sourceEn": "مسلم 2/891"}]}, {"id": 121, "badgeAr": "الباب 121", "badgeEn": "Chapter 121", "titleAr": "التكبير عند رمي الجمار مع كل حصاة", "titleEn": "Throwing pebbles at Jamarat", "descAr": "الأذكار والآداب الواردة في باب التكبير عند رمي الجمار مع كل حصاة من حصن المسلم.", "descEn": "Supplications and etiquette for Throwing pebbles at Jamarat.", "items": [{"num": 239, "textAr": "يُكَبِّرُ كُلَّمَا رَمَى بِحَصَاةٍ.", "textEn": "Throwing pebbles at Jamarat", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 3/583 ومسلم", "sourceEn": "البخاري 3/583 ومسلم"}]}, {"id": 122, "badgeAr": "الباب 122", "badgeEn": "Chapter 122", "titleAr": "ما يقول عند التعجب والأمر السار", "titleEn": "Astonishment and good news", "descAr": "الأذكار والآداب الواردة في باب ما يقول عند التعجب والأمر السار من حصن المسلم.", "descEn": "Supplications and etiquette for Astonishment and good news.", "items": [{"num": 240, "textAr": "سُبْحَانَ اللَّهِ! اللَّهُ أَكْبَرُ.", "textEn": "Astonishment and good news", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري ومسلم", "sourceEn": "البخاري ومسلم"}]}, {"id": 123, "badgeAr": "الباب 123", "badgeEn": "Chapter 123", "titleAr": "ما يفعل من أتاه أمر يسره", "titleEn": "Prostration of gratitude", "descAr": "الأذكار والآداب الواردة في باب ما يفعل من أتاه أمر يسره من حصن المسلم.", "descEn": "Supplications and etiquette for Prostration of gratitude.", "items": [{"num": 242, "textAr": "خَرَّ سَاجِدًا شُكْرًا لِلَّهِ تَبَارَكَ وَتَعَالَى.", "textEn": "Prostration of gratitude", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أهل السنن إلا النسائي", "sourceEn": "أهل السنن إلا النسائي"}]}, {"id": 124, "badgeAr": "الباب 124", "badgeEn": "Chapter 124", "titleAr": "ما يفعل ويقول من أحس وجعًا في جسده", "titleEn": "Pain in the body", "descAr": "الأذكار والآداب الواردة في باب ما يفعل ويقول من أحس وجعًا في جسده من حصن المسلم.", "descEn": "Supplications and etiquette for Pain in the body.", "items": [{"num": 243, "textAr": "ضَعْ يَدَكَ عَلَى الَّذِي تَأَلَّمَ مِنْ جَسَدِكَ وَقُلْ بِسْمِ اللَّهِ (3)، وَأَعُوذُ بِاللَّهِ وَقُدْرَتِهِ (7).", "textEn": "Pain in the body", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 4/1728", "sourceEn": "مسلم 4/1728"}]}, {"id": 125, "badgeAr": "الباب 125", "badgeEn": "Chapter 125", "titleAr": "دعاء من خشي أن يصيب شيئًا بعينه", "titleEn": "Fear of evil eye", "descAr": "الأذكار والآداب الواردة في باب دعاء من خشي أن يصيب شيئًا بعينه من حصن المسلم.", "descEn": "Supplications and etiquette for Fear of evil eye.", "items": [{"num": 244, "textAr": "فَلْيَدْعُ لَهُ بِالْبَرَكَةِ فَإِنَّ الْعَيْنَ حَقٌّ.", "textEn": "Fear of evil eye", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسند أحمد 4/447", "sourceEn": "مسند أحمد 4/447"}]}, {"id": 126, "badgeAr": "الباب 126", "badgeEn": "Chapter 126", "titleAr": "ما يقال عند الفزع", "titleEn": "Fright", "descAr": "الأذكار والآداب الواردة في باب ما يقال عند الفزع من حصن المسلم.", "descEn": "Supplications and etiquette for Fright.", "items": [{"num": 245, "textAr": "لَا إِلَهَ إِلَّا اللَّهُ!", "textEn": "Fright", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 6/381 ومسلم", "sourceEn": "البخاري 6/381 ومسلم"}]}, {"id": 127, "badgeAr": "الباب 127", "badgeEn": "Chapter 127", "titleAr": "ما يقول عند الذبح أو النحر", "titleEn": "Slaughtering", "descAr": "الأذكار والآداب الواردة في باب ما يقول عند الذبح أو النحر من حصن المسلم.", "descEn": "Supplications and etiquette for Slaughtering.", "items": [{"num": 246, "textAr": "بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ، اللَّهُمَّ مِنْكَ وَلَكَ، اللَّهُمَّ تَقَبَّلْ مِنِّي.", "textEn": "Slaughtering", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "مسلم 3/1557", "sourceEn": "مسلم 3/1557"}]}, {"id": 128, "badgeAr": "الباب 128", "badgeEn": "Chapter 128", "titleAr": "ما يقول لرد كيد مردة الشياطين", "titleEn": "Repelling rebellious devils", "descAr": "الأذكار والآداب الواردة في باب ما يقول لرد كيد مردة الشياطين من حصن المسلم.", "descEn": "Supplications and etiquette for Repelling rebellious devils.", "items": [{"num": 247, "textAr": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ الَّتِي لَا يُجَاوِزُهُنَّ بَرٌّ وَلَا فَاجِرٌ...", "textEn": "Repelling rebellious devils", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أحمد 3/419", "sourceEn": "أحمد 3/419"}]}, {"id": 129, "badgeAr": "الباب 129", "badgeEn": "Chapter 129", "titleAr": "الاستغفار والتوبة", "titleEn": "Seeking forgiveness and repentance", "descAr": "الأذكار والآداب الواردة في باب الاستغفار والتوبة من حصن المسلم.", "descEn": "Supplications and etiquette for Seeking forgiveness and repentance.", "items": [{"num": 248, "textAr": "وَاللَّهِ إِنِّي لَأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً.", "textEn": "Seeking forgiveness and repentance", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري ومسلم", "sourceEn": "البخاري ومسلم"}]}, {"id": 130, "badgeAr": "الباب 130", "badgeEn": "Chapter 130", "titleAr": "من فضل التسبيح والتحميد والتهليل والتكبير", "titleEn": "Virtues of Tasbih, Tahmid, Tahlil, Takbir", "descAr": "الأذكار والآداب الواردة في باب من فضل التسبيح والتحميد والتهليل والتكبير من حصن المسلم.", "descEn": "Supplications and etiquette for Virtues of Tasbih, Tahmid, Tahlil, Takbir.", "items": [{"num": 254, "textAr": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، لَا إِلَهَ إِلَّا اللَّهُ، سُبْحَانَ اللَّهِ الْعَظِيمِ.", "textEn": "Virtues of Tasbih, Tahmid, Tahlil, Takbir", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري ومسلم", "sourceEn": "البخاري ومسلم"}]}, {"id": 131, "badgeAr": "الباب 131", "badgeEn": "Chapter 131", "titleAr": "كيف كان النبي ﷺ يسبح", "titleEn": "How the Prophet counted Tasbih", "descAr": "الأذكار والآداب الواردة في باب كيف كان النبي ﷺ يسبح من حصن المسلم.", "descEn": "Supplications and etiquette for How the Prophet counted Tasbih.", "items": [{"num": 266, "textAr": "رَأَيْتُ النَّبِيَّ ﷺ يَعْقِدُ التَّسْبِيحَ بِيَمِينِهِ.", "textEn": "How the Prophet counted Tasbih", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "أبو داود 2/81 والترمذي", "sourceEn": "أبو داود 2/81 والترمذي"}]}, {"id": 132, "badgeAr": "الباب 132", "badgeEn": "Chapter 132", "titleAr": "من أنواع الخير والآداب الجامعة", "titleEn": "General good deeds and etiquette", "descAr": "الأذكار والآداب الواردة في باب من أنواع الخير والآداب الجامعة من حصن المسلم.", "descEn": "Supplications and etiquette for General good deeds and etiquette.", "items": [{"num": 267, "textAr": "إِذَا كَانَ جُنْحُ اللَّيْلِ فَكُفُّوا صِبْيَانَكُمْ، وَأَغْلِقُوا الْأَبْوَابَ وَاذْكُرُوا اسْمَ اللَّهِ...", "textEn": "General good deeds and etiquette", "repeatCount": 1, "repeatLabelAr": "مرة واحدة", "repeatLabelEn": "Once", "sourceAr": "البخاري 10/88 ومسلم", "sourceEn": "البخاري 10/88 ومسلم"}]}];

(function enhanceHisnScreen() {
  const hisnScreen = document.getElementById("hisn-screen");
  if (!hisnScreen) return;

  // Add Sleep tab & Full Book switcher inside hisn-screen header/tabs if not already present
  const tabsContainer = hisnScreen.querySelector(".adhkar-tabs, .tabs, .hisn-tabs") || document.getElementById("tab-morning")?.parentElement;
  if (tabsContainer && !document.getElementById("tab-hisn-book")) {
    if (!document.getElementById("tab-sleep")) {
      const sleepBtn = document.createElement("button");
      sleepBtn.id = "tab-sleep";
      sleepBtn.className = tabsContainer.querySelector("button")?.className || "tab-btn";
      sleepBtn.type = "button";
      sleepBtn.textContent = "🛌 أذكار النوم";
      sleepBtn.addEventListener("click", () => {
        switchAdhkarPeriod("sleep");
      });
      tabsContainer.appendChild(sleepBtn);
    }

    const bookBtn = document.createElement("button");
    bookBtn.id = "tab-hisn-book";
    bookBtn.className = tabsContainer.querySelector("button")?.className || "tab-btn";
    bookBtn.type = "button";
    bookBtn.textContent = "📚 الكتاب الكامل (132 باب)";
    bookBtn.addEventListener("click", () => {
      toggleHisnBookDrawer();
    });
    tabsContainer.appendChild(bookBtn);
  }

  // Ensure sleep data exists inside ADHKAR_DATA
  if (typeof ADHKAR_DATA !== "undefined" && !ADHKAR_DATA.sleep && HISN_FULL_BOOK.length) {
    const ch28 = HISN_FULL_BOOK.find((c) => c.id === 28);
    if (ch28 && Array.isArray(ch28.items)) {
      ADHKAR_DATA.sleep = ch28.items.map((it, idx) => ({
        id: "sleep_" + (it.num || idx),
        title: ch28.titleAr + " — ذكر " + (it.num || idx + 1),
        text: it.textAr,
        benefit: it.noteAr || it.sourceAr || "",
        repeat: it.repeatCount || 1,
        bg: "bg-night"
      }));
    }
  }

  // Build book explorer panel inside hisn-screen
  if (!document.getElementById("hisn-book-panel")) {
    const panel = document.createElement("div");
    panel.id = "hisn-book-panel";
    panel.style.cssText = "display:none;margin-top:12px;padding:12px;border-radius:14px;background:rgba(20,90,50,0.06);border:1px solid rgba(20,90,50,0.22);";
    panel.innerHTML = `
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
        <input id="hisn-book-search" type="search" placeholder="ابحث في 132 بابًا من حصن المسلم..." style="flex:1;min-width:180px;padding:8px 12px;border-radius:10px;border:1px solid #cbd5c0;" />
        <button id="hisn-book-close" type="button" style="padding:8px 12px;border-radius:10px;border:none;background:#145a32;color:#fff;cursor:pointer;">إغلاق الفهرس</button>
      </div>
      <div id="hisn-book-list" style="max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;"></div>
    `;
    hisnScreen.appendChild(panel);

    document.getElementById("hisn-book-close").addEventListener("click", () => {
      panel.style.display = "none";
    });
    document.getElementById("hisn-book-search").addEventListener("input", (e) => {
      renderHisnBookList(e.target.value.trim());
    });
  }

  window.toggleHisnBookDrawer = function () {
    const panel = document.getElementById("hisn-book-panel");
    if (!panel) return;
    const isOpen = panel.style.display !== "none";
    panel.style.display = isOpen ? "none" : "block";
    if (!isOpen) renderHisnBookList("");
  };

  function renderHisnBookList(query) {
    const listEl = document.getElementById("hisn-book-list");
    if (!listEl) return;
    const q = (query || "").toLowerCase();
    const chapters = HISN_FULL_BOOK.filter((ch) => {
      if (!q) return true;
      return (
        (ch.titleAr || "").toLowerCase().includes(q) ||
        (ch.items || []).some((it) => (it.textAr || "").toLowerCase().includes(q))
      );
    });

    listEl.innerHTML = chapters.map((ch) => {
      const firstItem = (ch.items && ch.items[0]) || {};
      const itemsHtml = (ch.items || []).map((it) => `
        <div style="padding:8px;margin-top:6px;border-radius:8px;background:#fff;border-right:3px solid #145a32;">
          <div style="font-size:12px;color:#145a32;font-weight:700;">ذكر ${it.num || ""} • ${it.repeatLabelAr || "مرة واحدة"}</div>
          <div style="font-size:14px;line-height:1.9;margin:4px 0;">${it.textAr || ""}</div>
          ${it.sourceAr ? `<div style="font-size:11px;color:#666;">${it.sourceAr}</div>` : ""}
        </div>
      `).join("");

      return `
        <details style="background:#fffdf7;border:1px solid #dfd8c0;border-radius:10px;padding:8px 10px;">
          <summary style="cursor:pointer;font-weight:700;color:#145a32;">${ch.badgeAr || "باب"}: ${ch.titleAr || ""} (${(ch.items || []).length})</summary>
          ${itemsHtml}
        </details>
      `;
    }).join("") || `<div style="padding:12px;text-align:center;color:#666;">لا توجد نتائج مطابقة</div>`;
  }

})();

// === إصلاح متغيرات الأذكار + مدير التحميل الأوفلاين والورد اليومي ===
var adhkarPeriod = "morning";
var adhkarIndex = 0;
var adhkarAudio = new Audio();
var adhkarQueue = [];
var adhkarQueuePos = 0;

const OFFLINE_PAGES_KEY = "younis_offline_pages_v1";
const WIRD_STORAGE_KEY = "younis_daily_wird_v1";

function loadCachedPagesFromStorage() {
    try {
        const saved = JSON.parse(localStorage.getItem(OFFLINE_PAGES_KEY) || "{}");
        Object.keys(saved).forEach(k => {
            if (!pageCache[k]) pageCache[k] = saved[k];
        });
    } catch (_) {}
}
loadCachedPagesFromStorage();

function persistPageToOffline(pageNum, pageObj) {
    try {
        const saved = JSON.parse(localStorage.getItem(OFFLINE_PAGES_KEY) || "{}");
        saved[pageNum] = pageObj;
        localStorage.setItem(OFFLINE_PAGES_KEY, JSON.stringify(saved));
    } catch (_) {}
}

let isDownloadingOffline = false;
async function downloadPagesRangeOffline(startPage, endPage) {
    if (isDownloadingOffline) return;
    isDownloadingOffline = true;
    const statusEl = document.getElementById("offline-download-status");
    const barEl = document.getElementById("offline-progress-bar");
    const total = endPage - startPage + 1;
    let done = 0;

    for (let p = startPage; p <= endPage; p++) {
        if (!pageCache[p]) {
            try {
                const res = await fetch(`https://api.alquran.cloud/v1/page/${p}/quran-uthmani`);
                const json = await res.json();
                if (json && json.code === 200 && json.data && json.data.ayahs) {
                    const blocks = [];
                    let lastSurahNum = null;
                    json.data.ayahs.forEach(a => {
                        const sNum = a.surah.number;
                        if (sNum !== lastSurahNum) {
                            lastSurahNum = sNum;
                            if (a.numberInSurah === 1) {
                                blocks.push({
                                    type: "surah",
                                    surahNum: sNum,
                                    name: a.surah.name,
                                    basmala: sNum !== 1 && sNum !== 9
                                });
                            }
                        }
                        blocks.push({
                            type: "ayah",
                            surahNum: sNum,
                            ayahNum: a.numberInSurah,
                            audioId: String(sNum).padStart(3, "0") + String(a.numberInSurah).padStart(3, "0"),
                            html: a.text,
                            tafsir: null,
                            reason: "اضغط مع الاستمرار مع توفر الإنترنت لجلب التفسير الميسر."
                        });
                    });
                    const firstAyah = json.data.ayahs[0];
                    const pageObj = {
                        page: p,
                        juz: `الجزء ${toArabicDigits(firstAyah.juz)}`,
                        hizb: `الحزب ${toArabicDigits(Math.ceil(firstAyah.hizbQuarter / 4))}`,
                        blocks
                    };
                    pageCache[p] = pageObj;
                    persistPageToOffline(p, pageObj);
                }
            } catch (_) {}
        }
        done++;
        const pct = Math.round((done / total) * 100);
        if (barEl) barEl.style.width = `${pct}%`;
        if (statusEl) statusEl.textContent = `جاري الحفظ أوفلاين: ${toArabicDigits(done)} / ${toArabicDigits(total)} صفحة (${toArabicDigits(pct)}%)`;
    }

    isDownloadingOffline = false;
    updateOfflineCountLabel();
    if (statusEl) statusEl.textContent = `اكتمل تحميل ${toArabicDigits(done)} صفحة للعمل بدون إنترنت!`;
}

function updateOfflineCountLabel() {
    const el = document.getElementById("offline-saved-count");
    if (!el) return;
    const count = Object.keys(pageCache).length;
    el.textContent = `الصفحات المحفوظة أوفلاين الآن: ${toArabicDigits(count)} / ٦٠٤`;
}

function getWirdData() {
    try {
        return JSON.parse(localStorage.getItem(WIRD_STORAGE_KEY) || '{"pagesPerDay":4,"completedToday":0}');
    } catch {
        return { pagesPerDay: 4, completedToday: 0 };
    }
}

function saveWirdData(data) {
    localStorage.setItem(WIRD_STORAGE_KEY, JSON.stringify(data));
}

function renderWirdScreen() {
    const data = getWirdData();
    const goalEl = document.getElementById("wird-goal-input");
    const progEl = document.getElementById("wird-progress-label");
    if (goalEl) goalEl.value = data.pagesPerDay;
    if (progEl) progEl.textContent = `قرأت اليوم: ${toArabicDigits(data.completedToday)} من ${toArabicDigits(data.pagesPerDay)} صفحة`;
    updateOfflineCountLabel();
}

function saveWirdGoal() {
    const inp = document.getElementById("wird-goal-input");
    const val = Math.max(1, Math.min(604, parseInt(inp.value, 10) || 4));
    const data = getWirdData();
    data.pagesPerDay = val;
    saveWirdData(data);
    renderWirdScreen();
}

function markWirdPageDone() {
    const data = getWirdData();
    data.completedToday += 1;
    saveWirdData(data);
    renderWirdScreen();
}

function resetWirdToday() {
    const data = getWirdData();
    data.completedToday = 0;
    saveWirdData(data);
    renderWirdScreen();
}

const _origNavigateToWird = navigateTo;
navigateTo = function(screenId) {
    _origNavigateToWird(screenId);
    if (screenId === "wird-screen") {
        renderWirdScreen();
    }
};

// تسجيل Service Worker للعمل أوفلاين
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}
