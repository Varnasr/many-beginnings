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

### Reading Map questions

Question paths live in `reading-map.cjs`. Each stop should link to a published essay and an accessible source for the specific claim. Read the cited passage, check it against the essay, and check that the path distinguishes direct evidence from inference. Where a source prescribes unequal treatment, identify who made the rule, whose account survives and who contested it. A reading path must not imply that proximity on the map proves influence or descent. Keep the subject list usable without the diagram or JavaScript, and run the site tests after changing a path.

### Reading Map

`unified-map-data.cjs` defines school lines and cited connections; `reading-map.cjs` supplies the existing featured question paths. Both lenses use one essay record per public essay, and the question lens uses the existing subject catalogue to keep every essay on a line. To map a new essay to a reviewed school, add a `schoolMap` array to its JSON with an ID from the school table (for example `["yoga"]`). Existing required stops and the IDs in that array are validated at build time. A school with no published essay stays off the public map. Only add a documented connection when the source supports it; comparisons and unresolved identifications have separate labels. Keep older map anchors working. The site search indexes both views.
