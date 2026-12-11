# Architecture

This is a static site. `build.cjs` reads `essays.json`, `listening-notes.json` and `course-reading.json`, and emits HTML and a browser-side search index into `docs/`. It does not fetch sources or require a network at build time.

`docs/style.css`, `docs/ui.js`, illustrations, icons and fonts are source assets. Other HTML and `search-index.js` are generated. The site uses relative paths so it works at a project URL such as `/many-beginnings/`. Search resolves its index and result links from the browser script's own location. The theme preference is stored on the reader's device; there is no database or account system.

The private editorial workspace and the public repository are separate. Do not add private manuscripts, credentials, browsing data or deployment secrets to this repository.
