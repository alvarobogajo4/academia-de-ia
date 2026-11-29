# Plan del máster v2 — "De Data Analyst de HR a referente de IA"

Decidido con el alumno el 2026-11-18. Guía para todas las sesiones de reorganización.

## Perfil
- Data Analyst de RR. HH. (People Analytics). Herramientas: Excel, Power BI, Python/R y exportaciones del HRIS.
- HRIS de su empresa: un SAP de RR. HH. (sin nombrarlo en la academia desde 2026-11-29). Todos los procesos de personas pasan por él y de él salen las exportaciones (añadido 2026-11-19).
- En su empresa tiene **Claude.ai y Claude Code aprobados** (siempre dentro de la política de datos interna).
- Objetivo a 12 meses: **ser el referente de IA en RR. HH.** (automatiza, forma al equipo, propone proyectos).
- Dedicación: 4-6 h/semana → lecciones de 30-45 min + práctica en el trabajo.
- Hilo doble: cada lección resuelve un caso de **su trabajo** y cierra con la **versión para cliente** (producto vendible).

## Diagnóstico (por qué la v1 no se aplicaba)
1. Enseñaba *sobre* Claude Code, no *a usarlo*: faltaba "dónde va esto, quién lo lee y cuándo".
2. Sin hilo conductor: cada lección, un caso distinto.
3. No producía nada reutilizable el lunes en el trabajo.
4. Sin repaso espaciado: se lee una vez y se olvida.
5. Temario incompleto: faltaban LLM básico, Claude.ai (Projects, Artifacts), análisis de datos, API, evals, gobernanza.
6. Estética oscura azul: cansa en lectura larga.

## Principios de aprendizaje
- **Concreto antes que abstracto**: primero el caso de HR, después el concepto.
- **Ejemplo resuelto → práctica guiada → práctica sola** (andamiaje que se retira).
- **Recuperación**: 3 preguntas de repaso por lección que vuelven a los 1, 3 y 7 días ("Repaso de hoy" en la portada).
- **Transferencia**: cada lección deja un entregable real (prompt, plantilla, skill, script).
- **Carga cognitiva**: una idea principal por lección; diagramas "dónde va esto".

## Plantilla de lección v2
1. **El caso** (tu trabajo): problema concreto de People Analytics.
2. **Dónde va esto**: diagrama de dónde vive la pieza (archivo, prompt, momento) y quién la lee.
3. **Ejemplo resuelto** paso a paso.
4. **Hazlo ahora** (15-20 min) en tu puesto.
5. **Plantilla copiable**.
6. **Versión cliente**: cómo se convierte en producto.
7. **Repaso**: 3 preguntas de recuperación.

## Ruta en 6 niveles
- **N0 · Arranque**: cómo funciona un LLM (tokens, contexto, alucinaciones) · mapa de Claude (Claude.ai, Projects, Claude Code, API: qué va en cada sitio) · política de datos de tu empresa y alfabetización en IA.
- **N1 · Usar Claude como profesional (Claude.ai)**: anatomía de un prompt con casos de HR · Projects e instrucciones (el "prompt inicial") · subir un Excel del HRIS y analizarlo · Artifacts para paneles · verificar cifras.
- **N2 · Analizar datos con Claude Code**: instalar y primer proyecto de People Analytics · CLAUDE.md del proyecto · limpieza de exportaciones con Python · KPIs (rotación, absentismo, plantilla) · Power BI (DAX, modelo) · informe mensual automatizado.
- **N3 · Automatizar**: comandos y skills (/informe-mensual) · memoria · permisos · hooks · datos sensibles y sandbox (WSL2).
- **N4 · Agentes y conexiones**: subagentes · MCP · API y Agent SDK (nivel "saber elegir") · evals: medir si la IA acierta.
- **N5 · Liderar la IA en HR**: gobernanza (Reglamento europeo de IA, RGPD) · caso de negocio y ROI · presentar a dirección · programa de formación para el equipo · productizar (proyectos vendibles).
- Se reutilizan y adaptan las lecciones v1 (comandos, skills, subagentes, permisos, hooks, memoria, sandbox) en N2-N4.

## Proyectos insignia (trabajo → versión cliente)
1. **Informe mensual de plantilla automatizado** (export HRIS → Python → informe y gráficos con comentario) → servicio para pymes.
2. **Analizador de comentarios de encuestas de clima** (temas y prioridades, agregado y anónimo) → producto para consultoras.
3. **Asistente de KPIs de HR** (Project con diccionario de métricas: "¿cómo se calcula la rotación voluntaria?").
4. **Kit de alfabetización en IA para HR** (cumple la obligación de formación del Reglamento) → formación vendible.
5. **Registro retributivo y brecha salarial asistidos** (alta visibilidad ante dirección).
6. **Modelo explicativo de rotación** (avanzado).

## Diseño visual v2: claro cálido
- fondo #FAF7F2 (papel), panel #FFFFFF, borde #E7E1D7, tinta #1F1D1A, tenue #6B6459.
- acento #C2410C (terracota: acción/enlace), ok #15803D (hecho), nota #FEF3C7 (ámbar suave: "dónde va esto"/avisos), decisión: violeta sobrio a decidir en el prototipo.
- Tipografía: se mantiene (Barlow Semi Condensed, IBM Plex Sans, IBM Plex Mono).

## Fases
1. **Prototipo**: nuevo diseño + piezas v2 (dondeVa, ejemploResuelto, hazloAhora, plantilla, versionCliente, repaso) + nuevo mapa de niveles + lección piloto "CLAUDE.md y el prompt inicial: dónde va cada cosa" (N2). El alumno valida el formato.
2. **Migración**: resto de niveles, lección a lección, reutilizando contenido v1.
3. **Repaso espaciado** en la portada y "Mi progreso".

## Fuentes de partida
- Claude Academy (antes Anthropic Academy): anthropic.skilljar.com / academy.claude.com — AI Fluency, Claude Code 101 / in Action, skills, subagentes, API, MCP.
- Reglamento europeo de IA: alfabetización (art. 4) y prohibiciones (art. 5) vigentes desde 2-2-2025; obligaciones de alto riesgo en empleo (anexo III) aplazadas a 2-12-2027 según fuentes secundarias → confirmar en el texto oficial antes de enseñarlo.
