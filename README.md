# TextCraft Studio

TextCraft Studio is a static, browser-first typography and text-art editor for GitHub Pages. It preserves the warm dark visual identity of the original app and adds a pro-style three-panel interface, text/layer editing, image and shape layers, canvas manipulation, project autosave, templates, animation settings and multi-format export.

## Run locally

```bash
python -m http.server 8080
```

Open `http://localhost:8080`.

## GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder.
5. Save and open the generated GitHub Pages URL.

No API key or backend is required. Google Fonts and jsPDF are optional external resources.

## Controls

| Action | Shortcut |
|---|---|
| Undo | Ctrl/Cmd + Z |
| Redo | Ctrl/Cmd + Y or Ctrl/Cmd + Shift + Z |
| Duplicate selected layer | Ctrl/Cmd + D |
| Delete selected layer | Delete |
| Arrow-key nudge | Arrow keys |
| Larger nudge | Shift + Arrow |
| Pan tool | Hold Space + drag |

## Project data

The active project is autosaved in IndexedDB. Use **Export → Project** to download a versioned JSON `.textcraft.json` file.

## Completed in this release

- Dark/light-capable app shell with premium typography and responsive mobile layouts
- Template/text/elements/background/uploads/left rail
- Text, shape and image layers
- Selection, drag, basic resize fields, rotation and alignment controls
- Lock, hide, reorder controls, duplicate and delete
- Undo/redo and local autosave
- 25 curated font choices and dynamic Google Fonts
- Solid/transparent backgrounds and template palettes
- PNG, JPEG, WebP, BMP, ICO, SVG and PDF export
- JSON project save and browser restore
- PWA manifest and offline service worker
- First-run onboarding, tooltips and status notifications

Advanced roadmap: rich mixed-style text ranges, bezier text paths, full 40-template library, timeline video rendering and IndexedDB projects dashboard. These require dedicated follow-up engineering phases.
