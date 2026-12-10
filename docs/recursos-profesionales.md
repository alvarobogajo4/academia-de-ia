# Recursos profesionales para el máster

Catálogo de cosas que un arquitecto/consultor de IA usa, descarga o estudia. Verificado el **2026-12-10** consultando la página original de cada entrada. Las cifras de estrellas son las vistas ese día (cambian). «OFICIAL» = mantenido por Anthropic; «NO OFICIAL» = de terceros.

Aviso general: todo lo que está en GitHub puede cambiar o desaparecer; antes de enseñar un recurso en una lección, abrir el enlace y comprobarlo de nuevo.

---

## 1. Repositorios oficiales de Anthropic en GitHub

Organización: https://github.com/anthropics (121 repos públicos el 2026-12-10).

| Nombre | Enlace | Tipo | Qué es | Para qué sirve | Tema |
|---|---|---|---|---|---|
| anthropics/skills (207k estrellas) | https://github.com/anthropics/skills | OFICIAL | Repositorio público de Agent Skills: carpetas con un `SKILL.md`, más plantilla y especificación. El README avisa de que es código de demostración y educativo (Apache 2.0 en las de documentos). | Leer cómo está escrita una skill real, copiar la plantilla, instalar las de documentos. | 03.8 Skills, 05.5 Comandos y skills |
| anthropics/claude-cookbooks (56k) | https://github.com/anthropics/claude-cookbooks | OFICIAL | Cuadernos y recetas en Python: clasificación, RAG, resumen, uso de herramientas, visión, agentes, optimización de coste y latencia, evals. | Copiar una receta para un caso concreto (p. ej. RAG o `cost_optimization`). | 01.7 Embeddings y RAG, 01.2 Coste, 06 Agentes |
| anthropics/claude-quickstarts (22k) | https://github.com/anthropics/claude-quickstarts | OFICIAL | 19 proyectos desplegables: Customer Support Agent, Financial Data Analyst, Autonomous Coding Agent, Pull Request Review Crew, Computer Use Demo, varios de Managed Agents (Slack, Linear, Sentry, Daily Brief, Knowledge Wiki…). | Ver una aplicación completa de principio a fin y adaptarla a un cliente. | Proyectos del pilar, 06 Agentes |
| anthropics/claude-code (159k) | https://github.com/anthropics/claude-code | OFICIAL | Herramienta de programación agéntica en terminal/IDE. Tiene carpeta `plugins`; el README remite a `claude-plugins-official` para los plugins oficiales. | Notas de versión, incidencias, ejemplos. | 05.1 Qué es Claude Code |
| anthropics/claude-plugins-official (50k) | https://github.com/anthropics/claude-plugins-official | OFICIAL | Marketplace de plugins gestionados por Anthropic (`/plugins` propios y `/external_plugins`). Instalar: `/plugin install nombre@claude-plugins-official`. Aviso del propio repo: Anthropic no verifica el software que traen los plugins de terceros. | Ver la estructura de un plugin (`.claude-plugin/plugin.json`, `skills/`, `agents/`, `commands/`, `.mcp.json`); `example-plugin` como modelo. | 05.6 Plugins y marketplaces |
| anthropics/knowledge-work-plugins (38k) | https://github.com/anthropics/knowledge-work-plugins | OFICIAL | Plugins por función profesional para Claude Cowork (compatibles con Claude Code): human-resources, finance, data, legal, operations, marketing, productivity, enterprise-search, sales y otros. Cada uno junta skills, comandos y conectores MCP. | Es el más cercano al alumno: leer `human-resources` y `data` para ver qué skills y comandos propone Anthropic para RR. HH. y análisis. | 03.8 Skills, 03.10 Cowork, 05.6 Plugins |
| anthropics/prompt-eng-interactive-tutorial (40k) | https://github.com/anthropics/prompt-eng-interactive-tutorial | OFICIAL | Tutorial de 9 capítulos y un apéndice (estructura, claridad, roles, datos vs instrucciones, formato, pensar paso a paso, ejemplos, alucinaciones, prompts complejos). Hay versión en Google Sheets. Escrito para Claude 3 (la documentación indica seguir «Prompting best practices» donde difieran). | Ejercicios de prompting desde cero con solución. | Módulo de prompting |
| anthropics/courses (24k, archivado) | https://github.com/anthropics/courses | OFICIAL, solo lectura desde 2026-09-15 | Cinco cursos: anthropic_api_fundamentals, prompt_engineering_interactive_tutorial, real_world_prompting, prompt_evaluations, tool_use. | Material de API y evals para quien quiera practicar; puede quedar desfasado. | 13 Vocabulario técnico (API), evaluaciones |
| anthropics/claude-agent-sdk-python (8.8k) y claude-agent-sdk-typescript (1.9k) | https://github.com/anthropics/claude-agent-sdk-python | OFICIAL | SDK para ejecutar Claude Code desde código (`pip install claude-agent-sdk`): `query()`, herramientas propias, hooks, permisos. | Montar un agente propio sin escribir el bucle a mano. | 06 Agentes |
| anthropics/claude-agent-sdk-demos (2.8k) | https://github.com/anthropics/claude-agent-sdk-demos | OFICIAL | Demos del SDK. | Ejemplos para copiar. | 06 Agentes |
| anthropics/claude-code-action (10k) y claude-code-security-review (7.3k) | https://github.com/anthropics/claude-code-security-review | OFICIAL | Acciones de GitHub: Claude Code en pull requests y revisión de seguridad con IA. | Automatizar revisiones en un repo. | 05.4 Permisos, 07 Webs |
| anthropics/anthropic-sdk-python (4.2k) y anthropic-sdk-typescript (2.2k) | https://github.com/anthropics/anthropic-sdk-python | OFICIAL | SDK de la API de Claude. | Llamar a la API desde Python/TypeScript. | 13 Vocabulario técnico |
| modelcontextprotocol/servers (92.7k) | https://github.com/modelcontextprotocol/servers | OFICIAL / comunidad (la página dice «Managed by Anthropic, but built together with the community») | Servidores MCP de referencia: Everything, Fetch, Filesystem, Git, Memory, Sequential Thinking, Time. Los antiguos (GitHub, Slack, Google Drive, PostgreSQL, SQLite…) pasaron a `servers-archived`. Enlaza los SDK de MCP en C#, Go, Java, Kotlin, PHP, Python, Ruby, Rust, Swift y TypeScript. | Ver cómo se escribe un servidor; no usarlos en producción sin revisarlos. | 03.7 Conectores, MCP |

