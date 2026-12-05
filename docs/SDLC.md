# SDLC — TextCraft Studio

This document is the delivery contract. Work proceeds gate by gate; later phases may be reprioritized using evidence, but security/privacy and working behavior are release gates.

## Phase 0 — Discovery and baseline

**Inputs:** current `main`, user request, existing static app, GitHub Pages deployment.  
**Activities:** inventory screens, scripts, external dependencies, storage and service-worker behavior; identify defects before expanding surface area.  
**Outputs:** `PRODUCT_BRIEF.md`, this SDLC, `PROTOTYPE.md`, `ARCHITECTURE.md`, `ROADMAP.md`.  
**Exit:** goals, users, constraints, boundaries, and acceptance criteria are documented.

## Phase 1 — Product/design

**Activities:** user journeys, information architecture, responsive editor shell, modal prototypes, settings/help content, error/empty/offline states, accessibility and privacy review.  
**Outputs:** prototype spec, visual tokens, interaction states, component list, platform support matrix.  
**Exit:** every planned control has a behavior and each screen has a desktop/mobile layout.

## Phase 2 — Architecture and risk design

**Activities:** define local project model, preference schema, import/export boundaries, install/offline strategy, browser support, future native wrapper seam.  
**Outputs:** `ARCHITECTURE.md`, risk register in `ROADMAP.md`, decisions recorded here.  
**Exit:** no secrets/server dependency in static frontend; data compatibility and recovery behavior documented.

## Phase 3 — Incremental implementation

Deliver small vertical slices in this order:

1. **Foundation:** correct geometry, accessible dialog primitives, status/notification, app identity.
2. **Help:** keyboard map, quick-start, local-data explanation, version/developer attribution, support links.
3. **Settings:** persistent theme, reduced-motion override, autosave option, export scale/default format, install-app affordance, reset controls.
4. **Editor reliability:** history bounds, input validation, layer/canvas synchronization, save errors, export errors.
5. **Cross-device polish:** touch targets, responsive panels, safe-area insets, orientation and empty states.
6. **PWA resilience:** cache revision, update notice/reload behavior, offline status, install prompt.
7. **Release docs:** support matrix, build/run, known limits, troubleshooting and release notes.

Each slice includes UI, behavior, no-data/unsupported/error states, and acceptance evidence before the next begins.

## Phase 4 — Verification

**Static checks:** syntax, HTML IDs/handlers, manifest/metadata consistency, no uncommitted artifacts.  
**Behavior checks:** project create/restore, editing/history, autosave on/off, settings persistence, export variants, help content, install unavailable/available states.  
**Device checks:** Chromium desktop, Firefox, Safari/WebKit where available; phone-width and tablet-width layouts; installed PWA and offline reload.  
**Accessibility checks:** keyboard-only, focus return, dialog Escape, screen-reader labels, reduced motion, contrast.  
**Exit:** release-critical flows pass; unsupported platform features display clear explanations.

## Phase 5 — Release and deployment

1. Commit a cohesive versioned increment to `main` only after verification.
2. GitHub Pages publishes static assets from root.
3. Confirm deployment URL, cache update, manifest/icon reachability, and social metadata.
4. Update changelog and known limitations.

**Rollback:** revert the release commit; increment service-worker cache on the correction; preserve exported project compatibility.

## Phase 6 — Operate and improve

Collect feedback without hidden telemetry. Triage reproducible bugs, accessibility barriers, data loss, browser compatibility, and feature requests. Prioritize by user impact, frequency, severity, and implementation cost.

## Definition of done for each increment

- User goal and acceptance behavior are written before implementation.
- Existing project JSON remains readable or has a documented migration.
- No fake controls, broken selectors, misleading success states, or silent data loss.
- Responsive, keyboard, reduced-motion, storage-error, and unsupported-browser states are considered.
- Syntax/static checks and relevant behavior checks pass.
- User-facing docs match actual behavior; commit and deployment status are reported accurately.

## Change control

No accounts/cloud sync, analytics, user uploads to external services, payments, permission expansion, or app-store publication without a separate explicit product and privacy decision. Native wrappers require their own dependency review, build pipeline, platform permissions, and distribution verification.
