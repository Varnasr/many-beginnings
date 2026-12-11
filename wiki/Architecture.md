# Architecture

## What the build does

```text
essays.json / reading-sources.json / listening-notes.json / other editorial data
                                 |
                             build.cjs
                                 |
                     docs/**/*.html + search-index.js
                                 |
                     GitHub Pages artefact from docs/
```

The generator builds out pages from the notebook’s data and shared templates. Public routes are folders with an `index.html`. The output uses relative internal links so the same build works at the GitHub project path and at a domain root. Browser code in `docs/ui.js` handles search and display preferences. There is no backend, database or login. Preferences stay in the reader’s browser.

## Sources versus output

- `build.cjs` and the JSON files are the editable inputs. HTML and `docs/search-index.js` are generated.
- `docs/style.css`, `docs/ui.js`, illustrations, icons, fonts and their notices are hand-maintained assets. Do not delete `docs/` to do a clean build: it contains both assets and generated pages.
- `scripts/check-site.cjs` checks built entry points, footer destinations, anchors and search entries. It is a local structural check, not an external link or accessibility audit.
- `drafts/` is outside the deployed Pages artefact. The repository itself is public, so keep any genuinely private work outside it.
- The node build does not fetch cited sources. An external link can stop working without a build failure.

See [Releasing](Releasing.md) for the deployment pipeline and [Authoring](Authoring.md) for the essay format.
