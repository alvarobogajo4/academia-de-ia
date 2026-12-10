# Plan de estudios v9 · Índice completo del máster (propuesta del 2026-12-09)

Reordena el plan v8 (docs/plan-estudios-v8.md) para que el máster avance **de lo simple a lo complejo**, a petición del alumno: nada se usa antes de haberse explicado desde cero (qué es una API, un SDK, un repositorio, un conector, una skill o un plugin). No se recorta contenido: todo lo del v8 sigue, reubicado. Aprobado el 2026-12-09; ampliado el 2026-12-10 con los bloques 7 (Webs profesionales con Claude Code) y 16 (Vender servicios y productos con IA). Orden de construcción elegido: tras el bloque 1, Claude Code (5), Tecnología a fondo (6) y Webs (7).

## Principios de orden
1. **Prerrequisitos antes de uso.** Un concepto se explica desde cero antes del primer tema que lo da por sabido.
2. **Cuatro niveles**, como un máster: usar Claude como experto → construir con Claude → diseñar sistemas → dirigir y liderar.
3. **Dentro de cada tema, tres escalones:** «Desde cero» (lenguaje sencillo, comparación y esquema) → «Cómo se usa» (paso a paso, con capturas reales y prompts) → «Nivel profesional» (las 12 partes del formato v8: decisiones, caso resuelto, escenarios, auditoría, entrevista).
4. **Cada tema:** esquemas, capturas de pantalla reales de Claude cuando ayuden y botón «Descargar para subrayar» (PDF A4 con margen para notas).
5. **Seguridad antes que agentes**, porque un agente usa APIs, datos y credenciales.

## Índice

Columna «Sale de»: etiquetas actuales de la web (MM.O) o del plan v8 (n.m). «Nuevo»: sin lección previa.

### NIVEL I · Usar Claude como un experto

#### Bloque 0 · Orientación (2 temas)
| Tema | Sale de |
|---|---|
| 0.1 El oficio: arquitecto de IA, AI PM y referente, y cómo estudiar este máster | v8 0.1 · 01.0 |
| 0.2 Tu punto de partida: diagnóstico, rol objetivo y plan personal | Diagnóstico, Mi rol objetivo, Mi plan |

#### Bloque 1 · Cómo funciona la IA generativa (5 temas)
| Tema | Sale de |
|---|---|
| 1.1 Qué es un modelo de lenguaje: predicción, entrenamiento y por qué alucina | v8 2.1 · 01.1, 01.A1, 01.A2 |
| 1.2 Tokens, ventana de contexto y coste | v8 2.2 · 01.2, 01.3 |
| 1.3 Elegir modelo y esfuerzo: capacidad, coste y latencia | v8 2.3 · 01.4 |
| 1.4 Fiabilidad: alucinación, anclaje en fuentes y verificar según el riesgo | v8 2.4 · 01.5 |
| 1.5 Embeddings y búsqueda por significado | v8 2.5 · 01.7 |

#### Bloque 2 · El vocabulario técnico mínimo, desde cero (6 temas)
Lo que el resto del máster da por sabido, explicado sin suponer nada.
| Tema | Sale de |
|---|---|
| 2.1 Cómo funciona la web: navegador, servidor, URL y HTTPS | v8 4.1 · 11.1 |
| 2.2 Formatos de datos: texto, Markdown, CSV, JSON y YAML | v8 4.3 · 02.5 (nuevo en buena parte) |
| 2.3 Qué es una API: petición, respuesta, clave y límites; la API de Anthropic en una mirada | v8 4.4 (parte básica) · Nuevo |
| 2.4 Programa, script, librería, paquete y SDK: qué es cada cosa | Nuevo |
| 2.5 Git y GitHub: repositorio, commit, rama, y cómo leer un repositorio antes de fiarte de él | v8 4.8 · 05.1 |
| 2.6 Dónde se ejecuta cada cosa: tu equipo, el navegador, un servidor o la nube | v8 4.6 · 11.1, 11.4 |

