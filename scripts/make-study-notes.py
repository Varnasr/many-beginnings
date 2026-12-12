#!/usr/bin/env python3
"""Render Cornell-style A4 reading notes from the notebook's public essay sources."""
from __future__ import annotations

import argparse
from html import escape, unescape
import json
from pathlib import Path
import re
import subprocess
import tempfile
import unicodedata

from fontTools.ttLib import TTFont as FontToolsFont
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://manyroots.in"
BLUE = colors.HexColor("#244962")
INK = colors.HexColor("#222a2f")
MUTED = colors.HexColor("#586673")
LINE = colors.HexColor("#a8becb")
LITE = colors.HexColor("#e7eef3")
CUEPAPER = colors.HexColor("#f6f8fa")
ALMOST_WHITE = colors.HexColor("#fdfbf7")
W, H = A4
SIDE = 43
TEXT_WIDTH = W-2*SIDE
CUE_WIDTH = 119


def load(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def text(value):
    """Strip display-only markup, carrying source wording and citation numbers over."""
    return unicodedata.normalize("NFC", unescape(re.sub(r"<[^>]*>", "", value))).replace("–", "-").replace("—", "-").replace("‑", "-")


def register_fonts(tmp):
    for name, file in (("NotebookRoman", "source-serif.woff"), ("NotebookItalic", "source-serif-italic.woff"), ("NotebookSans", "plex.woff")):
        with FontToolsFont(ROOT / "docs/fonts" / file, recalcTimestamp=False) as font:
            font.flavor = None
            ttf = Path(tmp) / (name + ".ttf")
            font.save(ttf)
        pdfmetrics.registerFont(TTFont(name, ttf))
    pdfmetrics.registerFont(TTFont("NotebookHand", ROOT / "scripts/pdf-fonts/Caveat-Bold.ttf"))


def style(name, font, size, leading, **kw):
    return ParagraphStyle(name, alignment=TA_LEFT, fontName=font, fontSize=size, leading=leading, **kw)


def styles():
    return {
        "kicker": style("kicker", "NotebookSans", 8.8, 12, textColor=BLUE, spaceAfter=7),
        "title": style("title", "NotebookRoman", 27, 31, textColor=INK, spaceAfter=7),
        "deck": style("deck", "NotebookItalic", 12, 16.5, textColor=MUTED, spaceAfter=15),
        "hand": style("hand", "NotebookHand", 20, 20, textColor=BLUE),
        "cue": style("cue", "NotebookRoman", 11, 14.7, textColor=BLUE),
        "main": style("main", "NotebookRoman", 11, 15, textColor=INK, spaceAfter=5),
        "smaller": style("smaller", "NotebookRoman", 9.9, 13.4, textColor=INK, spaceAfter=5),
        "note": style("note", "NotebookSans", 8.5, 12.5, textColor=MUTED, spaceAfter=6),
        "src": style("src", "NotebookRoman", 9.6, 13.2, textColor=BLUE, leftIndent=16, firstLineIndent=-16, spaceAfter=6),
    }


def group_sections(body):
    result = []
    heading, paras = "Opening question", []
    for item in body:
        if item.startswith("## "):
            if paras:
                result.append((heading, paras))
            heading, paras = text(item[3:]), []
        else:
            paras.append(item)
    if paras:
        result.append((heading, paras))
    return result


def source_reading(paragraphs):
    """Retain a section's opening context, then a self-contained highlighted claim."""
    paragraph = paragraphs[0]
    whole = text(paragraph)
    # Keep the lead readable while retaining the section's subject and qualifiers.
    if len(whole) > 610:
        split = re.split(r"(?<=[.!?])\s+(?=[A-Z])", whole)
        running = ""
        for segment in split:
            if len(running) >= 380:
                break
            running += (" " if running else "") + segment
        citations = list(dict.fromkeys(re.findall(r"\[\d+(?:\s*[,–-]\s*\d+)*\]", paragraph)))
        missing = " ".join(x for x in citations if x not in running)
        whole = running + (" " + missing if missing else "")
    result = [whole]
    # Prefer a later specific claim over sentence fragments such as “It was…”.
    deictic = re.compile(r"^(?:it|that|this|these|those|they|he|she|none|even then|the first|the second)\b", re.I)
    for para in paragraphs[1:]:
        for span in re.findall(r"<mark>(.*?)</mark>", para, re.S):
            claim = text(span)
            if (len(claim) < 65 or len(claim) > 290 or deictic.match(claim)
                or not re.search(r"[.!?][’”\x22']?$", claim)):
                continue
            citations = list(dict.fromkeys(re.findall(r"\[\d+(?:\s*[,–-]\s*\d+)*\]", para)))
            result.append(claim + (" " + " ".join(citations) if citations else ""))
            return result
    return result


def header_footer(slug):
    def page(canvas, doc):
        canvas.saveState()
        canvas.setTitle(doc.title)
        canvas.setAuthor("Many Beginnings")
        canvas.setSubject("Notes")
        canvas.setStrokeColor(LINE)
        canvas.setLineWidth(.5)
        canvas.line(SIDE, H - 57, W - SIDE, H - 57)
        canvas.line(SIDE, 45, W - SIDE, 45)
        canvas.setFillColor(BLUE)
        canvas.setFont("NotebookHand", 24)
        canvas.drawString(SIDE, H - 45, "Many Beginnings")
        canvas.setFont("NotebookSans", 8.4)
        canvas.drawRightString(W - SIDE, H - 42, "NOTES")
        canvas.setFont("NotebookSans", 8)
        label = "Read the essay online"
        canvas.drawString(SIDE, 31, label)
        width = pdfmetrics.stringWidth(label, "NotebookSans", 8)
        canvas.linkURL(f"{SITE}/essays/{slug}/", (SIDE, 29, SIDE + width, 39), relative=0, thickness=0)
        canvas.drawRightString(W - SIDE, 31, f"PAGE {doc.page}")
        canvas.restoreState()
    return page


def build_pdf(essay, learning, extra, output):
    st = styles()
    def p(message, name="main"):
        return Paragraph(escape(text(message)), st[name])

    def lend(left, content, shade=False):
        rows = [[p(left,"cue"), content]]
        t = Table(rows, colWidths=[CUE_WIDTH, TEXT_WIDTH-CUE_WIDTH], hAlign="LEFT")
        t.setStyle(TableStyle([
            ("VALIGN", (0,0), (-1,-1), "TOP"),
            ("BACKGROUND", (0,0), (0,-1), CUEPAPER),
            ("BACKGROUND", (1,0), (1,-1), ALMOST_WHITE if shade else colors.white),
            ("LINEBEFORE", (1,0), (1,-1), .65, LINE),
            ("LINEABOVE", (0,0), (-1,0), .55, LINE),
            ("TOPPADDING", (0,0), (-1,-1), 10),
            ("BOTTOMPADDING", (0,0), (-1,-1), 6),
            ("LEFTPADDING", (0,0), (-1,-1), 11),
            ("RIGHTPADDING", (0,0), (-1,-1), 11),
        ]))
        return [t, Spacer(1, 5)]

    guide = Table([[p("Cues","hand"), p("Notes from the essay","hand")]], colWidths=[CUE_WIDTH, TEXT_WIDTH-CUE_WIDTH], hAlign="LEFT")
    guide.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,-1),LITE), ("BOTTOMPADDING",(0,0),(-1,-1),7),
        ("TOPPADDING",(0,0),(-1,-1),5), ("LEFTPADDING",(0,0),(-1,-1),11),
        ("LINEBEFORE",(1,0),(1,-1),.65,LINE),
    ]))
    content = [
        p(essay["tag"],"kicker"), p(essay["title"],"title"), p(essay["deck"], "deck"),
        p("Cover the right column and talk through the cues. The notes use selected passages from the essay; the numbers point to the sources below.", "note"),
        guide,
    ]
    takeaways = extra.get("takeaways", [])
    if takeaways:
        content.extend(lend("Key points", [p("• " + a) for a in takeaways], True))
    for heading, paragraphs in group_sections(essay["body"]):
        content.extend(lend(heading, [p(x) for x in source_reading(paragraphs)]))
    eg=learning["example"]
    content.extend(lend("Everyday example", [p(eg["title"], "cue"), *[p(x) for x in eg["body"]]], True))

    quiz=learning["check"]
    content.extend(lend("Check your understanding", [p(quiz["question"]), *[p(f"{i+1}. {x['label']}", "smaller") for i,x in enumerate(quiz["options"])]]))
    answer, option=next((i,x) for i,x in enumerate(quiz["options"],1) if x["correct"])

    # Keep the ruled Cornell synthesis area with the prompt so it cannot split.
    lines = Table([[""] for _ in range(3)], colWidths=[TEXT_WIDTH], rowHeights=[17]*3, hAlign="LEFT")
    lines.setStyle(TableStyle([("LINEBELOW",(0,0),(-1,-1),.45,LINE)]))
    content.append(KeepTogether([
        Spacer(1,14), p("Write your synthesis","hand"), Spacer(1,4),
        p("In two or three sentences, state the essay’s answer and one thing the evidence cannot settle.", "note"),
        lines, Spacer(1,11),
        p("Check answer: " + str(answer) + ". " + option["feedback"], "smaller"),
    ]))
    if extra.get("summary"):
        content.extend([Spacer(1,4), p("Compare with the essay’s summary: "+extra["summary"],"smaller")])

    refs=[]
    for i,(name,url) in enumerate(essay["sources"],1):
        val=f"[{i}] {escape(text(name))}"
        if re.match(r"^https?://", url):
            val=f'<link href="{escape(url,quote=True)}">{val}</link>'
        refs.append(Paragraph(val,st["src"]))
    content.extend([Spacer(1,9), KeepTogether([p("Sources","hand"),Spacer(1,5),*refs])])
    doc = SimpleDocTemplate(str(output), pagesize=A4, rightMargin=SIDE, leftMargin=SIDE, topMargin=70,
        bottomMargin=56, title=essay["title"]+" | Notes", allowSplitting=1, invariant=True)
    decoration=header_footer(essay["slug"])
    doc.build(content,onFirstPage=decoration,onLaterPages=decoration)


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--out",type=Path,default=ROOT/"docs/notes")
    cli.add_argument("--essay",help="Render only the supplied essay slug")
    cli.add_argument("--deepened", action="store_true", help="Render essays with editorial revisions")
    args=cli.parse_args()
    essays=json.loads(subprocess.check_output(
        ["node", "-e", "process.stdout.write(JSON.stringify(require('./all-essays.cjs')))"],
        cwd=ROOT, text=True))
    if args.deepened:
        essays=[e for e in essays if e.get("depthRevision")]
    if args.essay:
        essays=[e for e in essays if e["slug"]==args.essay]
        if not essays:
            cli.error("Unknown essay slug")
    learning, extras = load("essay-learning.json"), load("essay-extras.json")
    args.out.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        register_fonts(tmp)
        for essay in essays:
            slug=essay["slug"]
            build_pdf(essay,learning[slug],extras.get(slug,{}),args.out/(slug+".pdf"))
    print(f"Rendered {len(essays)} Cornell notes in {args.out}.")


if __name__=="__main__":
    main()
