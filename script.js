const $ = s => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#year").textContent = new Date().getFullYear();
// mobile menu
const menu = $(".menu"), nav = $("nav");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });
// scroll progress bar
addEventListener("scroll", () => {
const h = document.documentElement;
$("#bar").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
}, { passive: true });
// simulation reel
const V = [
["cavity-bow-shock-mach2", "Bow shock contours (2D simulation), Mach 2"],
["cavity-bow-shock-mach4", "Bow shock contours (2D simulation), Mach 4"],
["cavity-bow-shock-mach6", "Bow shock contours (2D simulation), Mach 6"],
["cavity-flow-mach2", "Flow field (3D simulation), Mach 2"],
["cavity-flow-mach4", "Flow field (3D simulation), Mach 4"],
["cavity-flow-mach6", "Flow field (3D simulation), Mach 6"]
];
const player = $("#player"), pcap = $("#pcap"), clips = $("#clips");
function play(i) {
const [f, label] = V[i], p = "assets/videos/" + f;
player.poster = p + "-poster.jpg"; player.src = p + ".mp4"; pcap.textContent = label;
clips.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
if (!reduce) player.play().catch(() => {});
}
V.forEach(([f, label], i) => {
const b = document.createElement("button");
b.className = "clip"; b.type = "button";
b.innerHTML = `<img src="assets/videos/${f}-poster.jpg" alt="" loading="lazy"><span>${label}</span>`;
b.addEventListener("click", () => play(i));
clips.append(b);
});
play(1); player.pause();
// play project and hero videos only while visible
const vids = document.querySelectorAll("video[data-inview]");
if (!reduce && "IntersectionObserver" in window) {
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .4 });
vids.forEach(v => io.observe(v));
}
if (reduce) document.querySelectorAll(".hero-media video").forEach(v => { v.removeAttribute("autoplay"); v.pause(); });
// figure gallery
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
const CATS = { all: "All", aeroelastic: "Aeroelasticity", intake: "Supersonic intake", cavity: "Frontal cavity", bullet: "Bullets near a wall" };
const mas = $("#masonry"), filters = $("#filters"), lb = $("#lb");
function draw(cat) {
mas.innerHTML = "";
G.filter(g => cat === "all" || g[0] === cat).forEach(([c, f, cap]) => {
const fig = document.createElement("figure"), src = `assets/images/${c}/${f}`;
fig.innerHTML = `<img src="${src}" alt="${cap}" loading="lazy" decoding="async"><figcaption>${cap}</figcaption>`;
fig.addEventListener("click", () => { lb.querySelector("img").src = src; lb.querySelector("img").alt = cap; lb.querySelector("p").textContent = cap; lb.showModal(); });
mas.append(fig);
});
filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === cat));
}
Object.entries(CATS).forEach(([k, v]) => {
const b = document.createElement("button");
b.type = "button"; b.dataset.c = k; b.textContent = v;
b.addEventListener("click", () => draw(k)); filters.append(b);
});
draw("all");
lb.querySelector("button").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
