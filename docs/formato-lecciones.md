# Formatos de lección y planes de estudio (historial y referencia)

Trasladado tal cual desde CLAUDE.md el 2026-12-10 para ahorrar contexto. Léelo **solo** al escribir o tocar una lección o el temario. Lo vigente para lecciones nuevas es el formato v10 (docs/plan-estudios-v10.md); las lecciones existentes siguen pintándose con el motor v7 (campos descritos abajo).

## Currículum (pilar 00 + 6 pilares + laboratorio)
0. **Claude a fondo** — el Claude de cada día (chat, prompts, instrucciones, memoria, proyectos, conectores, skills, documentos): base para enseñarlo al equipo. Explicación primero (pestaña Entiéndelo delante), práctica después.
1. **Día Cero y Estructura** — arrancar proyectos: carpetas, rules (CLAUDE.md), scaffolding.
2. **Economía de la IA** — tokens y optimización de contexto.
3. **Prompt Engineering Avanzado** — estructuras complejas y razonamiento.
4. **Conexiones** — Plugins, Skills y servidores MCP.
5. **Orquestación** — agentes, subagentes y contexto aislado.
6. **Infraestructura** — memoria persistente y gestión de permisos.
7. **Construyendo desde 0** (laboratorio) — el usuario describe un proyecto en lenguaje natural y la web devuelve el esquema de arquitectura IA necesario.

### Decisiones de arquitecto (lecciones destacadas dentro de su pilar)
- Comandos personalizados: cuándo y cómo → Pilar 04.
- Instalar, adaptar o escribir tu propia skill (auditoría) → Pilar 04.
- Subagente, skill o MCP: cómo decidir → Pilar 05.
- Equipar a tus agentes con skills (precargar o bajo demanda) → Pilar 05.
- Memoria a corto/largo plazo, /rules y .cursorrules → Pilar 06.
- Permisos en proyectos complejos → Pilar 06.

Formato de cada decisión: pregunta → regla rápida → cómo se hace → caso práctico.

### Formato de máster v2: aprender haciendo (una página por lección)
- Cada lección: **caso de su trabajo** (encargo) → **dónde va esto** (`dondeVa`: qué archivo/prompt, quién lo lee, cuándo) → concepto mínimo + **ejercicio de decisión** → **construimos juntos** (`construimos`: pasos con texto copiable y "debe salir") → **hazlo ahora en tu trabajo** (`hazloAhora`) → **plantilla** copiable → **versión cliente** → **pieza del proyecto insignia** → **repaso** (3-4 preguntas de recuperación).
- Menos explicar, más hacer: cada concepto se aterriza en "cómo lo haría yo", con comandos y prompts concretos. Lección piloto de referencia: `modulos/01-dia-cero/claude-md.js`. Las lecciones v1 se migran a este formato poco a poco.
- Cada pilar termina con un **test** y un **proyecto del pilar**.

### Formato v3 (desde 2026-11-19): Entender → Decidir → Practicar → Aplicar
Pedido por el alumno: más profundidad, más práctica y, sobre todo, **saber cuándo usar cada cosa**. Lección de referencia: `modulos/01-dia-cero/claude-md.js`. Cada lección se organiza en cuatro etapas (`etapa(n, …)`):
1. **Entender**: dónde va (`dondeVa`), `esquema` y `aFondo` (cómo funciona por dentro, con matices y límites).
2. **Decidir**: `comparativa` con la columna **“No lo uses cuando”**, `arbolDecision` (preguntas de sí/no → recomendación con porqué y “ojo”) y `sintomas` (si te pasa X, la causa suele ser Y).
3. **Practicar**: ejercicios por niveles con `decide`: nivel 1 con su caso de RR. HH., nivel 2 con casos de otros ámbitos y más opciones, nivel 3 de diagnóstico (corregir algo mal hecho), y un `retoConSolucion` sin ayuda.
4. **Aplicar**: plantilla, `promptComentado`, `construimos`, `hazloAhora`, `otrosAmbitos`, `fichaEnlace`, versión cliente, pieza insignia y repaso.
- La ficha de una lección reutiliza sus datos (`window.LECCIONES[clave].datos`), no los copia.
- Las lecciones se construyen con las piezas de `js/piezas.js` (no inventar estilos nuevos).
- **Prompt comentado** (`promptComentado`): cuando una lección enseñe a pedir algo a Claude, incluir al menos uno. Muestra cómo lo plantea el mentor antes de escribir (decisión que apoya, qué no sabe Claude, cómo se verifica, riesgos), el prompt partido en trozos con el porqué de cada uno, lo descartado y el prompt completo copiable. Casos con exportaciones de un sistema de RR. HH. y datos ficticios. Ejemplo de referencia: `modulos/03-prompting/anatomia.js`.
- **Esquema** (`esquema`): cuando una lección explique un flujo o una arquitectura (quién hace qué y en qué orden), dibujarlo con esta pieza. Etiquetas de actor en texto (Datos, Código, Tú, Claude), sin colores decorativos.
- **Otros ámbitos** (`otrosAmbitos`): People Analytics es el hilo principal, pero cada lección incluye 2-3 casos de otros ámbitos del alumno (finanzas y mercados, vivienda y macroeconomía, brecha salarial, operaciones): qué cambia en el prompt o la arquitectura y el riesgo propio de ese ámbito.
- **Fichas en PDF** (`js/datos/fichas.js`, sección `#fichas`, enlace con `fichaEnlace`): resumen de consulta de 1-2 páginas A4 por lección o tema. El PDF lo genera el navegador (estilos `@media print` en `index.html`); no se guardan PDF en el repositorio. Comprobar la paginación generando el PDF real.

