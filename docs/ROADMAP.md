# Delivery Roadmap

## Released — TextCraft Studio 5.0

- Cinematic, responsive welcome surface with live motion and reduced-motion handling.
- One-tap blank-design start and 40+ template exploration actions connected to editor state.
- Consistent 5.0 identity in the app shell, Help, Settings, and install manifest.
- Updated service-worker cache so installed PWAs receive the v5.0 shell.

## Next — PWA product completeness

1. Product/SDLC/prototype/architecture documentation.
2. Help and Settings surfaces with real behavior; clear Manish Rajdoot authorship.
3. Theme, motion preference, autosave, export defaults, install instructions, app version.
4. Reliable canvas sizing, save transaction status, import/export validation, graceful optional-feature states.
5. Responsive, keyboard, offline and accessibility verification.

## Next — Creator workflow

- Project thumbnails and safer project management.
- Reliable import of TextCraft JSON, file drop, duplicate/rename/delete with recoverable confirmation.
- Better backgrounds: gradient editor and image fit/crop controls.
- Text controls: letter-spacing in renderer, outline color, better alignment and line-wrap feedback.
- Animation timeline with per-layer start/end, easing, playback controls and export settings.

## Later — Platform expansion

- Evaluate Tauri for Windows/macOS/Linux packaging and Capacitor for Android/iOS; compare signing, update, share-sheet and storage behavior.
- Native build CI, signed installers, accessibility audits, device/browser matrix, release channels and privacy disclosures.
- Optional cloud sync only after account model, encryption, conflict resolution, retention, hosting cost, deletion and privacy policy are designed.

## Release gates

- **PWA release:** core editor flows work offline after install; save/export errors visible; Lighthouse/accessibility review; no critical console errors.
- **Desktop wrapper:** signed build, file associations/open-save, update mechanism, installer/uninstaller and OS-specific regression pass.
- **Mobile wrapper:** real device testing, safe-area/layout, share sheet/download behavior, lifecycle storage, permission minimization and store review.

## Risks to track

| Risk | Effect | Mitigation |
|---|---|---|
| Browser storage cleared or quota reached | Local projects disappear or fail to save | Surface write errors, offer JSON project export, avoid false “Saved”. |
| Large canvas/image causes memory pressure | Slow render/crash on phones | Bound canvas/image dimensions; test low-memory devices. |
| Browser feature differences | WebM/PDF/install flows vary | Feature detect; provide honest fallback/instructions. |
| Scope expansion without user validation | Complex UI and regressions | Deliver small vertical increments with acceptance criteria. |
| App-store expectations | Misunderstanding of PWA vs native | Publish support matrix; native wrappers remain separate gate. |
| External fonts/CDN unavailable | Typography differs offline | Bundle/fallback strategy; disclose optional online fonts. |
