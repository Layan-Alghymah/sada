---
name: Vite public dir JS not served in dev
description: In Vite dev mode, .js files placed in public/ are NOT served — the SPA HTML fallback intercepts them instead.
---

## The Rule
Never put `.js` files in `public/` for a Vite project. Vite's dev server routes all `.js` requests through its module transform pipeline; if the file isn't a recognized module entry, it falls through to the SPA HTML fallback (`index.html`). The browser silently receives HTML instead of JavaScript, so the script never executes.

**Why:** CSS, images, fonts etc. in `public/` work fine because they aren't intercepted by the module transform. Only `.js` is affected.

**How to apply:**
- If you need a large JS file that isn't an ES module: inline it directly inside a `<script>` tag in `index.html`.
- If it can be an ES module: put it in `src/` and reference it with `<script type="module" src="./src/app.js">`.
- Never put logic JS in `public/` and reference it with `<script src>` expecting it to execute.

## Confirmed on
Sada dashboard (artifacts/sada) — `public/app.js` returned `Content-Type: text/html` (index.html content) for every request. Fix: inlined entire app.js into index.html as a `<script>` block.