### Formato v5 (desde 2026-11-23): el del campus
Lección de referencia: `campus/lecciones/m02/corregir.js`. Ocho pasos fijos: qué vas a aprender (3) → la idea (texto + visual: tarjetas, tabla o flujo) → cómo se hace → antes y después → si te pasa esto… (tabla) → errores frecuentes → ponlo en práctica (ejercicios de 5-15 min con su trabajo) → lo esencial (resumen, tabla clave, plantillas con `tipo`). Lo profundo va plegado en «Para ir más allá». Cada plantilla que es un prompt lleva `donde`: 'chat' | 'agente' | 'ambos' | 'sistema' (sello; ver lección 01.0 La brújula). Una plantilla principal por lección; las demás llevan `secundaria: true` (se pliegan en la lección y siguen en Biblioteca y manual). El orden de estudio lo da `lecciones` del temario y `orden` en cada lección; los id no se cambian nunca (el progreso se guarda por id). Las lecciones de ampliación van en `opcionales` del temario con `orden: 'A1'`, `'A2'`… (etiqueta «MM.A1»): se estudian, pero no cuentan para el avance, el plan ni la nota de la prueba. Si se fusiona una lección, su id va a `FUSIONADAS` en estado.js (traslada el progreso) y las preguntas de su prueba cambian su `d` a la lección que la absorbe. Cada lección lleva `glosario`, `repaso`, `dominios` de certificación y `fuentes` oficiales verificadas. Una sola fuente: la lección alimenta el panel «Lo esencial», la Biblioteca, el pack .md y el manual en PDF. En los textos que se pintan como HTML, escribir las etiquetas como &lt;…&gt;. Comprobar el PDF real generándolo.

### Formato v6 (desde 2026-11-26, fase 2 del plan docs/plan-profundidad.md)
Lección piloto: `campus/lecciones/m02/esquemas.js` (02.3). Es el formato v5 más dos campos opcionales que pinta `campus/js/leccion.js`:
- `resuelto`: ejemplo resuelto dentro de «Cómo se hace». Incluye `{ titulo, situacion, decisiones: [[pregunta, decisión]], resultado: { donde, nombre, texto }, clave }`: las decisiones de un experto con su porqué y el resultado copiable.
- `entregable`: al final de «Ponlo en práctica». Incluye `{ titulo, enunciado, entrega: [...], rubrica: [[criterio, insuficiente, competente, experto]], revisar }`. En `revisar`, el marcador `{rubrica}` se sustituye por la rúbrica completa. La autoevaluación se guarda en `estado.entregables` y cuenta en «Mi rol objetivo».
- Secuencia de aprendizaje: ejemplo resuelto → práctica guiada (`practica`) → entregable sin ayuda.
- Las preguntas nuevas de una prueba se añaden **al final** del array: así no cambian los índices del repaso.
- Los casos se reparten entre procesos de RR. HH. distintos, no solo rotación o buzón (tabla en el plan).

