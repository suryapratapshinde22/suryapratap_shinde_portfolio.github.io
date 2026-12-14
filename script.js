/* =========================================================
   Suryapratap Shinde — portfolio interactions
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
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  };
  addEventListener("scroll", updateBar, { passive: true });
  addEventListener("resize", updateBar, { passive: true });
  updateBar();
}

/* ---------- active nav link on scroll ---------- */
const navLinks = $$("nav a[href^='#']");
const navSections = [...navLinks].map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if (navSections.length && "IntersectionObserver" in window) {
  const navIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = "#" + e.target.id;
        navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navSections.forEach(s => navIO.observe(s));
}

/* ---------- animated stat counters ---------- */
const statEls = $$("#stats b[data-count]");
function animateCount(el) {
  if (reduce) return;
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const suffix = el.dataset.suffix || "";
  const dur = 1400;
  const start = performance.now();
  const step = now => {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    const v = target * eased;
    el.textContent = v.toFixed(decimals) + suffix;
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = target.toFixed(decimals) + suffix;
  };
  requestAnimationFrame(step);
}
if (statEls.length && "IntersectionObserver" in window) {
  const statIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCount(e.target); statIO.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  statEls.forEach(el => statIO.observe(el));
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

const player = $("#player video");
const pcap   = $("#pcap");
const clips  = $("#clips");

function play(i) {
  if (!player || !V[i]) return;
  const [f, label] = V[i];
  const p = "assets/videos/" + f;
  player.poster = p + "-poster.jpg";
  player.src    = p + ".mp4";
  if (pcap) pcap.textContent = label;
  if (clips) clips.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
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
  play(1);
  if (player) player.pause();
}

/* ---------- video visible-only playback ---------- */
const vids = $$("video[data-inview]");
if (!reduce && "IntersectionObserver" in window && vids.length) {
  const io = new IntersectionObserver(entries => entries.forEach(e =>
    e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()
  ), { threshold: 0.4 });
  vids.forEach(v => io.observe(v));
}
if (reduce) {
  $$(".hero-media video").forEach(v => { v.removeAttribute("autoplay"); v.pause(); });
}

/* =========================================================
   PROJECTS DATA
   ========================================================= */
const PROJECTS = [
  {
    id: "aeroelastic",
    type: "Master's thesis · Technion",
    title: "Impact of Aerodynamic Modeling on Aeroelastic Simulations of Straight and Swept Wings",
    short: "Compared MRM (strip theory), FEMAP (panel method), and EZAir (Euler CFD) for static aeroelastic prediction of highly flexible Pazy wings (straight, 10°, and 20° swept).",
    cover: "assets/images/aeroelastic/pazy-wing.jpg",
    tags: ["Static aeroelasticity", "Pazy Wing Benchmark", "Model fidelity", "EZAir CFD"],
    stats: [
      { b: "3", s: "aerodynamic models" },
      { b: "0° / 10° / 20°", s: "sweep angles" },
      { b: "6", s: "structural mode shapes" }
    ],
    body: `
      <p>This thesis investigates how the choice of aerodynamic model changes the predicted static aeroelastic response of very flexible wings. The <b>Pazy wing benchmark</b> was used because it exhibits strong geometric nonlinearities and large deformations (tip deflections over 50% of the span), causing classical linear aeroelastic assumptions to fail.</p>
      <p>Three fidelity levels were compared against each other within a common linear modal structural framework, defined by the static aeroelastic equilibrium equation:</p>
      <p style="text-align:center; font-style:italic; background:#f4f7fc; padding:10px; border-radius:8px;">[GK] ξ̄ = [GF] = Φᵀ F̄ₐ</p>
      <ul>
        <li><b>MRM (Modal Rotation Method)</b> — Lowest fidelity. A nonlinear structural method for large deformations using strip theory with a rigid-wing constant C<sub>Lα</sub>. It does not resolve 3D or sweep effects.</li>
        <li><b>FEMAP (Panel Method)</b> — Intermediate fidelity. A potential-flow panel/doublet-lattice approach. It provides a good balance between accuracy and cost, updating loads with the deformed shape while keeping the aerodynamic surface planar.</li>
        <li><b>EZAir (Euler CFD)</b> — Highest fidelity. An implicit finite-volume Euler solver from ISCFDC. It resolves full 3D flow physics and captures the actual deformed geometry using a spline-based structural-aerodynamic coupling.</li>
      </ul>
      <h3>Structural modal basis</h3>
      <p>The same linear modal structural basis was used for all three aerodynamic approaches: six structural mode shapes extracted from <b>FEMAP</b> — 1st bending, 2nd bending, 1st torsion, 3rd bending, 1st in-plane bending, and a coupled bending–torsion mode. An <b>EZAir</b> visualisation of all six modes (3×2 grid, red/blue deformation) is also shown, alongside the individual FEMAP mode shapes in the gallery below.</p>
      <h3>Key Findings</h3>
      <p>For straight wings, structural nonlinearities dominate. However, for swept wings, the 3D aerodynamics becomes critical. Load errors occur if the deformed 3D geometry is not resolved properly, indicating that aerodynamic fidelity requirements scale with planform sweep and deformation level.</p>
    `,
    media: [
      { type: "img", src: "assets/images/aeroelastic/pazy-wing.jpg", cap: "Pazy wing benchmark undergoing large deformation" },
      { type: "img", src: "assets/images/aeroelastic/swept-models.jpg", cap: "Swept Wing Models (0°, 10°, 20°)" },
      { type: "img", src: "assets/images/aeroelastic/strip-theory.png", cap: "MRM strip-theory representation of the wing" },
      { type: "img", src: "assets/images/aeroelastic/mrm-method.png", cap: "Segmentation and reference lines in the Modal Rotation Method" },
      { type: "img", src: "assets/images/aeroelastic/femap-mesh.png", cap: "FEMAP panel method mesh for straight and 10° swept wings" },
      { type: "img", src: "assets/images/aeroelastic/ezair-flow.png", cap: "EZAir CFD flow visualization over straight wing" },
      { type: "img", src: "assets/images/aeroelastic/ezair-coupling.png", cap: "EZAir structural and aerodynamic grid coupling (20° sweep)" },
      { type: "img", src: "assets/images/aeroelastic/ezair-mode-shapes.png", cap: "EZAir mode shapes (all 6 modes)" },
      { type: "img", src: "assets/images/aeroelastic/mode-1.png", cap: "Mode 1: 1st bending (FEMAP)" },
      { type: "img", src: "assets/images/aeroelastic/mode-2.png", cap: "Mode 2: 2nd bending (FEMAP)" },
      { type: "img", src: "assets/images/aeroelastic/mode-3.png", cap: "Mode 3: 1st torsion (FEMAP)" },
      { type: "img", src: "assets/images/aeroelastic/mode-4.png", cap: "Mode 4: 3rd bending (FEMAP)" },
      { type: "img", src: "assets/images/aeroelastic/mode-5.png", cap: "Mode 5: 1st in-plane bending (FEMAP)" },
      { type: "img", src: "assets/images/aeroelastic/mode-6.png", cap: "Mode 6: Coupled bending and torsion (FEMAP)" },
      { type: "img", src: "assets/images/aeroelastic/lift-slope.png", cap: "Lift-curve slope with elastic twist (FEMAP mesh sensitivity)" },
      { type: "img", src: "assets/images/aeroelastic/twist.png", cap: "Twist angle comparison" },
      { type: "img", src: "assets/images/aeroelastic/displacement.png", cap: "Wing displacement comparison" }
    ],
    links: [
      { label: "IACAS 2026 Abstract", href: "#research" },
      { label: "Email about this work", href: "mailto:suryapratapshinde22@gmail.com", primary: true }
    ]
  },
  {
    id: "cavity",
    type: "MIT ADT & SETU research",
    title: "Detached Eddy Simulation of Flow over a Frontal Cavity",
    short: "2D axisymmetric frontal-cavity flows at Mach 2, 4 and 6: flow unsteadiness, bow-shock pulsation, pressure oscillations and thermal loading. Best Paper Award at ISRAADT 2022.",
    cover: "assets/images/cavity/temp-contour-1.jpeg",
    tags: ["DES", "k-ω SST", "ANSYS Fluent"],
    stats: [
      { b: "Mach 2–6", s: "freestream range" },
      { b: "DES", s: "turbulence model" },
      { b: "Best Paper", s: "ISRAADT 2022" }
    ],
    body: `
      <p>Frontal cavities in high-speed flight produce highly unsteady flow: a bow shock stands ahead of the cavity, and its interaction with the shear layer drives pressure and thermal oscillations on the cavity face. This work characterized that behaviour at Mach 2, 4 and 6 using Detached Eddy Simulation (DES) in ANSYS Fluent with the k-ω SST model.</p>
      <h3>Computational setup</h3>
      <ul>
        <li><b>Geometry:</b> 2D axisymmetric frontal cavity with a representative length-to-depth ratio.</li>
        <li><b>Domain and grid:</b> structured multi-block grid clustered near the cavity walls and the bow-shock region to resolve the shear layer and shock-boundary interaction.</li>
        <li><b>Turbulence model:</b> DES with the k-ω SST underlying RANS model.</li>
        <li><b>Freestream:</b> Mach 2, 4 and 6 at a fixed altitude/static temperature.</li>
      </ul>
      <h3>What was studied</h3>
      <ul>
        <li>Flow unsteadiness and bow-shock pulsation frequency</li>
        <li>Pressure oscillations on the cavity face</li>
        <li>Thermal loading and temperature contours</li>
        <li>Evolution of flow features across time stamps, visualised through Mach contours</li>
        <li>Scaling of oscillation behaviour with freestream Mach number</li>
      </ul>
      <p>The study produced 2D bow-shock contour animations and 3D flow-field animations that are embedded in the simulation reel above. It received the Best Paper Award at ISRAADT 2022 and was published at AIAA SciTech 2023.</p>
    `,
    media: [
      { type: "img", src: "assets/images/cavity/geometry.png", cap: "Frontal cavity geometry" },
      { type: "img", src: "assets/images/cavity/grid.png", cap: "Computational domain and structured grid for the 2D axisymmetric cavity" },
      { type: "img", src: "assets/images/cavity/mach-contours-timestamps.png", cap: "Flow features through Mach contours at different time stamps" },
      { type: "img", src: "assets/images/cavity/temp-contour-1.jpeg", cap: "Temperature contour" },
      { type: "img", src: "assets/images/cavity/temp-contour-2.jpeg", cap: "Temperature contour" },
      { type: "img", src: "assets/images/cavity/temp-contour-3.jpeg", cap: "Temperature contour" },
      { type: "video", src: "assets/videos/cavity-bow-shock-mach2.mp4", poster: "assets/videos/cavity-bow-shock-mach2-poster.jpg", cap: "Bow shock contours (2D simulation), Mach 2" },
      { type: "video", src: "assets/videos/cavity-bow-shock-mach4.mp4", poster: "assets/videos/cavity-bow-shock-mach4-poster.jpg", cap: "Bow shock contours (2D simulation), Mach 4" },
      { type: "video", src: "assets/videos/cavity-bow-shock-mach6.mp4", poster: "assets/videos/cavity-bow-shock-mach6-poster.jpg", cap: "Bow shock contours (2D simulation), Mach 6" },
      { type: "video", src: "assets/videos/cavity-flow-mach2.mp4", poster: "assets/videos/cavity-flow-mach2-poster.jpg", cap: "Flow field (3D simulation), Mach 2" },
      { type: "video", src: "assets/videos/cavity-flow-mach4.mp4", poster: "assets/videos/cavity-flow-mach4-poster.jpg", cap: "Flow field (3D simulation), Mach 4" },
      { type: "video", src: "assets/videos/cavity-flow-mach6.mp4", poster: "assets/videos/cavity-flow-mach6-poster.jpg", cap: "Flow field (3D simulation), Mach 6" }
    ],
    links: [
      { label: "AIAA SciTech 2023", href: "https://doi.org/10.2514/6.2023-0997", primary: true }
    ]
  },
  {
    id: "intake",
    type: "Avex Technology · internship",
    title: "Mixed-Compression Supersonic Intake Optimization",
    short: "Parametric study of ramp, cowl and diffuser angles using pressure recovery and mass-flow coefficient as metrics. Presented at IAES 2024.",
    cover: "assets/images/intake/mach-contour.png",
    tags: ["ANSYS Fluent", "Intake design", "Parametric study"],
    stats: [
      { b: "2D Planar", s: "configuration" },
      { b: "IAES 2024", s: "presented" },
      { b: "3", s: "geometry families" }
    ],
    body: `
      <p>The goal was to design and optimize a 2D planar mixed-compression supersonic intake for a representative flight condition, and to map how the primary geometric parameters influence performance.</p>
      <p>Ramp, cowl and diffuser angles were swept in a parametric campaign in ANSYS Fluent. Two performance metrics drove the trade study:</p>
      <ul>
        <li><b>Pressure recovery</b> — total-pressure ratio at the engine face.</li>
        <li><b>Mass-flow coefficient</b> — captured mass flow relative to the freestream tube.</li>
      </ul>
      <p>The best-performing geometry families were then examined across back-pressure cases to identify the onset of unstart and the stable operating range. The work was presented at IAES 2024.</p>
    `,
    media: [
      { type: "img", src: "assets/images/intake/domain-mesh.png", cap: "Intake computational domain and mesh" },
      { type: "img", src: "assets/images/intake/geometry.png", cap: "Intake geometry" },
      { type: "img", src: "assets/images/intake/mach-contour.png", cap: "Mach contour without back pressure" },
      { type: "img", src: "assets/images/intake/pressure-ratio.png", cap: "Pressure ratio along the inlet" },
      { type: "img", src: "assets/images/intake/back-pressure-cases.png", cap: "Back-pressure parametric cases" }
    ],
    links: [
      { label: "IAES 2024", href: "#research" }
    ]
  },
  {
    id: "bullet",
    type: "MIT ADT · FME Transactions 2023",
    title: "Bullets at Mach 2.0 Close to a Wall",
    short: "Compared NATO 5.56 mm, APM2 7.62 mm and AK-47 7.82 mm bullets at Mach 2.0 across wall-distance ratios (h/D) from 0.5 to 3.0.",
    cover: "assets/images/bullet/mach-contours-hd1.png",
    tags: ["Supersonic flow", "Wall proximity", "ANSYS Fluent"],
    stats: [
      { b: "3", s: "bullet geometries" },
      { b: "0.5–3.0", s: "wall-distance h/D" },
      { b: "k-ε", s: "turbulence model" }
    ],
    body: `
      <p>This study examined how proximity to a solid wall changes the aerodynamics of supersonic projectiles at Mach 2.0. Three real bullet geometries were compared:</p>
      <ul>
        <li>NATO 5.56 mm</li>
        <li>APM2 7.62 mm</li>
        <li>AK-47 7.82 mm</li>
      </ul>
      <p>Each was simulated across wall-distance ratios h/D from 0.5 to 3.0 on a structured grid with the k-ε turbulence model in ANSYS Fluent. Pressure-coefficient distributions along the bullet and aerodynamic coefficients were extracted as functions of h/D, revealing the wall-interference regime and where the effect becomes negligible.</p>
      <h3>What was measured</h3>
      <ul>
        <li>Mach contours and computational domain/grid near the wall</li>
        <li>Pressure coefficient along the bullet at h/D = 1.0 and 3.0</li>
        <li>Aerodynamic coefficients versus h/D</li>
      </ul>
      <p>Published in <b>FME Transactions</b>, Vol. 51, No. 1, 2023 (Salunke, Shinde, Gholap &amp; Sahoo).</p>
    `,
    media: [
      { type: "img", src: "assets/images/bullet/domain.png", cap: "Computational domain and grid near the wall" },
      { type: "img", src: "assets/images/bullet/mach-contours-hd1.png", cap: "Mach contours at h/D = 1.0, three bullets" },
      { type: "img", src: "assets/images/bullet/mach-contours-hd3.png", cap: "Mach contours at h/D = 3.0, three bullets" },
      { type: "img", src: "assets/images/bullet/cp-hd1.png", cap: "Pressure coefficient along the bullet, h/D = 1.0" },
      { type: "img", src: "assets/images/bullet/cp-hd3.png", cap: "Pressure coefficient along the bullet, h/D = 3.0" },
      { type: "img", src: "assets/images/bullet/coefficients.png", cap: "Aerodynamic coefficients versus h/D" }
    ],
    links: [
      { label: "FME Transactions paper", href: "https://www.researchgate.net/publication/369152924_Comparative_computational_analysis_of_NATO_556_mm_APM2_762_mm_and_AK-47_782_mm_bullet_moving_at_Mach_20_in_close_vicinity_to_the_wall", primary: true }
    ]
  },
  {
    id: "delta-wing",
    type: "BIT Mesra · internship",
    title: "2D Double-Delta Wing CFD Analysis",
    short: "Led a seven-member team studying a double-delta wing at subsonic speeds, with solver validation, grid-convergence studies and a technical report.",
    cover: "assets/images/delta-wing/delta-wing.png",
    tags: ["Structured mesh", "Grid convergence", "Team lead"],
    stats: [
      { b: "7", s: "team members" },
      { b: "Subsonic", s: "regime" },
      { b: "2D", s: "configuration" }
    ],
    body: `
      <p>The project studied a 2D double-delta wing at subsonic speeds. A seven-member team led by the author was responsible for the full CFD workflow: geometry preparation, structured meshing, solver validation, grid-convergence studies and technical reporting.</p>
      <h3>What was covered</h3>
      <ul>
        <li>Structured mesh generation for the double-delta planform</li>
        <li>Grid-convergence study to establish mesh independence</li>
        <li>Solver validation against reference data</li>
        <li>Presentation of the results in a formal technical report</li>
      </ul>
    `,
    media: [
      { type: "img", src: "assets/images/delta-wing/delta-wing.png", cap: "Double-delta wing geometry" }
    ],
    links: []
  },
  {
    id: "ram-combustor",
    type: "HEMRL Pune · internship",
    title: "Supersonic Intake and Ram-Combustor Outlet Flow",
    short: "Simulated intake and ram-combustor outlet flows for propulsion, assessing how freestream Mach number affects inlet performance and flow stability.",
    cover: "assets/images/ram-combustor/ram-combustor.png",
    tags: ["Propulsion", "ANSYS Fluent", "Ram-combustor"],
    stats: [
      { b: "Intake", s: "and combustor" },
      { b: "Multiple", s: "Mach cases" },
      { b: "HEMRL", s: "Pune" }
    ],
    body: `
      <p>This internship at HEMRL (High Energy Materials Research Laboratory, Pune) involved simulating intake and ram-combustor outlet flows for a propulsion application in ANSYS Fluent.</p>
      <p>The study assessed how the freestream Mach number affects both inlet performance and flow stability at the combustor outlet. It provided practical experience in supersonic propulsion flow modelling and the interpretation of numerical results for high-energy propulsion problems.</p>
    `,
    media: [
      { type: "img", src: "assets/images/ram-combustor/ram-combustor.png", cap: "Ram-combustor outlet flow" }
    ],
    links: []
  }
];

/* =========================================================
   PROJECTS — card grid + detail modal
   ========================================================= */
const projGrid   = $("#proj-grid");
const projModal  = $("#proj-modal");
const pmClose    = $("#pm-close");
const pmType     = $("#pm-type");
const pmTitle    = $("#pm-title");
const pmSub      = $("#pm-sub");
const pmTags     = $("#pm-tags");
const pmStats    = $("#pm-stats");
const pmBody     = $("#pm-body");
const pmMedia    = $("#pm-media");
const pmLinks    = $("#pm-links");

function renderCard(p) {
  const b = document.createElement("button");
  b.className = "proj-card";
  b.type = "button";
  b.setAttribute("aria-label", `Open project: ${p.title}`);
  b.innerHTML = `
    <div class="pc-media"><img src="${p.cover}" alt="" loading="lazy" decoding="async"></div>
    <div class="pc-body">
      <p class="pc-type">${p.type}</p>
      <h3>${p.title}</h3>
      <p>${p.short}</p>
      <div class="pc-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <span class="pc-more">Read more →</span>
    </div>`;
  b.addEventListener("click", () => openProject(p));
  return b;
}

if (projGrid) PROJECTS.forEach(p => projGrid.append(renderCard(p)));

function openProject(p) {
  if (!projModal) return;
  pmType.textContent  = p.type;
  pmTitle.textContent = p.title;
  pmSub.textContent   = p.short;
  pmTags.innerHTML = p.tags.map(t => `<span>${t}</span>`).join("");

  pmStats.innerHTML = (p.stats || []).map(s =>
    `<div><b>${s.b}</b><span>${s.s}</span></div>`
  ).join("");

  pmBody.innerHTML = p.body || "";

  pmMedia.innerHTML = "";
  (p.media || []).forEach(m => {
    const fig = document.createElement("figure");
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", `Enlarge: ${m.cap}`);
    if (m.type === "video") {
      fig.innerHTML = `
        <video src="${m.src}" poster="${m.poster || ""}" muted loop playsinline preload="metadata"></video>
        <figcaption>▶ ${m.cap}</figcaption>`;
      const v = fig.querySelector("video");
      fig.addEventListener("mouseenter", () => { if (!reduce) v.play().catch(() => {}); });
      fig.addEventListener("mouseleave", () => v.pause());
      fig.addEventListener("focus",      () => { if (!reduce) v.play().catch(() => {}); });
      fig.addEventListener("blur",       () => v.pause());
    } else {
      fig.innerHTML = `
        <img src="${m.src}" alt="${m.cap}" loading="lazy" decoding="async">
        <figcaption>${m.cap}</figcaption>`;
    }
    const open = () => {
      const lb = $("#lb");
      if (!lb) return;
      const im = lb.querySelector("img");
      const pEl = lb.querySelector("p");
      if (m.type === "video") {
        im.style.display = "none";
        let vEl = lb.querySelector("video");
        if (!vEl) {
          vEl = document.createElement("video");
          vEl.controls = true; vEl.playsInline = true;
          vEl.style.maxHeight = "78vh"; vEl.style.width = "auto"; vEl.style.margin = "auto";
          lb.insertBefore(vEl, im);
        }
        vEl.style.display = "block";
        vEl.src = m.src;
        vEl.poster = m.poster || "";
        vEl.play().catch(() => {});
        if (pEl) pEl.textContent = m.cap;
      } else {
        let vEl = lb.querySelector("video");
        if (vEl) { vEl.pause(); vEl.style.display = "none"; }
        im.style.display = "block";
        im.src = m.src; im.alt = m.cap;
        if (pEl) pEl.textContent = m.cap;
      }
      lb.showModal();
    };
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
    pmMedia.append(fig);
  });

  pmLinks.innerHTML = "";
  (p.links || []).forEach(l => {
    const a = document.createElement("a");
    a.href = l.href;
    a.textContent = l.label;
    if (l.primary) a.className = "primary";
    if (l.href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    pmLinks.append(a);
  });

  /* ---- "Next project" block ---- */
  const idx = PROJECTS.findIndex(x => x.id === p.id);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  if (next) {
    const a = document.createElement("a");
    a.className = "pm-next";
    a.href = "#projects";
    a.innerHTML = `
      <span><small>Next project →</small><br><strong>${next.title}</strong></span>
      <span aria-hidden="true">→</span>`;
    a.addEventListener("click", e => {
      e.preventDefault();
      projModal.close();
      setTimeout(() => {
        const card = [...document.querySelectorAll(".proj-card")]
          .find(c => c.textContent.includes(next.title));
        if (card) card.click();
      }, 140);
    });
    pmLinks.append(a);
  }

  if (typeof projModal.showModal === "function") projModal.showModal();
  const shell = projModal.querySelector(".pm-shell");
  if (shell) shell.scrollTop = 0;
}

if (projModal) {
  if (pmClose) pmClose.addEventListener("click", () => projModal.close());
  projModal.addEventListener("click", e => { if (e.target === projModal) projModal.close(); });
}

/* =========================================================
   GALLERY (figure masonry + filters + lightbox)
   ========================================================= */
const G = [
  // ---- cavity ----
  ["cavity", "geometry.png", "Frontal cavity geometry"],
  ["cavity", "grid.png", "Computational domain and structured grid for the 2D axisymmetric cavity"],
  ["cavity", "mach-contours-timestamps.png", "Flow features through Mach contours at different time stamps"],
  ["cavity", "temp-contour-1.jpeg", "Temperature contour"],
  ["cavity", "temp-contour-2.jpeg", "Temperature contour"],
  ["cavity", "temp-contour-3.jpeg", "Temperature contour"],
  // ---- bullet ----
  ["bullet", "domain.png", "Computational domain and grid near the wall"],
  ["bullet", "mach-contours-hd1.png", "Mach contours at h/D = 1.0, three bullets"],
  ["bullet", "mach-contours-hd3.png", "Mach contours at h/D = 3.0, three bullets"],
  ["bullet", "cp-hd1.png", "Pressure coefficient along the bullet, h/D = 1.0"],
  ["bullet", "cp-hd3.png", "Pressure coefficient along the bullet, h/D = 3.0"],
  ["bullet", "coefficients.png", "Aerodynamic coefficients versus h/D"],
  // ---- intake ----
  ["intake", "domain-mesh.png", "Intake computational domain and mesh"],
  ["intake", "geometry.png", "Intake geometry"],
  ["intake", "mach-contour.png", "Mach contour without back pressure"],
  ["intake", "pressure-ratio.png", "Pressure ratio along the inlet"],
  ["intake", "back-pressure-cases.png", "Back-pressure parametric cases"],
  // ---- aeroelastic ----
  ["aeroelastic", "flow-field.png", "Flow field around the wing, Mach number and pressure"],
  ["aeroelastic", "mesh.png", "Wing surface mesh"],
  ["aeroelastic", "ezair-mode-shapes.png", "EZAir mode shapes (all 6 modes)"],
  ["aeroelastic", "mode-1.png", "Mode 1: 1st bending (FEMAP)"],
  ["aeroelastic", "mode-2.png", "Mode 2: 2nd bending (FEMAP)"],
  ["aeroelastic", "mode-3.png", "Mode 3: 1st torsion (FEMAP)"],
  ["aeroelastic", "mode-4.png", "Mode 4: 3rd bending (FEMAP)"],
  ["aeroelastic", "mode-5.png", "Mode 5: 1st in-plane bending (FEMAP)"],
  ["aeroelastic", "mode-6.png", "Mode 6: Coupled bending and torsion (FEMAP)"],
  ["aeroelastic", "lift-slope.png", "Lift-curve slope with elastic twist: FEMAP, MRM, EZAir"],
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
      const pEl = lb.querySelector("p");
      const vEl = lb.querySelector("video");
      if (vEl) { vEl.pause(); vEl.style.display = "none"; }
      if (im) { im.style.display = "block"; im.src = src; im.alt = cap; }
      if (pEl) pEl.textContent = cap;
      lb.showModal();
    };
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
    mas.append(fig);
  });
  if (filters) filters.querySelectorAll("button").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.c === cat))
  );
}