#### Bloque 3 · Claude a fondo (10 temas)
| Tema | Sale de |
|---|---|
| 3.1 El mapa de Claude: chat, proyecto, agente o sistema, y dónde va cada trabajo | v8 1.1 · 01.0, 01.6 |
| 3.2 Proyectos: conocimiento, instrucciones y cuándo compensan | v8 1.2 · 03.3 |
| 3.3 Memoria, preferencias e instrucciones: qué recuerda y dónde vive cada regla | v8 1.3 · 03.1, 03.2 |
| 3.4 Archivos y documentos: Excel, Word, PowerPoint, PDF y análisis de datos | v8 1.7 · 03.6, 04.3, 04.4 |
| 3.5 Artefactos: qué son, qué pueden hacer y cuándo usarlos | v8 1.6 · Nuevo |
| 3.6 Búsqueda web y Research: investigar con fuentes | 06.7 (parte), Nuevo |
| 3.7 Conectores: qué son, cómo añadir uno y qué permisos dar | v8 1.5 (parte de uso) · 04.1 |
| 3.8 Skills en Claude.ai: qué son, instalarlas (ZIP, desde GitHub o con un prompt) y crear la primera | v8 1.4 · 03.4, 03.5 |
| 3.9 Más autonomía: Cowork, Claude in Chrome y Claude en Office | 06.7 (parte) |
| 3.10 Claude en la empresa: planes, administración, datos, retención y uso responsable | v8 1.9 · 04.6, 11.6 |

#### Bloque 4 · Prompts y contexto (6 temas)
| Tema | Sale de |
|---|---|
| 4.1 Anatomía de una instrucción profesional | v8 3.1 · 02.1, 02.3 |
| 4.2 Ejemplos y razonamiento: enseñar con casos y pensar antes de responder | v8 3.2 · 02.4 |
| 4.3 Salidas estructuradas y contratos de datos | v8 3.3 · 02.5 |
| 4.4 Ingeniería de contexto: qué entra, en qué orden, compactación y memoria | v8 3.4 · 01.3, 05.3 |
| 4.5 Prompts de producción: instrucciones de sistema, plantillas y versiones | v8 3.5 · 03.3 |
| 4.6 Diagnosticar y mejorar un prompt con evidencia | v8 3.6 · 02.2 |

**Reto R1** · Biblioteca de prompts y skills de People Analytics.

### NIVEL II · Construir con Claude

#### Bloque 5 · Claude Code (7 temas)
| Tema | Sale de |
|---|---|
| 5.1 Qué es Claude Code, instalarlo y en qué se diferencia de Claude.ai | v8 1.8 · 06.4, 05.1 |
| 5.2 CLAUDE.md y la memoria del proyecto | 05.x (reglas), 03.1 |
| 5.3 Trabajar en ciclos: plan, cambio, prueba y commit | 10.1, 10.2 |
| 5.4 Permisos y modos, para empezar con seguridad | 06.10 (parte básica) |
| 5.5 Comandos y skills en Claude Code | 06.12, 03.5 |
| 5.6 Plugins y marketplaces: qué traen, instalarlos con un comando o un enlace de GitHub, y revisarlos antes | Nuevo |
| 5.7 Proyectos grandes: especificar, fases y git | 05.1 a 05.5 |

**Reto R2** · Cifras que siempre cuadran.

#### Bloque 6 · Tecnología para consultores, a fondo (8 temas)
| Tema | Sale de |
|---|---|
| 6.1 HTML, CSS y JavaScript: qué hay dentro de un artefacto o de una página | v8 4.2 · 09.5 |
| 6.2 APIs a fondo: métodos, errores, límites, paginación y webhooks | v8 4.4 · 07.2 |
| 6.3 Bases de datos: tablas y SQL, documentos y bases vectoriales | v8 4.5 · 11.2 |
| 6.4 Python y notebooks para no programadores: entornos, librerías y leer un error | v8 4.7 · 10.3 |
| 6.5 Frontend y backend: qué hace cada parte de una aplicación | v8 4.6 · 11.4 |
| 6.6 La nube y el despliegue: hosting, sin servidor, contenedores y la nube de Microsoft | v8 4.9 · 11.4, 07.4 |
| 6.7 Identidad y acceso: autenticación, autorización, SSO, OAuth y roles | v8 4.10 · 11.2 |
| 6.8 Elegir tecnología: artefacto, Excel, Power BI, flujo, script o aplicación, y cómo pedirla | v8 4.11 · 11.5, 11.4 |

