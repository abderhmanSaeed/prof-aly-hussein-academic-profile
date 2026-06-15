# MASTER BUILD PROMPT — Premium Bilingual Academic Website
## For: Prof. Dr. Aly Mohamed Hussein Soliman (أ. د. علي محمد حسين سليمان)

> Paste this entire file into Claude Code (or drop the file into the session). It is self-contained: all CV content is embedded below. Build the full project end to end, then run a production build and report any errors.

---

## 0. ROLE & OBJECTIVE

You are a senior front-end engineer + designer. Build a **production-ready, premium, bilingual (Arabic-first RTL + English LTR) academic personal website** for an Al-Azhar University professor. The site must feel scholarly, prestigious, and modern — not a template. Deliver clean, typed, accessible, SEO-optimized code that builds with zero errors.

Do not ask clarifying questions before starting. Make sensible decisions, document them in a `README.md`, and build the complete project. Place the three provided photos in `/public/images/` (filenames given in §11).

---

## 1. TECH STACK (use exactly this)

- **Framework:** Next.js 14+ (App Router) + TypeScript
- **Styling:** Tailwind CSS (with CSS logical properties for RTL safety)
- **i18n:** `next-intl` with locale routing (`/ar` default, `/en`)
- **Fonts:** `next/font/google`
- **Icons:** `lucide-react`
- **Animations:** `framer-motion` (subtle only — fade/slide on scroll, no gimmicks)
- **Output:** static-export capable (`output: 'export'` compatible); no server runtime required
- **Hosting target:** Vercel / Netlify / any static host

---

## 2. DESIGN SYSTEM

**Aesthetic direction:** "scholarly heritage meets modern editorial." Generous whitespace, strong typographic hierarchy, restrained motion. Evokes Al-Azhar prestige (deep green) with brass/gold accents on a warm parchment base. Avoid bootstrap-looking cards, neon colors, and heavy drop shadows.

### Color palette (define as CSS variables + Tailwind theme tokens)
```
--color-primary:    #1B4D3E   /* deep academic green (Al-Azhar heritage) */
--color-primary-700:#143B30
--color-primary-300:#3E7A66
--color-accent:     #C9A24B   /* brass / gold — prestige, used sparingly */
--color-accent-600: #A8842F
--color-ink:        #14213D   /* primary text, near-navy black */
--color-muted:      #5B6472   /* secondary text */
--color-surface:    #FBFAF6   /* warm off-white page background */
--color-surface-2:  #F2EFE7   /* alternating section background */
--color-line:       #E4DFD3   /* hairline borders */
--color-white:      #FFFFFF
```
Dark mode optional (skip unless trivial). Gold is an accent only (underlines, small rules, hover states), never a fill for large areas.

### Typography
Load via `next/font/google`:
- **English headings:** `Cormorant Garamond` (600/700) — editorial, premium
- **English body:** `Inter` (400/500/600)
- **Arabic headings:** `Amiri` (700) — scholarly, traditional
- **Arabic body:** `IBM Plex Sans Arabic` (400/500/600)

Switch font stacks based on locale (Arabic locale uses Amiri/IBM Plex Sans Arabic; English uses Cormorant/Inter). Set a fluid type scale with `clamp()`. Headings tight leading; body relaxed (`line-height: 1.7`, Arabic `1.9`).

### Spacing & layout
- Max content width ~1200px; reading-width prose ~720px.
- 8px spacing scale. Section vertical padding `clamp(4rem, 8vw, 7rem)`.
- Hairline gold/`--color-line` dividers between sections, not boxes.
- Subtle elevation only (single soft shadow token).

---

## 3. FOLDER STRUCTURE (create exactly)

