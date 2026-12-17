#!/usr/bin/env python3
"""
Resize and compress gallery JPEGs in assets/img/gallery (in place).
Run from repo root after:  python -m venv .venv && .venv/bin/pip install -r scripts/requirements-gallery.txt
  .venv/bin/python scripts/compress-gallery.py
"""
from __future__ import annotations

import sys
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps

REPO_ROOT = Path(__file__).resolve().parents[1]
GALLERY_ROOT = REPO_ROOT / "assets" / "img" / "gallery"
MAX_EDGE = 1600
JPEG_QUALITY = 85
SUFFIXES = {".jpg", ".jpeg"}


def process(path: Path) -> tuple[int, int]:
    before = path.stat().st_size
    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        w, h = im.size
        if max(w, h) > MAX_EDGE:
            im.thumbnail((MAX_EDGE, MAX_EDGE), Image.Resampling.LANCZOS)
        buf = BytesIO()
        im.save(buf, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
        data = buf.getvalue()

    if len(data) >= before:
        return before, before

    path.write_bytes(data)
    return before, len(data)


def main() -> int:
    if not GALLERY_ROOT.is_dir():
        print(f"Gallery folder not found: {GALLERY_ROOT}", file=sys.stderr)
        return 1

    files = sorted(
        p for p in GALLERY_ROOT.rglob("*") if p.is_file() and p.suffix.lower() in SUFFIXES
    )
    if not files:
        print("No JPEG files under assets/img/gallery")
        return 0

    total_before = 0
    total_after = 0
    changed = 0
    for path in files:
        b, a = process(path)
        total_before += b
        total_after += a
        if a < b:
            changed += 1
            pct = 100.0 * (1 - a / b) if b else 0
            print(f"{path.relative_to(REPO_ROOT)}: {b / 1e6:.2f} → {a / 1e6:.2f} MB ({pct:.0f}% smaller)")
        else:
            print(f"{path.relative_to(REPO_ROOT)}: kept ({b / 1e6:.2f} MB)")

    saved = total_before - total_after
    print(
        f"\n{len(files)} files, {changed} recompressed. "
        f"Total {total_before / 1e6:.1f} → {total_after / 1e6:.1f} MB "
        f"(saved {saved / 1e6:.1f} MB)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())