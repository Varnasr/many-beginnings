# Authoring

## Essay record

Edit `essays.json` for existing essays or add a single essay record to `essay-additions/<slug>.json`. Each record contains:

| Field | Use |
| --- | --- |
| `slug` | Stable lower-case URL identifier. Do not change it for a headline revision. |
| `tag`, `short` | Theme and short label. Use an existing theme in the generator. |
| `title`, `deck` | Page heading and one-sentence description. |
| `body` | Array of paragraph strings. A string beginning with `## ` is rendered as a section heading. |
| `links` | Related essay slugs, not paths or full URLs. |
| `sources` | Ordered pairs of a bibliographic label and a public source URL. |
| `diagram` | Optional object with a `title`, `caption`, `kind` (`sequence`, `compare`, or `layers`) and `items` (a list of objects containing `label` and `text`). |

Citations such as `[1]` and `[1, 3]` in the body link to entries 1 and 3 of the source list. Numbering is one-based. Keep the body references in sync if you reorder sources. The generator accepts small amounts of inline HTML from trusted editors for emphasis and links; avoid raw pasted markup. Use HTTPS links and include locators in the citation label when the URL cannot express them.

## Capitalisation

Use Title Case for navigation and headings, with small words such as “a” and “and” in lowercase except at the start or end. Preserve accents, acronyms and proper names. The layout keeps the four primary destinations on one line at normal phone text sizes.

## Add or expand a piece

1. Read the existing entry and its cited material. For a full essay aim for roughly 1,500 words of body prose, with evidence attached to particular claims.
2. Keep the slug. Add a new record to the home page’s relevant subject in `build.cjs`. Put it in a reading route only if it belongs with the other pieces in that route. Search includes it automatically.
3. Run the build and check the page. Follow a numbered note to its source list and back, and test the related essay links.
4. For a substantive published correction, add a short dated note explaining what changed on the affected essay.

## In Brief and WhatsApp

Add a short entry in `essay-share-summaries.json` keyed by the essay slug. Use two or three sentences to name what the essay found or argues, and give the detail or qualification that matters. Write for someone receiving the text without the essay in front of them. The same paragraph appears in In Brief, Copy Summary and all WhatsApp controls. A change to the essay’s conclusion should be reflected there.

## Diagrams

Use a diagram to show a sequence, a comparison or layers of evidence. Label each part, keep the items short and say in the caption what the diagram does not establish. Do not imply that different traditions, types of evidence or sample sizes are equivalent because they share a row. Check the figure in light and dark modes and at phone width.

## Standalone Traditions and Comparisons

Place new essays under a subject with the optional `homeSubject` field. Use `traditions.json` to list a close reading or community history under a tradition. List comparisons separately under `related`, and name the community, place and source when an example is local. Do not group different communities as if a label settles what they practise.

## Other reading material

- The thematic Reading Room draws from `reading-sources.json` and the subject groups in `build.cjs`. Add individual readings with a public link, not course or curriculum listings.
- `listening-notes.json` contains timestamped notes. Paraphrase and check any short quotations against the audio.
- The timeline lives in `build.cjs`. Distinguish a dated object, a proposed date of composition, the date of an event and the date of a modern edition.
