# Forma — Changelog

## v9 PWA completion
- Expanded the web app manifest with app identity, standalone display, orientation, categories, and shortcuts.
- Added standard and maskable app icons at 192px and 512px.
- Added install affordance with native browser prompt support and iOS Add to Home Screen guidance.
- Added offline fallback page and improved service-worker navigation fallback.
- Updated service-worker cache version to `v10-pwa` so deployed clients receive the PWA shell update.
- Kept the existing `forma_money_v5` application storage key unchanged.

## v11 — Motion refinement
- Added a consistent motion timing/easing system, animated navigation indicator, tactile press feedback, number pop feedback, subtle desktop pointer spotlight, and refined toast entrance.
- Preserved the existing layout, finance data model, PWA scope, icons and local storage key.
- Added reduced-motion handling.
