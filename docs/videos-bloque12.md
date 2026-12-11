# Vídeos recomendados: Bloque 12 «Agentes y orquestación»

Selección hecha el 2026-12-11 con los criterios de `docs/guia-redaccion.md` § Vídeos (autoridad, enseña algo que el texto no puede, actual, tramo útil; castellano primero a igual calidad).

Método: varias búsquedas por tema en YouTube, primero en castellano («subagentes Claude Code», «agent teams Claude Code», «Claude Agent SDK español», «MCP explicado», «n8n agente IA», «Copilot Studio agente», «evals agentes», etc.) y después en inglés solo donde no había nada bueno en castellano. Cada ID se ha comprobado con oEmbed de YouTube (título y canal coinciden). Fecha de publicación y duración leídas de la página del vídeo. «Minuto útil» sale de los capítulos publicados por el autor; si no hay capítulos, «sin verificar».

Enlace: `https://www.youtube.com/watch?v=ID` (con minuto: `&t=MMmSSs`).

**Tres fuentes en castellano que sirven para casi todo el bloque** (de ahí que se repitan con minutos distintos):
- **MoureDev, «Crea tu propio equipo de Agentes de IA»** (0hsbPBLgMKQ, 2026-12-10, 2 h): monta en directo una mini oficina completa (revisor, implementador, tester, hooks, orquestador, worktrees) y explica cuándo no usar subagentes y lo que cuesta. Es el vídeo estrella del bloque.
- **Nicolas Neira, «Curso Claude Code Avanzado»** (ZxVEmG172Xg, 2026-09-24, 2 h 45 min): siete niveles de «autonomía y control», con capítulos sobre contexto, criterio skill/hook/subagente/MCP, permisos, sandbox y evals.
- **MoureDev, «Claude Code: curso completo desde cero»** (TCq7eZ9Lhc8, 2026-08-13, 3 h): el bucle agéntico y la memoria, explicados para principiantes.

---

## 12.1 Qué es un agente: bucle, herramientas y condición de parada

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| TCq7eZ9Lhc8 | Claude Code: Curso completo desde cero en 3 horas (2026) | MoureDev by Brais Moure | ES | No (formador reconocido) | 2026-08-13 | 8:19 «Qué es un agente y el bucle agéntico» (hasta 12:35) | Cuatro minutos claros sobre el bucle: leer, pensar, usar una herramienta, mirar el resultado y repetir hasta terminar. Para principiantes. |
| 4bXNYw_dTeY | Qué es un agente de AI | Platzi | ES | No (escuela reconocida) | 2026-05-09 | sin verificar (23 min) | Explicación más completa: qué es un modelo de lenguaje, qué le añade un agente y por qué Claude Code o Cursor son agentes. |

Para qué sirve cada uno: MoureDev para la idea del bucle en 4 minutos; Platzi para quien quiera el contexto completo (modelo → agente). En inglés, alternativa de autoridad: D7_ipDqhtwk (Barry Zhang, Anthropic), ver 12.2.

## 12.2 ¿Hace falta un agente? (complejidad, valor, viabilidad, coste del error)

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| D7_ipDqhtwk | How We Build Effective Agents: Barry Zhang, Anthropic | AI Engineer | EN | Charla de personal de Anthropic | 2025-04-04 | sin verificar (15 min) | Es la charla de la que salen los criterios del tema: no construir agentes para todo; mirar complejidad, valor, si las capacidades críticas son viables y el coste de un error. Tiene más de 12 meses, pero la idea sigue vigente y la fuente es la original. |
| IPu3HwtQb18 | How Anthropic Builds Multi-Agent Systems: Patterns and Pitfalls | Databricks Events | EN | Charla de un arquitecto principal de Anthropic | 2026-08-25 | 1:31 «empezar con multiagente demasiado pronto», 3:38 «tres señales que justifican varios agentes» | Versión actual del mismo criterio aplicado a «¿uno o varios agentes?»: empezar con un solo agente y solo dividir por contexto, especialización o paralelismo. |

