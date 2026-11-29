# Fuentes consultadas

## Pilar 01 · Día Cero y Estructura (consultado 2026-11-15)
- Documentación oficial "How Claude remembers your project": https://code.claude.com/docs/en/memory
  - Niveles de CLAUDE.md: organización (managed policy), usuario (`~/.claude/CLAUDE.md`), proyecto (`./CLAUDE.md` o `./.claude/CLAUDE.md`), local (`./CLAUDE.local.md`, fuera de git).
  - Se cargan todos y se **suman** (no se sustituyen); el más cercano a la carpeta de trabajo se lee el último.
  - CLAUDE.md de subcarpetas: se cargan bajo demanda, cuando Claude toca un archivo de esa subcarpeta.
  - Recomendación: menos de 200 líneas por archivo; instrucciones concretas y verificables.
  - Es contexto, no una obligación técnica: para bloquear acciones se usan hooks o `permissions.deny`.
  - `/init` genera un CLAUDE.md inicial analizando el proyecto; `/memory` permite ver y editar memorias.
  - `.claude/rules/*.md`: reglas por tema; con `paths:` en el frontmatter solo se cargan al tocar esos archivos.
  - Importar otros archivos: `@ruta/al/archivo`.

## Decisiones de arquitecto (consultado 2026-11-15)
- Skills y comandos: https://code.claude.com/docs/en/skills
  - `.claude/commands/<n>.md` sigue funcionando; las skills (`.claude/skills/<n>/SKILL.md`) son el formato amplio. Mismo nombre → gana la skill.
  - `$ARGUMENTS` (y `$0`, `$1`…), `disable-model-invocation: true` (solo el usuario lo lanza), `user-invocable: false` (solo Claude), `allowed-tools`, `context: fork`.
- Subagentes: https://code.claude.com/docs/en/sub-agents
  - `.claude/agents/` (proyecto) o `~/.claude/agents/` (usuario). Contexto propio; devuelven solo un resumen.
  - Guía oficial: conversación principal para iterar; subagente para trabajo aislado con salida extensa o restricciones de herramientas; skill para flujos reutilizables dentro del contexto principal.
- Permisos: https://code.claude.com/docs/en/permissions
  - Orden de evaluación: deny → ask → allow. Un allow no abre excepciones en un deny. Deny de cualquier nivel gana.
  - Modos: default (Manual), acceptEdits, plan, auto, dontAsk, bypassPermissions.
  - Managed settings por encima de todo; los hooks bloqueantes actúan antes de las reglas.

## Lección 04 · Comandos personalizados (consultado 2026-11-17)
- https://code.claude.com/docs/en/skills
  - Ubicación: `.claude/skills/<nombre>/SKILL.md` (proyecto), `~/.claude/skills/` (personal), plugins (`/plugin:skill`). `.claude/commands/<n>.md` sigue funcionando; mismo nombre → gana la skill.
  - Quién lo lanza: por defecto tú y Claude; `disable-model-invocation: true` → solo tú (su descripción no se carga en contexto), pensado para flujos con efectos como `/deploy`; `user-invocable: false` → solo Claude (conocimiento de fondo).
  - `description`: Claude la usa para decidir cuándo aplicarla; poner primero el caso de uso (límite 1.536 caracteres junto a `when_to_use`).
  - `argument-hint`: pista que se muestra al autocompletar. `$ARGUMENTS`, `$0`, `$1`…
  - Archivos de apoyo en la carpeta de la skill; SKILL.md por debajo de 500 líneas. Contexto dinámico con !`comando`.

## Lección 04 · Crear tu primera skill (consultado 2026-11-17)
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
  - Carga por capas (progressive disclosure): nivel 1 metadatos (name + description) siempre, ~100 tokens por skill; nivel 2 cuerpo de SKILL.md al activarse, menos de 5k tokens; nivel 3 archivos de apoyo solo al leerse; los scripts se ejecutan y solo su salida entra en contexto.
  - `description` debe decir qué hace y cuándo usarla (máx. 1.024 caracteres). `name`: máx. 64, minúsculas, números y guiones; sin "anthropic" ni "claude".
  - Seguridad: usar solo skills de fuentes de confianza y auditarlas como si se instalara software.
  - Claude Code: `~/.claude/skills/` (personal) o `.claude/skills/` (proyecto); también por plugins.

## Recorrido de skills: buscar, auditar y usar en agentes (consultado 2026-11-17)
- https://code.claude.com/docs/en/sub-agents
  - Campo `skills:` de un subagente: inyecta el contenido COMPLETO de cada skill al arrancar (hasta 32). Sin él, el subagente puede descubrir e invocar skills bajo demanda con la herramienta Skill. Para impedirlo: quitar `Skill` de `tools` o ponerlo en `disallowedTools`.
  - Los subagentes no heredan las skills ya invocadas en la conversación principal. No se puede precargar una skill con `disable-model-invocation: true`.
  - `context: fork` en una skill es lo inverso: la skill se ejecuta dentro del agente indicado.
