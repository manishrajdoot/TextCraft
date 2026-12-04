# TextCraft Studio

A fully client-side typography and text-art studio. No backend, account, build step, API key or framework required. Open `index.html` or use the GitHub Pages site.

## Design tools

- Live 1200 × 760 canvas with wrapping, preserved line breaks, alignment and high-resolution preview.
- Searchable curated typeface library with live font samples and system-font fallbacks.
- Size, weight, tracking, line height, italic, uppercase and outline controls.
- Ink and outline colors, six color swatches, solid or gradient canvas, angle control, transparent canvas, and text glow/shadow.
- Film-poster, editorial, neon and minimal starting scenes.
- Plain-text copy and Unicode bold, italic, bold-italic, script, bold-script, double-struck, monospace and circled copy styles.
- Export PNG, JPEG, BMP, ICO, SVG and PDF. PNG keeps transparency; JPEG/BMP use a white backing where needed. PDF requires the jsPDF CDN to be reachable.
- Current design settings are saved locally in this browser; Reset clears the saved design and restores defaults.
- Responsive layout, keyboard focus states and reduced-motion support.

Google Fonts are fetched from Google Fonts when online; the app itself is static HTML, CSS and JavaScript. The previous prototype scripts remain in the repository as historical files; the Studio page loads `studio.js` only.

## Run locally

Open `index.html` in a browser or run any static server, for example:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.