Castellano: **ninguno** cumple el listón. Los que aparecen (Fran Salazar ENpJFLpc6NQ, Migue Baena fNx77UK1G80) hablan de skills, no de cuándo usar un agente. Para qué sirve cada uno: Barry Zhang para los cuatro criterios; el de Databricks para el paso siguiente (cuándo dividir en varios agentes).

## 12.3 La mini oficina: patrones (encadenar, enrutar, paralelizar, orquestador-trabajadores, evaluador-optimizador)

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| 6m2EUkj2Is0 | Agentes de IA Curso Completo 2026 (2 Horas) | Agustín Medina \| IA Partner | ES | No | 2026-09-13 | 56:08 «Los 6 patrones multiagente» (hasta 1:14:49) | Repaso en castellano de los patrones con ejemplos de negocio. Tono comercial en el resto del vídeo: ver solo el tramo. |
| uhJJgc-0iTQ | Building more effective AI agents | Anthropic | EN | Sí | 2025-10-17 | sin verificar (19 min; capítulo de patrones multiagente según la descripción) | Erik Schluntz (coautor de «Building Effective Agents») y Alex Albert: cómo han evolucionado los patrones, cuándo usar varios agentes y errores típicos. |

Para qué sirve cada uno: Agustín Medina para ver los patrones explicados en castellano; Anthropic para el criterio de quien los definió. Para **ver una mini oficina montada**, el mejor es MoureDev 0hsbPBLgMKQ desde 1:02:52 (ver 12.10). Complemento en inglés: IPu3HwtQb18 (5:41 generador-verificador, 6:57 orquestador-subagentes).

## 12.4 Hablarle a un agente (objetivo, contexto, criterio de hecho, límites, formato del informe)

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| 6m2EUkj2Is0 | Agentes de IA Curso Completo 2026 (2 Horas) | Agustín Medina \| IA Partner | ES | No | 2026-09-13 | 1:22:34 «El contrato de encargo» (hasta 1:36:01) | Plantilla de encargo para un agente: qué se pide, con qué contexto, qué cuenta como terminado. Encaja casi literalmente con el tema. |
| XSZP9GhhuAc | Prompting for Agents \| Code w/ Claude | Anthropic | EN | Sí | 2025-07-31 | sin verificar (29 min) | Dos ingenieros de Applied AI: cómo escribir instrucciones para un agente (pensar como él, heurísticas, límites, presupuesto de herramientas). Algo antiguo pero oficial. |

Para qué sirve cada uno: Agustín Medina para la plantilla práctica; Anthropic para el porqué de cada parte. Alternativa en castellano más ligera: Migue Baena CBncNido74o (2026-10-08, 5:22 «enséñale cómo trabajas»).

## 12.5 Continuar el trabajo (retomar sesiones, traspasos, notas de relevo)

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| ZxVEmG172Xg | Curso Claude Code Avanzado: Ingeniería de Agentes IA en Proyectos Reales | Nicolas Neira | ES | No | 2026-09-24 | 20:48 «/compact, /clear y /resume: higiene de contexto» (hasta 23:29) | Cuándo compactar, cuándo empezar de cero y cómo retomar una sesión anterior, con un proyecto real. |
| dtAJ2dOd3ko | /handoff is my new favourite skill | Matt Pocock | EN | No (formador reconocido) | 2026-05-21 | 4:49 «por qué un traspaso no es lo mismo que compactar» | La nota de relevo como práctica: un agente deja por escrito lo necesario para que otro siga sin la conversación. Justo la idea del tema. |

Para qué sirve cada uno: Neira para los comandos de retomar y limpiar; Pocock para la nota de relevo como hábito. En castellano no hay un vídeo bueno centrado en la nota de relevo.

