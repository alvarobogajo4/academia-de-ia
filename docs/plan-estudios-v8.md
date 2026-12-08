# Plan de estudios v8 · Máster en Arquitectura y Gestión de Proyectos de IA

Propuesta del 2026-12-08, aprobada en lo esencial por el alumno y ampliada el mismo día con los bloques 1 (Claude a fondo), 4 (Tecnología para consultores) y 7 (Ciberseguridad). Sustituye la organización por herramientas (módulos 01-12) por una organización por **disciplinas**, con un **tema a fondo para cada concepto importante**.

## 1. Para qué es este máster

**Perfiles de salida** (elegidos por el alumno):
1. **Arquitecto o consultor de soluciones de IA**: diseña sistemas con IA para un área o un cliente (arquitectura, tecnología, coste, seguridad).
2. **AI Product / Project Manager**: descubre y prioriza casos de uso, especifica, coordina, mide y escala.
3. **Referente de IA en su función** (People Analytics, finanzas): lidera la IA dentro de su área, con proyectos propios, adopción y gobierno.

**Nivel técnico:** leer código y Python básico. No se forma a un programador, pero sí a alguien que entiende, revisa y prototipa con Claude Code lo que construye un agente. Esto incluye leer un script, un JSON, una llamada a una API o un error, y decidir si está bien.

**Lo que tiene que saber hacer al terminar** (y que se le pedirá en una entrevista):
- Diseñar en una pizarra, en 45 minutos, un sistema con IA para un caso de empresa: el patrón, los datos, las herramientas, la evaluación, la seguridad y el coste.
- Defender con cifras un caso de negocio y una cartera de proyectos ante dirección.
- Especificar, llevar a producción y gobernar un proyecto de IA con un equipo.
- Explicar cada concepto clave con precisión a un perfil técnico, a su equipo y a dirección.

## 2. Cómo se organiza

**12 bloques de disciplina más uno de orientación, con 80 temas** (ampliado el 2026-12-08 con Claude a fondo, Tecnología para consultores y Ciberseguridad, a petición del alumno). Cada bloque termina con:
- **Proyecto de empresa resuelto:** un caso completo de un sector (finanzas, mercados, RR. HH. y datos, o educación) para leer y auditar, sin gastar tokens.
- **Examen de casos:** escenarios de decisión, una auditoría y una pregunta de diseño de sistema con su solución de experto.
- **Reto en tu puesto** (en los bloques que lo llevan): un proyecto real en tu empresa con tus herramientas, que se presenta a tu responsable (sección 5). Sustituye al trabajo fin de máster.

### La estructura de un tema (30-45 minutos)

| # | Parte | Qué contiene |
|---|---|---|
| 1 | Definición rigurosa | La idea en claro y el término del oficio con su definición precisa, en tres registros (equipo, perfil técnico, dirección) |
| 2 | Por qué importa en la empresa | Qué problema de negocio resuelve y qué pasa si se ignora |
| 3 | Modelo mental | Un diagrama o una tabla que se pueda dibujar de memoria en una pizarra |
| 4 | Cómo funciona por dentro | El mecanismo, a fondo y con fuente oficial |
| 5 | Decisiones y alternativas | Cuándo sí y cuándo no, con qué se compara, y su coste, latencia y riesgo |
| 6 | Patrón profesional | Cómo se implementa bien, con el prompt o el encargo completo de nivel profesional |
| 7 | Caso resuelto de principio a fin | Prompt, salida, código, revisión del experto y decisión humana, para leer sin gastar tokens |
| 8 | Errores típicos | Lo que hace mal quien empieza y cómo se detecta |
| 9 | Preguntas de entrevista | 3 o 4 preguntas reales sobre el tema, con una respuesta de nivel sénior |
| 10 | Practica | Escenarios de decisión difíciles y una auditoría (las piezas del piloto 06.2) |
| 11 | Para llevarte | La chuleta de decisión y las tarjetas de repaso |
| 12 | Fuentes | Documentación oficial; si un dato no tiene fuente oficial, se pregunta antes de usarlo |

