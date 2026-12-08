# Plan v7 · De «buenas lecciones» a un máster que se estudia de principio a fin

Fecha: 2026-11-27. Estado: **aprobado y en marcha (v7.1)**. Lección piloto: 02.3 «Esquemas de prompt» (`campus/lecciones/m02/esquemas.js`).

## 0. Segunda vuelta (v7.1): qué cambia respecto a la primera propuesta

Pedido del alumno: además de claridad, **un lenguaje que pueda transmitir** (no solo sencillo: con la profundidad y los términos de un experto) y una navegación que deje ver la organización del máster.

| Cambio | Antes (v7.0) | Ahora (v7.1) | Por qué |
|---|---|---|---|
| **Sesiones de una en una** | Sesiones seguidas en una página larga | Cada sesión es una pantalla, con barra de etapas (Apertura · 1 · 2 · 3 · Taller · Cierre) y «Siguiente» | Una pantalla = una idea. Se puede parar entre sesiones y el progreso se guarda por sesión |
| **Doble registro** | Lenguaje claro | Cada idea se explica primero en claro y **después con el término del oficio** (ingeniería de contexto, encadenamiento de prompts, criterio de aceptación…) | Un experto no habla solo sencillo: nombra las cosas con precisión y sabe traducirlas a cada público |
| **«Dilo como un experto»** | No existía | Pieza en cada sesión: el término y cómo decirlo **a tu equipo, a un perfil técnico y a dirección** | Lo que no sabes explicar en tres registros no lo dominas. Es la base para formar a tu equipo y para entrevistas |
| **Vocabulario del oficio** | Glosario al final | En el cierre, los términos de la lección con su frase técnica, listos para usar | Se repasa como vocabulario profesional, no como definiciones |
| **Por dentro** | «Por qué funciona», breve | Sección propia con el mecanismo real (atención, contexto finito, puntos de control) y su fuente | La profundidad deja de estar plegada |
| **Navegación** | No estaba en el plan | Temario completo por **bloques** en un panel que se abre desde la barra superior; barra lateral que se puede ocultar | El alumno no veía la organización del máster y la barra lateral le quitaba espacio |

**Regla de lenguaje (v7.1):** primero la idea en una frase que entendería cualquiera; después el término exacto en **negrita**, definido una vez; desde ahí, se usa el término. Ni jerga sin explicar ni simplificar hasta perder precisión.

---

## 1. Diagnóstico del formato actual (v5/v6)

Revisado sobre la lección de referencia 02.3 y la vista `campus/js/leccion.js`. El contenido es bueno y está bien documentado. Lo que falla es **cómo se estudia**.

| Problema | Dónde se ve (02.3) | Por qué cuesta estudiar |
|---|---|---|
| **La misma idea, tres veces en tabla** | «Qué esquema usar» (6 filas), «Si te pasa esto…» (7 filas) y «Elegir esquema en 10 s» (7 filas) dicen casi lo mismo | El alumno no sabe cuál es la buena; la repetición cansa y no consolida |
| **Una lección = 6-8 ideas a la vez** | 6 esquemas + test de tamaño + cadena + etiquetas + porqués + 7 plantillas | Supera la memoria de trabajo: se lee todo y no se queda nada |
| **El orden va al revés** | Primero los pasos abstractos y después el ejemplo resuelto | Se aprende antes viendo a un experto resolver un caso y después extrayendo la regla |
| **Interactividad al final y escasa** | Solo «Decide tú» (en la sección 5) y el repaso plegado (en la 8) | 25 minutos de lectura pasiva antes de la primera pregunta |
| **Mismo molde para todo** | 8 secciones fijas, sea la lección de concepto («Cómo funciona»), de procedimiento («Hooks») o de criterio («Subagente o skill») | Hay lecciones que no necesitan «Antes y después» y otras que necesitarían dos |
| **Sin hilo narrativo** | Cada sección trae su propio mini caso (onboarding, clima, política, calibración…) | Diez casos de dos líneas no se recuerdan; un caso que avanza, sí |
| **Profundidad plegada** | El «porqué funciona» (contexto, atención, ingeniería de contexto) está en «Para ir más allá» | Lo que convierte a un usuario en arquitecto queda como opcional |
| **Tono de manual** | Frases-regla encadenadas («Pon el porqué», «Termina con cómo comprobar») | Se entiende, pero no explica; suena a lista, no a profesor |

