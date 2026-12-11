# Release runbook

## Publish

1. Pull the latest `main`. Make changes on a branch and avoid replacing unrelated work.
2. Run `node build.cjs` and `node scripts/check-site.cjs`. Inspect the rendered page and check one nested page on a narrow screen. For editorial changes, follow the new citation and confirm its source. For template changes, test the altered navigation from both the homepage and a nested essay.
3. Merge to `main`. [GitHub Actions](https://github.com/Varnasr/many-beginnings/actions) builds and uploads only `docs/`, then deploys it. The Pages source in repository settings is **GitHub Actions**. Use **Run workflow** only for an intentional rebuild of the same source.
4. Open the run for that commit, check the build and deploy jobs, then visit the [public website](https://varnasr.github.io/many-beginnings/) while signed out. Verify the specific changed page. A successful run by itself does not rule out a stale browser page or a wrong public path.

## Diagnose

| Symptom | Check |
| --- | --- |
| Build fails | Read the first failing step and reproduce it locally. Check the Node error for a missing file, malformed JSON or a missing citation target. |
| Local page works but the public page does not | Check that the run actually deployed the intended commit and that the target page was in `docs/`. Check nested links relative to the project base path. |
| HTML changes appear but styling looks old | Check that the stylesheet is in the artifact and the page links to the expected asset version. |
| A custom hostname does not work | Check the repository's Pages custom-domain setting, the hostname’s DNS record and HTTPS status separately. A checked-in CNAME file does not configure a custom domain for an Actions deployment. |

## Roll back

Revert the responsible commit, rebuild any generated files that need to change, and let Actions deploy again. Confirm the restored page while signed out. Do not force-push release history or change unrelated DNS records to fix a site build.
