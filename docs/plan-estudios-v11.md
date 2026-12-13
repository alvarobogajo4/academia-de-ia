# Plan de estudios v11 · Aprender haciendo (aprobado el 2026-12-13)

**Qué cambia.** El máster sigue siendo un máster: profundidad, tests, proyectos y fuentes verificadas. Lo que cambia es **cómo se enseña**. Cada tema empieza viendo a alguien hacerlo de verdad, después se entiende qué ha pasado por dentro, luego lo haces tú y al final lo llevas a un proceso de empresa.

**Por qué.** El alumno lo pidió el 2026-12-13: aprender como en los vídeos que funcionan (crear una web, qué skills usa la gente, automatizar procesos), con muchos ejemplos y prompts bien hechos, pero **entendiendo absolutamente todo** lo que pasa en la IA.

**Qué no cambia.** No se tira nada. Los 35 temas v10 y el resto del contenido se recolocan. Los id internos no cambian, así que el progreso se conserva.

---

## 1. El método: cada tema en cinco movimientos

| Movimiento | Qué es | Qué aporta | Pantallas que ya existen en el motor v10 |
|---|---|---|---|
| **1 · Míralo hecho** | Un vídeo seleccionado, una web real o un repositorio, con «qué mirar» y el minuto útil | Ves el resultado antes de la teoría: sabes adónde vas | `video`, captura anotada |
| **2 · Por dentro** | Qué ha pasado realmente: contexto, tokens, bucle del agente, herramientas y por qué falla cuando falla | El «entender todo»: lo que te distingue de quien solo copia vídeos | animación explicativa, idea |
| **3 · Hazlo tú** | Taller guiado por pasos: prompt profesional anotado, resultado esperado y «si te sale esto, haz esto» | Práctica real con tu ordenador y tu Claude | prompt anotado + **paso de taller (nuevo)** |
| **4 · Compruébalo** | Preguntas sobre lo que acabas de hacer, no de memoria, y el test del tema (aprobado con un 80 %) | Saber que lo sabes; el repaso espaciado sigue igual | pregunta, test |
| **5 · Llévalo a tu empresa** | El mismo patrón aplicado a un proceso de RR. HH., finanzas o ventas, y «¿Y con un agente?» | Convertirlo en algo que un cliente pagaría | caso de empresa + **caso real (nuevo)** |

Al final de cada tema sigue **Para ir más allá**: repositorios, webs analizadas y vídeos cortos. Lo no oficial se marca siempre como tal.

**Cambio en el motor:** solo dos tipos de pantalla nuevos (*paso de taller* y *caso real*) y el orden de las pantallas. Todo lo demás ya existe y está probado: 35 de 35 temas pasan `herramientas/probar-temas.js`.

---

## 2. El índice v11

**Cómo se organiza (aprobado el 2026-12-13).** De abajo arriba: primero **entender** (nivel I), después **construir y entender la tecnología** (nivel II), luego **automatizar empresas y agentes** (nivel III) y al final **dirigir** (nivel IV). Los bloques son la columna vertebral y la base de todo: prompts, tecnología, ciberseguridad y todo lo que conlleva una web tienen su bloque completo. **Los oficios** (los usos reales de Claude según el Anthropic Economic Index) **no sustituyen a los bloques**: son misiones prácticas que cierran cada nivel y ocupan el sitio de los antiguos retos R1-R4. Se descartó navegar solo por oficios: repartía los fundamentos en trozos y el alumno quiere entender todo lo que hay detrás, no solo usar Claude.

Se mantienen los 4 niveles y 18 bloques. Los bloques 0 a 5 y el **12 (Agentes)** conservan su número. Del 6 en adelante cambia el número visible, pero no los id; los bloques afectados estaban marcados «por rehacer».

### NIVEL I · Entender y usar la IA
| Bloque | Qué cambia |
|---|---|
| 0 Orientación | Igual |
| 1 Cómo funciona la IA, **por dentro** | Cada tema con un experimento que se ve: tokenizar una frase, provocar una alucinación, comparar dos modelos con el mismo prompt |
| 2 Vocabulario técnico desde cero | Igual (ya en v10) |
| 3 Claude a fondo | Igual (ya en v10); se le añade «Míralo hecho» |
| 4 Prompts y contexto | Pasa a ser también la **Biblioteca de prompts profesionales**: cada prompt anotado del máster se puede buscar y copiar |

