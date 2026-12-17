#!/usr/bin/env python3
"""
Import photos from a folder into assets/img/gallery/<album>/ as web-sized JPEGs.
Converts HEIC via macOS sips; resizes/compresses with Pillow.
Usage:  .venv/bin/python scripts/import-gallery-folder.py /path/to/pics flying
"""
from __future__ import annotations

import re
import subprocess
import sys
import tempfile
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps

REPO_ROOT = Path(__file__).resolve().parents[1]
GALLERY_ROOT = REPO_ROOT / "assets" / "img" / "gallery"
MAX_EDGE = 1600
JPEG_QUALITY = 85
IMPORT_SUFFIXES = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".gif"}


def slug(stem: str) -> str:
    s = stem.lower().strip()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"[\s_]+", "-", s)
    s = re.sub(r"-+", "-", s).strip("-")
    return s or "photo"


def open_image(path: Path) -> Image.Image:
    ext = path.suffix.lower()
    if ext in (".heic", ".heif"):
        with tempfile.NamedTemporaryFile(suffix=".jpg", delete=False) as tmp:
            tmp_path = Path(tmp.name)
        try:
            subprocess.run(
                ["sips", "-s", "format", "jpeg", str(path), "--out", str(tmp_path)],
                check=True,
                capture_output=True,
            )
            with Image.open(tmp_path) as im:
                return im.copy()
        finally:
            tmp_path.unlink(missing_ok=True)
    with Image.open(path) as im:
        return im.copy()


def save_web_jpeg(im: Image.Image, dest: Path) -> None:
    im = ImageOps.exif_transpose(im)
    if im.mode not in ("RGB", "L"):
        im = im.convert("RGB")
    if max(im.size) > MAX_EDGE:
        im.thumbnail((MAX_EDGE, MAX_EDGE), Image.Resampling.LANCZOS)
    buf = BytesIO()
    im.save(buf, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
    dest.write_bytes(buf.getvalue())


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: import-gallery-folder.py <source-dir> <album-id>", file=sys.stderr)
        print("  album-id e.g. flying, travel, bike", file=sys.stderr)
        return 1

    src = Path(sys.argv[1]).expanduser().resolve()
    album_id = sys.argv[2].strip().lower()
    dest_dir = GALLERY_ROOT / album_id
    if not src.is_dir():
        print(f"Not a directory: {src}", file=sys.stderr)
        return 1
    dest_dir.mkdir(parents=True, exist_ok=True)

    files = sorted(
        f for f in src.iterdir() if f.is_file() and f.suffix.lower() in IMPORT_SUFFIXES
    )
    if not files:
        print(f"No images in {src}")
        return 0

    used = {p.stem for p in dest_dir.glob("*.jpg")}
    imported = []
    for i, src_file in enumerate(files):
        base = slug(src_file.stem)
        if base in used:
            base = f"{base}-{i + 1}"
        used.add(base)
        dest = dest_dir / f"{base}.jpg"
        im = open_image(src_file)
        save_web_jpeg(im, dest)
        rel = f"assets/img/gallery/{album_id}/{dest.name}"
        imported.append(rel)
        print(f"{src_file.name} -> {rel} ({dest.stat().st_size / 1e6:.2f} MB)")

    print(f"\nImported {len(imported)} into {dest_dir.relative_to(REPO_ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())