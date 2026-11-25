"""Construye la versión publicable del campus en dist/ (la usa Cloudflare Pages en cada push).

Qué se publica: solo la carcasa del campus (index.html, js/, temario) y la configuración PÚBLICA de Supabase.
Qué NO se publica: campus/lecciones/ (viven en el almacén privado), la academia anterior y el resto del repositorio.

Uso local:      python herramientas/construir_web.py
En Cloudflare:  comando de construcción «python3 herramientas/construir_web.py», carpeta de salida «dist».
"""
import pathlib
import shutil
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
CAMPUS = RAIZ / 'campus'
DIST = RAIZ / 'dist'

if DIST.exists():
    shutil.rmtree(DIST, ignore_errors=True)   # en OneDrive puede quedar alguna carpeta bloqueada; se reescribe encima

# 1. Carcasa del campus, sin las lecciones
shutil.copytree(CAMPUS, DIST, ignore=shutil.ignore_patterns('lecciones', '.playwright-mcp', '*.log'), dirs_exist_ok=True)

# 2. Configuración pública de Supabase (url + clave publicable), junto al resto de scripts
shutil.copy(RAIZ / 'js' / 'config-nube.js', DIST / 'js' / 'config-nube.js')
index = DIST / 'index.html'
html = index.read_text(encoding='utf-8')
assert '../js/config-nube.js' in html, 'index.html ya no carga ../js/config-nube.js: revisa el script'
index.write_text(html.replace('../js/config-nube.js', 'js/config-nube.js'), encoding='utf-8')

# 3. Cabeceras de seguridad (Cloudflare Pages lee el archivo _headers)
(DIST / '_headers').write_text(
    '/*\n'
    '  X-Frame-Options: DENY\n'
    '  X-Content-Type-Options: nosniff\n'
    '  Referrer-Policy: strict-origin-when-cross-origin\n'
    '  Permissions-Policy: camera=(), microphone=(), geolocation=()\n',
    encoding='utf-8')

# 4. Página 404 real: con ella, Cloudflare Pages responde 404 a las rutas que no existen (sin ella devolvería la portada)
(DIST / '404.html').write_text(
    '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    '<title>Página no encontrada · Academia de IA</title><style>body{font-family:system-ui,sans-serif;background:#fff;color:#14234B;'
    'display:grid;place-items:center;min-height:100vh;margin:0;padding:16px}a{color:#2F5BD3}</style></head>'
    '<body><main><h1>Página no encontrada</h1><p><a href="/">Volver al campus</a></p></main></body></html>\n',
    encoding='utf-8')

# 5. Comprobaciones: nada de contenido privado ni secretos en lo que se publica
publicados = [p for p in DIST.rglob('*') if p.is_file()]
fallos = [str(p.relative_to(DIST)) for p in publicados if 'lecciones' in p.parts]
import re
CLAVE_SECRETA = re.compile(r'sb_secret_[A-Za-z0-9_-]{8,}|"role"\s*:\s*"service_role"')   # claves reales, no su mención en un comentario
for p in publicados:
    texto = p.read_text(encoding='utf-8', errors='ignore')
    if CLAVE_SECRETA.search(texto):
        fallos.append(f'{p.relative_to(DIST)} contiene una clave secreta')
if fallos:
    sys.exit(f'NO se publica: {fallos}')
print(f'dist/ listo: {len(publicados)} archivos (sin lecciones ni secretos)')
