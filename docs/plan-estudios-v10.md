# Plan de estudios v10 · Un máster de IA aplicada que se estudia (propuesta del 2026-12-10)

El v10 mantiene el índice del v9 (docs/plan-estudios-v9.md: 4 niveles, 18 bloques) y cambia **cómo se estudia cada tema**. Motivo: el alumno estudió 13.1 y lo vio como un artículo, con poca interacción, sin tests ni exámenes de verdad y con un lenguaje demasiado avanzado. Es un **máster de IA aplicada a la empresa y a proyectos grandes**: se aprende practicando, con proyectos de verdad, con lo que han construido profesionales del sector y con fuentes oficiales. De Duolingo solo se toman ideas: corrección inmediata, repaso espaciado, racha y objetivo diario.

## Decisiones aprobadas (2026-12-10)
1. Temario v10 = v9 + 5 cambios (abajo). En la web se ve la numeración v9 (Nivel · Bloque · Tema). Los id internos no cambian.
2. El progreso anterior pasa a «por revisar»: se guarda el historial y el tema vuelve al plan.
3. Gamificación sobria: racha, objetivo diario y dominio por tema. Sin ligas.
4. Motor de lección nuevo. Piloto con el tema 2.1 (antes 13.1) y después el Nivel I, poco a poco.
5. Diseño: se mantiene «Claustro · Medianoche» con dos ambientes. **A · Sereno** es el modo claro (retícula de puntos, resplandor y anillos finos) y **B · Inmersivo** el modo oscuro (aurora en movimiento lento y grano fino). Animaciones de nivel intermedio y, en momentos concretos, vistosas. Prototipo: https://claude.ai/artifact/Kt89CoMHkLZfvZDpLmMyWH
6. Más profundidad y más material visual: capturas de Claude y de webs de referencia, muchos prompts profesionales (con las tecnologías que piden) explicados pieza a pieza y el porqué de cada cosa con animaciones paso a paso.

## Cambios al índice del v9
1. **Una sola numeración visible**: la del v9. Los módulos antiguos que se repiten (04, 10 y 11) se reparten entre los temas que los absorben, usando `FUSIONADAS`.
2. **2.7 Anatomía de un proyecto**: carpetas y ficheros (`README`, `.gitignore`, `.env`, `package.json`, configuración) y cómo leer un proyecto que no has escrito tú.
3. **Bloque 5, tres temas nuevos**: la carpeta `.claude` fichero a fichero (caso: esta academia); subagentes en Claude Code, cuándo y cómo; y gastar menos tokens (`/context`, `/compact`, el modelo según la tarea, cómo cargan las skills).
4. **Bloque 7, tema nuevo**: «De artefacto a herramienta interna». Compartir, descargar, alojar en SharePoint, Teams o la intranet, dónde quedan los datos y cómo se mantiene.
6. **Hilo transversal de agentes y subagentes (petición del alumno, 2026-12-11)**: en todo el máster, no solo en los bloques 5 y 12. Cada tema, cuando encaje, incluye una pantalla «¿Y con un agente?»: qué cambiaría si lo hiciera un agente o un subagente, cuándo compensa crearlo y cuándo no (coste, contexto, riesgo), cómo se reconoce que se ha creado uno (el fichero en `.claude/agents/`, la tarea en segundo plano) y cómo se mantiene. Escalera: 3.1 chat, proyecto, agente o sistema → 5.x subagentes en Claude Code (caso: `redactor-tema` de esta academia) → 8.3 Agent SDK → bloque 12 completo.
5. **Sección «Así lo construyen los profesionales»**: fichas de proyectos reales (repositorios oficiales de Anthropic, artículos de ingeniería de Anthropic y proyectos comunitarios de referencia, marcados como no oficiales). Cada ficha cuenta qué es, cómo está organizado, qué decisiones tomaron, qué aprender y qué tema del máster lo usa.

