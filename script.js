/* =========================================================
   Portfolio interactions
   ========================================================= */

const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- footer year ---------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- mobile menu ---------- */
const menu = $(".menu");
const nav  = $("nav");

if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", e => {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- scroll progress bar ---------- */
const bar = $("#bar");
if (bar) {
  const updateBar = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = pct + "%";
  };
  addEventListener("scroll", updateBar, { passive: true });
  addEventListener("resize", updateBar, { passive: true });
  updateBar();
}

/* ---------- simulation reel ---------- */
const V = [
  ["cavity-bow-shock-mach2", "Bow shock contours (2D simulation), Mach 2"],
  ["cavity-bow-shock-mach4", "Bow shock contours (2D simulation), Mach 4"],
  ["cavity-bow-shock-mach6", "Bow shock contours (2D simulation), Mach 6"],
  ["cavity-flow-mach2",      "Flow field (3D simulation), Mach 2"],
  ["cavity-flow-mach4",      "Flow field (3D simulation), Mach 4"],
  ["cavity-flow-mach6",      "Flow field (3D simulation), Mach 6"]
];

const player = $("#player video") || $("#player");
const pcap   = $("#pcap");
const clips  = $("#clips");

function play(i) {
  if (!player || !V[i]) return;
  const [f, label] = V[i];
  const p = "assets/videos/" + f;

  player.poster = p + "-poster.jpg";
  player.src    = p + ".mp4";
  if (pcap) pcap.textContent = label;

  if (clips) {
    clips.querySelectorAll("button").forEach((b, j) => {
      b.setAttribute("aria-pressed", String(j === i));
    });
  }

  if (!reduce) player.play().catch(() => {});
}

if (clips) {
  V.forEach(([f, label], i) => {
    const b = document.createElement("button");
    b.className = "clip";
    b.type = "button";
    b.innerHTML = `
      <img src="assets/videos/${f}-poster.jpg" alt="" loading="lazy" decoding="async">
      <span>${label}</span>`;
    b.addEventListener("click", () => play(i));
    clips.append(b);
  });
  // initial state: show Mach 4 clip but paused
  play(1);
  if (player) player.pause();
}

/* ---------- play project/hero videos only while visible ---------- */
const vids = $$("video[data-inview]");
if (!reduce && "IntersectionObserver" in window && vids.length) {
  const io = new IntersectionObserver(
    entries => entries.forEach(e =>
      e.isIntersecting
        ? e.target.play().catch(() => {})
        : e.target.pause()
    ),
    { threshold: 0.4 }
  );
  vids.forEach(v => io.observe(v));
}
if (reduce) {
  $$(".hero-media video").forEach(v => {
    v.removeAttribute("autoplay");
    v.pause();
  });
}

/* ---------- figure gallery ---------- */
const G = [
  ["cavity", "geometry.png", "Frontal cavity geometry"],
  ["cavity", "temp-contour-1.jpeg", "Temperature contour"],
  ["cavity", "temp-contour-2.jpeg", "Temperature contour"],
  ["cavity", "temp-contour-3.jpeg", "Temperature contour"],
  ["bullet", "domain.png", "Computational domain and grid near the wall"],
  ["bullet", "mach-contours-hd1.png", "Mach contours at h/D = 1.0, three bullets"],
  ["bullet", "mach-contours-hd3.png", "Mach contours at h/D = 3.0, three bullets"],
  ["bullet", "cp-hd1.png", "Pressure coefficient along the bullet, h/D = 1.0"],
  ["bullet", "cp-hd3.png", "Pressure coefficient along the bullet, h/D = 3.0"],
  ["bullet", "coefficients.png", "Aerodynamic coefficients versus h/D"],
  ["intake", "domain-mesh.png", "Intake computational domain and mesh"],
  ["intake", "geometry.png", "Intake geometry"],
  ["intake", "mach-contour.png", "Mach contour without back pressure"],
  ["intake", "pressure-ratio.png", "Pressure ratio along the inlet"],
  ["intake", "back-pressure-cases.png", "Back-pressure parametric cases"],
  ["aeroelastic", "flow-field.png", "Flow field around the wing, Mach number and pressure"],
  ["aeroelastic", "mesh.png", "Wing surface mesh"],
  ["aeroelastic", "mode-shapes.png", "Wing mode shapes overview"],
  ["aeroelastic", "mode-a.png", "Mode 1: First bending mode shape"],
  ["aeroelastic", "mode-b.png", "Mode 2: Second bending mode shape"],
  ["aeroelastic", "mode-c.png", "Mode 3: First torsion mode shape"],
  ["aeroelastic", "lift-slope.png", "Lift-curve slope with elastic twist: FEMAP, MRM, EZair"],
  ["aeroelastic", "twist.png", "Twist angle comparison"],
  ["aeroelastic", "displacement.png", "Wing displacement comparison"],
  ["aeroelastic", "swept-displacement.png", "Wing displacement versus sweep angle"],
  ["aeroelastic", "swept-twist.png", "Twist angle versus sweep angle"],
  ["aeroelastic", "swept-lift-slope.png", "Lift-curve slope versus sweep angle"]
];

const CATS = {
  all:        "All",
  aeroelastic:"Aeroelasticity",
  intake:     "Supersonic intake",
  cavity:     "Frontal cavity",
  bullet:     "Bullets near a wall"
};

const mas     = $("#masonry");
const filters = $("#filters");
const lb      = $("#lb");

function draw(cat) {
  if (!mas) return;
  mas.innerHTML = "";

  G.filter(g => cat === "all" || g[0] === cat).forEach(([c, f, cap]) => {
    const fig = document.createElement("figure");
    const src = `assets/images/${c}/${f}`;
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", `Enlarge figure: ${cap}`);
    fig.innerHTML = `
      <img src="${src}" alt="${cap}" loading="lazy" decoding="async">
      <figcaption>${cap}</figcaption>`;

    const open = () => {
      if (!lb) return;
      const im = lb.querySelector("img");
      const p  = lb.querySelector("p");
      if (im) { im.src = src; im.alt = cap; }
      if (p) p.textContent = cap;
      if (typeof lb.showModal === "function") lb.showModal();
    };
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    mas.append(fig);
  });

  if (filters) {
    filters.querySelectorAll("button").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.c === cat));
    });
  }
}

if (filters) {
  Object.entries(CATS).forEach(([k, v]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.c = k;
    b.textContent = v;
    b.addEventListener("click", () => draw(k));
    filters.append(b);
  });
  draw("all");
}

/* ---------- lightbox controls ---------- */
if (lb) {
  const closeBtn = lb.querySelector("button");
  if (closeBtn) closeBtn.addEventListener("click", () => lb.close());

  lb.addEventListener("click", e => {
    if (e.target === lb) lb.close();
  });

  lb.addEventListener("cancel", () => {
    // allow native Esc close (default behavior); nothing to do
  });
}
