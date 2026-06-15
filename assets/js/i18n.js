/* =====================================================================
   i18n.js — UI string dictionary + language engine
   Arabic ('ar') is the default locale and renders RTL.
   Static chrome uses [data-i18n] keys; dynamic content lives in data.js.
   ===================================================================== */

const I18N = {
  ar: {
    /* meta / generic */
    "site.name": "أ. د. علي محمد حسين سليمان",
    "site.tagline": "أستاذ المناهج وطرق التدريس — جامعة الأزهر",
    "lang.toggle": "EN",
    "lang.toggleAria": "التبديل إلى الإنجليزية",
    "theme.toggleAria": "تبديل الوضع الليلي",
    "backToTop": "العودة إلى الأعلى",
    "skip": "تخطٍّ إلى المحتوى",
    "menu.open": "فتح القائمة",

    /* nav */
    "nav.home": "الرئيسية",
    "nav.about": "نبذة",
    "nav.experience": "الخبرة",
    "nav.publications": "الأبحاث",
    "nav.books": "المؤلَّفات",
    "nav.research": "المشروعات",
    "nav.theses": "الرسائل",
    "nav.teaching": "التدريس",
    "nav.contact": "تواصل",

    /* home */
    "home.cta.research": "استعراض الأبحاث",
    "home.cta.contact": "تواصل معي",
    "home.credibility.title": "جهاتٌ ومؤسساتٌ تعاونت معها",
    "home.stats.title": "مسيرة في أرقام",
    "home.about.title": "نبذة تعريفية",
    "home.about.more": "اقرأ السيرة كاملة",
    "home.books.title": "مؤلَّفات مختارة",
    "home.books.more": "كل المؤلَّفات",
    "home.cta.band.title": "هل تبحث عن تعاون أكاديمي أو استشارة تربوية؟",
    "home.cta.band.text": "يسعدني التواصل بشأن الإشراف العلمي، وضمان الجودة والاعتماد، والتدريب الدولي في مجال التربية والمناهج.",
    "home.cta.band.btn": "ابدأ المحادثة",

    /* about */
    "about.title": "نبذة تعريفية",
    "about.lead": "أكثر من ثلاثين عامًا في خدمة التعليم والبحث التربوي.",
    "about.bio.title": "السيرة الذاتية",
    "about.personal.title": "بيانات شخصية",
    "about.qual.title": "المؤهلات العلمية",
    "about.skills.title": "المهارات والكفايات",
    "about.lang.title": "اللغات",
    "label.born": "تاريخ الميلاد",
    "label.nationality": "الجنسية",
    "label.marital": "الحالة الاجتماعية",
    "label.location": "محل الإقامة",

    /* experience */
    "exp.title": "الخبرة الأكاديمية",
    "exp.lead": "تدرّجٌ وظيفيٌّ ممتدٌّ من التدريس المدرسي إلى الأستاذية الجامعية.",
    "exp.timeline.title": "التدرّج الوظيفي",
    "exp.member.title": "العضويات العلمية والهيئات الاستشارية",
    "exp.societies.title": "الجمعيات العلمية",
    "exp.boards.title": "هيئات تحرير ومراجعة الدوريات",

    /* publications */
    "pub.title": "الأبحاث المنشورة",
    "pub.lead": "تسع دراسات محكَّمة في دوريات علمية مرموقة.",
    "pub.search": "ابحث في عناوين الأبحاث والدوريات…",
    "pub.filter.all": "كل السنوات",
    "pub.count": "بحثًا",
    "pub.empty": "لا توجد أبحاث مطابقة لبحثك.",

    /* books */
    "books.title": "المؤلَّفات الأكاديمية",
    "books.lead": "أربعة عشر كتابًا ومؤلَّفًا في المناهج وطرق التدريس والتربية البيئية.",
    "books.search": "ابحث في عناوين الكتب…",
    "books.featured": "مختار",
    "books.empty": "لا توجد كتب مطابقة لبحثك.",
    "books.role": "الدور",
    "books.publisher": "الناشر",

    /* research / activities */
    "act.title": "المشروعات والأنشطة البحثية",
    "act.lead": "تدريبٌ دولي، ومشروعاتٌ إقليمية، واستشاراتٌ في ضمان الجودة وتطوير التعليم.",

    /* theses */
    "theses.title": "الرسائل العلمية",
    "theses.lead": "الإشراف والمناقشة لأكثر من سبعٍ وخمسين رسالة ماجستير ودكتوراه.",
    "theses.search": "ابحث باسم الباحث أو عنوان الرسالة…",
    "theses.filter.all": "الكل",
    "theses.filter.supervised": "إشراف",
    "theses.filter.examined": "مناقشة",
    "theses.filter.ongoing": "قيد الإنجاز",
    "theses.filter.allDegrees": "كل الدرجات",
    "theses.col.n": "م",
    "theses.col.researcher": "الباحث",
    "theses.col.thesis": "عنوان الرسالة",
    "theses.col.degree": "الدرجة",
    "theses.col.year": "العام",
    "theses.col.category": "الصفة",
    "theses.empty": "لا توجد رسائل مطابقة لبحثك.",
    "theses.showing": "عدد النتائج",
    "deg.MA": "ماجستير",
    "deg.PhD": "دكتوراه",
    "cat.supervised": "إشراف",
    "cat.examined": "مناقشة",
    "cat.ongoing": "قيد الإنجاز",

    /* teaching */
    "teach.title": "المقررات التدريسية",
    "teach.lead": "مقرراتٌ في المرحلة الجامعية والدراسات العليا في المناهج وطرق التدريس.",
    "teach.ug.title": "المرحلة الجامعية",
    "teach.grad.title": "الدراسات العليا والدبلومات",

    /* contact */
    "contact.title": "تواصل معي",
    "contact.lead": "يسعدني تلقّي رسائلكم بشأن التعاون العلمي والاستشارات التربوية.",
    "contact.info.title": "بيانات التواصل",
    "contact.phone": "الهاتف",
    "contact.email": "البريد الإلكتروني",
    "contact.location": "الموقع",
    "contact.form.title": "أرسل رسالة",
    "contact.form.name": "الاسم",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.subject": "الموضوع",
    "contact.form.message": "الرسالة",
    "contact.form.send": "إرسال الرسالة",
    "contact.form.note": "هذا النموذج للعرض فقط؛ سيُفتح برنامج البريد لديك لإتمام الإرسال.",
    "contact.form.success": "تم تجهيز رسالتك في برنامج البريد لديك.",
    "contact.form.invalid": "يرجى تعبئة جميع الحقول ببريد إلكتروني صحيح.",

    /* footer */
    "footer.nav": "روابط سريعة",
    "footer.contact": "للتواصل",
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.built": "موقعٌ أكاديميٌّ ثنائي اللغة."
  },

  en: {
    "site.name": "Prof. Dr. Aly Mohamed Hussein Soliman",
    "site.tagline": "Professor of Curriculum & Teaching Methods — Al-Azhar University",
    "lang.toggle": "AR",
    "lang.toggleAria": "Switch to Arabic",
    "theme.toggleAria": "Toggle dark mode",
    "backToTop": "Back to top",
    "skip": "Skip to content",
    "menu.open": "Open menu",

    "nav.home": "Home",
    "nav.about": "About",
    "nav.experience": "Academic Experience",
    "nav.publications": "Publications",
    "nav.books": "Books",
    "nav.research": "Research Projects",
    "nav.theses": "Theses",
    "nav.teaching": "Teaching",
    "nav.contact": "Contact",

    "home.cta.research": "View Research",
    "home.cta.contact": "Contact",
    "home.credibility.title": "Institutions & Organizations",
    "home.stats.title": "A Career in Numbers",
    "home.about.title": "About",
    "home.about.more": "Read full biography",
    "home.books.title": "Featured Books",
    "home.books.more": "All publications",
    "home.cta.band.title": "Looking for academic collaboration or educational consulting?",
    "home.cta.band.text": "I welcome conversations about thesis supervision, quality assurance & accreditation, and international training in education and curricula.",
    "home.cta.band.btn": "Start a conversation",

    "about.title": "About",
    "about.lead": "More than thirty years devoted to education and educational research.",
    "about.bio.title": "Biography",
    "about.personal.title": "Personal Details",
    "about.qual.title": "Qualifications",
    "about.skills.title": "Skills & Competencies",
    "about.lang.title": "Languages",
    "label.born": "Date of birth",
    "label.nationality": "Nationality",
    "label.marital": "Marital status",
    "label.location": "Location",

    "exp.title": "Academic Experience",
    "exp.lead": "A career spanning school teaching to a full university professorship.",
    "exp.timeline.title": "Career Timeline",
    "exp.member.title": "Memberships & Editorial Boards",
    "exp.societies.title": "Scientific Societies",
    "exp.boards.title": "Journal Editorial & Review Boards",

    "pub.title": "Publications",
    "pub.lead": "Nine peer-reviewed studies in respected scholarly journals.",
    "pub.search": "Search titles and journals…",
    "pub.filter.all": "All years",
    "pub.count": "papers",
    "pub.empty": "No publications match your search.",

    "books.title": "Academic Books",
    "books.lead": "Fourteen books and texts on curriculum, teaching methods, and environmental education.",
    "books.search": "Search book titles…",
    "books.featured": "Featured",
    "books.empty": "No books match your search.",
    "books.role": "Role",
    "books.publisher": "Publisher",

    "act.title": "Research & Professional Activities",
    "act.lead": "International training, regional projects, and consulting in quality assurance and education development.",

    "theses.title": "Supervised Theses",
    "theses.lead": "Supervision and examination of more than fifty-seven master's and doctoral theses.",
    "theses.search": "Search by researcher or thesis title…",
    "theses.filter.all": "All",
    "theses.filter.supervised": "Supervised",
    "theses.filter.examined": "Examined",
    "theses.filter.ongoing": "In progress",
    "theses.filter.allDegrees": "All degrees",
    "theses.col.n": "#",
    "theses.col.researcher": "Researcher",
    "theses.col.thesis": "Thesis title",
    "theses.col.degree": "Degree",
    "theses.col.year": "Year",
    "theses.col.category": "Category",
    "theses.empty": "No theses match your search.",
    "theses.showing": "Results",
    "deg.MA": "MA",
    "deg.PhD": "PhD",
    "cat.supervised": "Supervised",
    "cat.examined": "Examined",
    "cat.ongoing": "In progress",

    "teach.title": "Courses Taught",
    "teach.lead": "Undergraduate and graduate courses in curriculum and teaching methods.",
    "teach.ug.title": "Undergraduate",
    "teach.grad.title": "Graduate & Diploma",

    "contact.title": "Contact",
    "contact.lead": "I welcome your messages regarding academic collaboration and educational consulting.",
    "contact.info.title": "Contact Details",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.location": "Location",
    "contact.form.title": "Send a Message",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.subject": "Subject",
    "contact.form.message": "Message",
    "contact.form.send": "Send Message",
    "contact.form.note": "This form is UI-only; your email client will open to complete sending.",
    "contact.form.success": "Your message has been prepared in your email client.",
    "contact.form.invalid": "Please fill in all fields with a valid email address.",

    "footer.nav": "Quick Links",
    "footer.contact": "Get in Touch",
    "footer.rights": "All rights reserved.",
    "footer.built": "A bilingual academic website."
  }
};

/* ----- language state ----- */
const I18N_DEFAULT = "ar";

function getLang() {
  return localStorage.getItem("lang") || I18N_DEFAULT;
}

function t(key) {
  const lang = getLang();
  return (I18N[lang] && I18N[lang][key]) || (I18N.en[key]) || key;
}

/* pick the active-locale string from a bilingual {ar,en} object */
function L(obj) {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  return obj[getLang()] != null ? obj[getLang()] : (obj.en || obj.ar || "");
}