if (filters) {
  Object.entries(CATS).forEach(([k, v]) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.c = k; b.textContent = v;
    b.addEventListener("click", () => draw(k));
    filters.append(b);
  });
  draw("all");
}

if (lb) {
  const closeBtn = lb.querySelector("button");
  if (closeBtn) closeBtn.addEventListener("click", () => lb.close());
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", () => {
    const v = lb.querySelector("video");
    if (v) { v.pause(); v.removeAttribute("src"); }
  });
}

/* ---------- reveal on scroll ---------- */
if (!reduce && "IntersectionObserver" in window) {
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("revealed");
        revealIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".proj-card, .pub, .tools > div, .timeline article, .edu > div").forEach(el => {
    el.classList.add("reveal-me");
    revealIO.observe(el);
  });
}

/* =========================================================
   INTERACTIVE LAYER
   ========================================================= */

/* ---------- 1. Hero flow canvas ---------- */
(function initFlow() {
  const canvas = $("#flow-canvas");
  if (!canvas || reduce) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0, dpr = Math.min(devicePixelRatio || 1, 2);
  const particles = [];
  const N = 90;

  function resize() {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener("resize", resize);

  for (let i = 0; i < N; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0.6 + Math.random() * 1.4,
      vy: (Math.random() - 0.5) * 0.6,
      life: Math.random(),
      hue: 200 + Math.random() * 80,
      size: 1 + Math.random() * 1.6
    });
  }

  function field(x, y, t) {
    const cx = w * 0.62, cy = h * 0.45;
    const dx = x - cx, dy = y - cy;
    const d2 = dx * dx + dy * dy + 1;
    const swirl = 38 / Math.sqrt(d2);
    const fx = 1.0;
    const fy = Math.sin((y + t * 18) / 46) * 0.35 + (-dy * swirl * 0.008) + (dx * swirl * 0.004);
    return [fx, fy];
  }

  let raf = 0;
  const t0 = performance.now();
  function frame(now) {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, w, h);

    const g = ctx.createRadialGradient(w * 0.7, h * 0.4, 10, w * 0.7, h * 0.4, Math.max(w, h) * 0.8);
    g.addColorStop(0, "rgba(43,60,255,0.06)");
    g.addColorStop(1, "rgba(43,60,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (const p of particles) {
      const [fx, fy] = field(p.x, p.y, t);
      p.vx += fx * 0.06;
      p.vy += fy * 0.06;
      p.vx *= 0.97;
      p.vy *= 0.97;
      p.x += p.vx;
      p.y += p.vy;
      p.life += 0.004;

      if (p.x > w + 20 || p.y < -20 || p.y > h + 20 || p.life > 1) {
        p.x = -10;
        p.y = Math.random() * h;
        p.vx = 0.6 + Math.random() * 1.4;
        p.vy = (Math.random() - 0.5) * 0.4;
        p.life = 0;
      }

      const alpha = Math.sin(p.life * Math.PI) * 0.7;
      ctx.strokeStyle = `hsla(${p.hue},90%,58%,${alpha})`;
      ctx.lineWidth = p.size;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 4, p.y - p.vy * 4);
      ctx.stroke();
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { if (!raf) raf = requestAnimationFrame(frame); }
        else { cancelAnimationFrame(raf); raf = 0; }
      });
    }, { threshold: 0.05 });
    io.observe(canvas);
  }
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", e => {
    if (e.matches) { cancelAnimationFrame(raf); raf = 0; canvas.style.display = "none"; }
  });
})();