Los hábitos base siguen igual: preguntas de recuperación de temas anteriores.

## 3. Los bloques y sus temas

La columna «Sale de» indica qué lecciones actuales se reutilizan. No se pierde contenido: se reorganiza, se amplía y se reescribe en formato de tema. «Nuevo» significa que no hay lección previa.

### Bloque 0 · Orientación (1 tema)
| Tema | Sale de |
|---|---|
| 0.1 El oficio: qué hace un arquitecto de IA, un AI PM y un referente, y cómo usar el máster | 01.0, Mi rol objetivo, Diagnóstico |

### Bloque 1 · Claude a fondo: el ecosistema y cuándo usar cada pieza (9 temas)
Aprovecha todo lo construido hasta ahora. El objetivo no es saber pulsar botones, sino **decidir qué pieza usar y por qué**, y explicarlo a un equipo.
| Tema | Sale de |
|---|---|
| 1.1 Chat, proyecto, agente o sistema: dónde va cada trabajo | 01.0, 01.6 |
| 1.2 Proyectos: conocimiento, instrucciones y cuándo compensa uno frente a un chat | 03.3 |
| 1.3 Memoria, preferencias e instrucciones: qué recuerda, dónde vive cada regla y cómo se gobierna | 03.1, 03.2 |
| 1.4 Skills: qué son, cuándo crearlas, dónde viven, cómo se cargan y frente a un proyecto o un prompt | 03.4, 03.5, 06.5 |
| 1.5 Conectores, MCP y API: qué es cada uno, en qué se diferencian y cuándo usar cada uno | 04.1, 04.5, 07.A1 |
| 1.6 Artefactos: qué son, cómo funcionan por dentro, qué pueden hacer y cuándo usarlos | Nuevo |
| 1.7 Archivos y documentos: Excel, Word, PowerPoint y análisis de datos | 03.6, 04.3, 04.4 |
| 1.8 Claude Code frente a Claude.ai: qué es, CLAUDE.md, permisos y cuándo usar cada uno | 05.1, 06.3, 10.1 |
| 1.9 Claude en la empresa: planes, administración, datos, retención y uso responsable | 04.6, 11.6 (nuevo en buena parte) |

### Bloque 2 · Fundamentos de los modelos (5 temas)
| Tema | Sale de |
|---|---|
| 2.1 Cómo funciona un modelo de lenguaje: predicción, entrenamiento y por qué alucina | 01.1, 01.A1, 01.A2 |
| 2.2 Tokens, ventana de contexto y coste | 01.2, 01.3 |
| 2.3 Elegir modelo y esfuerzo: capacidad, coste y latencia | 01.4 |
| 2.4 Fiabilidad: alucinación, anclaje en fuentes y verificación según el riesgo | 01.5 |
| 2.5 Embeddings y búsqueda semántica | 01.7 |

### Bloque 3 · Ingeniería de prompts y de contexto (6 temas)
| Tema | Sale de |
|---|---|
| 3.1 Anatomía de una instrucción profesional | 02.1, 02.3 |
| 3.2 Ejemplos y razonamiento (few-shot, pensar antes de responder) | 02.4 |
| 3.3 Salidas estructuradas y contratos de datos | 02.5 |
| 3.4 Ingeniería de contexto: qué entra, en qué orden, compactación y memoria | 01.3, 05.3 |
| 3.5 Prompts de producción: instrucciones de sistema, plantillas y versiones | 03.3, 07.A1 |
| 3.6 Diagnosticar y mejorar un prompt con evidencia | 02.2 |