## 12.6 Ordenar lo que producen (carpetas, nombres, borradores vs entregables)

**Ninguno.** No se encontró ningún vídeo con autoridad centrado en organizar las salidas de un agente. Se ve de pasada en MoureDev 0hsbPBLgMKQ (17:26, proyecto práctico desde cero), pero no como tema. Mejor ninguno que uno flojo.

## 12.7 Tu primer subagente en Claude Code

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| 0hsbPBLgMKQ | Crea tu propio equipo de Agentes de IA con Claude Code, OpenCode y Codex | MoureDev by Brais Moure | ES | No (formador reconocido) | 2026-12-10 | 30:04 «Tu primer agente: el reviewer» (hasta 47:20) | Crea de principio a fin un subagente revisor, en pantalla real, explicando cada campo. Estilo «montar algo útil». |
| D1AUq3OCHHM | Cómo Utilizar los Subagentes de Claude Code Mejor que el 99% | Alejandro Manzanera | ES | No | 2026-04-29 | 5:15 crear subagentes, 12:27 demo, 19:52 seguridad | Versión más corta (22 min) con /agents, memoria del subagente y qué permisos darle. |

Para qué sirve cada uno: MoureDev para hacerlo paso a paso con él; Manzanera como repaso corto. En inglés, en el estilo que le gusta al alumno: Nate Herk e18sdZLwP7o (10:51 «Building one live»), ver 12.8.

## 12.8 Cuándo se crea un subagente y cómo verlo

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| 0hsbPBLgMKQ | Crea tu propio equipo de Agentes de IA… | MoureDev by Brais Moure | ES | No | 2026-12-10 | 11:17 «Un subagente no ve tu conversación», 1:20:54 «Cuándo no usar subagentes» | Las dos ideas clave del tema: el subagente empieza sin tu conversación y no siempre compensa. |
| e18sdZLwP7o | How to Build Claude Subagents Better Than 99% of People | Nate Herk \| AI Automation | EN | No (formador reconocido) | 2026-06-08 | 3:31 integrados frente a personalizados, 5:39 descripciones (cuándo los invoca Claude solo), 22:11 cuándo usar uno | Cómo decide Claude lanzar un subagente según su descripción, y cuándo merece la pena. Estilo tutorial que pide el alumno. |

Para qué sirve cada uno: MoureDev para el concepto; Nate Herk para ver cómo la descripción hace que Claude lo invoque solo. Lectura oficial relacionada (no vídeo): Anthropic, «When to fold subagents into your main agent loop».

## 12.9 Subagentes que ahorran tokens

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| 0hsbPBLgMKQ | Crea tu propio equipo de Agentes de IA… | MoureDev by Brais Moure | ES | No | 2026-12-10 | 5:56 «El contexto: la mesa de trabajo», 14:48 «Lo que cuesta usar más agentes» | Metáfora de la mesa de trabajo (contexto) y coste real de multiplicar agentes. |
| e18sdZLwP7o | How to Build Claude Subagents Better Than 99% of People | Nate Herk \| AI Automation | EN | No | 2026-06-08 | 20:38 «Saving money & read-only» | Un modelo caro dirige y subagentes baratos de solo lectura hacen el trabajo pesado. |

Para qué sirve cada uno: MoureDev para entender por qué el contexto aislado ahorra; Nate Herk para la receta de modelo barato + solo lectura.

## 12.10 Equipos de agentes (agent teams): tu mini oficina, worktrees y paralelismo

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| 0hsbPBLgMKQ | Crea tu propio equipo de Agentes de IA… | MoureDev by Brais Moure | ES | No | 2026-12-10 | 47:20 equipo (implementer, tester, hooks), 1:02:52 «El orquestador y su equipo de subagentes», 1:25:52 worktrees, 1:55:47 seis reglas | **La mini oficina montada de verdad**: orquestador que reparte el trabajo entre especialistas, en paralelo con worktrees. |
| tqXkPbGvnNg | Claude Code: Worktrees + Subagentes para programar 10x más rápido y en paralelo | Nicolas Neira | ES | No | 2026-10-22 | 1:33 worktrees, 4:18 worktrees frente a subagentes, 11:27 /workflows, 17:11 evitar conflictos | 18 minutos sobre trabajo en paralelo sin pisarse: quién es dueño de cada tarea. |

