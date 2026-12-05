# Architecture and Platform Support

## Current architecture

TextCraft is a dependency-light static web application: semantic HTML, CSS, a JavaScript ES module, Canvas 2D rendering, IndexedDB local projects, localStorage preferences, Blob-based exports, and a service worker. GitHub Pages serves the root. There is no application server, user account, or cloud storage.

## Runtime boundaries

- **Rendering:** canvas state is the project model; UI controls update that model then render.
- **Persistence:** IndexedDB stores documents. Preferences live separately in localStorage. Export/import is the user-controlled portability boundary.
- **Fonts/PDF:** network fonts and the optional PDF library can be unavailable offline; fall back to system fonts and explain PDF availability.
- **PWA:** manifest plus service worker provide installability/offline app shell where browser support allows. PWA is not equivalent to app-store/native distribution.

## Platform support target

| Surface | Delivery | Status/limit |
|---|---|---|
| Windows/macOS/Linux browser | Responsive web app | Primary supported surface; browser-specific exports may vary. |
| Android browser/PWA | Touch-responsive web app, installable where supported | PWA; test service worker, safe areas, downloads and portrait/landscape. |
| iPhone/iPad Safari home-screen app | Responsive web app/PWA | Browser capabilities differ; WebM/PDF/install prompts may be unavailable. |
| Windows/macOS desktop app | Future Tauri/Electron shell | Not a native desktop executable today. Requires packaging, signing, update strategy and release pipeline. |
| Android/iOS store app | Future Capacitor/native wrapper | Not a store app today. Requires platform builds, permissions review, signing and store review. |

## Native wrapper seam

Keep editing, project schemas and export logic independent from the browser shell. A future adapter can expose `PlatformServices`: storage/export share, install/update, file-open/save, haptics where appropriate. Do not add native dependencies until target stores, minimum OS versions, signing ownership, offline requirements and release maintenance are agreed and evaluated.

## Data compatibility

Project JSON is a versioned portable format. New fields must have defaults when absent; migrations should be deterministic and preserve unknown fields where possible. Do not persist rendered canvas pixels as the only source of truth. Preferences must never contain project text or uploaded image data.

## Security and privacy

- Do not put secrets in the static bundle.
- Treat project/import JSON and image files as untrusted; validate dimensions, sizes, type, and schema before processing.
- Keep user text out of raw `innerHTML`; escape SVG/XML output.
- No network transmission of project content or telemetry by default.
- Do not claim encryption or backup where none exists.
