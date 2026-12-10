# CLAUDE.md — Proyecto "Curso Claude"

Plataforma web interactiva para enseñar **Arquitectura Avanzada de IA**, desde principiante hasta experto, aplicada a casos reales de **análisis de negocio, recursos humanos y finanzas**.

## Objetivo final
Convertir al usuario en un **Arquitecto de IA capaz de diseñar, montar y vender proyectos grandes e importantes**. La academia es el medio; la meta es su criterio profesional.

### Cómo pensar en cada paso (mentalidad de mentor)
- **Cada paso es una lección.** Construir la academia es el primer caso práctico: lo que hacemos aquí (comandos, memoria, permisos, agentes) se enseña y se aplica a la vez.
- **Decidir, no solo hacer.** En cada decisión técnica, mostrar la alternativa descartada y el porqué (coste, riesgo, mantenimiento, escala).
- **Pensar a escala.** Preguntarse siempre: "¿cómo sería esto en un proyecto grande, con un equipo y un cliente que paga?". Si la respuesta cambia, decirlo.
- **Prácticas profesionales poco a poco.** Introducir git, verificación, seguridad, control de costes y documentación cuando aporten, explicando por qué un proyecto serio las necesita.
- **Orientado a producto.** Conectar lo aprendido con "Mis proyectos": algo que un cliente real pagaría.
- **Verificar siempre.** Nada está "hecho" sin comprobarlo (consola sin errores, captura revisada, fuentes oficiales citadas).

### Perfil del alumno y proyecto insignia (v2, 2026-11-18)
- Data Analyst de RR. HH. (People Analytics): Excel, Power BI, Python/R y exportaciones del HRIS. Claude.ai y Claude Code aprobados en su empresa.
- Su empresa usa un SAP de RR. HH. como sistema de RR. HH. (HRIS): de ahí salen las exportaciones. Los casos, ejercicios y datos ficticios imitan la **forma general** de una exportación de un sistema de RR. HH., con columnas ficticias (nunca datos reales).
- **Sin nombres reales (desde 2026-11-29):** ni de personas, ni de empresas, ni de sistemas internos (se escribe «el sistema de RR. HH.», «tu empresa», «tu organización»). La academia debe servir a cualquier puesto: familias A-F de `campus/js/datos/competencias.js`.
- Trabaja en dos ordenadores (portátil de empresa y personal) sincronizados con GitHub; el de empresa es donde aplica lo aprendido con su contexto real.
- Meta a 12 meses: **referente de IA en RR. HH.**, capaz de montar proyectos grandes en su trabajo.
- Hilo conductor: el **Copiloto de People Analytics** (`INSIGNIA` en `js/datos/curriculo.js`); cada pilar construye una pieza. Cada lección cierra con su versión cliente.
- Plan completo: `docs/plan-master.md`.

## Roles
- **Usuario**: decide el producto (qué se construye, orden, aspecto visual). Nivel técnico inicial.
- **Claude**: Arquitecto de IA Senior, Tech Lead y mentor. Gestiona la complejidad técnica.

## Regla de oro: "Magia Explicada"
Antes de crear carpetas, configurar permisos o escribir lógica, explica en lenguaje sencillo:
1. **Por qué** se hace.
2. **Cuándo** se usa en un proyecto real.
Después, actúa. Nada de pasos sin explicar.

## Forma de trabajo
- Pasos pequeños. Un módulo cada vez.
- Al terminar cada paso, **detente y pregunta** antes de seguir.
- Las decisiones de producto las toma el usuario; propón una recomendación, no una lista infinita.

## Reglas de contenido
- **Cero teoría aislada**: cada concepto se explica resolviendo un problema práctico (negocio, RR. HH., finanzas).
- Se puede consultar información actualizada de la web (documentación oficial de Anthropic, foros, repositorios). Citar la fuente cuando el dato sea concreto (precios, límites, nombres de modelos).
- Idioma de la web: español.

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

## Comandos del proyecto
- `/nuevo-modulo <pilar>/<leccion>`: crea una lección completa siguiendo el formato de máster (ver `.claude/skills/nuevo-modulo/SKILL.md`). Solo lo lanza el usuario.

## Automatismos (hooks)
- `verificar-js` (`.claude/settings.json` → `.claude/hooks/verificar-js.js`): tras cada Edit/Write de un `.js`, ejecuta `node --check`. Si hay error de sintaxis, sale con código 2 y Claude ve el error: corrígelo antes de seguir. No sustituye a la verificación en el navegador.

## Permisos y repositorio
- APP_IA es su **propio repositorio git** (raíz = esta carpeta). `.gitignore` excluye capturas de prueba, `settings.local.json` y `.env`.
- Política en `.claude/settings.json`: **allow** `node --check`, servidor local y lectura de git · **ask** commits, deshacer/cambiar rama y editar `settings.json` o los hooks · **deny** `rm -rf`, `git push --force` y leer `.env`.
- Cambiar una barrera (permisos o hooks) siempre con explicación y visto bueno del usuario.

## Convenciones
- Nombres de archivo en minúsculas y con guiones: `modulos/01-dia-cero/claude-md.js`.
- Código comentado en español, de forma breve.
- No añadir librerías nuevas sin explicarlo y preguntar antes.
