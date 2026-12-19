# AGENTS.md

Personal website: static, vanilla HTML/CSS/JS. No framework, no build system, no package manager, no tests/lint/CI config. Verify JS changes with `node --check <file>`.

## Architecture

- `index.html` is only a shell: nav (`ul#header`), `#content`, footer. `script.js` is the router.
- Clicking a tab fetches a bare-HTML fragment (no `<html>`/`<head>`) into `#content` via `get_and_set_content()`.
- Page scripts (`projects.js`, `cv.js`, `pcbuild.js`) are fetched separately by `get_and_execute_script()` and appended into `#content` as a `<script>` element.
- URL-hash quick-load: the `switch` at the bottom of `script.js` maps `#projects`, `#cv`, `#pcbuild`, `#game`/`#boats`/`#boatgame`, `#spinningwheel`/`#spinnehjul` to loaders.

## Gotchas

- **Page scripts re-execute on every tab click / language switch.** Top-level `const`/`let` in a page script throws `SyntaxError: already declared` on the second run. Pre-declare shared vars as `let` at the top of `script.js` (e.g. `pc_form`, `lang_eng_btn`) and only assign them in page scripts. Function declarations are fine.
- **`index.html` cannot be opened via `file://`** — the fetch-based router fails. Serve over HTTP: `python3 -m http.server` from the repo root.
- **`ShipGirlGame/` is an empty git submodule** until `git submodule update --init`; the boat-game iframe (`/ShipGirlGame/index.html`) won't load otherwise.
- `switch_lang = true;` in `get_home`/`get_about`/`get_project` is vestigial — it is never read anywhere. Language switching is implemented per-page (see below).

## Adding a tab

1. `index.html`: add `<a id="X">Label</a>` to the nav `ul`.
2. `script.js`: add `const X_btn`, pre-declare `let` globals the page script needs, a `get_X()` that fetches fragment + runs script, a click listener, and a `#X` case in the hash switch.
3. Create the fragment `.html` (+ optional page `.js`).

Bilingual pages (CV, PC Building): two fragments `X-eng.html` / `X-nor.html`, each starting with `<img id="lang-nor" src="Flag_of_Norway.svg">` and `<img id="lang-eng" src="Flag_of_the_United_Kingdom.svg">`. The page script defines `get_eng_X`/`get_nor_X` that fetch the matching fragment and re-run the script itself. See `cv.js` / `pcbuild.js`.

## Styling

- Fragments rely on global selectors in `style.css`: `h1`/`h2`/`p` are centered at 40% width; `div p` is 600px.
- Dark mode is class-based: `:root` holds the dark palette (default), `html.light-mode` holds the light palette, and `darkmode()` in `script.js` toggles the `light-mode` class on `<html>`. New components must use the existing `--*` variables or they will break in one mode. `@media print` hides footer/header/flags.

## Repo notes

- Despite the `mariuspersen.github.io` name and `404.html`, the owner says the site is **not** hosted on GitHub Pages (`og:url` points to `https://mariusalexandersen.no/`). Don't assume Pages deployment behavior.
- The contact email (`marius@mariusalexandersen.no`) is duplicated in `index.html`, `cv-eng.html`, `cv-nor.html`, and `pcbuild.js` — update all occurrences together when it changes.