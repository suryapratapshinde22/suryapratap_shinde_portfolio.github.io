/* All site content lives here. Edit text, add figures or videos in this file only. */
const IMG = "assets/images/", VID = "assets/videos/";
const W = (f, c) => ["aeroelastic", f, c]; // helper for aeroelastic figures

/* ---- figures: [project, file, caption] ---- */
const G = [
  W("pazy-wing.jpg", "Pazy wing benchmark"),
  W("swept-models.jpg", "Swept wing models (0°, 10°, 20°)"),
  W("strip-theory.png", "Strip-theory representation of the wing"),
  W("mrm-method.png", "Segmentation and two arbitrary reference lines used in the MRM"),
  W("models-table.png", "The three aerodynamic models compared: strip theory (MRM), panel method (FEMAP), Euler CFD (EZAir)"),
  W("femap-mesh.png", "FEMAP panel mesh: (a) straight Pazy wing, (b) swept Pazy wing with 10° sweep"),
  W("femap-mesh-sensitivity.png", "FEMAP mesh sensitivity: lift-curve slope with elastic twist for different chordwise and spanwise divisions"),
  W("ezair-setup.png", "EZAir static aeroelastic coupling setup"),
  W("ezair-coupling.png", "EZAir structural and aerodynamic grid coupling: (a) straight Pazy wing, (b) swept Pazy wing with 20° sweep"),
  W("ezair-procedure.png", "EZAir coupled aeroelastic solution procedure"),
  W("ezair-flow.png", "EZAir flow visualisation: Mach number and pressure"),
  W("flow-field.png", "EZAir flow field around the wing, Mach number and pressure"),
  W("ezair-mode-shapes.png", "First six mode shapes from EZAir"),
  W("mode-1.png", "Mode 1: 1st out-of-plane bending"),
  W("mode-2.png", "Mode 2: 2nd out-of-plane bending"),
  W("mode-3.png", "Mode 3: 1st torsion"),
  W("mode-4.png", "Mode 4: 3rd out-of-plane bending"),
  W("mode-5.png", "Mode 5: 1st in-plane bending"),
  W("mode-6.png", "Mode 6: bending and torsion"),
  W("sweep-twisting-moment.png", "Impact of sweep (FEMAP): twisting moment, α = 1°, V = 40 m/s"),
  W("sweep-cl.png", "Impact of sweep (FEMAP): lift coefficient distribution, α = 1°, V = 40 m/s"),
  W("sweep-lift-slope.png", "Impact of sweep (FEMAP): lift-curve slope, α = 1°, V = 40 m/s"),
  W("sweep-lift-slope-elastic.png", "Impact of sweep (FEMAP): lift-curve slope with elastic twist, α = 1°, V = 40 m/s"),
  W("sweep-displacement.png", "Impact of sweep (FEMAP): wing displacement, α = 1°, V = 40 m/s"),
  W("sweep-twist.png", "Impact of sweep (FEMAP): twist angle, α = 1°, V = 40 m/s"),
  W("velocity-cl-0.png", "Velocity variation (FEMAP): lift coefficient, λ = 0°, α = 1°"),
  W("velocity-cl-10.png", "Velocity variation (FEMAP): lift coefficient, λ = 10°, α = 1°"),
  W("velocity-cl-20.png", "Velocity variation (FEMAP): lift coefficient, λ = 20°, α = 1°"),
  W("velocity-liftslope-0.png", "Velocity variation (FEMAP): lift-curve slope with elastic twist, λ = 0°, α = 1°"),
  W("velocity-liftslope-10.png", "Velocity variation (FEMAP): lift-curve slope with elastic twist, λ = 10°, α = 1°"),
  W("velocity-liftslope-20.png", "Velocity variation (FEMAP): lift-curve slope with elastic twist, λ = 20°, α = 1°"),
  W("mrm-rigid-clalpha.png", "FEMAP vs MRM with rigid-wing lift-curve slope, λ = 0° and 20°"),
  W("mrm-varying-clalpha.png", "FEMAP vs MRM with preceding and current lift-curve slope"),
  W("convergence-modes.png", "EZAir convergence history of the modal decomposition"),
  W("convergence-cl-cd.png", "EZAir convergence history of lift and drag coefficients"),
  W("rigid-liftslope-0.png", "Rigid case, FEMAP vs MRM vs EZAir: lift-curve slope, straight wing"),
  W("rigid-liftslope-20.png", "Rigid case, FEMAP vs MRM vs EZAir: lift-curve slope, 20° sweep"),
  W("rigid-cl-0.png", "Rigid case, FEMAP vs MRM vs EZAir: lift coefficient, straight wing"),
  W("rigid-cl-20.png", "Rigid case, FEMAP vs MRM vs EZAir: lift coefficient, 20° sweep"),
  W("elastic-liftslope-0.png", "Elastic case, FEMAP vs MRM vs EZAir: lift-curve slope, straight wing"),
  W("elastic-liftslope-20.png", "Elastic case, FEMAP vs MRM vs EZAir: lift-curve slope, 20° sweep"),
  W("elastic-cl-0.png", "Elastic case, FEMAP vs MRM vs EZAir: lift coefficient, straight wing"),
  W("elastic-cl-20.png", "Elastic case, FEMAP vs MRM vs EZAir: lift coefficient, 20° sweep"),
  W("elastic-moment-0.png", "Elastic case, FEMAP vs MRM vs EZAir: twisting moment, straight wing"),
  W("elastic-moment-20.png", "Elastic case, FEMAP vs MRM vs EZAir: twisting moment, 20° sweep"),
  ["intake", "domain-mesh.png", "Intake computational domain and mesh"],
  ["intake", "geometry.png", "Intake geometry"],
  ["intake", "mach-contour.png", "Mach contour without back pressure"],
  ["intake", "pressure-ratio.png", "Pressure ratio along the inlet"],
  ["intake", "back-pressure-cases.png", "Back-pressure parametric cases"],
  ["cavity", "geometry.png", "Frontal cavity geometry"],
  ["cavity", "grid.png", "Computational domain and grid for the 2D axisymmetric cavity"],
  ["cavity", "mach-contours-timestamps.png", "Mach contours at different time stamps"],
  ["cavity", "temp-contour-1.jpeg", "Temperature contour"],
  ["cavity", "temp-contour-2.jpeg", "Temperature contour"],
  ["cavity", "temp-contour-3.jpeg", "Temperature contour"],
  ["bullet", "domain.png", "Computational domain and grid near the wall"],
  ["bullet", "mach-contours-hd1.png", "Mach contours at h/D = 1.0, three bullets"],
  ["bullet", "mach-contours-hd3.png", "Mach contours at h/D = 3.0, three bullets"],
  ["bullet", "cp-hd1.png", "Pressure coefficient along the bullet, h/D = 1.0"],
  ["bullet", "cp-hd3.png", "Pressure coefficient along the bullet, h/D = 3.0"],
  ["bullet", "coefficients.png", "Aerodynamic coefficients versus h/D"],
  ["delta-wing", "delta-wing.png", "Double-delta wing"],
  ["ram-combustor", "ram-combustor.png", "Supersonic intake and ram-combustor flow"]
];
const CATS = { all: "All", aeroelastic: "Aeroelasticity", intake: "Supersonic intake", cavity: "Frontal cavity", bullet: "Bullets near a wall", "delta-wing": "Double-delta wing", "ram-combustor": "Ram-combustor" };

