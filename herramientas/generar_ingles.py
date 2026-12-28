"""Crea la versión en inglés de la web en la carpeta en/.

Las páginas de en/ NO se editan a mano. Se cambia la página en castellano, se añade
la traducción del texto nuevo en herramientas/en.json y se ejecuta:

    python3 herramientas/generar_ingles.py

Si falta alguna traducción, la muestra y no escribe nada. Los textos de la cabecera,
el pie, los avisos y el mapa están en js/en.js.
"""
import html
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
WEB = "https://falling-walls-lab-madrid.vercel.app/"
DIC = json.loads((RAIZ / "herramientas" / "en.json").read_text())
CLAVES = sorted(DIC, key=len, reverse=True)
ATRIBUTOS = "alt|aria-label|placeholder|content|data-subject"
# Nombres propios y textos que son iguales en los dos idiomas
IGUALES = set("""Falling Walls Lab Madrid|Falling Walls Lab|Partners|Walls That Speak|Global Finale|Falling Walls Foundation
|Introducing Falling Walls|Walls That Speak Sessions|Meet the Breakers|Open Call Session|Labs|Berlin|Free Science for Humanity
|Error 404|website|summary_large_image|noindex|MedTech|Emerging Talents 2026|Global Finale 2025|Global Finale 2025 · © Falling Walls Foundation
|Global Finale · © Falling Walls Foundation|© Falling Walls Foundation|Madrid 2026 · CSIC|Labs ·|fwl-consent|IMDEA Materiales
|Museo Nacional de Ciencias Naturales, Madrid|0577 1989 BERLIN Mauer (1 december)|research break?|Ana Simón Chica|Francis Luciano De León|Sandra Franco Caspueñas|Brevo|Google|Vercel|aepd.es|delegadoprotecciondatos@csic.es|under a""".replace("\n", "").split("|"))


def traducir(s):
    """Sustituye los textos completos, del más largo al más corto, sin tocar lo ya traducido."""
    hechos = []

    def guardar(en):
        hechos.append(en)
        return f"\x00{len(hechos) - 1}\x00"

    for es in CLAVES:
        # Un texto está completo si a cada lado hay una etiqueta o el propio trozo empieza o acaba con una
        ini = r"(?:(?<=>)|(?<=>\n)|(?<=\x00))(\s*)" if es[0] not in "<. " else r"(\s*)"
        fin = r"(?=\s*(?:<|\x00))" if es[-1] not in "<> (" and not es.endswith("<a") else ""
        s = re.sub(ini + re.escape(es) + fin, lambda m: m[1] + guardar(DIC[es]), s)
        s = re.sub(rf'((?:{ATRIBUTOS})=")' + re.escape(es) + '"', lambda m: m[1] + guardar(DIC[es].replace('"', "&quot;")) + '"', s)
        s = re.sub(r'("(?:year|title|text|alt)": ")' + re.escape(es) + '"', lambda m: m[1] + guardar(DIC[es]) + '"', s)
    while "\x00" in s:
        s = re.sub(r"\x00(\d+)\x00", lambda m: hechos[int(m[1])], s)
    return s


# Direcciones, medidas, la fila «universidad · proyecto» y los nombres de los finalistas
SIN_TRADUCIR = re.compile(r"https?://\S+|falling-walls\.com\S*|\S+ \[arroba\] \S+|width=.*|(Universidad|UCM|CNIO)\b.*")


def pendientes(s):
    """Textos que siguen en castellano o que no están en en.json."""
    s = re.sub(r"<strong>[^<]*</strong><em>", "<em>", s)  # nombres de los finalistas
    s = re.sub(r"<!--.*?-->|<style.*?</style>|<script(?! type=\"application/json\").*?</script>", "", s, flags=re.S)
    textos = re.findall(rf'(?:{ATRIBUTOS})="([^"]+)"', s) + re.findall(r'"(?:year|title|text|alt)": "([^"]+)"', s)
    textos += re.sub(r"<[^>]+>", "\n", re.sub(r"<script.*?</script>", "", s, flags=re.S)).split("\n")
    ingles = {html.unescape(re.sub(r"<[^>]+>", "\n", v)) for v in DIC.values()}
    ingles = {t.strip() for v in ingles for t in v.split("\n")}
    return {t.strip() for t in textos if re.search(r"[A-Za-zÁ-ú]{3}", t) and html.unescape(t.strip()) not in ingles | IGUALES and not SIN_TRADUCIR.fullmatch(html.unescape(t.strip()))}


def pagina(ruta):
    f = ruta.name
    s = traducir(ruta.read_text()).replace("@ES@", f)
    s = s.replace('<html lang="es">', '<html lang="en">').replace('content="es_ES"', 'content="en_GB"')
    # Con <base href="/"> las fotos y los estilos son los mismos; solo cambian los enlaces entre páginas
    s = s.replace("  <base href=\"/\">\n", "").replace("<head>\n", '<head>\n  <base href="/">\n', 1)
    s = re.sub(r'(<a [^>]*href=")([\w-]+\.html)', r"\1en/\2", s)
    s = re.sub(r'(<a [^>]*href=")#', rf"\1en/{f}#", s)
    s = s.replace(f'<a href="en/{f}">Spanish version</a>', f'<a href="{f}">Spanish version</a>')
    propia = "" if f == "index.html" else f
    s = s.replace(f'href="{WEB}{propia}"', f'href="{WEB}en/{propia}"', 1) if 'rel="canonical"' in s else s
    s = s.replace(f'property="og:url" content="{WEB}{propia}"', f'property="og:url" content="{WEB}en/{propia}"')
    s = s.replace("assets/compartir.jpg", "assets/compartir-en.jpg")
    s = s.replace('<script src="js/main.js">', '<script src="js/en.js"></script>\n  <script src="js/main.js">')
    return s


salida, faltan = {}, {}
for ruta in sorted(RAIZ.glob("*.html")):
    s = pagina(ruta)
    if p := pendientes(s):
        faltan[ruta.name] = p
    salida[ruta.name] = s

if faltan and "--forzar" not in sys.argv:
    for f, p in faltan.items():
        print(f"\n{f}, sin traducir")
        for t in sorted(p):
            print("  ", t)
    sys.exit("\nAñade esos textos a herramientas/en.json (o a IGUALES si no cambian) y vuelve a ejecutar.")

(RAIZ / "en").mkdir(exist_ok=True)
for f, s in salida.items():
    (RAIZ / "en" / f).write_text(s)
print(len(salida), "páginas en inglés")
