"""Build the RAG corpus for the Rihla demo from the official CNP books.

Text-layer PDFs are read with PyMuPDF. Arabic books (legacy fonts, no
readable text layer) are read from tools/.ocr/*.json (see ocr_arabic.py).

Output: src/data/corpus/<subject>.json
    { "book": "<title>", "lang": "fr|ar", "chunks": [[page, "text"], ...] }
"""
import json
import re
from collections import Counter
from pathlib import Path

import pymupdf

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
BOOKS = HERE / ".books"
OCR = HERE / ".ocr"
OUT = ROOT / "src" / "data" / "corpus"
OUT.mkdir(parents=True, exist_ok=True)

# subject id -> (book title, lang, [source codes])
SOURCES = {
    "maths": ("Mathématiques — 1ʳᵉ année secondaire", "fr", ["222104P01", "222104P02"]),
    "svt": ("Sciences de la vie et de la terre — 1ʳᵉ année secondaire", "fr", ["225104P00"]),
    "physique": ("Physique — 1ʳᵉ année secondaire", "fr", ["223103P00"]),
    "chimie": ("Chimie — 1ʳᵉ année secondaire", "fr", ["224101P00"]),
    "francais": ("Français — 1ʳᵉ année secondaire", "fr", ["221104P00"]),
    "anglais": ("Perform Through English — 1ˢᵗ form", "en", ["241104P00"]),
    "technologie": ("Technologie — Manuel d'activités", "fr", ["228103P01", "228103P02"]),
    "histoire": ("التاريخ — السنة الأولى ثانوي", "ar", ["207103P00"]),
    "geographie": ("الجغرافيا — السنة الأولى ثانوي", "ar", ["206103P00"]),
    "civique": ("التربية المدنية — السنة الأولى ثانوي", "ar", ["211107P00"]),
    "pensee": ("التفكير الإسلامي — السنة الأولى ثانوي", "ar", ["211105P00"]),
    "arabe": ("اللغة العربية — آفاق أدبية", "ar", ["201104P00", "201103P01", "201103P02", "201103P03"]),
}

NUM_LINE = re.compile(r"^[\s\-–—.()]*([0-9]{1,3})[\s\-–—.()]*$")


def is_ocr(code: str) -> bool:
    return (OCR / f"{code}.json").exists()


def read_pages(code: str) -> dict[int, str]:
    """Return {pdf page index (1-based): raw text}."""
    pages: dict[int, str] = {}
    if is_ocr(code):
        data = json.loads((OCR / f"{code}.json").read_text(encoding="utf-8"))
        for key, text in data.items():
            pages[int(key)] = text
    else:
        doc = pymupdf.open(str(BOOKS / f"{code}.pdf"))
        for i, page in enumerate(doc):
            pages[i + 1] = page.get_text()
    return pages


def clean_text(text: str, ocr: bool) -> str:
    text = text.replace("\u00ad", "")
    if not ocr:
        # re-join words hyphenated across lines
        text = re.sub(r"([A-Za-zÀ-ÿ])-\s*\n\s*([a-zà-ÿ])", r"\1\2", text)
    lines = [re.sub(r"[ \t]+", " ", l).strip() for l in text.split("\n")]
    lines = [l for l in lines if l]
    return "\n".join(lines)


def detect_offset(pages: dict[int, str]) -> int:
    """Most frequent (printed page number - pdf page index) offset."""
    diffs: Counter[int] = Counter()
    for idx, raw in pages.items():
        lines = [l.strip() for l in raw.split("\n") if l.strip()]
        edge = lines[:2] + lines[-2:]
        for line in edge:
            m = NUM_LINE.match(line)
            if m:
                n = int(m.group(1))
                if 0 < n < 600 and abs(n - idx) < 220:
                    diffs[n - idx] += 1
    if not diffs:
        return 0
    offset, count = diffs.most_common(1)[0]
    return offset if count >= 3 else 0


def page_number(idx: int, raw: str, offset: int) -> int:
    lines = [l.strip() for l in raw.split("\n") if l.strip()]
    edge = lines[:2] + lines[-2:]
    for line in edge:
        m = NUM_LINE.match(line)
        if m:
            n = int(m.group(1))
            if 0 < n < 600 and n == idx + offset:
                return n
    return idx + offset


def split_chunks(text: str, max_len: int = 900) -> list[str]:
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return []
    # split on sentence ends (Latin + Arabic), keep it simple
    parts = re.split(r"(?<=[.!?؟;:])\s+", text)
    chunks, current = [], ""
    for part in parts:
        if len(current) + len(part) + 1 <= max_len:
            current = (current + " " + part).strip()
        else:
            if current:
                chunks.append(current)
            while len(part) > max_len:
                chunks.append(part[:max_len])
                part = part[max_len:]
            current = part
    if current:
        chunks.append(current)
    chunks = [c for c in chunks if len(c) >= 60]
    # merge tiny tail into previous chunk
    if len(chunks) >= 2 and len(chunks[-1]) < 160:
        tail = chunks.pop()
        chunks[-1] = chunks[-1] + " " + tail
    return chunks


def build() -> None:
    report = []
    for subject, (title, lang, codes) in SOURCES.items():
        chunks: list[list] = []
        used = []
        for code in codes:
            if not (BOOKS / f"{code}.pdf").exists() and not is_ocr(code):
                continue
            pages = read_pages(code)
            ocr = is_ocr(code)
            offset = detect_offset(pages)
            n = 0
            for idx in sorted(pages):
                raw = pages[idx]
                text = clean_text(raw, ocr)
                pno = page_number(idx, raw, offset)
                for chunk in split_chunks(text):
                    chunks.append([pno, chunk])
                    n += 1
            used.append(f"{code}:{n}")
        payload = {"book": title, "lang": lang, "chunks": chunks}
        (OUT / f"{subject}.json").write_text(
            json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        report.append((subject, len(chunks), sum(len(c[1]) for c in chunks), " ".join(used)))
    for row in report:
        print(f"{row[0]:12} chunks={row[1]:4} chars={row[2]:7} {row[3]}")


if __name__ == "__main__":
    build()