### Skills oficiales más útiles para la empresa (carpeta `skills/` de anthropics/skills)

Nombres reales de carpeta (19 en total el 2026-12-10): `academy-guide`, `algorithmic-art`, `brand-guidelines`, `canvas-design`, `claude-api`, `discernment-nudge`, `doc-coauthoring`, `docx`, `frontend-design`, `internal-comms`, `mcp-builder`, `pdf`, `pptx`, `skill-creator`, `slack-gif-creator`, `theme-factory`, `web-artifacts-builder`, `webapp-testing`, `xlsx`.

- **Documentos de oficina:** `docx` (Word), `xlsx` (Excel), `pptx` (PowerPoint), `pdf`. El README las describe como las que están detrás de la creación y edición de documentos en Claude.
- **Comunicación y marca:** `doc-coauthoring`, `internal-comms`, `brand-guidelines`, `theme-factory`.
- **Crear y probar:** `skill-creator` (hacer tus propias skills), `mcp-builder` (servidores MCP), `webapp-testing`, `web-artifacts-builder`, `frontend-design`, `claude-api`, `canvas-design`.
- Sin verificar el contenido de `academy-guide` y `discernment-nudge` (solo he visto el nombre de carpeta).
- Las skills de `docx/pdf/pptx/xlsx` se pueden estudiar para ver cómo se escribe una skill con scripts. Temas: 03.8 y 05.5.