```
academic-site/
├─ public/
│  ├─ images/
│  │  ├─ hero-portrait.jpeg        # contemplative hand-on-chin shot
│  │  ├─ about-lecture.jpeg        # presenting/lecturing shot
│  │  └─ contact-headshot.jpeg     # formal seated headshot
│  ├─ cv/
│  │  ├─ cv-ar.pdf                 # placeholder; user will drop real file
│  │  └─ cv-en.pdf
│  ├─ favicon.ico
│  └─ og-image.png
├─ src/
│  ├─ app/
│  │  ├─ [locale]/
│  │  │  ├─ layout.tsx             # sets <html lang dir>, fonts, header/footer
│  │  │  ├─ page.tsx               # Home
│  │  │  ├─ about/page.tsx
│  │  │  ├─ research/page.tsx      # journal publications
│  │  │  ├─ books/page.tsx
│  │  │  ├─ theses/page.tsx        # supervised theses (filterable)
│  │  │  ├─ activities/page.tsx    # training/consulting/projects/conferences
│  │  │  ├─ teaching/page.tsx
│  │  │  ├─ memberships/page.tsx
│  │  │  └─ contact/page.tsx
│  │  ├─ sitemap.ts
│  │  └─ robots.ts
│  ├─ components/
│  │  ├─ layout/ (Header, Footer, LocaleSwitcher, MobileNav)
│  │  ├─ sections/ (Hero, AboutSnapshot, StatsStrip, FeaturedBooks, CredibilityStrip, CTA)
│  │  ├─ ui/ (SectionHeading, Timeline, StatCard, BookCard, PublicationItem, ThesisTable, FilterTabs, Badge, Container)
│  │  └─ seo/ (JsonLd, SeoMeta)
│  ├─ data/
│  │  ├─ profile.ts                # identity, bio, contact, skills
│  │  ├─ qualifications.ts
│  │  ├─ career.ts
│  │  ├─ books.ts
│  │  ├─ publications.ts
│  │  ├─ theses.ts
│  │  ├─ activities.ts
│  │  ├─ teaching.ts
│  │  └─ memberships.ts
│  ├─ i18n/
│  │  ├─ routing.ts
│  │  ├─ request.ts
│  │  └─ messages/ (ar.json, en.json)  # UI strings/labels only
│  └─ styles/globals.css
├─ next.config.mjs
├─ tailwind.config.ts
├─ tsconfig.json
├─ package.json
└─ README.md
```

**Data model rule:** every record in `/src/data/*.ts` is bilingual, e.g.
```ts
{ id, year, ar: { title, venue, ... }, en: { title, venue, ... } }
```
Pages read the field for the active locale. UI chrome strings (nav, buttons) live in `i18n/messages/*.json`.

---

## 4. INTERNATIONALIZATION & RTL (critical)

