# Temario del máster (v5)

**Estado:** propuesta, pendiente de aprobar.

**Objetivo:** salir como arquitecto de IA, capaz de diseñar, construir, medir y defender sistemas con Claude, con un portafolio que lo demuestre.

**Formato de lección:** el de `prototipo/leccion-piloto.html`. Son ocho pasos, más "Lo esencial" a un clic y "Para ir más allá".

**Leyenda:**
- (✓) Se reaprovecha una lección existente y se pasa al formato nuevo.
- (nuevo) Se escribe desde cero.

**Equivalencia con la certificación:** los códigos [D1]…[D5] remiten a los cinco dominios del examen *Claude Certified Architect – Foundations*. Los dominios son:
- D1 Arquitectura agéntica y orquestación
- D2 Configuración y flujos de Claude Code
- D3 Prompting y salidas estructuradas
- D4 Diseño de herramientas y MCP
- D5 Gestión del contexto y fiabilidad

Los dominios están tomados de guías de preparación de terceros. Hay que contrastarlos con la guía oficial antes de usarlos como referencia.

---

## 01 · Entiende la IA
1. Cómo funciona un modelo de lenguaje: predicción y alucinaciones. (✓ funciona)
2. Tokens, ventana de contexto y coste. (✓ pilar 02)
3. Más contexto no es mejor: degradación del contexto e introducción a la ingeniería de contexto. (nuevo) [D5]
4. Modelos y esfuerzo: elegir el modelo justo. (✓ datos de modelos)
5. Qué hace bien, dónde falla y cómo verificar. (nuevo)
6. El mapa de Claude: Claude (chat y Cowork, unidos desde 2026), Office, Claude Code, API y agentes. (nuevo)

## 02 · Cómo hablarle a Claude
1. Las piezas de una buena petición. (✓ prompt) [D3]
2. Esquemas de prompt: corto, medio, por secciones, con etiquetas y de proyecto. (nuevo) [D3]
3. Ejemplos, rol y razonamiento. (✓ pilar 03) [D3]
4. Salidas estructuradas: tablas, JSON y formatos fijos. (nuevo) [D3]
5. Cuando no te gusta el resultado. (✓ piloto)
6. Chat, Cowork o agente: qué cambia al pedir. (nuevo) [D1]
7. Peticiones sobre datos de RR. HH. con cifras verificables. (✓ datos)

## 03 · Organiza tu trabajo
1. Dónde va cada cosa: instrucciones, proyecto, skill o mensaje. (✓ instrucciones)
2. La memoria: niveles, límites y privacidad. (✓)
3. Proyectos bien montados. (✓ proyectos)
4. Skills: crear, compartir y auditar. (✓ skills y pilar 04)
5. La marca en un solo sitio: skill, sistema de diseño y Office. (nuevo)
6. Documentos y archivos que crea Claude. (✓ documentos)

## 04 · Conecta y trabaja con archivos
1. Conectores y sus permisos. (✓ conectores) [D4]
2. Microsoft 365 en la práctica. (✓ kit de formación)
3. Claude en Excel, Word y PowerPoint. (nuevo)
4. Claude trabajando con tus archivos (antes, Cowork): en la nube o en una carpeta. (nuevo; actualizada el 2026-11-29)
5. MCP por dentro: servidores, herramientas y recursos. (✓ pilar 04) [D4]
6. Uso eficiente: tokens, PDF o texto, hábitos. (✓ pilar 02) [D5]

## 05 · Proyectos grandes
1. Arrancar un proyecto: carpetas y CLAUDE.md. (✓ pilar 01) [D2]
2. Especificar antes de construir: requisitos y criterio de "terminado". (nuevo)
3. El prompt inicial de un proyecto enorme: qué va en el mensaje y qué en archivos. (nuevo) [D3]
4. Muchas reglas: jerarquía, prioridades y contradicciones. (nuevo) [D5]
5. Trabajar por fases: cuándo cortar, plan y puntos de control. (nuevo) [D2]
6. Sesiones largas: resúmenes, archivos de estado y empezar de cero. (nuevo) [D5]
7. Caso completo: construir esta academia, con sus reglas, fases y decisiones. (nuevo)