- https://code.claude.com/docs/en/discover-plugins
  - Buscar: `/plugin` (pestaña Discover), marketplace oficial `claude-plugins-official`, claude.com/marketplace, `/plugin marketplace add owner/repo` para otros.
  - Antes de instalar, el panel muestra "Will install" (comandos, agentes, skills, hooks, servidores MCP) y, en el marketplace oficial, el coste de contexto ("Every turn" y "When invoked").
  - Ámbitos: usuario, proyecto (equipo) o local. `claude plugin details <nombre>` muestra los tokens que añade siempre.
  - Un plugin puede ejecutar hooks y servidores MCP: leer el panel antes de instalar. Auto-actualización activada solo en marketplaces oficiales.

## Bloque de skills: encontrar, auditar, acotar y probar (consultado 2026-11-17)
- https://code.claude.com/docs/en/plugins/anthropic-marketplaces
  - Oficial `claude-plugins-official` (repo anthropics/claude-plugins-official; Anthropic + socios; se añade solo). Comunidad `claude-community` (anthropics/claude-plugins-community; terceros que lo enviaron a Anthropic; se añade a mano). Temáticos: anthropics/skills, knowledge-work-plugins. Terceros: Anthropic no los revisa. Web: claude.com/marketplace (instalaciones, sello "Anthropic verified").
- https://code.claude.com/docs/en/plugins/security
  - "A plugin can execute arbitrary code on your machine with your user privileges." Hooks, monitores, mods y servidores MCP/LSP se ejecutan fuera del sandbox; las reglas de permisos cubren las llamadas de Claude, no el código que el plugin ejecuta solo. Skills, comandos y agentes entran como instrucciones. Auto-update puede cambiar los archivos revisados.
  - Revisión en 4 pasos: 1) `claude plugin marketplace list` (origen); 2) ficha en `/plugin` ("Will install"); 3) leer `hooks/hooks.json`, `.mcp.json` y `bin/`; 4) `claude plugin details` (inventario). Niveles: oficial, comunidad (casi todo fijado a un commit), terceros.
  - "A marketplace's name tells you who publishes the catalog, not what each plugin in it does".
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
  - Concisión ("Claude is already very smart"); grados de libertad alto/medio/bajo (puente estrecho vs campo abierto); nombres en gerundio o acción, evitar `helper`, `utils`, `data`; descripción en tercera persona con qué + cuándo; referencias a un nivel de profundidad; SKILL.md < 500 líneas; scripts para operaciones deterministas.
  - Evaluaciones primero: detectar fallos sin skill, 3 escenarios, medir línea base, instrucciones mínimas, iterar. Estructura: skills, query, files, expected_behavior. Probar con Haiku, Sonnet y Opus. Método Claude A (diseña) / Claude B (usa).
- Medición real en el equipo del alumno (`claude plugin details`, 2026-11-17): equity-research ~1.483 tokens fijos (initiating-coverage 783 líneas, ~11,7k al usarse; hooks.json vacío); market-researcher ~839 fijos (comps-analysis ~11,4k); frontend-design ~80. idea-generation y sector-overview duplicadas con descripción idéntica en ambos plugins.

## Equipar a tus agentes con skills (consultado 2026-11-17)
- https://code.claude.com/docs/en/sub-agents (ver sección anterior): `skills:` precarga el contenido completo (hasta 32); sin él, invocación bajo demanda con la herramienta Skill; quitar `Skill` de `tools` o ponerlo en `disallowedTools` impide usar skills; no se precargan skills con `disable-model-invocation: true`; los subagentes no heredan las skills de la conversación; `context: fork` en una skill es el mecanismo inverso.
- Caso real: agente `market-researcher` (plugin market-researcher 0.1.1): nombra 5 skills en su cuerpo sin campo `skills:` (bajo demanda); su `tools` (Read, Write, Edit, mcp__capiq__*, mcp__factset__*) no incluye `Skill` → según la documentación no podría invocarlas (pendiente de comprobar en uso real). Depende de MCP de CapIQ y FactSet. Buenas prácticas visibles: descripción con exclusión ("not for single-name coverage updates"), contenido de terceros tratado como no fiable, citar cada cifra, paradas para revisión humana, sin distribución.

## Pilar 05 · Fundamentos: agentes y subagentes (consultado 2026-11-17)
- https://code.claude.com/docs/en/how-claude-code-works
  - Bucle agéntico en tres fases que se mezclan: reunir contexto, actuar y verificar; se repite hasta terminar. Lo mueven el modelo (razona) y las herramientas (actúan); Claude Code es el "agentic harness" que las aporta y gestiona el contexto.
  - Cinco categorías de herramientas: archivos, búsqueda, ejecución, web e inteligencia de código; además, herramientas de orquestación (subagentes, preguntar al usuario).
  - El usuario forma parte del bucle: Esc detiene; escribir una corrección la deja en cola y Claude la lee tras la herramienta en curso. Esc dos veces vuelve a un punto anterior (checkpoints de archivos; las acciones remotas no se pueden deshacer).
  - Al llenarse el contexto, Claude compacta y pueden perderse instrucciones del principio. Consejo oficial: "Delegate, don't dictate".
