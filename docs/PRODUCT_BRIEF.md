# TextCraft Studio — Product Brief

**Product owner / developer:** Manish Rajdoot
**Product:** TextCraft Studio
**Current release:** 5.0
**Design status:** Phase 1 complete; implementation follows the gates in `SDLC.md`.
**Current delivery:** Static, installable web app (PWA), hosted on GitHub Pages.

## Product vision

Make polished, expressive typography and social graphics approachable on a phone, tablet, laptop, desktop, and supported browser-installed PWA. A creator should be able to start from a template, shape a composition, animate it, and export it without creating an account or uploading work to a server.

## Users and jobs

- Social creator: make correctly sized posts, stories, thumbnails, covers, and short animated promos.
- Small business or community organizer: prepare event, menu, launch, and announcement graphics quickly.
- Student or casual creator: make quote cards and posters with simple controls.
- Advanced hobbyist: control layers, typography, placement, effects, animation timing, and output formats.

## Product principles

1. **Useful before flashy:** every visible control has a working behavior and clear feedback.
2. **Local-first:** projects and preferences stay in the current browser/device unless the user explicitly exports them.
3. **Progressive enhancement:** core editing and PNG/project export work without network services; optional fonts/PDF/install features explain their availability.
4. **One design system:** desktop panels adapt to touch screens without removing essential operations.
5. **Honest platform scope:** PWA/browser support is a web-app promise. Native store distribution is a separate tested release, not implied by responsive CSS.
6. **Accessible motion:** reduced-motion preference, keyboard navigation, focus visibility, semantic controls, and readable contrast.

## MVP acceptance

- Create/open/rename a project and see a reliable saved state.
- Add/edit/select/reorder/duplicate/hide/lock/delete text, shape, and image layers.
- Change canvas size and make the canvas fit the visible work area at desktop and mobile breakpoints.
- Undo/redo, keyboard movement, and export produce the expected result.
- Settings and Help are discoverable, useful, persistent where appropriate, and operable by keyboard/touch.
- A project remains device-local; no sign-in is required.
- The app shell opens offline after one successful online load; missing optional network resources degrade gracefully.

## Explicit non-goals for this release

Cloud sync, accounts, collaboration, AI generation, stock asset licensing, guaranteed virality/ranking, app-store publication, and native code wrappers. These need service, cost, security, licensing, or distribution decisions. The architecture keeps future adapters possible without pretending these are implemented.

## Success measures

- New users can apply a template, edit its title, and export within two minutes.
- All primary flows work at 360 px, 768 px, and 1280 px viewport widths.
- No lost-save indication is shown while a write is still pending.
- No uncaught runtime errors on the primary create/edit/export flows.
- Reduced-motion and keyboard-only paths remain usable.
