# TextCraft Studio

A small browser-based typography studio for turning words into polished shareable graphics. TextCraft runs as a static site: open `index.html` or visit the GitHub Pages deployment.

## Studio features

- Live canvas preview with preserved line breaks and automatic wrapping
- Curated typefaces, font size, weight, italic and uppercase controls
- Ink and canvas color controls, quick palettes and transparent PNG canvas
- Left, center and right composition controls
- Export high-resolution PNG or JPEG (2× canvas); transparent JPEG exports use white
- Responsive layout, keyboard focus states and reduced-motion support
- No app framework, API key, server or build step required

Google Fonts are loaded from Google Fonts when online; system font options remain available if the network is unavailable. The earlier prototype scripts are retained in the repository for reference; the Studio page loads only `studio.js`.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Export notes

PNG preserves transparency. JPEG uses a white background when transparent canvas is selected. Export output is rendered at 2× the preview dimensions.
