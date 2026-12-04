# TextCraft Studio

TextCraft is a client-side typography and text-art editor hosted as a static GitHub Pages site. It has no server, user account, framework, or build step.

## Editing

- Create up to 12 independently editable text layers; select, duplicate, delete, and drag layers on the artboard.
- Edit layer text, typeface, font size/weight, line height, letter spacing, alignment, position, italic, uppercase, outline and glow/shadow.
- Search a curated 25-font library; fonts load from Google Fonts when online, with local system fallback.
- Compose with solid, angled-gradient or transparent backgrounds and six ink swatches.
- Apply film poster, editorial, neon and minimal starting treatments.
- Undo/redo with the toolbar or Ctrl/Cmd+Z and Ctrl/Cmd+Y.
- Save a portable `.json` project and reopen it later; the latest project is also autosaved in local browser storage.
- Copy plain text or Unicode bold, italic, bold-italic, script, bold script, gothic, bold gothic, double-struck, monospace and circled variants.
- Export PNG (transparent), JPEG, BMP, ICO, SVG (vector text/gradients), or PDF. PDF export uses jsPDF from a CDN. JPEG, BMP and PDF use a white backing for transparent artwork.

## Local run

Open `index.html`, or serve the folder with a static server:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Privacy and legacy files

Text, design state and project files stay in the browser unless you choose to download or share them. Google Fonts and the PDF CDN are optional external services. The original `js1.js`–`js5.js` and `config.js` prototype are not loaded by the Studio. The old Google Fonts API key has been removed from the active config file; because it was once committed publicly, rotate/restrict it in Google Cloud if still in use.
