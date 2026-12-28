"""Crea las versiones ligeras (WebP) de las fotos de la web.

Cada foto de assets/fotos/ genera sus copias en assets/fotos/web/, con anchos de
640, 1200 y 2000 px como máximo. El navegador descarga la que mejor encaja.
Si cambias una foto manteniendo su nombre, vuelve a ejecutar este script:

    python3 herramientas/optimizar_fotos.py        (necesita Pillow)
"""
from pathlib import Path
from PIL import Image, ImageOps

RAIZ = Path(__file__).resolve().parent.parent / "assets" / "fotos"
ANCHOS = (640, 1200, 2000)
CALIDAD = 88

(RAIZ / "web").mkdir(exist_ok=True)
for foto in sorted(p for p in RAIZ.iterdir() if p.suffix in (".jpg", ".webp")):
    ultima = RAIZ / "web" / f"{foto.stem}-640.webp"
    if ultima.exists() and ultima.stat().st_mtime > foto.stat().st_mtime:
        continue  # ya está al día
    img = ImageOps.exif_transpose(Image.open(foto))
    icc = img.info.get("icc_profile")
    img = img.convert("RGB")
    for ancho in ANCHOS:
        w = min(ancho, img.width)
        copia = img if w == img.width else img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
        copia.save(RAIZ / "web" / f"{foto.stem}-{ancho}.webp", quality=CALIDAD, method=5, icc_profile=icc or b"")
        if w < ancho:
            break
