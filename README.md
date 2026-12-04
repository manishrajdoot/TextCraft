# TextCraft Studio

Free, browser-based typography and text-art editor.

## Run locally

Serve the repository root with `python -m http.server 8080`, then open `http://localhost:8080`.

## GitHub Pages

Deploy the `main` branch from the repository root in **Settings → Pages**. Canonical site: https://manishrajdoot.github.io/TextCraft/

## SEO files

The page includes a canonical URL, descriptive title, meta description, Open Graph/Twitter metadata and WebApplication structured data. `robots.txt` allows crawling and points crawlers to `sitemap.xml`. Add the site in Google Search Console and request indexing to help Google discover updates; SEO metadata cannot guarantee a ranking or instant indexing.

## App controls

Text, shape and image layers; layer visibility and locks; templates; canvas drag; properties; keyboard nudges; undo/redo; browser-local autosave; PNG, JPEG, WebP, SVG, PDF and JSON export.

Keyboard: Ctrl/Cmd+Z undo, Ctrl/Cmd+Y redo, Ctrl/Cmd+D duplicate, Delete remove, arrows nudge and Shift+Arrow larger nudge.

## Troubleshooting cached versions

TextCraft uses a versioned service-worker cache. After deployment, reload the page. If an older version remains, close installed/PWA tabs and clear the site data or use a hard refresh.
