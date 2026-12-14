# Suryapratap Shinde Portfolio

Upload everything in this folder to the ROOT of your GitHub repository (`index.html` must sit at the top level).

## File Structure
- `index.html`
- `styles.css`
- `script.js`
- `assets/`
  - `documents/`
    - `Suryapratap_Resume_Job.pdf`
    - `Patent 2022 11883.pdf`
    - `RDME Best Presentation Certificate.pdf`
    - `RDME Participant Certificate.pdf`
    - `ISRAADT Best Paper Presentation.pdf`
    - `Poster Day.pdf`
  - `videos/` (6 clips + poster images)
  - `images/` 
    - `cavity/`
    - `bullet/`
    - `intake/`
    - `aeroelastic/`
    - `delta-wing/`
    - `ram-combustor/`

## Key Features & Updates
- **Simulation Reel**: Clearly distinguishes between **2D Bow Shock Contours** and **3D Flow Field** animations.
- **Figure Gallery**: Includes specific captions for aeroelasticity mode shapes (e.g., "Mode 1: First bending", "Mode 2: Second bending").
- **Research Section**: Includes direct links to conference papers (AIAA SciTech 2023) and journal articles (FME Transactions), as well as patent details and certificate downloads.
- **Contact Consistency**: Email, LinkedIn, and ResearchGate links are styled consistently as white-bordered buttons on the same line.

## How to Maintain
- **To add a figure**: Drop the file into the matching `assets/images/<project>/` folder, then add one line to the `G` list in `script.js`.
- **To add a video**: Put `name.mp4` and `name-poster.jpg` in `assets/videos/` and add it to the `V` list in `script.js`. Ensure you label it correctly as either "(2D simulation)" or "(3D simulation)" in the label string.