- https://code.claude.com/docs/en/sub-agents
  - Subagentes de serie: Explore (solo lectura, búsqueda en el código), Plan (solo lectura, modo plan), general-purpose (todas las herramientas), claude-code-guide (Haiku, preguntas sobre Claude Code).
  - Al arrancar recibe: su propio system prompt, el mensaje de encargo que escribe Claude, CLAUDE.md, estado de git y skills precargadas (Explore y Plan sin CLAUDE.md). No ve la conversación, ni las skills ya invocadas, ni los archivos leídos. Devuelve solo un resumen. Excepción: fork (hereda la conversación).
  - Delegación por la descripción ("use proactively"), por lenguaje natural, @-mención o `claude --agent`. Anidación hasta 3 niveles; hasta 20 subagentes simultáneos por defecto; en segundo plano con Ctrl+B. `/agents` en versiones recientes solo recuerda cómo crearlos.
  - Los subagentes consumen su propio uso: muchos en paralelo con resultados grandes suman.

## Pilar 05 · Subagente, skill o MCP: cómo decidir (consultado 2026-11-17)
- https://code.claude.com/docs/en/features-overview ("Extend Claude Code")
  - Resumen oficial: "CLAUDE.md handles always-on context, skills handle on-demand knowledge and workflows, MCP handles external connections, subagents handle isolation, and hooks handle automation."
  - Tabla de qué es y cuándo usar: CLAUDE.md (reglas "haz siempre X"), skill (contenido reutilizable, flujos repetibles), subagente (aislamiento, paralelo, trabajadores especializados), MCP (datos o acciones externas), hook (automatización que debe ocurrir en cada evento), plugin (empaquetar y distribuir).
  - Señales para añadir cada pieza ("Build your setup over time"): error repetido dos veces → CLAUDE.md; mismo procedimiento pegado por tercera vez → skill; copiar datos de una pestaña que Claude no ve → MCP; tarea lateral que inunda la conversación → subagente; algo que debe pasar siempre sin pedirlo → hook; otro repositorio necesita lo mismo → plugin.
  - Comparativas: skill vs subagente (contenido reutilizable vs trabajador aislado; se combinan con `skills:` y `context: fork`); MCP vs skill (conexión vs saber usarla); hook vs skill (determinista, coste cero, "Put guardrails in hooks" vs instrucciones que Claude interpreta).
  - Coste de contexto: CLAUDE.md en cada petición; skills bajo (descripciones) hasta usarse; MCP bajo hasta usar una herramienta (búsqueda de herramientas activada por defecto); subagentes aislados; hooks cero salvo que devuelvan salida.
  - Combinaciones: skill + MCP, skill + subagente, CLAUDE.md + skills, hook + MCP. Para trabajos que superan unos pocos subagentes: dynamic workflows.

## Hook verificar-js (consultado 2026-11-17)
- https://code.claude.com/docs/en/hooks
  - Estructura: hooks → evento → { matcher, hooks: [{ type: "command", command, timeout }] }. Matcher con solo letras y `|` = nombres exactos de herramienta (`Edit|Write`).
  - Entrada por stdin: JSON con session_id, cwd, hook_event_name, tool_name, tool_input (file_path en Edit/Write).
  - PostToolUse: código 0 = éxito (Claude no ve stderr); código 2 = Claude ve stderr (la herramienta ya se ejecutó, no se bloquea); otros = aviso solo al usuario.
  - `CLAUDE_PROJECT_DIR` = raíz del proyecto. En Windows los comandos se ejecutan con Git Bash (o PowerShell si no hay Git Bash). Tiempo máximo por defecto: 600 s. `/hooks` es un visor de solo lectura; los cambios en settings se detectan solos.

## Pilar 06 · Hooks: reglas que se cumplen siempre (consultado 2026-11-17)
- https://code.claude.com/docs/en/hooks-guide
  - "Hooks are user-defined shell commands... deterministic control: certain actions always happen rather than relying on the LLM to choose to run them."
  - Eventos (unos 30): SessionStart, UserPromptSubmit, PreToolUse (puede bloquear), PermissionRequest, PostToolUse, PostToolUseFailure, Notification, SubagentStart/Stop, Stop, PreCompact/PostCompact, ConfigChange, FileChanged, SessionEnd, etc.
  - Bloquear: exit 2 con motivo en stderr, o exit 0 con JSON `hookSpecificOutput.permissionDecision: "deny"` y `permissionDecisionReason`. Un "deny" de PreToolUse se cumple en todos los modos de permisos, incluido bypassPermissions.
  - Otros códigos (ni 0 ni 2): la acción sigue en la mayoría de eventos, salvo hooks con `onFailure: "block"`.
  - Ejemplo oficial: proteger .env, package-lock.json y .git/ con un PreToolUse que normaliza las barras de Windows y sale con 2.
  - SessionStart con matcher "compact" para reinyectar normas tras compactar.
  - Tipos: command, http, mcp_tool, prompt (un modelo decide con {"ok": true/false}), agent (experimental).
  - Ubicaciones: ~/.claude/settings.json, .claude/settings.json, .claude/settings.local.json, políticas gestionadas, plugin hooks/hooks.json, frontmatter de skills y subagentes. `disableAllHooks` los desactiva.
  - Límites: solo se comunican por stdout, stderr y código de salida; PostToolUse no puede deshacer; tiempos máximos por tipo (command 10 min, prompt 30 s, agent 60 s).

