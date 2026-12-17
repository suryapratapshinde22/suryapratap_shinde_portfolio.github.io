const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(hover: none)").matches;
let mach = 0.3;
$("#year").textContent = new Date().getFullYear();

/* ---------- loader ---------- */
(function () {
  const pct = $("#pct"), t0 = performance.now(), dur = reduce ? 1 : 1100;
  (function tick(now) {
    const p = Math.min(1, (now - t0) / dur);
    pct.textContent = Math.round(p * 100);
    if (p < 1) return requestAnimationFrame(tick);
    $("#loader").classList.add("done"); document.body.classList.add("ready");
    $$("h1 i").forEach(e => { e.style.transform = "none"; e.style.opacity = 1; });
  })(t0);
})();

/* ---------- headline word reveal ---------- */
$$("[data-split]").forEach(h => {
  let k = 0;
  [...h.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => {
        if (!w.trim()) return f.append(" ");
        const o = document.createElement("span"), s = document.createElement("span");
        o.className = "w"; s.textContent = w; s.style.transitionDelay = (k++ * 90) + "ms"; o.append(s); f.append(o);
      });
      n.replaceWith(f);
    } else if (n.tagName === "I") {
      n.style.cssText = "opacity:0;transform:translateY(40%);transition:opacity 1s .45s,transform 1s .45s cubic-bezier(.2,.8,.2,1)";
    }
  });
});

/* ---------- menu, scroll bar, Mach HUD ---------- */
const menu = $(".menu"), nav = $("nav");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } };
function onScroll() {
  const h = document.documentElement, p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  $("#bar").style.width = p * 100 + "%";
  mach = 0.3 + p * 5.7;
  $("#mk").style.bottom = (p * 100) + "%";
  $("#mval").textContent = mach.toFixed(1);
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const CH = ["Hello", "Simulations", "Work", "Figures", "Research", "Path", "Contact"];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const ch = e.target.dataset.ch, i = CH.indexOf(ch) + 1;
  $("#cn").textContent = String(i).padStart(2, "0"); $("#ct").textContent = ch;
  $$("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("[data-ch]").forEach(s => io.observe(s));
const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rvIO.unobserve(e.target); } }), { threshold: .15 });
$$(".rv").forEach(e => rvIO.observe(e));

/* ---------- flow field canvas: the cursor is the body in the stream ---------- */
(function () {
  const cv = $("#flow"); if (reduce) return;
  const c = cv.getContext("2d"), M = { x: 0, y: 0, tx: 0, ty: 0, last: 0 };
  let W, H, d, P = [], t = 0;
  const spawn = (p, fresh) => { p.x = fresh ? Math.random() * W : -5; p.y = Math.random() * H; p.px = p.x; p.py = p.y; };
  function init() {
    d = Math.min(devicePixelRatio || 1, 1.5); W = cv.width = innerWidth * d; H = cv.height = innerHeight * d;
    P = Array.from({ length: Math.min(850, Math.floor(innerWidth * innerHeight / 2000)) }, () => { const p = {}; spawn(p, true); return p; });
    M.x = M.tx = W / 2; M.y = M.ty = H / 2; c.fillStyle = "#05070e"; c.fillRect(0, 0, W, H);
  }
  init(); addEventListener("resize", init);
  addEventListener("pointermove", e => { M.tx = e.clientX * d; M.ty = e.clientY * d; M.last = performance.now(); });
  const jet = v => `hsla(${240 - 240 * Math.min(1, Math.max(0, v))},95%,58%,.7)`;
  (function frame(now) {
    requestAnimationFrame(frame); if (document.hidden) return;
    t += .008;
    if (now - M.last > 2500) { M.tx = W * (.55 + .3 * Math.sin(t * .7)); M.ty = H * (.5 + .25 * Math.sin(t * 1.3)); }
    M.x += (M.tx - M.x) * .08; M.y += (M.ty - M.y) * .08;
    c.fillStyle = "rgba(5,7,14,.14)"; c.fillRect(0, 0, W, H);
    const R = 64 * d, s = (1.2 + mach * .75) * d; c.lineWidth = d;
    for (const p of P) {
      let vx = s, vy = Math.sin(p.x * .003 / d + t + p.y * .002 / d) * .3 * s;
      const dx = p.x - M.x, dy = p.y - M.y, r2 = dx * dx + dy * dy;
      if (r2 < R * R * 16) {
        const r = Math.sqrt(r2) + 1, k = R * R / (r2 + 1);
        vy += dy / r * k * s * 1.5; vx *= Math.max(.2, 1 - k * .6); vx += Math.abs(dy) / r * k * s * .8;
        if (r < R * .8) { spawn(p); continue; }
      }
      p.px = p.x; p.py = p.y; p.x += vx; p.y += vy;
      c.strokeStyle = jet((Math.hypot(vx, vy) / s - 1) * 1.2 + .15);
      c.beginPath(); c.moveTo(p.px, p.py); c.lineTo(p.x, p.y); c.stroke();
      if (p.x > W || p.y < 0 || p.y > H) spawn(p);
    }
  })(0);
})();