/* ---- videos ---- */
const VIDS = [
  ["cavity-bow-shock-mach2", "Mach 2", "2D"], ["cavity-bow-shock-mach4", "Mach 4", "2D"], ["cavity-bow-shock-mach6", "Mach 6", "2D"],
  ["cavity-flow-mach2", "Mach 2", "3D"], ["cavity-flow-mach4", "Mach 4", "3D"], ["cavity-flow-mach6", "Mach 6", "3D"]
];
const vcap = (m, d) => d === "2D" ? `Bow shock contours (2D simulation), ${m}` : `Flow field (3D simulation), ${m}`;

/* ---- projects ---- */
const PROJECTS = [
  {
    cat: "aeroelastic", n: "01", type: "Master's thesis, Technion", year: "2023 to 2026", cover: IMG + "aeroelastic/mode-1.png",
    title: "Impact of Aerodynamic Modeling on Aeroelastic Simulations of Straight and Swept Wings",
    short: "Three aerodynamic models, one linear structure, straight and swept Pazy wings: when is low-order aerodynamics enough?",
    tags: ["Static aeroelasticity", "Pazy wing", "FEMAP and Nastran", "EZAir CFD", "MATLAB"],
    stats: [["3", "aerodynamic models"], ["0°, 10°, 20°", "sweep angles"], ["6", "structural modes"]],
    body: `<p>Very flexible wings deform so much that classical linear aeroelastic assumptions break down. The Pazy wing is a benchmark for this regime. Earlier work mostly varied the structural model; this thesis keeps the structure linear and changes only the aerodynamics, so the effect of aerodynamic fidelity is isolated. Advised by Prof. Daniella Raveh.</p>
      <h3>The three models</h3>
      <ul><li><b>MRM, strip theory.</b> Lowest fidelity. A nonlinear structural method that rebuilds the deformed shape from linear modal data and is very fast.</li>
      <li><b>FEMAP, panel method.</b> Intermediate fidelity. Linear potential flow on a flat panel surface, with loads updated as the wing deforms. The chosen mesh has 10 chordwise and 60 spanwise divisions after a mesh-sensitivity study.</li>
      <li><b>EZAir, Euler CFD.</b> Highest fidelity. An implicit finite-volume Euler solver on a grid that follows the deformed wing, coupled to the structure through splines using the first six modes.</li></ul>
      <h3>Structural modes</h3>
      <p>Mode 1 is 1st out-of-plane bending, mode 2 is 2nd out-of-plane bending, mode 3 is 1st torsion, mode 4 is 3rd out-of-plane bending, mode 5 is 1st in-plane bending, and mode 6 is a combined bending and torsion mode.</p>
      <h3>What the results show</h3>
      <ul><li>All three models agree well on the main static aeroelastic trends.</li>
      <li>MRM is an efficient reduced-order method, and a rigid-wing lift-curve slope is adequate mainly for the straight wing.</li>
      <li>For swept wings, a spanwise-varying lift-curve slope improves the prediction by capturing sweep-induced 3D effects.</li>
      <li>FEMAP gives the highest load only for the straight wing. In the other cases EZAir predicts the highest load and the strongest aeroelastic response.</li>
      <li>Higher-fidelity aerodynamics becomes increasingly necessary for swept flexible wings.</li></ul>`,
    links: [["Technion poster", "assets/documents/Poster%20Day.pdf"], ["IACAS 2026", "https://iacas.technion.ac.il/"]]
  },
  {
    cat: "cavity", n: "02", type: "MIT ADT and SETU research", year: "2021 to 2023", cover: IMG + "cavity/temp-contour-1.jpeg", videos: true,
    title: "Detached Eddy Simulation of Flow over a Frontal Cavity",
    short: "Bow-shock pulsation ahead of a frontal cavity at Mach 2, 4 and 6. Best Paper Award, ISRAADT 2022.",
    tags: ["Detached Eddy Simulation", "ANSYS Fluent", "Hypersonic flow", "Unsteady flow"],
    stats: [["Mach 2, 4, 6", "freestream"], ["2D axisymmetric", "domain"], ["Best Paper", "ISRAADT 2022"]],
    body: `<p>Frontal cavities in supersonic and hypersonic flight cause bow-shock instabilities, which matter for structural loads. This work analysed those instabilities with Detached Eddy Simulation in a two-dimensional axisymmetric domain at three freestream Mach numbers.</p>
      <ul><li>The frequency of the dominant mode, the bow-shock pulsation, rises significantly as Mach number increases.</li>
      <li>Additional low-amplitude sub-dominant modes appear in every case.</li>
      <li>Related work covered pressure oscillations and thermal loading on the cavity.</li></ul>
      <p>The animations below play automatically. <b>Bow shock contour animations are 2D simulations. Flow field animations are 3D simulations.</b> Published at AIAA SciTech 2023 and a journal manuscript is in preparation.</p>`,
    links: [["AIAA SciTech 2023 record", "https://research.setu.ie/en/publications/detached-eddy-simulation-of-unsteady-flow-over-a-frontal-cavity/"]]
  },
  {
    cat: "intake", n: "03", type: "Avex Technology internship", year: "2022 to 2023", cover: IMG + "intake/mach-contour.png",
    title: "Mixed-Compression Supersonic Intake Optimization",
    short: "A parametric search over ramp, cowl and diffuser angles, judged by pressure recovery and mass-flow coefficient.",
    tags: ["ANSYS Fluent", "Intake design", "Parametric study"],
    stats: [["Mach 3.5", "design point"], ["2D planar", "mixed compression"], ["IAES 2024", "presented"]],
    body: `<p>A 2D planar mixed-compression supersonic intake was designed and optimised in ANSYS Fluent. Pressure recovery and mass-flow coefficient were the performance metrics.</p>
      <h3>Parameters swept</h3>
      <ul><li>Cowl angle 2 to 10°, diffuser angle 0 to 8°</li><li>1st ramp angle 3 to 10°, 2nd ramp angle 12.8 to 18.8°</li><li>Back pressure 50 to 230 kPa</li></ul>
      <p>The internship became a paid engagement from April to June 2023, and the work was presented at IAES 2024.</p>`,
    links: [["IAES 2024 proceedings", "https://link.springer.com/conference/iaes"]]
  },
  {
    cat: "bullet", n: "04", type: "MIT ADT research", year: "2022 to 2023", cover: IMG + "bullet/mach-contours-hd1.png",
    title: "Bullets at Mach 2.0 Close to a Wall",
    short: "Three bullets, wall-distance ratios from 0.5 to 3.0, and what the ground does to lift, drag and moment.",
    tags: ["Supersonic flow", "Ground effect", "ANSYS Fluent"],
    stats: [["3", "bullet types"], ["h/D 0.5 to 3.0", "wall distance"], ["FME Transactions", "2023"]],
    body: `<p>The NATO 5.56 mm, APM2 7.62 mm and AK-47 7.82 mm bullets were simulated at Mach 2.0 with 2D steady computations across h/D from 0.5 to 3.0.</p>
      <ul><li>The 7.82 mm bullet had the largest lift, at h/D = 1.0, and was the only one with a nose-up moment. The other two had nose-down moments.</li>
      <li>The APM2 bullet had the most drag, then the AK-47, then the NATO bullet.</li>
      <li>The wall effect fades as the bullet moves farther from the wall.</li></ul>`,
    links: [["FME Transactions paper", "https://doi.org/10.5937/fme2301081S"]]
  },
  {
    cat: "delta-wing", n: "05", type: "BIT Mesra internship", year: "2022", cover: IMG + "delta-wing/delta-wing.png",
    title: "2D Double-Delta Wing CFD Analysis",
    short: "Led a seven-member team through solver validation and grid-convergence studies at subsonic speed.",
    tags: ["ANSYS Fluent", "Structured mesh", "Grid convergence"], stats: [["7", "team members"], ["Subsonic", "regime"], ["2D", "configuration"]],
    body: `<p>A double-delta wing was studied at subsonic speeds with ANSYS Fluent on structured meshes. As team lead I coordinated the CFD workflow, ran solver validation and grid-convergence studies, and documented findings and design recommendations in a technical report.</p>`, links: []
  },
  {
    cat: "ram-combustor", n: "06", type: "HEMRL Pune internship", year: "2022 to 2023", cover: IMG + "ram-combustor/ram-combustor.png",
    title: "Supersonic Intake and Ram-Combustor Outlet Flow",
    short: "How freestream Mach number shapes inlet performance and flow stability.",
    tags: ["ANSYS Fluent", "Propulsion"], stats: [["Intake", "and combustor"], ["ANSYS Fluent", "solver"], ["HEMRL", "Pune"]],
    body: `<p>Supersonic intake and ram-combustor outlet flows were simulated in ANSYS Fluent for propulsion applications. I assessed how the freestream Mach number affects inlet performance and flow stability, contributing to design methodology and performance prediction.</p>`, links: []
  }
];

