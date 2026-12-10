# Apps conectables con Claude (para el bloque «Claude + otras apps de IA»)

Fecha de verificación: **2026-12-11**. Investigación para diseñar el bloque; no es contenido de lección.
Convenciones: «oficial» = lo publica la propia empresa (su documentación o su repositorio); «no oficial» = comunidad o tercero; «sin verificar» = no se pudo confirmar en una página oficial. Los precios exactos no se copian: cambian y hay que mirar la fuente el día de la lección.

Aviso de método: la lista de la web de conectores (claude.com/connectors) mostró 27 entradas en la captura, pero la página indica un directorio mucho mayor (la cifra «1.299» salió de la lectura automática de la página, sin verificar). Esta tabla no es un inventario completo.

## 1. Directorio oficial de conectores de Claude

El directorio es un catálogo de servidores MCP que sirve a claude.ai, Claude Desktop, móvil, Claude Code y Cowork. Contiene conectores «verificados» y de «comunidad»; la verificación **no es una auditoría de seguridad**. Se accede en claude.ai/customize/connectors (usuario) y Organization settings > Connectors (dueños de Team/Enterprise). Fuente: https://claude.com/docs/connectors/directory.md (oficial).

| Nombre | Qué hace | Cómo se conecta | Oficial | Pago | Fuente |
|---|---|---|---|---|---|
| Directorio de conectores | Catálogo único; Claude puede sugerir conectores en el chat | claude.ai > Customize > Connectors; Claude Code usa el mismo catálogo | Oficial (Anthropic) | Incluido; cada servicio tiene su propio plan | https://claude.com/docs/connectors/directory.md |
| Conectores personalizados (custom) | Añadir cualquier servidor MCP remoto por URL; Anthropic no los verifica | Settings > Connectors > Add custom connector; disponibles en Free (límite 1), Pro, Max, Team, Enterprise | Oficial (función) | Según plan | https://support.claude.com/en/articles/11176164 |
| ElevenLabs (versión directorio) | Voz: gestionar agentes de voz; versión restringida (voz, transcripción, agentes) | Directorio de conectores | Oficial | Créditos de ElevenLabs | https://claude.com/connectors ; https://elevenlabs.io/docs/eleven-api/resources/mcp-server.md |
| Canva | Buscar, crear, autorrellenar y exportar diseños | Directorio | Oficial | Depende del plan de Canva (sin verificar el mínimo, hay fuentes que se contradicen) | https://claude.com/connectors ; https://www.canva.com/help/connect-claude-to-canva/ (la página dio 403; datos vía búsqueda) |
| Notion | Buscar y actualizar el espacio de trabajo | Directorio; Claude Code con URL | Oficial | Funciona en todos los planes; algunas funciones solo Business/Enterprise | https://claude.com/connectors ; https://developers.notion.com/docs/get-started-with-mcp.md |
| Figma | Diagramas y contexto de diseño | Directorio | Oficial | Sin verificar | https://claude.com/connectors |
| Microsoft 365 | SharePoint, OneDrive, Outlook, Teams | Directorio (admin) | Oficial | Requiere licencia M365 (sin verificar el detalle) | https://claude.com/connectors |
| Granola | Bloc de notas con IA para reuniones; consultar notas y transcripciones | Directorio | Oficial | Sin verificar | https://claude.com/connectors |
| Zoom for Claude | Buscar, resumir y actuar sobre reuniones de Zoom | Directorio | Oficial | Sin verificar | https://claude.com/connectors |
| Zoho People | Datos de empleados y RR. HH. | Directorio | Oficial | Sin verificar | https://claude.com/connectors |
| Slack, Gmail, Google Drive, Google Calendar, Atlassian, Asana, HubSpot, monday.com, Box | Productividad y comunicación empresarial | Directorio | Oficial | Según plan de cada servicio | https://claude.com/connectors |
| Make y Zapier | Automatización (ver sección 3) | Directorio | Oficial | Ver sección 3 | https://help.make.com/make-now-a-built-in-connector-on-anthropic-claude.md ; https://docs.zapier.com/mcp/setup/claude |