---

## 2. Artículos de ingeniería y guías oficiales

Todos son OFICIAL (Anthropic). Índice: https://www.anthropic.com/engineering (el listado interno muestra algunas rutas como `/research/…`; las de `/engineering/…` de abajo las abrí y responden).

| Título exacto | URL | Fecha | Qué aprender | Tema |
|---|---|---|---|---|
| Building effective agents | https://www.anthropic.com/engineering/building-effective-agents | 2024-12-19 (Erik S. y Barry Zhang) | Cuándo usar flujos fijos y cuándo agentes; patrones (encadenar, enrutar, paralelizar, orquestador-trabajadores, evaluador). La propia página avisa de que parte de las herramientas ha cambiado. | 06.2 Patrones de orquestación |
| How we built our multi-agent research system | https://www.anthropic.com/engineering/multi-agent-research-system | 2025-06-13 | Cómo un agente líder reparte trabajo a subagentes y qué falló. | 06 Agentes |
| Effective context engineering for AI agents | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | 2025-09-29 | Gestionar qué entra en el contexto del modelo. | 01.2 Contexto, 05.2 CLAUDE.md |
| Writing effective tools for agents — with agents | https://www.anthropic.com/engineering/writing-tools-for-agents | 2025-09-11 | Diseñar y evaluar herramientas que un agente use bien. | 06 Herramientas, MCP |
| Equipping agents for the real world with Agent Skills | https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills | 2025-10-16 | Qué es una skill y por qué se carga bajo demanda. | 03.8 Skills |
| Code execution with MCP: Building more efficient agents | https://www.anthropic.com/engineering/code-execution-with-mcp | 2025-11-04 (según el listado) | Reducir tokens al usar muchas herramientas MCP. | 03.7 Conectores |
| Demystifying evals for AI agents | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | 2026-01-09 (según el listado) | Cómo medir si un agente funciona. | 01.5 Fiabilidad |
| Effective harnesses for long-running agents | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | 2025-11-26 (según el listado) | Trabajo de agentes en varias sesiones. | 05.9 Fases |
| Best practices for Claude Code | https://code.claude.com/docs/en/best-practices | documentación viva (la antigua URL de anthropic.com/engineering redirige aquí) | Decirle a Claude lo que no ve, darle una comprobación que ejecutar, reglas sin excepciones. | 05.2, 05.3, 05.4 |
| Prompt engineering overview / Prompting best practices | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview | documentación viva | Cuándo conviene mejorar el prompt, definir criterios de éxito antes, técnicas. | Módulo de prompting |
| MCP: What is the Model Context Protocol | https://modelcontextprotocol.io | documentación viva (estándar abierto) | Qué es MCP («un USB-C para aplicaciones de IA»), arquitectura y seguridad. | 03.7 Conectores |
| Claude Academy | https://academy.claude.com | OFICIAL, cursos gratuitos | Tres cursos vistos: «AI Fluency: Framework and foundations» (14 lecciones, 4 h), «AI capabilities and limitations» (13 lecciones, 3,5 h), «Building effective human-agent teams (beta)» (5 lecciones, 45 min). No consta certificado. | 01 Fundamentos, 03.11 Claude en la empresa |

---

## 3. Proyectos comunitarios de referencia (NO OFICIALES)

