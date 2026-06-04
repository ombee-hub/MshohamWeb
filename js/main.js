/* Miriam Shoham LTD — site interactions + shared header/footer injection */
(function () {
  "use strict";

  var root = document.documentElement;
  var page = document.body.getAttribute("data-page") || "";

  /* ---------- Navigation (grouped) ---------- */
  var PAGES = {
    mango:        { href: "mango.html",        en: "Mango",            he: "מנגו",        icon: "images/cat-mango.png" },
    pomegranate:  { href: "pomegranate.html",  en: "Pomegranate",      he: "רימון",       icon: "images/cat-pomegranate.png" },
    orri:         { href: "orri.html",         en: "Orri Mandarin",    he: "אורי מנדרין", icon: "images/cat-orri.png" },
    lychee:       { href: "lychee.html",       en: "Lychee",           he: "ליצ'י",       icon: "images/cat-lychee.png" },
    about:        { href: "about.html",        en: "About Us",         he: "אודותינו" },
    standards:    { href: "standards.html",    en: "Vision & Standards", he: "חזון ותקנים" },
    availability: { href: "availability.html", en: "Availability",     he: "לוח זמינות" },
    contact:      { href: "contact.html",      en: "Contact",          he: "יצירת קשר" }
  };

  var NAV = [
    { type: "group", en: "Our Fruits", he: "הפירות שלנו", items: ["mango", "pomegranate", "orri", "lychee"] },
    { type: "group", en: "About",      he: "אודות",       items: ["about", "standards", "availability"] },
    { type: "link",  id: "contact" }
  ];

  function bi(en, he) {
    return '<span data-en>' + en + '</span><span data-he>' + he + '</span>';
  }

  /* ---------- Header ---------- */
  function buildHeader() {
    var navHtml = NAV.map(function (n) {
      if (n.type === "link") {
        var p = PAGES[n.id];
        var active = n.id === page ? " active" : "";
        return '<li class="nav-cta-li"><a class="nav-cta' + active + '" href="' + p.href + '">' + bi(p.en, p.he) + '</a></li>';
      }
      var childActive = n.items.indexOf(page) !== -1;
      var sub = n.items.map(function (id) {
        var p = PAGES[id];
        var a = id === page ? " active" : "";
        var ic = p.icon ? '<img class="sub-ico" src="' + p.icon + '" alt="">' : '';
        return '<li><a class="' + a.trim() + '" href="' + p.href + '"><span class="sub-name">' + bi(p.en, p.he) + '</span>' + ic + '</a></li>';
      }).join("");
      return '<li class="has-dropdown' + (childActive ? " active" : "") + '">' +
               '<button class="nav-top" aria-expanded="false">' + bi(n.en, n.he) +
                 '<svg class="caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>' +
               '</button>' +
               '<ul class="dropdown">' + sub + '</ul>' +
             '</li>';
    }).join("");

    return '' +
    '<div class="container nav">' +
      '<a class="brand" href="index.html" aria-label="Miriam Shoham LTD — Home">' +
        '<img src="images/miriamshoam-logo.png" alt="Miriam Shoham LTD logo">' +
      '</a>' +
      '<button class="nav-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '<ul class="nav-links">' +
        '<li class="drawer-head">' +
          '<img class="drawer-logo" src="images/miriamshoam-logo.png" alt="Miriam Shoham">' +
          '<button class="nav-close" aria-label="Close menu">&times;</button>' +
        '</li>' +
        navHtml +
        '<li class="drawer-lang">' +
          '<span class="drawer-lang-label">' + bi("Language", "שפה") + '</span>' +
          '<button data-lang-btn="he">עברית</button>' +
          '<button data-lang-btn="en">English</button>' +
        '</li>' +
      '</ul>' +
      '<div class="nav-tools">' +
        '<div class="lang-switch">' +
          '<button class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Select language">' +
            '<svg class="globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3z"/></svg>' +
            '<span class="lang-cur" data-lang-cur></span>' +
            '<svg class="caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>' +
          '</button>' +
          '<ul class="lang-menu">' +
            '<li><button data-lang-btn="he">עברית</button></li>' +
            '<li><button data-lang-btn="en">English</button></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    return '' +
    '<div class="container">' +
      '<h2 class="footer-sitemap-title" id="sitemap">' + bi("Site Map", "מפת האתר") + '</h2>' +
      '<div class="footer-grid">' +
        '<div>' +
          '<a class="brand" href="index.html" style="margin-bottom:1rem;display:inline-block">' +
            '<img src="images/miriamshoam-logo.png" alt="Miriam Shoham LTD" style="height:54px;filter:brightness(0) invert(1)">' +
          '</a>' +
          '<p style="color:#9aa790;max-width:34ch;font-size:.92rem">' +
            bi("Premium fresh fruit exporter from the Sea of Galilee region, Israel — with full traceability and rigorous quality control.",
               "יצואנית פירות טריים מובחרים מאזור הכינרת, ישראל — עם עקיבות מלאה ובקרת איכות קפדנית.") +
          '</p>' +
        '</div>' +
        '<div><h4>' + bi("Our Fruit", "הפירות שלנו") + '</h4><ul>' +
          '<li><a href="mango.html">' + bi("Mango", "מנגו") + '</a></li>' +
          '<li><a href="pomegranate.html">' + bi("Pomegranate", "רימון") + '</a></li>' +
          '<li><a href="orri.html">' + bi("Orri Mandarin", "אורי מנדרין") + '</a></li>' +
          '<li><a href="lychee.html">' + bi("Lychee", "ליצ'י") + '</a></li>' +
        '</ul></div>' +
        '<div><h4>' + bi("Company", "החברה") + '</h4><ul>' +
          '<li><a href="about.html">' + bi("About Us", "אודותינו") + '</a></li>' +
          '<li><a href="standards.html">' + bi("Vision & Standards", "חזון ותקנים") + '</a></li>' +
          '<li><a href="availability.html">' + bi("Availability", "לוח זמינות") + '</a></li>' +
          '<li><a href="contact.html">' + bi("Contact", "יצירת קשר") + '</a></li>' +
        '</ul></div>' +
        '<div><h4>' + bi("Get in touch", "יצירת קשר") + '</h4><ul>' +
          '<li><a href="mailto:sales@mshoham.com">sales@mshoham.com</a></li>' +
          '<li><a href="tel:+97246737350">04-673-7350</a></li>' +
          '<li><a href="https://api.whatsapp.com/send?phone=972546664344">054-666-4344</a></li>' +
          '<li>' + bi("Sea of Galilee, Israel", "אזור הכינרת, ישראל") + '</li>' +
        '</ul></div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<span>© <span data-year>2025</span> ' + bi("All rights reserved to Miriam Shoham LTD", "כל הזכויות שמורות ל-Miriam Shoham LTD") + '</span>' +
        '<span class="footer-legal">' +
          '<a href="accessibility.html">' + bi("Accessibility Statement", "הצהרת נגישות") + '</a>' +
          '<a href="privacy.html">' + bi("Privacy Policy", "מדיניות פרטיות") + '</a>' +
          '<a class="ombee-credit" href="https://ombee.co.il" target="_blank" rel="noopener">' +
            '<span>' + bi("Design & development by", "עיצוב ובנייה ע״י") + '</span>' +
            '<img src="images/ombee-Logo.png" alt="OMBee — Graphic Design & UI/UX">' +
          '</a>' +
        '</span>' +
      '</div>' +
    '</div>';
  }

  var headerEl = document.querySelector(".site-header");
  if (headerEl) headerEl.innerHTML = buildHeader();
  var footerEl = document.querySelector(".footer");
  if (footerEl) footerEl.innerHTML = buildFooter();

  /* ---------- Language ---------- */
  var STORAGE_KEY = "mshoham-lang";

  function applyLang(lang) {
    lang = lang === "he" ? "he" : "en";
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "he" ? "rtl" : "ltr");
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      var on = b.getAttribute("data-lang-btn") === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    document.querySelectorAll("[data-lang-cur]").forEach(function (el) {
      el.textContent = lang === "he" ? "עברית" : "English";
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.getAttribute("content");
  }

  var saved = "en";
  try { saved = localStorage.getItem(STORAGE_KEY) || "en"; } catch (e) {}
  applyLang(saved);

  document.addEventListener("click", function (e) {
    var sw = document.querySelector(".lang-switch");
    var trigger = e.target.closest(".lang-btn");
    if (trigger && sw) {
      var willOpen = !sw.classList.contains("open");
      sw.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen);
      return;
    }
    var pick = e.target.closest("[data-lang-btn]");
    if (pick) {
      applyLang(pick.getAttribute("data-lang-btn"));
      if (sw) sw.classList.remove("open");
      return;
    }
    if (sw && !e.target.closest(".lang-switch")) sw.classList.remove("open");
  });

  /* ---------- Mobile nav (side drawer) + dropdowns ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    var backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    document.body.appendChild(backdrop);

    function setMenu(open) {
      links.classList.toggle("open", open);
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open);
      backdrop.classList.toggle("show", open);
      document.body.classList.toggle("nav-locked", open);
    }

    toggle.addEventListener("click", function () {
      setMenu(!links.classList.contains("open"));
    });
    backdrop.addEventListener("click", function () { setMenu(false); });

    links.addEventListener("click", function (e) {
      if (e.target.closest(".nav-close")) { setMenu(false); return; }
      var top = e.target.closest(".nav-top");
      if (top) {
        var li = top.parentNode;
        var willOpen = !li.classList.contains("open");
        li.classList.toggle("open", willOpen);
        top.setAttribute("aria-expanded", willOpen);
        return;
      }
      if (e.target.closest("[data-lang-btn]")) { setMenu(false); return; }
      if (e.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Contact form ---------- */
  var form = document.querySelector("#contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var subject = encodeURIComponent("Website enquiry from " + (f.name.value || ""));
      var body = encodeURIComponent(
        "Name: " + (f.name.value || "") + "\n" +
        "Email: " + (f.email.value || "") + "\n" +
        "Company: " + (f.company.value || "") + "\n\n" +
        (f.message.value || "")
      );
      window.location.href = "mailto:sales@mshoham.com?subject=" + subject + "&body=" + body;
      var ok = form.querySelector(".form-ok");
      if (ok) ok.style.display = "block";
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (y) {
    y.textContent = new Date().getFullYear();
  });

  /* ---------- Accessibility widget ---------- */
  (function () {
    var KEY = "mshoham-a11y";
    var TOGGLES = [
      { k: "font",       en: "Bigger text",     he: "הגדלת טקסט",   step: true,
        svg: '<svg viewBox="0 0 24 24"><text x="1" y="19" font-size="19" font-weight="800" fill="currentColor">A</text><text x="14" y="19" font-size="11" font-weight="800" fill="currentColor">A</text></svg>' },
      { k: "invert",     en: "Invert colors",   he: "היפוך צבעים",
        svg: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>' },
      { k: "grayscale",  en: "Grayscale",       he: "גווני אפור",
        svg: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" opacity=".45"/></svg>' },
      { k: "links",      en: "Highlight links", he: "הדגשת קישורים",
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 12h6M8.5 8H7a4 4 0 0 0 0 8h1.5M15.5 8H17a4 4 0 0 1 0 8h-1.5"/></svg>' },
      { k: "titles",     en: "Highlight titles", he: "הדגשת כותרות",
        svg: '<svg viewBox="0 0 24 24"><text x="2" y="18" font-size="16" font-weight="800" fill="currentColor">H</text></svg>' },
      { k: "spacing",    en: "Text spacing",    he: "ריווח טקסט",
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18M3 17h18M7 11l-3 1 3 1M17 11l3 1-3 1"/></svg>' },
      { k: "lineheight", en: "Line height",     he: "גובה שורה",
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6h11M10 12h11M10 18h11M4 4v16M2 6l2-2 2 2M2 18l2 2 2-2"/></svg>' },
      { k: "align",      en: "Text align",      he: "יישור טקסט",   step: true,
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M4 18h16"/></svg>' },
      { k: "readable",   en: "Readable font",   he: "פונט קריא",
        svg: '<svg viewBox="0 0 24 24"><text x="2" y="18" font-size="15" font-weight="700" fill="currentColor">Aa</text></svg>' },
      { k: "dyslexia",   en: "Dyslexia font",   he: "תמיכה בדיסלקציה",
        svg: '<svg viewBox="0 0 24 24"><text x="3" y="18" font-size="16" font-weight="800" font-style="italic" fill="currentColor">Df</text></svg>' },
      { k: "cursor",     en: "Big cursor",      he: "סמן גדול",
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l15 9-6.5 1.3L10 20z"/></svg>' },
      { k: "noanim",     en: "Stop animations", he: "עצירת הנפשות",
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>' },
      { k: "noimg",      en: "Hide images",     he: "הסתרת תמונות",
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="8.5" cy="9.5" r="1.4" fill="currentColor"/></svg>' }
    ];

    var rootEl = document.documentElement;
    var state = {};
    try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

    function apply() {
      TOGGLES.forEach(function (t) {
        if (t.step) return;
        rootEl.classList.toggle("a11y-" + t.k, !!state[t.k]);
      });
      rootEl.classList.remove("a11y-text-1", "a11y-text-2", "a11y-align-1", "a11y-align-2");
      if (state.font === 1) rootEl.classList.add("a11y-text-1");
      else if (state.font === 2) rootEl.classList.add("a11y-text-2");
      if (state.align === 1) rootEl.classList.add("a11y-align-1");
      else if (state.align === 2) rootEl.classList.add("a11y-align-2");
      document.querySelectorAll("[data-a11y]").forEach(function (b) {
        var k = b.getAttribute("data-a11y");
        b.classList.toggle("active", !!state[k]);
      });
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }

    function toggle(k) {
      if (k === "font" || k === "align") { state[k] = ((state[k] || 0) + 1) % 3; }
      else {
        state[k] = !state[k];
        if (k === "invert" && state.invert) state.grayscale = false;
        if (k === "grayscale" && state.grayscale) state.invert = false;
      }
      apply();
    }

    var btns = TOGGLES.map(function (t) {
      return '<button type="button" data-a11y="' + t.k + '">' + t.svg +
        '<span><span data-en>' + t.en + '</span><span data-he>' + t.he + '</span></span></button>';
    }).join("");

    var wrap = document.createElement("div");
    wrap.className = "a11y";
    wrap.innerHTML =
      '<button class="a11y-fab" aria-label="Accessibility menu / תפריט נגישות" aria-expanded="false">' +
        '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="3.9" r="2.1"/><path d="M20.5 8.2c0 .55-.5.97-1.05.88-2.2-.36-4.2-.66-5.2-.78V12l2.55 7.3c.2.57-.1 1.18-.67 1.38-.57.2-1.18-.1-1.38-.67L12 14.6l-2.05 5.6c-.2.57-.8.87-1.38.67-.57-.2-.87-.8-.67-1.38L10.45 12V8.3c-1 .12-3 .42-5.2.78-.55.1-1.05-.33-1.05-.88 0-.5.36-.92.86-1 2.5-.45 5.4-.74 6.98-.74s4.48.29 6.98.74c.5.08.86.5.86 1z"/></svg>' +
      '</button>' +
      '<div class="a11y-panel" role="dialog" aria-label="Accessibility menu">' +
        '<div class="a11y-head"><strong><span data-en>Accessibility</span><span data-he>תפריט נגישות</span></strong>' +
          '<button class="a11y-x" aria-label="Close">&times;</button></div>' +
        '<div class="a11y-grid">' + btns + '</div>' +
        '<button class="a11y-reset"><span data-en>Reset all</span><span data-he>איפוס הכל</span></button>' +
        '<div class="a11y-statement">' +
          '<a href="accessibility.html"><span data-en>Accessibility Statement</span><span data-he>הצהרת נגישות</span></a>' +
          '<a href="privacy.html"><span data-en>Privacy Policy</span><span data-he>מדיניות פרטיות</span></a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    var fab = wrap.querySelector(".a11y-fab");
    fab.addEventListener("click", function () {
      var open = wrap.classList.toggle("open");
      fab.setAttribute("aria-expanded", open);
    });
    wrap.querySelector(".a11y-x").addEventListener("click", function () { wrap.classList.remove("open"); });
    wrap.querySelector(".a11y-grid").addEventListener("click", function (e) {
      var b = e.target.closest("[data-a11y]");
      if (b) toggle(b.getAttribute("data-a11y"));
    });
    wrap.querySelector(".a11y-reset").addEventListener("click", function () {
      state = {}; apply();
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".a11y")) wrap.classList.remove("open");
    });

    apply();
  })();
})();
