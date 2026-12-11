# Vídeos recomendados: Bloque 2 «Fundamentos técnicos» y Bloque 3 «Claude por dentro»

Selección hecha el 2026-12-11 con el criterio de `docs/guia-redaccion.md` § Vídeos y la preferencia nueva del alumno: **castellano primero** a igual calidad.

Cómo se ha comprobado:
- Cada ID se ha comprobado con oEmbed de YouTube (título y canal coinciden). Fecha, duración y visitas se han leído de la página del vídeo el 2026-12-11.
- Los capítulos («minuto útil») salen de la descripción publicada por el propio canal. Si no hay capítulos, pone «sin verificar». **Ningún vídeo se ha visto entero**: hay que revisarlo antes de publicarlo.
- `start` = segundos para el campo `start` de la pantalla de vídeo.
- Dos vídeos no se pueden insertar en la web (el canal tiene la inserción desactivada, oEmbed 401). Se descartan por eso (ver «Descartados»).

Enlace: `https://www.youtube.com/watch?v=ID`

**Canales de castellano con autoridad que se han usado:** EDteam (Álvaro Felipe, «#NadieExplicaMejor», más de 10 años enseñando tecnología), MoureDev (Brais Moure, divulgador de programación de referencia en España), Platzi, Píldoras de programación, Datademia (escuela española de análisis de datos), Fazt, EXCELeINFO (Sergio Campos, especialista en Excel). Se han usado como apoyo creadores más pequeños que muestran trabajo real (Marta Arroyo, de datos.ninja; Migue Baena; Emmanuel Romero; Christian Donaire, de Nodd3r).

Una advertencia general: en 2026 cambiaron varias piezas de Claude.ai (Cowork y el chat pasaron a ser una sola Claude en septiembre; los proyectos pasan a ser «una conversación» en beta; nuevos artefactos Docs, Slides, Sheets, Whiteboard y Data en noviembre; Cowork ocupa el panel de Chrome desde agosto). Los vídeos anteriores a esas fechas pueden enseñar pantallas antiguas. Se indica en cada caso.

---

## Bloque 2

### 2.1 Cómo funciona la web, desde cero

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| VROImVct7YA | ¿Qué es y para qué sirve el protocolo HTTP? | EDteam | ES | No | 2020-05-29 (16 min) | sin verificar | Explicación visual de petición y respuesta entre navegador y servidor, del canal en castellano con más autoridad en fundamentos. El concepto no ha cambiado: la antigüedad no importa aquí. |
| 60606AHuq8c | ¿Qué es y cómo funciona HTTPS? | EDteam | ES | No | 2023-10-25 (8,5 min) | 0:59 historia de HTTP, 4:05 cómo funciona HTTPS, 6:40 comprobar que un sitio usa HTTPS | Para la lección «HTTPS, cookies y dónde NO publicar datos». |
| Allly1Ydglk | ¿Cómo funciona DNS? Resolvers y servidores DNS | Manolo Tech | ES | No | 2023-12-10 (6 min) | sin verificar | Animación corta del recorrido de un nombre de dominio hasta la IP. (Ya está en el tema.) |

Para qué sirve cada uno: el de HTTP como vídeo principal (la idea del pedido y la respuesta); el de HTTPS y el de DNS en «Para profundizar», cada uno para su lección.

### 2.2 Formatos de datos: texto, Markdown, CSV, JSON y YAML

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| YYfediyCwAU | Aprende JSON en 10 minutos | Uri Marti | ES | No | 2022-02-14 (10 min) | sin verificar | Lectura de llaves, corchetes y pares nombre-valor con ejemplos. Formato estable: la antigüedad no importa. (Ya es el principal.) |
| m2gDOz7tBQ4 | Tutorial de MARKDOWN en español. Fácil y rápido. | Emowe · Cerebro Digital y Agentes IA | ES | No | 2025-06-15 (8,5 min) | sin verificar | Markdown escrito y visto a la vez. (Ya está en el tema.) |

No se encontró en castellano un vídeo bueno y reciente que compare CSV, JSON y YAML. Mejor ninguno que uno flojo.

### 2.3 Qué es una API, y la API de Anthropic

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| u2Ms34GE14U | ¿Qué es una API? - La mejor explicación en español | EDteam | ES | No | 2019-04-04 (12 min) | sin verificar | La explicación de referencia en castellano (1,8 millones de visitas). La idea no ha cambiado. (Ya es el principal.) |
| UCtgEmFs-7M | Claude API: completo GRATIS \| Curso Anthropic (Explicado + Certificación) | Píldoras de programación | ES | No (sigue el curso oficial de Anthropic) | 2026-08-07 (6 h 40 min) | sin verificar: ver solo el comienzo (primera llamada y clave) | Montado de principio a fin con la API real de Anthropic: clave, primera petición, coste. Es el único vídeo en castellano reciente, de un canal con trayectoria, que enseña la API de Anthropic paso a paso. |

Para qué sirve cada uno: EDteam para entender qué es una API en 12 minutos; Píldoras para ver la de Anthropic funcionando (solo el primer tramo; el resto es para el Bloque de API).

### 2.4 Programa, script, librería, paquete y SDK

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| H1yJhnRNJF4 | ¿Qué es un SDK? | Press Any Key | ES | No | 2021-12-19 (2,5 min) | todo | Qué trae un SDK y por qué se entrega junto a una API, en dos minutos. Concepto estable. (Ya es el principal.) |
| A-iKX8Shge4 | Framework vs Librería - La mejor explicación en español | EDteam | ES | No | 2020-03-09 (17,5 min) | sin verificar | Diferencia entre librería y marco de trabajo con ejemplos; más autoridad que el vídeo actual sobre lo mismo. |
| pSiPhHBw9yo | Por qué y cómo crear Ambientes Virtuales de Python usando venv y conda | Codigo Maquina | ES | No | 2023-04-10 (19 min) | sin verificar | Para «instalar sin riesgos»: por qué cada proyecto tiene su entorno. Ver solo la parte de venv. Opcional. |

### 2.5 Git y GitHub desde cero

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| DinilgacaWs | ¿Qué es Git y GitHub? - Repositorios, ramas y mucho más | Platzi | ES | No | 2019-05-20 (2,5 min) | todo | Propuesta de **vídeo principal** (el tema no tiene): Git frente a GitHub en dos minutos y medio. Concepto estable. |
| jGehuhFhtnE | ¿Qué es Git y cómo funciona? - La mejor explicación en español | EDteam | ES | No | 2019-08-25 (21 min) | sin verificar | El paso intermedio: cómo guarda Git las versiones, sin hacer un curso entero. |
| 3GymExBkKjE | Curso COMPLETO de GIT y GITHUB desde CERO para PRINCIPIANTES | MoureDev by Brais Moure | ES | No | 2023-02-16 (5 h) | sin verificar | Curso largo de referencia, para consulta. (Ya está en el tema.) |

Para qué sirve cada uno: Platzi para la idea; EDteam para entender cómo funciona por dentro; MoureDev como curso de consulta si se quiere practicar.

### 2.6 Dónde se ejecuta cada cosa

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| tK3fWxEiCsE | ¿Qué es un servidor, en realidad? | AWS Developers LATAM | ES | Canal oficial de AWS para Latinoamérica | 2026-06-23 (5 min) | todo | Un servidor es un ordenador que atiende a otros. Reciente y de fuente con autoridad. (Ya es el principal.) |
| Xu7aGFqo8sA | Curso Gratis: Claude para todos (2027) | EDteam | ES | No | 2026-11-23 (62 min) | **28:10** trabajo en la nube y en local (`start: 1690`) | Aplica la idea a Claude: qué corre en la nube y qué en tu equipo. Es el vídeo más actual en castellano. |
| yihrbcnK5-Y | Hosting vs VPS vs Cloud (nube) | EDteam | ES | No | 2023-04-27 (12 min) | sin verificar | Opcional: los tipos de «servidor de otro» que verá en una propuesta de TI. |

### 2.7 Anatomía de un proyecto (y el subagente que lo mantiene)

El vídeo actual está en la lección del subagente («Mantener lo que construyes, con y sin agente»). Se propone pasarlo a castellano y añadir uno sobre la anatomía del proyecto.

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| TCq7eZ9Lhc8 | Claude Code: Curso completo desde cero en 3 horas (2026) | MoureDev by Brais Moure | ES | No | 2026-08-13 (3 h 8 min; 490 000 visitas) | **2:33:45** subagentes, orquestación y «agent teams» (`start: 9225`); 1:16:51 CLAUDE.md (`start: 4611`); 1:31:38 reglas por proyecto y memoria automática (`start: 5498`) | Propuesta de **vídeo principal** en castellano: crea subagentes en pantalla real. El tramo de CLAUDE.md sirve para la lección «Un proyecto de Claude Code por dentro». |
| 0hsbPBLgMKQ | He creado un equipo de Agentes de IA (y así puedes hacerlo tú) | MoureDev by Brais Moure | ES | No | 2026-12-10 (2 h) | 11:17 un subagente no ve tu conversación (`start: 677`); 1:20:54 cuándo no usar subagentes (`start: 4854`) | Monta de principio a fin un revisor, un equipo y un orquestador, y explica cuándo NO usar subagentes. Publicado ayer: **verlo antes de usarlo**. |
| O0FGCxkHM-U | The CLAUDE.md file | Claude (Anthropic) | EN | Sí | 2026-05-10 (3 min) | todo | Versión oficial y corta de qué es el CLAUDE.md. Para quien quiera la fuente original. |
| Phr7vBx9yFQ | Claude Code Tutorial #8 - Subagents | Net Ninja | EN | No | 2025-09-01 (11 min) | todo | El actual. Buen tutorial, pero en inglés y de hace 15 meses. Pasa a «Para profundizar». |

Para qué sirve cada uno: MoureDev 3 h para ver un subagente creado paso a paso en castellano (tramo de 12 minutos); MoureDev 2 h para el criterio de cuándo compensa; el oficial para el CLAUDE.md en 3 minutos.

---

## Bloque 3

### 3.1 El mapa de Claude: chat, proyecto, agente o sistema

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| JOEql_mXK4A | Ya puedes crear tus propios agentes en Claude | EDteam | ES | No | 2026-11-25 (24 min; 125 000 visitas) | **3:05** los cuatro niveles de agentes (`start: 185`); 7:16 proyectos que ahora son agentes | Propuesta de **vídeo principal**: escalera de Claude (agente invisible, chat con skills, agente configurable, agente programado). Encaja con «dónde va cada trabajo» y está al día. |
| D7_ipDqhtwk | How We Build Effective Agents: Barry Zhang, Anthropic | AI Engineer | EN | Charla de Anthropic en conferencia reconocida | 2025-04-04 (15 min) | sin verificar | El actual. Criterio de experto: cuándo NO hace falta un agente. Sigue vigente pero tiene 20 meses y habla a quien construye agentes. Pasa a «Para profundizar». |
| 5RvkayO1nk4 | Todos los conceptos de Claude Cowork explicados (para gente normal) | Pablo Tapias | ES | No | 2026-04-17 (30 min) | capítulos por concepto: 0:40 carpeta, 4:40 memoria, 11:08 proyectos, 14:48 skills, 20:42 conectores, 22:17 Chrome, 28:50 subagentes | Glosario visual de 20 piezas, de la más simple a la más avanzada. Para repasar el mapa. Anterior a la fusión de Cowork y chat (sept. 2026). |

Para qué sirve cada uno: EDteam para el mapa actual en castellano; Barry Zhang para el criterio de «empieza por lo más sencillo»; Pablo Tapias como glosario.

### 3.2 Proyectos

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| LU8muMtofY4 | ¿Qué son los Proyectos en Claude? | Datademia | ES | No | 2026-07-09 (3,5 min) | 0:40 cuándo merece la pena, 1:55 base de conocimiento, 2:18 qué pasa con muchos documentos, 2:39 compartir | Propuesta de **vídeo principal** (el tema no tiene): corto, en castellano, de una escuela de datos, y cubre justo lo que enseña el tema (instrucciones, conocimiento, cuándo compensa). |
| GJ5jTgcbRHA | Getting started with projects in Claude.ai | Anthropic | EN | Sí | 2025-12-02 (7 min; 1,5 millones de visitas) | sin verificar | Tutorial oficial: crear un proyecto, base de conocimiento, instrucciones y compartir con el equipo. |
| JOEql_mXK4A | Ya puedes crear tus propios agentes en Claude | EDteam | ES | No | 2026-11-25 | **10:39** los nuevos proyectos de Claude (`start: 639`) | Enseña el cambio de 2026: un proyecto que trabaja en paralelo como un agente. |

Aviso: Anthropic publicó el 2026-09-17 «Projects are now a conversation with Claude» (5qt_aGyAsKk, oficial, 1,5 min): los proyectos pasan a ser una conversación con varios hilos, en beta para algunos usuarios Pro y Max. Hay que comprobar si el tema 3.2 lo refleja antes de elegir vídeo.

### 3.3 Memoria, preferencias e instrucciones

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| Xu7aGFqo8sA | Curso Gratis: Claude para todos (2027) | EDteam | ES | No | 2026-11-23 | **39:59** configuración e instrucciones personalizadas (`start: 2399`) | En castellano y al día: dónde se escriben las preferencias y las instrucciones. Encaja con «dónde vive cada regla». |
| ANDl5Tkru7g | What does AI actually know about you? | Claude (Anthropic) | EN | Sí (equipo de formación de Anthropic) | 2026-08-13 (5 min; 3,4 millones de visitas) | **1:48** la memoria del producto (`start: 108`); 3:33 hábitos para mantener el control | Los cuatro sitios a los que van tus datos (conversación, memoria, sistemas del proveedor, entrenamiento). Muy claro y oficial. |
| QcwjJTE8BqU | Claude Ahora Recuerda Todo lo que le Cuentas (pero hay algo que NUNCA Guardará) | Claridad Artificial | ES | No | 2026-09-10 (24 min) | sin verificar | Dónde está la memoria nueva (compartida entre chat y Cowork), cómo ver, editar y borrar lo guardado. Lleva un tramo patrocinado. |
| TCq7eZ9Lhc8 | Claude Code: Curso completo desde cero en 3 horas (2026) | MoureDev | ES | No | 2026-08-13 | **1:31:38** memoria automática (`start: 5498`) | Para la parte «retomar el trabajo de un agente al día siguiente». |

Para qué sirve cada uno: EDteam para las instrucciones; el oficial para entender qué guarda Claude; Claridad Artificial para ver los ajustes con calma; MoureDev para la memoria de un agente.

### 3.4 Archivos y documentos

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| WAoFRklR5YA | Claude for Excel: Auditoría de datos paso a paso (Caso real) | Emmanuel Romero | ES | No | 2026-05-05 (16 min) | sin verificar (capítulos: 1:08 instalación, 4:11 caso práctico) | Caso real: auditar un informe de ventas con errores escondidos con tres prompts. Es lo más cercano a «defender cada cifra». Usa el complemento de Excel, no el chat. |
| tW0LkbBrRP0 | Claude para análisis de datos de punta a punta \| Clase completa soyhenry | Henry | ES | No (escuela de formación reconocida en Latinoamérica) | 2026-08-11 (61 min) | sin verificar | Clase en directo: limpiar, explorar y convertir un conjunto de datos en un informe con Claude. Estilo «montarlo de principio a fin». Larga: para profundizar. |

No se encontró un vídeo bueno en castellano sobre «subir un archivo al chat y pedir otro que se pueda revisar». El oficial más cercano es «Collaborate with Claude across Microsoft365 apps» (F6dzjaBCBtU, Claude, 2026-05, 1,5 min), que es una presentación, no un tutorial.

### 3.5 Artefactos

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| 5w9SS8DMr1Y | Claude lanzó su propio office. ¿Adiós Microsoft? | EDteam | ES | No | 2026-11-12 (21 min; 122 000 visitas) | sin verificar | Los artefactos nuevos (Docs, Slides, Sheets, Whiteboard y Data) y qué plan hace falta. Es el único vídeo en castellano al día con los artefactos de noviembre de 2026. |
| kJA3fQnntpY | Collaborate on artifacts in Claude | Claude (Anthropic) | EN | Sí | 2026-11-04 (2,5 min) | todo | Compartir un artefacto con permisos de lector, comentarista o editor, y pedir a Claude que aplique los comentarios. Encaja con «se comparte con cabeza». |
| evPK4BoN_d8 | ¿Qué son los Artefactos en Claude? | Datademia | ES | No | 2026-07-13 (4 min) | 0:08 qué son, 1:14 crear uno, 2:19 compartir o publicar | Lo básico en cuatro minutos. Anterior a los artefactos nuevos de noviembre: pantallas algo antiguas. |

Para qué sirve cada uno: Datademia para la idea en 4 minutos; EDteam para ver lo que hay hoy; el oficial para compartir con permisos.

### 3.6 Búsqueda web y Research

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| R-KJgjIrh24 | Getting started with research in Claude.ai | Anthropic | EN | Sí | 2025-12-02 (3 min; 340 000 visitas) | todo | Tutorial oficial: cómo pedir una investigación, cómo trabaja con varias fuentes y para qué casos sirve. |
| uhJJgc-0iTQ | Building more effective AI agents | Anthropic | EN | Sí | 2025-10-17 (19 min) | **9:30** sistemas multiagente: orquestador y subagentes (`start: 570`); hasta 13:20 | El actual. Erik, coautor del texto de Anthropic sobre agentes, explica el reparto de trabajo que usa Research. Mantener, con `start`. |

No hay vídeo en castellano que cumpla el criterio (los encontrados tienen menos de 600 visitas o son clases sueltas de cursos pequeños). Se queda en inglés.

### 3.7 Conectores

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| 2oipUxr7Y4M | MCP Explicado Fácil: Conecta ChatGPT y Claude A Tus Herramientas | Christian Donaire \| Nodd3r | ES | No | 2026-08-12 (12,5 min) | sin verificar | Propuesta de **vídeo principal**: qué es MCP desde cero, por qué conectar por API es más difícil y ejemplos de conectores en Claude. Reciente y en castellano. |
| _jjSS0qGFbI | Getting started with connectors in Claude.ai | Anthropic | EN | Sí | 2025-12-11 (3,5 min) | todo | Tutorial oficial de cómo añadir un conector y darle acceso. |
| 3XKg50jL1r0 | CLAUDE me hace un DASHBOARD a partir de un DIBUJO | Marta Arroyo | ES | No (profesional de datos, datos.ninja) | 2026-03-25 (21,5 min) | 1:15 qué es MCP, 3:50 host, cliente y servidor, 16:15 datos reales con DuckDB | Caso de datos montado de principio a fin con conectores MCP. Más técnico (usa Claude Code): para profundizar. |

Aviso: Anthropic publicó el 2026-11-10 «Your apps have moved into Claude» (Gy1jSeSzAhk, oficial, 1 min): posible cambio en cómo se ven los conectores. Comprobar que las capturas del tema siguen al día.

### 3.8 Skills en Claude.ai

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| fNx77UK1G80 | Deja de crear agentes de IA: esto recomiendan los ingenieros de Claude | Migue Baena IA | ES | No | 2026-11-26 (20,5 min; 55 000 visitas) | **1:12** qué es una skill (`start: 72`); 3:58 crear la primera; 12:35 aprovechar las que existen; 17:28 comprobar si ayuda | Propuesta de **vídeo principal**: skills en Claude.ai, sin programar, por niveles, y enlaza la ayuda oficial en castellano. Parte de la charla de Anthropic (ver abajo). |
| pRvzOHK5Nxs | Claude Skills desde CERO *le enseño a ser yo* | Marta Arroyo | ES | No | 2026-06-17 (14 min) | 2:41 SKILL.md y cabecera, 3:38 el truco de la descripción, 6:28 cómo carga Claude el contexto, 7:50 skills del repositorio oficial | Cómo se escribe y se revisa una skill por dentro; acaba con una skill de estilo propio (encaja con «la de marca»). |
| bjdBVZa66oU | What are skills? | Claude (Anthropic) | EN | Sí | 2026-02-26 (3 min; 2 millones de visitas) | todo | La definición oficial en tres minutos. |
| CEvIs9y1uog | Don't Build Agents, Build Skills Instead – Barry Zhang & Mahesh Murag, Anthropic | AI Engineer | EN | Charla de Anthropic | 2025-12-08 (16 min; 1,6 millones de visitas) | sin verificar | La charla original de los ingenieros de Anthropic. Criterio de experto, para quien quiera la fuente. |
| 58TdFe67pHY | Claude Code Agent Teams y subagentes: cómo crear un sistema multi agente que fabrica skills | Nicolas Neira | ES | No | 2026-03-11 (46 min) | sin verificar | El actual en «Para profundizar». Encaja con «¿Y con un agente?». Mantener, revisando antes. |

Para qué sirve cada uno: Migue Baena para entender y crear la primera; Marta Arroyo para escribirla bien y revisar una ajena; el oficial para la definición; Barry y Mahesh para el porqué.

### 3.9 Más autonomía: Cowork, Claude in Chrome y Claude en Office

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| Xu7aGFqo8sA | Curso Gratis: Claude para todos (2027) | EDteam | ES | No | 2026-11-23 | **23:06** dónde usar Claude: web, escritorio, móvil, navegador y Office (`start: 1386`); 28:10 nube y local | Propuesta de **vídeo principal**: recorre los peldaños del tema en castellano y con la Claude de hoy (Cowork ya unido al chat). |
| Lbml7IuGJYw | Getting started with Claude Cowork | Claude (Anthropic) | EN | Sí | 2026-05-08 (4 min; 520 000 visitas) | todo | Tutorial oficial: Claude edita tus archivos y trabaja en tus aplicaciones. |
| TKwyyp3Iag0 | Puse a Prueba a Claude para Excel y esto fue lo que Pasó | Sergio Alejandro Campos - EXCELeINFO | ES | No (especialista en Excel reconocido) | 2026-02-16 (17,5 min; 94 000 visitas) | 0:59 cómo se activa, 2:32 limpieza de datos | Un experto de Excel prueba el complemento en cuatro niveles (limpieza, análisis, modelo financiero, cuadro de mando) y lo compara con Copilot. Criterio, no promoción. |
| 24jWxU7hztk | Claude en Chrome: deja de resumir y empieza a automatizar de verdad | Fazt | ES | No | 2026-10-31 (15 min) | 1:49 leer páginas con tu sesión, 2:30 cómo activarlo, 10:40 límites | Usos reales de la extensión y sus límites. Parte del vídeo usa Claude Code: ver solo hasta 3:19 y el tramo de límites. |

Avisos de producto que el tema debe reflejar (oficiales, cortos): «Claude Cowork and chat are now one Claude» (qMUf-jwSpMo, 2026-09-16) y «Claude Cowork is now your Chrome side panel» (C-5wF6tkQ2Q, 2026-08-12).

### 3.10 Claude en la empresa: planes, datos, retención y uso responsable

| ID | Título | Canal | Idioma | Oficial | Publicado | Minuto útil | Qué aporta |
|---|---|---|---|---|---|---|---|
| ANDl5Tkru7g | What does AI actually know about you? | Claude (Anthropic) | EN | Sí | 2026-08-13 (5 min) | 2:19 los sistemas del proveedor, 2:48 entrenamiento de modelos | Los cuatro destinos de tus datos explicados por el equipo de formación de Anthropic. Base para «qué pasa con tus datos». |
| PQGxYvkMobQ | How data retention works when using Claude | Claude (Anthropic) | EN | Sí | 2026-09-14 (2,5 min) | todo | Por qué se guardan 30 días de conversaciones para vigilancia de seguridad, quién puede leerlas y qué cambia con Enterprise Frontier Safeguards. Dato concreto: contrastarlo con el texto del tema. |

No hay vídeo en castellano que cumpla el criterio (los encontrados sobre privacidad en empresa son cortos de canales sin autoridad o en inglés). Se queda en inglés.

---

## Vídeos actuales: veredicto

| ID | Tema | Dónde | Veredicto | Por qué |
|---|---|---|---|---|
| d2bhSW-iJpI | 2.1 | principal | sustituir por VROImVct7YA | Encaja con el tema, pero es un canal con muy poca audiencia (397 visitas); EDteam explica lo mismo con más autoridad. |
| Allly1Ydglk | 2.1 | profundizar | mantener | Corto, claro y concepto estable. |
| -PyzPnHcMow | 2.1 | profundizar | sustituir por 60606AHuq8c | Publicado en nov. 2026 con 98 visitas: sin autoridad comprobable. EDteam tiene el mismo tema con capítulos. |
| YYfediyCwAU | 2.2 | principal | mantener | Claro y suficiente; JSON no ha cambiado. |
| m2gDOz7tBQ4 | 2.2 | profundizar | mantener | Tutorial corto y práctico de Markdown. |
| GJArVf-Jiy4 | 2.2 | profundizar | quitar | De 2019, 3 000 visitas, y dedica tiempo a XML, que el tema no enseña. Sin sustituto mejor. |
| u2Ms34GE14U | 2.3 | principal | mantener | La referencia en castellano. |
| VP3PN7giX_o | 2.3 | profundizar | quitar | Dura 18 segundos (es un short) y tiene 285 visitas. No aporta. |
| NJ5JBLkQdGw | 2.3 | profundizar | sustituir por UCtgEmFs-7M | En inglés y genérico; hay uno en castellano que enseña la API de Anthropic de verdad. |
| H1yJhnRNJF4 | 2.4 | principal | mantener | Corto y exacto. |
| zHDIl9GwEC8 | 2.4 | profundizar | sustituir por A-iKX8Shge4 | Mismo tema, pero EDteam tiene mucha más autoridad. |
| QAoyyeuLTb4 | 2.4 | profundizar | sustituir por pSiPhHBw9yo (opcional) o quitar | En inglés, canal pequeño (480 visitas) y repite lo del vídeo principal. |
| 3GymExBkKjE | 2.5 | profundizar | mantener | Curso de referencia en castellano. |
| mBYSUUnMt9M | 2.5 | profundizar | sustituir por jGehuhFhtnE | Otro curso de 5 h que repite el de MoureDev; mejor una explicación de 20 minutos. Además, el tema no tiene vídeo principal: añadir DinilgacaWs. |
| tK3fWxEiCsE | 2.6 | principal | mantener | Reciente, corto y de un canal oficial de AWS. |
| Phr7vBx9yFQ | 2.7 | principal | sustituir por TCq7eZ9Lhc8 (`start: 9225`); pasar Net Ninja a profundizar | Buen tutorial, pero en inglés y de sept. 2025; hay uno en castellano con autoridad. |
| D7_ipDqhtwk | 3.1 | principal | pasar a profundizar; principal JOEql_mXK4A (`start: 185`) | Charla de autoridad, pero de abril 2025 y pensada para quien construye agentes. El de EDteam explica el mapa de Claude de hoy en castellano. |
| LP5OCa20Zpg | 3.1 | profundizar | sustituir por 5RvkayO1nk4 | Mesa redonda de febrero 2025 sobre construir agentes; ya no es actual y no trata el mapa de Claude.ai. |
| IivxYYkJ2DI | 3.1 | profundizar | quitar (Barry Zhang ocupa su sitio) | IBM, nov. 2024, genérico: no habla de Claude. |
| LP5OCa20Zpg | 3.4 | profundizar | sustituir por WAoFRklR5YA | No trata de archivos ni documentos. |
| uhJJgc-0iTQ | 3.4 | profundizar | sustituir por tW0LkbBrRP0 | Trata de agentes, no de archivos. Se queda en 3.6, donde sí encaja. |
| LP5OCa20Zpg | 3.5 | profundizar | sustituir por 5w9SS8DMr1Y | No trata de artefactos. |
| iF9iV4xponk | 3.5 | profundizar | sustituir por kJA3fQnntpY | Trata de Claude Code, no de artefactos. |
| uhJJgc-0iTQ | 3.6 | principal | mantener con `start: 570` | Explica el orquestador y los subagentes que usa Research. Señalar el minuto evita 9 minutos que no tocan. |
| LP5OCa20Zpg | 3.6 | profundizar | sustituir por R-KJgjIrh24 | Mejor el tutorial oficial de Research. |
| os5Qxk9tfr0 | 3.6 | profundizar | quitar | Canal que comenta el texto de Anthropic (no es fuente original), 33 min. |
| lUF_bjBSgXM | 3.7 | principal | sustituir por 2oipUxr7Y4M | Anuncio de 37 segundos de julio 2025: no enseña. |
| 4PtGWgEO0ME | 3.7 | profundizar | sustituir por _jjSS0qGFbI | Anuncio de 39 segundos; el tutorial oficial de conectores es mejor. |
| 7j_NE6Pjv-E | 3.7 | profundizar | sustituir por 3XKg50jL1r0 | Popular y buena, pero de marzo 2025, en inglés y orientada a emprendedores; hay un caso de datos en castellano. |
| NUjUd-DrTTg | 3.8 | principal | sustituir por fNx77UK1G80 (`start: 72`) | Vídeo de 1:45 de un canal de empresa con 93 visitas; no aporta un criterio que el texto no tenga. |
| 58TdFe67pHY | 3.8 | profundizar | mantener (revisar antes) | En castellano y encaja con el hilo de agentes. |
| IivxYYkJ2DI | 3.9 | principal | sustituir por Xu7aGFqo8sA (`start: 1386`) | Genérico, de 2024 y sin Claude; el de EDteam recorre Cowork, Chrome y Office tal como son hoy. |
| LP5OCa20Zpg | 3.9 | profundizar | sustituir por TKwyyp3Iag0 y 24jWxU7hztk | No trata de Cowork, Chrome ni Office. |

Los temas 3.2, 3.3 y 3.10 no tienen vídeos ahora; arriba hay propuestas.

---

## Descartados y por qué

- **7woDMFD_o5w** y **0Ms1phL58yA** (Academia IA Lab: skills en 7 minutos; Cowork para principiantes): contenido que encaja y muchas visitas, pero **el canal no deja insertarlos** (oEmbed 401). Además, los dos venden un curso. Tampoco se puede insertar **RfYFWKm6YBQ** (informes en Excel, Word y PPT).
- **h49d1-d_fYk / 73eFWU-edO4** (Benjamín Cordero, «CLAUDE CODE 2026: Curso Completo en Español», 1,6 millones de visitas, estilo Nate Herk): práctico de principio a fin, pero orientado a marketing y a vender su comunidad, y de 6 horas. MoureDev cubre lo mismo con más rigor. Alternativa válida si se quiere un segundo estilo (módulo 7 CLAUDE.md en 1:46:42; módulo 9 MCP en 2:32:05).
- **qH7EUv1v4ng** (Adrián Sáenz, curso de Cowork, 193 000 visitas): tiene un capítulo «Cómo ganar dinero con Cowork» y es anterior a la fusión de Cowork con el chat.
- **p9ZvTB14GPY** (EDteam, Cowork, enero 2026): buen canal, pero grabado en el lanzamiento; la interfaz cambió en septiembre. El vídeo de noviembre de EDteam lo sustituye.
- **ULXyZlBMFSg** (El Tío Tech, Cowork) y **p-y0FI-ZqjE** (El Tío Tech, Excel): descripciones genéricas, sin capítulos ni caso concreto.
- **GJ5jTgcbRHA** como vídeo principal de 3.2: es oficial, pero de diciembre 2025 y en inglés; se deja como segundo.
- **pErv14u5-70** (Margot Duek, Chrome con 5 demos): válido, pero promociona su agencia y su enlace de referido. Fazt es más neutral.
- **WbGSkKrq0Bs, DB_t1v4xOfQ, fvUGQFtJaT4, O_z9vDLgvoY** (skills en inglés de terceros): hay opciones en castellano y oficiales mejores.
- **EvoAcademy, Cyberclick, MundoAI, Cry Code, VademecumIA, Monterroso TIC, TechGuide Pro**: tutoriales en castellano correctos pero de canales pequeños, muy cortos (1-2 min) o sin caso real. No llegan al criterio.
- **DggaNfoHFu0** (MCP, Aura Systems, dic. 2024) y **Lc2bEowoJoc** (EvoAcademy, MCP, 62 min): antiguos o demasiado largos.
- **v_N_pZNDs0Y** (EDteam, qué es MCP, abril 2025): buen canal, pero técnico (arquitectura, tipos de comunicación) y de hace 20 meses. Alternativa si el tema 3.7 quiere más profundidad.
- **0hsbPBLgMKQ** se recomienda solo como segundo porque tiene un día: no hay reacciones ni se ha podido revisar.
- Vídeos de «10 trucos», recopilaciones, reacciones a noticias y shorts sueltos: descartados por criterio.

## Pendiente de verificar

1. Ver los tramos marcados con `start` antes de publicarlos, sobre todo los de vídeos largos (EDteam 62 min, MoureDev 3 h y 2 h, Píldoras 6 h 40 min).
2. «Minuto útil» de los marcados «sin verificar» (VROImVct7YA, A-iKX8Shge4, jGehuhFhtnE, UCtgEmFs-7M, 2oipUxr7Y4M, 5w9SS8DMr1Y, QcwjJTE8BqU, tW0LkbBrRP0, CEvIs9y1uog).
3. Que el texto de 3.2 (proyectos como conversación, sept. 2026), 3.5 (artefactos nuevos, nov. 2026), 3.7 (las aplicaciones «dentro de Claude», nov. 2026) y 3.9 (Cowork unido al chat, sept. 2026) coincide con lo que enseñan los vídeos recomendados. Si el tema describe la interfaz anterior, hay que actualizar el tema o elegir otro vídeo.
4. El dato de 30 días de PQGxYvkMobQ: contrastarlo con la página oficial de Anthropic antes de citarlo en 3.10.
5. Si Anthropic publica subtítulos en castellano en sus vídeos oficiales (no se ha comprobado).
6. Fecha exacta de los vídeos en los que solo se leyó «hace N meses»: no hay ninguno en las tablas; todas las fechas están leídas de la página.