## Pilar 06 · Permisos en proyectos complejos (consultado 2026-11-17)
- https://code.claude.com/docs/en/permissions
  - "Permission rules are enforced by Claude Code, not by the model." CLAUDE.md da forma a lo que Claude intenta, no a lo que se le permite.
  - allow / ask / deny; orden deny → ask → allow; gana la primera coincidencia y la especificidad no cambia el orden; un allow no abre excepciones en un deny. `Bash` a secas en deny quita la herramienta del contexto.
  - Sintaxis: `Bash(npm run *)`, `Read(./.env)`, `WebFetch(domain:x)`, `mcp__servidor__*`. El `*` va tras el subcomando (`Bash(git log *)` y no `Bash(git *)`); `Bash(ls *)` no casa con `lsof`, `Bash(ls*)` sí. Comandos compuestos (&&, ||, ;, |): para permitir sin preguntar, cada parte debe estar permitida; deny y ask se aplican si coincide cualquier parte.
  - Límite: una regla de Bash no es una frontera de seguridad: `Bash(git push *)` no para `git -C . push`; `Bash(rm *)` no para `/bin/rm` ni `bash -c 'rm …'`. Para eso: sandbox o hook PreToolUse.
  - Read deny también bloquea Edit y Write sobre esa ruta. Rutas: `/x` relativa al origen de la regla, `//` absoluta, `~/` home; en Windows se normalizan a `/c/...`.
  - Precedencia: políticas gestionadas por encima de todo; un deny en cualquier nivel no se puede revocar desde otro.
  - Las reglas allow de `.claude/settings.json` solo se aplican tras aceptar la confianza del espacio de trabajo; deny y ask no la necesitan. La confianza se guarda por la raíz del repositorio git.
  - Modos: default (Manual), acceptEdits, plan, auto, dontAsk, bypassPermissions. Shift+Tab los alterna.
- Hallazgo en el equipo del alumno: el repositorio git tiene su raíz en C:\Users\Usuario (toda la carpeta de usuario), no en el proyecto.

## Pilar 06 · Memoria a corto y largo plazo, /rules y .cursorrules (consultado 2026-11-18)
- https://code.claude.com/docs/en/memory
  - Dos sistemas: CLAUDE.md (lo escribes tú) y memoria automática (la escribe Claude). Ambos son contexto, no configuración obligatoria; para bloquear, hook PreToolUse.
  - Ubicaciones: política gestionada (Windows `C:\Program Files\ClaudeCode\CLAUDE.md`), `~/.claude/CLAUDE.md`, `./CLAUDE.md` o `./.claude/CLAUDE.md`, `./CLAUDE.local.md` (al .gitignore). Se concatenan, no se sustituyen; si se contradicen, Claude puede elegir cualquiera.
  - CLAUDE.md de subcarpetas: se cargan al leer/editar un archivo de esa carpeta. Imports `@ruta`, hasta 4 saltos; no ahorran contexto. Comentarios HTML de bloque se eliminan antes de inyectar.
  - Objetivo: menos de 200 líneas por CLAUDE.md; se omite un archivo de más de 4 MiB. `/context all` (Memory files), `/memory`, `/doctor prompt-audit` (v2.1.283+).
  - `.claude/rules/*.md`: sin `paths` se cargan al empezar; con `paths:` (globs) al usar Read/Write/Edit sobre un archivo que coincide. `paths` es el único campo del frontmatter. `~/.claude/rules/` para reglas personales.
  - AGENTS.md: Claude Code lo lee solo si no hay CLAUDE.md/CLAUDE.local.md; con ambos, solo CLAUDE.md (configurable en /config, "Project instructions"). Alternativa: CLAUDE.md que importa `@AGENTS.md`.
  - Memoria automática: `~/.claude/projects/<proyecto>/memory/`, `<proyecto>` derivado del repositorio git (comparten carpeta todos los worktrees y subcarpetas). MEMORY.md: se cargan las primeras 200 líneas o 25 KB; notas de tema bajo demanda. Tipos: user, feedback, project, reference. Local a la máquina. `autoMemoryEnabled`, `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`, `autoMemoryDirectory`.
  - `claudeMdExcludes` para repositorios grandes; la política gestionada no se puede excluir.
- https://code.claude.com/docs/en/context-window ("What survives compaction")
  - Tras /compact: CLAUDE.md de la raíz, reglas sin paths y memoria automática se reinyectan desde disco; reglas con paths y CLAUDE.md anidados se resumen y se recargan bajo demanda; se releen hasta 5 archivos recientes; cuerpos de skills invocadas reinyectados (5.000 tokens por skill, 25.000 en total).
  - Cifras del simulador: ilustrativas, basadas en el ejemplo de esa página (MEMORY.md 680, ~/.claude/CLAUDE.md 320, CLAUDE.md 1.800, regla 380, resumen 1.725).
