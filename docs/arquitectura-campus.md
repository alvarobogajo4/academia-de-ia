# Arquitectura del campus: tecnología, carpetas, flujo y publicación

Trasladado tal cual desde CLAUDE.md el 2026-12-10. Léelo al tocar código del campus, el diseño, la publicación o Supabase.

## Tecnología
- HTML5 + JavaScript (sin frameworks, sin paso de compilación).
- Tailwind CSS vía CDN.
- **Campus: sistema «Claustro · Medianoche»** (elegido el 2026-11-29; ver la línea de `campus/index.html` en la estructura). Lo que sigue, la estética "Cuaderno cálido", es **solo de la web antigua** (raíz, congelada como histórico). Tokens en `index.html` de la raíz:
  - `fondo` #FAF7F2, `panel` #FFFFFF, `borde` #E7E1D7, `tinta` #3A342E, `tenue` #6E665C. `white` = texto fuerte (#1A1714) y `black` = fondo de código (#EFE8DC): heredados de la v1, no son literalmente blanco y negro.
  - El color comunica estado, nunca decora: `senal` #C2410C (terracota) = acción/enlace, `piloto` #7C3AED (violeta) = **solo** decisiones de arquitecto, `ok` #15803D = completado / proyecto insignia, rojo #B91C1C = error o fuga, ámbar suave #FEF7E0 = "dónde va esto".
  - Tipografía: Barlow Semi Condensed (títulos), IBM Plex Sans (lectura), IBM Plex Mono (solo código).
  - Sin etiquetas en MAYÚSCULAS, sin tarjetas idénticas; una sola animación (la señal del mapa) y respetando "reducir movimiento".
- Se abre directamente con doble clic en `index.html`.

