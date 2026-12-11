# Many Beginnings

Varna Sri Raman’s reading notebook on history, myth, philosophy and religion.

[Read Many Beginnings](https://many-beginnings.varnasr.chatgpt.site/)

The essays link directly to their sources and to other pieces that take up the same question. Start with the notebook on the homepage or follow a route in the reading map.

## Work on the site

Edit the essays in `essays.json` or the interview notes in `listening-notes.json`. Run `node build.cjs` from this folder to rebuild the HTML and search index in `docs/`. There are no build dependencies.

GitHub Actions builds and deploys the site from `docs/`. In **Settings → Pages**, select **GitHub Actions** as the publishing source. The workflow runs on pushes to `main` and can also be run manually. The relative links work at both the GitHub Pages project path and the root of a custom domain.

The webfonts are distributed under the SIL Open Font License. Copies of their licences are in `docs/fonts/`.
