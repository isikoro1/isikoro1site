# isikoro.dev portfolio

- index.html: homepage and featured project.
- works.json: all project metadata; add projects here, avoid duplicate entries.
- status: archived + archiveReason hides a project from regular listings; it appears only in the 没案 filter (#archive). Keep its URL and categories.
- gallery.js: rendering and category filtering, no dependencies or build step.
- gallery.css: responsive layout, palette, reduced-motion support.
- classic.html + style.css: preserved previous design; keep unchanged for comparison.
- games/ is the isikoro1/games submodule. Edit games in their source repository.
- Haskell Lab source is isikoro1/tools/haskell-lab.

## Validate and publish

Run node --check gallery.js and validate works.json with python3 -m json.tool.
Check category buttons, thumbnails, keyboard focus, and responsive layouts.
GitHub Pages deploys main. Preserve CNAME and the games submodule pointer.
See README.md for rollback; do not reset or force-push main.
