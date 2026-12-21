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

  /* V1 / V2 / V3 copies live in subfolders and use <base href="../">; keep page links inside that version */
  var VER = (location.pathname.match(/\/(V[1-3])\//) || [])[1] || "";
  function vfix() {
    if (!VER) return;
    var as = document.querySelectorAll("a[href]");
    for (var i = 0; i < as.length; i++) {
      var h = as[i].getAttribute("href");
      if (!h || /^(https?:|mailto:|tel:|#|\/|V[1-3]\/|files\/)/.test(h)) continue;
      if (/\.html/.test(h)) as[i].setAttribute("href", VER + "/" + h);
    }
  }
  if (VER) { new MutationObserver(vfix).observe(document.documentElement, { childList: true, subtree: true }); document.addEventListener("DOMContentLoaded", vfix); window.addEventListener("load", vfix); }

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
      pages.filter(function (p) { return p[0] !== "maps.html"; }).map(function (p) { return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : "") + ">" + p[1] + "</a>"; }).join("") +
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
      '<span><a href="cv.html">CV</a> \u00b7 <a href="' + S.instagram + '" rel="noopener">Instagram</a> \u00b7 <a href="' + S.imdb + '" rel="noopener">IMDb</a> \u00b7 <a href="mailto:' + S.email + '">Email</a> \u00b7 <a href="https://lolo737.github.io/">All my projects</a> \u00b7 v' + esc(S.version) + "</span></div>";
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
    if (rose && !reduce) rose.style.transform = "translateY(" + (y * 0.12) + "px)";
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
    lb.querySelector("p").innerHTML = esc(f.cap) + (list.length > 1 ? '<span class="lbn">' + (cur + 1) + " of " + list.length + "</span>" : "");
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
  function openSeries(it) {
    openList(it.pages.map(function (p, i) { return { src: p, alt: it.title + ", page " + (i + 1), cap: it.title }; }), 0);
  }
  function readerBtn(it) {
    if (!it.pages || !it.pages.length) return null;
    var b = el("button", "btn read", "Read all " + it.pages.length + " pages \u2192"); b.type = "button";
    b.addEventListener("click", function () { openSeries(it); });
    return b;
  }
  function warnTag(it) { return it.warn ? ' <span class="tag">' + esc(it.warn) + "</span>" : ""; }

  /* ---------- a framed image with graceful placeholder ---------- */
  function mkFrame(it, cls, onOpen) {
    var frame = el("div", "frame" + (cls ? " " + cls : ""));
    var img = new Image();
    var alt = it.title + (it.medium ? " (" + it.medium + ")" : "");
    img.alt = alt; img.loading = "lazy";
    img.onload = function () {
      frame.classList.add("ok");
      frame.dataset.src = it.img; frame.dataset.alt = alt;
      frame.dataset.cap = [it.title, it.medium, it.year].filter(Boolean).join(" \u00b7 ");
      frame.tabIndex = 0; frame.setAttribute("role", "button"); frame.setAttribute("aria-label", "View larger: " + it.title);
      var go = onOpen || function () { openLb(frame); };
      if (onOpen) frame.setAttribute("aria-label", it.pages && it.pages.length ? "Read " + it.title + " (" + it.pages.length + " pages)" : "Open " + it.title);
      frame.addEventListener("click", go);
      frame.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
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
  /* compact = uniform caption (title, one line of detail) so rows always line up.
     Notes, reader buttons and tags live on the full pages, not on the home page. */
  var homeCV = {};
  function tile(it, compact, key) {
    var f = el("figure", "tile rv" + (compact ? " compact" : ""));
    if (it.tags) f.dataset.tags = it.tags.join("|");
    var onOpen = null;
    if (compact && key === "comics" && it.pages && it.pages.length) onOpen = function () { openSeries(it); };
    else if (compact && key === "maps") onOpen = function () { var arr = W.maps.items; if (!homeCV.all) homeCV.all = makeChartViewer(arr); homeCV.all(arr.indexOf(it)); };
    else if (compact && key === "drawing") onOpen = function () {
      var arr = W.drawing.items.filter(function (d) { return d.img; });
      openList(arr.map(function (d) { return { src: d.img, alt: d.title, cap: [d.title, d.medium, d.year].filter(Boolean).join(" \u00b7 ") }; }), arr.indexOf(it));
    };
    var fr = mkFrame(it, "", onOpen);
    if (onOpen) fr.dataset.series = "1";
    if (compact && it.warn) fr.appendChild(el("span", "tag", esc(it.warn)));
    f.appendChild(fr);
    if (compact) {
      var isChart = key === "maps";
      /* three boxes: 1 title, 2 detail text (both centred), 3 buttons (aligned to the top) */
      var fc2 = el("figcaption", null,
        '<div class="c1"><span class="t">' + esc(it.title) + '</span></div>' +
        '<div class="c2"><span class="m">' + esc([it.medium, it.year].filter(Boolean).join(" \u00b7 ")) + "</span></div>");
      var act = el("div", "c3 act");
      var rb2 = readerBtn(it);
      if (rb2) { rb2.classList.add("sm"); act.appendChild(rb2); }
      else if (isChart) { /* charts: only the Buy button here, no link into the maps page */ }
      else {
        var more = el("a", "btn sm", isChart ? "View chart" : "More drawings"); more.href = isChart ? "maps.html" : "drawing.html"; act.appendChild(more);
      }
      if (isChart && it.buy) { var by = el("a", "btn sm red", "Buy \u00b7 " + esc(it.price || "") + " \u2192"); by.href = it.buy; by.rel = "noopener"; act.appendChild(by); }
      fc2.appendChild(act); f.appendChild(fc2);
      return f;
    }
    var fc = el("figcaption", null, caption(it) + warnTag(it)); var rb = readerBtn(it); if (rb) { rb.style.marginTop = ".7rem"; fc.appendChild(rb); }
    f.appendChild(fc);
    return f;
  }
  function row(it, i) {
    var r = el("article", "row rv" + (i % 2 ? " flip" : ""));
    r.appendChild(mkFrame(it, "half", it.pages && it.pages.length ? function () { openSeries(it); } : null));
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

  /* ---------- whole-chart viewer (price, buy button, previous/next through every chart); shared by the Maps page and the home page ---------- */
  function makeChartViewer(items, single) {
    var cd = el("div", "cd", '<button class="x" type="button" aria-label="Close">\u00d7</button><button class="pv" type="button" aria-label="Previous chart">\u2039</button><button class="nx" type="button" aria-label="Next chart">\u203a</button>' +
      '<div class="cd-in"><div class="cd-img"><img alt=""></div><div class="cd-txt"></div></div>');
    if (single) cd.classList.add("single");
    cd.setAttribute("role", "dialog"); cd.setAttribute("aria-modal", "true"); cd.setAttribute("aria-label", "Chart");
    document.body.appendChild(cd);
    var ci = 0, back = null;
    if (items.length < 2) { cd.querySelector(".pv").hidden = true; cd.querySelector(".nx").hidden = true; }
    function showChart(k) {
      ci = (k + items.length) % items.length; var it = items[ci];
      var im = cd.querySelector(".cd-img img"); im.src = it.img; im.alt = it.title;
      cd.querySelector(".cd-txt").innerHTML = '<span class="num"' + (items.length < 2 ? " hidden" : "") + '>' + (ci + 1) + " of " + items.length + "</span><h2>" + esc(it.title) + '</h2><p class="m">' +
        esc([it.medium, it.year].filter(Boolean).join(" \u00b7 ")) + "</p>" + (it.note ? "<p>" + esc(it.note) + "</p>" : "") +
        (it.buy ? '<div class="buy"><p class="price"><b>' + esc(it.price || "") + '</b><span>A2 print, 420 \u00d7 594 mm, unframed</span></p><a class="btn solid" href="' + esc(it.buy) + '" rel="noopener" target="_blank">Buy this print \u2192</a><p class="fine">Secure payment by Stripe. Delivery in Ireland only.</p></div>' : "");
      cd.scrollTop = 0;
    }
    function openChart(k) { back = document.activeElement; showChart(k); cd.classList.add("on"); document.body.classList.add("noscroll"); cd.querySelector(".x").focus(); }
    function closeChart() { cd.classList.remove("on"); document.body.classList.remove("noscroll"); if (back) back.focus(); }
    cd.querySelector(".x").addEventListener("click", closeChart);
    cd.querySelector(".pv").addEventListener("click", function () { showChart(ci - 1); });
    cd.querySelector(".nx").addEventListener("click", function () { showChart(ci + 1); });
    cd.addEventListener("click", function (e) { if (e.target === cd || e.target.classList.contains("cd-in") || e.target.classList.contains("cd-img")) closeChart(); });
    document.addEventListener("keydown", function (e) {
      if (!cd.classList.contains("on")) return;
      if (e.key === "Escape") closeChart(); else if (e.key === "ArrowRight") showChart(ci + 1); else if (e.key === "ArrowLeft") showChart(ci - 1);
    });
    return openChart;
  }

  /* ---------- charts page: hero, sale blurb, tiled gallery, whole-chart view with buy ---------- */
  function renderCharts(box, c) {
    box.className = "charts"; box.innerHTML = "";
    var items = c.items, wrap = el("div", "wrap");
    function viewBtn(cls, it, k, inner) {
      var b = el("button", cls, inner); b.type = "button"; b.setAttribute("aria-label", "View and buy " + it.title);
      b.addEventListener("click", function () { openChart(k); }); return b;
    }
    var hi = c.hero || 0, hero = items[hi];
    var hs = el("section", "chart-hero");
    hs.appendChild(el("div", "hero-head", '<h2>' + esc(hero.title) + '</h2><p class="m">' + esc([hero.medium, hero.year].filter(Boolean).join(" \u00b7 ")) + '</p>'));
    var hb = viewBtn("hero-img", hero, hi, ""); var him = document.createElement("img"); him.src = hero.img; him.alt = hero.title; hb.appendChild(him);
    hs.appendChild(hb);
    var hbuy = el("div", "hero-buy", (hero.note ? '<p>' + esc(hero.note) + '</p>' : '') +
      (c.method ? '<p class="method">' + esc(c.method) + '</p>' : '') +
      (hero.buy ? '<div class="buy"><p class="price"><b>' + esc(hero.price || "") + '</b><span>A2 print, 420 \u00d7 594 mm, unframed</span></p><a class="btn solid" href="' + esc(hero.buy) + '" rel="noopener" target="_blank">Buy this print \u2192</a><p class="fine">Secure payment by Stripe. Delivery in Ireland only.</p></div>' : ''));
    hs.appendChild(hbuy);
    wrap.appendChild(hs);
    if (c.sale) {
      wrap.appendChild(el("section", "chart-sale", "<h2>" + esc(c.sale.title) + "</h2><p>" + esc(c.sale.text) + '</p><p class="price"><b>' + esc(c.sale.price) + "</b><span>" + esc(c.sale.unit || "") + '</span></p><p class="fine">' + esc(c.sale.fine || "") + "</p>"));
    }
    var rest = []; items.forEach(function (it, k) { if (k !== hi) rest.push({ it: it, k: k }); });
    var Ls = rest.filter(function (r) { return r.it.wide; }), Ps = rest.filter(function (r) { return !r.it.wide; });
    /* reading order: landscape, portrait, portrait / portrait, portrait, landscape */
    var order = [Ls[0], Ps[0], Ps[1], Ps[2], Ps[3], Ls[1]].filter(Boolean);
    Ls.slice(2).concat(Ps.slice(4)).forEach(function (r) { order.push(r); });
    var grid = el("div", "chart-tiles");
    for (var g = 0; g < order.length; g += 3) {
      var rowItems = order.slice(g, g + 3), rowEl = el("div", "chart-row");
      rowEl.style.gridTemplateColumns = rowItems.map(function (x) { return x.it.wide ? "1.414fr" : "0.707fr"; }).join(" ");
      rowItems.forEach(function (r) {
        var it = r.it, t = viewBtn("ct" + (it.wide ? " wide" : ""), it, r.k, "");
        var im = document.createElement("img"); im.src = it.img; im.alt = it.title; im.loading = "lazy";
        var f = el("span", "tp"); f.appendChild(im); t.appendChild(f);
        t.title = it.title;
        rowEl.appendChild(t);
      });
      grid.appendChild(rowEl);
    }
    wrap.appendChild(grid); box.appendChild(wrap);

    var openChart = makeChartViewer(items);
  }

  /* ---------- galleries ---------- */
  document.querySelectorAll("[data-gallery]").forEach(function (box) {
    var c = W[box.getAttribute("data-gallery")]; if (!c) return;
    if (c.layout === "charts") { renderCharts(box, c); return; }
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
    ["comics", "maps", "drawing"].forEach(function (k) { W[k].items.forEach(function (it) { if (it.featured) feat.appendChild(tile(it, true, k)); }); });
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
  if (tl) tl.innerHTML = W.timeline.map(function (t) { return '<li class="rv"><span class="y">' + esc(t.y) + "</span><span>" + esc(t.t).replace("The Chart Room", '<a href="https://chart-room-ireland.netlify.app/" rel="noopener">The Chart Room</a>') + "</span></li>"; }).join("");

  /* ---------- compass (hero): the artist's own compass drawing ---------- */
  var rs = document.querySelector("[data-rose]");
  if (rs) { rs.innerHTML = '<img class="rose" src="images/compass.png" alt="" aria-hidden="true">'; rose = rs.querySelector(".rose"); }

  /* ---------- links / bits ---------- */
  document.querySelectorAll("[data-cv]").forEach(function (a) { a.href = S.cv || "cv.html"; a.hidden = false; });
  document.querySelectorAll("[data-social]").forEach(function (a) { a.href = S[a.getAttribute("data-social")] || "#"; });
  document.querySelectorAll("[data-email]").forEach(function (a) { a.href = "mailto:" + S.email; a.textContent = S.email; });
  document.querySelectorAll("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

  var form = document.getElementById("mailform");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var note = document.getElementById("mailnote"), btn = form.querySelector("button[type=submit]");
    var fd = new FormData(form); fd.set("subject", "Art website: " + form.topic.value);
    note.textContent = "Sending\u2026"; btn.disabled = true;
    fetch(form.action, { method: "POST", body: fd, headers: { Accept: "application/json" } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.success) { form.reset(); note.textContent = "Thanks, message sent. I\u2019ll reply soon."; }
        else throw new Error("fail");
      })
      .catch(function () { note.innerHTML = 'Sorry, that didn\u2019t send. Please email <a href="mailto:ohara.niall@gmail.com">ohara.niall@gmail.com</a> instead.'; })
      .then(function () { btn.disabled = false; });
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
