# Forma v9 — Rebuild and deployment hardening

- Rebuilt the deployment shell around a self-contained `index.html` with embedded CSS and application JavaScript.
- Removed the runtime dependency on separate `css/app.css` and `js/app.js` paths, addressing the failure mode visible in the unstyled deployment screenshot.
- Reworked the visual system with an editorial evergreen/linen palette, stronger hierarchy, quieter surfaces, responsive navigation and touch-first modals.
- Added defensive `hidden` state to the modal so it cannot appear as an unstyled block before the app opens it.
- Retained `forma_money_v5` and the existing finance data model and feature logic.
- Updated the service worker cache to v9 and scoped cache cleanup to Forma-owned caches only.
