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
- `scripts/check-site.cjs` checks built entry points, footer destinations, anchors and search entries. It is a local structural check, not an external link or accessibility audit. `scripts/check-discovery.cjs` checks that every essay appears in search, guides, the map, the lexicon, subjects and Start Here; the Netlify build runs both.
- `scripts/check-links.cjs` checks every source link the essays cite. It fails only on a link that answers 404 or 410 or whose host no longer exists; sites that refuse robots, time out or answer 5xx are reported and do not fail it. `.github/workflows/link-check.yml` runs it every Monday, apart from deploys. Pass URLs to check just those.
- `drafts/` holds plans for essays not yet written and is outside the deployed Pages artefact. Delete a plan once its essay is live. The repository itself is public, so keep any genuinely private work outside it.
- The node build does not fetch cited sources. An external link can stop working without a build failure.

See [Releasing](Releasing.md) for the deployment pipeline and [Authoring](Authoring.md) for the essay format.
