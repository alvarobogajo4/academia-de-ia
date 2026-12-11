# Vídeos recomendados: Bloque 4 «Prompts y contexto»

Selección hecha el 2026-12-11. Cada ID se ha comprobado con oEmbed de YouTube (título y canal coinciden). Duración y fecha de publicación leídas de la página del vídeo. Todos están en inglés: no se encontró ninguno bueno en español. «Minuto útil» solo se indica cuando consta en capítulos publicados o en el resumen de la charla; si no, se deja «sin verificar».

Enlace: `https://www.youtube.com/watch?v=ID`

## 4.1 Anatomía de una instrucción profesional

| ID | Título | Canal | Idioma | Oficial | Duración | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|---|
| ysPbXH0LpIE | Prompting 101 \| Code w/ Claude | Anthropic | EN | Sí | ~25 min | 2025-07 (charla de mayo 2025) | 3:57 estructura, 5:40 contexto de la tarea, 8:47 información de fondo, 20:04 formato de salida | Dos ingenieras del equipo Applied AI van construyendo en vivo un prompt real (revisar fotos de siniestros) desde uno malo hasta uno profesional. Es la mejor demostración de «anatomía». |

Segundo vídeo: ninguno. Con este basta.

## 4.2 Ejemplos y razonamiento (few-shot, pensar antes de responder)

| ID | Título | Canal | Idioma | Oficial | Duración | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|---|
| ysPbXH0LpIE | Prompting 101 \| Code w/ Claude | Anthropic | EN | Sí | ~25 min | 2025-07 | 13:07 ejemplos, 15:55 recordatorios | Muestra cómo añadir ejemplos y cuándo conviene. Sirve para la parte de few-shot. |
| T9aRN5JkmL8 | AI prompt engineering: A deep dive | Anthropic | EN | Sí | ~77 min | 2024-09 | sin verificar | Mesa redonda con Amanda Askell, Alex Albert, David Hershey y Zack Witten: criterio de experto sobre qué es un buen prompt, si el razonamiento paso a paso es «real», cuánto importan los detalles. Es antiguo (más de 12-18 meses) y largo; usar solo como lectura de criterio opcional, no como pieza principal. |

Para qué sirve cada uno: Prompting 101 para la técnica práctica; la mesa redonda para el porqué y el criterio.

## 4.3 Salidas estructuradas (JSON, esquemas)

**Ninguno recomendado.** No se encontró ningún vídeo oficial ni de profesional reconocido, reciente y centrado en Claude, sobre salidas estructuradas (JSON outputs, `strict` en herramientas). La fuente de calidad es la documentación oficial (platform.claude.com, «Structured outputs») y su artículo de blog. Mejor ninguno que uno flojo.

## 4.4 Ingeniería de contexto (ventana de contexto, compactación, contexto para agentes)

| ID | Título | Canal | Idioma | Oficial | Duración | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|---|
| 9QebvrrY3KY | Claude for Long-Horizon Tasks — Lance Martin, Anthropic | AI Engineer | EN | Charla de personal de Anthropic en conferencia reconocida (canal no oficial) | ~25 min | 2026-07 | 5:20 compaction sin borrar el historial, 10:15 memoria, 13:19 cuando la memoria guarda la lección equivocada | Qué pasa cuando la tarea supera la ventana: compactar, registro de sesión, memoria y verificador con su propio contexto. Es el contenido más actual sobre contexto para agentes. |
| aqW68Is_Kj4 | Katelyn Lesse – Evolving Claude APIs for Agents, Anthropic | AI Engineer | EN | Ídem | ~13 min | 2025-12 | sin verificar | Charla corta de Anthropic sobre las herramientas de la plataforma para agentes de larga duración (memoria y edición de contexto). Buena como primera toma de contacto antes de la de Lance Martin. |

Para qué sirve cada uno: Katelyn Lesse para el concepto en 13 minutos; Lance Martin para criterio de diseño con ejemplos.

## 4.5 Prompts de producción (system prompts, plantillas, versiones)

