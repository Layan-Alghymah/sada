---
name: Vite base-path script src
description: Classic scripts in index.html break when using absolute paths under a non-root Vite base path
---

**Rule:** Always use relative paths (`./app.js`, `./styles.css`) for `<script src>` and `<link href>` in `index.html` when the Vite config uses a dynamic `BASE_PATH`.

**Why:** Vite is configured with `base: process.env.BASE_PATH` (e.g. `/sada/`). Files in `public/` are served at `BASE_PATH/filename`. An absolute `/app.js` resolves to the root `/app.js` which 404s. This causes ALL `window.*` functions (doLogin, etc.) to never register, leading to "X is not defined" errors on any inline event handler.

**How to apply:** Any time a new `<script src>` or asset reference is added to `index.html` in this project, use `./filename` not `/filename`.