### Formato v7 (desde 2026-11-27, plan docs/plan-v7.md)
Lección piloto: `campus/lecciones/m02/esquemas.js` (02.3). Una lección con `sesiones` se pinta con `campus/js/leccion-v7.js` **por etapas, una pantalla cada vez**: El encargo (`apertura { encargo, preguntas }`, con preguntas `diferida` que se resuelven en el cierre) → 2-4 sesiones de 8-12 min → Taller (`taller { intro, comprueba }` + `practica` + `entregable`) → Cierre (lo esencial, vocabulario, una tabla de decisión, errores ≤ 4, plantillas, repaso). Las lecciones sin `sesiones` siguen en v6.
- Cada sesión: `{ id, corto, titulo, pregunta, minutos, problema, idea, visual, porDentro, ejemplo, dilo, comprueba, llevate }`. Una idea por sesión; el `problema` es siempre el mismo encargo de la apertura, que avanza.
- **Doble registro de lenguaje**: la idea primero en claro y después el término del oficio en negrita, definido una vez. `porDentro` explica el mecanismo (con fuente verificada). `dilo` = «Dilo como un experto»: término, definición y cómo decirlo a tu equipo, a un perfil técnico y a dirección.
- Piezas interactivas (`campus/js/interactivos.js`): `elegir` (explica cada opción), `clasificar`, `ordenar`, `detectar`, `mejorar`. Al menos una por sesión. Tarjetas que no son una secuencia, con `numeros: false`.
- En el cuerpo, tablas de 4 filas como mucho; la única tabla de decisión va en el cierre (`esencial.tabla`).
- El progreso por etapa se guarda en `estado.sesiones` ('LID:etapa'). El manual en PDF imprime todas las etapas con las piezas resueltas.
- Apertura y cierre de módulo (fase 3): `lecciones/mNN/guia.js` define `window.GUIAS_MODULO['NN'] = { porque, caso, requisitos, diagnostico: [{ l, p, o, c }], sintesis: { ideas, decision }, proyecto }` (protegido; primero en `archivos` del temario). Lo pinta `campus/js/modulo-v7.js` en `#/modulo/NN` y `#/cierre/NN`; el proyecto se autoevalúa con la clave `proyecto-NN`.
- Lo clave en 2 minutos (piloto 2026-11-29 en 02.3; sustituye a «Hazlo de memoria», descartado por el alumno: escribir prompts enteros no encaja con el día a día): `clave: { frases: [{ cuando, frase, evita }], ejemplos: [[así no, así sí, qué cambia]], rapidos: [piezas elegir/detectar] }` se pinta en el cierre. Las frases entran en Tarjetas ('f:LID:i') y, en las lecciones con `clave`, también los errores ('e:LID:i'). `chuleta: { titulo, puntos, plantilla }` + las frases alimentan el botón «Antes de un prompt» (js/app.js). Frases y ejercicios rápidos, de cualquier ámbito (valen para todas las familias).
- Navegación (v7.1): `window.BLOQUES` (temario.js) agrupa los módulos en el orden de RUTA; barra lateral ocultable (se recuerda en `campus-lateral`) y panel «Temario» en la barra superior.

### Formato v8 «caso de empresa primero» (piloto 2026-12-08 en 06.2 Patrones de orquestación)
Pedido por el alumno: menos teoría y test fáciles; más profundidad en lo que se decide, prompts profesionales completos escritos por Claude (nivel de sus notas de Drive: stack, estructura, seguridad, fallos sembrados y verificación), casos resueltos para leer sin gastar tokens, escenarios difíciles y auditorías. Sectores: finanzas, mercados, RR. HH. y datos, educación. Usa el motor v7 con tres añadidos:
- `recorrido` en una sesión: `{ titulo, situacion, pasos: [[quién, qué hace, texto, nota]], clave }` → «Míralo hecho de principio a fin»: prompt, salida del modelo, código, decisión humana, con «Ojo de experto».
- Pieza `escenario` `{ p, datos: [[variable, valor]], o, experto }`: decisión con varias variables y razonamiento experto.
- Pieza `auditar` `{ p, lineas, fallos: [[índice, porqué, arreglo]] }`: varios fallos escondidos en un prompt o diseño.
- `entrevista: [[pregunta, respuesta de nivel sénior, qué buscan]]` en la lección → «Así te lo preguntarán en una entrevista» en el cierre (plegada) y en el Modo entrevista.
- **Plan de estudios v8** (docs/plan-estudios-v8.md, aprobado el 2026-12-08): 12 bloques + orientación, 80 temas con estructura fija de 12 partes, y retos en el puesto del alumno en lugar de TFM. Los temas reutilizan los id de las lecciones (el progreso se conserva). Bloque 8 (Agentes) en construcción: 8.1 = 06-01 (06.1), 8.2 = 06-10 (06.2, nuevo), 8.3 = 06-02 (06.3), 8.4 = 06-04 (06.5), 8.5 = 06-11 (06.6, nuevo), 8.6 = 06-12 (06.7, nuevo), 8.7 = 06-13 (06.8, nuevo). Al insertar temas nuevos se renumeran las etiquetas del módulo 06 (hoy: 06.9 Skills para agentes, 06.10 Herramientas, 06.11 Hooks, 06.12 Permisos) (orden y referencias en el texto; los id no cambian). Mientras la web siga mostrando módulos, en el texto se cita la etiqueta MM.O, no «tema 8.x».
- Una lección v8 puede tener hasta 5 sesiones; el banco de prompts va en `esencial.plantillas` (uno principal y el resto secundarios). Una lección rehecha en v8 no lleva casos por familia (ya mezcla sectores).