| Nombre | Enlace | Mantiene | Qué es | Uso | Tema |
|---|---|---|---|---|---|
| awesome-claude-code (59,8k estrellas) | https://github.com/hesreallyhim/awesome-claude-code | hesreallyhim; declara no tener afiliación con Anthropic | Lista curada de recursos para Claude Code: skills, agentes, líneas de estado, herramientas, plugins. | Descubrir recursos; mirar sus plantillas antes de escribir las tuyas. | 05 en general |
| awesome-claude-code-subagents (27,1k) | https://github.com/VoltAgent/awesome-claude-code-subagents | organización VoltAgent | Colección de subagentes en 10 categorías (la página dice «161+» y «100+» en dos sitios). | Ver cómo se redactan subagentes por rol. | 06.1 Subagentes |
| awesome-claude-skills (16,1k) | https://github.com/travisvn/awesome-claude-skills | travisvn | Lista de skills oficiales y comunitarias, tutoriales y consejos de seguridad. | Encontrar skills; leer la parte de seguridad. | 03.8 Skills |
| wshobson/agents (43,4k) | https://github.com/wshobson/agents | wshobson (enlaza sethhobson.com) | Catálogo de 93 plugins, 199 agentes, 185 skills y 103 comandos, MIT. | Biblioteca de ejemplos de plugins grandes. | 05.6 Plugins |
| taste-skill (≈128k estrellas, MIT; revisado el 2026-12-11) | https://github.com/Leonxlnx/taste-skill | Leonxlnx | Skill de diseño para webs comerciales «sin aspecto de IA»: dirección de arte, fotos reales, una sección por pantalla y una comprobación final en el navegador. Trae un automatismo (hook de parada) que ejecuta su script mientras la skill está activa. Snyk la marca con riesgo MEDIO (1 problema): leer el informe en skills.sh antes de usarla. | Caso práctico del Bloque 7: diseñar la web de un cliente y, a la vez, aprender a auditar una skill de terceros (qué ejecuta, qué hooks trae, qué permisos usa). No sirve para herramientas internas ni para este campus: empuja hacia una web de marketing. | 7.4 Diseño, 7.9 Auditar |
| obra/superpowers (≈336k según la página) | https://github.com/obra/superpowers | Jesse Vincent y Prime Radiant | Metodología de desarrollo con skills: pregunta qué quieres, escribe spec y plan, ejecuta con subagentes y revisiones. | Ejemplo de flujo spec → plan → tareas. | 05.7 Especificar, 05.9 Fases |

- Plantillas de CLAUDE.md de la comunidad: no he verificado un repositorio concreto que recomendar; usar los ejemplos de awesome-claude-code y la guía oficial de «Best practices».
- **Riesgo de instalar cosas de terceros:** una skill, plugin o MCP puede ejecutar código y leer tus archivos con tus permisos; léelo entero antes de instalar, pruébalo en una carpeta sin datos reales y no lo uses con datos de personas hasta que lo apruebe tu empresa (Anthropic mismo avisa de que no verifica el contenido de los plugins de terceros).

---

## 4. Casos públicos de productos y webs hechos con Claude

Fuente: https://claude.com/customers (antes anthropic.com/customers). Cifras «reportadas por la empresa»; son casos de marketing, no auditorías.

| Caso | Enlace | Qué hicieron | Qué aprender | Tema |
|---|---|---|---|---|
| Mid-Ohio Food Collective | https://claude.com/customers/mid-ohio-food-collective | Reconstruyeron el software de 2.500 bancos de alimentos: app FreshTrak, integración con historiales clínicos, herramienta de evaluación. Usaron Claude Code sobre un código de más de 15 años, Claude Tag en Slack y Claude Design. Declaran pasar de idea a producción en 24-36 h frente a 2-3 meses. | Dar contexto completo del sistema, mantener a los expertos del dominio revisando, estandarizar en una herramienta, medir resultados. Hubo aprobación humana, tests y revisión antes de integrar. | 05.9 Fases, 07 Webs |
| eToro | https://claude.com/customers/etoro | App móvil reconstruida en React Native, plataforma de escritorio, más de 20 agentes internos sobre Claude Code y rediseño de marca de 22+ webs en unas 10 semanas (según ellos). | Empezar por un cuello de botella real, humanos en revisión y aprobación, límites de los agentes impuestos por la arquitectura. | 05.4 Permisos, 06 Agentes |
| Rocket.new | https://claude.com/customers/rocket | Plataforma que genera webs completas desde un prompt. Reparten tareas entre modelos (Opus para investigación y arquitectura, Sonnet para código, Haiku para tareas rápidas). | Elegir modelo por tarea y experimentar con prompts y contexto de forma sistemática. | 01.4 Elegir modelo |
| Otros vistos en el listado (no leídos en detalle) | https://claude.com/customers | MVB Bank, Capitec, Zendesk, PayPal, Travelers, AIG, Salesforce, Stripe, Hostinger y Delight.ai (este último etiquetado Claude Code). Ninguno del listado era explícitamente de RR. HH. | Sin verificar el detalle. | 03.11 Claude en la empresa |

