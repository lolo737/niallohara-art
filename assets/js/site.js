/* Builds header, footer, galleries, videos and the contact form from data/works.js.
   No build step, no dependencies. */
(function () {
  var S = window.SITE, W = window.WORKS;
  var pages = [
    ["index.html", "Home"], ["comics.html", "Comics"], ["maps.html", "Maps"],
    ["animation.html", "Animation"], ["drawing.html", "Drawing"],
    ["about.html", "About"], ["contact.html", "Contact"]
  ];
  var here = (location.pathname.split("/").pop() || "index.html");

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* header + footer */
  var hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.className = "site";
    hdr.innerHTML = '<div class="wrap"><a class="brand" href="index.html">Niall <span>O\u2019</span>Hara</a><nav class="main" aria-label="Main">' +
      pages.map(function (p) { return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : "") + ">" + p[1] + "</a>"; }).join("") + "</nav></div>";
  }
  var ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.className = "site";
    ftr.innerHTML = '<div class="wrap"><span>\u00a9 ' + new Date().getFullYear() + " " + esc(S.name) + ". All images and work are mine. Please ask before using them.</span>" +
      '<span><a href="' + S.instagram + '" rel="noopener">Instagram</a> \u00b7 <a href="' + S.imdb + '" rel="noopener">IMDb</a> \u00b7 <a href="mailto:' + S.email + '">Email</a> \u00b7 v' + esc(S.version) + "</span></div>";
  }

  /* lightbox */
  var lb = el("div", "lb");
  lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
  lb.innerHTML = '<button aria-label="Close">\u00d7</button><img alt=""><p></p>';
  document.body.appendChild(lb);
  function closeLb() { lb.classList.remove("on"); }
  lb.addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });
  function openLb(src, cap, alt) {
    lb.querySelector("img").src = src; lb.querySelector("img").alt = alt || "";
    lb.querySelector("p").textContent = cap || "";
    lb.classList.add("on");
  }

  /* tile */
  function tile(it, wide) {
    var f = el("figure", "tile");
    var frame = el("div", "frame");
    var img = new Image();
    img.alt = it.title + (it.medium ? " (" + it.medium + ")" : "");
    img.loading = "lazy";
    img.onload = function () {
      frame.setAttribute("tabindex", "0");
      frame.setAttribute("role", "button");
      frame.setAttribute("aria-label", "View larger: " + it.title);
      var open = function () { openLb(it.img, [it.title, it.medium, it.year].filter(Boolean).join(" \u00b7 "), img.alt); };
      frame.addEventListener("click", open);
      frame.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    };
    img.onerror = function () {
      img.remove();
      frame.style.cursor = "default";
      frame.appendChild(el("div", "ph", "<b>" + esc(it.title) + "</b><small>image coming soon</small>"));
    };
    img.src = it.img;
    frame.appendChild(img);
    f.appendChild(frame);
    var cap = el("figcaption");
    cap.innerHTML = '<div class="t">' + esc(it.title) + "</div>" +
      '<div class="m">' + esc([it.medium, it.year].filter(Boolean).join(" \u00b7 ")) + "</div>" +
      (it.note ? '<p class="n">' + esc(it.note) + "</p>" : "");
    f.appendChild(cap);
    return f;
  }

  /* galleries: <div data-gallery="comics"></div> */
  document.querySelectorAll("[data-gallery]").forEach(function (box) {
    var c = W[box.getAttribute("data-gallery")];
    if (!c) return;
    box.className = "gallery" + (c.layout === "wide" ? " wide" : "");
    c.items.forEach(function (it) { box.appendChild(tile(it)); });
    if (c.extra) {
      var href = S[c.extra.href] || c.extra.href;
      box.insertAdjacentHTML("afterend", '<p style="margin-top:2.5rem"><a class="btn solid" href="' + esc(href) + '" rel="noopener">' + esc(c.extra.text) + " \u2192</a></p>");
    }
  });
  document.querySelectorAll("[data-intro]").forEach(function (n) {
    var c = W[n.getAttribute("data-intro")]; if (c) n.textContent = c.intro;
  });

  /* featured on the home page */
  var feat = document.querySelector("[data-featured]");
  if (feat) {
    feat.className = "gallery";
    ["comics", "maps", "drawing"].forEach(function (k) {
      W[k].items.forEach(function (it) { if (it.featured) feat.appendChild(tile(it)); });
    });
  }

  /* videos: click to load, so the page stays fast and no tracking until you press play */
  var vb = document.querySelector("[data-videos]");
  if (vb) {
    vb.className = "videos";
    W.videos.forEach(function (v) {
      var f = el("figure", "vid");
      var b = el("button");
      b.type = "button";
      b.setAttribute("aria-label", "Play " + v.title);
      b.style.backgroundImage = "url(https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg)";
      b.addEventListener("click", function () {
        var i = document.createElement("iframe");
        i.src = "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0";
        i.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        i.allowFullscreen = true; i.title = v.title;
        f.replaceChild(i, b);
      });
      f.appendChild(b);
      f.appendChild(el("figcaption", null, esc(v.title) + (v.note ? "<span>" + esc(v.note) + "</span>" : "")));
      vb.appendChild(f);
    });
  }
  var cb = document.querySelector("[data-credits]");
  if (cb) cb.innerHTML = W.credits.map(function (c) { return '<li><b>' + esc(c.y) + "</b><span>" + esc(c.t) + "</span></li>"; }).join("");

  /* CV link only shows when you've set one */
  document.querySelectorAll("[data-cv]").forEach(function (a) {
    if (S.cv) { a.href = S.cv; a.hidden = false; } else { a.hidden = true; }
  });
  document.querySelectorAll("[data-social]").forEach(function (a) { a.href = S[a.getAttribute("data-social")] || "#"; });
  document.querySelectorAll("[data-email]").forEach(function (a) { a.href = "mailto:" + S.email; a.textContent = a.textContent || S.email; });

  /* contact: builds a mailto from the form, no server needed */
  var form = document.getElementById("mailform");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var topic = form.topic.value, msg = form.msg.value;
    location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(topic) + "&body=" + encodeURIComponent(msg);
  });
})();
