"""Prepara la academia para publicarla como página privada en claude.ai (Artifact).

El repositorio es la única fuente: este script NO copia ni cambia el código. Solo genera
publicar/academia.html a partir de index.html (claude.ai añade su propio <html>, <head> y <body>,
así que aquí se quitan) y lista los archivos que hay que publicar junto a la página.

Uso:  python herramientas/publicar_artifact.py
Después se publica con Claude Code: "publica la academia" (herramienta Artifact, mismo enlace siempre).
"""
import json
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
html = (RAIZ / 'index.html').read_text(encoding='utf-8')

cabeza = re.search(r'<head>(.*?)</head>', html, re.S).group(1)
cuerpo_m = re.search(r'<body([^>]*)>(.*)</body>', html, re.S)
clases_body = re.search(r'class="([^"]*)"', cuerpo_m.group(1)).group(1)
cuerpo = cuerpo_m.group(2)

# Lo que ya pone claude.ai (charset, viewport) y lo que no aplica allí (icono propio de la pestaña)
cabeza = re.sub(r'\s*<meta charset[^>]*>', '', cabeza)
cabeza = re.sub(r'\s*<meta name="viewport"[^>]*>', '', cabeza)
cabeza = re.sub(r'\s*<link rel="icon" href="[^"]*">', '', cabeza)   # el SVG lleva ">" dentro: se corta por las comillas

# <html class="h-full"> y <body class="..."> desaparecen en el envoltorio: se aplican con un script
ajuste = ('<script>document.documentElement.classList.add("h-full");'
          'document.documentElement.style.colorScheme="light";'
          f'document.body.className={json.dumps(clases_body)};</script>')

pagina = cabeza.strip() + '\n' + ajuste + '\n' + cuerpo.strip() + '\n'
salida = RAIZ / 'publicar' / 'academia.html'
salida.parent.mkdir(exist_ok=True)
salida.write_text(pagina, encoding='utf-8')

# Archivos locales que carga la página (los <script src> relativos)
archivos = [s for s in re.findall(r'<script src="([^"]+)"', html) if not s.startswith('http')]
faltan = [a for a in archivos if not (RAIZ / a).exists()]
if faltan:
    raise SystemExit(f'Faltan archivos: {faltan}')
(RAIZ / 'publicar' / 'archivos.json').write_text(json.dumps({a: a for a in archivos}, indent=1), encoding='utf-8')
print(f'publicar/academia.html ({len(pagina) // 1024} KB) y {len(archivos)} archivos en publicar/archivos.json')
