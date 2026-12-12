"""Build 1200 × 630 JPEG previews using each page's own editorial art."""
import json
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
art = json.loads((ROOT / "artwork.json").read_text())
traditions = json.loads((ROOT / "traditions.json").read_text())
OUT = DOCS / "social"
OUT.mkdir(exist_ok=True)
SIZE = (1200, 630)


def make(name, entry):
    with Image.open(DOCS / entry[0]) as source:
        im = ImageOps.exif_transpose(source).convert("RGB")
        if im.width / im.height >= 1.70:
            card = ImageOps.fit(im, SIZE, Image.Resampling.LANCZOS)
        else:
            card = ImageOps.fit(im, SIZE, Image.Resampling.LANCZOS)
            card = ImageEnhance.Brightness(card.filter(ImageFilter.GaussianBlur(46))).enhance(0.48)
            # Keep the complete illustration; some objects sit near the very edge.
            sharp = ImageOps.contain(im, SIZE, Image.Resampling.LANCZOS)
            if sharp.height < SIZE[1]:
                sharp = sharp.resize((round(sharp.width * SIZE[1] / sharp.height), SIZE[1]), Image.Resampling.LANCZOS)
            card.paste(sharp, ((SIZE[0] - sharp.width) // 2, 0))
        fp = OUT / (name + ".jpg")
        card.save(fp, "JPEG", quality=87, progressive=True, optimize=True)
        assert fp.stat().st_size < 500_000, fp


make("many-beginnings", ["leaf-manuscript.webp"])
for slug, entry in art["essays"].items():
    make("essay-" + slug, entry)
for slug, entry in art["subjects"].items():
    make("subject-" + slug, entry)
for tradition in traditions:
    first = next((k for k in tradition["essays"] if k in art["essays"]), None)
    if first:
        make("tradition-" + tradition["id"], art["essays"][first])

for slug, entry in json.loads((ROOT / "trail-artwork.json").read_text()).items():
    make("trail-" + slug, entry)