## Estructura de carpetas
```
index.html              → carcasa: menú, contenedor y orden de carga de scripts
js/datos/               → SOLO datos: curriculo, tecnologias, proyectos, chuleta, bitacora
js/piezas.js            → piezas visuales de lección (encargo, porQueCuando, practica, reto, test)
js/secciones.js         → vistas de progreso, tecnologías, proyectos, laboratorio, chuleta, bitácora
js/app.js               → progreso, menú, portada, página de pilar y de lección, enrutador
js/formacion.js         → sección Kit de formación (Claude para el equipo de RR. HH.; datos en js/datos/formacion.js)
js/ruta.js              → sección Ruta del arquitecto (competencias y plan de 12 meses; datos en js/datos/ruta.js)
js/sincronizar.js       → progreso en la nube (cuenta propia en Supabase o cuenta de Claude; mismo motor de fusión) o ↔ progreso.json con git
js/config-nube.js       → URL y clave PÚBLICA de Supabase (la seguridad está en las reglas RLS, nunca poner aquí la clave secreta)
supabase/               → esquema.sql (tabla progreso + reglas RLS) y prueba-rls.sql (prueba de dos usuarios que se deshace sola)
herramientas/publicar_artifact.py → genera publicar/academia.html para publicar la academia en claude.ai (Artifact privado, progreso en la cuenta vía capacidad db). El repositorio es la única fuente: tras cambios, regenerar y republicar en el mismo enlace
herramientas/sincronizar.bat → lo llaman "Abrir academia.bat" y "Guardar progreso.bat": commit+pull+push solo de progreso.json (si hay conflicto, une lecciones y pasos)
modulos/<nn>-<pilar>/   → una lección por archivo: <id-leccion>.js
laboratorio/  assets/  docs/ (fuentes en docs/fuentes.md)
campus/                 → MÁSTER v5 (se construye al lado de la web antigua y la irá sustituyendo módulo a módulo)
  index.html            → carcasa con el sistema «Claustro · Medianoche» (desde 2026-11-29; sustituye a «Mezcla») y estilos de impresión A4. Institucional y sereno (referencia: Evergreen Nexus University). Tokens en tailwind.config, todos como variables CSS (canales RGB) con su versión oscura: fondo #EEF0F2, white = superficie #FAFAFB, navy = tinta fuerte #141B2A, acento = azul medianoche #1B2A4A (marca, acción principal y lo actual; .btn-pri en píldora con texto «sobre»), accion = enlaces #2C4A8C, brillo = azul claro #8FA6D9 (detalles: anillos, barras, subrayado de palabras clave), decision = violeta #6A3BC8 (SOLO decisiones de arquitecto), ok = verde #1E7A4C con ✓ (completado), ojo = aviso, oro = fondo azul muy claro para resaltar un dato. Máximo dos acentos: azul y violeta. Tipografía: Familjen Grotesk en peso medio (títulos e interfaz; .font-extrabold/.font-black se quedan en 600) y Newsreader (.lectura). Piezas: .banda (zonas de marca en azul en los dos temas: barra lateral, «Hoy toca», paneles de Mi progreso y Mi plan, «Dilo como un experto», portada del manual, acceso) con .degradado y .sombra-marca; .curva y .anillos (líneas finas de marca, sin imágenes); fondo con resplandor y retícula de puntos; .eleva (tarjetas que se elevan al pasar el ratón); .flecha; #lectura-prog (línea de progreso de lectura en las lecciones); .num-sesion (número de la sesión en contorno). Movimiento: la entrada de la portada (.anima: anillos que se dibujan, texto por capas, barra .llena) solo la primera vez por sesión (sessionStorage campus-entrada); con «reducir movimiento» todo queda quieto. Modo oscuro: data-tema="claro|oscuro" en <html> o el del sistema (botón #tema, localStorage campus-tema); los PDF salen siempre en claro. No usar colores fijos nuevos: si hace falta uno, añadir su token con versión oscura. Contraste AA comprobado.
  js/datos/temario.js   → 8 módulos (docs/temario-v5.md) y dominios de la certificación
  js/acceso.js          → pantalla de acceso (correo y contraseña, solo por invitación; registro libre desactivado en Supabase). Sin sesión no se muestra el campus
  js/estado.js          → estado del alumno (lecciones, prácticas, pruebas, actividad, objetivos, metas) en local y en la tabla campus_progreso; fusión por marca de tiempo
  js/progreso.js        → Mi progreso: nivel, ritmo y fin estimado, racha, calendario, objetivos diarios/semanales, metas, dominios
  js/tarjetas.js        → Tarjetas de repaso (glosario, repaso, frases clave y errores; claves 'g:', 'r:', 'f:' y 'e:LID:i' en el repaso espaciado de estado.js; 'h:' del piloto anterior se ignora). «Decide tú» en cada lección = preguntas de la prueba cuyo campo d empieza por «MM.O»
  js/entrevista.js      → Modo entrevista: window.ENTREVISTA (lecciones/m08/entrevista.js, protegido) + repaso de todas las lecciones. Filtro «Preparar para» por rol: preguntas con f = familia del rol y las de lecciones que trabajan sus competencias
  js/casos.js           → Casos por familia de puesto: window.CASOS['F:LID'] en lecciones/mNN/casos.js (protegido, último en `archivos`). Un caso sobrescribe solo apertura (encargo, preguntas), sesiones.sN.problema, taller y entregable.enunciado; la familia A es el caso base. Familia del alumno en estado.familia (si no hay, la del primer rol). Todo caso nuevo lleva revision: 'pendiente' («Pendiente de revisión por una persona del ámbito») hasta que lo revise alguien del ámbito
  js/diagnostico.js     → Diagnóstico (#/diagnostico): window.DIAGNOSTICO en lecciones/m01/diagnostico.js (protegido): 8 preguntas transversales + 8 por familia A-F, cada una ligada a una lección de la ruta crítica; el resultado por competencia sale de LECCION_COMPETENCIAS y recomienda las lecciones falladas en orden de RUTA. Se guarda en estado.diagnostico. Los id no se cambian; preguntas nuevas al final de su lista; reparte la posición de la respuesta correcta
  js/habitos.js         → Hábitos base (hilo entre lecciones, desde 2026-12-01): catálogo público en js/datos/habitos.js (HABITOS: id, nombre, regla, origen 'LID:sid'; los id no se cambian, los nuevos al final). Una sesión que necesita un hábito anterior lleva `recuerda: { h, p, r }`: pregunta de recuperación (no explicación) en lenguaje válido para todas las familias, máximo 2 por lección y nunca antes de su origen en la ruta; si la pregunta cita una lección («Según 01.5…»), debe ser la de origen (usar la etiqueta MM.O, no el id). De ese campo salen «Lo que ya sabes» (sesión), «Lo que ya traes» (apertura), «Vuelve en…» (sesión de origen), tarjetas 'u:LID:sid' y el panel de Mi progreso
  js/selector.js        → Selector de prompts: dónde (chat/agente/sistema) × momento × tamaño → plantilla de una lección (busca por id y nombre, no duplica)
  js/roles.js           → Guía de CV y LinkedIn por familia de rol: window.CV_ROLES en lecciones/personal/cv-roles.js (PERSONAL: lleva el perfil real del alumno; nunca en js/datos, que es público). Se publica aparte como privado/personal.js, que el almacén solo entrega a administradores (supabase/privado.sql y su prueba prueba-privado.sql); acceso.js solo lo descarga si la cuenta es admin. Nada personal dentro de un paquete mNN.js. contenido.js solo acepta archivos con LECCIONES_V5, PRUEBAS_V5, ENTREVISTA, CV_ROLES, GUIAS_MODULO, CASOS o DIAGNOSTICO
  js/roles.js (vista)   → Mi rol objetivo: roles elegidos (estado.roles) y dominio de las 12 competencias. Datos en js/datos/competencias.js (COMPETENCIAS, LECCION_COMPETENCIAS: toda lección nueva debe tener entrada, ROLES). Plan en docs/plan-profundidad.md
  js/plan.js            → Mi plan: plan semanal hasta la fecha objetivo, diagnóstico (módulo con prueba aprobada = dominado), repaso espaciado (2/7/21 días) e hitos de carrera. Orden de la ruta en RUTA
  js/nucleo.js          → utilidades, piezas comunes (tabla, caja, plantilla copiable/descargable), progreso
  js/leccion.js         → vista de lección v5 (8 pasos + Lo esencial + Para ir más allá); la reutiliza el manual
  js/biblioteca.js      → reúne lo esencial de todas las lecciones; pack .md por módulo
  js/manual.js          → manual del módulo para imprimir/PDF (portada, índice, lecciones, autoevaluación, soluciones, glosario)
  lecciones/mNN/*.js    → una lección = un objeto de datos en window.LECCIONES_V5['NN-LL']; prueba.js → window.PRUEBAS_V5['NN']
  js/contenido.js       → CONTENIDO PROTEGIDO: las lecciones no se cargan desde index.html. Cada módulo se empaqueta en mNN.js y vive en el almacén privado "campus" de Supabase (solo usuarios con sesión; publicar solo admins, tabla admins). Modo desarrollo: localhost con ?local carga los archivos locales

### Flujo para añadir o cambiar lecciones del campus
1. Escribir la lección en campus/lecciones/mNN/ y añadir el archivo a `archivos` del módulo en campus/js/datos/temario.js (y su id a `lecciones`).
2. Probar en local con `http://localhost:8765/campus/index.html?local` (Playwright con un simulador de Supabase: nunca con credenciales reales).
3. Publicar: entrar en el campus como admin → «Publicar contenido» → Publicar el módulo. Comprobar que sin sesión el almacén responde «Object not found».
4. Al desplegar la web, NO publicar campus/lecciones/ (solo la carcasa).

### Publicación de la web (Cloudflare Pages)
- `herramientas/construir_web.py` genera `dist/` (ignorado por git): carcasa del campus + configuración pública + cabeceras de seguridad (`_headers`). Falla si encuentra lecciones o una clave secreta real.
- Cloudflare Pages, conectado al repositorio: comando de construcción `python3 herramientas/construir_web.py`, carpeta de salida `dist`. Cada push a main publica.
- **Publicada en https://academia-de-ia.pages.dev** (proyecto Pages «academia-de-ia», rama main). Supabase › URL Configuration: Site URL = esa dirección; Redirect URLs = ella/** y http://localhost:8765/**.
- La construcción genera un 404.html: sin él, Pages devolvería la portada (200) en rutas inexistentes. «Publicar contenido» solo existe en localhost y rechaza cualquier archivo que no sea una lección real.
```
- Direcciones: `#pilar`, `#pilar/leccion`, `#seccion`, `#tecnologias/<id>`.
- Una lección se registra con `window.LECCIONES['pilar/leccion'] = { html(ctx), init(raiz, ctx) }` y se carga con una línea `<script>` en `index.html`, dentro del bloque de lecciones.