Para qué sirve cada uno: MoureDev para verla entera (2 h, ver por tramos); Neira para el paralelismo en 18 minutos. Alternativas: Nate Herk vDVSGVpB2vc (EN, 2026-03-23, agent teams con vista dividida en tmux, 4:32 cómo darles instrucciones) y Nicolas Neira 58TdFe67pHY (ES, 2026-03-11, 7 agentes: 4 compañeros de equipo + 3 subagentes).

## 12.11 Skills, hooks y comandos al servicio de un agente

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| ZxVEmG172Xg | Curso Claude Code Avanzado… | Nicolas Neira | ES | No | 2026-09-24 | 1:10:13 skills, 1:20:09 «El criterio: CLAUDE.md, rule, skill, hook, subagente o MCP», 2:01:07 hooks: orientación frente a obligación | El criterio para decidir qué pieza usar en cada caso. Es exactamente la pregunta del tema. |
| cx1hHeb-OMk | Los ingenieros de Anthropic ya no crean agentes (hacen esto) | Xavier Mitjana | ES | No (divulgador reconocido) | 2026-11-26 | 2:33 «Qué es una skill y por qué basta un solo agente», luego 6 niveles | Explica en castellano la idea de Anthropic «no crees más agentes, dale skills al que tienes», con seis niveles prácticos. |