/* ---- research output ---- */
const PUBS = [
  ["Journal", "2023", "Comparative Computational Analysis of NATO 5.56 mm, APM2 7.62 mm and AK-47 7.82 mm Bullet Moving at Mach 2.0 in Close Vicinity to the Wall", "FME Transactions, Vol. 51, No. 1, pp. 81 to 89. Salunke, Shinde, Gholap, Sahoo", "https://doi.org/10.5937/fme2301081S"],
  ["Manuscript", "2022", "Effect of Mach Number on the Unsteady Flow Characteristics and Thermal Loading over a Frontal Cavity", "Advances in Aerodynamics. Manuscript under preparation", ""],
  ["Conference", "2026", "Static Aeroelastic Behaviour of Very Flexible Straight and Swept Wings", "IACAS 2026, Tel-Aviv, Israel. Shinde, Raveh", "https://iacas.technion.ac.il/"],
  ["Conference", "2024", "Designing and Optimization of a 2D Planar Mixed-Compression Supersonic Intake", "IAES 2024, Thiruvananthapuram, India. Shinde, Reddy, Salunke, Sahoo, Chattaraj", "https://link.springer.com/conference/iaes"],
  ["Conference", "2023", "Detached Eddy Simulation of Unsteady Flow over a Frontal Cavity", "AIAA SciTech 2023, National Harbor, Maryland", "https://research.setu.ie/en/publications/detached-eddy-simulation-of-unsteady-flow-over-a-frontal-cavity/"],
  ["Conference", "2022", "CFD Analysis on Mach Number Effect in the Flow Oscillations over a Frontal Cavity", "ISRAADT 2022, MIT ADT University, Pune. Best Paper Award", ""],
  ["Conference", "2022", "Unsteady Flow Simulation over a Frontal Cavity Using DES at Different Freestream Mach Numbers", "RDME Conference, Pune. Best Presentation Award", ""]
];
const POSTERS = [
  ["2026", "Static Aeroelastic Response of the Pazy Wing: Impact of Aerodynamic Model Fidelity", "Aerospace Faculty Research Day, Technion, Haifa, May 2026", null, "assets/documents/Poster%20Day.pdf"],
  ["2024", "Designing and Optimization of a 2D Planar Mixed-Compression Supersonic Intake", "IAES 2024, Thiruvananthapuram, April 2024"],
  ["2022", "CFD Analysis on Mach Number Effect in the Flow Oscillations over a Frontal Cavity", "Azadi Ka Amrit Mahotsav, MIT ADT University, Pune, July 2022"]
];