| ID | Título | Canal | Idioma | Oficial | Duración | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|---|
| ys6YQ2yfBpM | Your Old Prompts Are Making Claude Worse - Lance Martin, Anthropic | AI Engineer | EN | Charla de personal de Anthropic en conferencia reconocida | ~64 min | 2026 (según el resumen consultado, sin fecha exacta verificada) | sin verificar | Auditar y limpiar prompts heredados («piensa paso a paso», reglas contradictorias), ordenar el prompt de lo más estable a lo menos estable por el caché, y cómo mantenerlos con evaluaciones. Es lo más cercano a «mantenimiento de prompts en producción». |
| XSZP9GhhuAc | Prompting for Agents \| Code w/ Claude | Anthropic | EN | Sí | ~29 min | 2025-07 (charla de mayo 2025) | sin verificar | Cómo escribir system prompts y descripciones de herramientas para agentes, y qué va en el prompt y qué en la herramienta. Algo más técnico: verlo después de 4.1. |

Para qué sirve cada uno: Lance Martin para el ciclo de vida del prompt (limpieza, caché, evals); Prompting for Agents para el diseño del system prompt de un agente. Sobre versiones y plantillas no hay vídeo específico bueno.

## 4.6 Diagnosticar y mejorar un prompt con evidencia (evaluaciones)

| ID | Título | Canal | Idioma | Oficial | Duración | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|---|
| xyL2Ltkh-SA | How Evals and Prompts Shape Agent Behavior — Preetika Bhateja & Daniel Bump, YouTube Ads | AI Engineer | EN | No (profesionales con caso real) | ~19 min | 2026-07 | sin verificar | Caso real: un agente que debía conservar siempre un aviso legal lo borraba y la tasa de acierto parecía buena hasta mirar las trazas. Enseña conjunto de referencia, rúbricas, contraste del juez automático con humanos y por qué no parchear un prompt tras un solo fallo. No confirma que use Claude, pero el método es aplicable. |
| a4BV0gGmXgA | Five hard earned lessons about Evals — Ankur Goyal, Braintrust | AI Engineer | EN | No | ~20 min | 2025-08 | sin verificar | Lecciones de un proveedor de herramientas de evaluación; el resumen consultado indica que usa modelos Claude. Complemento más general. |

Para qué sirve cada uno: el de YouTube Ads para entender el método con un caso; el de Goyal como segunda mirada si se quiere más. La sección de evals de Lance Martin (4.5) también encaja aquí.

## Descartados y por qué

- **TwSeuobsL7c** (Lamis Mukta, Anthropic, AI DevCon): contenido bueno sobre contexto y memoria, pero el oEmbed lo muestra en un canal personal (reupload), no el del evento ni Anthropic. Se descarta por fuente; reconsiderar si aparece el original.
- **hkhDdcM5V94** (Prompt Workshop con Zack Witten, AI Engineer, 2024): oficial en espíritu, pero de agosto de 2024 y de 95 min. Demasiado antiguo para el criterio de 12-18 meses.
- **mR-WAvEPRwE** (Anthropic Workshop: Build Agents That Run for Hours, 2026-05, ~76 min): es un taller largo sobre agentes; demasiado avanzado para este bloque.
- **Xfl50508LZM** (Ship Real Agents, Laurie Voss, Arize, ~124 min): taller de evals con el Agent SDK, pero demasiado largo y de práctica avanzada.
- **K0X9QDRkIdg** (Claude Managed Agents, 2026): trata de superficies de agentes, no de prompts ni contexto.
- **n8H-tH69syM, eWoPNoAo-Po, V4RDdbEljo8, mUKAEIL95xY, dVSqJtK04q8**: canales pequeños que comentan o reempaquetan material de Anthropic (compactación, build-eval/hillclimb, Prompting 101). Sin autoridad propia; se prefiere la fuente original.
- Sesiones de Code with Claude 2026 («The prompting playbook», «Getting more out of the Claude Platform»): están alojadas en claude.com, no en YouTube; no se pudo comprobar su contenido. Revisar a mano, podrían ser la mejor opción para 4.1 y 4.4.
- Resultados de «10 trucos», recopilaciones y vídeos de prompts genéricos: descartados por criterio.

## Pendiente de verificar

- Minuto útil de los vídeos marcados «sin verificar» (hay que verlos).
- Fecha exacta de ys6YQ2yfBpM (el valor de publicación no se obtuvo de la página).
- Si Prompting 101 sigue vigente con los modelos actuales: es de mayo 2025.
