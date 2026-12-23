# Forma — Money Planner (GitHub Pages repair package)

## Important: upload the contents of this folder to the repository root

After extracting this ZIP, upload these items directly into the root of your existing GitHub Pages repository:

- `index.html`
- `css/`
- `js/`
- `assets/`
- `manifest.json`
- `sw.js`
- `README.md`
- `CHANGELOG.md`

Do **not** upload the enclosing folder `forma-money-planner-v8-repaired` as a nested folder. GitHub Pages must be able to find `index.html` at the published site root, and the stylesheet at `css/app.css`.

## Deploy

1. Extract the ZIP.
2. Open the extracted `forma-money-planner-v8-repaired` folder.
3. Upload all its contents (not the folder itself) to the root of the same repository.
4. Commit the changes and allow GitHub Pages to redeploy.
5. Open the website and refresh. The service worker cache is versioned as v8 so the new app shell can replace the previous Forma cache.

## Data safety

This package retains the existing `forma_money_v5` localStorage key. Do not clear browser storage. Keep using the same published website origin to retain access to the browser-local data.

## If the page still appears unstyled

Open the stylesheet URL directly by adding `/css/app.css` to the website's base URL. If it displays CSS source text, the file is being served. If it returns a 404, the `css` folder was not uploaded at the repository root or the repository's Pages publishing directory is configured differently.

This package has had JavaScript syntax, service-worker syntax, manifest parsing and ZIP integrity checks. A live Android browser test has not been performed.