**Misión de oficio I · Escribir, comunicar e investigar.** Un documento de RR. HH. revisado (política, informe o presentación de dirección) y un informe con fuentes citadas. Usa los bloques 1 a 4.

### NIVEL II · Construir con Claude
| Bloque | Contenido | Sale de (v9) |
|---|---|---|
| 5 Claude Code | Igual (7 + 3 temas del v10) | 5 |
| **6 Skills, plugins y MCP en la práctica (NUEVO)** | 6.1 El mapa: skill, comando, subagente, hook, MCP y plugin, con la carpeta `.claude` de esta academia · 6.2 Qué skills usa la gente: las más instaladas y qué hace cada una · 6.3 Instalar con cabeza: revisar antes de instalar (caso real: lo que revisamos y descartamos el 12-12-2026) · 6.4 Tu primera skill, con «Úsala cuando / NO para» · 6.5 Probar y mantener skills: escenarios y validador · 6.6 MCP en la práctica: Claude con n8n, Canva o Notion · 6.7 Plugins y marketplaces · 6.8 Hooks: reglas que se cumplen siempre | 3.8, 5.5, 5.6, 10.3 (parte), 06-07; nuevo |
| 7 **Taller de webs** | Los 10 temas del v9, todos en formato taller. **7.9 Auditar** se amplía con webs reales analizadas con herramientas gratuitas: diseño, accesibilidad, rendimiento y seguridad (MDN HTTP Observatory) | 7 |
| 8 Ciberseguridad, con casos reales | Los 8 temas del v9; se analizan webs y skills reales. Va antes de los agentes, como en el v9 | 11 |
| 9 Tecnología para consultores | Igual | 6 |
| 10 La API de Claude y tus datos | Une API/SDK (4 temas) y Conocimiento y datos (5) | 8 + 9 |
| 11 Herramientas, integración y apps de IA | Los 10 temas aprobados en P2 | 10 |

**Misiones de oficio II · Analizar datos y construir herramientas.** De una exportación ficticia del sistema de RR. HH. a un informe con cifras verificadas, y una herramienta interna (web o aplicación pequeña) publicada y auditada. Usan los bloques 5 a 11.

### NIVEL III · Automatizar y orquestar
| Bloque | Contenido | Sale de (v9) |
|---|---|---|
| 12 Agentes y orquestación | Los 19 temas aprobados (12 ya hechos). Se añade «Así organizan sus agentes»: análisis de repositorios abiertos | 12 |
| **13 Automatizar procesos de empresa (AMPLIADO)** | 13.1 Mapear procesos y elegir qué automatizar · 13.2 Las tres vías: Claude/Cowork, flujo (n8n, Make, Power Automate) o código/agente · **Casos resueltos de extremo a extremo:** 13.3 Incorporar a una persona nueva · 13.4 Cribar candidaturas con una persona en el bucle (y por qué la IA no decide sola) · 13.5 Informe mensual de plantilla automático · 13.6 Gastos y facturas: extraer, validar y conciliar · 13.7 De la reunión al acta y a las tareas · 13.8 Responder dudas de empleados con los documentos de la empresa · 13.9 Cómo organizan otros sus automatizaciones y agentes: repositorios abiertos · 13.10 Autoservicio de datos y aplicaciones internas · 13.11 El documento de diseño | 14 + nuevo |
| 14 Evaluación y producción | Igual | 13 |

**Misiones de oficio III · Automatizar un proceso y diseñar agentes.** Un proceso de empresa automatizado de punta a punta, con una persona en el bucle, y una mini oficina de agentes evaluada. Usan los bloques 12 a 14.

### NIVEL IV · Dirigir y liderar
15 Proyectos, gobierno y negocio · 16 Vender servicios y productos con IA · 17 Liderazgo y carrera · PF Proyecto final. Sin cambios de contenido.