### Bloque 4 · Tecnología para consultores de IA: cómo funciona lo que pides (11 temas)
Para cada tecnología: qué es, cómo funciona, para qué se usa, cuándo pedirla en un prompt (y cuándo no), cómo se usa de forma segura en una empresa y cómo explicarla a un cliente. Siempre con un prompt profesional que la pide bien.
| Tema | Sale de |
|---|---|
| 4.1 Cómo funciona la web: navegador, servidor, HTTP, URL, DNS y HTTPS | 11.1 |
| 4.2 HTML, CSS y JavaScript: qué hace cada uno y qué hay dentro de un artefacto o de una página | 09.5 (nuevo en buena parte) |
| 4.3 Formatos de datos: JSON, CSV, XML, YAML y Markdown, y para qué sirve cada uno | 02.5 (nuevo en buena parte) |
| 4.4 APIs: peticiones, respuestas, claves, límites, errores y webhooks | 07.A1, 07.2 |
| 4.5 Bases de datos: tablas y SQL, documentos y bases vectoriales | 11.2 (nuevo en buena parte) |
| 4.6 Frontend, backend y dónde se ejecuta cada cosa: navegador, servidor, nube o tu equipo | 11.1, 11.4 |
| 4.7 Python y scripts para no programadores: entornos, librerías, notebooks y leer un error | 10.3 (nuevo en buena parte) |
| 4.8 Git y GitHub: versiones, ramas y repositorios | 05.1 |
| 4.9 La nube y el despliegue: hosting, sin servidor, contenedores y la nube de Microsoft en la empresa | 11.4, 07.4 (nuevo en buena parte) |
| 4.10 Identidad y acceso: autenticación, autorización, SSO, OAuth y roles | 11.2 |
| 4.11 Elegir tecnología: artefacto, Excel, Power BI, flujo, script o aplicación, y cómo pedirla en un prompt | 11.5, 11.4 |

### Bloque 5 · Conocimiento y datos (5 temas)
| Tema | Sale de |
|---|---|
| 5.1 RAG: recuperar antes de generar (fragmentos, búsqueda, citas) | 01.7, 01.5 |
| 5.2 RAG, contexto largo, proyectos o ajuste fino: cómo decidir | 01.7, 03.3 |
| 5.3 IA sobre datos estructurados: análisis con código, texto a SQL o DAX, cifras defendibles | 04.A1, 04.A2, 02.6 |
| 5.4 Calidad y gobierno del dato para IA | 04.A1, 09.7 |
| 5.5 Datos personales por diseño: minimización, seudonimización y RGPD | 02.6, 08.1 |

### Bloque 6 · Herramientas e integración (4 temas)
| Tema | Sale de |
|---|---|
| 6.1 Uso de herramientas: cómo un modelo llama a funciones | 06.6, 07.A1 |
| 6.2 Diseñar herramientas para agentes | 06.6 |
| 6.3 MCP por dentro: servidores, transporte, permisos y cómo revisarlos | 04.5 |
| 6.4 Integrar con sistemas de empresa: Microsoft 365, Power Automate y APIs internas | 04.2, 09.2 |

### Bloque 7 · Ciberseguridad para consultores de IA (8 temas)
Lo que un consultor tecnológico tiene que dominar para que una empresa le confíe sus datos, y para pasar una revisión de seguridad.
| Tema | Sale de |
|---|---|
| 7.1 Fundamentos: confidencialidad, integridad y disponibilidad, y modelo de amenazas | 07.3 |
| 7.2 Secretos y credenciales: claves de API, variables de entorno, gestores de secretos y rotación | 09.5, 11.6 |
| 7.3 Identidad y acceso: mínimo privilegio, MFA, SSO y cuentas de servicio | 04.1, 09.4, 09.7 |
| 7.4 Seguridad de aplicaciones web: OWASP Top 10 (inyección, control de acceso, XSS), HTTPS y cabeceras | 09.5, 11.2, 11.6 |
| 7.5 Seguridad específica de la IA: inyección de instrucciones, fuga de datos, OWASP para LLM y agentes con herramientas | 07.3, 06.8 |
| 7.6 Datos en la empresa: clasificación de la información, cifrado, retención, prevención de fugas y uso de IA no aprobada | 09.4, 08.1 |
| 7.7 Proveedores y cumplimiento: ISO 27001, SOC 2, ENS, contrato de encargado de tratamiento y transferencias de datos | 08.7 (nuevo en buena parte) |
| 7.8 Revisar la seguridad de un proyecto con IA: la lista del consultor y cómo presentar los riesgos | 06.8, 11.6 |

