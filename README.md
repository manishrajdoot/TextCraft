# TextCraft Studio v5.0

A browser-based typography and social-graphics editor. Build posters and text art from 40+ templates, arrange text/shape/image layers, add motion, then export finished work without an account.

**Product developer:** Manish Rajdoot

## Product and delivery design

The product brief, phased SDLC, responsive prototype, platform architecture, release roadmap, and decision records are documented before feature expansion:

- [Product brief](docs/PRODUCT_BRIEF.md)
- [SDLC and release gates](docs/SDLC.md)
- [Prototype and interaction design](docs/PROTOTYPE.md)
- [Architecture and platform support](docs/ARCHITECTURE.md)
- [Delivery roadmap and risks](docs/ROADMAP.md)
- [Architecture decisions](docs/DECISIONS.md)
- [TextCraft Studio 5.0 release notes](docs/RELEASE_NOTES_5.0.md)

## Highlights

- 40 cinematic, editorial, playful and social-ready design templates
- Canvas presets for Instagram, Reels, YouTube, LinkedIn, X, WhatsApp, A4 and wallpapers
- Editable text, shape and image layers with alignment, transform, opacity, blend and effects
- Layer animation previews and five-second WebM recording
- PNG, JPEG, WebP, SVG, PDF and editable TextCraft project exports
- Autosave and project gallery stored locally in the browser with IndexedDB
- Responsive desktop and mobile editor; installable PWA with offline app-shell caching
- Open Graph, Twitter Card and WebApplication structured metadata
- Help center with first-run steps, keyboard shortcuts, privacy guidance and developer attribution
- Persistent settings for theme, reduced motion, autosave, default export and raster scale
- PWA install prompt when supported, plus browser-specific install guidance
- v5.0 cinematic creator welcome screen with working start and template actions

## Run locally

No build step or package install is required:

```bash
python -m http.server 8080
```

Open <http://localhost:8080>.

## Shortcuts

- `Ctrl/Cmd + Z`: Undo
- `Ctrl/Cmd + Shift + Z` or `Ctrl/Cmd + Y`: Redo
- `Ctrl/Cmd + D`: Duplicate selected layer
- Arrow keys: Move selected layer; hold `Shift` to move farther
- `Delete`: Remove selected layer

## Privacy and deployment

Designs and autosaves stay in the current browser profile; uploads are embedded in the local project. Responsive browser/PWA support is the current delivery. Native signed Windows/macOS installers and Android/iOS store packages are future releases with separate platform builds and verification. Push to `main` and configure GitHub Pages to serve the repository root. Public URL: <https://manishrajdoot.github.io/TextCraft/>.
