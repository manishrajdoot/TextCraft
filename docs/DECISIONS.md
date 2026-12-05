# Architecture Decision Records

## ADR-001 — Keep the current product local-first and static

**Status:** Accepted  
**Decision:** Continue with static GitHub Pages delivery for the PWA increment. Keep projects in IndexedDB and preferences in localStorage.  
**Reason:** No server, account, or secrets are needed for core editing; this preserves the current privacy and deployment model.  
**Consequence:** Projects do not sync between devices unless users export/import them. Browser storage can be cleared and must not be described as a backup.

## ADR-002 — Treat native desktop/mobile apps as separate releases

**Status:** Accepted  
**Decision:** Do not imply responsive/PWA support is a signed native app or store listing. Evaluate Tauri and Capacitor in a later architecture gate.  
**Reason:** Native packaging requires build systems, signing, update policy, OS permission review, and device/store verification that this static repository does not yet contain.  
**Consequence:** PWA is the current cross-device target; native release dates are not promised.

## ADR-003 — Design before feature implementation

**Status:** Accepted  
**Decision:** Keep the brief, SDLC, prototype, architecture, and roadmap in versioned repository documentation before adding product surface area.  
**Reason:** The requested scope spans product behavior and multiple operating systems; explicit acceptance and support boundaries reduce fake controls and misaligned expectations.