### Plan v9 «de cero a experto» (aprobado el 2026-12-09)
- Índice completo en docs/plan-estudios-v9.md: 4 niveles, 16 bloques y 96 temas, de lo simple a lo complejo. Nada se usa antes de explicarse desde cero (API, SDK, Git, formatos…).
- Cada tema en tres escalones: s1 «Desde cero» (lenguaje cotidiano, analogía, esquema, cada término definido al aparecer), s2 «Cómo se usa» (paso a paso con ejemplos copiables) y s3-s4 «Nivel profesional» (formato v8: recorrido, escenarios, auditoría, entrevista).
- Bloque 2 del v9 = módulo 13 «El vocabulario técnico, desde cero» (13-01 a 13-06), en la ruta justo después del 01 (RUTA en plan.js, diagnostico.js, habitos.js y roles.js). Sus temas solo pueden recordar hábitos del módulo 01.
- Botón «Descargar para subrayar (PDF)» en cada tema v7/v8: #/subrayar/LID (VistaManual.tema en js/manual.js), A4 con margen ancho para notas.
- Bloque 3 del v9 = módulo 03 «Claude a fondo» (2026-12-09): 03.1 El mapa de Claude (03-01) · 03.2 Proyectos (03-03) · 03.3 Memoria (03-02) · 03.4 Archivos (03-06) · 03.5 Artefactos (03-07) · 03.6 Research (03-08) · 03.7 Conectores (03-09) · 03.8 Skills (03-04) · 03.9 La marca (03-05, sin cambios) · 03.10 Cowork, Chrome y Office (03-10) · 03.11 Claude en la empresa (03-11).
- Bloque 1 del v9 = módulo 01 (2026-12-10): rehechos en tres escalones 01.1 Qué es un modelo (01-01), 01.2 Tokens, contexto y coste (01-02), 01.4 Elegir modelo y esfuerzo (01-04), 01.5 Fiabilidad (01-05) y 01.7 Embeddings y RAG (01-09); 01.0, 01.3, 01.6 y las ampliaciones siguen como estaban.
- Bloque 5 del v9 = módulo 05 «Claude Code y proyectos grandes» (2026-12-10): 05.1 Qué es Claude Code (05-01) · 05.2 CLAUDE.md y memoria (05-04, origen de 'imponer') · 05.3 Ciclos (05-09) · 05.4 Permisos y modos (05-10) · 05.5 Comandos y skills (05-11) · 05.6 Plugins y marketplaces (05-12) · 05.7 Especificar (05-02) · 05.8 Prompt inicial (05-03) · 05.9 Fases (05-05) · 05.A1 Caso academia.
- Índice ampliado el 2026-12-10 a 18 bloques y 112 temas: bloque 7 «Webs profesionales con Claude Code» (fuentes oficiales y no oficiales, marcadas) y bloque 16 «Vender servicios y productos con IA». Orden de construcción: Claude Code (5), Tecnología a fondo (6) y Webs (7).
- Capturas reales de Claude: paquete protegido lecciones/mNN/capturas.js (window.CAPTURAS, imágenes WebP en base64; contenido.js acepta CAPTURAS) y campo de sesión `capturas: [{ id, titulo, pie, marcas: [[x %, y %, texto]] }]` («Así se ve en Claude», en js/leccion-v7.js). Se toman en el Chrome del alumno solo mirando y recortando nombre, correo, historial y proyectos; Claude in Chrome no puede abrir los Ajustes de Claude (esas pantallas van con esquemas o con capturas que haga el alumno). En menús, las marcas van en el margen izquierdo (x = 5).
- Los temas se redactan con subagentes Sonnet (brief común en el scratchpad) y Claude revisa, prueba y publica. Borradores de agentes 8.8 y 8.9 en la rama borrador-bloque-agentes.

### Secciones de apoyo
- **Tecnologías**: qué es, cuándo usarla, cuándo no y cómo pedirla en un prompt. Nivel "saber elegir", no experto.
- **Mis proyectos**: proyectos reales pensados para venderse a clientes.
- **Mi progreso**, **Chuleta de comandos** y **Bitácora**.
- **Regla**: al cerrar cada paso, añadir una entrada al final de `js/datos/bitacora.js` (qué hicimos, por qué, concepto practicado).

