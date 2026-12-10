(function () {
  "use strict";

  var D = window.PORTFOLIO;
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function external(url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""; }
  function hasLink(url) { return !!url && url !== "#"; }
  function list(a) { return Array.isArray(a) ? a : []; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function initialsOf(name) { return name.split(/[\s.\/-]+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase(); }
  function chips(tags, cls) { return list(tags).map(function (t) { return '<span class="' + (cls || "chip") + '">' + esc(t) + "</span>"; }).join(""); }
  function gradVars(g) { g = g || ["#6366f1", "#06b6d4"]; return "--g1:" + esc(g[0]) + ";--g2:" + esc(g[1]); }

  // Hide a section and every link that points to it
  function hideSection(id) {
    var s = document.getElementById(id);
    if (s) s.hidden = true;
    $$('a[href="#' + id + '"]').forEach(function (a) { (a.closest("li") || a).remove(); });
  }

  /* ---------------------------------------------------------
     Render content from data.js
     --------------------------------------------------------- */
  function render() {
    document.title = D.name + " | " + D.role;
    if (!D.firstName) D.firstName = D.name.split(" ")[0];

    $$("[data-bind]").forEach(function (el) {
      var v = D[el.getAttribute("data-bind")];
      if (v != null) el.textContent = v;
    });

    if (!D.available) $("#availBadge").style.display = "none";
    $("#contactEmail").href = "mailto:" + D.email;
    $("#year").textContent = new Date().getFullYear();
    $("#heroTitle").innerHTML = esc(D.heroTitle || D.role).replace(/\*([^*]+)\*/g, '<span class="gradient-text">$1</span>');

    // Resume button only when there is a resume; otherwise show "Get in touch"
    var resume = $("#resumeBtn");
    if (hasLink(D.resume)) { resume.href = D.resume; $("#talkBtn").remove(); }
    else resume.remove();

    $("#avatar").innerHTML = D.avatar
      ? '<img src="' + esc(D.avatar) + '" alt="' + esc(D.name) + '" />'
      : "<span>" + esc(D.initials) + "</span>";

    // Nav pills get a two-line label that rolls on hover
    $$(".nav-links a").forEach(function (a) {
      var t = esc(a.textContent);
      a.setAttribute("data-label", a.textContent);
      a.innerHTML = '<span class="pill-label"><span>' + t + '</span><span aria-hidden="true">' + t + "</span></span>";
    });

    var socials = list(D.socials).map(function (s) {
      return '<a href="' + esc(s.url) + '" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '"' +
        external(s.url) + '><i class="' + esc(s.icon) + '"></i></a>';
    }).join("");
    ["#heroSocials", "#contactSocials", "#footerSocials"].forEach(function (id) { $(id).innerHTML = socials; });

    $("#statsGrid").innerHTML = list(D.stats).map(function (s, i) {
      return '<div class="stat reveal" style="--d:' + i * 0.08 + 's">' +
        '<div class="stat-value gradient-text"><span class="count" data-to="' + Number(s.value) + '">0</span>' + esc(s.suffix) + "</div>" +
        '<div class="stat-label">' + esc(s.label) + "</div></div>";
    }).join("");

    // Tapes: words on the gradient tape, logos on the second one. Doubled for a seamless loop.
    var star = '<svg class="tape-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg>';
    function tape(items) {
      var one = '<div class="tape-item">' + items.map(function (h) { return "<span>" + h + "</span>" + star; }).join("") + "</div>";
      return one + one.replace('class="tape-item"', 'class="tape-item" aria-hidden="true"');
    }
    $("#tapeA").innerHTML = tape(list(D.tapeWords).map(esc));
    $("#tapeB").innerHTML = tape(list(D.marquee).map(function (m) { return '<i class="' + esc(m.icon) + '"></i>' + esc(m.name); }));

    $("#aboutText").innerHTML = list(D.about).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("#aboutList").innerHTML = list(D.aboutHighlights).map(function (h) {
      return '<li><i class="' + esc(h.icon) + '"></i>' + esc(h.text) + "</li>";
    }).join("");

    if (list(D.education).length) {
      $("#eduList").innerHTML = D.education.map(function (e, i) {
        return '<li class="edu-item glass reveal" style="--d:' + i * 0.08 + 's">' +
          '<div class="edu-row"><span class="edu-institute">' + esc(e.institute) + '</span><span class="edu-location"><i class="fa-solid fa-location-dot"></i> ' + esc(e.location) + "</span></div>" +
          '<div class="edu-row"><span class="edu-degree">' + esc(e.degree) + '</span><span class="edu-year">' + esc(e.year) + "</span></div></li>";
      }).join("");
    } else $("#education").remove();

    $("#skillGroups").innerHTML = list(D.skillGroups).map(function (g) {
      return '<div class="skill-cat reveal"><h3 class="cat-title">' + esc(g.title) + '</h3><div class="skill-grid">' +
        list(g.skills).map(function (s) {
          if (typeof s === "string") s = { name: s };
          var icon = s.icon ? '<span class="skill-icon"><i class="' + esc(s.icon) + '"></i></span>'
            : '<span class="skill-icon txt">' + esc(initialsOf(s.name)) + "</span>";
          return '<div class="skill-tile">' + icon + '<span class="skill-name">' + esc(s.name) + "</span>" +
            '<span class="corner tl-h"></span><span class="corner tl-v"></span><span class="corner br-h"></span><span class="corner br-v"></span></div>';
        }).join("") + "</div></div>";
    }).join("");

    $("#logoGrid").innerHTML = list(D.marquee).map(function (m) {
      return '<div class="logo-cell"><i class="' + esc(m.icon) + '"></i><span>' + esc(m.name) + "</span></div>";
    }).join("");

    $("#servicesGrid").innerHTML = list(D.services).map(function (s, i) {
      return '<div class="service glass spot reveal" style="--d:' + (i % 3) * 0.08 + 's">' +
        '<div class="service-icon"><i class="' + esc(s.icon) + '"></i></div>' +
        "<h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div>";
    }).join("");

    $("#tlList").innerHTML = list(D.experience).map(function (e, i) {
      var pts = list(e.points);
      return '<li class="tl-item"><div class="tl-side"><span class="tl-dot"></span><span class="tl-period">' + esc(e.period) + "</span></div>" +
        '<div class="tl-card glass spot reveal"><span class="tl-period-sm">' + esc(e.period) + "</span>" +
        '<div class="tl-top"><h3>' + esc(e.role) + '</h3><div class="tl-company">' + esc(e.company) + "</div></div>" +
        "<ul>" + pts.map(function (p, j) { return "<li" + (j > 1 ? ' class="extra"' : "") + ">" + esc(p) + "</li>"; }).join("") + "</ul>" +
        (pts.length > 2 ? '<button class="tl-toggle" type="button" aria-expanded="false">Show more <i class="fa-solid fa-chevron-down"></i></button>' : "") +
        '<div class="chips">' + chips(e.tags) + "</div></div></li>";
    }).join("");

    renderProjects();
    renderGallery();

    if (list(D.achievements).length || list(D.codingProfiles).length) {
      $("#achList").innerHTML = list(D.achievements).map(function (a, i) {
        return '<li class="ach-item glass reveal" style="--d:' + i * 0.06 + 's"><span class="ach-icon"><i class="' + esc(a.icon) + '"></i></span>' +
          '<span class="ach-text">' + esc(a.text) + "</span>" +
          (hasLink(a.link) ? '<a class="ach-link" href="' + esc(a.link) + '"' + external(a.link) + ">View <i class=\"fa-solid fa-arrow-up-right-from-square\"></i></a>" : "") + "</li>";
      }).join("");
      $("#profiles").innerHTML = list(D.codingProfiles).map(function (p) {
        return '<a class="profile" href="' + esc(p.url) + '"' + external(p.url) + '><span><i class="' + esc(p.icon) + '"></i></span><span>' + esc(p.label) + "</span></a>";
      }).join("");
      if (!list(D.codingProfiles).length) $(".profiles").remove();
    } else hideSection("achievements");

    if (list(D.testimonials).length) {
      var stars = new Array(6).join('<i class="fa-solid fa-star"></i>');
      $("#testimonialsGrid").innerHTML = D.testimonials.map(function (t, i) {
        return '<figure class="testimonial glass spot reveal" style="--d:' + i * 0.08 + 's">' +
          '<i class="fa-solid fa-quote-left t-quote"></i>' +
          "<blockquote>" + esc(t.quote) + "</blockquote>" +
          '<figcaption class="t-person"><span class="t-avatar">' + esc(initialsOf(t.name)) + "</span>" +
          '<div><div class="t-name">' + esc(t.name) + '</div><div class="t-title">' + esc(t.title) + "</div></div>" +
          '<span class="t-stars" aria-label="5 out of 5">' + stars + "</span></figcaption></figure>";
      }).join("");
    } else hideSection("testimonials");

    if (list(D.pricing).length) {
      $("#pricingGrid").innerHTML = D.pricing.map(function (p, i) {
        return '<div class="plan glass reveal' + (p.popular ? " popular" : "") + '" style="--d:' + i * 0.08 + 's">' +
          (p.popular ? '<span class="plan-badge">Most Popular</span>' : "") +
          "<div><h3>" + esc(p.name) + '</h3><p class="plan-text">' + esc(p.text) + "</p></div>" +
          '<div class="plan-price"><strong>' + esc(p.price) + "</strong><span>" + esc(p.period) + "</span></div>" +
          "<ul>" + list(p.features).map(function (f) { return '<li><i class="fa-solid fa-check"></i>' + esc(f) + "</li>"; }).join("") + "</ul>" +
          '<a href="#contact" class="btn ' + (p.popular ? "btn-primary shine" : "btn-ghost") + '">' + esc(p.cta || "Get Started") + "</a></div>";
      }).join("");
    } else hideSection("pricing");

    // Footer columns
    $("#footerNav").innerHTML = $$(".nav-links a").map(function (a) {
      return '<li><a class="u-link" href="' + a.getAttribute("href") + '">' + esc(a.getAttribute("data-label")) + "</a></li>";
    }).join("");
    $("#footerServices").innerHTML = list(D.services).slice(0, 5).map(function (s) {
      return '<li><a class="u-link" href="#services">' + esc(s.title) + "</a></li>";
    }).join("");
    $("#footerStack").innerHTML = list(D.footerStack).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");

    var big = $("#bigName");
    $$("text", big).forEach(function (t) {
      t.textContent = D.name;
      t.setAttribute("textLength", D.name.length > 9 ? 960 : D.name.length * 100);
      t.setAttribute("lengthAdjust", "spacingAndGlyphs");
    });
  }

  function renderProjects() {
    var projects = list(D.projects);
    var featured = projects.filter(function (p) { return p.featured; });
    var others = projects.filter(function (p) { return !p.featured; });

    function links(p, btn) {
      var out = "";
      if (hasLink(p.live)) out += '<a ' + (btn ? 'class="btn btn-primary shine" ' : "") + 'href="' + esc(p.live) + '"' + external(p.live) + '><i class="fa-solid fa-arrow-up-right-from-square"></i> Live demo</a>';
      if (hasLink(p.code)) out += '<a ' + (btn ? 'class="btn btn-ghost" ' : "") + 'href="' + esc(p.code) + '"' + external(p.code) + '><i class="fa-brands fa-github"></i> Source</a>';
      return out;
    }

    // Device frame shows the first featured project
    var hero = featured[0] || projects[0];
    if (hero) {
      var screen = $("#deviceScreen");
      screen.setAttribute("style", gradVars(hero.gradient));
      screen.innerHTML = hero.image
        ? '<img src="' + esc(hero.image) + '" alt="' + esc(hero.title) + ' screenshot" />'
        : '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">' +
          esc(hero.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")) + '.app</span></div>' +
          '<div class="mock-body"><div class="mock-copy">' +
          (hero.subtitle ? '<span class="project-subtitle">' + esc(hero.subtitle) + "</span>" : "") +
          "<h3>" + esc(hero.title) + "</h3><p>" + esc(hero.description) + '</p><div class="tech-tags">' + chips(hero.tags, "tech-tag") + "</div></div>" +
          '<div class="mock-art"><span class="mock-chip"><i class="fa-solid fa-bolt"></i> Fast</span><i class="' + esc(hero.icon) + '"></i><span class="mock-chip"><i class="fa-solid fa-shield-halved"></i> Secure</span></div></div></div>';
    } else hideSection("projects");

    $("#featured").innerHTML = featured.map(function (p, i) {
      var l = links(p, true);
      return '<article class="feat glass reveal' + (i % 2 ? " reverse" : "") + '" style="' + gradVars(p.gradient) + '">' +
        '<div class="feat-details">' + (p.subtitle ? '<span class="project-subtitle">' + esc(p.subtitle) + "</span>" : "") +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.description) + '</p><div class="tech-tags">' + chips(p.tags, "tech-tag") + "</div>" +
        (l ? '<div class="feat-links">' + l + "</div>" : "") + "</div>" +
        '<div class="feat-media"><div class="feat-frame">' +
        (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + ' screenshot" loading="lazy" />' : '<i class="' + esc(p.icon) + '"></i>') +
        "</div></div></article>";
    }).join("");

    if (!others.length) { $(".section-head-row").remove(); return; }
    var cats = list(D.projectFilters).filter(function (f) {
      return f === "All" || others.some(function (p) { return p.category === f; });
    });
    $("#filters").innerHTML = cats.length > 2 ? cats.map(function (f, i) {
      return '<button class="filter" type="button" aria-pressed="' + (i === 0) + '" data-filter="' + esc(f) + '">' + esc(f) + "</button>";
    }).join("") : "";

    $("#projectsGrid").innerHTML = others.map(function (p, i) {
      var l = links(p);
      return '<article class="project glass reveal" data-cat="' + esc(p.category) + '" style="--d:' + (i % 3) * 0.08 + "s;" + gradVars(p.gradient) + '">' +
        '<div class="ev" aria-hidden="true"><div class="ev-grad"></div><p class="ev-chars"></p></div>' +
        '<div class="project-top"><span class="project-num">' + (i < 9 ? "0" : "") + (i + 1) + '</span><i class="' + esc(p.icon) + '"></i></div>' +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.description) + "</p>" +
        '<div class="chips">' + chips(p.tags) + "</div>" +
        (l ? '<div class="project-links">' + l + "</div>" : "") + "</article>";
    }).join("");
  }

  function renderGallery() {
    if (!list(D.gallery).length) hideSection("gallery");
  }

  /* ---------------------------------------------------------
     Loader: count to 100, then slide the panels away
     --------------------------------------------------------- */
  function loader(done) {
    var el = $("#loader");
    if (root.classList.contains("no-loader")) { el.remove(); return done(); }
    var count = $("#loaderCount"), bar = $("#loaderBar"), loaded = document.readyState === "complete", n = 0, start = performance.now();
    addEventListener("load", function () { loaded = true; });
    var prev = start;
    (function tick(now) {
      // Ease towards 90 while assets load, then run to 100 (at least ~1.2s, at most ~3.5s)
      var cap = (loaded && now - start > 1000) || now - start > 3500 ? 100 : 90, dt = (now - prev) / 1000;
      prev = now;
      n = Math.min(cap, n + Math.max(36 * dt, (cap - n) * (1 - Math.exp(-4 * dt))));
      count.textContent = Math.floor(n);
      bar.style.width = n + "%";
      if (n < 100) return requestAnimationFrame(tick);
      el.classList.add("done");
      try { sessionStorage.setItem("loaded", "1"); } catch (e) {}
      setTimeout(done, 250);
      setTimeout(function () { el.remove(); }, 1300);
    })(start);
  }

  /* ---------------------------------------------------------
     Typewriter
     --------------------------------------------------------- */
  function typewriter() {
    var el = $("#typed"), words = list(D.typedRoles), w = 0, c = 0, deleting = false;
    if (!words.length) return el.parentNode.remove();
    if (reduceMotion) { el.textContent = words[0]; return; }
    (function tick() {
      var word = words[w];
      c += deleting ? -1 : 1;
      el.textContent = word.slice(0, c);
      var delay = deleting ? 40 : 85;
      if (!deleting && c === word.length) { deleting = true; delay = 1800; }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* ---------------------------------------------------------
     Reveal on scroll + counters + nav spy
     --------------------------------------------------------- */
  function countUp(el) {
    var to = +el.getAttribute("data-to"), start = null, dur = 1600;
    if (reduceMotion) { el.textContent = to; return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function observe() {
    var targets = $$(".reveal, .big-name");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("in"); });
      $$(".count").forEach(countUp);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        $$(".count", e.target).forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { io.observe(el); });

    // Highlight the nav pill of the section in view
    var links = $$(".nav-links a");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------------------------------------------------------
     Scroll-driven UI: nav, progress, back-to-top, timeline beam, device tilt
     --------------------------------------------------------- */
  function scrollUI() {
    var nav = $("#nav"), bar = $(".scroll-progress"), top = $("#toTop"), ticking = false;
    var tl = $("#timeline"), beam = $("#tlBeam"), items = $$(".tl-item");
    var show = $("#showcase"), device = $("#device"), head = $("#showcaseHead");

    function update() {
      var y = window.scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
      nav.classList.toggle("scrolled", y > 20);
      top.classList.toggle("show", y > 600);
      bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";

      if (tl) {
        var r = tl.getBoundingClientRect(), mark = vh * 0.55;
        beam.style.height = clamp((mark - r.top) / r.height, 0, 1) * 100 + "%";
        items.forEach(function (it) { it.classList.toggle("lit", it.getBoundingClientRect().top < mark); });
      }

      if (show && !reduceMotion) {
        var s = show.getBoundingClientRect(), p = clamp((vh - s.top) / (vh * 0.9), 0, 1), mobile = innerWidth < 768;
        device.style.setProperty("--rx", (20 * (1 - p)).toFixed(2) + "deg");
        device.style.setProperty("--sc", (mobile ? 0.8 + 0.2 * p : 1.05 - 0.05 * p).toFixed(3));
        head.style.setProperty("--sh-y", (-40 * p).toFixed(1) + "px");
      }
      ticking = false;
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();
    top.addEventListener("click", function () { scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

    // Mobile menu
    var btn = $("#menuBtn"), menu = $("#navLinks");
    function setMenu(open) {
      menu.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    btn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("click", function (e) {
      if (menu.classList.contains("open") && !menu.contains(e.target) && !btn.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); btn.focus(); }
    });

    // Experience "show more"
    $$(".tl-toggle").forEach(function (b) {
      b.addEventListener("click", function () {
        var card = b.closest(".tl-card"), open = !card.classList.contains("open");
        card.classList.toggle("open", open);
        b.setAttribute("aria-expanded", open);
        b.firstChild.nodeValue = open ? "Show less " : "Show more ";
        update();
      });
    });
  }

  /* ---------------------------------------------------------
     Theme toggle
     --------------------------------------------------------- */
  function theme() {
    var btn = $("#themeToggle");
    function paint() {
      btn.innerHTML = root.dataset.theme === "light" ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    }
    btn.addEventListener("click", function () {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      paint();
    });
    paint();
  }

  /* ---------------------------------------------------------
     Project filters
     --------------------------------------------------------- */
  function filters() {
    var btns = $$(".filter"), cards = $$(".project");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-filter");
        btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        cards.forEach(function (c) {
          var show = f === "All" || c.getAttribute("data-cat") === f;
          c.classList.toggle("hide", !show);
          if (show) c.classList.add("in");
        });
      });
    });
  }

  /* ---------------------------------------------------------
     Pointer effects: cursor, glow, spotlight, scramble cards, tilt, big name
     --------------------------------------------------------- */
  function pointerFX() {
    if (!finePointer || reduceMotion) return;
    root.classList.add("has-cursor");
    var glow = $(".cursor-glow"), dot = $(".cursor-dot"), ring = $(".cursor-ring");
    var HOVER = "a, button, input, textarea, .dome-tile, .tag, .skill-tile, .logo-cell, .eco-node";

    addEventListener("pointermove", function (e) {
      var x = e.clientX, y = e.clientY;
      glow.style.transform = "translate(" + (x - 210) + "px," + (y - 210) + "px)";
      dot.style.transform = ring.style.transform = "translate(" + x + "px," + y + "px)";
    }, { passive: true });
    document.addEventListener("pointerover", function (e) { ring.classList.toggle("hover", !!e.target.closest(HOVER)); });
    document.addEventListener("mouseleave", function () { root.classList.add("cursor-hidden"); });
    document.addEventListener("mouseenter", function () { root.classList.remove("cursor-hidden"); });

    $$(".spot, .project").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });

    // Scrambled characters under the cursor on side-project cards
    var CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    function scramble(n) { var s = ""; for (var i = 0; i < n; i++) s += CH[(Math.random() * CH.length) | 0]; return s; }
    $$(".project").forEach(function (card) {
      var p = $(".ev-chars", card), busy = false;
      card.addEventListener("pointermove", function () {
        if (busy) return;
        busy = true;
        requestAnimationFrame(function () { p.textContent = scramble(1800); busy = false; });
      });
    });

    // Gentle 3D tilt on featured project frames
    $$(".feat").forEach(function (card) {
      var frame = $(".feat-frame", card);
      card.addEventListener("pointermove", function (e) {
        var r = frame.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transform = "rotateX(" + (-y * 10) + "deg) rotateY(" + (x * 12) + "deg)";
      });
      card.addEventListener("pointerleave", function () { frame.style.transform = ""; });
    });

    // Footer name: coloured outline follows the cursor
    var big = $("#bigName"), mask = $("#bigMaskGrad");
    big.addEventListener("pointermove", function (e) {
      var r = big.getBoundingClientRect();
      mask.setAttribute("cx", ((e.clientX - r.left) / r.width) * 1000);
      mask.setAttribute("cy", ((e.clientY - r.top) / r.height) * 140);
    });
  }

  // Run a frame loop only while an element is on screen
  function whileVisible(el, start, stop) {
    if (!("IntersectionObserver" in window)) return start();
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { (e.isIntersecting ? start : stop)(); });
    }).observe(el);
  }

  /* ---------------------------------------------------------
     Hero: light-trail highway on a canvas
     --------------------------------------------------------- */
  function hyperspeed() {
    var canvas = $("#hyperspeed"), ctx = canvas.getContext("2d");
    if (!ctx) return;
    var W = 0, H = 0, dpr = 1, raf = 0, last = 0, t = 0, speed = 1, target = 1;
    var FAR = 160, EDGE = 6, ISLAND = 0.5, CAM_H = 2.3;
    var LEFT = ["#ec4899", "#d946ef", "#a855f7", "#f43f5e"];
    var RIGHT = ["#06b6d4", "#38bdf8", "#6366f1", "#22d3ee"];
    var cars = [];

    function spawn(c, anywhere) {
      var side = c.side, lanes = 3, lane = (Math.random() * lanes) | 0;
      var laneW = (EDGE - ISLAND) / lanes;
      c.x = side * (ISLAND + laneW * (lane + 0.5));
      c.z = anywhere ? 2 + Math.random() * FAR : FAR + Math.random() * 40;
      c.len = 6 + Math.random() * 16;
      c.v = side < 0 ? 55 + Math.random() * 25 : 22 + Math.random() * 16;
      c.color = (side < 0 ? LEFT : RIGHT)[(Math.random() * 4) | 0];
    }
    for (var i = 0; i < 110; i++) { var c = { side: i % 2 ? 1 : -1 }; spawn(c, true); cars.push(c); }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    // Perspective projection with a road that curves and rolls into the distance
    function proj(x, y, z) {
      var k = (z / FAR) * (z / FAR);
      var bx = Math.sin(t * 0.35 + z * 0.018) * 26 * k;
      var by = Math.sin(t * 0.25 + z * 0.012) * 6 * k;
      var f = Math.min(H * 0.95, W * 1.05) * (1 + (speed - 1) * 0.06);
      return { x: W / 2 + (x + bx) * f / z, y: H * 0.48 + (CAM_H - y - by) * f / z, s: f / z };
    }

    function line(x, z0, z1, width, color, alpha) {
      var a = proj(x, 0, z0), b = proj(x, 0, (z0 + z1) / 2), c = proj(x, 0, z1);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = clamp(width * (a.s + c.s) / 2, 0.6, 26);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(2 * b.x - (a.x + c.x) / 2, 2 * b.y - (a.y + c.y) / 2, c.x, c.y); ctx.stroke();
    }

    function draw() {
      var light = root.dataset.theme === "light";
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);

      // Road surface
      var zs = [];
      for (var z = 1.2; z < FAR; z *= 1.08) zs.push(z);
      ctx.beginPath();
      zs.forEach(function (z, i) { var p = proj(-EDGE - 1, 0, z); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
      zs.slice().reverse().forEach(function (z) { var p = proj(EDGE + 1, 0, z); ctx.lineTo(p.x, p.y); });
      ctx.closePath();
      ctx.fillStyle = light ? "rgba(15,23,42,.05)" : "rgba(3,5,12,.75)";
      ctx.fill();

      // Shoulder and island lines
      ctx.lineCap = "round";
      var ln = light ? "#94a3b8" : "#1e293b";
      [-EDGE, -ISLAND, ISLAND, EDGE].forEach(function (x) {
        for (var j = 0; j < zs.length - 1; j++) line(x, zs[j], zs[j + 1], 0.06, ln, 1 - zs[j] / FAR);
      });

      // Broken lane lines, scrolling towards the camera
      var phase = (t * 30 * speed) % 10, laneW = (EDGE - ISLAND) / 3;
      [1, 2].forEach(function (n) {
        [-1, 1].forEach(function (side) {
          for (var z = 10 - phase; z < FAR; z += 10) {
            if (z > 1.5) line(side * (ISLAND + laneW * n), z, z + 4, 0.05, ln, 1 - z / FAR);
          }
        });
      });

      // Light trails: soft halo pass, then bright core pass
      ctx.globalCompositeOperation = light ? "source-over" : "lighter";
      [[0.5, 0.18], [0.16, 0.95]].forEach(function (pass) {
        cars.forEach(function (c) {
          var z0 = Math.max(c.z, 1.3), z1 = c.z + c.len;
          if (z1 < 1.3) return;
          var fade = clamp((FAR - c.z) / 40, 0, 1) * clamp((c.z - 0.5) / 3, 0.2, 1);
          [-0.32, 0.32].forEach(function (o) { line(c.x + o, z0, z1, pass[0] * 0.5, c.color, pass[1] * fade * (light ? 0.7 : 0.85)); });
        });
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    function frame(now) {
      var dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      speed += (target - speed) * Math.min(1, dt * 3);
      t += dt;
      cars.forEach(function (c) {
        c.z -= c.v * speed * dt;
        if (c.z + c.len < 0.5) spawn(c, false);
      });
      draw();
      raf = requestAnimationFrame(frame);
    }

    resize();
    addEventListener("resize", resize);
    if (reduceMotion) return;
    var hero = $("#home");
    hero.addEventListener("pointerdown", function (e) { if (!e.target.closest("a, button")) target = 4; });
    addEventListener("pointerup", function () { target = 1; });
    hero.addEventListener("pointerleave", function () { target = 1; });
    whileVisible(hero, function () { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } },
      function () { cancelAnimationFrame(raf); raf = 0; });
  }

  /* ---------------------------------------------------------
     About: rotating 3D tag sphere
     --------------------------------------------------------- */
  function tagSphere() {
    var el = $("#tagSphere");
    var tags = list(D.marquee).map(function (m) { return { name: m.name, icon: m.icon }; });
    var seen = {};
    tags.forEach(function (t) { seen[t.name.toLowerCase()] = 1; });
    list(D.skillGroups).forEach(function (g) {
      list(g.skills).forEach(function (s) {
        var n = typeof s === "string" ? s : s.name;
        if (!seen[n.toLowerCase()]) { seen[n.toLowerCase()] = 1; tags.push({ name: n }); }
      });
    });
    tags = tags.slice(0, 30);
    if (!tags.length) return el.remove();

    el.innerHTML = tags.map(function (t) {
      return '<span class="tag">' + (t.icon ? '<i class="' + esc(t.icon) + '"></i>' : "") + esc(t.name) + "</span>";
    }).join("");
    var nodes = $$(".tag", el), n = nodes.length;
    // Even spread over the sphere (Fibonacci lattice)
    var pts = nodes.map(function (node, i) {
      var phi = Math.acos(-1 + (2 * i + 1) / n), theta = Math.sqrt(n * Math.PI) * phi;
      return { x: Math.cos(theta) * Math.sin(phi), y: Math.sin(theta) * Math.sin(phi), z: Math.cos(phi), node: node };
    });
    var ax = 0.003, ay = 0.004, tx = ax, ty = ay, raf = 0, R = 0;

    function place() {
      R = el.clientWidth * 0.38;
      pts.forEach(function (p) {
        var depth = (p.z + 1) / 2;
        p.node.style.transform = "translate(-50%,-50%) translate3d(" + (p.x * R).toFixed(1) + "px," + (p.y * R).toFixed(1) + "px,0) scale(" + (0.62 + depth * 0.5).toFixed(3) + ")";
        p.node.style.opacity = (0.25 + depth * 0.75).toFixed(2);
        p.node.style.zIndex = Math.round(depth * 100);
      });
    }
    function rotate(a, b) {
      var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      pts.forEach(function (p) {
        var y = p.y * ca - p.z * sa, z = p.y * sa + p.z * ca;
        var x = p.x * cb + z * sb; z = z * cb - p.x * sb;
        p.x = x; p.y = y; p.z = z;
      });
    }
    function frame() {
      ax += (tx - ax) * 0.05; ay += (ty - ay) * 0.05;
      rotate(ax, ay); place();
      raf = requestAnimationFrame(frame);
    }
    // Steer the spin towards the pointer
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      tx = -((e.clientY - r.top) / r.height - 0.5) * 0.03;
      ty = ((e.clientX - r.left) / r.width - 0.5) * 0.03;
    });
    el.addEventListener("pointerleave", function () { tx = 0.003; ty = 0.004; });
    addEventListener("resize", place);
    place();
    if (reduceMotion) return;
    whileVisible(el, function () { if (!raf) raf = requestAnimationFrame(frame); }, function () { cancelAnimationFrame(raf); raf = 0; });
  }

  /* ---------------------------------------------------------
     Skills: ecosystem diagram with tabs
     --------------------------------------------------------- */
  function ecosystem() {
    var eco = list(D.ecosystems), tabs = $("#ecoTabs"), box = $("#eco");
    if (!eco.length) { tabs.remove(); box.remove(); return; }
    tabs.innerHTML = eco.map(function (e, i) {
      return '<button class="eco-tab" type="button" aria-pressed="' + (i === 0) + '" data-i="' + i + '"><i class="' + esc(e.icon) + '"></i>' + esc(e.name) + "</button>";
    }).join("");

    function show(i) {
      var e = eco[i], tools = list(e.tools), n = tools.length;
      var pos = tools.map(function (_, k) {
        var a = -Math.PI / 2 + (k / n) * Math.PI * 2;
        return { x: 50 + Math.cos(a) * 38, y: 50 + Math.sin(a) * 40 };
      });
      box.classList.remove("ready");
      box.innerHTML =
        '<span class="eco-ring" style="width:76%;height:80%"></span><span class="eco-ring" style="width:46%;height:46%"></span>' +
        '<svg class="eco-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
        pos.map(function (p) { return '<line x1="50" y1="50" x2="' + p.x.toFixed(2) + '" y2="' + p.y.toFixed(2) + '" vector-effect="non-scaling-stroke" />'; }).join("") + "</svg>" +
        '<div class="eco-center"><i class="' + esc(e.icon) + '"></i>' + esc(e.name) + "</div>" +
        tools.map(function (t, k) {
          return '<span class="eco-node" style="left:' + pos[k].x.toFixed(2) + "%;top:" + pos[k].y.toFixed(2) + "%;--d:" + (k * 0.05).toFixed(2) + 's">' + esc(t) + "</span>";
        }).join("");
      void box.offsetWidth;   // restart the entrance transition
      box.classList.add("ready");
      $$(".eco-tab", tabs).forEach(function (b, k) { b.setAttribute("aria-pressed", k === i); });
    }
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".eco-tab");
      if (b) show(+b.getAttribute("data-i"));
    });
    show(0);
  }

  /* ---------------------------------------------------------
     Gallery: draggable 3D dome + lightbox
     --------------------------------------------------------- */
  function dome() {
    var items = list(D.gallery);
    if (!items.length) return;
    var el = $("#dome"), sphere = $("#domeSphere");
    var COLS = 18, ROWS = 7, LAT = 15;
    var html = "";
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var k = (r * COLS + c + r * 3) % items.length, it = items[k];
        var lon = c * (360 / COLS) + (r % 2) * (180 / COLS), lat = (r - (ROWS - 1) / 2) * LAT;
        html += '<div class="dome-tile" data-k="' + k + '" data-lon="' + lon + '" data-lat="' + lat + '" style="' + gradVars(it.gradient) + '">' +
          (it.image ? '<img src="' + esc(it.image) + '" alt="" loading="lazy" draggable="false" />' : '<i class="' + esc(it.icon) + '"></i><span>' + esc(it.title) + "</span>") + "</div>";
      }
    }
    sphere.innerHTML = html;
    var tiles = $$(".dome-tile", sphere);
    var rx = -6, ry = 0, vy = 0, drag = null, raf = 0, last = 0;

    function layout() {
      var w = el.clientWidth, R = Math.max(w * 0.56, 340);
      el.style.setProperty("--persp", (R * 1.3).toFixed(0) + "px");
      sphere.style.setProperty("--w", (R * 0.29).toFixed(0) + "px");
      sphere.style.setProperty("--h", (R * 0.22).toFixed(0) + "px");
      tiles.forEach(function (t) {
        t.style.transform = "rotateY(" + t.getAttribute("data-lon") + "deg) rotateX(" + t.getAttribute("data-lat") + "deg) translateZ(" + (-R).toFixed(0) + "px)";
      });
      apply();
    }
    function apply() { sphere.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)"; }
    function frame(now) {
      var dt = Math.min((now - (last || now)) / 16.7, 3);
      last = now;
      if (!drag) {
        vy *= 0.95;
        ry += (Math.abs(vy) > 0.02 ? vy : 0.06) * dt;
        apply();
      }
      raf = requestAnimationFrame(frame);
    }

    el.addEventListener("pointerdown", function (e) {
      drag = { x: e.clientX, y: e.clientY, ry: ry, rx: rx, moved: 0, tile: e.target.closest(".dome-tile"), lastX: e.clientX };
      el.classList.add("dragging");
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
      ry = drag.ry + dx * 0.15;
      rx = clamp(drag.rx - dy * 0.1, -22, 22);
      vy = (e.clientX - drag.lastX) * 0.15;
      drag.lastX = e.clientX;
      apply();
    });
    function end() {
      if (!drag) return;
      if (drag.moved < 6 && drag.tile) open(items[+drag.tile.getAttribute("data-k")]);
      drag = null;
      el.classList.remove("dragging");
    }
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);

    // Lightbox
    var box = $("#lightbox"), body = $("#lightboxBody"), closeBtn = $("#lightboxClose"), back = null;
    function open(it) {
      back = document.activeElement;
      body.setAttribute("style", gradVars(it.gradient));
      body.innerHTML = it.image ? '<img src="' + esc(it.image) + '" alt="' + esc(it.title) + '" />'
        : '<i class="' + esc(it.icon) + '"></i><h3>' + esc(it.title) + "</h3>";
      box.hidden = false;
      closeBtn.focus();
    }
    function close() { box.hidden = true; if (back) back.focus(); }
    closeBtn.addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });

    layout();
    addEventListener("resize", layout);
    if (reduceMotion) return;
    whileVisible(el, function () { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }, function () { cancelAnimationFrame(raf); raf = 0; });
  }

  /* ---------------------------------------------------------
     Contact form (Formspree endpoint or mailto fallback)
     --------------------------------------------------------- */
  function contactForm() {
    var form = $("#contactForm"), status = $("#formStatus"), send = $("#sendBtn"), label = send.innerHTML;
    function say(msg, cls) {
      var icon = cls === "ok" ? '<i class="fa-solid fa-circle-check"></i> ' : cls === "err" ? '<i class="fa-solid fa-circle-xmark"></i> ' : "";
      status.innerHTML = icon + esc(msg);
      status.className = "form-status " + (cls || "");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      $$("input, textarea", form).forEach(function (f) {
        var bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
        f.parentNode.classList.toggle("invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) return say("Please fill in all fields with a valid email.", "err");

      var el = form.elements;
      var data = {
        name: el.namedItem("name").value.trim(), email: el.namedItem("email").value.trim(),
        subject: el.namedItem("subject").value.trim(), message: el.namedItem("message").value.trim(),
      };

      if (!D.formEndpoint) {
        var body = data.message + "\n\n— " + data.name + " (" + data.email + ")";
        location.href = "mailto:" + D.email + "?subject=" + encodeURIComponent(data.subject) + "&body=" + encodeURIComponent(body);
        return say("Opening your email app…", "ok");
      }

      send.disabled = true;
      send.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';
      say("");
      fetch(D.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      }).then(function (r) {
        if (!r.ok) throw new Error();
        form.reset();
        say("Thanks! Your message has been sent.", "ok");
      }).catch(function () {
        say("Something went wrong. Please email me directly.", "err");
      }).then(function () {
        send.disabled = false;
        send.innerHTML = label;
      });
    });
  }

  render();
  typewriter();
  scrollUI();
  theme();
  filters();
  pointerFX();
  hyperspeed();
  tagSphere();
  ecosystem();
  dome();
  contactForm();
  loader(observe);
})();
