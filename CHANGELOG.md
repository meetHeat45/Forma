# Forma — Money Planner

## v8 — GitHub Pages stylesheet and deployment repair
- Made the stylesheet and local asset references explicitly relative to the published app directory.
- Added a stylesheet version query to reduce stale CSS reuse.
- Bumped the service-worker cache to `forma-money-planner-v8` so the new app shell is installed.
- Flattened the delivery ZIP so project files are directly at the archive root, avoiding accidental nested-folder uploads.
- Preserved the existing application code and `forma_money_v5` storage key.
