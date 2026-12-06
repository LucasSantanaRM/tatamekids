"""Compacta as prévias WebP geradas pelo navegador sem alterar o layout."""

from pathlib import Path
from PIL import Image

assets = Path(__file__).resolve().parents[1] / "public" / "assets" / "tatame" / "v2"
for path in assets.glob("*.webp"):
    if path.stat().st_size < 180_000:
        continue
    with Image.open(path) as image:
        image.save(path, "WEBP", quality=78, method=6)
    print(f"{path.name}: {path.stat().st_size // 1024} KB")
