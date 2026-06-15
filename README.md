# Prof. Dr. Aly Mohamed Hussein Soliman — Academic Portfolio

A premium, **bilingual (Arabic-default RTL / English LTR)** academic personal website for
Prof. Dr. Aly Mohamed Hussein Soliman, Professor of Curriculum & Teaching Methods,
Faculty of Education, Al-Azhar University, Cairo.

This is a **frontend-only** project — no backend, database, API, or build step.
It deploys to Netlify (or any static host) by uploading the files as-is.

---

## Tech stack

- **HTML5** — nine semantic, SEO-optimized pages
- **CSS3** — a custom design system in `assets/css/style.css` (CSS variables, logical
  properties for automatic RTL mirroring, dark mode, scroll-reveal & counter animations)
- **JavaScript (vanilla)** — language engine, dynamic content rendering, interactions
- **Bootstrap 5.3** — grid, navbar/offcanvas, accordion (via CDN)
- **Google Fonts** — Amiri & IBM Plex Sans Arabic (Arabic), Cormorant Garamond & Inter (English)

No frameworks (React/Vue/Angular/Next) and no server runtime.

---

## Project structure

```
/
├─ index.html            # Home (hero, credibility, stats, snapshot, featured books, CTA)
├─ about.html            # Biography, personal details, qualifications, skills, languages
├─ experience.html       # Career timeline + memberships & editorial boards
├─ publications.html     # 9 peer-reviewed papers (searchable + year filter)
├─ books.html            # 14 books as cards with elegant placeholder covers (searchable)
├─ research.html         # Professional activities (grouped accordions)
├─ theses.html           # 57 theses — searchable & filterable table
├─ teaching.html         # Undergraduate / graduate courses
├─ contact.html          # Contact details + UI-only contact form + formal portrait
├─ robots.txt
├─ sitemap.xml
├─ netlify.toml          # caching/headers (optional)
└─ assets/
   ├─ css/style.css
   ├─ js/
   │  ├─ data.js         # ALL bilingual CV content (single source of truth)
   │  ├─ i18n.js         # UI string dictionary + language helpers (t / L / getLang)
   │  └─ main.js         # header/footer injection, renderers, interactions
   └─ images/
      ├─ hero-portrait.jpeg     # Home hero (contemplative portrait)
      ├─ about-lecture.jpeg     # About + Home snapshot (lecturing)
      ├─ contact-headshot.jpeg  # Contact (formal portrait)
      └─ favicon.svg
```

---

## How to run locally

It is fully static — just open `index.html` in a browser. For correct relative paths and
fonts, serving over HTTP is recommended:

```bash
# Python 3
python -m http.server 8080
# then open http://localhost:8080
```

---

## How to deploy to Netlify

1. Drag-and-drop the **entire project folder** onto the Netlify "Sites" dashboard, **or**
2. Connect the repo — no build command needed, publish directory is `.` (root).

Then update the absolute URLs (`https://aly-hussein.netlify.app/…`) in the page
`<head>` tags, `robots.txt`, and `sitemap.xml` to the final domain.

---

## How to edit content

All academic content lives in **`assets/js/data.js`** as bilingual records, e.g.:

```js
{ year: 2024, ar: { title: "…", publisher: "…" }, en: { title: "…", publisher: "…" } }
```

- Add a **book** → push an object to `SITE_DATA.books`.
- Add a **publication / thesis / course** → push to the matching array.
- Theses categories: `supervised` · `examined` · `ongoing`; degrees: `MA` · `PhD`.
- UI labels (nav, buttons, headings) live in **`assets/js/i18n.js`**.

Pages render the active locale automatically — no HTML edits required to add records.

---

## Languages & RTL

- **Arabic is the default** locale and renders right-to-left; English is LTR.
- The toggle in the header switches language; the choice is stored in `localStorage`.
- Layout mirrors automatically because the CSS uses **logical properties**
  (`margin-inline`, `inset-inline-start`, `text-start`, …) — no hard-coded left/right.

---

## Features

Responsive (mobile-first) · sticky/condensing navbar · offcanvas mobile menu ·
dark-mode toggle · animated counters · scroll-reveal animations · back-to-top button ·
searchable publications, books & theses · filterable theses table · UI-only contact form
(`mailto:` fallback) · SEO meta + Open Graph + Twitter cards · JSON-LD (`Person`, `Book`)
· `robots.txt` + `sitemap.xml` · WCAG-minded focus states, skip link, ARIA labels.

---

## Design decisions

- **Palette:** deep academic green `#0B5D3B` (Al-Azhar heritage) with brass/gold `#C8A45D`
  used sparingly as an accent, on a warm off-white `#F8F8F8` base; ink text `#1F2937`.
- **Type:** serif display faces for headings (Cormorant / Amiri) paired with humanist
  sans bodies (Inter / IBM Plex Sans Arabic) for an editorial, scholarly feel.
- **No duplicated markup:** the header and footer are generated once in `main.js` and
  injected into every page, so navigation stays consistent and DRY.
- **Restrained motion:** subtle fades/slides and a single soft shadow token; all motion
  is disabled under `prefers-reduced-motion`.
- **Placeholder book covers** are generated with CSS gradients + the title initial, so the
  grid looks intentional even without scanned cover art.

---

## Contact form note

The form is **frontend-only**. On submit it validates client-side and opens the visitor's
email client via `mailto:` (see the `// TODO: connect form backend` marker in `main.js`).
To collect submissions without a server, add a Netlify Forms `data-netlify="true"`
attribute or wire a form service.

© 2026 Prof. Dr. Aly Mohamed Hussein Soliman.
