# Releasing

1. Run `node build.cjs` from the repository root.
2. Check the homepage, a nested essay, the reading map, search, a citation and phone width. Verify new routes and ensure the favicon and image files load.
3. Push the site source to `main`. [GitHub Actions](https://github.com/Varnasr/many-beginnings/actions) builds and publishes `docs/` when **Settings → Pages** is set to **GitHub Actions**. The workflow can be run manually if necessary.
4. Check the [public GitHub Pages site](https://varnasr.github.io/many-beginnings/) without signing in. Verify a specific new change, not just the status of the homepage.
5. If also releasing to [ChatGPT Sites](https://many-beginnings.varnasr.chatgpt.site/), publish that edition separately and check the same change on both public URLs.

To undo a bad GitHub release, revert the responsible commit on `main` and let Actions deploy the revert. For ChatGPT Sites, republish the previous verified version. Do not force-push release history.