/* ---------- cursor, hover preview, magnetic buttons, hero tilt ---------- */
const cur = $("#cursor"), peek = $("#peek"), pimg = peek.querySelector("img");
const mp = { x: 0, y: 0, cx: 0, cy: 0, px: 0, py: 0 };
if (!touch) {
  addEventListener("pointermove", e => { mp.x = e.clientX; mp.y = e.clientY; cur.style.opacity = 1; });
  document.addEventListener("mouseover", e => cur.classList.toggle("big", !!e.target.closest("a,button,figure,.row")));
  (function loop() {
    mp.cx += (mp.x - mp.cx) * .22; mp.cy += (mp.y - mp.cy) * .22; mp.px += (mp.x - mp.px) * .12; mp.py += (mp.y - mp.py) * .12;
    cur.style.transform = `translate(${mp.cx}px,${mp.cy}px)`;
    peek.style.left = (mp.px + 30) + "px"; peek.style.top = (mp.py - 120) + "px";
    requestAnimationFrame(loop);
  })();
  $$(".mag").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener("pointerleave", () => b.style.transform = "");
  });
  if (!reduce) addEventListener("pointermove", e => {
    const w = $("#tilt").style; w.setProperty("--ry", ((e.clientX / innerWidth - .5) * 8) + "deg"); w.setProperty("--rx", ((.5 - e.clientY / innerHeight) * 6) + "deg");
  });
}

/* ---------- videos always play on their own ---------- */
const vio = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: .2 });
function auto(v) { v.muted = true; v.loop = true; v.playsInline = true; vio.observe(v); }
function mkVideo(f, cls) {
  const v = document.createElement("video"); v.src = VID + f + ".mp4"; v.poster = VID + f + "-poster.jpg"; v.preload = "metadata"; auto(v); return v;
}
$$(".window video").forEach(auto);
addEventListener("pointerdown", () => $$("video").forEach(v => { if (v.paused && v.getBoundingClientRect().top < innerHeight && !v.closest("dialog:not([open])")) v.play().catch(() => {}); }), { once: true });

/* ---------- dialogs ---------- */
const pm = $("#pm"), lb = $("#lb");
[pm, lb].forEach(dl => {
  dl.querySelector(".x").onclick = () => dl.close();
  dl.addEventListener("click", e => { if (e.target === dl) dl.close(); });
  dl.addEventListener("close", () => dl.querySelectorAll("video").forEach(v => { v.pause(); if (dl === lb) v.removeAttribute("src"); }));
});
function openLB(src, cap, isVid) {
  const im = lb.querySelector("img"), v = lb.querySelector("video");
  im.style.display = isVid ? "none" : "block"; v.style.display = isVid ? "block" : "none";
  if (isVid) { v.src = src; v.play().catch(() => {}); } else { im.src = src; im.alt = cap; }
  lb.querySelector("p").textContent = cap; lb.showModal();
}