- Default locale `ar`, secondary `en`. Locale prefix in URL (`/ar/...`, `/en/...`).
- In `[locale]/layout.tsx`, set `<html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>`.
- Use **CSS logical properties everywhere** (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`) so layouts mirror automatically. No hard-coded `left/right`.
- Locale switcher in header that preserves the current path.
- Numbers: keep Western Arabic numerals (1, 2, 3) for years/stats in both locales for clarity.
- Provide `hreflang` alternate links for `ar`, `en`, and `x-default`.

---

## 5. SEO REQUIREMENTS

- Per-page `metadata` (title, description) in both locales via `generateMetadata`.
- OpenGraph + Twitter card tags; `og-image.png`.
- Canonical URLs + `hreflang` alternates.
- **JSON-LD structured data:**
  - `Person` schema on Home/About (name, jobTitle, affiliation = Al-Azhar University, alumniOf = Université Montpellier III, knowsLanguage, sameAs).
  - `ScholarlyArticle` / `Book` schema on Research & Books pages.
- `sitemap.ts` + `robots.ts` (allow all, point to sitemap).
- Semantic HTML5 landmarks (`header/nav/main/section/article/footer`), one `<h1>` per page, logical heading order.
- Descriptive `alt` text (bilingual based on locale) on all images; `next/image` with width/height + priority on hero.
- Accessible: WCAG AA contrast, focus-visible rings, keyboard-navigable nav and filter tabs, `aria-label`s.

---

## 6. RESPONSIVE REQUIREMENTS

- Mobile-first. Breakpoints: base / `sm 640` / `md 768` / `lg 1024` / `xl 1280`.
- Hamburger drawer nav on mobile; sticky condensed header on scroll.
- Hero: stacked on mobile, side-by-side (text + portrait) on `lg+`.
- Theses table → horizontal scroll or stacked card view on mobile.
- Touch targets ≥ 44px. Test both RTL and LTR at all breakpoints.

---

## 7. PAGE-BY-PAGE SPEC

**Home:** Hero (name, title, one-line positioning, portrait, two CTAs: "View Research" + "Contact") → CredibilityStrip (Al-Azhar · Montpellier III · NAQAAE · UNESCO · ALECSO as text chips) → StatsStrip (30+ years, 57 theses, 8 books, 9 papers) → AboutSnapshot → FeaturedBooks (3 newest) → CTA band.

**About:** lecture photo, full bio (write a polished 2–3 paragraph bio in both languages from the data below), qualifications list, career Timeline component, languages & skills.

**Research:** the 9 journal articles as `PublicationItem`s, with `FilterTabs` by year and a search box.

**Books:** `BookCard` grid (title, publisher, place, year, role). Newest first.

**Theses:** `ThesisTable` with `FilterTabs`: All / Supervised / Co-examined / In-progress, plus Masters/PhD filter and year sort. Show researcher, title, degree, year.

**Activities:** grouped accordions or timeline — Training (NAQAAE, UNESCO/Kodrat), International Projects (ALECSO, ABEGS, King Abdulaziz Center), Consulting, Conferences & Talks.

**Teaching:** two columns — Undergraduate / Graduate courses.

**Memberships:** Scientific societies + Journal editorial/review boards.

**Contact:** contact details, formal headshot as a card, a contact form (client-side validation; wire to a placeholder handler / `mailto:` fallback — add a `// TODO: connect form backend` comment), and "Download CV" buttons (AR/EN).

---

## 8. EMBEDDED CONTENT — PROFILE & QUALIFICATIONS

**Name:** Prof. Dr. Aly Mohamed Hussein Soliman / أ. د. علي محمد حسين سليمان
**Title:** Professor of Curriculum & Teaching Methods, Faculty of Education, Al-Azhar University, Cairo / أستاذ المناهج وطرق التدريس بكلية التربية، جامعة الأزهر بالقاهرة
**Positioning line (EN):** Scholar of curriculum & social-studies education, accreditation expert, and international education trainer.
**Positioning line (AR):** باحث في المناهج وتعليم الدراسات الاجتماعية، خبير اعتماد وجودة، ومدرب دولي في مجال التربية.
**Contact:** Phone 01023044884 · Email aly_hussein66@yahoo.com · Cairo, Egypt
**Personal:** Born 24 Feb 1966 · Egyptian · Married
**Languages:** Arabic (native), French (second)
**Skills:** computer use in education/academia; scientific–cultural–social communication; scientific report & proposal writing; leadership & coordination in teamwork; self-learning & continuous professional development.

**Qualifications (newest first):**
1. PhD, Philosophy of Education (Geography) — Université Montpellier III, France, 2005 — *Très Honorable*.
2. MA, Education & Psychology (Curriculum & Geography Teaching Methods) — Al-Azhar University, 1997 — Excellent (recommended for thesis exchange).
3. Special Diploma in Education & Psychology — Ain Shams University, 1993 — Very Good.
4. BA, Arts & Education (Geography) — Al-Azhar University, 1989 — Excellent (first in class).

**Career timeline:**
- Professor of Curriculum & Teaching Methods, Al-Azhar — Jul 2018–present
- Associate Professor, Al-Azhar — 2013–2018
- Lecturer (Mudarris), Al-Azhar — 2005–2013
- PhD Researcher, Montpellier III, France — 2000–2005
- Assistant Lecturer, Curriculum Dept, Al-Azhar — 1997–2000
- Teaching Assistant, Al-Azhar — 1994–1997
- Geography Teacher, secondary level, Heliopolis, Cairo — 1992–1994
- Social Studies Teacher, basic education, Heliopolis, Cairo — 1990–1992

---

## 9. EMBEDDED CONTENT — BOOKS

(newest first; provide AR titles too where given)
1. *New Model for Educational Objectives & Its Applied Reflections on the Curriculum System* — Pedagogy, Beirut, 2026. (نموذج جديد للأهداف التعليمية وانعكاساته التطبيقية على منظومة المناهج الدراسية)
2. *Environment & Environmental Education from an Islamic Perspective* — Unlimited Knowledge, Cairo, 2024. (البيئة والتربية البيئية من منظور إسلامي)
3. *Social Studies Teaching Methods* (with dept. members) — General Diploma, Al-Azhar, 2023.
4. *Microteaching* (with dept. members) — General Diploma, Al-Azhar, 2016.
5. *Modern Trends in Teaching Geography* — Dar Al-Masirah, Jordan, 2015.
6. *Contemporary Global Experiences in Teacher Preparation (The French Experience)* — within *Modern Trends in Teaching Geography*, Dar Al-Masirah, Jordan, 2015.
7. *Environmental Education* (first-year Social Work) — Al-Azhar, 2015.
8. *Geography Teaching Methods from a Contemporary Perspective* — Al-Azhar, 2014.
9. *Environmental Education from an Islamic Perspective* — Modern University Office, Alexandria, 2012.
10. *Psychology Teaching Methods* (4th-year Psychology) — Al-Azhar, 2010.
11. *Computer Program for Training Teachers to Pass Cadre Tests* — 2009 (published online).
12. *Computer Teaching Methods* (with dept. members) — Al-Azhar, 2008.
13. *Geography Teaching Methods* (with dept. members) — Al-Azhar, 2006.
14. *The Computer in Education — Educational Applications* (with dept. members) — Al-Azhar, 2006.

(Mark items 1–2 and 5 as "featured" books.)

---

## 10. EMBEDDED CONTENT — JOURNAL PUBLICATIONS

(9 articles; paraphrased English titles + journal/issue/year)
1. *The Flipped Classroom Strategy and the Development of Teaching Skills and Professional Self-Assertion among Student Teachers: An Experimental Study* — Journal of Education, Faculty of Education, Al-Azhar, Issue 176, 2017.
2. *Effectiveness of Teaching Based on Research Projects and Discussion Seminars in Developing Scientific Research Skills and Systemic Thinking among Student Teachers at Al-Azhar* — Journal of the Educational Association for Social Studies, Ain Shams, Issue 92, 2017.
3. *A Proposed Training Program to Develop Creative Teaching Skills among Social Studies Teachers and Its Effect on Creative Thinking and Life Skills of Their Elementary Pupils* — Journal of Sport Sciences, University of Tripoli, Libya, Issue 23, 2015.
4. *Effectiveness of a Proposed Microteaching-Based Training Program in Developing Reflective Teaching Skills among Student Teachers in Faculties of Education* — Journal of Arab Studies in Education & Psychology, Arab Educators Association, Issue 186, 2015.
5. *A Proposed Training Program for Developing Participatory Action-Research Skills and Attitude toward the Profession among Social Studies Teachers: An Experimental Study* — Journal of the Educational Studies Sector, Al-Azhar University, Issue 4, 2014.
6. *A Proposed Training Program to Develop E-Portfolio Skills for Social Studies Teachers and Its Effect on Reflective Thinking and Attitude toward the Profession* — Scientific Journal of Physical Education Research, University of Tripoli, Libya, Issue 17, 2012.
7. *Effectiveness of Multiple-Intelligences-Based Teaching in Developing Higher Achievement Levels and Attitude toward Social Studies among Al-Azhar Elementary Pupils* — Journal of Education, Al-Azhar, Issue 146 (Part 3), 2011.
8. *Effectiveness of a Proposed Educational Unit for Developing Awareness of Electronic-Map Standards and Their Applied Skills among Student Teachers at Al-Azhar* — Journal of Education, Al-Azhar, Issue 144 (Part 3), 2010.
9. *Effectiveness of Concept Maps and the Inductive Method in Developing Cognitive Achievement of Geographic Concepts and Attitude toward Learning among First-Year Preparatory Pupils* — Journal of the Faculty of Education, Al-Azhar, Issue 143 (Part 3), 2009.

---

## 11. EMBEDDED CONTENT — SUPERVISED THESES (57 total)

Render as a filterable table with columns: # | Researcher | Title | Degree (MA/PhD) | Year | Category. Categories: **Supervised** (items 1–22), **Co-examined** (items 23–55), **In-progress** (items 56–57). Use these records (titles paraphrased to English where Arabic; keep Arabic originals in the `ar` field — translate as needed):

### Category: Supervised
1. Sameh Gomaa — Effectiveness of diverse computer-assisted learning/teaching modes in developing critical-reading competencies of French-section students in Al-Azhar faculties of education (French) — PhD — 2013.
2. Sami Abdellatif — Effect of guidance-pattern variation in instructional software on developing technological-innovation-use skills among special-education teachers — MA — 2013.
3. Hamed Mostafa — A Google Earth-based instructional program in geography to develop geographic thinking and attitude among 2nd-prep students — MA — 2015.
4. Mahmoud Kamel — Effectiveness of a multimedia e-book (computer/internet) in developing e-library design & production skills among library/info & ed-tech students — MA — 2016.
5. Abu Zeid El-Sebaei — Effectiveness of field trips in developing naturalistic intelligence among geography-section students — MA — 2016.
6. Mahmoud Farghaly — Effectiveness of a web-inquiry strategy in developing achievement and problem-solving in social studies among 2nd-cycle basic-education pupils — MA — 2017.
7. Ahmed Mokhtar — Effectiveness of a project-based program in developing surveying & mapping skills among geography-section students — MA — 2017.
8. Mohamed Farag — Effectiveness of a proposed digital-maps e-program based on satellite imagery/aerial photos to develop geographic skills & tech awareness — PhD — 2018.
9. Mohamed Aly — Effectiveness of an instructional-scaffolding strategy in developing achievement & environmental problem-solving in social studies among 1st-prep pupils — MA — 2018.
10. Saad El-Zeftawy — Effectiveness of a blended-learning program in developing sustainable-development awareness & life skills in geography among secondary students — PhD — 2019.
11. Saeed Adel — Effectiveness of enrichment activities in developing geographic skills among primary pupils — MA — 2020.
12. Mahmoud Farghaly — A program based on action research during field training to develop geographic skills & self-esteem among student teachers — PhD — 2021.
13. Mohamed Aly — A microteaching-based program to develop e-skills & digital citizenship among student teachers — PhD — 2021.
14. Metwally Shaaban — Effectiveness of an adaptive-learning program in developing geographic skills & visual thinking among hearing-impaired primary pupils — PhD — 2021.
15. Mohamed El-Sayed Abdel-Ghani — Effectiveness of a creative-teaching program using cloud-computing applications in developing French-teaching skills among 21st-century student teachers — PhD — 2022.
16. Mahmoud Mostafa — Effectiveness of an e-program based on geographic-education dimensions to develop water-issues awareness & future thinking among secondary students — PhD — 2022.
17. Diaa Abdel-Rahman — A proposed program to develop historical-research skills & critical thinking among history-section students — PhD — 2022.
18. Ahmed Mokhtar — Effectiveness of a spatial-knowledge-maps program in developing geographic concepts & spatial thinking among geography-section students — PhD — 2022.
19. Mohamed Sherif — Effectiveness of divergent-thinking strategies via a collaborative e-environment on developing creative-writing competencies of French-section students (French) — PhD — 2022.
20. Mohamed Hosni — Effectiveness of a blended-learning program in developing geographic culture & environmental awareness among Islamic-Dawah students — PhD — 2022.
21. Ahmed Abul-Fadl — Effectiveness of developing a geography-teacher-preparation program in light of national standards — PhD — 2022.
22. Sahar Aly — Developing geography curricula in light of the Fourth Industrial Revolution and its effect on entrepreneurial-learning skills among 1st-secondary students (Kafr El-Sheikh) — PhD — 2025.

### Category: Co-examined
23. Saad El-Zeftawy — A computer program in social studies to develop spatial sense & attitude among 4th-primary Azhari pupils — MA — 2015.
24. Khaled Aly — Effectiveness of mind maps in developing geographic concepts among Azhari preparatory pupils — MA — 2016.
25. Gadallah Hamed — Effect of interaction between guidance pattern & cognitive style in a virtual lab on serigraphy production skills among ed-tech students — MA — 2016.
26. Metwally Shaaban — Effectiveness of a conceptual-change strategy in correcting misconceptions of geographic concepts among Azhari preparatory pupils — MA — 2017.
27. Mohamed Hosni — Effectiveness of Marzano's Dimensions of Learning model in developing productive habits of mind among 3rd-prep Azhari pupils — MA — 2017.
28. Ahmed Abul-Fadl — Effectiveness of a mind-maps software in developing geographic concepts & visual thinking among 2nd-cycle basic-ed pupils — MA — 2018.
29. Mahmoud Mostafa — Effectiveness of educational blogs in achieving morphological concepts & attitude among geography-section students — MA — 2018.
30. Hesham Hussein — Effectiveness of the construction-integration model in developing oral/written comprehension among French-section students (French) — PhD — 2018.
31. Hassan Mohamed — Effectiveness of a proposed unit based on strategic teaching on developing oral-comprehension competencies among French-section learners (French) — MA — 2019.
32. Salah El-Zaghibi — Effectiveness of geographic techniques in developing map reading/use skills among 1st-intermediate students, Madinah — PhD — 2019.
33. Basem El-Mallah — A proposed enrichment program in geography for Azhari secondary in light of contemporary challenges (Damietta) — PhD — 2019.
34. Hamed Mostafa — Effectiveness of a Google Earth-based training program in geography (geographic thinking & attitude), 2nd-prep — PhD — 2019.
35. Mahmoud Abdel-Aaty — Effectiveness of differentiated instruction in developing achievement & social values in social studies among learning-disabled Azhari prep pupils — MA — 2019.
36. El-Sayed El-Hashemy — Using the biography approach in teaching history to develop social values & decision-making among preparatory pupils (Tanta) — MA — 2020.
37. Mohamed Bakry — Developing geography curricula in light of multiple intelligences and its effect on historical thinking & tolerance values among preparatory pupils (Zagazig) — MA — 2021.
38. Samir Zekry — Effect of developing the history curriculum for international Azhari secondary students on developing coexistence values — PhD — 2021.
39. Abdel-Hamid El-Shabrawy — Developing the history curriculum in light of cultural-diversity domains and its effect on civilizational-communication values among 2nd-secondary students — PhD — 2021.
40. Mohamed El-Bayoumy — Effectiveness of an infographic program via collaborative web apps to develop awareness of Egyptian environments & spatial visual perception among preparatory pupils — PhD — 2021.
41. Amir Abdel-Rahim — A proposed conception for the lower-primary social studies curriculum and its effect on citizenship values & intellectual-security dimensions — PhD — 2021.
42. Asmaa Mohieddin — Effectiveness of an e-book in developing map-use skills among preparatory pupils in geography (Ain Shams) — MA — 2021.
43. Abdullah El-Deijawy — Effectiveness of task-centered learning in history in developing divergent-thinking skills among preparatory pupils (Kafr El-Sheikh) — MA — 2022.
44. Khaled Aly — Effectiveness of a service-learning program in developing higher achievement levels & traffic-education awareness among 1st-secondary students — PhD — 2022.
45. Lamia Gamal — Designing instructional situations to develop environmental-risk-coping skills through social studies among preparatory pupils (Helwan) — MA — 2022.
46. Abd Rabbo Bassiouny — Effectiveness of Web 2.0 applications in achieving social-studies learning outcomes: an analytic-synthetic study — PhD — 2022.
47. Mohamed Aly — Effectiveness of a blended-training program in developing technical competencies & related geographic skills among social studies teachers — PhD — 2022.
48. Heba Shams El-Din — Designing a collaborative e-learning environment to develop creative thinking & digital culture in history among secondary students (Tanta) — PhD — 2023.
49. Ahmed El-Sayed — Developing the social studies curriculum using a cubic-curriculum model supported by modern archaeological discoveries to develop historical thinking & archaeological awareness among 1st-prep pupils — PhD — 2023.
50. Fares Wishah — Effectiveness of a WebQuest-based history program to develop national-belonging dimensions & tolerance values among intermediate students in Iraq (Mansoura) — MA — 2023.
51. Aya Gamal — Effectiveness of the Thomas & Robinson strategy in developing probing-thinking skills & reducing cognitive load among 4th-primary pupils (Zagazig) — MA — 2023.
52. Amira Abu Tark — Developing the social studies curriculum using the spatial-visual approach to develop 21st-century skills among hearing-impaired vocational-prep pupils (Menoufia) — PhD — 2023.
53. Saeed Adel — Effectiveness of virtual-tour-based teaching in developing achievement & geographic-research skills among international Azhari secondary students — PhD — 2024.
54. Doaa Youssef — Integrating virtual learning stations & digital game mechanics in developing positive thinking & digital culture in history among secondary students — PhD — 2024.
55. Ibrahim Abul-Magd — Effectiveness of a developed instructional unit to develop geographic culture among Azhari recitation-institute students — MA — 2024.

### Category: In-progress
56. Mohamed Abdel-Basset — Effectiveness of a transformative-learning strategy in developing higher achievement levels & emotional intelligence in psychology among secondary students — PhD — registered 2024.
57. Moutasem Haddad — Effectiveness of an AI-based training environment with feedback patterns via an animated agent in developing database-management skills & digital ethics among Egyptian Housing Ministry staff — PhD — registered 2024.

---

## 12. EMBEDDED CONTENT — PROFESSIONAL ACTIVITIES (group these)

**Training & Quality Assurance**
- Trainer, External Reviewers Preparation Program for higher-ed & pre-university institutions — NAQAAE (2008–2023).
- Accreditation team leader & external reviewer for pre-university institutions — NAQAAE (2008–2009).
- Trainer, Faculty Capacity Development Program (incl. promotion-to-professor courses) — Al-Azhar Quality Assurance Center (2014–2024).
- Trainer, UNESCO "Kodrat" platform (kodrat-unescoregional.com) — UNESCO Regional Bureau for Education in the Arab States, Beirut (2021–2022).
- Trainer, Digital-Content-Creation Skills Program for experts & teachers in social studies — UNESCO Regional Bureau, Cairo (2023).
- Head, team preparing the Social-Emotional Learning digital course — UNESCO Regional Bureau, Cairo (2024).
- Head, team preparing the Conscious Global Citizenship digital course — UNESCO Regional Bureau, Cairo (2024).
- Assistant trainer, World Bank teacher-training project — Beni Suef (1999–2000).

**International Projects & Studies**
- Research-team member, "Foresight Plan for Developing & Improving Education in the Arab World 2026–2035" — Arab League / ALECSO.
- Research-team member, "Developing Digital Content for Curricula & Educational Resources in Member States" — ABEGS, Arab Center for Educational Research for the Gulf States (2024).
- Research-team member, "Educational Loss During COVID-19 in Arab Countries" — UNESCO Regional Center for Quality & Excellence, Saudi Arabia (2024); and King Abdulaziz Center, Saudi Arabia (2023).
- Evaluator, "Review of School-Accreditation Systems in Arab Countries" — UNESCO Regional Center, Riyadh (2021).
- Promotion-research evaluator — Taibah University, Saudi Arabia (2020); Damietta University excellence award (2021–2022).

**Consulting**
- Educational consultant, Consultative Center for Supporting & Developing Education Quality, Maadi, Cairo (2007–2014).
- Environment expert, Strategic Master Plan for New Damietta City (2007).

**Conferences & Talks**
- Session rapporteur, 11th International Conference "AI & the Education System: Ambitions & Risks" — Al-Azhar, Dec 2024.
- Speaker, World Conference on Health, Population & Sustainable Human Development (PHCD'24) — New Administrative Capital, Egypt, Oct 2024.
- Speaker, Regional/Global Symposium "Effective Teaching Techniques in the Digital Age & Sustainable Professional Development" — UNESCO Beirut + ABEGS, Nov 2020.
- Session rapporteur, International Conference "Community Partnership & Education Development" — Al-Azhar, Aug 2020.
- Participant, Regional Forum on Citizenship Education & Shared Human Values — UNESCO Beirut + King Abdulaziz Center, Riyadh, Jan 2020.
- Participant, Regional Forum on Integrating Shared Human Values in Teacher-Preparation Programs — UNESCO Beirut, Oman, Oct 2018.
- Regional meeting on the Global Action Programme for Sustainable Development — UNESCO Beirut, Cairo, May 2016.
- 1st Annual Teachers Conference for Education Development in the Arab World — UNESCO Beirut + Arab League + AUC Middle East Institute, Jan 2016.
- Article: "Conscious Global Citizenship: A Roadmap to the Future" — Al-Azhar Magazine, May 2023.

**Curriculum development**
- Co-author, geography curricula (1st/2nd/3rd secondary) for international students — Al-Azhar research institutes (2019–2022).
- Member, committee drafting academic-standards document & curriculum matrices for international students (social studies) — Al-Azhar, Oct 2018.

---

## 13. EMBEDDED CONTENT — TEACHING

**Undergraduate:** Geography Teaching Methods (4th yr) · Social Studies Teaching Methods (3rd yr) · Computer Teaching Methods (4th yr) · Foundations of Curriculum Design & Organization (3rd yr) · The Computer in Education / Educational Applications (3rd yr) · Educational Tools & Teaching Aids (3rd yr) · Introduction to Educational Sciences (1st yr) · Environmental Education (1st yr, Social Work).

**Graduate / Diploma:** Microteaching · Social Studies Teaching Methods (graduate) · Curriculum (General Diploma) · Educational Tools (training program) · Teaching Methods 1–2 (General Diploma) · Evaluating Educational Programs & Courses (Special Diploma) · Modern Research Trends in the Specialization (PhD) · Curriculum Planning & Development (Special Diploma).

---

## 14. EMBEDDED CONTENT — MEMBERSHIPS & EDITORIAL

**Scientific societies:** Egyptian Association for Curriculum & Teaching Methods · Egyptian Association for Social Studies · Scientific Miracles Authority, Cairo.

**Journal editorial / review boards:** Journal of Education, Damietta University · Umm Al-Qura University Journal for Educational & Psychological Sciences · Journal of Education, Al-Azhar (Cairo) · Journal of Education, Al-Azhar (Daqahlia) · Journal of Social Studies, Ain Shams · Journal of Scientific Research in Education, Girls College Ain Shams · Journal of Contemporary Curricula & Education Technology, Tanta.

---

## 15. HEADLINE STATS (for StatsStrip)

- **30+** years in education
- **57** theses supervised / examined
- **14** books & academic texts
- **9** peer-reviewed papers
- **2** countries of academic training (Egypt, France)

---

## 16. DELIVERY CHECKLIST (verify before finishing)

- [ ] `npm install` then `npm run build` completes with **zero errors/warnings**.
- [ ] Both `/ar` (RTL) and `/en` (LTR) render correctly at mobile/tablet/desktop.
- [ ] Locale switcher preserves path; fonts swap per locale.
- [ ] All CV data lives in `/src/data/*.ts` as bilingual records; no hard-coded content in components.
- [ ] JSON-LD Person/Book/Article present; sitemap + robots + hreflang working.
- [ ] Lighthouse-friendly: images optimized via `next/image`, AA contrast, keyboard nav.
- [ ] Three photos wired into Hero / About / Contact; descriptive bilingual alt text.
- [ ] `README.md` documents stack, how to run, how to edit content, and the chosen design decisions.
- [ ] Placeholder contact-form handler + `// TODO` for backend; CV download buttons present.

Build the complete project now.
