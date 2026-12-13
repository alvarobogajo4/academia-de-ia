// Tema 6.1 (módulo 15, id 15-01) · El mapa: skill, comando, subagente, hook, MCP y plugin — FORMATO v11 (docs/guia-redaccion.md § v11).
// Primer tema del Bloque 6 «Skills, plugins y MCP en la práctica» (docs/plan-estudios-v11.md). Caso práctico: la carpeta .claude de esta academia.
// No repite el tema de skills en Claude.ai (m03/skills.js): aquí se ve el MAPA de piezas de Claude Code y cuándo se elige cada una.
// Fuentes verificadas el 2026-12-13 (documentación oficial de Claude Code):
// - Vista general de extensiones (https://code.claude.com/docs/es/features-overview, también en inglés /en/): CLAUDE.md se carga en cada
//   sesión; las skills, bajo demanda; «MCP conecta a Claude con servicios externos; las skills amplían lo que Claude sabe»; un plugin agrupa
//   skills, hooks, subagentes y servidores MCP en una unidad instalable; «una instrucción en CLAUDE.md o en una skill es una petición, no una
//   garantía»; hook = «cuando la acción debe ocurrir siempre igual y no necesita que Claude piense»; CLAUDE.md, menos de 200 líneas.
// - Skills (https://code.claude.com/docs/en/skills): carpeta con SKILL.md; personal ~/.claude/skills, proyecto .claude/skills, plugin;
//   la descripción ayuda a Claude a decidir cuándo cargarla; el cuerpo solo se carga al usarla; se invoca con /nombre; «los comandos
//   personalizados se han fusionado con las skills» y .claude/commands sigue funcionando; disable-model-invocation: true = solo la lanza el usuario.
// - Subagentes (https://code.claude.com/docs/en/sub-agents): su propia ventana de contexto, su prompt y sus herramientas; .claude/agents/
//   o ~/.claude/agents/; solo name y description obligatorios; sin tools hereda todas; devuelve solo el resumen.
// - Hooks (https://code.claude.com/docs/en/hooks-guide): comandos definidos por el usuario que dan «control determinista»; eventos como
//   SessionStart, UserPromptSubmit, PreToolUse, PostToolUse y Stop; se configuran en settings.json; salir con código 2 bloquea (según el
//   evento, Claude recibe el motivo como información para corregir); /hooks los muestra.
// - MCP (https://code.claude.com/docs/en/mcp): estándar abierto para conectar herramientas y datos externos; claude mcp add; ámbitos local,
//   proyecto (.mcp.json) y usuario; «verifica que confías en cada servidor antes de conectarlo»; /mcp.
// - Plugins (https://code.claude.com/docs/en/plugins): carpeta de skills, agentes, hooks y servidores MCP que se instala como una unidad;
//   .claude-plugin/plugin.json; /plugin y marketplaces; «un plugin que instalas puede ejecutar código con tus privilegios de usuario».
// Datos ficticios en el caso de empresa. Sin nombres reales de personas, empresas ni sistemas internos.
// Sin vídeo en «Míralo hecho»: no se encontró ninguno con valor que compare todas las piezas (2026-12-13); se usa la página oficial en
// castellano y la carpeta real de la academia. PENDIENTE: vídeo con valor (castellano si es posible) cuando exista.
window.LECCIONES_V5['15-01'] = {
  id: '15-01', modulo: '15', orden: 1, formato: 11, etiqueta: '6.1', revisado: '2026-12-13T12:00:00Z',
  titulo: 'El mapa: skill, comando, subagente, hook, MCP y plugin',
  subtitulo: 'Qué hace cada pieza, cuándo se carga y cuál elegir, recorriendo la carpeta .claude de esta misma academia',
  minutos: 60,
  dominios: ['D2', 'D3'],
  portada: {
    podras: [
      'Decir qué pregunta responde cada pieza: CLAUDE.md, skill, comando, subagente, hook, MCP y plugin.',
      'Explicar cuándo se carga cada una y por qué eso ahorra memoria de trabajo (contexto).',
      'Distinguir una petición (CLAUDE.md, una skill) de una garantía (un hook, un permiso).',
      'Elegir la pieza adecuada para un problema nuevo y pedir a Claude un informe de la carpeta .claude de cualquier proyecto.',
    ],
    porque: 'Quien solo usa Claude Code repite las mismas instrucciones cada día. Quien conoce las piezas las convierte en reglas que se cumplen siempre, en tareas que se lanzan con una palabra y en ayudantes que trabajan aparte. Es la diferencia entre usar una herramienta y montar un sistema que otros pueden usar.',
    requisitos: ['Claude Code instalado (tema 5.1)', 'Haber hecho el tema 7.5 o saber abrir una sesión', 'Esta academia abierta en VS Code'],
    proyecto: 'Tu Copiloto de People Analytics tendrá sus propias piezas: reglas del equipo, una skill de informe mensual y un revisor de datos personales. Hoy aprendes a elegirlas.',
  },
  lecciones: [
    { id: 'mirar', mov: 'mirar', titulo: 'Míralo hecho', minutos: 10, pantallas: [
      { tipo: 'caso', titulo: 'Así lo explica Anthropic: una pieza para cada trabajo', clase: 'web',
        fuente: { nombre: 'Documentación de Claude Code · Vista general de las extensiones (en castellano)', url: 'https://code.claude.com/docs/es/features-overview', oficial: true },
        contexto: 'Es la página oficial que compara todas las piezas con las que se amplía Claude Code. Está en castellano. No hace falta leerla entera: ábrela, busca las tres cosas de abajo y vuelve.',
        mira: [
          'La tabla que dice cuándo se carga cada pieza: CLAUDE.md en todas las sesiones; las skills, solo cuando hacen falta.',
          'La frase que avisa de que una instrucción en CLAUDE.md o en una skill es una petición, no una garantía.',
          'Cómo describe el plugin: no hace nada nuevo, empaqueta las demás piezas para instalarlas de una vez.',
        ],
        aprende: [
          'Cada pieza responde a una pregunta distinta; elegir mal es la causa de casi todos los problemas.',
          'Lo que se carga siempre ocupa memoria siempre: por eso no todo va en CLAUDE.md.',
          'Si algo tiene que cumplirse sí o sí, no basta con pedirlo.',
        ],
        pruebalo: 'Busca en la página la frase «petición, no una garantía» y piensa en una regla de tu trabajo que no debería depender de que Claude se acuerde.' },
      { tipo: 'idea', titulo: 'Siete piezas, una pregunta cada una',
        texto: ['Ya conoces CLAUDE.md (tema 7.5). Las otras seis se entienden mejor si piensas en la pregunta que responde cada una.'],
        visual: { tipo: 'tarjetas', items: [
          ['CLAUDE.md', '¿Qué debe saber siempre? Reglas del proyecto. Se lee al empezar cada sesión.'],
          ['Skill', '¿Cómo se hace esta tarea? Instrucciones en una carpeta. Se carga solo cuando hace falta.'],
          ['Comando (/nombre)', '¿Cómo la lanzo yo? Escribes /nombre. Hoy los comandos son skills.'],
          ['Subagente (subagent)', '¿Quién lo hace aparte? Un ayudante con su propia memoria que devuelve un resumen.'],
          ['Hook', '¿Qué pasa siempre, sin que Claude decida? Un programa que salta en un momento fijo.'],
          ['MCP', '¿Con qué se conecta fuera? Un estándar para enchufar herramientas y datos externos.'],
          ['Plugin', '¿Cómo lo comparto? Un paquete con skills, subagentes, hooks y conexiones MCP.'],
        ] } },
      { tipo: 'pregunta', pieza: { tipo: 'elegir', p: 'Cada vez que pides un informe, repites las mismas instrucciones de formato (secciones, tono, gráficos). Solo las necesitas al hacer informes. ¿Dónde van?',
        o: [
          ['En una skill: se carga solo cuando haces un informe y la puedes lanzar con /informe.', true, 'Exacto: instrucciones de una tarea concreta, que se cargan cuando hacen falta.'],
          ['En CLAUDE.md, para que las lea siempre.', false, 'Funcionaría, pero ocuparían memoria en todas las sesiones, también en las que no haces informes.'],
          ['En un hook.', false, 'Un hook ejecuta un programa en un momento fijo; no sirve para explicar cómo se hace una tarea.'],
        ] } },
    ] },
    { id: 'dentro', mov: 'dentro', titulo: 'Por dentro', minutos: 12, pantallas: [
      { tipo: 'consola', titulo: 'Una sesión real en esta academia: qué pieza entra en cada momento', barra: 'Terminal de VS Code, carpeta de la academia', carpeta: 'campus/lecciones/', limite: 200000,
        intro: 'Esta escena reproduce cómo se escribió un tema de esta academia. Fíjate en la memoria de trabajo: cada pieza entra en un momento distinto y algunas casi no la tocan.',
        inicio: 'Seis pasos. Mira sobre todo el cuarto: el subagente escribe el tema entero, pero a tu conversación solo vuelve un resumen.',
        nodos: ['Arranca la sesión', 'Tu petición', 'Claude elige pieza', 'Trabaja el subagente', 'Salta el hook', 'Informe final'],
        pasos: [
          { nodo: 0, fichas: 3100, lineas: [['herr', 'Lee CLAUDE.md'], ['gris', '  reglas del proyecto: datos ficticios, ids fijos, verificar siempre'], ['herr', 'Lee .claude/settings.json'], ['gris', '  permisos: allow, ask, deny · 1 hook'], ['herr', 'Lee solo las descripciones de skills y subagentes'], ['gris', '  nuevo-modulo · redactor-tema']],
            que: 'Al arrancar, Claude lee CLAUDE.md y las reglas de permisos. De las skills y subagentes solo lee la descripción, unas líneas cada una.',
            experto: 'Por eso la descripción es lo más importante de una skill o un subagente: es lo único que Claude ve para decidir si la usa. En esta academia todas dicen «Úsalo cuando» y «NO para».' },
          { nodo: 1, fichas: 3500, lineas: [['tu', 'Redacta el tema 6.2 siguiendo la guía de redacción.']],
            que: 'Tu petición entra en la memoria, como siempre.',
            experto: 'No hace falta nombrar la pieza: si la descripción encaja, Claude la elige. Si quieres asegurarte, nómbrala: «usa el subagente redactor-tema».' },
          { nodo: 2, fichas: 3700, lineas: [['herr', 'Compara la petición con las descripciones'], ['gris', '  redactor-tema: «Úsalo cuando haya que escribir un tema nuevo»'], ['gris', '  nuevo-modulo: solo lo lanza el usuario → descartada'], ['ok', '  Elige: subagente redactor-tema']],
            que: 'Claude compara lo que pides con las descripciones. La skill nuevo-modulo ni se considera: está marcada para que solo la lances tú.',
            experto: 'Una skill con <code>disable-model-invocation: true</code> solo se ejecuta si escribes su /nombre. Se usa para tareas con efectos que no quieres que Claude decida por su cuenta.' },
          { nodo: 3, fichas: 4100, archivos: [['campus/lecciones/m15/tema-6-2.js', 'nuevo']], lineas: [['herr', 'Subagente redactor-tema (memoria propia)'], ['gris', '  lee la guía, escribe el tema, lo valida…'], ['gris', '  (unas 40.000 fichas en SU memoria, no en la tuya)'], ['ok', '  devuelve: «Tema escrito, validador sin avisos, 2 dudas»']],
            que: 'El subagente trabaja con su propia memoria de trabajo, sus herramientas y su modelo. Lee mucho y escribe mucho, pero a tu conversación solo vuelve el resumen.',
            experto: 'Ese es el motivo principal para usar un subagente: que una tarea lateral no llene tu conversación. Limita sus herramientas (tools) a las que necesita; si no pones ninguna, hereda todas.' },
          { nodo: 4, fichas: 4300, lineas: [['herr', 'Hook PostToolUse: node --check sobre el archivo editado'], ['aviso', '  error de sintaxis en la línea 212 → código de salida 2'], ['herr', 'Claude recibe el motivo y corrige'], ['ok', '  node --check: correcto']],
            que: 'Después de cada edición de un archivo .js, el hook comprueba la sintaxis. No lo decide Claude: salta siempre. Al salir con código 2, Claude recibe el error y lo arregla.',
            experto: 'Esto es una garantía, no una petición. «Comprueba siempre la sintaxis» escrito en CLAUDE.md podría olvidarse en una sesión larga; el hook no se olvida nunca.' },
          { nodo: 5, fichas: 4800, archivos: [['campus/lecciones/m15/tema-6-2.js', 'cambiado']], lineas: [['herr', 'Informe'], ['gris', '  Hecho: tema 6.2 escrito y validado.\n  El hook encontró y se corrigió 1 error de sintaxis.\n  Dudas para ti: 2 (vídeo y caso de empresa).'], ['gris', '  git commit → te pide permiso (regla «ask»)']],
            que: 'Claude te informa. Al guardar la versión, te pide permiso porque esa acción está en la lista «ask» de los permisos.',
            experto: 'Fíjate en la memoria: 4.800 fichas para un tema entero. Sin subagente, todo el trabajo de redacción habría quedado en tu conversación. Ningún servidor MCP ni plugin ha intervenido: no hacían falta.' },
        ] },
      { tipo: 'pregunta', pieza: { tipo: 'escenario', p: 'En el paso 4, el subagente usó unas 40.000 fichas, pero tu memoria de trabajo solo subió 400. ¿Por qué?',
        datos: [['Memoria del subagente', 'Unas 40.000 fichas'], ['Tu memoria', 'De 3.700 a 4.100'], ['Lo que volvió', 'Un resumen de tres líneas']],
        o: [
          ['Porque el subagente comprime el texto del tema.', false, 'No comprime nada: trabaja en otra memoria.'],
          ['Porque el subagente trabaja con su propia memoria de trabajo y a tu conversación solo devuelve el resumen.', true, 'Por eso se usa: las tareas laterales no llenan tu conversación.'],
          ['Porque las cifras de la consola son inventadas.', false, 'Son orientativas, pero el efecto es real y está en la documentación oficial.'],
        ],
        experto: 'Un experto delega a un subagente toda tarea que obliga a leer mucho para devolver poco: revisar un repositorio, buscar en documentos o redactar un borrador.' } },
      { tipo: 'idea', titulo: 'Petición o garantía',
        visual: { tipo: 'tabla', cab: ['Pieza', 'Qué es', 'Ejemplo en esta academia'], filas: [
          ['CLAUDE.md', 'Petición: Claude la lee y normalmente la cumple', '«Datos siempre ficticios»'],
          ['Skill o subagente', 'Petición: instrucciones de una tarea', '«Sigue la guía de redacción»'],
          ['Hook', 'Garantía: un programa que salta siempre', 'node --check tras cada edición de .js'],
          ['Permiso «deny»', 'Garantía: la acción se bloquea', 'No se puede leer el archivo .env'],
        ] },
        texto: [
          'La documentación oficial lo dice así: una instrucción en CLAUDE.md o en una skill es una petición, no una garantía. Casi siempre se cumple, pero en una sesión larga o confusa puede fallar.',
          'Regla práctica: lo que sería grave que fallara una sola vez (leer secretos, borrar carpetas, publicar datos) va en permisos o en un hook, no solo en texto.',
        ] },
      { tipo: 'pregunta', pieza: { tipo: 'elegir', p: 'Tu equipo exige que ninguna sesión lea nunca el archivo con las claves de acceso. ¿Qué pieza lo garantiza?',
        o: [
          ['Una línea en CLAUDE.md: «No leas el archivo de claves».', false, 'Es una petición: casi siempre se cumple, pero no está garantizado.'],
          ['Una skill que explique por qué no hay que leerlo.', false, 'También es una petición, y además solo se carga cuando Claude la elige.'],
          ['Una regla «deny» en los permisos de .claude/settings.json.', true, 'Bloquea la acción aunque Claude intente hacerla. Esta academia lo hace con el archivo .env.'],
        ] } },
    ] },
    { id: 'hazlo', mov: 'hazlo', titulo: 'Hazlo tú', minutos: 25, pantallas: [
      { tipo: 'taller', titulo: 'Recorre la carpeta .claude de esta academia',
        intro: 'Vas a abrir cada pieza real y a reconocer sus partes. Solo vas a mirar: no cambies nada. Marca cada paso al terminarlo.',
        pasos: [
          { hacer: 'Abre la academia en VS Code y localiza la carpeta <code>.claude</code>', detalle: 'Está en la raíz del proyecto. Si no la ves, el explorador puede estar ocultando las carpetas que empiezan por punto.',
            que: 'Una carpeta que empieza por punto suele ser configuración. Esta es la «sala de máquinas» de Claude Code para este proyecto: lo que hay aquí se aplica a cualquiera que trabaje en él.',
            experto: '<code>.claude</code> se guarda en git y viaja con el proyecto: así tus dos ordenadores y cualquier compañero tienen las mismas reglas. La excepción es <code>settings.local.json</code>, que es personal y no se sube.' },
          { hacer: 'Abre <code>.claude/settings.json</code> y localiza «allow», «ask», «deny» y «hooks»', detalle: 'Cuenta cuántas reglas hay en cada lista.',
            que: 'Son los permisos: qué hace Claude sin preguntar (allow), qué te pregunta antes (ask) y qué tiene prohibido (deny). Debajo, el bloque «hooks» registra el hook del proyecto.',
            experto: 'Las reglas se evalúan en este orden: deny, luego ask, luego allow. Gana la más estricta. Por eso un «deny» no se salta con un «allow».' },
          { hacer: 'Abre <code>.claude/hooks/verificar-js.js</code>', detalle: 'No hace falta entender cada línea: busca dónde ejecuta <code>node --check</code> y dónde sale con el código 2.',
            que: 'Es un programa normal. Claude Code lo lanza después de cada edición (evento PostToolUse). Si encuentra un error, sale con código 2 y Claude recibe el motivo.',
            experto: 'Un hook ejecuta código en tu ordenador con tus permisos. Por eso, en esta academia, editar los hooks está en la lista «ask»: cambiar una barrera requiere tu visto bueno.' },
          { hacer: 'Abre <code>.claude/agents/redactor-tema.md</code>', detalle: 'Mira la cabecera entre las dos líneas <code>---</code>: name, description, tools y model.',
            que: 'Es un subagente. La descripción dice cuándo usarlo y cuándo no; tools limita sus herramientas; model elige el modelo que usa.',
            experto: 'Solo name y description son obligatorios. Limitar tools es una medida de seguridad: este redactor no puede navegar por internet ni lanzar otros agentes, porque no lo necesita.' },
          { hacer: 'Abre <code>.claude/skills/nuevo-modulo/SKILL.md</code>', detalle: 'Busca la línea <code>disable-model-invocation: true</code>.',
            que: 'Es una skill: una carpeta con un SKILL.md. Su nombre se convierte en el comando <code>/nuevo-modulo</code>. Esa línea impide que Claude la lance por su cuenta.',
            experto: 'Antes había «comandos» en <code>.claude/commands</code>; hoy se han fusionado con las skills. Los antiguos siguen funcionando, pero lo nuevo se escribe como skill porque puede llevar archivos de apoyo.' },
          { hacer: 'En Claude Code, escribe <code>/hooks</code> y después <code>/mcp</code>', detalle: 'Sal de cada pantalla con Esc. No cambies nada.',
            que: '<code>/hooks</code> muestra los hooks que están activos; deberías ver el de PostToolUse. <code>/mcp</code> muestra los servidores MCP conectados: en esta academia, ninguno a nivel de proyecto.',
            experto: 'Que no haya MCP es una decisión: cada conexión externa es una puerta más. Se añade cuando aporta, y la documentación pide verificar que confías en cada servidor antes de conectarlo.' },
        ],
        problemas: [
          ['No ves la carpeta .claude', 'Comprueba que abriste la carpeta raíz de la academia, no una subcarpeta, y que el explorador muestra carpetas ocultas.'],
          ['/hooks no muestra el hook', 'Claude Code se abrió en otra carpeta. Ciérralo y ábrelo en la raíz del proyecto.'],
          ['Te dan ganas de cambiar un permiso', 'Hoy solo se mira. En esta academia, cambiar una barrera siempre se hace con explicación y visto bueno.'],
          ['No entiendes una línea de un archivo', 'Pregunta a Claude: «Explícame qué hace esta línea y qué pasaría si la quito», en modo plan.'],
        ],
        rubrica: [
          ['Reconocer piezas', 'Confundes skill, subagente y hook.', 'Dices qué es cada archivo de .claude.', 'Además, dices en qué momento actúa cada uno.'],
          ['Memoria de trabajo', 'No sabes qué se carga y cuándo.', 'Sabes que CLAUDE.md se carga siempre y las skills cuando hacen falta.', 'Explicas por qué un subagente ahorra memoria y cuándo compensa.'],
          ['Petición o garantía', 'Crees que lo escrito en CLAUDE.md se cumple siempre.', 'Distingues petición de garantía.', 'Para cada regla importante, eliges la pieza que la garantiza.'],
          ['Elegir pieza', 'Lo pones todo en CLAUDE.md.', 'Eliges bien en los casos del tema.', 'Eliges bien en un problema nuevo y explicas lo que descartas.'],
        ] },
      { tipo: 'prompt', titulo: 'Pedir el informe de la carpeta .claude de cualquier proyecto', donde: 'agente',
        situacion: 'Antes de trabajar en un proyecto ajeno (de un compañero o descargado de internet), quieres saber qué piezas tiene y qué riesgos tienen. El mismo encargo, en tres niveles.',
        resultados: {
          b: ['Lo que obtendrías: una lista de archivos', 'Claude te dice qué archivos hay, sin explicar qué hacen ni si hay algo de lo que preocuparse.'],
          p: ['Lo que obtendrías: un mapa claro', 'Una tabla con cada pieza, qué hace y cuándo actúa, en lenguaje sencillo. Con 5 piezas.'],
          e: ['Lo que obtendrías: un informe de riesgos', 'Además, sin tocar nada, con los riesgos señalados y cada afirmación comprobada en la documentación oficial.'],
        },
        piezas: [
          ['¿Qué hay en la carpeta .claude?', 'qué quieres saber de cada pieza, en qué formato y para qué lo necesitas. Claude te dará una lista.', '', 'b'],
          ['Voy a empezar a trabajar en este proyecto y necesito entender cómo está configurado Claude Code en él.', 'Decir para qué lo quieres cambia el nivel de detalle.', 'Te explica cosas que no necesitas.'],
          ['Lee CLAUDE.md, la carpeta .claude (settings.json, hooks, agents, skills, commands) y el archivo .mcp.json si existe.', 'Si no dices dónde mirar, puede quedarse en la superficie.', 'Se olvida del archivo de conexiones MCP.'],
          ['Hazme una tabla con: pieza, archivo, qué hace en una frase y cuándo actúa (siempre, cuando Claude la elige, cuando la lanzo yo o en un evento).', 'El «cuándo actúa» es lo que de verdad explica el sistema.', 'Recibes descripciones sin orden.'],
          ['Separa lo que es una petición (instrucciones de texto) de lo que es una garantía (permisos y hooks).', 'Sabrás qué reglas se cumplen siempre y cuáles dependen de Claude.', 'Confundes reglas fiables con recomendaciones.'],
          ['Escríbelo para alguien que empieza: sin jerga, o explicándola la primera vez.', 'El informe te sirve hoy y sirve para enseñárselo a otros.', 'Términos sin explicar.'],
          ['Solo lectura: no ejecutes ningún comando ni modifiques ningún archivo. Si necesitas ejecutar algo para entenderlo, pregúntame antes.', 'Un proyecto ajeno puede tener hooks que ejecutan código. Mirar no debe activar nada.', 'Podría ejecutar algo que no has revisado.', 'e'],
          ['Señala riesgos: permisos muy amplios, hooks que ejecutan comandos o se conectan a internet, servidores MCP de terceros y plugins.', 'Es la revisión que un profesional hace antes de confiar en un proyecto (tema 6.3).', 'Los riesgos pasan desapercibidos.', 'e'],
          ['Comprueba cada afirmación con la documentación oficial de Claude Code y cita la página. Si algo no lo puedes comprobar, dilo.', 'Las piezas cambian rápido; lo que Claude «recuerda» puede estar desfasado.', 'Te cuenta cómo funcionaba hace meses.', 'e'],
        ],
        descartado: [['Leer los archivos tú solo, sin ayuda', 'Se puede, y hoy lo has hecho; en un proyecto grande con decenas de archivos, el informe ahorra horas.'], ['Pedirle que «lo arregle» todo', 'Primero se entiende y después se decide; cambiar barreras sin entenderlas es como desactivar una alarma.']],
        verifica: ['La tabla incluye todas las piezas que viste en el taller.', 'Ningún archivo ha cambiado (git status sin cambios).', 'Cada afirmación lleva su página de la documentación.'] },
    ] },
    { id: 'empresa', mov: 'empresa', titulo: 'Llévalo a tu empresa', minutos: 10, pantallas: [
      { tipo: 'idea', titulo: 'Las piezas de tu Copiloto de People Analytics',
        texto: ['Imagina el proyecto con el que analizas datos de plantilla. Cada necesidad de tu equipo tiene su pieza. Todo con datos ficticios hasta que tu empresa apruebe qué se puede usar.'],
        visual: { tipo: 'tabla', cab: ['Necesidad del equipo', 'Pieza', 'Por qué esa'], filas: [
          ['«La rotación se calcula siempre igual»', 'CLAUDE.md', 'Se necesita en todas las sesiones y ocupa pocas líneas.'],
          ['Informe mensual de plantilla con su formato', 'Skill /informe-mensual', 'Solo hace falta ese día y se lanza con una palabra.'],
          ['Revisar que no salen datos personales', 'Subagente revisor', 'Lee mucho y devuelve poco: «correcto» o una lista de fallos.'],
          ['No leer nunca la carpeta de nóminas', 'Permiso «deny»', 'Tiene que cumplirse siempre: es una garantía.'],
          ['Leer las políticas del repositorio de documentos de tu empresa', 'MCP (si TI lo aprueba)', 'Es una conexión externa: se revisa antes de activarla.'],
          ['Que todo el equipo tenga lo mismo', 'Plugin interno', 'Se instala de una vez y se actualiza para todos.'],
        ] } },
      { tipo: 'oficina', titulo: '¿Y con un agente? El informe mensual, repartido',
        encargo: 'Encargo: preparar el informe mensual de plantilla con datos ficticios',
        jefe: { nombre: 'el agente principal', hace: 'lanza la skill, reparte y entrega' },
        equipo: [
          ['Calculador', 'calcula los indicadores con las definiciones de CLAUDE.md'],
          ['Redactor', 'escribe el informe con el formato de la skill'],
          ['Revisor', 'comprueba que no sale ningún dato personal'],
        ],
        carpeta: ['datos-ficticios/', 'informe/', 'revision.md'],
        pasos: [
          ['encargo', 'Escribes /informe-mensual', 'La skill aporta el formato; CLAUDE.md, las definiciones; los permisos, las barreras.'],
          ['reparte', 'El principal reparte', 'Cada subagente empieza con su memoria vacía y solo con lo suyo.'],
          ['trabajan', 'Cada uno en su mesa', 'Si alguno intenta leer la carpeta de nóminas, el permiso «deny» lo bloquea.'],
          ['informes', 'Vuelven los resúmenes', 'El revisor devuelve «correcto» o la lista de fallos.'],
          ['entrega', 'Tú revisas y apruebas', 'Una persona da el visto bueno antes de enviar nada a dirección.'],
        ] },
      { tipo: 'caso', titulo: 'Así empaqueta Anthropic sus propias skills', clase: 'repositorio',
        fuente: { nombre: 'GitHub · anthropics/skills', url: 'https://github.com/anthropics/skills', oficial: true },
        contexto: 'Es el repositorio público donde Anthropic publica skills de ejemplo, listas para usar o copiar. Es la mejor forma de ver cómo es una skill bien hecha.',
        mira: [
          'Abre cualquier carpeta de skill: siempre hay un SKILL.md y, a veces, scripts o archivos de apoyo.',
          'Lee la descripción de la cabecera: dice qué hace y cuándo usarla, en pocas líneas.',
          'Busca si el repositorio se puede instalar como plugin o marketplace: así se reparte a un equipo.',
        ],
        aprende: [
          'Tu skill de informe mensual seguirá la misma estructura (tema 6.4).',
          'Una skill con scripts ejecuta código: se revisa antes de instalarla (tema 6.3).',
          'Para tu equipo, un plugin interno es la forma de que todos tengan las mismas piezas.',
        ],
        pruebalo: 'Elige una skill del repositorio y escribe en una frase qué pregunta responde y cuándo se cargaría.' },
    ] },
  ],
  test: [
    { tipo: 'clasificar', p: 'Clasifica cada pieza según cuándo entra en la memoria de trabajo.', cajas: ['En todas las sesiones', 'Solo cuando hace falta'], items: [
      ['CLAUDE.md', 0, 'Se lee al empezar cada sesión.'],
      ['El cuerpo de una skill', 1, 'Al empezar solo se lee su descripción; el resto, al usarla.'],
      ['Las reglas de permisos', 0, 'Se aplican desde el principio de la sesión.'],
      ['El trabajo de un subagente', 1, 'Ocurre en su propia memoria, solo cuando se le encarga algo.'],
    ] },
    { tipo: 'elegir', p: '¿Qué es un plugin?', o: [
      ['Un tipo especial de skill más potente.', false, 'No: un plugin no hace nada propio.'],
      ['Un paquete que agrupa skills, subagentes, hooks y servidores MCP para instalarlos como una unidad.', true, 'Es la capa de empaquetado, según la documentación oficial.'],
      ['Una conexión con una herramienta externa.', false, 'Eso es MCP.'],
    ] },
    { tipo: 'escenario', p: 'Quieres que, después de cada edición de un archivo de datos, se ejecute siempre un script que comprueba que no hay columnas con datos personales.',
      datos: [['Cuándo', 'Después de cada edición'], ['Con qué frecuencia', 'Siempre, sin excepción'], ['Quién decide', 'Nadie: es automático']],
      o: [
        ['Un hook en el evento PostToolUse.', true, 'Debe ocurrir siempre igual y no necesita que Claude piense: es justo para lo que sirve un hook.'],
        ['Una línea en CLAUDE.md que lo pida.', false, 'Es una petición: en una sesión larga puede olvidarse.'],
        ['Un servidor MCP.', false, 'MCP conecta con herramientas externas; no se ejecuta solo después de cada edición.'],
      ],
      experto: 'Pregunta clave: ¿sería grave que fallara una sola vez? Si la respuesta es sí, no basta con pedirlo.' },
    { tipo: 'elegir', p: 'Tienes que revisar 30 documentos largos para sacar tres datos de cada uno. ¿Por qué conviene un subagente?', o: [
      ['Porque es más inteligente que Claude.', false, 'Puede usar el mismo modelo; la ventaja está en la memoria.'],
      ['Porque es más barato siempre.', false, 'No siempre: también consume fichas, solo que en su propia memoria.'],
      ['Porque lee los documentos en su propia memoria y a tu conversación solo devuelve los datos.', true, 'Así tu conversación no se llena con 30 documentos.'],
    ] },
    { tipo: 'detectar', p: '¿Qué línea de la cabecera de esta skill hará que Claude casi nunca la elija por su cuenta?', lineas: [
      '---',
      'name: informe-mensual',
      'description: Ayuda con cosas.',
      'allowed-tools: Read, Write',
      '---',
    ], fallo: 2, porque: 'Claude decide usar una skill leyendo su descripción. «Ayuda con cosas» no dice qué hace ni cuándo usarla.', arreglo: 'description: Prepara el informe mensual de plantilla con el formato del equipo. Úsala cuando pidan el informe mensual. NO para análisis puntuales.' },
    { tipo: 'elegir', p: '¿Qué pasa hoy con los antiguos comandos de <code>.claude/commands</code>?', o: [
      ['Se han fusionado con las skills: los antiguos siguen funcionando, pero lo nuevo se escribe como skill.', true, 'Así lo indica la documentación oficial.'],
      ['Han dejado de funcionar.', false, 'Siguen funcionando.'],
      ['Son lo mismo que los hooks.', false, 'Un comando lo lanzas tú; un hook salta solo en un evento.'],
    ] },
    { tipo: 'ordenar', p: 'Ordena lo que ocurre en una sesión en la que se usa un subagente.', pasos: [
      ['Claude lee CLAUDE.md y las descripciones', 'Al arrancar la sesión.'],
      ['Escribes tu petición', 'Entra en la memoria de trabajo.'],
      ['Claude elige el subagente por su descripción', 'Compara la petición con las descripciones.'],
      ['El subagente trabaja en su propia memoria', 'Lee y escribe aparte.'],
      ['Vuelve un resumen a tu conversación', 'Solo el resultado, no todo el trabajo.'],
    ] },
    { tipo: 'auditar', p: 'Un compañero te pasa su proyecto. Al revisar su carpeta .claude encuentras esto. ¿Qué dos cosas te preocupan?', lineas: [
      'CLAUDE.md: «Usa siempre las definiciones de rotación del equipo».',
      'settings.json, allow: Bash(*) — cualquier comando sin preguntar.',
      'agents/revisor.md: description, tools: Read, Grep.',
      '.mcp.json: un servidor de un repositorio desconocido que lee el correo.',
      'skills/informe/SKILL.md con su descripción.',
    ], fallos: [
      [1, 'Permite ejecutar cualquier comando sin preguntar: incluidos los que borran o envían datos.', 'Permitir solo los comandos concretos que hacen falta y dejar el resto en «ask».'],
      [3, 'Un servidor MCP de origen desconocido con acceso al correo es una puerta abierta a tus datos.', 'Quitarlo hasta revisarlo; la documentación pide verificar que confías en cada servidor.'],
    ] },
    { tipo: 'elegir', p: 'Tu equipo quiere que las cinco personas tengan exactamente las mismas skills, subagentes y hooks. ¿Qué haces?', o: [
      ['Que cada persona copie los archivos a mano.', false, 'Funciona una vez, pero cada actualización se desincroniza.'],
      ['Ponerlo todo en un CLAUDE.md muy largo.', false, 'Ocuparía memoria siempre y los hooks no pueden ir en texto.'],
      ['Empaquetarlos en un plugin interno y que todos lo instalen.', true, 'El plugin sirve para eso: instalar y actualizar un conjunto de piezas de una vez.'],
    ] },
    { tipo: 'escenario', p: 'Encuentras en internet un plugin que promete «automatizar todo tu RR. HH.». ¿Qué haces antes de instalarlo?',
      datos: [['Origen', 'Un repositorio sin historial'], ['Contiene', 'Skills, hooks y un servidor MCP'], ['Promesa', 'Muy amplia']],
      o: [
        ['Instalarlo: si está publicado, será seguro.', false, 'La documentación avisa de que un plugin puede ejecutar código con tus privilegios.'],
        ['Revisar qué hace cada pieza, sobre todo los hooks y el MCP, y no usarlo con datos reales sin aprobación de tu empresa.', true, 'Es la revisión del tema 6.3: mirar antes de confiar.'],
        ['Instalarlo y probarlo con datos reales para ver si funciona.', false, 'Con datos reales, el riesgo es justo el que quieres evitar.'],
      ],
      experto: 'Cuanto más amplia es la promesa, más permisos suele pedir. Desconfía de lo que «lo hace todo».' },
  ],
  profundizar: [
    { titulo: 'Vista general de las extensiones (en castellano)', url: 'https://code.claude.com/docs/es/features-overview', oficial: true, minutos: 15, busca: 'Las tablas de comparación entre piezas y la regla de mantener CLAUDE.md por debajo de 200 líneas.' },
    { titulo: 'Skills en Claude Code', url: 'https://code.claude.com/docs/en/skills', oficial: true, minutos: 15, busca: 'Dónde vive cada skill y qué campos admite su cabecera (lo usarás en el tema 6.4).' },
    { titulo: 'Subagentes', url: 'https://code.claude.com/docs/en/sub-agents', oficial: true, minutos: 15, busca: 'Qué campos son obligatorios y qué pasa si no limitas las herramientas.' },
    { titulo: 'Guía de hooks', url: 'https://code.claude.com/docs/en/hooks-guide', oficial: true, minutos: 15, busca: 'La lista de eventos y qué hace el código de salida 2 en cada uno (tema 6.8).' },
    { titulo: 'MCP en Claude Code', url: 'https://code.claude.com/docs/en/mcp', oficial: true, minutos: 15, busca: 'Los tres ámbitos (local, proyecto y usuario) y el aviso de seguridad.' },
    { titulo: 'Plugins', url: 'https://code.claude.com/docs/en/plugins', oficial: true, minutos: 10, busca: 'Qué lleva un plugin y por qué puede ejecutar código con tus privilegios.' },
  ],
  glosario: [
    ['Skill', 'Carpeta con un SKILL.md e instrucciones para una tarea; se carga cuando hace falta.'],
    ['Comando (/nombre)', 'La forma de lanzar una skill escribiendo su nombre; hoy los comandos son skills.'],
    ['Subagente (subagent)', 'Ayudante con su propia memoria de trabajo, herramientas y modelo; devuelve un resumen.'],
    ['Hook', 'Programa que Claude Code ejecuta siempre en un momento fijo (por ejemplo, tras cada edición).'],
    ['MCP (Model Context Protocol)', 'Estándar abierto para conectar Claude con herramientas y datos externos.'],
    ['Plugin', 'Paquete que agrupa skills, subagentes, hooks y servidores MCP para instalarlos de una vez.'],
    ['Petición o garantía', 'Lo escrito (CLAUDE.md, skills) es una petición; los permisos y los hooks, una garantía.'],
  ],
  repaso: [
    ['¿Qué pregunta responde una skill?', '¿Cómo se hace esta tarea? Se carga solo cuando hace falta.'],
    ['¿Por qué un subagente ahorra memoria?', 'Trabaja en su propia memoria y solo devuelve el resumen.'],
    ['¿Cuándo se usa un hook en vez de CLAUDE.md?', 'Cuando la acción debe ocurrir siempre igual y sería grave que fallara.'],
    ['¿Qué hace un plugin?', 'Empaqueta las demás piezas para instalarlas y compartirlas.'],
  ],
  fuentes: [
    'Claude Code · Vista general de las extensiones: https://code.claude.com/docs/es/features-overview (consultado el 2026-12-13)',
    'Claude Code · Skills: https://code.claude.com/docs/en/skills (2026-12-13)',
    'Claude Code · Subagentes: https://code.claude.com/docs/en/sub-agents (2026-12-13)',
    'Claude Code · Guía de hooks: https://code.claude.com/docs/en/hooks-guide (2026-12-13)',
    'Claude Code · MCP: https://code.claude.com/docs/en/mcp (2026-12-13)',
    'Claude Code · Plugins: https://code.claude.com/docs/en/plugins (2026-12-13)',
    'Caso práctico: la carpeta .claude de esta academia (settings.json, hooks/verificar-js.js, agents/redactor-tema.md, skills/nuevo-modulo).',
  ],
};