#### Bloque 7 · Webs profesionales con Claude Code (10 temas, nuevo el 2026-12-10)
Para entender, crear, auditar, mejorar y mantener webs de clientes. Fuentes oficiales (MDN, web.dev, W3C/WCAG, OWASP, Google Search Central, documentación de cada plataforma) y, a petición del alumno, también no oficiales (blogs de referencia, comunidades, guías y precios de agencias), marcadas como tales.
| Tema | Sale de |
|---|---|
| 7.1 Anatomía de una web profesional: dominio, DNS, hosting, frontend, backend y gestor de contenidos | 11.1, 13.1 (nuevo en buena parte) |
| 7.2 Elegir cómo se construye: web estática, framework (Astro, Next.js…), WordPress o constructor visual | Nuevo |
| 7.3 Especificar una web con un cliente: objetivos, mapa del sitio, contenidos y requisitos | 05.2 (nuevo en buena parte) |
| 7.4 Diseño y sistema de diseño: tokens, componentes y diseño adaptable | Nuevo (caso: esta academia) |
| 7.5 Construir con Claude Code de principio a fin: estructura, CLAUDE.md, ciclos y pruebas | 05.x, 10.1 |
| 7.6 Accesibilidad (WCAG) y usabilidad | Nuevo |
| 7.7 Rendimiento y SEO: Core Web Vitals, metadatos y Search Console | Nuevo |
| 7.8 Seguridad y legal: HTTPS, cabeceras, formularios, cookies, RGPD y LSSI | 09.5, 11.6 |
| 7.9 Auditar y mejorar la web de un cliente: método, herramientas e informe que se vende | Nuevo |
| 7.10 Desplegar y mantener: despliegue continuo, dependencias, copias, monitorización, documentación y entrega | 07.4, 09.5 |

#### Bloque 8 · La API de Claude y sus SDK (4 temas)
| Tema | Sale de |
|---|---|
| 8.1 La Consola de Anthropic: claves, espacios de trabajo, límites y facturación | 07.A1 (parte), Nuevo |
| 8.2 Tu primera llamada a la API: mensajes, instrucciones de sistema y parámetros | 07.A1 |
| 8.3 Client SDK, Agent SDK, Claude Code y agentes alojados: la escalera para construir | 06.9 (borrador del 8.8, parte), Nuevo |
| 8.4 Salidas estructuradas por la API y validación en código | 02.5, 07.A1 |

#### Bloque 9 · Conocimiento y datos (5 temas)
| Tema | Sale de |
|---|---|
| 9.1 RAG: recuperar antes de generar | v8 5.1 · 01.7, 01.5 |
| 9.2 RAG, contexto largo, proyectos o ajuste fino: cómo decidir | v8 5.2 · 01.7, 03.3 |
| 9.3 IA sobre datos estructurados: análisis con código, texto a SQL o DAX | v8 5.3 · 04.A1, 04.A2, 02.6 |
| 9.4 Calidad y gobierno del dato para IA | v8 5.4 · 04.A1, 09.7 |
| 9.5 Datos personales por diseño: minimización, seudonimización y RGPD | v8 5.5 · 02.6, 08.1 |

#### Bloque 10 · Herramientas e integración (4 temas)
| Tema | Sale de |
|---|---|
| 10.1 Uso de herramientas: cómo un modelo llama a funciones | v8 6.1 · 06.2 (parte), 07.A1 |
| 10.2 Diseñar herramientas para agentes | v8 6.2 · 06.13 |
| 10.3 MCP por dentro: servidores, transporte, permisos y cómo revisarlos | v8 6.3 · 04.5 |
| 10.4 Integrar con la empresa: Microsoft 365, Power Automate y APIs internas | v8 6.4 · 04.2, 09.2 |

