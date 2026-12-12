# Many Beginnings

Many Beginnings is Varna Sri Raman’s notebook on history, religion and philosophy, published by ImpactMojo. The essays read scripture, argument and historical evidence with particular attention to caste and gender.

[Read the site](https://manyroots.in/) · [Reading Room](https://manyroots.in/reading/) · [Editorial Standard and Sources](https://manyroots.in/editorial/) · [Corrections](https://manyroots.in/corrections/) · [Support](https://manyroots.in/support/)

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
| Essay prose, citations or related readings | [essays.json](essays.json) and individual entries in [essay-additions](essay-additions). See the [essay format](wiki/Authoring.md). |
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

### Reading Tools

Scrolling is the default. An essay’s optional page view, Cornell writing margin and selected passages run in the reader’s browser. Notes are local and can be exported as text. The authored study PDFs are independent downloads; see [the production notes](scripts/STUDY-NOTES.md) to rebuild them. They contain selectable text and clickable references.

The main domain runs the applause function on Netlify. It stores one hashed random per-essay browser token per applause, with conditional writes; GitHub Pages calls that same endpoint. There is no reaction tracking on page load. Run `npm test` to check routes, PDF links, clap semantics and narration text preparation.

Indian-English narration is prerecorded and reviewed. The preview workflow renders both Girish (documentary) and Simran (narration), with a short comparison by default. Set `SARVAM_API_KEY` as a GitHub Actions repository secret; do not paste it in chat or commit it. The workflow requires a spending cap and produces an artifact without publishing it. To estimate cost locally, run `node scripts/narrate.cjs --estimate --sample <essay-slug>`; omit `--sample` for full audio. Native-script spellings in `narration-pronunciation.json` are for the speech script only. Listen for unfamiliar names and quotations before publishing. Add the reviewed `<essay-slug>-male.mp3` and `<essay-slug>-female.mp3` files to `docs/audio/` and rebuild to give readers a choice of voice.

### Optional Traffic Counts

Traffic analytics are off by default. To enable [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/) on the main domain, create a site in that account and put just its public beacon token and hostname in `web-analytics.json`. Do not put a Cloudflare API credential there. Rebuild and check the provider's incoming traffic. No beacon is added without a token; the configured beacon only runs on the specified hostname. Reader notes and self-checks do not send data.

## Site Addresses and Previews

Many Roots is the public address. Build metadata and the sitemap with `node build.cjs`. Generate the social JPEGs with `python -m pip install -r scripts/social-requirements.txt` and `python scripts/make-social-images.py`. Netlify runs both during deployment. GitHub Pages publishes compatibility redirects instead of a second site. The notes transfer page is deliberately available at old origins so readers can export browser-only notes; it is not indexed.
