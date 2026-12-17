# Suryapratap Shinde Portfolio

Upload to the ROOT of your GitHub repository (index.html must sit at the top level).
Replace the old index.html, styles.css and script.js, and add data.js. Your assets/ folder stays as it is.

    /
    ├── index.html
    ├── styles.css
    ├── script.js
    ├── data.js          (all text, figures, videos, publications and posters)
    ├── README.md
    └── assets/          (unchanged: documents/, videos/, images/)

## How to maintain

Add a figure: put the image in assets/images/<project>/ and add one line to the G list in data.js:

    ["<project>", "<filename>", "<Caption>"],

Add a video: put name.mp4 and name-poster.jpg in assets/videos/ and add ["name", "Mach 2", "2D"] to VIDS in data.js.

Add a publication or poster: add a line to PUBS or POSTERS in data.js.

## Notes
- Every video plays automatically (muted, looping) while visible. Clicking one enlarges it.
- Bow shock contour animations are 2D simulations. Flow field animations are 3D simulations.
- Reduced-motion settings pause the flow-field background and stop the animations.