**Conclusión:** no hay que reescribir el saber, sino **reorganizarlo en unidades pequeñas, con un caso que avanza y una comprobación activa cada pocos minutos.**

---

## 2. Principios pedagógicos del v7 (y de dónde salen)

1. **Una idea por sesión.** Carga cognitiva (Sweller): la memoria de trabajo maneja pocas piezas nuevas a la vez.
2. **Ejemplo resuelto antes que regla.** Efecto del ejemplo resuelto: para quien empieza, ver resolver enseña más que resolver a ciegas. Después se retira la ayuda poco a poco (*fading*).
3. **Preguntar antes de explicar.** Pre-pregunta / productive failure: intentar responder antes de leer, aunque falles, mejora lo que se retiene después.
4. **Recuperar, no releer.** Práctica de recuperación: cada sesión termina con una comprobación, no con un resumen.
5. **Un caso que avanza.** Aprendizaje situado: la lección entera sigue un encargo real que se resuelve por fases.
6. **Repaso espaciado e intercalado.** Ya existe (2/7/21 días); el v7 lo alimenta con preguntas de cada sesión, no solo del repaso final.
7. **Saber cuándo no.** Cada concepto incluye su límite: en qué casos no se usa. Es lo que separa un usuario de un arquitecto.

---

## 3. Anatomía de una lección v7

```
LECCIÓN (40-70 min en total, se puede partir en días)
│
├─ 0 · Apertura (3 min)
│    El encargo: el caso que se resuelve en toda la lección (una situación de RR. HH. con personaje y plazo)
│    Lo que sabrás hacer: 3 objetivos con verbo de acción
│    ¿Qué harías tú?: 1-2 pre-preguntas (no puntúan; al final vuelves a ellas)
│
├─ Sesión 1 · [una idea] (8-12 min)
├─ Sesión 2 · [una idea]                  ← de 2 a 4 sesiones
├─ Sesión 3 · [una idea]
│    Cada sesión tiene siempre el mismo bucle:
│    1. El problema: dónde se atasca el caso (2-3 frases)
│    2. La idea: texto de lectura (máx. 3 párrafos) + 1 visual (tarjetas, flujo o tabla de 4 filas como mucho)
│    3. Por qué funciona: el mecanismo (cómo procesa Claude esto); no se pliega
│    4. Míralo hecho: ejemplo resuelto o antes/después del caso
│    5. Compruébalo: 1-2 piezas interactivas con corrección explicada
│    6. Para llevarte: una frase (alimenta «Lo esencial»)
│
├─ Taller (15-30 min)
│    Práctica guiada: el mismo tipo de tarea con menos ayuda (plantilla con huecos)
│    Entregable con rúbrica (ya existe en el v6)
│
├─ Cierre (5 min)
│    Vuelve a tus pre-preguntas: ¿cambiarías tu respuesta?
│    Lo esencial: resumen (las frases «Para llevarte») + UNA tabla de decisión + plantilla principal
│    Errores frecuentes (máx. 4) y «si te pasa esto» (solo si no se ha cubierto en las sesiones)
│
└─ Referencia (plegada): más plantillas, para ir más allá, glosario y fuentes
```

**Reglas duras:**
- Una sola tabla de decisión por lección (en el cierre). En el cuerpo, tablas de 4 filas y 3 columnas como mucho.
- Ningún mini caso suelto: los ejemplos son del caso de la lección. Los otros ámbitos entran como «lo mismo en…» (1 tarjeta).
- Una pieza interactiva al menos cada 10 minutos de lectura.
- La progresión se guarda **por sesión** (se puede dejar la lección a medias y retomarla).

### Tres tipos de lección (cambia el bucle, no las reglas)
| Tipo | Ejemplos | Qué pesa más |
|---|---|---|
| **Concepto** (entender) | 01.1 Cómo funciona, 01.2 Tokens | «Por qué funciona», predicciones, analogías |
| **Procedimiento** (hacer) | 02.3 Esquemas, 06.7 Hooks | Ejemplo resuelto, completar, ordenar pasos |
| **Criterio** (decidir) | 06.4 Subagente o skill, 08.2 AI Act | Clasificar casos, árbol de decisión, detectar el fallo |