Conectores de IA en el directorio confirmados: **ElevenLabs** (voz), **Granola** (notas con IA), **Canva** (diseño), **Gamma** (según la propia Gamma, es «conector nativo» de Claude: https://developers.gamma.app/docs/gamma-mcp-server ; no apareció en la captura de 27 entradas, así que su presencia en el directorio se apoya solo en Gamma, sin verificar en el directorio). No aparecieron en la captura: Perplexity, Hugging Face, Replicate, Runway (se conectan como conector personalizado, sección 2).

## 2. Servidores MCP de empresas de IA

| Nombre | Qué hace | Cómo se conecta | Oficial | Pago | Fuente |
|---|---|---|---|---|---|
| ElevenLabs (servidor remoto completo) | Voz, transcripción, efectos, música, imágenes y vídeo; crear y probar agentes de voz | Conector personalizado con `https://api.elevenlabs.io/v1/mcp` (OAuth, eliges workspace). Claude Code: no confirmado en esa página | Oficial | Consume créditos del workspace; hay nivel gratuito (10k créditos/mes según el repositorio) | https://elevenlabs.io/docs/eleven-api/resources/mcp-server.md |
| ElevenLabs (servidor local `elevenlabs-mcp`) | Lo mismo en local con clave API | Claude Desktop (`uvx elevenlabs-mcp`). **Repositorio archivado/obsoleto**: se recomienda el remoto | Oficial (obsoleto) | Créditos | https://github.com/elevenlabs/elevenlabs-mcp |
| Perplexity | Búsqueda web, extracción de URL, respuesta, investigación profunda con citas, razonamiento (`perplexity_search`, `_context`, `_ask`, `_research`, `_reason`) | Claude Code: `claude mcp add --transport http perplexity https://api.perplexity.ai/mcp`; claude.ai/Desktop: conector personalizado con esa URL, «Sign in now» | Oficial | **Sí**: se factura a precio de API a la organización elegida (hay que ser admin de una organización de API que pueda pagar) | https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server.md |
| Hugging Face | Buscar modelos, datasets, Spaces y papers; documentación; Jobs y sandboxes; herramientas de Spaces Gradio con MCP | Página `huggingface.co/settings/mcp` genera la configuración por cliente (Claude Desktop, Claude Code); servidor `https://huggingface.co/mcp`. Paso exacto en claude.ai: sin verificar | Oficial | Servidor sin coste anunciado en la página; Jobs/Spaces pueden tener coste (sin verificar) | https://huggingface.co/docs/hub/agents-mcp.md |
| Gamma | Crear presentaciones, documentos, webs y posts; editar, exportar a PDF/PPTX/PNG; leer comentarios y analítica | Conector nativo de Claude (según Gamma); URL del servidor `https://mcp.gamma.app/mcp` (OAuth) | Oficial | Todos los planes de Gamma; generar/editar consume créditos (los créditos se cargan al workspace de quien conecta) | https://developers.gamma.app/docs/gamma-mcp-server |
| Replicate | Ejecutar y buscar modelos (imagen, audio, vídeo…), predicciones | Servidor remoto `mcp.replicate.com`; claude.ai solo funciona con el remoto; requiere token de API. Pasos exactos para Claude: sin verificar | Oficial | Pago por uso (página de MCP no da precios; sin verificar) | https://replicate.com/docs/reference/mcp.md |
| Runway | Generar vídeo/imagen | Conector personalizado `https://mcp.runwayml.com/mcp` con cuenta de Runway; también repositorio `runwayml/runway-api-mcp-server` con clave de API | Oficial (según blog y búsqueda; la página de ayuda dio 403) | Cuenta/plan de Runway; el blog dice que cuenta contra el plan (sin verificar) | https://runwayml.com/news/mcp ; https://github.com/runwayml/runway-api-mcp-server |
| Canva | Diseños con IA | Directorio o MCP manual en Desktop | Oficial | Sin verificar el mínimo exacto | https://www.canva.dev/docs/connect/canva-mcp-server-setup |
| Notion | Buscar, crear páginas, consultar bases (`notion-search`, `notion-create-pages`, `notion-update-page`…) | `https://mcp.notion.com/mcp` (OAuth); Claude Code: `claude mcp add --transport http notion https://mcp.notion.com/mcp`. El endpoint SSE se retira el 23-02-2027 | Oficial | Todos los planes; búsqueda en fuentes conectadas solo Business/Enterprise con Notion AI | https://developers.notion.com/docs/get-started-with-mcp.md |
| Figma | Diseño a código, diagramas, FigJam | Directorio de Claude | Oficial | Sin verificar | https://claude.com/connectors |
| Stability AI | Imagen (generar, editar, ampliar) | Servidor de terceros `mcp-server-stability-ai` (clave API de Stability) | **No oficial**: su README dice que no está afiliado. No se encontró servidor oficial | Clave API de pago | https://cdn.jsdelivr.net/gh/tadasant/mcp-server-stability-ai@main/README.md |
| Zapier, Make, n8n | Plataformas de automatización | Ver sección 3 | Oficial | Ver sección 3 | Sección 3 |

## 3. Plataformas de automatización con IA

| Nombre | Qué hace | Cómo se conecta | Oficial | Pago | Fuente |
|---|---|---|---|---|---|
| Zapier MCP | Claude ejecuta acciones en apps de Zapier (10.000+ apps según la documentación) | Pedir en el chat «conectar Zapier», tarjeta Connect, copiar el prompt de arranque y Allow; vale para chat, Desktop y Cowork (Cowork exige plan de pago). En Team/Enterprise un Owner debe habilitarlo | Oficial | Usa tu plan de Zapier: cada llamada correcta gasta **2 tareas** | https://docs.zapier.com/mcp/setup/claude ; https://docs.zapier.com/mcp/overview/usage.md |
| Make MCP | Claude lanza escenarios de Make y los elige según la petición | Conector integrado: Settings > Connectors > Browse connectors > Make > OAuth y elegir organización. Claude Code: plugin de Make; Desktop: token MCP | Oficial | Requisitos de plan: no indicados en la página (sin verificar) | https://help.make.com/make-now-a-built-in-connector-on-anthropic-claude.md ; https://developers.make.com/mcp-server/make-mcp-server |
| n8n: nodo Anthropic | Operaciones: Message a Model, Analyze Document, Analyze Image, gestión de archivos, generar/mejorar/plantillar prompts | Credenciales de Anthropic (clave de API), o «Gateway credits» en n8n Cloud | Oficial (n8n) | Coste de API de Anthropic (o créditos de n8n Cloud) | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-langchain.anthropic/ |
| n8n: MCP Server Trigger / MCP Client (Tool) | n8n expone sus flujos como herramientas MCP a Claude, o usa herramientas MCP dentro de un agente | MCP Trigger (SSE/HTTP streamable) como URL en conector personalizado; el cliente soporta Bearer, cabeceras y OAuth2 | Oficial (n8n) | n8n Cloud de pago o autoalojado (sin verificar los precios) | https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger/ ; https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcpClient |
| Power Automate: conector «Anthropic (Independent Publisher)» | Acción «Create a message» (modelo, prompt, sistema, pensamiento extendido) | Clave de API de Anthropic; **Premium**; no disponible en GCC/GCC High/China/DoD; límite 100 llamadas/60 s | **No oficial de Anthropic**: lo publica un editor independiente (Hitachi Solutions) en el catálogo de Microsoft | Licencia Premium + API de Anthropic | https://learn.microsoft.com/en-us/connectors/anthropicip/ |
| Copilot Studio / Microsoft 365 Copilot: modelos Claude | Elegir modelos de Anthropic en agentes | Activar en el centro de administración de M365 | Oficial (Microsoft) | Según licencia (sin verificar) | https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/anthropic-joins-the-multi-model-lineup-in-microsoft-copilot-studio . Importante: los modelos de Anthropic se alojan fuera de Microsoft y quedan **fuera del EU Data Boundary** (https://learn.microsoft.com/copilot/microsoft-365/connect-to-ai-subprocessor) |
| Power Automate con MCP | Una página de Microsoft Learn dice que Power Automate no soporta servidores MCP «hoy»; Copilot Studio sí vía conectores personalizados | — | Sin verificar el estado actual (la página no tiene fecha) | — | https://learn.microsoft.com/en-us/connectors/microsoftlearndocsmcpserver |

## 4. Flujos reales para consultor / analista de RR. HH.

Todos con datos ficticios en la formación. Marcado: **O** = piezas oficiales; **C** = ejemplo de la comunidad (idea del curso, no un caso publicado).

| # | Flujo | Piezas | Oficial / comunidad | Cómo se conecta | Pago | Fuente |
|---|---|---|---|---|---|---|
| 1 | Investigar normativa o mercado salarial con búsqueda, resumir con Claude y montar presentación | Perplexity + Claude + Gamma | Piezas oficiales; la combinación es un ejemplo del curso (C) | Perplexity y Gamma como conectores (sección 2) | Créditos API de Perplexity y de Gamma | https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server.md ; https://developers.gamma.app/docs/gamma-mcp-server |
| 2 | Transcribir una entrevista o focus group (audio) y analizar temas y sentimiento | ElevenLabs (transcripción) + Claude | Piezas oficiales; combinación C | Conector ElevenLabs (directorio) | Créditos ElevenLabs | https://elevenlabs.io/docs/eleven-api/resources/mcp-server.md |
| 3 | Resumir reuniones de comité y extraer acciones al gestor de proyectos | Granola o Zoom + Claude + Asana/Notion | Piezas oficiales; combinación C | Conectores del directorio | Según plan de cada servicio | https://claude.com/connectors |
| 4 | Informe de people analytics: Claude analiza un CSV y produce un informe visual para dirección | Claude + Canva o Gamma | Piezas oficiales; combinación C | Conectores | Créditos/plan | https://www.canva.com/help/connect-claude-to-canva/ |
| 5 | Automatizar un aviso: llega un formulario → Claude clasifica → se crea tarea y se notifica en Slack | Zapier o Make + Claude | Piezas oficiales; el diseño es C | Zapier MCP o Make (sección 3) | Tareas de Zapier (2 por llamada) o plan de Make | https://docs.zapier.com/mcp/overview/usage.md |
| 6 | Flujo gobernado dentro de M365: Power Automate llama a Claude para clasificar tickets de RR. HH. | Power Automate + conector Anthropic (independiente) | Conector **no oficial de Anthropic**; combinación C | Clave API en conexión Premium | Premium + API | https://learn.microsoft.com/en-us/connectors/anthropicip/ |
| 7 | Prototipar con modelos abiertos: buscar en Hugging Face un modelo de clasificación de texto y probarlo con una Space | Hugging Face + Claude | Pieza oficial; combinación C | Servidor MCP de HF | Sin verificar | https://huggingface.co/docs/hub/agents-mcp.md |
| 8 | Contenido de formación: guion con Claude → locución con ElevenLabs → vídeo corto con Runway | Claude + ElevenLabs + Runway | Piezas oficiales; combinación C | Conectores personalizados | Créditos de ambos | https://runwayml.com/news/mcp ; https://elevenlabs.io/docs/eleven-api/resources/mcp-server.md |

Nota: ningún flujo anterior está publicado como caso oficial; son ejercicios propuestos. No se buscaron casos reales documentados de empresas.

## 5. Riesgos y gobierno

| Tema | Qué hay que saber | Oficial | Fuente |
|---|---|---|---|
| Datos a terceros | Cada servicio conectado procesa los datos en su propia infraestructura y bajo sus términos, posiblemente fuera de EE. UU.; la configuración de inferencia de Anthropic no cambia eso | Oficial (Anthropic) | https://support.claude.com/en/articles/11176164 |
| Conectores personalizados | Anthropic no los verifica; «solo conéctate a servidores de organizaciones de confianza»; se acceden desde la nube de Anthropic (el servidor debe ser público) | Oficial | https://support.claude.com/en/articles/11176164 |
| Permisos | Claude hereda los permisos del usuario en el servicio; las restricciones solo reducen acceso. Admins: Always allow / Always ask / Blocked por herramienta; el usuario no puede saltarlo | Oficial | https://support.claude.com/en/articles/11176164 |
| Aprobaciones de la empresa | En Team/Enterprise un Owner habilita el conector y cada miembro se autentica. Los miembros de Team ven un botón «Request». Peticiones activadas por defecto en Team, desactivadas en Enterprise | Oficial | https://claude.com/docs/connectors/directory.md ; https://support.claude.com/en/articles/11176164 |
| Roles Enterprise | Permisos de conector por rol; ojo: al activarlos, los roles existentes quedaron con «Always allow» en todos los conectores; los nuevos, «Needs approval». Recomendado: leer permitido, escribir/borrar con aprobación | Oficial (resumen vía búsqueda; sin leer la página completa) | https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans |
| Compartir chats | Admins pueden desactivar «Share chats that use connectors»; subir/descargar archivos por conectores está desactivado hasta que un Owner lo active | Oficial | https://support.claude.com/en/articles/11176164 |
| Coste | Cada conector cobra aparte: Perplexity a precio de API; Gamma, ElevenLabs y Runway con créditos; Zapier 2 tareas por llamada; Power Automate exige licencia Premium. Evitar reintentos mientras corre una generación (cada uno cobra) | Oficial (cada proveedor) | Fuentes de las secciones 2 y 3 |
| Residencia de datos (UE) | Modelos de Anthropic en Copilot Studio/Power Platform: fuera del EU Data Boundary según Microsoft. ElevenLabs tiene URLs regionales para entornos aislados | Oficial | https://learn.microsoft.com/copilot/microsoft-365/connect-to-ai-subprocessor ; https://elevenlabs.io/docs/eleven-api/resources/mcp-server.md |
| Inyección de instrucciones (prompt injection) | La página de ayuda de Anthropic consultada no trata el tema. Riesgo conocido: un documento/web/correo leído por un conector puede traer instrucciones ocultas; mitigar con herramientas de solo lectura y aprobación humana en escrituras | Sin verificar en fuente oficial (criterio propio) | — |
| Datos de personas | Para RR. HH.: nada de datos personales reales a conectores de terceros sin DPA y aprobación de privacidad (criterio profesional; la norma concreta, RGPD, no se ha buscado en esta investigación) | Sin verificar | — |

## Propuesta de índice del bloque (de lo sencillo a lo avanzado)

1. Qué es un conector (MCP) y el directorio: conectar Drive/Gmail/Notion y usarlos en un chat.
2. Presentaciones y diseño con IA: Claude + Gamma y Canva (flujos 1 y 4).
3. Investigar con fuentes: Perplexity como conector y verificación de citas (flujo 1).
4. Voz y audio: ElevenLabs para transcribir y analizar entrevistas (flujos 2 y 8).
5. Reuniones y tareas: Granola/Zoom + Asana/Notion (flujo 3).
6. Automatizar: Zapier, Make y n8n con Claude (flujo 5) y el caso Power Automate (flujo 6).
7. Gobierno y riesgos: permisos, coste, privacidad, aprobaciones de la empresa y conectores personalizados (sección 5); cierre con Hugging Face/Replicate como «laboratorio» opcional (flujo 7).

## Pendiente de verificar antes de escribir las lecciones
- Pasos actuales en claude.ai para Hugging Face y Replicate; precios de Hugging Face, Replicate, Runway.
- Si Gamma figura en el directorio de Claude (solo lo afirma Gamma).
- Plan mínimo de Canva, Figma, Granola, Zoom, Zoho People y Microsoft 365 para su conector.
- Estado actual de MCP en Power Automate.
- Páginas que dieron 403 (Canva ayuda, Runway ayuda): datos tomados de resultados de búsqueda.
