"""OCR the Arabic CNP books (legacy image-encoded fonts) into per-page JSON.

Usage: python tools/ocr_arabic.py
Reads PDFs from tools/.books, writes tools/.ocr/<code>.json. Can be resumed.
"""
import json
import time
from pathlib import Path

import easyocr
import numpy as np
import pymupdf

HERE = Path(__file__).resolve().parent
SRC = HERE / ".books"
OUT = HERE / ".ocr"
OUT.mkdir(parents=True, exist_ok=True)

BOOKS = [
    "207103P00",  # History
    "206103P00",  # Geography
    "211107P00",  # Civic education
    "211105P00",  # Islamic thought
    "201103P01",  # Arabic texts 1
    "201103P02",  # Arabic texts 2
    "201103P03",  # Arabic texts 3
    "201104P00",  # Arabic language
]

reader = easyocr.Reader(["ar"], gpu=True, verbose=False)

for code in BOOKS:
    out_path = OUT / (code + ".json")
    pdf_path = SRC / (code + ".pdf")
    if not pdf_path.exists():
        print("missing", pdf_path, flush=True)
        continue
    doc = pymupdf.open(str(pdf_path))
    pages = {}
    if out_path.exists():
        pages = json.loads(out_path.read_text(encoding="utf-8"))
    if len(pages) >= len(doc):
        continue
    t0 = time.time()
    for i, page in enumerate(doc):
        key = str(i + 1)
        if key in pages and pages[key]:
            continue
        pix = page.get_pixmap(dpi=140)
        img = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.h, pix.w, pix.n)
        if pix.n == 4:
            img = img[:, :, :3]
        lines = reader.readtext(img, detail=0, paragraph=True)
        pages[key] = "\n".join(lines)
        if i % 10 == 0:
            print(f"{code} p{i + 1}/{len(doc)} {round(time.time() - t0, 1)}s", flush=True)
        with open(out_path, "w", encoding="utf-8") as fh:
            json.dump(pages, fh, ensure_ascii=False)
    print("DONE", code, len(doc), "pages", round(time.time() - t0, 1), "s", flush=True)
print("ALL DONE", flush=True)
