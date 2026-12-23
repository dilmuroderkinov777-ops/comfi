"""Recreate export/media from the lossless ZIP bundles."""
from pathlib import Path
from zipfile import ZipFile
import json
root = Path(__file__).resolve().parent
out = root / "media"
out.mkdir(exist_ok=True)
for archive in sorted((root / "media-archives").glob("media-*.zip")):
    with ZipFile(archive) as z:
        for name in z.namelist():
            if Path(name).name != name or not name.endswith(".webp"):
                raise ValueError(f"Unexpected archive member: {name}")
            (out / name).write_bytes(z.read(name))
manifest = json.loads((root / "media-manifest.json").read_text())
for item in manifest:
    p = out / item["filename"]
    if p.stat().st_size != item["bytes"]:
        raise ValueError(f"Size mismatch: {p.name}")
print(f"Verified {len(manifest)} images in {out}")
