# Mapa del proyecto «Academia de IA» (APP_IA)

Qué hay en cada carpeta y para qué sirve. Actualizado el 2026-12-12, tras la limpieza de diseños antiguos.
Para el detalle técnico del campus, ver `docs/arquitectura-campus.md`.

## De un vistazo

```
APP_IA/
├── 🎓 campus/                → LA WEB ACTUAL: el máster (lo que estudias)
├── 📚 docs/                  → Documentación: planes, guías y fuentes
├── 🛠️ herramientas/          → Scripts que construyen, publican, sincronizan y validan
├── 🗄️ supabase/              → Base de datos en la nube (cuentas y progreso)
├── 🤖 .claude/               → Configuración de Claude Code para este proyecto
├── 🎨 propuestas-diseno/     → Prototipos y referencias visuales para decidir el diseño
├── 🏛️ index.html · js/ · modulos/ · prototipo/ → WEB ANTIGUA (histórico congelado)
├── 📦 dist/ · publicar/      → Versiones generadas para publicar (no se editan a mano)
└── 📄 archivos sueltos       → CLAUDE.md, README, accesos directos .bat…
```

**Regla rápida:** se trabaja casi siempre en `campus/` y `docs/`. Lo marcado como *generado* o *histórico* no se toca.

---

## 🎓 campus/: la web actual (el máster)

```
campus/
├── index.html               → Carcasa de la web: diseño «Sala de control», colores, tipografías y animaciones
├── js/                      → EL MOTOR: código que pinta las pantallas
│   ├── Entrada y datos del alumno
│   │   ├── acceso.js        → Pantalla de acceso (correo y contraseña, solo por invitación)
│   │   ├── estado.js        → Guarda tu progreso (local + nube) y las lecciones fusionadas
│   │   └── contenido.js     → Descarga las lecciones protegidas desde Supabase
│   ├── Cómo se ve una lección
│   │   ├── leccion-v10.js   → Motor de temas: formato v10 y v11 (cinco movimientos, taller, caso real, escalera de prompts)
│   │   ├── leccion-v7.js    → Motor anterior (v7/v8): temas aún sin rehacer
│   │   ├── modulo-v7.js     → Página de cada módulo/bloque
│   │   ├── leccion.js       → Motor v5 (lo reutiliza el manual en PDF)
│   │   └── interactivos.js  → Piezas interactivas (ejercicios, animaciones)
│   ├── Secciones del campus
│   │   ├── app.js           → Menú, portada y navegación entre páginas
│   │   ├── progreso.js      → «Mi progreso»: racha, nivel, calendario, objetivos
│   │   ├── plan.js          → «Mi plan»: plan semanal y repaso espaciado
│   │   ├── tarjetas.js      → Tarjetas de repaso
│   │   ├── diagnostico.js   → Test inicial de nivel
│   │   ├── entrevista.js    → Modo entrevista (preguntas por rol)
│   │   ├── casos.js         → Casos según tu familia de puesto (A-F)
│   │   ├── habitos.js       → Hábitos que se recuerdan entre lecciones
│   │   ├── roles.js         → Rol objetivo y guía de CV/LinkedIn
│   │   ├── selector.js      → Selector de prompts
│   │   ├── biblioteca.js    → «Lo esencial» de todas las lecciones
│   │   └── manual.js        → Manual del módulo para imprimir o sacar en PDF
│   ├── nucleo.js            → Utilidades comunes que usan todos los demás
│   └── datos/               → SOLO DATOS (públicos)
│       ├── temario.js       → Índice del máster: niveles, bloques y módulos
│       ├── competencias.js  → 12 competencias y familias de puesto A-F
│       └── habitos.js       → Catálogo de hábitos
└── lecciones/               → 🔒 CONTENIDO PROTEGIDO (nunca se publica en abierto)
    ├── m01/ → Bloque 1  · Cómo funciona la IA, por dentro       (numeración v11)
    ├── m13/ → Bloque 2  · El vocabulario técnico, desde cero (piloto v10: web.js)
    ├── m03/ → Bloque 3  · Claude a fondo
    ├── m02/ → Bloque 4  · Prompts y contexto
    ├── m05/ → Bloque 5  · Claude Code
    ├── m15/ → Bloque 6  · Skills, plugins y MCP en la práctica (6.1 mapa-piezas.js · 6.2 skills-populares.js · 6.3 instalar-con-cabeza.js)
    ├── m14/ → Bloque 7  · Taller de webs (piloto v11: construye-web.js = tema 7.5)
    ├── m11/ → Bloque 9  · Tecnología para consultores          (por rehacer)
    ├── m04/ → Bloque 11 · Herramientas, integración y apps     (por rehacer)
    ├── m06/ + m10/ → Bloque 12 · Agentes y orquestación          (en curso)
    ├── m09/ → Bloque 13 · Automatizar procesos de empresa      (por rehacer)
    ├── m07/ → Bloque 14 · Evaluación y producción              (por rehacer)
    ├── m08/ → Bloque 15 · Proyectos, gobierno y negocio        (por rehacer)
    ├── m12/ → Proyecto final · Tu caso insignia
    └── personal/cv-roles.js → Tu perfil real para la guía de CV (privado, solo admin)
```