## 06 · Agentes y Claude Code
1. Qué es un agente y cuándo no usarlo. (✓ agente) [D1]
2. Patrones: flujo fijo, enrutado, paralelo, orquestador y evaluador. (✓ patrones) [D1]
3. Claude Code: modo plan, comandos, ajustes y flujo de trabajo. (✓ pilares 01 y 04) [D2]
4. Subagentes y contexto aislado. (✓ subagentes) [D1]
5. Skills para agentes. (✓ skills-agentes) [D2]
6. Diseñar herramientas que un agente entienda. (nuevo) [D4]
7. Hooks y automatismos. (✓ hooks) [D2]
8. Permisos y sandbox. (✓ permisos, sandbox) [D2]
9. Trabajo en paralelo con worktrees. (✓ worktrees) [D2]

## 07 · Arquitectura en producción
1. La API de Claude: mensajes, herramientas y streaming. (nuevo) [D4]
2. Evaluaciones: medir si un sistema funciona. (nuevo) [D5]
3. Fiabilidad: errores, reintentos y salidas validadas. (nuevo) [D5]
4. Coste y latencia: caché, lotes y modelo justo. (nuevo)
5. Seguridad: inyección de instrucciones, datos y el top 10 de OWASP para LLM. (nuevo)
6. Usuarios y datos: el caso de esta academia (Supabase y RLS). (nuevo)
7. Desplegar, observar y mantener. (nuevo)

## 08 · Gobierno, negocio y carrera
1. RGPD y datos de personas. (✓ datos)
2. AI Act: el alto riesgo en RR. HH. (nuevo)
3. Caso de negocio y retorno. (nuevo)
4. Liderar la adopción: formar a un equipo. (✓ kit de formación)
5. Tu carrera de arquitecto: portafolio, certificación y negociación. (nuevo)

## Proyecto final (estilo trabajo de fin de máster)
El Copiloto de People Analytics:
- Especificación.
- Arquitectura.
- Evaluaciones.
- Seguridad y RGPD.
- Defensa ante "comité": presentación y caso de negocio.

---

## Material descargable e imprimible (una sola fuente: los datos de cada lección)

| Pieza | Extensión | Para qué |
|---|---|---|
| Lo esencial | Panel a un clic | Repasar en 2 minutos |
| Ficha de lección (PDF) | 1-2 páginas | Tener a mano en el trabajo |
| **Manual del módulo (PDF)** | 15-30 páginas | Estudiar e imprimir. Lleva índice, lecciones completas, tablas de decisión, plantillas, glosario y autoevaluación con soluciones |
| Biblioteca | Sección con filtros | Esquemas de prompt, estructuras de carpetas, plantillas y tablas de decisión, para copiar o descargar |
| Pack de plantillas | Archivos .md | Pegar en Claude, en proyectos o en CLAUDE.md |
| Guía del máster (PDF) | 4-6 páginas | El temario, las competencias y el plan de estudio |
| Simulacro de examen | 60 preguntas | Practicar por dominios de la certificación |

## Fuentes de referencia
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — Anthropic
- [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) — Anthropic Engineering
- Building effective agents y Writing tools for agents — Anthropic Engineering (citados en el artículo anterior)
- [Anthropic Academy](https://anthropic.skilljar.com/): Claude 101, AI Fluency, Building with the Claude API, Introduction to MCP, Claude Code 101
- Guías de terceros sobre la certificación Claude Certified Architect – Foundations ([ejemplo](https://www.claudecertifiedarchitects.com/cca-exam-guide/)), pendientes de contrastar con la guía oficial
- OWASP Top 10 for LLM Applications; Reglamento (UE) 2024/1689 (AI Act); RGPD
- Referencias salariales en España: [Levels.fyi (Solution Architect)](https://www.levels.fyi/en-gb/t/solution-architect/locations/spain?city=3818), [Jobicy (AI Engineer)](https://jobicy.com/salaries/es/ai-engineer), [Blu Selection, Barcelona 2026](https://www.bluselection.com/blog/2026/07/barcelona-ai-salary-guide-2026-the-ultimate-tech-compensation-report-by-blu)
