"""Rebuild src/assets from design-assets/. Run: python3 scripts/optimize_assets.py (needs Pillow)."""
import base64, io, re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "design-assets", ROOT / "src/assets"

def save(img, path, width):
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    img.save(path, "WEBP", quality=80, alpha_quality=90, method=6)
    print(f"{path.relative_to(ROOT)}  {path.stat().st_size // 1024} KB")

def embedded_png(svg):  # the exported SVGs only wrap a base64 PNG
    b64 = re.search(r'href="data:image/png;base64,([^"]+)"', svg.read_text()).group(1)
    return Image.open(io.BytesIO(base64.b64decode(b64))).convert("RGBA")

# Product shots: three responsive sizes (srcset) each
for n in ("sofa_1", "sofa_2", "sofa_3"):
    img = Image.open(SRC / f"furnitures/{n}.png").convert("RGBA")
    for w in (240, 480, 800):
        save(img, OUT / f"furnitures/{n}-{w}.webp", w)
save(Image.open(SRC / "furnitures/sofa_banner.png").convert("RGBA"), OUT / "furnitures/sofa_banner.webp", 640)
save(Image.open(SRC / "furnitures/sofa_hero.png").convert("RGBA"), OUT / "furnitures/sofa_hero.webp", 1000)

# Logo (SVG wrapping a 1536px PNG -> real WebP at 2x display size)
save(embedded_png(SRC / "logo/Haven Furniture Luxury Logo 1.svg"), OUT / "logo/logo.webp", 544)
# Category icons are vector: copy + minify with `npx svgo` (see package.json "optimize:icons")

# Avatar: centre-crop square, 3x of 48px
a = Image.open(SRC / "person/user-photo.png").convert("RGB")
s = min(a.size); l, t = (a.width - s) // 2, (a.height - s) // 2
save(a.crop((l, t, l + s, t + s)), OUT / "person/avatar.webp", 144)
