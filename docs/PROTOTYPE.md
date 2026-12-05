# TextCraft Studio — Prototype and Interaction Design

## Information architecture

```text
Editor
├── Top bar: brand, project name/save state, undo/redo, zoom, Projects, Help, Settings, Export
├── Tool rail: Templates, Text, Elements, Background, Uploads, Layers
├── Canvas stage: contextual layer toolbar, scrollable/fitted artboard, dimensions/zoom/status
├── Inspector: Design | Animate, selected-layer properties, layer list
├── Projects dialog: search, open, new, empty state
├── Canvas-size dialog: social presets and bounded custom dimensions
├── Help dialog: quick start, shortcuts, privacy, author/version, support
└── Settings dialog: appearance, motion, autosave, export defaults, install, reset
```

## Responsive behavior

| Width | Layout |
|---|---|
| ≥ 1100 px | Tool rail + searchable panel, centered canvas, inspector; help/settings dialogs centered. |
| 761–1099 px | Compact rail/panel and inspector; panel can collapse; canvas remains scrollable and fit action is available. |
| ≤ 760 px | Canvas-first view, bottom tool rail, slide-up tool sheet, top overflow actions; dialogs become bottom sheets, controls have touch-sized targets. |
| Any | Respect safe-area insets, reduced motion, zoom and browser text scaling; no action requires hover. |

## Prototype: first-run path

1. Launch shows a sample composition and a short dismissible intro.
2. A creator chooses a template; editor shows active selection and correct inspector values.
3. Text edits update canvas immediately; save indicator moves `Saving → Saved` only after IndexedDB transaction completion.
4. Settings are reachable from the top bar and persist independently of a project.
5. Help opens focused, searchable-in-page guidance with shortcuts and privacy note.
6. Export menu names format and quality; unsupported WebM/PDF has an explanation instead of a silent no-op.

## Dialog patterns

- `Help`: close button, Escape, click outside where safe, initial focus on heading/close, return focus to opener.
- `Settings`: sections with concise explanatory text; changes apply immediately and persist; Restore defaults asks for confirmation in the dialog and only resets preferences, never projects.
- `Install`: visible only when browser exposes an install prompt; otherwise show browser-specific manual install instructions.
- `Offline`: non-blocking status pill; explain that projects remain local and external fonts may be unavailable.

## Settings prototype

- Appearance: System / Dark / Light.
- Motion: Follow device / Reduce motion / Full motion.
- Saving: Autosave toggle; when off, show unsaved state and an explicit Save action.
- Export: default format PNG/JPEG/WebP/SVG/PDF/Project; raster scale 1×/2×/3×.
- App: Install app, version, developer: Manish Rajdoot, Help, reset preferences.

## Visual system

- Base palette: ink `#0b0d12`, raised slate panels, warm gold `#efc879`, mint status, coral for warning.
- Typography: DM Sans for interface, DM Serif Display for expressive headings, DM Mono for status/meta.
- Motion: short ease-out transitions; sheen/entrance only for decorative surfaces; no continuous background animation. Respect user preference at CSS and JavaScript animation layers.
- Feedback: status labels for save/offline/selection; toast only for short confirmations; destructive or irreversible actions are clearly distinguished.

## Component contract

Every interactive element uses a native button/input/select where possible, visible focus, accessible name, disabled state when unavailable, and touch target ≥ 40 px. Dialogs use `role=dialog`, `aria-modal`, labelled title and Escape handling. Icon-only controls require `aria-label` and tooltip/title. Do not rely on color or animation as the sole status signal.