**Ojo con la numeración:** las carpetas `mNN` conservan su número antiguo y **no se renombran**, porque el progreso guardado depende de esos id. El número de bloque que ves en la web (1, 2, 3…) viene de `temario.js` (numeración v11 desde el 2026-12-13). Bloques v11 sin carpeta todavía: 6 Skills, plugins y MCP · 7 Taller de webs · 8 Ciberseguridad · 10 API y datos · 16 Vender · 17 Carrera.

Dentro de cada `mNN/` se repiten tres archivos:
- `guia.js`: apertura y cierre del módulo.
- `prueba.js`: examen del módulo.
- `casos.js`: versiones del caso por familia de puesto.

El resto son temas, un archivo por tema (por ejemplo, `m06/subagentes.js`).

---

## 📚 docs/: documentación

```
docs/
├── Mapa y arquitectura
│   ├── mapa-del-proyecto.md     → Este archivo
│   └── arquitectura-campus.md   → Tecnología, carpetas, flujo de lecciones y publicación
├── Planes de estudio (el más reciente manda)
│   ├── plan-estudios-v11.md     → ✅ PLAN VIGENTE (aprobado 2026-12-13): «aprender haciendo», índice v11, misiones de oficio y Mapa de tecnologías
│   ├── plan-estudios-v10.md     → ✅ VIGENTE: anatomía de un tema estudiable
│   ├── plan-estudios-v9.md      → Índice de bloques y temas (numeración que se ve en la web)
│   ├── plan-master.md           → Plan general: perfil, proyecto insignia y meta a 12 meses
│   ├── plan-profundidad.md      → Competencias y roles
│   └── plan-estudios-v8.md · plan-v7.md · temario-v5.md → Históricos (el porqué de decisiones pasadas)
├── Cómo escribir lecciones y skills
│   ├── guia-redaccion.md        → Normas de redacción (lenguaje de principiante, vídeos…)
│   ├── formato-lecciones.md     → Campos de los motores v7/v8
│   └── buenas-practicas-skills.md → Cómo escribir, probar y mantener skills (descripción con «NO para», evals, validador)
├── Fuentes y recursos verificados
│   ├── fuentes.md               → Fuentes oficiales citadas
│   ├── recursos-profesionales.md→ Catálogo de recursos comprobados
│   ├── apps-ia-conectables.md   → Aplicaciones que se conectan a Claude
│   └── videos-*.md              → Selección de vídeos por bloque (criterio «vídeos con valor»)
```

---

## 🛠️ herramientas/: scripts de trabajo