### Bloque 8 · Agentes y orquestación (10 temas, aprobado el 2026-12-08)
| Tema | Sale de |
|---|---|
| 8.1 Flujo fijo o agente | 06.1 |
| 8.2 Por dentro de un agente: el bucle, las herramientas y la condición de parada | 06.1, 06.6 |
| 8.3 Patrones de orquestación | **06.2, ya en piloto** |
| 8.4 Subagentes y sistemas de varios agentes | 06.4 |
| 8.5 Contexto y memoria en tareas largas | 06.5, 10.4 |
| 8.6 Agentes en Claude.ai y Claude Enterprise | 03.3, 03.4, 04.1 |
| 8.7 Agentes sin código: n8n, Make y Power Automate | 09.2 (nuevo en buena parte) |
| 8.8 Agentes propios con el Agent SDK | 07.A1 (nuevo en buena parte) |
| 8.9 Controlar un agente: permisos, hooks, sandbox y aprobación humana | 06.7, 06.8 |
| 8.10 Evaluar, vigilar y costear un agente | 07.1, 07.A2 |

### Bloque 9 · Evaluación y producción (5 temas)
| Tema | Sale de |
|---|---|
| 9.1 Evaluaciones: conjuntos, jueces y pruebas de regresión | 07.1 |
| 9.2 Observabilidad: trazas, registros y métricas | 07.4 |
| 9.3 Fiabilidad: errores, reintentos y plan B | 07.2 |
| 9.4 Coste y latencia: caché, lotes y elección de modelo | 07.A2, 04.6 |
| 9.5 Desplegar y mantener: versiones y obsolescencia de modelos | 07.4 |

### Bloque 10 · Automatización y arquitectura de soluciones (5 temas)
| Tema | Sale de |
|---|---|
| 10.1 Mapear procesos y elegir qué automatizar | 09.1 |
| 10.2 Elegir plataforma: Power Automate, n8n o Make, o código | 09.2, 11.4 |
| 10.3 Un proceso de extremo a extremo con una persona en el bucle | 09.3 |
| 10.4 Autoservicio de datos y aplicaciones internas | 11.4 |
| 10.5 El documento de diseño: diagramas, decisiones y registro de decisiones | 05.2, 11.1 |

### Bloque 11 · Gestión de proyectos y producto de IA (7 temas)
| Tema | Sale de |
|---|---|
| 11.1 Descubrir y priorizar casos de uso: la cartera | 09.1, 08 (hilo cartera) |
| 11.2 Caso de negocio, ROI y coste total | 08.3 |
| 11.3 Especificar un producto de IA: requisitos y criterios de aceptación | 05.2, 10.5 |
| 11.4 Ciclo de vida: prototipo, piloto, producción y escala, con riesgos y métricas | 05.5, 12 |
| 11.5 Comprar, construir o configurar | 08.7 |
| 11.6 Gestión del cambio y adopción | 08.4 |
| 11.7 Gobierno y regulación: AI Act, RGPD, políticas y comité | 08.1, 08.2, 09.6, 08.6 |

### Bloque 12 · Liderazgo y carrera (4 temas)
| Tema | Sale de |
|---|---|
| 12.1 Comunicar a dirección: relato con datos y demo de 5 minutos | 12.5 |
| 12.2 Liderar un programa de IA en tu área: hoja de ruta, equipo y comunidad | 08 (guía), 08.4 |
| 12.3 La entrevista de diseño de sistemas con IA: método y seis casos resueltos | Modo entrevista (nuevo en buena parte) |
| 12.4 Portafolio, CV y marca profesional | 08.5, guía personal de CV |

**Total: 80 temas.** Calculo unas 52 horas de temas, 36 de proyectos y exámenes de bloque y unas 55 de retos: **unas 140 horas, unas 18 semanas a 8 horas por semana**. Lo que ya has estudiado cuenta y acorta el camino, sobre todo en el bloque 1, que reutiliza mucho de lo hecho.

## 4. Orden de estudio y de construcción

