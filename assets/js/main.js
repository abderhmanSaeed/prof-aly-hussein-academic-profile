/* =====================================================================
   main.js — site engine
   - Injects shared header & footer (no duplicated markup across pages)
   - Language switching (Arabic default / RTL ↔ English / LTR)
   - Dark mode, back-to-top, sticky navbar, scroll reveal, counters
   - Page-specific renderers for dynamic content (data.js)
   ===================================================================== */

(function () {
  "use strict";

  /* ---------- nav model ---------- */
  const NAV = [
    { key: "home",         href: "index.html" },
    { key: "about",        href: "about.html" },
    { key: "experience",   href: "experience.html" },
    { key: "publications", href: "publications.html" },
    { key: "books",        href: "books.html" },
    { key: "research",     href: "research.html" },
    { key: "theses",       href: "theses.html" },
    { key: "teaching",     href: "teaching.html" },
    { key: "contact",      href: "contact.html" }
  ];

  const PAGE = document.body.getAttribute("data-page") || "home";

  /* ================================================================
     HEADER
     ================================================================ */
  function navItems() {
    return NAV.map(function (n) {
      const active = n.key === PAGE ? " active" : "";
      const aria = n.key === PAGE ? ' aria-current="page"' : "";
      return (
        '<li class="nav-item">' +
          '<a class="nav-link' + active + '" data-i18n="nav.' + n.key + '" href="' + n.href + '"' + aria + "></a>" +
        "</li>"
      );
    }).join("");
  }

  const THEME_SVG =
    '<svg class="icon-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
    '<svg class="icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  function buildHeader() {
    return (
      '<a class="skip-link" href="#main" data-i18n="skip"></a>' +
      '<nav class="site-nav" aria-label="Primary">' +
        '<div class="container nav-inner">' +

          /* 1 — BRAND */
          '<a class="navbar-brand" href="index.html">' +
            '<span class="brand-mark" aria-hidden="true">ع</span>' +
            '<span class="brand-text">' +
              '<span class="brand-name" data-bind="shortName"></span>' +
              '<span class="brand-sub" data-i18n="site.tagline"></span>' +
            "</span>" +
          "</a>" +

          /* 2 — PRIMARY MENU (desktop only) */
          '<ul class="nav-menu" id="primaryMenu">' + navItems() + "</ul>" +

          /* 3 — ACTIONS */
          '<div class="nav-actions">' +
            '<button class="icon-btn theme-toggle" type="button" data-i18n-attr="aria-label|theme.toggleAria" title="Theme">' +
              THEME_SVG +
            "</button>" +
            '<button class="lang-toggle" type="button" data-i18n="lang.toggle" data-i18n-attr="aria-label|lang.toggleAria"></button>' +
            '<button class="nav-burger" type="button" data-bs-toggle="offcanvas" data-bs-target="#navDrawer" aria-controls="navDrawer" aria-expanded="false" data-i18n-attr="aria-label|menu.open">' +
              '<span class="burger-bar"></span><span class="burger-bar"></span><span class="burger-bar"></span>' +
            "</button>" +
          "</div>" +
        "</div>" +
      "</nav>" +

      /* MOBILE DRAWER — kept OUTSIDE <nav> on purpose: .site-nav uses
         backdrop-filter, which would create a containing block that traps
         Bootstrap's position:fixed offcanvas inside the ~62px nav and hide
         the links. As a sibling it positions against the viewport correctly. */
      '<div class="offcanvas offcanvas-end site-drawer" tabindex="-1" id="navDrawer" aria-labelledby="navDrawerLabel">' +
        '<div class="offcanvas-header">' +
          '<span class="offcanvas-title h6 mb-0" id="navDrawerLabel" data-bind="shortName"></span>' +
          '<button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>' +
        "</div>" +
        '<div class="offcanvas-body"><ul class="drawer-menu">' + navItems() + "</ul></div>" +
      "</div>"
    );
  }

  /* ================================================================
     FOOTER
     ================================================================ */
  function buildFooter() {
    const links = NAV.map(function (n) {
      return '<li><a data-i18n="nav.' + n.key + '" href="' + n.href + '"></a></li>';
    }).join("");
    const p = SITE_DATA.profile;
    const year = 2026;

    return (
      '<div class="container">' +
        '<div class="row g-4">' +
          '<div class="col-12 col-lg-4">' +
            '<div class="footer-brand">' +
              '<span class="brand-mark" aria-hidden="true">ع</span>' +
              '<span class="brand-name" data-i18n="site.name"></span>' +
            "</div>" +
            '<p class="footer-tagline" data-i18n="site.tagline"></p>' +
            '<p class="footer-built" data-i18n="footer.built"></p>' +
          "</div>" +
          '<div class="col-12 col-md-7 col-lg-5">' +
            '<h2 class="footer-h" data-i18n="footer.nav"></h2>' +
            '<ul class="footer-links">' + links + "</ul>" +
          "</div>" +
          '<div class="col-12 col-md-5 col-lg-3">' +
            '<h2 class="footer-h" data-i18n="footer.contact"></h2>' +
            '<ul class="footer-contact">' +
              '<li><a href="mailto:' + p.email + '">' + p.email + "</a></li>" +
              '<li><a href="tel:' + p.phone + '" dir="ltr">' + p.phone + "</a></li>" +
              '<li class="footer-loc" data-bind="location"></li>' +
            "</ul>" +
          "</div>" +
        "</div>" +
        '<div class="footer-base">' +
          "<span>© " + year + " " +
            '<span data-i18n="site.name"></span>. ' +
            '<span data-i18n="footer.rights"></span>' +
          "</span>" +
        "</div>" +
      "</div>"
    );
  }

  /* ================================================================
     LANGUAGE
     ================================================================ */
  function translateStatic(root) {
    (root || document).querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    (root || document).querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        const parts = pair.split("|");
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    // simple profile bindings
    (root || document).querySelectorAll("[data-bind]").forEach(function (el) {
      const key = el.getAttribute("data-bind");
      if (key === "location") el.textContent = L(SITE_DATA.profile.location);
      else if (key === "shortName") el.textContent = L(SITE_DATA.profile.shortName);
    });
  }

  function applyLanguage() {
    const lang = getLang();
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", dir);
    document.body.setAttribute("data-lang", lang);

    translateStatic(document);

    // document title (per page)
    const tk = document.body.getAttribute("data-title-key");
    if (tk) {
      document.title = t(tk) + " — " + t("site.name");
    } else {
      document.title = t("site.name") + " · " + t("site.tagline");
    }

    // re-render dynamic content for the active page
    const renderer = RENDERERS[PAGE];
    if (renderer) renderer();
  }

  function toggleLanguage() {
    const next = getLang() === "ar" ? "en" : "ar";
    localStorage.setItem("lang", next);
    applyLanguage();
  }

  /* ================================================================
     THEME
     ================================================================ */
  function applyTheme() {
    const theme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", theme);
  }
  function toggleTheme() {
    const next = (localStorage.getItem("theme") || "light") === "light" ? "dark" : "light";
    localStorage.setItem("theme", next);
    applyTheme();
  }

  /* ================================================================
     HELPERS
     ================================================================ */
  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function byId(id) { return document.getElementById(id); }

  /* ================================================================
     PAGE RENDERERS
     ================================================================ */
  const RENDERERS = {};

  /* ---- Home ---- */
  RENDERERS.home = function () {
    // hero text
    const p = SITE_DATA.profile;
    const ht = byId("heroTitle"); if (ht) ht.textContent = L(p.title);
    const hp = byId("heroPositioning"); if (hp) hp.textContent = L(p.positioning);
    const hb = byId("heroBadgeTxt"); if (hb) hb.textContent = L(SITE_DATA.stats[0].label);
    const hi = byId("heroImg"); if (hi) hi.setAttribute("alt", getLang() === "ar" ? "بورتريه للأستاذ الدكتور علي حسين" : "Portrait of Prof. Dr. Aly Hussein");
    // stats
    const statsWrap = byId("statsStrip");
    if (statsWrap) {
      statsWrap.innerHTML = SITE_DATA.stats.map(function (s) {
        return (
          '<div class="stat-cell">' +
            '<div class="stat-card reveal">' +
              '<div class="stat-num" data-target="' + s.value + '" data-suffix="' + s.suffix + '">0</div>' +
              '<div class="stat-label">' + esc(L(s.label)) + "</div>" +
            "</div>" +
          "</div>"
        );
      }).join("");
    }
    // credibility chips
    const cred = byId("credStrip");
    if (cred) {
      cred.innerHTML = SITE_DATA.credibility.map(function (c) {
        return '<span class="chip reveal">' + esc(L(c)) + "</span>";
      }).join("");
    }
    // about snapshot
    const snap = byId("aboutSnapshot");
    if (snap) snap.textContent = L(SITE_DATA.bio)[0];
    // featured books
    const fb = byId("featuredBooks");
    if (fb) {
      const featured = SITE_DATA.books.filter(function (b) { return b.featured; }).slice(0, 3);
      fb.innerHTML = featured.map(bookCard).join("");
    }
    // hero strings
    setupCounters();
    observeReveal();
  };

  /* ---- About ---- */
  RENDERERS.about = function () {
    const bioWrap = byId("bioBody");
    if (bioWrap) {
      bioWrap.innerHTML = L(SITE_DATA.bio).map(function (p) {
        return "<p>" + esc(p) + "</p>";
      }).join("");
    }
    const personal = byId("personalList");
    if (personal) {
      const p = SITE_DATA.profile;
      const rows = [
        [t("label.born"), L(p.born)],
        [t("label.nationality"), L(p.nationality)],
        [t("label.marital"), L(p.marital)],
        [t("label.location"), L(p.location)]
      ];
      personal.innerHTML = rows.map(function (r) {
        return '<div class="meta-row"><dt>' + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
      }).join("");
    }
    const qual = byId("qualList");
    if (qual) {
      qual.innerHTML = SITE_DATA.qualifications.map(function (q) {
        return (
          '<li class="qual-item reveal">' +
            '<span class="qual-year">' + q.year + "</span>" +
            '<div class="qual-body">' +
              '<h3 class="qual-degree">' + esc(L(q.degree)) + "</h3>" +
              '<p class="qual-inst">' + esc(L(q.institution)) + "</p>" +
              '<span class="qual-grade">' + esc(L(q.grade)) + "</span>" +
            "</div>" +
          "</li>"
        );
      }).join("");
    }
    const skills = byId("skillsList");
    if (skills) {
      skills.innerHTML = SITE_DATA.skills.map(function (s) {
        return '<li class="skill-chip reveal">' + esc(L(s)) + "</li>";
      }).join("");
    }
    const langs = byId("languagesBody");
    if (langs) langs.textContent = L(SITE_DATA.profile.languages);
    observeReveal();
  };

  /* ---- Experience ---- */
  RENDERERS.experience = function () {
    const tl = byId("timeline");
    if (tl) {
      tl.innerHTML = SITE_DATA.career.map(function (c) {
        return (
          '<li class="tl-item reveal">' +
            '<span class="tl-dot" aria-hidden="true"></span>' +
            '<span class="tl-period">' + esc(L(c.period)) + "</span>" +
            '<div class="tl-body">' +
              '<h3 class="tl-role">' + esc(L(c.role)) + "</h3>" +
              '<p class="tl-org">' + esc(L(c.org)) + "</p>" +
              (c.desc ? '<p class="tl-desc">' + esc(L(c.desc)) + "</p>" : "") +
            "</div>" +
          "</li>"
        );
      }).join("");
    }
    const soc = byId("societiesList");
    if (soc) {
      soc.innerHTML = SITE_DATA.memberships.societies.map(function (s) {
        return '<li class="reveal">' + esc(L(s)) + "</li>";
      }).join("");
    }
    const boards = byId("boardsList");
    if (boards) {
      boards.innerHTML = SITE_DATA.memberships.boards.map(function (s) {
        return '<li class="reveal">' + esc(L(s)) + "</li>";
      }).join("");
    }
    observeReveal();
  };

  /* ---- Publications ---- */
  RENDERERS.publications = function () {
    const yearSel = byId("pubYear");
    const list = byId("pubList");
    if (!list) return;

    if (yearSel && !yearSel.dataset.ready) {
      const years = Array.from(new Set(SITE_DATA.publications.map(function (p) { return p.year; })))
        .sort(function (a, b) { return b - a; });
      yearSel.dataset.ready = "1";
      yearSel._years = years;
    }
    if (yearSel) {
      const cur = yearSel.value;
      yearSel.innerHTML = '<option value="">' + t("pub.filter.all") + "</option>" +
        (yearSel._years || []).map(function (y) { return '<option value="' + y + '">' + y + "</option>"; }).join("");
      yearSel.value = cur || "";
    }

    function draw() {
      const q = (byId("pubSearch").value || "").trim().toLowerCase();
      const yr = yearSel ? yearSel.value : "";
      const rows = SITE_DATA.publications.filter(function (p) {
        if (yr && String(p.year) !== yr) return false;
        if (!q) return true;
        return (L(p.title) + " " + L(p.venue)).toLowerCase().indexOf(q) !== -1;
      });
      byId("pubCount").textContent = rows.length + " " + t("pub.count");
      if (!rows.length) {
        list.innerHTML = '<li class="empty-state">' + t("pub.empty") + "</li>";
        return;
      }
      list.innerHTML = rows.map(function (p) {
        return (
          '<li class="pub-item reveal">' +
            '<span class="pub-year">' + p.year + "</span>" +
            '<div class="pub-body">' +
              '<h3 class="pub-title">' + esc(L(p.title)) + "</h3>" +
              '<p class="pub-venue">' + esc(L(p.venue)) + "</p>" +
            "</div>" +
          "</li>"
        );
      }).join("");
      observeReveal();
    }
    list._draw = draw;
    draw();
  };

  /* ---- Books ---- */
  function bookCard(b) {
    const initials = L(b.title).trim().slice(0, 1);
    const flag = b.featured ? '<span class="book-flag" data-i18n="books.featured">' + t("books.featured") + "</span>" : "";
    return (
      '<div class="col-sm-6 col-lg-4">' +
        '<article class="book-card reveal">' +
          '<div class="book-cover" data-year="' + b.year + '" aria-hidden="true">' +
            '<span class="book-cover-spine"></span>' +
            '<span class="book-cover-initial">' + esc(initials) + "</span>" +
            '<span class="book-cover-year">' + b.year + "</span>" +
          "</div>" +
          '<div class="book-info">' +
            flag +
            '<h3 class="book-title">' + esc(L(b.title)) + "</h3>" +
            '<p class="book-pub">' + esc(L(b.publisher)) + "</p>" +
            '<p class="book-role">' + esc(L(b.role)) + "</p>" +
          "</div>" +
        "</article>" +
      "</div>"
    );
  }
  RENDERERS.books = function () {
    const grid = byId("booksGrid");
    if (!grid) return;
    function draw() {
      const q = (byId("bookSearch").value || "").trim().toLowerCase();
      const rows = SITE_DATA.books.filter(function (b) {
        if (!q) return true;
        return (L(b.title) + " " + L(b.publisher)).toLowerCase().indexOf(q) !== -1;
      });
      if (!rows.length) {
        grid.innerHTML = '<div class="col-12"><p class="empty-state">' + t("books.empty") + "</p></div>";
        return;
      }
      grid.innerHTML = rows.map(bookCard).join("");
      observeReveal();
    }
    grid._draw = draw;
    draw();
  };

  /* ---- Research / Activities ---- */
  RENDERERS.research = function () {
    const acc = byId("activitiesAcc");
    if (!acc) return;
    acc.innerHTML = SITE_DATA.activities.map(function (group, i) {
      const id = "act" + i;
      const open = i === 0;
      const items = group.items.map(function (it) {
        return '<li>' + esc(L(it)) + "</li>";
      }).join("");
      return (
        '<div class="accordion-item reveal">' +
          '<h3 class="accordion-header" id="h' + id + '">' +
            '<button class="accordion-button' + (open ? "" : " collapsed") + '" type="button" data-bs-toggle="collapse" data-bs-target="#c' + id + '" aria-expanded="' + open + '" aria-controls="c' + id + '">' +
              '<span class="acc-count">' + group.items.length + "</span>" +
              esc(L(group.group)) +
            "</button>" +
          "</h3>" +
          '<div id="c' + id + '" class="accordion-collapse collapse' + (open ? " show" : "") + '" aria-labelledby="h' + id + '">' +
            '<div class="accordion-body"><ul class="act-list">' + items + "</ul></div>" +
          "</div>" +
        "</div>"
      );
    }).join("");
    observeReveal();
  };

  /* ---- Theses ---- */
  RENDERERS.theses = function () {
    const tbody = byId("thesesBody");
    if (!tbody) return;
    const state = byId("thesesTable")._state || (byId("thesesTable")._state = { cat: "all", deg: "", q: "", sort: "desc" });

    function draw() {
      const rows = SITE_DATA.theses.filter(function (th) {
        if (state.cat !== "all" && th.category !== state.cat) return false;
        if (state.deg && th.degree !== state.deg) return false;
        if (state.q) {
          const hay = (L(th.researcher) + " " + L(th.title)).toLowerCase();
          if (hay.indexOf(state.q) === -1) return false;
        }
        return true;
      }).sort(function (a, b) {
        return state.sort === "asc" ? a.year - b.year : b.year - a.year;
      });

      byId("thesesCount").textContent = t("theses.showing") + ": " + rows.length;

      if (!rows.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">' + t("theses.empty") + "</td></tr>";
        return;
      }
      tbody.innerHTML = rows.map(function (th) {
        return (
          "<tr>" +
            '<td class="th-n">' + th.n + "</td>" +
            '<td class="th-researcher">' + esc(L(th.researcher)) + "</td>" +
            '<td class="th-title">' + esc(L(th.title)) + "</td>" +
            '<td><span class="badge-deg badge-' + th.degree + '">' + t("deg." + th.degree) + "</span></td>" +
            '<td class="th-year">' + th.year + "</td>" +
            '<td><span class="badge-cat badge-' + th.category + '">' + t("cat." + th.category) + "</span></td>" +
          "</tr>"
        );
      }).join("");
    }
    byId("thesesTable")._draw = draw;
    draw();
  };

  /* ---- Teaching ---- */
  RENDERERS.teaching = function () {
    const ug = byId("ugCourses");
    const grad = byId("gradCourses");
    if (ug) ug.innerHTML = SITE_DATA.teaching.undergraduate.map(courseItem).join("");
    if (grad) grad.innerHTML = SITE_DATA.teaching.graduate.map(courseItem).join("");
    observeReveal();
    function courseItem(c) { return '<li class="course-item reveal">' + esc(L(c)) + "</li>"; }
  };

  /* ---- Contact ---- */
  RENDERERS.contact = function () {
    const info = byId("contactInfo");
    if (info) {
      const p = SITE_DATA.profile;
      info.innerHTML =
        contactRow("phone", t("contact.phone"), p.phone, "tel:" + p.phone, true) +
        contactRow("email", t("contact.email"), p.email, "mailto:" + p.email, false) +
        contactRow("loc", t("contact.location"), L(p.location), null, false);
    }
    function contactRow(icon, label, value, href, ltr) {
      const v = href ? '<a href="' + href + '"' + (ltr ? ' dir="ltr"' : "") + ">" + esc(value) + "</a>"
                     : "<span>" + esc(value) + "</span>";
      return (
        '<div class="contact-row reveal">' +
          '<span class="contact-ic contact-ic-' + icon + '" aria-hidden="true"></span>' +
          '<div><span class="contact-label">' + esc(label) + "</span>" + v + "</div>" +
        "</div>"
      );
    }
    observeReveal();
    wireContactForm();
  };

  function wireContactForm() {
    const form = byId("contactForm");
    if (!form || form.dataset.wired) return;
    form.dataset.wired = "1";
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = byId("cfName").value.trim();
      const email = byId("cfEmail").value.trim();
      const subject = byId("cfSubject").value.trim();
      const message = byId("cfMessage").value.trim();
      const note = byId("cfStatus");
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !validEmail || !subject || !message) {
        note.textContent = t("contact.form.invalid");
        note.className = "form-status is-error";
        return;
      }
      // TODO: connect form backend. Frontend-only fallback → mailto.
      const body = encodeURIComponent(message + "\n\n— " + name + " <" + email + ">");
      window.location.href = "mailto:" + SITE_DATA.profile.email +
        "?subject=" + encodeURIComponent(subject) + "&body=" + body;
      note.textContent = t("contact.form.success");
      note.className = "form-status is-success";
      form.reset();
    });
  }

  /* ================================================================
     COUNTERS
     ================================================================ */
  function setupCounters() {
    const nums = document.querySelectorAll(".stat-num");
    if (!nums.length || !("IntersectionObserver" in window)) {
      nums.forEach(function (n) { n.textContent = n.dataset.target + (n.dataset.suffix || ""); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        animateCount(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  }
  function animateCount(node) {
    const target = parseInt(node.dataset.target, 10) || 0;
    const suffix = node.dataset.suffix || "";
    const dur = 1400;
    let start = null;
    function step(ts) {
      if (start === null) start = ts;
      const prog = Math.min((ts - start) / dur, 1);
      const eased = 1 - Math.pow(1 - prog, 3);
      node.textContent = Math.round(eased * target) + suffix;
      if (prog < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ================================================================
     SCROLL REVEAL
     ================================================================ */
  let revealObserver = null;
  function observeReveal() {
    const items = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            revealObserver.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    items.forEach(function (i) { revealObserver.observe(i); });
  }

  /* ================================================================
     INTERACTIONS (sticky nav, back-to-top, wiring)
     ================================================================ */
  function wireGlobal() {
    // language + theme toggles (delegated, survive header rebuild)
    document.addEventListener("click", function (e) {
      const lang = e.target.closest(".lang-toggle");
      if (lang) { toggleLanguage(); return; }
      const theme = e.target.closest(".theme-toggle");
      if (theme) { toggleTheme(); return; }
      const top = e.target.closest("#backToTop");
      if (top) { window.scrollTo({ top: 0, behavior: "smooth" }); }
    });

    // search / filter inputs (delegated)
    document.addEventListener("input", function (e) {
      if (e.target.id === "pubSearch") { const l = byId("pubList"); if (l && l._draw) l._draw(); }
      if (e.target.id === "bookSearch") { const g = byId("booksGrid"); if (g && g._draw) g._draw(); }
      if (e.target.id === "thesesSearch") {
        const tab = byId("thesesTable"); tab._state.q = e.target.value.trim().toLowerCase();
        if (tab._draw) tab._draw();
      }
    });
    document.addEventListener("change", function (e) {
      if (e.target.id === "pubYear") { const l = byId("pubList"); if (l && l._draw) l._draw(); }
      if (e.target.id === "thesesDegree") {
        const tab = byId("thesesTable"); tab._state.deg = e.target.value; if (tab._draw) tab._draw();
      }
      if (e.target.id === "thesesSort") {
        const tab = byId("thesesTable"); tab._state.sort = e.target.value; if (tab._draw) tab._draw();
      }
    });

    // theses category tabs (delegated)
    document.addEventListener("click", function (e) {
      const tab = e.target.closest(".filter-tab");
      if (!tab) return;
      const table = byId("thesesTable");
      table.querySelectorAll(".filter-tab").forEach(function (b) {
        b.classList.remove("active"); b.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active"); tab.setAttribute("aria-selected", "true");
      table._state.cat = tab.dataset.cat;
      if (table._draw) table._draw();
    });

    // sticky condensed navbar
    let lastY = 0;
    window.addEventListener("scroll", function () {
      const y = window.scrollY;
      const nav = document.querySelector(".site-nav");
      const btt = byId("backToTop");
      if (nav) nav.classList.toggle("is-stuck", y > 20);
      if (btt) btt.classList.toggle("show", y > 500);
      lastY = y;
    }, { passive: true });
  }

  /* ================================================================
     BOOT
     ================================================================ */
  function boot() {
    applyTheme();

    const headerHost = byId("site-header");
    if (headerHost) headerHost.innerHTML = buildHeader();
    const footerHost = byId("site-footer");
    if (footerHost) footerHost.innerHTML = buildFooter();

    // back-to-top button
    const btt = el('<button id="backToTop" class="back-to-top" type="button" data-i18n-attr="aria-label|backToTop" title="Top">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>');
    document.body.appendChild(btt);

    // keep hamburger aria-expanded in sync with the drawer + close on link tap
    const drawer = byId("navDrawer");
    const burger = document.querySelector(".nav-burger");
    if (drawer && burger) {
      drawer.addEventListener("show.bs.offcanvas", function () { burger.setAttribute("aria-expanded", "true"); });
      drawer.addEventListener("hide.bs.offcanvas", function () { burger.setAttribute("aria-expanded", "false"); });
      drawer.querySelectorAll(".drawer-menu .nav-link").forEach(function (lnk) {
        lnk.addEventListener("click", function () {
          if (window.bootstrap && window.bootstrap.Offcanvas) {
            const inst = window.bootstrap.Offcanvas.getInstance(drawer);
            if (inst) inst.hide();
          }
        });
      });
    }

    wireGlobal();
    applyLanguage();      // sets dir/lang, translates, renders page
    observeReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