- https://cursor.com/docs/context/rules
  - Reglas en `.cursor/rules/*.mdc` (un .md ahí se ignora); frontmatter `description`, `globs`, `alwaysApply`; tipos Always Apply, Apply Intelligently, Apply to Specific Files, Apply Manually. AGENTS.md en raíz y subcarpetas. `.cursorrules`: formato antiguo de un único archivo (la página actual no lo menciona).
- Hallazgo en el equipo del alumno: con la raíz git en C:\Users\Usuario, todos los proyectos compartían una memoria automática (8 notas). Tras `git init` en APP_IA, se copiaron sus 3 notas a la nueva carpeta de memoria del proyecto.

## Pilar 06 · Sandbox y datos sensibles (consultado 2026-11-18)
- https://code.claude.com/docs/en/sandboxing
  - Frontera aplicada por el sistema operativo alrededor de los comandos Bash, PowerShell y Monitor y sus procesos hijos. Basado en `@anthropic-ai/sandbox-runtime`. Desactivado por defecto.
  - Soporte: macOS (Seatbelt), Linux y WSL2 (bubblewrap + socat). **Windows nativo: los comandos se ejecutan sin sandbox**; usar WSL2.
  - Archivos: escribe solo en la carpeta de trabajo, una temporal y las añadidas; lee casi todo (incluidas ~/.ssh y ~/.aws/credentials). Rutas protegidas (.claude, .mcp.json, .bashrc) no escribibles. `filesystem.denyRead`, `allowWrite`, `denyWrite`, `allowRead`.
  - Red: proxy local que comprueba el nombre de dominio contra `network.allowedDomains` (empieza vacía). Dominio no listado: pregunta en modo Manual, se rechaza en dontAsk. `deniedDomains`, `strictAllowlist`. No inspecciona TLS por defecto.
  - Activación: `/sandbox` o `sandbox.enabled: true`. `failIfUnavailable`, `allowUnsandboxedCommands: false` (cierra el reintento con `dangerouslyDisableSandbox`), `excludedCommands`.
  - Modos: aprobación automática (deny/ask siguen aplicándose) o permisos normales.
  - Fuera del sandbox: Read, Edit, Write, WebFetch, WebSearch (los rigen los permisos; denyRead no frena Read y allowedDomains no limita WebFetch), hooks, MCP locales, línea de estado, comandos con `!`, excludedCommands.
  - Limitaciones: dominios amplios como github.com permiten exfiltrar (domain fronting); sockets Unix (docker.sock); escritura en $PATH o .bashrc; se necesitan los dos muros (archivos y red). Para todo el proceso: contenedor, dev container o VM.
- Hallazgo en el equipo del alumno: Windows 11 nativo → la academia trabaja sin sandbox; capas activas: permisos, hook y git.

## v2 · Lección piloto "CLAUDE.md y el prompt inicial" (consultado 2026-11-18)
- https://code.claude.com/docs/en/sub-agents ("What loads at startup")
  - Un subagente propio recibe: su prompt (cuerpo del .md o campo `prompt`), el encargo que escribe Claude, toda la jerarquía de CLAUDE.md (salvo `omitClaudeMd: true`, v2.1.271+), git status y las skills del campo `skills` completas.
  - No recibe: la conversación (salvo fork), la memoria automática ni el estilo de salida. Explore y Plan arrancan sin CLAUDE.md.
  - Recomendación oficial: si una regla debe llegar al subagente, repetirla en el encargo.
- Claude Academy / Anthropic Academy (anthropic.skilljar.com): itinerarios AI Fluency, Claude Code 101 / in Action, skills, subagentes, API y MCP. Referencia para el temario v2.

## Pilar 02 · Economía de la IA (consultado 2026-11-18)
- Referencia oficial de la API de Claude (skill claude-api, tabla de modelos en caché a 2026-11-03), precios por millón de tokens:
  - Haiku 5.5 `claude-haiku-5-5`: $0,10 / $0,50 (peticiones hasta 100K tokens; por encima $0,50 / $2,50).
  - Sonnet 5.5 `claude-sonnet-5-5`: $2 / $10; lectura de caché $0,10.
  - Opus 5.5 `claude-opus-5-5`: $4 / $20; lectura de caché $0,20; effort por defecto "medium".
  - Fable 5.2 `claude-fable-5-2`: $8 / $40; lectura de caché $0,20.
  - Todos con 1M de contexto. Escritura en caché ~1,25× (5 min) o 2× (1 h). Batch API: −50 % sobre todos los tokens, se suma a la caché.
- Conteo de tokens: endpoint `POST /v1/messages/count_tokens` (`client.messages.count_tokens`), específico por modelo. No usar tokenizadores de otros proveedores (infracuentan, sobre todo fuera del inglés).
- Guía oficial de optimización de costes: medir coste por tarea terminada; probar el modelo más capaz a menor effort antes de montar cascadas de modelos.
- https://code.claude.com/docs/en/context-window: /context, /clear entre tareas, /compact con foco, delegar lecturas grandes a subagentes; qué sobrevive a la compactación.
- Todas las cifras de los simuladores (contexto y embudo) son ilustrativas y están marcadas como tales en las lecciones.