Para qué sirve cada uno: Neira para el criterio técnico; Mitjana para la idea de negocio y los niveles de uso. Fuente original en inglés: CEvIs9y1uog (Barry Zhang y Mahesh Murag, «Don't Build Agents, Build Skills Instead»). Oficial relacionado: mWvtOHlZM-I (ver 12.14).

## 12.12 Claude Agent SDK

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| lDjtty6XPSE | Construye tu primer agente con Claude (Agent SDK, en vivo) \| Domina Claude Ep. 13 | César Balarezo | ES | No (canal pequeño) | 2026-07-06 | sin verificar (16 min) | Primer agente con el SDK en Python en directo (busca y prioriza tareas pendientes), coste por modelo, permisos y paso a Managed Agents. |
| TqC1qOfiVcQ | Claude Agent SDK [Full Workshop] — Thariq Shihipar, Anthropic | AI Engineer | EN | Taller de personal de Anthropic | 2026-01-05 | 00:00 definición de agente, 05:15 el «harness» (herramientas, prompts, skills), 10:10 programación en directo | La fuente de referencia: construye el bucle del agente desde cero con el SDK. Largo (1 h 52 min): ver por tramos. |

Para qué sirve cada uno: Balarezo para un primer contacto en castellano y en 16 minutos; Thariq para entenderlo a fondo. Canal pequeño en el caso de Balarezo: ver antes de publicarlo (ver «Pendiente de verificar»). Alternativa corta en inglés: Edward Donner HIJVMVBM4KM (2026-06-19, 15 min, cuándo usar el SDK frente a Claude Code).

## 12.13 Agentes alojados (Claude Managed Agents, agentes en Claude.ai/Enterprise)

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| MDwlhsyAErE | Claude Cowork DESAPARECE: así se usa ahora (3 usos reales) | Ernesto Ibáñez | ES | No | 2026-11-18 | 0:43 chat y Cowork en uno, 4:04 resumen semanal programado, 7:27 permisos de conectores, 13:21 analizar una encuesta y preparar el informe para dirección | El agente dentro de la app de Claude, con la interfaz actual y casos de oficina (incluido un análisis de datos para dirección). |
| NLWiIj47IdI | What is Claude Managed Agents? | Claude | EN | Sí | 2026-04-09 | todo (4 min) | Qué son los agentes alojados por Anthropic: tú defines herramientas, entorno y criterio de éxito; Claude trabaja hasta acabar. |

Para qué sirve cada uno: Ibáñez para el agente sin código en Claude; el oficial para la versión de desarrollador. Alternativas: Minos IA piH5-65PvA8 (ES, 2026-11-14, 24 min, explica en castellano el taller oficial «Ship your first Managed Agent»; canal muy pequeño) y Claude 8Aoq6mJeAXI (EN, 2026-11-24, lecciones del equipo de Managed Agents; 1:50 coste, 4:50 flujos multiagente).

## 12.14 Diseñar herramientas y MCP para agentes

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| nqzVrkhmNTg | MCP desde cero: Conecta tu IA a cualquier dato | MoureDev by Brais Moure | ES | No | 2026-04-29 | sin verificar (1 h 11 min) | Taller: qué es MCP y cómo se monta un servidor que conecta la IA a tus datos. |
| mWvtOHlZM-I | Tool, skill, or subagent? Decomposing an agent that outgrew its prompt | Claude | EN | Sí | 2026-05-22 | sin verificar (45 min) | Toman un agente con un prompt de 402 líneas y lo separan en herramientas, skills y subagentes, midiendo con evals tras cada cambio. Criterio de diseño de herramientas. |

Para qué sirve cada uno: MoureDev para montar un MCP; el oficial para decidir qué va en una herramienta y qué no. Complemento: XSZP9GhhuAc (descripciones de herramientas, ver 12.4).

## 12.15 Contexto y memoria en tareas largas

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| TCq7eZ9Lhc8 | Claude Code: Curso completo desde cero en 3 horas (2026) | MoureDev by Brais Moure | ES | No | 2026-08-13 | 1:09:06 «Contexto, memoria y harness engineering», 1:16:51 CLAUDE.md, 1:31:38 Auto Memory | Contexto y memoria persistente explicados para principiantes. |
| 9QebvrrY3KY | Claude for Long-Horizon Tasks — Lance Martin, Anthropic | AI Engineer | EN | Charla de personal de Anthropic | 2026-07-22 | 5:20 compactar sin borrar el historial, 10:15 memoria, 13:19 cuando la memoria guarda la lección equivocada | Criterio de experto para tareas que superan la ventana de contexto. Ya usado en 4.4. |

Para qué sirve cada uno: MoureDev para entender las piezas; Lance Martin para el diseño en tareas largas.

## 12.16 Controlar un agente: permisos, sandbox, aprobación humana

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| ZxVEmG172Xg | Curso Claude Code Avanzado… | Nicolas Neira | ES | No | 2026-09-24 | 1:58:44 /permissions, 1:59:26 modo auto, 2:03:08 sandbox, 2:04:48 inyección de instrucciones en directo, 2:36:12 «puerta humana» | El nivel «Controlar» completo, con demostración de un ataque de inyección y aprobación humana antes de producción. |
| KTNSc_l1Lmo | Claude Code NO es Seguro si Haces Esto ⚠️ \| Permisos, MCP, Hooks y Sandboxing | Alvaro Chirou | ES | No (divulgador de ciberseguridad) | 2026-09-13 | sin verificar (9 min) | Mínimo privilegio, allow/ask/deny, proteger claves y .env, riesgos de MCP y bypassPermissions, con una lista de comprobación. |

Para qué sirve cada uno: Neira para verlo en un proyecto real; Chirou como lista de comprobación de 9 minutos. Ambos en castellano.

## 12.17 Evaluar un agente: conjuntos de prueba y jueces

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| ZxVEmG172Xg | Curso Claude Code Avanzado… | Nicolas Neira | ES | No | 2026-09-24 | 2:09:45 «Evals: la hipótesis medida con quince corridas» | Evaluar un cambio repitiendo la misma tarea muchas veces en lugar de fiarse de una. Corto y en castellano. |
| xyL2Ltkh-SA | How Evals and Prompts Shape Agent Behavior — Preetika Bhateja & Daniel Bump, YouTube Ads | AI Engineer | EN | No (caso real) | 2026-07-24 | sin verificar (19 min) | Caso real con conjunto de referencia, rúbricas y juez automático contrastado con personas. Ya usado en 4.6. |

Para qué sirve cada uno: Neira para la idea en castellano; el caso de YouTube Ads para el método completo con jueces. Alternativas: Claude v9FTCvkV_a0 (EN, oficial, 2026-05-22, evals con rúbrica para un agente de diapositivas, 39 min) y Daniel Medina 13y7WrOjlhc (ES, 2026-11-12, evals desde el punto de vista de producto en 5 pasos; canal muy pequeño).

## 12.18 Optimizar: coste, modelo adecuado, mantenimiento

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| WvJB-csh5bQ | Gasta MENOS tokens en Claude Code: lo que funciona y lo que es humo | Andrea Eskailet | ES | No | 2026-10-04 | sin verificar (11 min) | Mide la misma tarea doce veces: por qué se gasta (se relee la conversación en cada paso), qué herramientas ayudan de verdad y tres hábitos (/clear, /rewind, elegir el modelo al empezar). |
| 71-8fJIGi34 | Which Claude model should you use? | Claude | EN | Sí | 2026-09-18 | todo (4 min) | Oficial: un modelo más capaz puede salir más barato por tarea; qué decide el coste y qué modelo y esfuerzo elegir para trabajo abierto o rutinario. |

Para qué sirve cada uno: Eskailet para el ahorro medido; el oficial para elegir modelo. Alternativas: Neira ZxVEmG172Xg (12:47 /model, 23:29 /usage y /effort, 2:06:41 «el cerebro caro solo por momentos») y Nate Herk 0RF9ml43ups (EN, 2026-11-22, hábitos que gastan tokens según un ingeniero de Anthropic).

## 12.19 Agentes sin código: n8n, Make, Power Automate, Copilot Studio

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| kC5D0y-6rCI | Crea Agentes de IA con Skills en Copilot Studio (Paso a Paso) | Ivan AlsiGo | ES | No (formador de Microsoft 365 reconocido) | 2026-10-01 | sin verificar (19 min) | **Caso de RR. HH.**: monta un agente de selección que analiza candidatos, compara currículums y prepara entrevistas. Encaja con el ecosistema Microsoft 365 del alumno. |
| koqm0rBpEYw | DOMINA n8n en 20 Minutos: Agente de WhatsApp con IA (Guía Completa) | Agustín Medina \| IA Partner | ES | No | 2025-12-19 | 02:29 nodo AI Agent, 04:54 system prompt, 05:54 memoria, 06:45 consultar base de conocimiento, 09:04 crear incidencia | Agente de atención de principio a fin en n8n: instrucciones, memoria, consulta a una hoja y registro de incidencias. Estilo tutorial completo. |

Para qué sirve cada uno: Copilot Studio para el caso de RR. HH. dentro de Microsoft; n8n para ver las piezas de un agente (instrucciones, memoria, herramientas) en una herramienta visual. Alternativa: Ivan AlsiGo EITI261I5Yo (ES, 2026-10-15, agente de soporte que crea tickets en SharePoint y avisa por Outlook y Teams). Make y Power Automate: ninguno bueno y actual centrado en agentes.

---

## Descartados y por qué

- **7HlfFHLoYK8** (Benjamín Cordero, «Agentes IA en 18 minutos»): muy visto, pero la descripción abre con venta de comunidad y una comparación exagerada; MoureDev y Platzi explican lo mismo con más rigor.
- **gLjeJJNi74k** (Benjamín Cordero, Managed Agents): enfoque de «vender automatizaciones» y título efectista («acaba de matar el No-Code»).
- **gsBVA-E7bP4** (Pau Berenguer, agent teams): correcto, pero sin capítulos y con mucha promoción; MoureDev y Neira lo cubren mejor.
- **1jrFjelFeZA** (Daniel Carreon, subagentes): el título habla de subagentes, pero el vídeo trata sobre todo del contexto de 1M tokens y un «one-shot» de una app.
- **CoYAeFlXcc4** (jonyl, «equipo de agentes en 8 minutos»), **obkjhf3CQ2c** («20 IAs trabajando…»): superficiales o efectistas.
- **Phr7vBx9yFQ** (Net Ninja, subagentes): buen tutorial pero de 2025-09 (interfaz anterior); hay opciones en castellano más recientes.
- **LP5OCa20Zpg** (Tips for building AI agents, Anthropic, 2025-02): oficial pero antiguo; uhJJgc-0iTQ es su continuación más actual.
- **aqW68Is_Kj4** (Katelyn Lesse): ya usado en 4.4; para este bloque aportan más Lance Martin y los vídeos de Managed Agents.
- **KwmrSON2n-g** (Rob Shocks, «Anthropic Says Delete Your Subagents»): resume bien un artículo oficial, pero mejor citar el artículo directamente.
- **Vídeos con títulos «traducidos»** (AI Edge sb6b-3i54aM, Ben AI s5QNBNHzFEw, Elastic, Mastra, Google Cloud Tech): YouTube muestra el título traducido, pero el audio está en inglés y no son de autoridad sobre Claude.
- **EwhKkGjsJjY**, **5GmqxNvGBPE** (patrones de agentes en castellano): canales con muy pocas visualizaciones y sin señales de autoridad.
- **Nod de n8n** (Migue Baena riHQvfhwWAQ, Patricia Palazón o4DjUqatxlE): es un agente de escritorio nuevo, no los flujos de agentes de n8n del tema.
- **4eRPQmzO_Nw** (Soy Dalto, curso de n8n): buen curso, pero no trata el nodo de agente.
- **AJfd-eVf5eU** (Metics Media Español): canal doblado y con enlaces de afiliado, de 2025-07.
- **kQmXtrmQ5Zg** (taller de MCP de Mahesh Murag, 2025-03): oficial en espíritu, pero tiene más de 18 meses y dura 1 h 44 min.

## Pendiente de verificar

- **Minutos «sin verificar»**: Platzi 4bXNYw_dTeY, D7_ipDqhtwk, uhJJgc-0iTQ, XSZP9GhhuAc, lDjtty6XPSE, nqzVrkhmNTg, mWvtOHlZM-I, KTNSc_l1Lmo, xyL2Ltkh-SA, WvJB-csh5bQ y kC5D0y-6rCI no publican capítulos; habría que verlos para fijar `start`.
- **0hsbPBLgMKQ (MoureDev)** se publicó el 2026-12-10 (hace un día): los capítulos son del autor, pero no se ha visto el vídeo. Es un directo de 2 h: usar siempre con minuto de inicio.
- **lDjtty6XPSE (César Balarezo)** y **piH5-65PvA8 (Minos IA)**: canales pequeños; contenido coherente según la descripción, pero sin trayectoria comprobada. Verlos antes de publicarlos.
- **6m2EUkj2Is0 y koqm0rBpEYw (Agustín Medina)**: tono comercial (comunidad de pago); los tramos indicados parecen válidos, pero conviene comprobar que no sean mayoritariamente promoción.
- **D7_ipDqhtwk**: la lista de criterios (complejidad, valor, viabilidad, coste del error) se recuerda de la charla; confirmar el minuto exacto.
- **koqm0rBpEYw** tiene casi 12 meses (2025-12-19): n8n cambia rápido; revisar que la interfaz siga siendo igual.