**Reto R3** · Analista de peticiones a medida.

### NIVEL III · Diseñar sistemas con IA

#### Bloque 11 · Ciberseguridad para consultores de IA (8 temas)
| Tema | Sale de |
|---|---|
| 11.1 Fundamentos: confidencialidad, integridad, disponibilidad y modelo de amenazas | v8 7.1 · 07.3 |
| 11.2 Secretos y credenciales: claves, variables de entorno, gestores y rotación | v8 7.2 · 09.5, 11.6 |
| 11.3 Identidad y acceso: mínimo privilegio, MFA, SSO y cuentas de servicio | v8 7.3 · 04.1, 09.4, 09.7 |
| 11.4 Seguridad de aplicaciones web: OWASP Top 10, HTTPS y cabeceras | v8 7.4 · 09.5, 11.2, 11.6 |
| 11.5 Seguridad propia de la IA: inyección de instrucciones, fuga de datos y agentes con herramientas | v8 7.5 · 07.3, 06.10 |
| 11.6 Datos en la empresa: clasificación, cifrado, retención, fugas e IA no aprobada | v8 7.6 · 09.4, 08.1 |
| 11.7 Proveedores y cumplimiento: ISO 27001, SOC 2, ENS y contrato de encargado | v8 7.7 · 08.7 |
| 11.8 Revisar la seguridad de un proyecto con IA: la lista del consultor | v8 7.8 · 06.10, 11.6 |

**Reto R4** · Revisión de seguridad de la IA del equipo.

#### Bloque 12 · Agentes y orquestación (10 temas; 7 ya construidos en v8)
| Tema | Sale de |
|---|---|
| 12.1 Flujo fijo o agente | 06.1 (v8) |
| 12.2 Por dentro de un agente: el bucle, las herramientas y la condición de parada | 06.2 (v8) |
| 12.3 Patrones de orquestación | 06.3 (v8) |
| 12.4 Subagentes y sistemas de varios agentes | 06.5 (v8) |
| 12.5 Contexto y memoria en tareas largas | 06.6 (v8) |
| 12.6 Agentes en Claude.ai y Claude Enterprise | 06.7 (v8) |
| 12.7 Agentes sin código: n8n, Make y Power Automate | 06.8 (v8) |
| 12.8 Agentes propios con el Agent SDK | borrador 06-14 |
| 12.9 Controlar un agente: permisos, hooks, sandbox y aprobación humana | borrador 06-08, 06.14 Hooks |
| 12.10 Evaluar, vigilar y costear un agente | 07.1, 07.A2 (pendiente) |

**Reto R5** · Comentario automático del informe mensual.

#### Bloque 13 · Evaluación y producción (5 temas)
| Tema | Sale de |
|---|---|
| 13.1 Evaluaciones: conjuntos, jueces y pruebas de regresión | v8 9.1 · 07.1 |
| 13.2 Observabilidad: trazas, registros y métricas | v8 9.2 · 07.4 |
| 13.3 Fiabilidad: errores, reintentos y plan B | v8 9.3 · 07.2 |
| 13.4 Coste y latencia: caché, lotes y elección de modelo | v8 9.4 · 07.A2, 04.6 |
| 13.5 Desplegar y mantener: versiones y obsolescencia de modelos | v8 9.5 · 07.4 |

**Reto R6** · Copiloto del presupuesto de plantilla.

#### Bloque 14 · Automatización y arquitectura de soluciones (5 temas)
| Tema | Sale de |
|---|---|
| 14.1 Mapear procesos y elegir qué automatizar | v8 10.1 · 09.1 |
| 14.2 Elegir plataforma: Power Automate, n8n, Make o código | v8 10.2 · 09.2, 11.4 |
| 14.3 Un proceso de extremo a extremo con una persona en el bucle | v8 10.3 · 09.3 |
| 14.4 Autoservicio de datos y aplicaciones internas | v8 10.4 · 11.4 |
| 14.5 El documento de diseño: diagramas, decisiones y registro de decisiones | v8 10.5 · 05.2, 11.1 |

