(function () {
  var MARK = '<svg viewBox="0 0 120 120" aria-hidden="true"><polygon fill="var(--logo-a)" points="8,56 60,10 112,56 98,56 60,22 22,56"/><polygon fill="var(--logo-b)" points="30,64 44,64 60,92 76,64 90,64 60,108"/><rect fill="var(--logo-c)" x="54" y="36" width="12" height="6" rx="3"/></svg>';
  var S = window.SITE, D = window.I18N;
  var page = document.body.dataset.page || "home";
  var lang = "en", hooks = [];
  try { lang = sessionStorage.getItem("lang") || ""; } catch (e) {}
  var hadChoice = lang === "en" || lang === "es";
  if (!hadChoice) {
    lang = (navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  }
  var t = function (k) { return (D[lang] && D[lang][k]) || D.en[k] || k; };
  var L = function (o) { return o ? (o[lang] || o.en || "") : ""; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  window.SiteApp = { t: t, L: L, esc: esc, onLang: function (f) { hooks.push(f); f(); }, get lang() { return lang; } };

  var pages = [["home", "index.html"], ["about", "about.html"], ["services", "services.html"],
    ["work", "gallery.html"], ["contact", "contact.html"]];

  /* ---------- header / footer ---------- */
  function langSwitch(cls) {
    return '<div class="langsw ' + (cls || "") + '" role="group" data-i18n-aria="lang.label">' +
      '<button type="button" data-setlang="en" lang="en">EN</button>' +
      '<button type="button" data-setlang="es" lang="es">ES</button></div>';
  }
  function logo() {
    return '<a class="logo" href="index.html">' + MARK +
      '<span class="logo-text">' + esc(S.name) + '</span></a>';
  }
  var hdr = $("#site-header");
  if (hdr) {
    hdr.innerHTML = '<a class="skip" href="#main" data-i18n="skip"></a><div class="wrap bar">' + logo() +
      '<button class="burger" aria-expanded="false" aria-controls="nav" data-i18n-aria="nav.menu"><span></span><span></span><span></span></button>' +
      '<nav id="nav" class="nav">' + pages.map(function (p) {
        return '<a href="' + p[1] + '"' + (p[0] === page ? ' aria-current="page"' : "") + ' data-i18n="nav.' + p[0] + '"></a>';
      }).join("") + langSwitch("in-nav") +
      '<a class="btn btn-accent btn-sm" href="contact.html#quote" data-i18n="nav.quote"></a></nav></div>';
    $(".burger", hdr).addEventListener("click", function () {
      var o = $("#nav").classList.toggle("open"); this.setAttribute("aria-expanded", o);
    });
  }
  var ftr = $("#site-footer");
  if (ftr) {
    var soc = Object.keys(S.social).filter(function (k) { return S.social[k]; }).map(function (k) {
      return '<a href="' + esc(S.social[k]) + '" target="_blank" rel="noopener">' + k.charAt(0).toUpperCase() + k.slice(1) + '</a>'; }).join(" · ");
    ftr.innerHTML = '<div class="wrap foot-grid"><div>' + logo() +
      '<p data-i18n="foot.desc"></p>' + (soc ? '<p class="soc">' + soc + '</p>' : "") + langSwitch() + '</div>' +
      '<div><h3 data-i18n="foot.links"></h3><ul>' + pages.map(function (p) {
        return '<li><a href="' + p[1] + '" data-i18n="nav.' + p[0] + '"></a></li>'; }).join("") + '</ul></div>' +
      '<div><h3 data-i18n="foot.contact"></h3><ul><li><a class="tel" href="tel:' + esc(S.phoneRaw) + '">' + esc(S.phone) + '</a></li>' +
      '<li><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></li></ul>' +
      '<h3 data-i18n="foot.area"></h3><p class="area"></p></div></div>' +
      '<div class="wrap copy">© ' + new Date().getFullYear() + ' ' + esc(S.name) + '. <span data-i18n="foot.rights"></span></div>';
  }
  /* floating call button on phones */
  var fab = document.createElement("a");
  fab.className = "fab"; fab.href = "tel:" + S.phoneRaw; fab.innerHTML = '📞 <span data-i18n="btn.call"></span>';
  document.body.appendChild(fab);

  /* ---------- welcome screen ---------- */
  var ov;
  function showWelcome() {
    ov = document.createElement("div");
    ov.className = "welcome"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "wt");
    ov.innerHTML = '<div class="welcome-card">' + MARK + '' +
      '<p class="welcome-name">' + esc(S.name) + '</p><h2 id="wt">' + D.en["welcome.title"] + '</h2><p>' + D.en["welcome.sub"] + '</p>' +
      '<div class="welcome-btns"><button class="btn btn-accent" data-pick="en" lang="en">English</button>' +
      '<button class="btn btn-olive" data-pick="es" lang="es">Español</button></div></div>';
    document.body.appendChild(ov); document.body.classList.add("noscroll");
    $("button", ov).focus();
    ov.addEventListener("click", function (e) {
      var b = e.target.closest("[data-pick]"); if (!b) return;
      setLang(b.dataset.pick);
      ov.classList.add("out"); document.body.classList.remove("noscroll");
      setTimeout(function () { ov.remove(); }, 400);
    });
  }

  /* ---------- translation ---------- */
  function apply() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    $$("[data-setlang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.setlang === lang); });
    $$(".area").forEach(function (el) { el.textContent = L(S.area); });
    $$("a.tel").forEach(function (a) { a.textContent = S.phone; });
    var mt = D[lang]["meta." + page + ".title"], md = D[lang]["meta." + page + ".desc"];
    if (mt) document.title = mt + " | " + S.name;
    var d = $('meta[name="description"]'); if (d && md) d.content = md;
    hooks.forEach(function (f) { f(); });
  }
  function setLang(l) {
    lang = l; try { sessionStorage.setItem("lang", l); } catch (e) {}
    apply();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-setlang]"); if (b) setLang(b.dataset.setlang);
    if (e.target.closest("#nav a")) { $("#nav").classList.remove("open"); var bg = $(".burger"); if (bg) bg.setAttribute("aria-expanded", "false"); }
  });
  window.SiteApp.setLang = setLang;

  /* ---------- shared renderers ---------- */
  function ph(label) { return '<div class="ph" role="img" aria-label="' + esc(label) + '"><span>' + esc(label) + '</span></div>'; }
  function img(src, alt, label) {
    return src ? '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy">' : ph(label);
  }
  window.SiteApp.img = img;

  // services
  var sv = $("[data-render=services]");
  if (sv) {
    var limit = parseInt(sv.dataset.limit || "0", 10);
    window.SiteApp.onLang(function () {
      var list = window.SERVICES.slice(0, limit || undefined);
      sv.innerHTML = list.map(function (s) {
        return '<article class="card svc" id="svc-' + esc(s.id) + '"><div class="svc-img">' +
          (s.photo ? img(s.photo, L(s.name)) : '<div class="ph ph-icon"><span aria-hidden="true">' + s.icon + '</span></div>') + '</div>' +
          '<div class="card-body"><h3>' + esc(L(s.name)) + '</h3><p>' + esc(L(s.desc)) + '</p>' +
          '<a class="link" href="contact.html?service=' + esc(s.id) + '#quote">' + esc(t("btn.inquire")) + ' →</a></div></article>';
      }).join("");
    });
  }

  // gallery
  var gl = $("[data-render=gallery]");
  if (gl) {
    var featured = gl.dataset.limit ? parseInt(gl.dataset.limit, 10) : 0, filter = "all";
    var bar = $("#filters");
    function card(p, i) {
      var a = L(p.title);
      var media;
      if (p.before && p.after) {
        media = '<div class="ba" style="--pos:50%"><div class="ba-l">' + img(p.after, a) + '</div><div class="ba-r">' + img(p.before, a) + '</div>' +
          '<span class="ba-tag l">' + esc(t("work.before")) + '</span><span class="ba-tag r">' + esc(t("work.after")) + '</span><div class="ba-bar"></div>' +
          '<input type="range" min="0" max="100" value="50" aria-label="' + esc(t("work.slide")) + '"></div>';
      } else if (p.beforeAfter && !p.photo) {
        media = '<div class="ba" style="--pos:50%"><div class="ba-l">' + ph(t("work.after")) + '</div><div class="ba-r">' + ph(t("work.before")) + '</div>' +
          '<span class="ba-tag l">' + esc(t("work.before")) + '</span><span class="ba-tag r">' + esc(t("work.after")) + '</span><div class="ba-bar"></div>' +
          '<input type="range" min="0" max="100" value="50" aria-label="' + esc(t("work.slide")) + '"></div>';
      } else {
        media = '<button class="zoom" data-i="' + i + '" aria-label="' + esc(a) + '">' + img(p.photo, a, t("ph.photo")) + '</button>';
      }
      var meta = [L(p.type), L(p.work), p.location].filter(Boolean).join(" · ");
      return '<article class="card proj">' + media + '<div class="card-body"><h3>' + esc(a) + (p.sample ? ' <span class="tag">' + esc(t("work.sample")) + '</span>' : "") +
        '</h3><p>' + esc(L(p.desc)) + '</p><p class="meta">' + esc(meta) + '</p></div></article>';
    }
    var shown = [];
    // Phones only: project cards fade in as they scroll into view (desktop is unchanged).
    var fadeIO = null;
    function fadeCards() {
      var phone = window.matchMedia && window.matchMedia("(max-width: 860px)").matches;
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (fadeIO) { fadeIO.disconnect(); fadeIO = null; }
      if (!phone || calm || !("IntersectionObserver" in window)) return;
      var cards = $$(".proj", gl);
      fadeIO = new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (x.isIntersecting) { x.target.classList.add("fade-in"); fadeIO.unobserve(x.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      cards.forEach(function (c) { c.classList.add("fade-ready"); fadeIO.observe(c); });
    }
    window.SiteApp.onLang(function () {
      if (bar) {
        var cats = ["all"]; window.PROJECTS.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
        bar.innerHTML = cats.map(function (c) {
          return '<button type="button" data-cat="' + c + '" aria-pressed="' + (c === filter) + '">' + esc(t("cat." + c)) + '</button>'; }).join("");
      }
      shown = window.PROJECTS.filter(function (p) { return filter === "all" || p.category === filter; }).slice(0, featured || undefined);
      gl.innerHTML = shown.map(card).join("") || '<p>' + esc(t("work.empty")) + '</p>';
      fadeCards();
    });
    if (bar) bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]"); if (!b) return; filter = b.dataset.cat;
      window.SiteApp.setLang(lang);
    });
    gl.addEventListener("input", function (e) {
      if (e.target.type === "range") e.target.closest(".ba").style.setProperty("--pos", e.target.value + "%");
    });
    // lightbox
    gl.addEventListener("click", function (e) {
      var z = e.target.closest(".zoom"); if (!z) return;
      var p = shown[+z.dataset.i]; if (!p || !p.photo) return;
      var lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
      lb.innerHTML = '<button aria-label="' + esc(t("work.close")) + '">×</button><img src="' + esc(p.photo) + '" alt="' + esc(L(p.title)) + '">';
      lb.addEventListener("click", function () { lb.remove(); });
      document.addEventListener("keydown", function k(ev) { if (ev.key === "Escape") { lb.remove(); document.removeEventListener("keydown", k); } });
      document.body.appendChild(lb); $("button", lb).focus();
    });
  }

  // contact form
  var form = $("#quote-form");
  if (form) {
    var sel = $("select[name=service]", form), msg = $("#form-msg");
    window.SiteApp.onLang(function () {
      var cur = sel.value;
      sel.innerHTML = '<option value="">' + esc(t("form.choose")) + '</option>' + window.SERVICES.map(function (s) {
        return '<option value="' + esc(s.id) + '">' + esc(L(s.name)) + '</option>'; }).join("");
      sel.value = cur || (new URLSearchParams(location.search).get("service") || "");
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var btn = $("button[type=submit]", form), fd = new FormData(form);
      var svc = window.SERVICES.filter(function (s) { return s.id === fd.get("service"); })[0];
      fd.set("service", svc ? svc.name.en : "");
      function say(k, ok) { msg.textContent = t(k); msg.className = "form-msg " + (ok ? "ok" : "bad"); msg.focus(); }
      if (S.formEndpoint) {
        btn.disabled = true; msg.textContent = t("form.sending");
        fetch(S.formEndpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw 0; form.reset(); say("form.ok", true); })
          .catch(function () { say("form.err", false); })
          .then(function () { btn.disabled = false; });
      } else {
        var body = ["name", "phone", "email", "language", "contact_method"].map(function (k) { return k + ": " + (fd.get(k) || ""); })
          .concat(["service: " + fd.get("service"), "", fd.get("message")]).join("\n");
        location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Quote request – " + fd.get("name")) + "&body=" + encodeURIComponent(body);
        say("form.mailto", true);
      }
    });
  }

  // contact details block
  var ci = $("[data-render=contact-details]");
  if (ci) {
    window.SiteApp.onLang(function () {
      var soc = Object.keys(S.social).filter(function (k) { return S.social[k]; }).map(function (k) {
        return '<a href="' + esc(S.social[k]) + '" target="_blank" rel="noopener">' + k.charAt(0).toUpperCase() + k.slice(1) + '</a>'; }).join(" · ");
      ci.innerHTML = '<h3>' + esc(t("contact.phone")) + '</h3><p><a class="big-link" href="tel:' + esc(S.phoneRaw) + '">' + esc(S.phone) + '</a></p>' +
        '<h3>' + esc(t("contact.email")) + '</h3><p><a class="big-link" href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></p>' +
        (S.hours.length ? '<h3>' + esc(t("contact.hours")) + '</h3><p>' + S.hours.map(function (h) { return esc(L(h)); }).join("<br>") + '</p>' : "") +
        '<h3>' + esc(t("contact.area")) + '</h3><p>' + esc(L(S.area)) + '<br>' + S.communities.map(esc).join(" · ") + '</p>' +
        (soc ? '<h3>' + esc(t("contact.follow")) + '</h3><p>' + soc + '</p>' : "");
    });
  }

  // review links
  var rl = $("[data-render=review-links]");
  if (rl && S.reviewLinks.length) {
    rl.innerHTML = S.reviewLinks.map(function (r) { return '<a class="btn btn-ghost" target="_blank" rel="noopener" href="' + esc(r.url) + '">' + esc(r.label) + '</a>'; }).join(" ");
  }

  // local SEO structured data
  var ld = { "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", name: S.name, telephone: S.phone, email: S.email,
    areaServed: S.communities, availableLanguage: ["English", "Spanish"] };
  if (S.url) ld.url = S.url;
  if (S.address) ld.address = { "@type": "PostalAddress", streetAddress: S.address, addressLocality: S.city, addressRegion: S.state };
  var sc = document.createElement("script"); sc.type = "application/ld+json"; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);

  // scroll reveal
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); }

  // Always fetch fresh copies of other pages: tag internal page links with this build's version
  // so a browser can't reuse an old saved copy of about.html, services.html, etc.
  (function () {
    var me = document.currentScript || $("script[src*='site.js']");
    var m = me && /[?&]v=(\w+)/.exec(me.getAttribute("src") || "");
    if (!m) return;
    var ver = m[1];
    function tag() {
      $$("a[href]").forEach(function (a) {
        var h = a.getAttribute("href");
        if (!/^[\w-]+\.html(\?[^#]*)?(#.*)?$/.test(h) || /[?&]b=/.test(h)) return;
        var hash = "", i = h.indexOf("#");
        if (i > -1) { hash = h.slice(i); h = h.slice(0, i); }
        a.setAttribute("href", h + (h.indexOf("?") > -1 ? "&" : "?") + "b=" + ver + hash);
      });
    }
    tag();
    if ("MutationObserver" in window) new MutationObserver(tag).observe(document.body, { childList: true, subtree: true });
  })();

  $$("[data-tel]").forEach(function (a) { a.href = "tel:" + S.phoneRaw; });
  apply();
  if (!hadChoice) showWelcome();
})();
