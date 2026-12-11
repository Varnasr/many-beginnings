# Many Beginnings

Many Beginnings is Varna Sri Raman’s notebook on history, religion and philosophy, published by ImpactMojo. The essays read scripture, argument and historical evidence with particular attention to caste and gender.

[Read the site](https://varnasr.github.io/many-beginnings/) · [Reading Room](https://varnasr.github.io/many-beginnings/reading/) · [Editorial Standard and Sources](https://varnasr.github.io/many-beginnings/editorial/) · [Corrections](https://varnasr.github.io/many-beginnings/corrections/) · [Support](https://varnasr.github.io/many-beginnings/support/)

## Build and preview

Use a current LTS version of Node.js. The build uses only Node’s standard library. No package installation, environment variables, account or database is needed.

```sh
git clone https://github.com/Varnasr/many-beginnings.git
cd many-beginnings
node build.cjs
node scripts/check-site.cjs
python3 -m http.server 8000 --directory docs
```

Open `http://localhost:8000/` in a browser. Use the server rather than opening an HTML file directly. Check a nested essay as well as the homepage.

## What to edit

| If you are changing… | Edit |
| --- | --- |
| Essay prose, citations or related readings | [essays.json](essays.json). See the [essay format](wiki/Authoring.md). |
| Essay features such as supplementary material and related displays | [essay-extras.json](essay-extras.json) and the corresponding rendering in [build.cjs](build.cjs). |
| Public bibliography or listening notes | [reading-sources.json](reading-sources.json) or [listening-notes.json](listening-notes.json). |
| Read by Tradition | [traditions.json](traditions.json) separates standalone essays and related readings. |
| Reading trails and source comparisons | [guided-trails.cjs](guided-trails.cjs). Routes contain essay slugs and a note for each stop; linked essays get a next-reading box. |
| Everyday examples and self-checks | [essay-learning.json](essay-learning.json). Each check has three explained choices and no server-side scoring. |
| Subject landing pages and essay connections | [subject-pages.json](subject-pages.json); subject membership is in [build.cjs](build.cjs). |
| Navigation, timeline, editorial policy, corrections or support | [build.cjs](build.cjs), then rebuild. |
| Styles, browser behaviour, illustrations or fonts | Source assets in [docs/](docs/). Do not edit generated HTML or `docs/search-index.js` by hand. |
| Build or publication | [GitHub Pages workflow](.github/workflows/pages.yml) and the [release runbook](wiki/Releasing.md). |

The maintained publication target is GitHub Pages. Changes merged to `main` trigger the Pages workflow. See the [maintainer handbook](wiki/Home.md) for previewing, reviewing and rolling back a release.

## Contributing and rights

Use [Contributing](CONTRIBUTING.md) for pull requests and [Support](SUPPORT.md) for the right reporting channel. The [MIT licence](LICENSE) applies to original site code. Essay text, editorial copy, images and third-party material are separate; see [Content rights](CONTENT-RIGHTS.md) before reusing them.

### Editorial Artwork

`artwork.json` maps the six subjects and each essay to its illustration, alternative text and image dimensions. Optimised WebP artwork lives in `docs/art/`; the two original subject illustrations remain at the root of `docs/`. The generated illustrations accompany the writing and are not documentary images. Preserve the distinction between a lead illustration and the diagrams within essays, which explain the arguments. When adding an essay, add a unique illustration and descriptive alt text, then rebuild and check the site.