### Consulta, siempre a mano (fuera del temario)
- **Mapa de tecnologías (NUEVO, aprobado el 2026-12-13):** cada tecnología que aparece en el máster (HTML, CSS, JavaScript, DNS, HTTPS, API, JSON, SQL, Python, git, nube, OAuth, MCP, skills, plugins, agentes…), con qué es, para qué sirve, cuándo se elige frente a otra y en qué tema se practica. Responde a «entender todo lo que hay detrás, no solo que Claude Code lo haga».
- **Biblioteca de prompts profesionales:** ver bloque 4.
- **Videoteca:** todos los vídeos del máster por tema, con «qué mirar», minuto útil e idioma. Se puede filtrar por «castellano» y «demostración».
- **Galería de casos:** repositorios abiertos, webs reales analizadas y vídeos cortos (TikTok o reels), cada uno con qué aprender y a qué tema lleva.

---

## 3. Fuentes que se usarán (investigación del 2026-12-13)

**Ya verificadas en el proyecto:**
- unos 60 vídeos en `docs/videos-*.md`;
- repositorios y casos en `docs/recursos-profesionales.md`;
- 15 apps conectables en `docs/apps-ia-conectables.md`.

**Nuevas, por verificar una a una al escribir cada tema:**
- **Casos oficiales de Anthropic aplicables a RR. HH.:** la antigua página de tutoriales de RR. HH. redirige ahora a https://academy.claude.com/tutorials, sin categoría de RR. HH. (comprobado el 2026-12-13). El más cercano: «Build an 'Ask the Company' agent» (https://academy.claude.com/use-cases/ask-the-company), que la propia página aplica a la incorporación de personas nuevas. Usado en el tema 7.5; ideal también para el bloque 13.
- **Documentación oficial de plugins en castellano:** https://code.claude.com/docs/es/plugins.
- **Rankings de skills más instaladas:** skills.sh y agregadores como skillselion o claudemarketplaces. Son **no oficiales**. Hoy encabezan `find-skills` (Vercel) y `frontend-design` (Anthropic).
- **Analizar la seguridad de webs reales:** MDN HTTP Observatory (https://developer.mozilla.org/en-US/observatory, de Mozilla) y securityheaders.com (no oficial).
- **Repositorios de agentes para estudiar cómo se organizan (no oficiales):** wshobson/agents, VoltAgent/awesome-claude-code-subagents, obra/superpowers, msitarzewski/agency-agents y ykdojo/claude-code-tips.
- **Vídeos cortos:** no hay un catálogo fiable de creadores en TikTok. Se seleccionarán uno a uno y como complemento, marcados como no oficiales.

**Pendiente:** un buen vídeo **en castellano** de «crear una web con Claude Code». La búsqueda de hoy solo dio guías escritas (Neolo, Platzi) y vídeos en inglés.

---

## 4. Orden de construcción propuesto
1. El alumno aprueba este plan y el prototipo (`propuestas-diseno/v12/taller-web.html`).
2. Motor v11: pantallas *paso de taller* y *caso real*, nuevo orden y numeración v11. Se prueba con `probar-temas.js`.
3. Piloto: **7.5 Construye tu web con Claude Code**, completo.
4. Bloque 6 (Skills, plugins y MCP) y bloque 13 (Automatizar procesos): son los que más pidió el alumno.
5. Añadir «Míralo hecho» a los 35 temas v10 ya hechos. Es barato: ya tienen vídeos.
6. Videoteca, Galería de casos y Mapa de tecnologías.
7. El resto, bloque a bloque, con `redactor-tema` y el validador.

## 5. Decisiones del alumno (2026-12-13)
1. Método de cinco movimientos: **aprobado**.
2. Numeración v11 (cambia el número visible de los bloques 6 en adelante salvo el 12): **aprobada**.
3. API y datos juntos en el bloque 10: **aprobado**.
4. Orden de construcción: **aprobado**.
5. Organización de abajo arriba con bloques como base, misiones de oficio al cerrar cada nivel y Mapa de tecnologías: **aprobada**.
6. Diseño: prototipo 7.5 (segunda versión) con el fondo «red de agentes» y vista previa del resultado en la cabecera: **aprobado**.