| Archivo | Para qué sirve |
|---|---|
| `validar-tema.js` | Comprueba que un tema cumple el formato: `node herramientas/validar-tema.js <archivo>` |
| `probar-temas.js` | Recorre cada tema v10 y v11 en un navegador de pruebas (lecciones, test, práctica y cierre) y avisa de errores: `node herramientas/probar-temas.js [id…]`. Con `--motor` añade el tema de prueba del motor |
| `fixtures/tema-v11-prueba.js` | Tema de PRUEBA del motor v11 (no es contenido del máster): un ejemplo de cada pantalla nueva |
| `construir_web.py` | Genera `dist/` para publicar en Cloudflare Pages (sin lecciones ni claves) |
| `publicar_artifact.py` | Genera `publicar/academia.html`: la versión antigua para claude.ai |
| `sincronizar.bat` | Sube y baja tu progreso con GitHub (lo usan los `.bat` de la raíz) |
| `git-con-token.ps1` | `git pull`/`push` con token, para el portátil de empresa |

## 🗄️ supabase/: base de datos en la nube

| Archivo | Para qué sirve |
|---|---|
| `esquema.sql` | Tablas de progreso y reglas de seguridad (RLS) |
| `privado.sql` | Almacén privado de contenido personal (solo admin) |
| `prueba-rls.sql` · `prueba-privado.sql` | Pruebas de seguridad que se deshacen solas |

## 🤖 .claude/: Claude Code en este proyecto

```
.claude/
├── settings.json            → Permisos (qué se permite, qué pregunta, qué se prohíbe) y hooks
├── launch.json              → Arranca el servidor local en el puerto 8765
├── hooks/verificar-js.js    → Tras editar un .js, comprueba que no tiene errores de sintaxis
├── agents/redactor-tema.md  → Subagente que redacta un tema siguiendo la guía
└── skills/nuevo-modulo/     → Comando /nuevo-modulo para crear una lección
```
(`settings.local.json`, si existe, son ajustes personales y no se suben a git.)

## 🎨 propuestas-diseno/: prototipos para decidir el diseño

```
propuestas-diseno/
├── v12/taller-web.html      → Prototipo del método v11: tema piloto 7.5 «Construye tu web con Claude Code»
├── v11/c4-*                 → Última propuesta de «Sala de control» (prototipo + 4 capturas)
├── piloto/mini-oficina.html → Prototipo del hilo visual del Bloque 12 (pendiente de aprobar)
├── referencias/             → Capturas de academias de referencia (Duolingo, Brilliant…)
└── capturas/                → 3 capturas de herramientas web (MDN, GitHub, DevTools) para lecciones
```
Las propuestas anteriores (v7 a v11 c3) se borraron el 2026-12-12. Siguen en el historial de git si alguna vez hacen falta.

## 🏛️ Web antigua (histórico congelado, no se toca)

| Qué | Contenido |
|---|---|
| `index.html` | Portada de la primera academia («Cuaderno cálido») |
| `js/` | Su motor. **Excepción:** `js/datos/` se sigue usando (ver abajo) |
| `modulos/00-claude` … `06-infraestructura/` | Sus lecciones antiguas, por pilares |
| `prototipo/leccion-piloto.html` | Prototipo de lección del temario v5 |
| `progreso.json` | Progreso de la web antigua, sincronizado con git |

**`js/datos/` sigue vivo:**
- `bitacora.js`: diario del proyecto; se añade una entrada al cerrar cada paso.
- `curriculo.js`: contiene `INSIGNIA`, el Copiloto de People Analytics.
- Además: `glosario`, `modelos`, `proyectos`, `tecnologias`, `chuleta`, `fichas`, `formacion` y `ruta`.

## 📦 Carpetas generadas (no se editan a mano; git las ignora)

| Carpeta | La genera | Para qué |
|---|---|---|
| `dist/` | `herramientas/construir_web.py` | Lo que se publica en https://academia-de-ia.pages.dev |
| `publicar/` | `herramientas/publicar_artifact.py` | Versión de la web antigua para claude.ai |

## 📄 Archivos sueltos de la raíz

| Archivo | Para qué |
|---|---|
| `CLAUDE.md` | Instrucciones que Claude lee siempre: objetivo, reglas y estado actual |
| `README.md` | Presentación del proyecto y cómo abrirlo |
| `Abrir academia.bat` | Trae tu progreso del otro ordenador y abre la web antigua |
| `Guardar progreso.bat` | Sube tu progreso a GitHub al terminar de estudiar |
| `.gitignore` · `.gitattributes` | Qué no se sube a git y cómo trata los finales de línea |