---

## 4. Piezas interactivas nuevas (sin librerías; datos en la lección, estado en `estado.js`)

| Pieza | Qué hace el alumno | Ejemplo en 02.3 |
|---|---|---|
| `elegir` | Elige y recibe la explicación **de cada opción**, no solo de la correcta | ¿Qué esquema para revisar un comunicado contra la política? |
| `clasificar` | Reparte tarjetas en cajas (pulsando; sirve en el móvil) | 6 encargos → corto / secciones / etiquetas / agente / cadena |
| `ordenar` | Pone pasos en orden | Explorar, planificar, validar, ejecutar |
| `detectar` | Pulsa la línea que falla de un prompt | Un encargo a un agente sin criterio de terminado |
| `mejorar` | Escribe su versión y **después** ve la del experto con lo que mira | Reescribe «Arregla el checklist de onboarding» |
| `predecir` | Dice qué cree que pasará antes de verlo | ¿Qué hará Claude si mezclas política y borrador sin etiquetas? |
| `deslizador` | Mueve un valor y ve el efecto (lecciones de concepto) | Tokens y coste de un contexto largo (01.2) |

Cada fallo en una pieza va al repaso espaciado (como ya hace «Decide tú»).

---

## 5. Lenguaje y profundidad: guía de estilo

- **Voz de mentor, no de manual.** Segunda persona, frases completas y el porqué dentro de la frase. Antes: «Pon el porqué a cada regla». Después: «Cuando una regla lleva su motivo, Claude puede aplicarla en casos que no previste: si sabe que las diapositivas se proyectan, también evitará la letra pequeña».
- **Cada concepto responde a cuatro preguntas:** qué es, por qué funciona (el mecanismo), cuándo se usa y cuándo no.
- **Precisión de máster:** nombrar el término técnico real (encadenamiento de prompts, ventana de contexto, *few-shot*), explicarlo en una línea y citar la fuente oficial si es un dato concreto.
- **Nada de listas de 7 consejos.** Si hay más de 4, sobran o son dos sesiones.
- **Sin relleno:** cada párrafo debe cambiar lo que harías mañana en tu trabajo.

---

## 6. Estructura del máster (por encima de la lección)

- **Apertura de módulo** (página propia): por qué importa este módulo, el caso del módulo, mapa de lecciones con duración, requisitos previos y un diagnóstico de 5 preguntas que te dice qué lección puedes pasar rápido.
- **Cierre de módulo:** síntesis de una página, proyecto del módulo (encadena los entregables) y prueba.
- **Bloques** (agrupar los 12 módulos en 4 tramos con un hito cada uno):
  1. Fundamentos (01-03): entender y pedir bien.
  2. Trabajo real (04-05, 10): herramientas, proyectos grandes y dirigir agentes.
  3. Sistemas (06-07, 09, 11): agentes, producción, automatización y tecnología.
  4. Empresa y carrera (08, 12): gobierno, negocio y proyecto final.

---

## 7. Cambios técnicos (compatibles con lo que hay)

- `leccion.js` pinta **v6 o v7** según la lección tenga `sesiones`. Las lecciones no migradas siguen igual: no se rompe nada.
- Campos nuevos: `apertura { encargo, preguntas }`, `sesiones: [{ titulo, problema, idea, visual, mecanismo, ejemplo, comprueba: [piezas], llevate }]`, `taller`.
- Se mantienen: `id` (el progreso va por id), `esencial` (alimenta la Biblioteca, el pack .md y el manual), `entregable`, `repaso`, `glosario` y `fuentes`.
- Nuevo archivo `campus/js/interactivos.js` con las piezas de la sección 4.
- Progreso por sesión en `estado.js` (clave `s:LID:n`), fusionable como el resto.
- El manual en PDF imprime las sesiones con las piezas «resueltas» (pregunta + solución).

---

## 8. Plan de migración