**Orden de estudio:** 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11 → 12. La tecnología (4) y la seguridad (7) van antes de los agentes (8), porque un agente es exactamente eso: un modelo que usa APIs, datos y permisos.

**Orden de construcción:** lo decide el alumno (ver la pregunta del 2026-12-08). Propuesta: primero el bloque 4 (Tecnología), que es todo nuevo y el que más salto da; después el 1 (Claude a fondo), que se construye rápido porque reutiliza; después Agentes, Gestión de proyectos y Ciberseguridad.

**Detalle técnico:** los identificadores de las lecciones no cambian, así que el progreso que ya tienes se conserva. Lo que cambia es el temario (bloques y temas), el orden de la ruta y el formato de cada tema.

## 5. Retos en tu puesto (en lugar del trabajo fin de máster)

Son proyectos reales con tus herramientas (Claude Enterprise, API, Power Automate, Power BI Service y Python). Van de menos a más visibilidad. Cada reto se entrega con cuatro cosas:
- una **propuesta de una página** para tu responsable (problema, solución, cifra de partida, riesgos y qué necesitas);
- el **resultado medido**;
- una **nota de datos y seguridad** (finalidad, datos mínimos, si hace falta consultar al DPD aunque Claude esté aprobado, y qué credenciales y permisos usa);
- la **línea de CV** que sale de él.

| Reto | Tras el bloque | Qué es | Qué demuestra |
|---|---|---|---|
| R1 · Biblioteca de prompts y skills de People Analytics | 3 | Un proyecto compartido en Claude Enterprise con instrucciones, definiciones de indicadores, skills para los informes del equipo y los prompts profesionales de las peticiones más frecuentes | Ahorro de horas inmediato y visible para el equipo |
| R2 · Cifras que siempre cuadran | 5 | Comprobaciones automáticas de las exportaciones del sistema de RR. HH. (Python con Claude Code) e informe de incidencias antes de cada informe | Fiabilidad de las cifras |
| R3 · Analista de peticiones a medida | 6 | Un asistente con el diccionario de datos y las definiciones que responde a HRBP y managers con cifras trazables, y que tú revisas | Autoservicio asistido; menos peticiones repetidas |
| R4 · Revisión de seguridad de la IA del equipo | 7 | Inventario de lo que el equipo hace con IA, sus datos, conectores y credenciales, con riesgos y mejoras, presentado a tu responsable y a TI | Criterio de consultor: seguridad y datos |
| R5 · Comentario automático del informe mensual | 8 | Una cadena con comprobaciones automáticas y un revisor con criterios (como en el piloto) para explicar las variaciones de plantilla, rotación y absentismo | Mejores análisis y la arquitectura de agentes aplicada |
| R6 · Copiloto del presupuesto de plantilla | 9 | Explicación de desviaciones por sociedad y escenarios de previsión, con los cálculos en código y una evaluación con casos conocidos | Tu terreno, el presupuesto, elevado a un sistema evaluado |
| R7 · Autoservicio para managers | 10 | Un flujo en Power Automate y Teams (o Power BI) con preguntas habituales, aprobación y registro | Una solución de extremo a extremo para toda el área |
| R8 · La cartera de IA de RR. HH. | 11 | Una propuesta a dirección con 3 a 5 proyectos a gran escala: caso de negocio, prioridad, riesgos, gobierno y hoja de ruta | Liderazgo: proponer y dirigir, no solo ejecutar |
| R9 · Programa de adopción | 12 | Formación del equipo, una comunidad de práctica y la presentación de resultados a dirección | Que eres el referente de IA del área |

Los retos los iré proponiendo de uno en uno, adaptados a lo que salga en cada uno.

## 6. Lo que no cambia

- Datos ficticios y sin nombres reales en todo el contenido del campus. Los retos usan tus datos reales solo dentro de las herramientas aprobadas por tu empresa.
- Fuentes oficiales. Si algo no se puede verificar en ellas, te pregunto antes de usar otra fuente.
- No se recorta contenido útil.
- Cada bloque se publica al terminarlo y espera tu valoración antes de empezar el siguiente.