**Reto R7** · Autoservicio para managers.

### NIVEL IV · Dirigir y liderar

#### Bloque 15 · Gestión de proyectos y producto de IA (7 temas)
| Tema | Sale de |
|---|---|
| 15.1 Descubrir y priorizar casos de uso: la cartera | v8 11.1 · 09.1 |
| 15.2 Caso de negocio, ROI y coste total | v8 11.2 · 08.3 |
| 15.3 Especificar un producto de IA: requisitos y criterios de aceptación | v8 11.3 · 05.2, 10.5 |
| 15.4 Ciclo de vida: prototipo, piloto, producción y escala | v8 11.4 · 05.5, 12 |
| 15.5 Comprar, construir o configurar | v8 11.5 · 08.7 |
| 15.6 Gestión del cambio y adopción | v8 11.6 · 08.4 |
| 15.7 Gobierno y regulación: AI Act, RGPD, políticas y comité | v8 11.7 · 08.1, 08.2, 09.6, 08.6 |

**Reto R8** · La cartera de IA de RR. HH.

#### Bloque 16 · Vender servicios y productos con IA (6 temas, nuevo el 2026-12-10)
Cómo convertir lo aprendido (agentes, webs, implantaciones de Claude) en servicios y productos que un cliente paga.
| Tema | Sale de |
|---|---|
| 16.1 Qué se puede vender con IA: implantaciones, agentes a medida, productos, webs y formación | Nuevo |
| 16.2 Tu oferta y tu cliente ideal: propuesta de valor, casos y portafolio | 17.4 (parte), Nuevo |
| 16.3 Precios y costes: coste por ejecución, márgenes y modelos de precio (puesta en marcha, cuota, uso, resultado) | 13.4, Nuevo |
| 16.4 Contratos y legal: condiciones de Anthropic, encargado de tratamiento, responsabilidad, propiedad intelectual y compatibilidad con tu empleo | 15.7, Nuevo |
| 16.5 Del agente al producto: varios clientes, soporte, niveles de servicio y facturación del uso | 12.8, Nuevo |
| 16.6 Vender y entregar: propuesta comercial, demo, piloto pagado y mantenimiento | 17.1, Nuevo |

#### Bloque 17 · Liderazgo y carrera (4 temas)
| Tema | Sale de |
|---|---|
| 17.1 Comunicar a dirección: relato con datos y demo de 5 minutos | v8 12.1 · 12.5 |
| 17.2 Liderar un programa de IA en tu área: hoja de ruta, equipo y comunidad | v8 12.2 · 08.4 |
| 17.3 La entrevista de diseño de sistemas con IA: método y seis casos resueltos | v8 12.3 · Modo entrevista |
| 17.4 Portafolio, CV y marca profesional | v8 12.4 · 08.5, guía personal de CV |

**Reto R9** · Programa de adopción.

**Total: 18 bloques y 112 temas** (80 del v8, 16 nuevos o separados para explicar desde cero y 16 de los bloques de webs y de vender, añadidos el 2026-12-10). Estimación: unas 64 horas de temas, 40 de proyectos y exámenes de bloque y 55 de retos: **unas 160 horas, unas 20 semanas a 8 horas por semana**. Lo ya estudiado cuenta y acorta el camino.

## Qué cambia frente al v8
- **Nuevo bloque 2 (vocabulario técnico desde cero)**, antes de Claude a fondo: API, SDK, Git y GitHub, formatos y dónde se ejecuta cada cosa.
- **Claude a fondo pasa a ser el bloque 3** y se amplía: búsqueda y Research, y autonomía (Cowork, Chrome, Office).
- **Nuevo bloque 5 (Claude Code)** con **plugins y marketplaces**, y **nuevo bloque 7 (la API de Claude y sus SDK)**.
- **Agentes pasa del bloque 8 al 11**, después de seguridad. Los temas ya construidos no se pierden: cambian de número y reciben su parte «Desde cero».
- Los fundamentos de los modelos (v8 bloque 2) pasan al principio (bloque 1), porque todo lo demás depende de ellos.