## Pilar 03 · Prompt Engineering (consultado 2026-11-18)
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
  - Claro y directo; "brillante pero nuevo empleado"; prueba del compañero con poco contexto. Dar contexto y el porqué ("Claude can generalize from the explanation").
  - Ejemplos: relevantes, diversos, en <example>/<examples>; 3-5 para mejores resultados.
  - XML: etiquetas descriptivas y consistentes (<instructions>, <context>, <input>), anidadas cuando hay jerarquía.
  - Rol: una frase en el system prompt enfoca el comportamiento.
  - Contexto largo (20k+): datos arriba, consulta al final (hasta un 30 % mejor en pruebas); documentos con <document>/<source>; anclar en citas.
- Guía oficial de auditoría de prompts (skill claude-api, shared/prompt-audit.md): lenguaje de presión (CRITICAL/MUST) innecesario; "think step by step" y secciones de razonamiento obligatorias → pensamiento adaptativo + effort; prefill y "solo JSON" → salidas estructuradas (output_config.format); coreografía paso a paso en tareas de criterio y listas de prohibiciones degradan; ejemplos variados frente a un único "ejemplo perfecto"; aritmética en código.
- Referencia oficial de la API: effort low/medium/high/xhigh/max (Opus 5.5 por defecto medium); salidas estructuradas con output_config.format y client.messages.parse; prefill devuelve 400 en los modelos actuales.
- https://code.claude.com/docs/en/memory: `/doctor prompt-audit [ruta]` audita CLAUDE.md, reglas, skills y prompts (v2.1.283+), sin cambiar nada hasta que se pide.

## Pilar 04 v2 · MCP y plugins (consultado 2026-11-18)
- https://code.claude.com/docs/en/mcp
  - `claude mcp add --transport http <nombre> <url>`; stdio: `claude mcp add [opciones] <nombre> -- <comando> [args]` (el `--` separa las opciones de Claude del comando del servidor). `--env` admite varios `KEY=value`.
  - Ámbitos: local (por defecto, `~/.claude.json`, solo tú en este proyecto), project (`.mcp.json` en la raíz, se comparte por git; Claude Code pide aprobación antes de usarlos; `claude mcp reset-project-choices`), user (`~/.claude.json`, todos tus proyectos). Precedencia local → project → user → plugin → conectores de claude.ai.
  - `/mcp` (estado y autenticación), `claude mcp list|get|remove`. "Verify you trust each server before connecting it. Servers that fetch external content can expose you to prompt injection risk."
  - Salida: aviso a partir de 10.000 tokens; máximo por defecto 25.000 (`MAX_MCP_OUTPUT_TOKENS`); resultados de texto de más de 50.000 caracteres se guardan en archivo.
  - Tool search activado por defecto: solo nombres de herramientas e instrucciones del servidor al arrancar; definiciones bajo demanda (`ENABLE_TOOL_SEARCH`). Nombre completo `mcp__<servidor>__<herramienta>` (máx. 128 caracteres). Anotación `readOnlyHint`.
- SDK oficial de MCP para Python v2 (py.sdk.modelcontextprotocol.io): `pip install "mcp[cli]"`, Python 3.11+; `from mcp.server import MCPServer`, `@mcp.tool()`, `mcp.run()` sin argumentos = stdio. v2 tiene cambios incompatibles con v1 (fijar `mcp>=1.28,<2` si no se migra). Registro en Claude Code del ejemplo oficial: `claude mcp add <nombre> -- uv run --with "mcp[cli]" mcp run /ruta/server.py`.
- https://code.claude.com/docs/en/plugins y /plugins/create
  - Plugin = carpeta con `.claude-plugin/plugin.json` (solo el manifiesto va ahí) y en la raíz `skills/`, `agents/`, `hooks/hooks.json`, `.mcp.json`. `name` obligatorio, sin espacios, prefijo de skills y agentes (`/mi-plugin:skill`).
  - "Keep that standalone setup while it serves one project or only you. Make a plugin when you want to share the setup with teammates, install it in several projects, or publish versioned releases."
  - `claude plugin validate <ruta>`, `claude --plugin-dir ./plugin`, `/reload-plugins`, `claude plugin list`, `claude plugin details`, `claude plugin eval`. Un plugin activo añade en cada turno el nombre y la descripción de sus skills y agentes invocables por Claude.
- https://code.claude.com/docs/en/plugins/create-marketplace
  - `.claude-plugin/marketplace.json` con `name`, `owner`, `plugins` [{ `name`, `source` ("./plugins/x" relativo a la raíz del marketplace) }]. Puede ser privado. `claude plugin marketplace add <owner>/<repo>`, `claude plugin install <plugin>@<marketplace>`. El nombre del plugin debe coincidir en marketplace.json y plugin.json.