| Fase | Qué | Cómo se verifica |
|---|---|---|
| 0 | Este documento + decisiones del alumno | Visto bueno · **hecho 2026-11-27** |
| 1 | Piezas interactivas + vista v7 + piloto 02.3 + navegación por bloques | **Hecho 2026-11-27**: Playwright, 82 lecciones sin errores, móvil a 390 px sin desplazamiento horizontal, modo oscuro y manual 02 en PDF (51 págs.) |
| 2 | Valoración del piloto por el alumno (estudiarla de verdad) y ajustes | Sus comentarios |
| 3 | Módulo 02 completo en v7 + apertura y cierre de módulo | **Lecciones hechas 2026-11-27** (6 de 6, cada una con su encargo y su entregable; 16 afirmaciones de fuentes comprobadas). Apertura y cierre del módulo 02 **hechos 2026-11-27** (diagnóstico por lección, síntesis, vocabulario del módulo y proyecto con rúbrica) |
| 4a | **Módulo 01 completo y publicado 2026-11-27** (8 lecciones, apertura y cierre) | Playwright sin errores |
| 4b | **Módulo 03 completo y publicado 2026-11-27** (6 lecciones, apertura y cierre) | Playwright sin errores |
| 4c | **Módulo 05 completo 2026-11-27** (5 lecciones + 05.A1, apertura y cierre; fuentes contrastadas de nuevo) | Playwright sin errores |
| 4d | **Módulo 04 completo 2026-11-27** (6 lecciones + 04.A1 y 04.A2, apertura y cierre; fuentes contrastadas de nuevo) | Playwright sin errores |
| 4e | **Módulo 06 completo 2026-11-27** (8 lecciones + 06.A1, apertura y cierre; fuentes contrastadas de nuevo) | Playwright sin errores |
| 4f | **Módulo 10 completo 2026-11-29** (6 lecciones, apertura y cierre; fuentes de Claude Code contrastadas de nuevo: el rewind sí deshace lo que la terminal cambia en archivos que Claude ya editó; /rename y --resume por nombre) | Playwright: 36 pantallas y 30 ejercicios sin errores, móvil y oscuro |
| 4g | **Módulo 11 completo 2026-11-29** (6 lecciones, apertura y cierre; Supabase, retención de la API, artefactos, Stripe y Power Apps contrastados de nuevo) | Playwright: 36 pantallas y 30 ejercicios sin errores, móvil y oscuro |
| 4h | **Módulo 09 completo 2026-11-29** (7 lecciones, apertura y cierre; Microsoft, OWASP 2026 y NIST contrastados de nuevo) | Playwright: 42 pantallas y 35 ejercicios sin errores, móvil y oscuro |
| 4i | **Módulo 07 completo 2026-12-02** (4 lecciones y 2 opcionales, apertura y cierre; un solo sistema de principio a fin; errores, límites, caché, lotes, obsolescencias e inyección contrastados de nuevo; hábitos base de serie) | Playwright: 36 pantallas y 34 ejercicios sin errores, móvil y oscuro |
| 4j | **Módulo 08 completo 2026-12-02** (7 lecciones, apertura y cierre; hilo: la cartera de IA del área; AI Act, RDL 39/2026 y AEPD contrastados de nuevo; hábitos base de serie; la guía de CV protegida no se toca) | Playwright: 42 pantallas y 35 ejercicios sin errores, móvil y oscuro |
| 4k | **Módulo 12 completo 2026-12-03** (5 fases del proyecto final, apertura y cierre; hilo: el asistente de RR. HH. o un caso propio; entregable con rúbrica en cada fase; hábitos base de serie). **Con él, todo el recorrido principal está en v7**; quedan en v6 las ampliaciones 01.A1 y 01.A2 | Playwright: 30 pantallas y 25 ejercicios sin errores, móvil y oscuro |
| 5a | **Piloto v8 2026-12-08**: 06.2 Patrones de orquestación rehecha como «caso de empresa primero» (5 sesiones, 4 sectores, recorridos completos, escenarios, auditorías, 7 prompts). Temario nuevo de Agentes aprobado: 10 lecciones + Worktrees | Playwright: módulo 06, hábitos y 82 lecciones sin errores; móvil y oscuro. Pendiente: valoración del alumno |
| 4 | Resto de módulos, por orden de la ruta (01, 03, 04, 05, 10, 06…) | Un módulo por bloque de trabajo, y se publica al terminarlo |

Riesgo principal: **84 lecciones** son mucho trabajo. Hay que priorizar los módulos que más se estudian y no migrar las lecciones opcionales hasta el final.