## Anatomía de un tema v10
| Parte | Qué es | De dónde viene |
|---|---|---|
| **Portada del tema** | Qué podrás hacer, por qué importa en una empresa, duración, temas previos, lecciones, test y proyecto | Claude Academy y DeepLearning.AI |
| **Lecciones (3 a 5, de 10 a 15 min)** | Una sucesión de pantallas, cada una con un solo propósito. Para seguir hay que responder | Brilliant |
| **Test del tema** | De 10 a 12 preguntas mezcladas; se aprueba con un 80 %. Lo fallado entra en el repaso | Duolingo, solo la mecánica |
| **Hazlo tú con Claude** | Práctica real en tu trabajo, con un prompt para copiar, lo que debe salir y autoevaluación | Formato v6 (entregable) |
| **Para profundizar** | Documentación seleccionada: oficial o no oficial, tiempo de lectura y qué buscar en ella | Nuevo |
| **Proyecto del bloque** | Construir algo de verdad y explicarlo fichero a fichero, con rúbrica y paso a tu portafolio | Retos v8 |

### Tipos de pantalla dentro de una lección
1. **Idea**: hasta 90 palabras, como mucho 2 términos nuevos y un visual.
2. **Animación explicativa**: un esquema que avanza paso a paso (botones Siguiente y Reproducir) y explica por qué ocurre cada paso.
3. **Captura anotada**: una pantalla real de Claude o de una web de referencia (MDN, GitHub, la Consola de Anthropic…) con marcas numeradas que se revelan una a una.
4. **Prompt profesional anotado**: un prompt completo de nivel empresa (tecnologías, estructura, seguridad, verificación) partido en piezas. Al pulsar cada pieza se ve por qué está ahí, qué pasaría sin ella y qué alternativa se descartó.
5. **Pregunta**: elegir, clasificar, ordenar, detectar, mejorar, escenario o auditar, con la explicación de cada opción.
6. **Así lo hacen los profesionales**: un caso real con su fuente y lo que hay que aprender de él.

### Reglas de lenguaje
Se mantienen las de docs/guia-redaccion.md: una idea por pantalla, 2 términos nuevos como mucho y nada usado antes de explicarse. La profundidad viene de **más pantallas, mejores visuales y casos reales**, no de frases más técnicas. Cada tema sube de «desde cero» a «nivel profesional» dentro de sus propias lecciones.

## Proyectos de máster (los retos del v9, como portafolio)
| Nivel | Proyecto | Entregable |
|---|---|---|
| I | Biblioteca de prompts y skills de People Analytics | Repositorio con README, skills probadas y casos de prueba |
| II | Herramienta interna: de artefacto a web de empresa | Web publicada en un entorno interno con datos ficticios, documentación y plan de mantenimiento |
| III | Agente con evaluación y controles | Agente con conjunto de pruebas, permisos, registro y estimación de coste |
| IV | Propuesta de consultoría vendible | Diagnóstico, arquitectura, presupuesto, piloto y presentación de 5 minutos |

## Orden de construcción
1. Motor v10 (pantallas, animación explicativa, captura anotada, prompt anotado, test del tema, «por revisar») + los dos ambientes visuales.
2. Piloto: el tema 2.1 completo. Lo revisa el alumno.
3. Nivel I (bloques 0 a 4), un tema cada vez, con el subagente `redactor-tema` y el validador.

## Propuestas del alumno (2026-12-11)

