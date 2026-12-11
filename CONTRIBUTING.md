# Contributing

Use a branch and a pull request for a proposed change. Keep editorial, asset and infrastructure changes separate when possible. Link the affected page and explain what a reviewer should compare. If you only want to flag a problem, see [Support](SUPPORT.md).

## Editorial changes

1. Identify the exact claim and whether the proposal changes the evidence, the interpretation or the wording.
2. Link the primary passage or record and identify the edition, translator and locator where available. Use scholarly work to place it in context. A book title alone is not enough for a disputed claim about a specific verse, excavation or date.
3. Follow the [essay format](wiki/Authoring.md). New full essays should be about 1,500 words, excluding notes and headings. Standalone short pieces should remain clearly identified as reading notes.
4. Check the visible citation numbers, source descriptions and links. Where sources disagree, describe the disagreement. If a published mistake changes an argument, propose a dated correction note.
5. Do not commit private course files, unpublished manuscripts, account details or secrets. Check asset and quotation rights before opening the pull request.

## Site changes

Run `node build.cjs` and `node scripts/check-site.cjs`. Review the generated diff so an intentional template change does not hide unrelated prose or citation edits. Check the affected pages on phone and desktop widths, including keyboard focus and links. If a repository file is generated, change its source and rebuild.

See the [architecture notes](wiki/Architecture.md) for where files belong and the [release runbook](wiki/Releasing.md) for publication and rollback.

### Opening an Essay

Start with a scene the source records, an object a reader can picture, or an everyday situation clearly presented as an example. Let the reader meet the people and the question before introducing specialist terms. Place a citation near any historical scene and leave out dialogue, motives and sensory details we cannot substantiate. Regenerate the Notes PDF whenever the essay text changes.
