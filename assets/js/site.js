/* Niall O'Hara portfolio v0.2
   Builds header, footer, galleries (grid + half-screen cascade), filters, lightbox,
   videos, rough-to-ink slider, dark mode, scroll reveals and a few surprises.
   No build step, no dependencies. */
(function () {
  var S = window.SITE, W = window.WORKS;
  var root = document.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");

  /* Instagram bridge: data/insta.js (written by the sync job) adds posts to each section */
  if (window.INSTA) ["comics", "maps", "drawing"].forEach(function (k) {
    (window.INSTA[k] || []).forEach(function (it) { if (W[k]) W[k].items.push(it); });
  });

  var pages = [
    ["index.html", "Home"], ["comics.html", "Comics"], ["maps.html", "Maps"],
    ["animation.html", "Animation"], ["drawing.html", "Drawing"],
    ["about.html", "About"], ["contact.html", "Contact"]
  ];
  var here = location.pathname.split("/").pop() || "index.html";

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  /* ---------- theme ---------- */
  function setTheme(t) { root.setAttribute("data-theme", t); try { localStorage.setItem("theme", t); } catch (e) {} var b = document.getElementById("themeBtn"); if (b) { b.textContent = t === "dark" ? "\u2600" : "\u263E"; b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode"); } }

  /* ---------- header / footer ---------- */
  var hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.className = "site";
    hdr.innerHTML = '<div class="wrap"><a class="brand" href="index.html">Niall <span>O\u2019</span>Hara</a>' +
      '<button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
      '<nav class="main" id="nav" aria-label="Main">' +
      pages.map(function (p) { return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : "") + ">" + p[1] + "</a>"; }).join("") +
      '<button id="themeBtn" class="theme" type="button"></button></nav></div>';
    document.getElementById("burger").addEventListener("click", function () {
      var n = document.getElementById("nav"), open = n.classList.toggle("open");
      this.setAttribute("aria-expanded", open);
    });
    document.getElementById("themeBtn").addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
    setTheme(root.getAttribute("data-theme") || "light");
  }
  var ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.className = "site";
    ftr.innerHTML =
      '<div class="wrap cta"><div><p class="kicker">Follow the work</p><p class="big">New drawings most days on Instagram.</p></div>' +
      '<a class="btn solid" href="' + S.instagram + '" rel="noopener">@fstoptours \u2192</a></div>' +
      '<div class="wrap foot"><span>\u00a9 ' + new Date().getFullYear() + " " + esc(S.name) + ". All work is mine. Please ask before using it.</span>" +
      '<span><a href="cv.html">CV</a> \u00b7 <a href="' + S.instagram + '" rel="noopener">Instagram</a> \u00b7 <a href="' + S.imdb + '" rel="noopener">IMDb</a> \u00b7 <a href="mailto:' + S.email + '">Email</a> \u00b7 v' + esc(S.version) + "</span></div>";
  }

  /* progress bar + back to top */
  var bar = el("div", "progress"); document.body.appendChild(bar);
  var up = el("button", "totop", "\u2191"); up.type = "button"; up.setAttribute("aria-label", "Back to top");
  up.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  document.body.appendChild(up);
  var rose = document.querySelector(".rose");
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight, y = scrollY;
    bar.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    up.classList.toggle("on", y > 700);
    if (rose && !reduce) rose.style.transform = "translateY(" + (y * 0.18) + "px) rotate(" + (y * 0.05) + "deg)";
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- lightbox with prev / next / swipe (also used as the comic reader) ---------- */
  var lb = el("div", "lb");
  lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Image viewer");
  lb.innerHTML = '<button class="x" aria-label="Close">\u00d7</button><button class="pv" aria-label="Previous">\u2039</button><button class="nx" aria-label="Next">\u203a</button><img alt=""><p></p>';
  document.body.appendChild(lb);
  var cur = 0, list = [], lastFocus = null;
  function frames() { return [].slice.call(document.querySelectorAll(".frame.ok")); }
  function frameList() { return frames().map(function (f) { return { src: f.dataset.src, alt: f.dataset.alt, cap: f.dataset.cap }; }); }
  function show(i) {
    if (!list.length) return;
    cur = (i + list.length) % list.length;
    var f = list[cur], im = lb.querySelector("img");
    im.src = f.src; im.alt = f.alt || "";
    lb.querySelector("p").textContent = f.cap + (list.length > 1 ? "   (" + (cur + 1) + " / " + list.length + ")" : "");
    lb.querySelector(".pv").style.display = lb.querySelector(".nx").style.display = list.length > 1 ? "" : "none";
  }
  function openList(l, i) { lastFocus = document.activeElement; list = l; lb.classList.add("on"); document.body.classList.add("noscroll"); show(i || 0); lb.querySelector(".x").focus(); }
  function openLb(f) { var l = frameList(); openList(l, frames().indexOf(f)); }
  function closeLb() { lb.classList.remove("on"); document.body.classList.remove("noscroll"); if (lastFocus) lastFocus.focus(); }
  lb.addEventListener("click", function (e) {
    if (e.target.closest(".pv")) show(cur - 1); else if (e.target.closest(".nx")) show(cur + 1); else if (!e.target.closest("img")) closeLb();
  });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) { if (tx == null) return; var d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); tx = null; });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") closeLb(); else if (e.key === "ArrowRight") show(cur + 1); else if (e.key === "ArrowLeft") show(cur - 1);
  });
  function readerBtn(it) {
    if (!it.pages || !it.pages.length) return null;
    var b = el("button", "btn read", "Read all " + it.pages.length + " pages \u2192"); b.type = "button";
    b.addEventListener("click", function () {
      openList(it.pages.map(function (p, i) { return { src: p, alt: it.title + ", page " + (i + 1), cap: it.title + " \u00b7 page " + (i + 1) }; }), 0);
    });
    return b;
  }
  function warnTag(it) { return it.warn ? ' <span class="tag">' + esc(it.warn) + "</span>" : ""; }

  /* ---------- a framed image with graceful placeholder ---------- */
  function mkFrame(it, cls) {
    var frame = el("div", "frame" + (cls ? " " + cls : ""));
    var img = new Image();
    var alt = it.title + (it.medium ? " (" + it.medium + ")" : "");
    img.alt = alt; img.loading = "lazy";
    img.onload = function () {
      frame.classList.add("ok");
      frame.dataset.src = it.img; frame.dataset.alt = alt;
      frame.dataset.cap = [it.title, it.medium, it.year].filter(Boolean).join(" \u00b7 ");
      frame.tabIndex = 0; frame.setAttribute("role", "button"); frame.setAttribute("aria-label", "View larger: " + it.title);
      frame.addEventListener("click", function () { openLb(frame); });
      frame.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(frame); } });
    };
    img.onerror = function () { img.remove(); frame.appendChild(el("div", "ph", "<b>" + esc(it.title) + "</b><small>image coming soon</small>")); };
    img.src = it.img;
    frame.appendChild(img);
    return frame;
  }
  function caption(it, tag) {
    return '<div class="t">' + esc(it.title) + "</div>" +
      '<div class="m">' + esc([it.medium, it.year].filter(Boolean).join(" \u00b7 ")) + "</div>" +
      (it.note ? '<p class="n">' + esc(it.note) + "</p>" : "");
  }
  function tile(it) {
    var f = el("figure", "tile rv");
    if (it.tags) f.dataset.tags = it.tags.join("|");
    f.appendChild(mkFrame(it));
    var fc = el("figcaption", null, caption(it) + warnTag(it)); var rb = readerBtn(it); if (rb) { rb.style.marginTop = ".7rem"; fc.appendChild(rb); }
    f.appendChild(fc);
    return f;
  }
  function row(it, i) {
    var r = el("article", "row rv" + (i % 2 ? " flip" : ""));
    r.appendChild(mkFrame(it, "half"));
    var tx2 = el("div", "txt", '<span class="num">' + pad(i + 1) + "</span><h2>" + esc(it.title) + '</h2><p class="m">' +
      esc([it.medium, it.year].filter(Boolean).join(" \u00b7 ")) + warnTag(it) + "</p>" + (it.note ? "<p>" + esc(it.note) + "</p>" : ""));
    var rb = readerBtn(it); if (rb) tx2.appendChild(rb);
    if (it.buy) {
      tx2.appendChild(el("div", "buy", '<p class="price"><b>' + esc(it.price || "") + '</b><span>A2 print, 420 \u00d7 594 mm, unframed</span></p>' +
        '<a class="btn solid" href="' + esc(it.buy) + '" rel="noopener" target="_blank">Buy this print \u2192</a>' +
        '<p class="fine">Secure payment by Stripe. Delivery in Ireland only.</p>'));
    }
    r.appendChild(tx2);
    return r;
  }

  /* ---------- galleries ---------- */
  document.querySelectorAll("[data-gallery]").forEach(function (box) {
    var c = W[box.getAttribute("data-gallery")]; if (!c) return;
    if (c.layout === "cascade") {
      box.className = "cascade" + (c.fit === "contain" ? " fit" : "");
      c.items.forEach(function (it, i) { box.appendChild(row(it, i)); });
    } else {
      box.className = "gallery";
      if (c.filters) {
        var tags = []; c.items.forEach(function (it) { (it.tags || []).forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
        var bar2 = el("div", "chips"); bar2.setAttribute("role", "group"); bar2.setAttribute("aria-label", "Filter");
        ["All"].concat(tags).forEach(function (t, i) {
          var b = el("button", "chip" + (i ? "" : " on"), esc(t)); b.type = "button"; b.setAttribute("aria-pressed", i ? "false" : "true");
          b.addEventListener("click", function () {
            bar2.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
            b.classList.add("on"); b.setAttribute("aria-pressed", "true");
            box.querySelectorAll(".tile").forEach(function (tl) {
              var show = !i || (tl.dataset.tags || "").split("|").indexOf(t) >= 0;
              tl.hidden = !show; if (show) tl.classList.add("in");
            });
          });
          bar2.appendChild(b);
        });
        box.parentNode.insertBefore(bar2, box);
      }
      c.items.forEach(function (it) { box.appendChild(tile(it)); });
    }
    if (c.extra) {
      var href = S[c.extra.href] || c.extra.href;
      box.insertAdjacentHTML("afterend", '<div class="wrap"><p style="margin:2.5rem 0"><a class="btn solid" href="' + esc(href) + '" rel="noopener">' + esc(c.extra.text) + " \u2192</a></p></div>");
    }
  });
  document.querySelectorAll("[data-intro]").forEach(function (n) { var c = W[n.getAttribute("data-intro")]; if (c) n.textContent = c.intro; });

  var feat = document.querySelector("[data-featured]");
  if (feat) {
    feat.className = "gallery";
    ["comics", "maps", "drawing"].forEach(function (k) { W[k].items.forEach(function (it) { if (it.featured) feat.appendChild(tile(it)); }); });
  }

  /* ---------- rough -> ink slider ---------- */
  var cmpBox = document.querySelector("[data-compare]");
  if (cmpBox && W.compare) {
    var C = W.compare;
    cmpBox.innerHTML = '<div class="cmp-head"><p class="kicker">Process</p><h2>' + esc(C.title) + '</h2><p class="intro">' + esc(C.note) + "</p></div>" +
      '<div class="cmp" style="--pos:50%"><div class="layer after"><span class="lab r">' + esc(C.afterLabel || "Ink") + '</span></div><div class="layer before"><span class="lab l">' + esc(C.beforeLabel || "Rough") + '</span></div>' +
      '<div class="knob" aria-hidden="true"></div><input type="range" min="0" max="100" value="50" aria-label="Drag to compare the rough and the inked page"></div>';
    var cmp = cmpBox.querySelector(".cmp");
    [["after", C.after], ["before", C.before]].forEach(function (p) {
      var layer = cmp.querySelector("." + p[0]), t = new Image();
      t.onload = function () { layer.style.backgroundImage = "url(" + p[1] + ")"; layer.classList.add("img"); };
      t.onerror = function () { layer.classList.add("demo"); };
      t.src = p[1];
    });
    var rng = cmp.querySelector("input");
    rng.addEventListener("input", function () { cmp.style.setProperty("--pos", rng.value + "%"); });
  }

  /* ---------- videos (click to load) ---------- */
  var vb = document.querySelector("[data-videos]");
  if (vb) {
    vb.className = "videos";
    W.videos.forEach(function (v) {
      var f = el("figure", "vid rv"), b = el("button");
      b.type = "button"; b.setAttribute("aria-label", "Play " + v.title);
      b.style.backgroundImage = "url(https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg)";
      b.addEventListener("click", function () {
        var i = document.createElement("iframe");
        i.src = "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0";
        i.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; i.allowFullscreen = true; i.title = v.title;
        f.replaceChild(i, b);
      });
      f.appendChild(b);
      f.appendChild(el("figcaption", null, esc(v.title) + (v.note ? "<span>" + esc(v.note) + "</span>" : "")));
      vb.appendChild(f);
    });
  }
  var cb = document.querySelector("[data-credits]");
  if (cb) cb.innerHTML = W.credits.map(function (c) { return '<li class="rv"><b>' + esc(c.y) + "</b><span>" + esc(c.t) + "</span></li>"; }).join("");

  /* ---------- timeline ---------- */
  var tl = document.querySelector("[data-timeline]");
  if (tl) tl.innerHTML = W.timeline.map(function (t) { return '<li class="rv"><span class="y">' + esc(t.y) + "</span><span>" + esc(t.t) + "</span></li>"; }).join("");

  /* ---------- compass rose (hero): hand-inked, faded, filled with old map ---------- */
  var rs = document.querySelector("[data-rose]");
  if (rs) {
    var seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function j(n) { return (rnd() - .5) * n; }
    function P(x, y) { return x.toFixed(1) + " " + y.toFixed(1); }
    function pol(r, deg) { var a = deg * Math.PI / 180; return [Math.sin(a) * r, -Math.cos(a) * r]; }
    function wcircle(r, sw, op, dash) {
      var n = 56, st = rnd() * 6.28, d = "", ph = rnd() * 6.28, amp = r * .01;
      for (var i = 0; i <= n + 2; i++) {
        var t = st + i / n * 6.2832, rr = r + Math.sin(t * 3 + ph) * amp + j(r * .005);
        d += (i ? "L" : "M") + P(Math.cos(t) * rr, Math.sin(t) * rr);
      }
      return '<path d="' + d + '" stroke-width="' + sw + '" opacity="' + op + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + ' stroke-linejoin="round"/>';
    }
    function poly(pts, fill, sw, op, extra) {
      var d = pts.map(function (p, i) { return (i ? "L" : "M") + P(p[0] + j(1.6), p[1] + j(1.6)); }).join("") + "Z";
      return '<path d="' + d + '" stroke-width="' + sw + '" opacity="' + op + '"' + (fill ? ' fill="' + fill + '"' : "") + (extra || "") + ' stroke-linejoin="round"/>';
    }
    var MAP = "url(#mapfill)", g = '<svg class="rose" viewBox="-230 -240 460 480" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round">' +
      '<defs><pattern id="mapfill" patternUnits="userSpaceOnUse" x="-230" y="-240" width="460" height="460"><image href="images/maps/south-coast-metal-ships.jpg" x="-120" y="-30" width="760" height="537" preserveAspectRatio="xMidYMid slice" opacity=".9"/></pattern>' +
      '<filter id="inkf" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/><feGaussianBlur stdDeviation=".6"/></filter>' +
      '<filter id="fade"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.6 -.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>' +
      '<g filter="url(#fade)"><g filter="url(#inkf)">';
    // rings
    g += wcircle(150, 2.2, .9) + wcircle(145, .9, .7) + wcircle(130, 1, .7) + wcircle(112, 1.2, .8) + wcircle(94, 1, .6, "3 3");
    // teeth between the rings
    for (var t = 0; t < 360; t += 7.5) {
      var p1 = pol(112, t - 2.2), p2 = pol(112, t + 2.2), p3 = pol(129, t);
      g += poly([p1, p2, p3], t % 15 ? "none" : "currentColor", .6, .65, t % 15 ? "" : ' fill-opacity=".3"');
    }
    // dots outside the ring
    for (var dd = 0; dd < 360; dd += 15) {
      if (dd % 45 === 0) continue;
      var q = pol(172, dd);
      g += '<circle cx="' + (q[0] + j(1.5)).toFixed(1) + '" cy="' + (q[1] + j(1.5)).toFixed(1) + '" r="' + (2.6 + rnd()).toFixed(1) + '" fill="currentColor" stroke="none" opacity=".75"/>';
    }
    // diagonal rays, drawn as thin spikes
    [45, 135, 225, 315].forEach(function (a2) {
      var i0 = pol(152, a2), i1 = pol(212, a2), l = pol(5, a2 + 90), r2 = pol(5, a2 - 90);
      g += poly([[i0[0] + l[0], i0[1] + l[1]], i1, [i0[0] + r2[0], i0[1] + r2[1]]], MAP, .8, .8);
    });
    // minor 8-point star inside the rings
    [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].forEach(function (a3) {
      var tp = pol(100, a3), l2 = pol(10, a3 + 90), r3 = pol(10, a3 - 90);
      g += poly([[l2[0], l2[1]], tp, [r3[0], r3[1]]], MAP, .7, .6);
    });
    [45, 135, 225, 315].forEach(function (a4) {
      var tp = pol(118, a4), l3 = pol(16, a4 + 90), r4 = pol(16, a4 - 90);
      g += poly([l3, tp, r4], MAP, 1, .8);
    });
    // main star, each point split in two halves (one lit, one shaded)
    [0, 90, 180, 270].forEach(function (a5) {
      var tp = pol(196, a5), L = pol(22, a5 - 90 + 0), R = pol(22, a5 + 90), m = pol(34, a5 + 45);
      var c = pol(24, a5 - 45), c2 = pol(24, a5 + 45);
      g += poly([tp, c, [0, 0]], MAP, 1.1, .9);
      g += poly([tp, c2, [0, 0]], "currentColor", .8, .8, ' fill-opacity=".22"');
    });
    // centre
    g += '<circle r="30" fill="#f2eee3" stroke-width="1.6" opacity=".9"/>' + wcircle(24, 1.2, .8) + wcircle(30, 1.6, .85);
    // N and S in script
    g += '<text x="0" y="-206" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-size="52" fill="currentColor" stroke="none" opacity=".85">N</text>';
    g += '<text x="0" y="228" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-size="44" fill="currentColor" stroke="none" opacity=".8">S</text>';
    g += '<path d="M' + P(0, -196) + " L" + P(5, -150) + " L" + P(-5, -150) + 'Z" fill="#cf3f2e" fill-opacity=".8" stroke="none"/>';
    g += '</g></g></svg>';
    rs.innerHTML = g; rose = rs.querySelector(".rose");
  }

  /* ---------- links / bits ---------- */
  document.querySelectorAll("[data-cv]").forEach(function (a) { a.href = S.cv || "cv.html"; a.hidden = false; });
  document.querySelectorAll("[data-social]").forEach(function (a) { a.href = S[a.getAttribute("data-social")] || "#"; });
  document.querySelectorAll("[data-email]").forEach(function (a) { a.href = "mailto:" + S.email; a.textContent = S.email; });
  document.querySelectorAll("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

  var form = document.getElementById("mailform");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(form.topic.value) + "&body=" + encodeURIComponent(form.msg.value);
  });

  /* ---------- scroll reveal ---------- */
  var rv = [].slice.call(document.querySelectorAll(".rv, .reveal"));
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    rv.forEach(function (n, i) { n.style.transitionDelay = Math.min((i % 6) * 70, 350) + "ms"; io.observe(n); });
  } else { rv.forEach(function (n) { n.classList.add("in"); }); }

  /* ---------- little surprise: type "cat" ---------- */
  var typed = "";
  document.addEventListener("keydown", function (e) {
    if (/input|textarea|select/i.test((e.target.tagName || ""))) return;
    typed = (typed + e.key.toLowerCase()).slice(-4);
    if (/cat$/.test(typed) || typed === "meow") {
      typed = "";
      if (document.getElementById("alien-cat")) return;
      var c = el("div", "peek");
      c.id = "alien-cat";
      c.innerHTML = '<div class="bubble">Told you. Aliens.</div>' +
        '<svg viewBox="0 0 120 110" width="120" height="110" aria-hidden="true"><path d="M14 8 L40 34 L20 44Z M106 8 L80 34 L100 44Z" fill="#15171b"/><ellipse cx="60" cy="72" rx="50" ry="38" fill="#15171b"/>' +
        '<ellipse cx="40" cy="66" rx="12" ry="15" fill="#7dffb0"/><ellipse cx="80" cy="66" rx="12" ry="15" fill="#7dffb0"/><ellipse cx="40" cy="66" rx="4" ry="12" fill="#15171b"/><ellipse cx="80" cy="66" rx="4" ry="12" fill="#15171b"/>' +
        '<path d="M52 88 Q60 96 68 88" stroke="#7dffb0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 14 L60 -2" stroke="#7dffb0" stroke-width="3"/><circle cx="60" cy="-4" r="5" fill="#7dffb0"/></svg>';
      document.body.appendChild(c);
      requestAnimationFrame(function () { c.classList.add("on"); });
      setTimeout(function () { c.classList.remove("on"); setTimeout(function () { c.remove(); }, 600); }, 3600);
    }
  });
})();