### P1 · APROBADA (2026-12-11) · Agentes y subagentes: el Bloque 12 pasa a 19 temas, en cinco escalones
El alumno lo considera «lo más importante de todo»: además de construir agentes, saber hablarles, continuar su trabajo, ordenar lo que producen y optimizar su uso. Hilo visual del bloque: **la mini oficina** (el orquestador es la jefa o el jefe; los subagentes, el equipo; cada mesa es un contexto aislado). Sirve para entender lo que se ve en los vídeos. Prototipo en propuestas-diseno/piloto/mini-oficina.html, pendiente de aprobación.
- **Entender:** 12.1 Qué es un agente: bucle, herramientas y condición de parada · 12.2 ¿Hace falta un agente? Complejidad, valor, viabilidad y coste del error (criterios de Anthropic) · 12.3 La mini oficina: los patrones (encadenar, enrutar, paralelizar, orquestador-trabajadores, evaluador-optimizador).
- **Trabajar con agentes:** 12.4 Hablarle a un agente: qué cambia frente a un chat o un proyecto (objetivo, contexto, criterio de «hecho», límites y formato del informe) · 12.5 Continuar el trabajo: retomar sesiones, seguir hablando con un subagente, traspasos y notas de relevo · 12.6 Ordenar lo que producen: carpetas, nombres, borradores frente a entregables, informes y limpieza.
- **Construir en Claude Code:** 12.7 Tu primer subagente: el archivo, la descripción que lo activa, herramientas mínimas y modelo · 12.8 Cuándo se crea un subagente y cómo verlo (segundo plano, informe final) · 12.9 Subagentes que ahorran tokens (caso real: `redactor-tema`) · 12.10 Equipos de agentes: montar tu mini oficina, reparto, paralelismo y cuándo no compensa · 12.11 Skills, hooks y comandos al servicio de un agente.
- **Construir fuera de Claude Code:** 12.12 Claude Agent SDK · 12.13 Agentes alojados por Anthropic (Managed Agents) · 12.14 Diseñar herramientas y MCP para agentes · 12.15 Contexto y memoria en tareas largas.
- **Producción:** 12.16 Controlar un agente: permisos, sandbox y aprobación humana · 12.17 Evaluar un agente: conjuntos de prueba y jueces · 12.18 Optimizar: coste, modelo adecuado, vigilancia y mantenimiento · 12.19 Agentes sin código: n8n, Make, Power Automate y Copilot Studio.
- **Mapa aprobado (2026-12-11) de las lecciones actuales a los 19 temas** (los id no cambian; las absorbidas van a FUSIONADAS al reescribir su tema; todo pasa al módulo 06 y el módulo 10 queda vacío):
  12.1 ← 06-10 · 12.2 ← 06-01 · 12.3 ← 06-02 · 12.4 ← 10-01 (+10-05, 10-02) · 12.5 ← 10-04 (+10-06) · 12.6 nuevo · 12.7 ← 06-04 (+06-03) · 12.8 nuevo · 12.9 nuevo · 12.10 ← 06-09 · 12.11 ← 06-05 (+06-07) · 12.12 nuevo · 12.13 ← 06-12 · 12.14 ← 06-06 · 12.15 ← 06-11 · 12.16 ← 06-08 · 12.17 ← 10-03 · 12.18 nuevo · 12.19 ← 06-13.
- Vídeos verificados para todo el bloque en `docs/videos-recomendados.md`.

### P2 · APROBADA (2026-12-11) · Claude + otras apps de IA: el Bloque 10 pasa a «Herramientas, integración y apps de IA» (de 4 a 10 temas)
Ampliar el bloque 10 evita renumerar los bloques 11-17. Investigación verificada en `docs/apps-ia-conectables.md` (15 apps con fuente oficial):
10.1 Uso de herramientas · 10.2 Diseñar herramientas · 10.3 MCP por dentro · **10.4 El directorio de conectores y cómo elegir uno** · **10.5 Presentaciones y diseño con IA (Gamma, Canva)** · **10.6 Investigar con fuentes (Perplexity) y verificar citas** · **10.7 Voz y audio (ElevenLabs): transcribir y analizar entrevistas** · **10.8 Reuniones y tareas (Granola, Zoom, Notion)** · **10.9 Automatizar con Zapier, Make, n8n y Power Automate** · 10.10 Integrar con la empresa: Microsoft 365, gobierno, coste y privacidad de cada conector.
- Alternativa: un bloque nuevo propio, que obligaría a renumerar los bloques 11-17 (todavía no son visibles en la web).

### P3 · Vídeos en todos los temas (ya disponible en el motor)
Pantalla `video` (miniatura y reproductor sin cookies al pulsar) y vídeos en «Para profundizar». Solo vídeos comprobados con oEmbed; los de la comunidad, marcados como no oficiales. Pendiente: ver los vídeos para afinar «qué mirar» y el minuto útil.