- https://code.claude.com/docs/en/skills: `allowed-tools` (cadena separada por espacios o comas, o lista YAML) permite esas herramientas sin preguntar durante el turno que invoca la skill; no restringe las demás. `description` + `when_to_use` se cortan a 1.536 caracteres en el listado. `/skills` lista las skills; `/skill-doctor` muestra coste y uso.

## Pilar 05 · Orquestación (consultado 2026-11-20)
- https://code.claude.com/docs/en/sub-agents: archivos en `.claude/agents/` (proyecto), `~/.claude/agents/` (usuario), plugin y `--agents` (sesión); precedencia gestionada → `--agents` → proyecto → usuario → plugin. Campos: `name` y `description` obligatorios; `tools`, `disallowedTools`, `model` (sonnet/opus/haiku/fable/id/inherit), `permissionMode`, `maxTurns`, `skills` (precarga completa), `mcpServers`, `hooks`, `memory` (user/project/local), `background`, `effort`, `isolation: worktree`, `color`. El subagente recibe su prompt y el entorno, no el system prompt de Claude Code ni la conversación; carga CLAUDE.md (salvo Explore y Plan). Por defecto arranca en segundo plano. Anidamiento hasta 3 niveles; 20 subagentes simultáneos por defecto. Cuándo usarlos: salida voluminosa que no necesitas, restricciones de herramientas, trabajo autocontenido que devuelve un resumen.
- https://code.claude.com/docs/en/agent-teams: experimental (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`); los compañeros se hablan entre sí con lista de tareas compartida; más tokens que los subagentes; empezar con 3-5.
- https://code.claude.com/docs/en/worktrees: `claude --worktree <nombre>` / `-w` crea `.claude/worktrees/<nombre>/` en la rama `worktree-<nombre>`; necesita al menos un commit; añadir `.claude/worktrees/` al .gitignore; `.worktreeinclude` (sintaxis .gitignore) copia archivos ignorados como .env; al salir con cambios pregunta conservar o eliminar (`claude --worktree <nombre> --resume`); `worktree.baseRef` "fresh" (por defecto, rama principal del remoto) o "head"; subagentes con `isolation: worktree`, que se borra si no cambia nada.
- Anthropic, “Building effective agents” (anthropic.com/engineering, dic. 2024): flujos (caminos de código predefinidos) frente a agentes (el modelo dirige su proceso); patrones: encadenar, enrutar, paralelizar (secciones o votación), orquestador-trabajadores, evaluador-optimizador, agentes autónomos; empezar por lo más simple y añadir complejidad solo cuando haga falta.
- Anthropic, “How we built our multi-agent research system” (jun. 2025): los agentes usan unas 4× más tokens que un chat y los sistemas multiagente unas 15×; compensan en tareas valiosas y muy paralelizables, no cuando todos los agentes necesitan el mismo contexto; cada subagente necesita objetivo, formato de salida, guía de herramientas y límites claros.
- Reglamento (UE) 2024/1689 de IA, anexo III punto 4: sistemas de IA para contratación y selección, decisiones sobre condiciones laborales, promoción o despido, asignación de tareas y evaluación del rendimiento = alto riesgo. Art. 4: alfabetización en IA.

