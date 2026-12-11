# Editing essays and sources

An entry in `essays.json` has a stable `slug`, a display `title`, a short `deck`, a `tag`, a list of body paragraphs, related essay `links` (by slug), and `sources` (label and URL). Use the existing entries as the model. Add publication-ready content only. The generator permits inline HTML in paragraphs, so never paste untrusted scripts or raw third-party markup.

To make a new essay discoverable, add it to the relevant notebook subject in `build.cjs`, and to a reading trail when there is a reason to read it alongside other essays. The search index is rebuilt automatically. Keep the same slug when changing a headline.

For listening notes, add the timestamp in seconds, a heading, a paraphrase and an essay slug to `listening-notes.json`. Check the audio for quotes; auto-captions are not enough.

The four Paritosh Sinha lecture reading lists are recorded in `course-reading.json`. Publish bibliographic metadata and public source URLs, never a link to restricted course material. The historical timeline is maintained in `build.cjs`; identify whether each date concerns material evidence, estimated textual composition or modern publication.
