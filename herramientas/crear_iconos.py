"""Crea los iconos de la pestaña del navegador y del móvil con el logo oficial en blanco sobre rojo.

    python3 herramientas/crear_iconos.py

Si cambia el logo, sube también VERSION y el nombre en las páginas, porque los
navegadores guardan el icono antiguo durante mucho tiempo.
"""
from pathlib import Path

from PIL import Image, ImageFilter

RAIZ = Path(__file__).resolve().parent.parent
VERSION = "v3"
ROJO = (227, 6, 19)

logo = Image.open(RAIZ / "assets/logos/fwlab-madrid-spain.png").convert("RGBA")
forma = logo.getchannel("A")
# El borde del PNG tiene motas sueltas. Se amplía, se suaviza y se vuelve a perfilar por la mitad
forma = forma.resize([v * 4 for v in forma.size], Image.LANCZOS).filter(ImageFilter.GaussianBlur(7))
forma = forma.point(lambda v: max(0, min(255, (v - 128) * 6 + 128)))
forma = forma.crop(forma.point(lambda v: 255 * (v > 128)).getbbox())


def icono(lado, margen):
    """El logo ocupa el cuadrado menos el margen, que es la parte del lado que queda libre a cada borde."""
    libre = round(lado * (1 - 2 * margen))
    k = libre / max(forma.size)
    letras = forma.resize([round(v * k) for v in forma.size], Image.LANCZOS)
    if lado <= 48:  # en pequeño las letras se quedan finas; se refuerzan sin cambiar su forma
        letras = letras.point(lambda v: round(255 * (v / 255) ** 0.7))
    img = Image.new("RGB", (lado, lado), ROJO)
    img.paste((255, 255, 255), ((lado - letras.width) // 2, (lado - letras.height) // 2), letras)
    return img


for lado in (32, 48, 96, 192):
    icono(lado, 0.05).save(RAIZ / f"assets/logos/icono-{VERSION}-{lado}.png")
icono(180, 0.14).save(RAIZ / f"assets/logos/icono-{VERSION}-movil.png")
icono(48, 0.05).save(RAIZ / "favicon.ico", append_images=[icono(16, 0.06), icono(32, 0.05)], sizes=[(16, 16), (32, 32), (48, 48)])
