# Forma — Money Planner v9

A privacy-first personal finance planner for GitHub Pages.

## Why this build is different

The application shell, CSS and JavaScript are embedded in `index.html`. This removes the separate stylesheet and script URLs that were not being applied in the previous deployment. The PWA manifest, service worker and icons remain separate because browsers require those files.

## Deploy to GitHub Pages

1. Download and extract this ZIP.
2. Open the extracted `forma-money-planner-v9` folder.
3. Upload **the contents of that folder** to the root of your existing GitHub repository (not the enclosing folder).
4. Commit the files and let GitHub Pages deploy.
5. Open the same site URL while online and reload once. The v9 service worker will update the offline shell.

The repository root should contain `index.html`, `manifest.json`, `sw.js`, and the `assets/` folder. `app-style.css` is included as a readable design source; the deployed `index.html` already contains the CSS, so it does not need to be linked.

## Data safety

- The existing localStorage key `forma_money_v5` is retained.
- The existing v5 object structure and finance operations are retained.
- No automatic storage clearing or data reset is performed.
- Data remains local to this browser/device; there is no account or cloud sync.
- Export a JSON backup from Settings before any deployment that changes your project.

## Included features

Overview, spending, transaction search/filter/sort/edit/delete, accounts, budgets, bills, savings goals, debts and repayments, reports, currency settings, light/dark mode, JSON backup/restore, CSV export, responsive mobile navigation, and offline PWA caching.

## Validation

This package was checked for JavaScript syntax, service-worker syntax, manifest validity, HTML ID references, embedded CSS presence, relative PWA asset paths, and ZIP integrity. Browser/device interaction testing is not claimed; please verify on your Android device after deployment.

## Install as an app (PWA)

Forma is configured as an installable Progressive Web App:

- `manifest.json` defines the app name, standalone display, theme colours, app icons, and shortcuts.
- `sw.js` precaches the app shell and serves the saved app shell while offline.
- `offline.html` provides a lightweight fallback if the app shell has not yet been cached.
- Standard and maskable 192px/512px icons are included.
- The in-app **Install app** control uses the browser's install prompt when supported. On iPhone/iPad, use Safari's Share menu → **Add to Home Screen**.

PWA installation and service workers require HTTPS (GitHub Pages provides HTTPS) or localhost. Open the deployed site once while online, wait for the service worker to install, then use the browser's Install app / Add to Home screen option. Offline access is available after the first successful online load and cache installation.


## GitHub Pages PWA path alignment
This build places the manifest icons and Open Graph preview at the repository root, matching the current `Forma` repository layout. Upload the contents of this folder to the repository root (not the enclosing folder). The service worker cache is versioned `v11-pwa-pathfix`.