/* ---------- simulation reel ---------- */
VIDS.forEach(([f, m, dim]) => {
  const fig = document.createElement("figure"), cap = vcap(m, dim); fig.className = "vc"; fig.tabIndex = 0;
  fig.append(mkVideo(f)); fig.insertAdjacentHTML("beforeend", `<figcaption>${dim === "2D" ? "2D bow shock" : "3D flow field"} · ${m}</figcaption>`);
  const open = () => openLB(VID + f + ".mp4", cap, true);
  fig.onclick = open; fig.onkeydown = e => { if (e.key === "Enter") open(); };
  $("#vgrid").append(fig);
});

/* ---------- projects ---------- */
PROJECTS.forEach(p => {
  const b = document.createElement("button"); b.className = "row";
  b.innerHTML = `${p.cover ? `<img class="th" src="${p.cover}" alt="">` : ""}<span class="n">${p.n}</span><span class="t">${p.title}</span><span class="y">${p.type}<br>${p.year}</span><span class="a">↗</span>`;
  b.onmouseenter = () => { if (p.cover) { pimg.src = p.cover; peek.classList.add("show"); } };
  b.onmouseleave = () => peek.classList.remove("show");
  b.onclick = () => { peek.classList.remove("show"); openProject(p); };
  $("#rows").append(b);
});
function openProject(p) {
  $("#pm-t").textContent = p.type + " · " + p.year; $("#pm-h").textContent = p.title; $("#pm-s").textContent = p.short;
  $("#pm-g").innerHTML = p.tags.map(t => `<span>${t}</span>`).join("");
  $("#pm-st").innerHTML = p.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");
  $("#pm-b").innerHTML = p.body;
  const m = $("#pm-m"); m.innerHTML = "";
  if (p.videos) VIDS.forEach(([f, mm, dim]) => {
    const fig = document.createElement("figure"); fig.append(mkVideo(f)); fig.insertAdjacentHTML("beforeend", `<figcaption>${vcap(mm, dim)}</figcaption>`);
    fig.onclick = () => openLB(VID + f + ".mp4", vcap(mm, dim), true); m.append(fig);
  });
  G.filter(g => g[0] === p.cat).forEach(([c, f, cap]) => {
    const fig = document.createElement("figure"), src = `${IMG}${c}/${f}`;
    fig.innerHTML = `<img src="${src}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption>`; fig.onclick = () => openLB(src, cap); m.append(fig);
  });
  $("#pm-l").innerHTML = p.links.map((l, i) => `<a class="btn ${i ? "" : "solid"}" href="${l[1]}" ${l[1].startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${l[0]} ↗</a>`).join("");
  pm.showModal(); pm.querySelector(".pm-in").scrollTop = 0;
}

/* ---------- gallery ---------- */
function draw(cat) {
  const m = $("#masonry"); m.innerHTML = "";
  G.filter(g => cat === "all" || g[0] === cat).forEach(([c, f, cap]) => {
    const fig = document.createElement("figure"), src = `${IMG}${c}/${f}`; fig.tabIndex = 0;
    fig.innerHTML = `<img src="${src}" alt="${cap}" loading="lazy" decoding="async"><figcaption>${cap}</figcaption>`;
    fig.onclick = () => openLB(src, cap); fig.onkeydown = e => { if (e.key === "Enter") openLB(src, cap); }; m.append(fig);
  });
  $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === cat));
}
Object.entries(CATS).forEach(([k, v]) => { const b = document.createElement("button"); b.dataset.c = k; b.textContent = v; b.onclick = () => draw(k); $("#filters").append(b); });
draw("all");

/* ---------- research ---------- */
$("#pubs").innerHTML = PUBS.map(([k, y, t, v, l]) => `<div class="item"><time>${y}</time><div><b>${t}</b><p>${k}. ${v}</p>${l ? `<a href="${l}" target="_blank" rel="noopener">View ↗</a>` : ""}</div></div>`).join("");
$("#posters").innerHTML = POSTERS.map(([y, t, v, img, pdf]) => `<div class="item"><time>${y}</time><div><b>${t}</b><p>${v}</p>${img ? `<a href="${pdf}" target="_blank" rel="noopener"><img src="${img}" alt="Poster preview" loading="lazy"></a>` : ""}${pdf ? `<a href="${pdf}" target="_blank" rel="noopener">Open poster ↗</a>` : ""}</div></div>`).join("");