---

## 5. Documentación técnica de referencia para webs

| Recurso | Enlace | Mantiene | Página más útil para un principiante | Tema |
|---|---|---|---|---|
| MDN «Learn web development» | https://developer.mozilla.org/en-US/docs/Learn_web_development | Mozilla y comunidad MDN | Ruta de principiante a «cómodo»: HTML, CSS, JavaScript, accesibilidad, control de versiones. Empezar por «Getting started». | 07 Webs |
| web.dev/learn | https://web.dev/learn/ | web.dev (Google; no he verificado el mantenedor exacto en la página) | 12 cursos: HTML, CSS, JavaScript, Accessibility, Performance, Privacy, Forms, PWA, Testing, Images, Design, AI. Empezar por «Learn HTML». | 07 Webs |
| WCAG 2.2: How to Meet WCAG (Quick Reference) | https://www.w3.org/WAI/WCAG22/quickref/ | W3C Web Accessibility Initiative | Herramienta para filtrar criterios de accesibilidad por nivel y tecnología. Es una referencia, no se lee de corrido. | 07 Webs, calidad |
| OWASP Top 10 | https://owasp.org/www-project-top-ten/ | OWASP | Riesgos más críticos de seguridad web; la edición actual es la 2025 (https://owasp.org/Top10/2025/). | 07 Webs, seguridad |
| OWASP Cheat Sheet Series | https://cheatsheetseries.owasp.org/ | OWASP | Guías cortas y prácticas; para empezar: Authentication, Secrets Management, Cross Site Scripting Prevention. | 07 Webs, seguridad |

---

## 6. Tema 2.1 «Cómo funciona la web»: profundización

| Recurso | Enlace | Tipo | Tiempo estimado | Qué buscar |
|---|---|---|---|---|
| How the web works (MDN) | https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works | Documentación, en inglés | 6-8 min (estimado mío) | Cliente y servidor, DNS (nombre → dirección IP), paquetes, una petición GET y su respuesta 200, códigos 200/301/403/404/503, partes de una URL. |
| Overview of HTTP (MDN) | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview | Documentación, en inglés | ≈7 min (estimado mío) | Que HTTP es un protocolo cliente-servidor sin estado, las partes de una petición y de una respuesta, y por qué existen las cookies. Útil para entender luego las llamadas a la API. |
| Learn web development, módulo «Getting started» (MDN) | https://developer.mozilla.org/en-US/docs/Learn_web_development | Curso, en inglés | por módulo, sin estimar | «Your first website» y «Web standards»: qué hacen HTML, CSS y JS. |
| web.dev Learn HTML | https://web.dev/learn/html | Curso, en inglés | por lección, sin estimar | Estructura de un documento, enlaces y atributos; cada lección acaba con un cuestionario. |
| Model Context Protocol: introducción | https://modelcontextprotocol.io | Documentación, en inglés | ≈5 min (estimado mío) | Opcional como puente: otra «conexión estándar» entre sistemas, la misma idea de protocolo. |

Nota: todos están en inglés; no he verificado versiones en español (MDN tiene traducciones parciales).

---

## Dudas y límites de esta verificación

- No leí el contenido completo de cada skill ni de los repos comunitarios; solo la página principal.
- Las fechas de los artículos «según el listado» salen del índice de ingeniería, no de abrir cada uno.
- Las estrellas cambian a diario; usar solo como orden de magnitud al 2026-12-10.
