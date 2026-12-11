# Cornell Study Notes

Each public essay has an A4 PDF at `docs/notes/<essay-slug>.pdf`. These are study sheets, not printouts of the full essay. They pair section cues with selected passages and reference numbers from `essays.json`, the examples and self-checks from `essay-learning.json`, and the key points from `essay-extras.json` where available. Every PDF includes a synthesis prompt and writing space, source links and a link back to the online essay.

## Rebuild

From the repository root, run these in a dedicated virtual environment:

```sh
python -m pip install -r scripts/study-notes-requirements.txt
python scripts/make-study-notes.py
```

Add `--essay <slug>` for a single essay, or `--out <directory>` for a separate preview build. Regenerate the PDFs after source text updates and commit the affected files. The website serves the PDFs as static files; it does not need Python at runtime. No reader notes or personal data are included.

Heading accents use Caveat Bold, licensed under the SIL Open Font License (see `scripts/pdf-fonts/OFL-Caveat.txt`). The existing Source Serif body and IBM Plex labels remain selectable and searchable when printed to PDF. Website typography is unaffected. The PDF renderer currently does not produce a formally tagged PDF; the HTML essays are the primary accessible versions.