## Kit de formación · Claude para el equipo (consultado 2026-11-20)
- Proyectos: https://support.claude.com/en/articles/9517075-what-are-projects y /9519177: conocimiento compartido por los chats del proyecto; el contexto no pasa entre chats salvo por el conocimiento; instrucciones con "Set project instructions"; permisos "Can view" / "Can edit" en Team y Enterprise; cada proyecto con su memoria. RAG automático en planes de pago (hasta ~10×): /11473015.
- Personalización: https://support.claude.com/en/articles/10185728: instrucciones de perfil (cuenta, Ajustes › Your Claude), instrucciones de proyecto y estilos.
- Memoria: https://support.claude.com/en/articles/11817273: en Team y Enterprise los propietarios la activan para la organización (Organization settings › Capabilities); cada persona en Ajustes › Your Claude; incógnito no guarda. Los artículos se contradicen en detalles (por defecto, borrado): comprobar con IT.
- Importar memoria: https://support.claude.com/en/articles/12123587 y https://claude.com/import-memory: prompt en el otro asistente y pegar en Ajustes › Your Claude › Start import; experimental; solo memoria, no historial; se centra en lo laboral.
- Conector de Microsoft 365: https://support.claude.com/en/articles/12542951 y /12684923: lo añade un propietario (Organization settings › Connectors) y un administrador global de Microsoft Entra da el consentimiento; cada persona en Customize › Connectors; solo lectura por defecto; escritura con aprobación del administrador; no se puede limitar a sitios de SharePoint concretos (Sites.Selected no soportado).
- Skills: https://support.claude.com/en/articles/12512180 y /13119606: Customize › Skills › + › Create skill; necesitan ejecución de código; en Team y Enterprise los propietarios las publican para la organización y las personas pueden publicar con "Publish to org".
- Plugin de Recursos Humanos: https://claude.com/marketplace/plugins/human-resources y github.com/anthropics/knowledge-work-plugins (skills recruiting-pipeline, employee-handbook, compensation-benchmarking, org-planning, people-analytics, interview-prep).
- Claude Design: https://www.anthropic.com/news/claude-design-anthropic-labs y https://support.claude.com/en/articles/14604397 y /14604406: diseños, prototipos y presentaciones; sistema de diseño a partir de archivos de la empresa (también un PowerPoint); exporta a PPTX y PDF; en Enterprise desactivado por defecto.
- Claude para PowerPoint: https://claude.com/docs/office-agents/powerpoint: usa el patrón, diseños, fuentes y colores de la plantilla corporativa.
- Memoria de Copilot: https://support.microsoft.com/en-us/microsoft-365-copilot/manage-copilot-memory-in-microsoft-365-copilot: Configuración › Personalización › Recuerdos guardados (vista previa).
- Memoria (lectura completa 2026-11-21, /11817273): experiencia nueva = recuerdos por temas mientras conversas (la antigua: resumen cada 24 h, aún en algunas organizaciones Team/Enterprise). Guarda rol, proyectos, personas y lugares, preferencias. Temas sensibles solo con "Include sensitive topics in memory"; nunca: números de documentos de identidad, antecedentes penales, números de cuentas financieras, situación migratoria. Borrar un chat no borra sus recuerdos (experiencia nueva). Pausar (conserva) frente a restablecer (borra todo, también proyectos). Memoria desactivada por chat: "+" antes del primer mensaje; queda en el historial. Incógnito: sin historial ni memoria; en Team/Enterprise se conserva al menos 30 días y entra en exportaciones. Proyectos: memoria propia + la de cuenta, nunca la de otros proyectos; "Use account memory" para aislar. Búsqueda de chats: función aparte ("Search and reference chats"). Enterprise: el propietario activa/desactiva para todos (desactivar no borra; nadie la ve); los propietarios no ven la memoria de nadie; organizaciones creadas desde el 31-10-2026 empiezan con memoria activada, las anteriores no; registro de auditoría de los cambios del propietario.
- Personalización (/10185728): instrucciones de cuenta = "account-wide", con cuatro tipos sugeridos (enfoques, términos, escenarios, comunicación); no se documenta precedencia entre instrucciones, proyecto y memoria, ni (hoy) un selector de estilos en el chat.
- Importar memoria (/12123587): extrae recuerdos de un texto pegado; "See what Claude learned about you"; experimental; para verla literal: "Write out your memories of me verbatim, exactly as they appear in your memory."

## Pilar 00 · Claude a fondo (consultado 2026-11-21)
- Modelo, esfuerzo y razonamiento: https://support.claude.com/en/articles/10574485 (selector junto al botón de enviar; más esfuerzo = más tokens y antes al límite). Búsqueda web, razonamiento e investigación: /11095361 (investigación: muchas llamadas durante 1-3 minutos, necesita búsqueda web y gasta más). Límites: /11647753 (ventana de sesión que se renueva cada pocas horas y límite semanal en muchos planes).
- Chat y Cowork unificados: /16761823. Aplicado al campus el 2026-11-29 (lecciones 01.0, 01.6, 04.4 y menciones sueltas): una sola conversación; trabaja con archivos en un entorno aislado en la nube o, con Claude Desktop abierto, en las carpetas de confianza; permisos Auto (por defecto en Pro, Max, Ultra y Team), Manual (por defecto en Enterprise) y saltar aprobaciones. Team: activo por defecto el 1 de diciembre de 2026; la versión separada se retira el 1 de febrero de 2027 (/18342806).
- Conectores: /11176164 y /11175166 (personalizados con MCP remoto; en Enterprise los añaden propietarios o roles con permiso; advertencia de instrucciones ocultas en servidores maliciosos; solo servidores de confianza); permisos por rol /13930458.
- Skills: carga por capas (nombre y descripción al inicio, ~100 tokens por skill; instrucciones al activarse; archivos y scripts solo si hacen falta): platform.claude.com/docs/en/agents-and-tools/agent-skills/overview y claude.com/resources/articles/skills-explained. Skills integradas para crear archivos: /12111783.
- Archivos y artifacts: /12111783 (Excel, Word, PowerPoint, PDF con ejecución de código: "Create and edit files"), /17153992 (artifacts; plantillas Docs, Slides y Design).
- Claude para Excel (disponible en planes de pago, incluido Enterprise) y Outlook (fuentes contradictorias sobre si está en beta): claude.com/docs/office-agents/excel y /outlook; despliegue desde la consola de Microsoft 365; actividad no incluida en los registros de auditoría de Enterprise.
- Reglamento (UE) 2024/1689: art. 4 (alfabetización, desde 2-2-2025), art. 5.1.f (prohibido inferir emociones en el lugar de trabajo salvo motivos médicos o de seguridad), anexo III punto 4 (empleo, alto riesgo). Digital Omnibus: aprobado por el Parlamento (16-6-2026) y el Consejo (29-6-2026), DOUE 24-7-2026; alto riesgo del anexo III desde el 2-12-2027 (Orrick, Loyens & Loeff, Leaseurope).