/* ---------- 2. Live HUD ---------- */
(function initHUD() {
  const visitedEl = $("#hud-visited");
  const sectionEl = $("#hud-section");
  const timeEl    = $("#hud-time");
  const t0 = performance.now();
  const seen = new Set();
  const sectionIds = ["reel", "projects", "gallery", "research", "experience", "contact"];
  const sectionMap = {
    top: "hero", hero: "hero", about: "about", reel: "simulations",
    projects: "projects", gallery: "gallery", tools: "toolkit",
    research: "research", experience: "experience", contact: "contact"
  };

  function tickTime() {
    if (timeEl) {
      const s = ((performance.now() - t0) / 1000).toFixed(1);
      timeEl.textContent = s + "s";
    }
    if (!reduce) requestAnimationFrame(tickTime);
  }
  if (timeEl && !reduce) requestAnimationFrame(tickTime);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const id = e.target.id || "top";
          seen.add(id);
          if (sectionEl) sectionEl.textContent = sectionMap[id] || id;
          if (visitedEl) visitedEl.textContent = `Visited ${seen.size} of 7 sections`;
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "hero", "about", ...sectionIds, "tools"].forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }
})();

/* ---------- 3. Section counter 00 / 06 ---------- */
(function initCounter() {
  const curEl = $("#sc-cur");
  const totalEl = $("#sc-total");
  const ids = ["top", "reel", "projects", "gallery", "research", "experience", "contact"];
  if (totalEl) totalEl.textContent = String(ids.length - 1).padStart(2, "0");

  if (!("IntersectionObserver" in window) || !curEl) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const idx = Math.max(0, ids.indexOf(e.target.id));
        curEl.textContent = String(idx).padStart(2, "0");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
})();

/* ---------- 4. Optional click sound (off by default) ---------- */
(function initSound() {
  const btn = $("#audio-toggle");
  if (!btn) return;
  let ctx = null;
  let on = false;

  function beep(freq = 660, dur = 0.07, vol = 0.04) {
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.value = vol;
    o.connect(g); g.connect(ctx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.stop(ctx.currentTime + dur);
  }

  function ensure() {
    if (ctx) return;
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch {}
  }

  btn.addEventListener("click", () => {
    on = !on;
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "♪ Sound on" : "♪ Sound off";
    if (on) ensure();
  });

  document.addEventListener("click", e => {
    if (!on || !ctx) return;
    const t = e.target;
    if (t.closest(".proj-card, .clip, .chips button, .btn, .masonry figure, .pm-links a, .pm-next")) {
      beep(680, 0.06, 0.03);
    }
  }, true);
})();
