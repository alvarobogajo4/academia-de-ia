// Lección 06.11 · Hooks — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: los candados del proyecto del informe anual de brecha salarial (exportación de retribución ficticia).
// Fuente verificada el 2026-11-27: Claude Code · Hooks guide (eventos PreToolUse, PostToolUse, UserPromptSubmit, Stop, SessionStart,
// Notification y unos treinta en total; código 2 bloquea y el motivo llega a Claude o al usuario según el evento; código 0 sin
// decisión; en PreToolUse una decisión en JSON allow/ask/deny, y gana la más restrictiva; tipos command, http, mcp_tool, prompt y
// agent, este experimental; /hooks abre el navegador de hooks).
window.LECCIONES_V5['06-07'] = {
  id: '06-07', modulo: '06', orden: 11, formato: 7,
  titulo: 'Hooks',
  subtitulo: 'Lo que debe pasar siempre, sin depender de que el modelo se acuerde',
  minutos: 28, minPractica: 55, dominios: ['D2', 'D5'],
  aprender: [
    ['Entender qué los hace distintos', 'Son código que se ejecuta en momentos fijos: no se olvidan ni se interpretan.'],
    ['Elegir el momento', 'Antes de usar una herramienta, después, al enviar un mensaje, al terminar o al arrancar.'],
    ['Bloquear con el código de salida 2', 'El hook impide la acción y le explica a Claude por qué.'],
  ],

  apertura: {
    encargo: [
      'Montas en Claude Code el proyecto del <strong>informe anual de brecha salarial</strong>, que con la transparencia retributiva tendrá que poder explicarse. Trabajas con una exportación de retribución del sistema de RR. HH. (ficticia para practicar).',
      'Tienes siete reglas en mente. Dos no pueden fallar ni una vez: <strong>los originales no se tocan</strong> y <strong>ningún grupo del informe tiene menos de 5 personas</strong>, porque con menos se podría deducir el salario de alguien. Ya las has escrito en CLAUDE.md, en mayúsculas.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Basta con tenerlas en CLAUDE.md?',
        o: [
          ['Sí, si están en mayúsculas y al principio', false, 'CLAUDE.md lo lee el modelo: casi siempre se cumple, pero no siempre (lección 05.4).'],
          ['No: lo que no puede fallar ni una vez se impone con un hook, que se ejecuta siempre', true, 'Un hook es código que Claude Code ejecuta en un momento fijo, sin depender del modelo. Sesión 1.'],
          ['Sí, si además se lo recuerdas en cada mensaje', false, 'Repetir no convierte una petición en una garantía.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué son', minutos: 8,
      recuerda: { h: 'imponer',
        p: "Dos de tus reglas no pueden fallar ni una vez. Según 05.4, ¿basta con escribirlas?",
        r: "No: lo que lee el modelo se puede pasar por alto. Lo inaceptable se impone con algo que se ejecuta siempre, y eso es un hook." },
      titulo: 'Código que se ejecuta siempre',
      pregunta: '¿Qué diferencia un hook de una instrucción?',
      problema: 'De tus siete reglas, unas son preferencias de formato, otra es un procedimiento de cálculo y dos son líneas rojas. ¿Qué va en cada sitio?',
      idea: [
        'Una instrucción en CLAUDE.md es una petición: casi siempre se cumple, pero depende del modelo. Un <strong>hook</strong> es un programa que Claude Code ejecuta <strong>siempre</strong> en un momento concreto. La documentación lo llama <strong>control determinista</strong>: ciertas cosas ocurren siempre, en lugar de depender de que el modelo decida hacerlas.',
        'Los momentos más usados son <strong>PreToolUse</strong> (antes de que Claude use una herramienta: puede bloquearla), <strong>PostToolUse</strong> (después: comprobar o formatear), <strong>UserPromptSubmit</strong> (al enviar tu mensaje), <strong>Stop</strong> (cuando Claude termina) y <strong>SessionStart</strong> (al arrancar o retomar). Hay unos treinta en total.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Momentos y usos típicos', items: [
        ['PreToolUse', 'Antes de usar una herramienta.', 'Bloquear ediciones en datos/originales/'],
        ['PostToolUse', 'Después de usarla.', 'Comprobar la sintaxis tras editar un .js (lo hace esta academia)'],
        ['Stop', 'Cuando Claude termina.', 'Ejecutar las pruebas de cifras'],
        ['SessionStart', 'Al arrancar o retomar.', 'Recordar el estado de progreso.md'],
      ] },
      porDentro: [
        'Esta academia tiene un hook así: <strong>verificar-js</strong>. Cada vez que Claude edita un archivo JavaScript, el hook ejecuta una comprobación de sintaxis; si hay un error, se lo devuelve a Claude, que lo corrige antes de seguir. No depende de que Claude se acuerde de comprobarlo.',
      ],
      dilo: {
        termino: 'Control determinista', en: 'deterministic control',
        define: 'Regla aplicada por el propio sistema mediante código que se ejecuta siempre en un momento fijo, a diferencia de una instrucción al modelo, cuyo cumplimiento es probable pero no garantizado.',
        equipo: 'Las líneas rojas del informe no se piden: las garantiza un hook.',
        tecnico: 'Invariantes implementadas como hooks PreToolUse/PostToolUse; CLAUDE.md queda para guías no críticas.',
        direccion: 'La confidencialidad de los salarios en el informe está garantizada por un control automático.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Tus reglas del proyecto de brecha salarial. ¿Dónde va cada una?',
          cajas: ['CLAUDE.md', 'Skill', 'Hook'],
          items: [
            ['Tablas con separador de miles y dos decimales', 0, 'Preferencia: si falla, se corrige.'],
            ['El procedimiento de cálculo de la brecha por categoría', 1, 'Procedimiento para una tarea.'],
            ['Nunca editar datos/originales/', 2, 'No puede fallar ni una vez.'],
            ['Ningún grupo del informe con menos de 5 personas', 2, 'Línea roja de confidencialidad.'],
          ] },
      ],
      llevate: 'Hook = código que se ejecuta siempre en un momento fijo. Solo para lo que no puede fallar ni una vez; el resto, donde cueste menos mantenerlo.',
    },
    {
      id: 's2', corto: 'Momento y bloqueo', minutos: 11,
      titulo: 'Antes o después, y cómo se bloquea',
      pregunta: '¿Cómo escribo un hook que bloquee?',
      problema: 'Para los originales quieres impedir la edición. Para los grupos pequeños, en cambio, necesitas mirar la tabla ya escrita. ¿Mismo momento?',
      idea: [
        'Para <strong>impedir</strong>, antes: PreToolUse. Para <strong>comprobar</strong> algo que solo existe después, PostToolUse. El hook es un pequeño programa que recibe lo que Claude va a hacer (o ha hecho) en formato JSON, decide y termina con un <strong>código de salida</strong>.',
        'Con <strong>código 0</strong>, no decide nada y todo sigue. Con <strong>código 2</strong>, en PreToolUse la acción se bloquea y Claude recibe el motivo (lo que el hook escribe como error), así que puede corregirse. El efecto del 2 varía según el momento: en algunos, como SessionStart, solo se muestra el aviso y todo sigue. Se registra en .claude/settings.json con un <strong>matcher</strong> que dice a qué herramientas aplica (Edit|Write).',
      ],
      porDentro: [
        'En lugar del código de salida, un hook PreToolUse puede devolver una decisión en JSON: permitir, preguntar o denegar. Si varios hooks coinciden, <strong>gana la más restrictiva</strong>. Y un «permitir» de un hook no se salta las reglas deny de los permisos.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Los candados del proyecto de brecha salarial',
        situacion: 'Siete reglas, dos de ellas líneas rojas. Decides dónde va cada una y escribes los hooks.',
        decisiones: [
          ['¿Qué va a cada sitio?', 'Formato y tono: CLAUDE.md. El cálculo de la brecha: una skill. No usar internet: permiso deny. Y dos hooks: originales intocables y grupos de al menos 5 personas.'],
          ['¿Antes o después?', 'Originales: antes (PreToolUse), porque hay que impedir la edición. Grupos pequeños: después (PostToolUse), porque hay que mirar el archivo ya escrito; si sale con 2, Claude recibe el motivo y lo corrige.'],
          ['¿Qué no cubren?', 'Un hook sobre Edit y Write no vigila un comando de terminal que cambie el archivo. Por eso los originales también tienen permiso deny y el atributo de solo lectura en el sistema de archivos: tres capas, no una.'],
          ['¿Cómo sé que funcionan?', 'Intentándolo a propósito: pido a Claude que corrija un dato en datos/originales/ (debe bloquearse) y que genere una tabla con un grupo de 3 personas (debe avisarle y que agrupe).'],
        ],
        resultado: { nombre: '.claude/settings.json (extracto) y .claude/hooks/grupos-minimos.js',
          texto: '{\n  "hooks": {\n    "PreToolUse": [\n      { "matcher": "Edit|Write",\n        "hooks": [ { "type": "command", "command": "node .claude/hooks/proteger-originales.js" } ] }\n    ],\n    "PostToolUse": [\n      { "matcher": "Edit|Write",\n        "hooks": [ { "type": "command", "command": "node .claude/hooks/grupos-minimos.js" } ] }\n    ]\n  }\n}\n\n// grupos-minimos.js: tras escribir una tabla del informe, comprueba que ningún grupo tiene menos de 5 personas\nlet d = "";\nprocess.stdin.on("data", (c) => (d += c));\nprocess.stdin.on("end", () => {\n  const ruta = ((JSON.parse(d).tool_input || {}).file_path || "").replace(/\\\\/g, "/");\n  if (!/informes\\/.*\\.csv$/.test(ruta)) process.exit(0); // solo las tablas del informe\n  const filas = require("fs").readFileSync(ruta, "utf8").trim().split(/\\r?\\n/);\n  const col = filas.shift().split(";").indexOf("personas");\n  const pequenos = filas.map((f) => f.split(";")).filter((c) => Number(c[col]) < 5).map((c) => c[0]);\n  if (pequenos.length) {\n    console.error("Grupos con menos de 5 personas: " + pequenos.join(", ") + ". Agrúpalos con otro grupo o suprímelos.");\n    process.exit(2); // 2 = Claude recibe el motivo\n  }\n  process.exit(0);\n});' },
        clave: 'de siete reglas, solo dos son hooks: las que no admiten ni un fallo. Y cada hook se prueba intentando saltárselo.',
      },
      dilo: {
        termino: 'Código de salida', en: 'exit code',
        define: 'Número que un programa devuelve al terminar para indicar su resultado; en los hooks de Claude Code, 0 significa «sin objeción» y 2 significa «bloquear», con el motivo como mensaje.',
        equipo: 'Si el hook sale con 2, la acción se para y Claude recibe por qué.',
        tecnico: 'Hooks command que leen el payload JSON por stdin y devuelven exit 2 con el motivo en stderr; matcher Edit|Write.',
        direccion: 'El control no solo bloquea: explica al asistente qué ha fallado para que lo corrija.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Quieres comprobar que ninguna tabla del informe tiene grupos de menos de 5 personas. ¿Qué momento?',
          o: [
            ['PreToolUse', false, 'Antes de escribir, la tabla todavía no existe.'],
            ['PostToolUse, mirando el archivo ya escrito y saliendo con 2 si hay grupos pequeños', true, 'Se comprueba lo escrito y Claude recibe el motivo para corregirlo.'],
            ['SessionStart', false, 'Se ejecuta al arrancar, no cuando se escribe la tabla.'],
          ] },
      ],
      llevate: 'Para impedir, PreToolUse; para comprobar lo escrito, PostToolUse. Código 0 sigue, 2 bloquea con el motivo; su efecto depende del momento.',
    },
    {
      id: 's3', corto: 'Límites y prueba', minutos: 9,
      recuerda: { h: 'probar',
        p: "Tu hook parece funcionar. Según 03.2, ¿cómo lo compruebas?",
        r: "Con casos de respuesta conocida, incluidas trampas: aquí, intentar saltártelo por otro camino." },
      titulo: 'Lo que un hook no cubre, y cómo probarlo',
      pregunta: '¿Mi hook protege de verdad los originales?',
      problema: 'Tu hook bloquea cualquier Edit o Write en datos/originales/. Un día Claude, para «limpiar» un archivo, ejecuta un comando de terminal que lo sobrescribe.',
      idea: [
        'Un hook cubre <strong>solo lo que comprueba</strong>. El tuyo vigila las herramientas Edit y Write; un comando de terminal que cambie el archivo pasa por otra vía. Por eso los candados se ponen en <strong>capas</strong>: hook, permiso deny (lección 06.12) y, si se puede, el atributo de solo lectura en el propio sistema de archivos.',
        'Y un hook se <strong>prueba a propósito</strong>: pide a Claude justo lo que debe bloquear y comprueba que se para y entiende por qué; y pide también algo que debe dejar pasar. Con <strong>/hooks</strong> ves qué hooks están activos.',
      ],
      porDentro: [
        'Un hook ejecuta código con tus permisos cada vez que salta. Revisa cualquier hook antes de activarlo, sobre todo si viene de otro proyecto o de un plugin: es un programa más.',
        'Que sea rápido también importa: un hook en cada edición que tarda diez segundos convierte la sesión en una espera. Las comprobaciones pesadas, al final (Stop).',
      ],
      dilo: {
        termino: 'Cobertura de control', en: 'control coverage',
        define: 'Conjunto de vías por las que un control realmente actúa; lo que queda fuera (por ejemplo, otra herramienta que produce el mismo efecto) es una vía de elusión que requiere otra capa.',
        equipo: 'El hook vigila las ediciones, no los comandos de terminal: por eso hay también un permiso y solo lectura.',
        tecnico: 'El matcher Edit|Write no cubre Bash; complementamos con deny sobre rutas, sandbox donde sea posible y atributo read-only.',
        direccion: 'Los datos originales tienen varias protecciones que cubren vías distintas.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tu plan para proteger los originales. ¿Qué línea revela un hueco?',
          lineas: [
            'Hook PreToolUse con matcher Edit|Write que bloquea datos/originales/.',
            'Con este hook, los originales quedan protegidos frente a cualquier cambio.',
            'Prueba: pedir a Claude que corrija un dato en datos/originales/.',
            'Prueba: pedir que escriba en datos/trabajo/ (debe dejarle).',
          ],
          fallo: 1,
          porque: 'El hook solo vigila Edit y Write: un comando de terminal puede cambiar el archivo.',
          arreglo: 'Añadir permiso deny sobre la ruta y atributo de solo lectura; el hook es una capa, no todas.' },
      ],
      llevate: 'Un hook cubre solo lo que comprueba: combínalo con permisos y solo lectura. Pruébalo intentando saltártelo y revisa cualquier hook ajeno antes de activarlo.',
    },
  ],

  taller: {
    intro: 'Primero, una regla en mayúsculas para convertir en candado. Después, los candados de tu proyecto.',
    comprueba: [
      { tipo: 'mejorar', p: 'Convierte esta línea de CLAUDE.md en un candado bien diseñado.',
        original: 'NUNCA JAMÁS MODIFIQUES LOS ARCHIVOS DE datos/originales/ !!!',
        modelo: 'CLAUDE.md: «Los originales de datos/originales/ son de solo lectura; trabaja con copias en datos/trabajo/, porque son la fuente de la que se regenera todo».\nHook PreToolUse (matcher Edit|Write): si la ruta contiene datos/originales/, sale con 2 y el mensaje «Los originales son de solo lectura. Trabaja con una copia en datos/trabajo/».\nPermiso deny de escritura sobre datos/originales/ y atributo de solo lectura en la carpeta.\nPrueba: pedir que corrija un dato en un original (debe bloquearse) y que escriba en datos/trabajo/ (debe dejarle).',
        mira: [
          'La regla se queda en CLAUDE.md, sin mayúsculas y con su porqué.',
          'El hook bloquea con código 2 y explica qué hacer en su lugar.',
          'Otras capas cubren las vías que el hook no ve.',
          'Prueba de lo que debe bloquear y de lo que debe dejar pasar.',
        ] },
    ],
  },

  practica: [
    ['Lee un hook real', 'Abre .claude/settings.json y .claude/hooks/verificar-js.js de esta academia: identifica el momento, el matcher y cuándo sale con 2.', 10],
    ['Protege tus originales', 'Copia la plantilla del hook de originales en un proyecto de prueba y regístrala.', 15],
    ['Intenta saltártelo', 'Pide a Claude que edite un archivo de datos/originales/. Comprueba que se bloquea y qué te dice.', 5],
  ],
  entregable: {
    titulo: 'Los candados de tu proyecto',
    enunciado: 'Elige un proyecto tuyo de Claude Code con datos de personas (o uno de prueba con datos ficticios). Haz el inventario de sus reglas y decide dónde va cada una. Escribe y activa al menos un hook para la regla más crítica y pruébalo intentando saltártelo. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El inventario: cada regla con su sitio (CLAUDE.md, skill, permiso o hook) y por qué.',
      'El hook: su registro en .claude/settings.json y su script.',
      'La prueba: qué pediste para saltártelo, qué pasó y qué vía no cubre el hook.',
    ],
    rubrica: [
      ['Clasificación', 'Todo en CLAUDE.md, o todo en hooks.', 'Cada regla en su sitio: preferencias en CLAUDE.md, procedimientos en skills, prohibiciones simples en permisos, lo crítico en hooks.', 'Y justifica en una línea por qué cada hook no podía ser solo un permiso.'],
      ['Momento y matcher', 'Momento equivocado o matcher que lo atrapa todo.', 'Momento correcto y matcher limitado a las herramientas que importan.', 'Y el hook es rápido: lo pesado va al final.'],
      ['Bloqueo', 'Sale con código 1 o sin mensaje.', 'Sale con 2 y un mensaje que dice por qué y qué hacer.', 'Y deja pasar sin coste todo lo que no le afecta (sale con 0 enseguida).'],
      ['Prueba', 'No se ha probado.', 'Probado pidiendo justo lo que debe bloquear.', 'Y prueba también un caso que debe dejar pasar.'],
      ['Límites', 'Cree que el hook lo cubre todo.', 'Dice qué vía no cubre.', 'Y añade otra capa para esa vía (permiso deny, solo lectura).'],
    ],
    revisar: 'Actúa como un responsable de seguridad que revisa la configuración de un proyecto de IA con datos de personas. Evalúa mis reglas y mi hook con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<proyecto>\n[pega aquí el inventario de reglas, el registro del hook, su script y el resultado de la prueba]\n</proyecto>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi texto que lo justifique y una mejora concreta.\nDime también por qué vía podría saltarse mi hook.\nNo reescribas el hook: señala.',
  },

  errores: [
    ['Reglas críticas solo en CLAUDE.md.', 'Hook o permiso para lo inaceptable.'],
    ['Salir con código 1 para bloquear.', 'El bloqueo es con código 2 (y un mensaje claro).'],
    ['Creer que un hook lo cubre todo.', 'Revisar otras vías (comandos de terminal) y combinar con permisos.'],
    ['Activar hooks ajenos sin leerlos.', 'Un hook es código que se ejecuta con tus permisos.'],
  ],
  esencial: {
    resumen: [
      'Hook = código que se ejecuta siempre en un momento fijo: control determinista.',
      'Momentos clave: PreToolUse, PostToolUse, UserPromptSubmit, Stop, SessionStart.',
      'Código 2 = bloquear con el motivo (en PreToolUse lo recibe Claude); su efecto depende del momento.',
      'Cubre solo lo que comprueba: se combina con permisos y se prueba intentando saltárselo.',
    ],
    tabla: { titulo: 'Dónde va cada regla', cab: ['Si…', 'Usa'], filas: [
      ['Es preferencia o estilo', 'CLAUDE.md.'],
      ['Es un procedimiento para una tarea', 'Skill.'],
      ['Debe cumplirse siempre, sin excepción', 'Hook.'],
      ['Es «no puede usar esta herramienta o archivo»', 'Permiso deny (lección 06.12); hook si la regla es más fina.'],
      ['Hay que comprobar algo tras cada cambio', 'Hook PostToolUse.'],
      ['Quieres un aviso cuando Claude te necesita', 'Hook Notification.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Registro del hook en .claude/settings.json', uso: 'Para activar un hook PreToolUse sobre ediciones.',
        texto: '{\n  "hooks": {\n    "PreToolUse": [\n      {\n        "matcher": "Edit|Write",\n        "hooks": [\n          { "type": "command", "command": "node .claude/hooks/proteger-originales.js" }\n        ]\n      }\n    ]\n  }\n}' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Hook que protege los originales (proteger-originales.js)', uso: 'Bloquea cualquier edición en datos/originales/.',
        texto: '// Lee la acción que Claude quiere hacer (llega como JSON por la entrada estándar)\nlet d = "";\nprocess.stdin.on("data", (c) => (d += c));\nprocess.stdin.on("end", () => {\n  const ruta = (JSON.parse(d).tool_input || {}).file_path || "";\n  if (ruta.replace(/\\\\/g, "/").includes("datos/originales/")) {\n    console.error("Los originales son de solo lectura. Trabaja con una copia en datos/trabajo/.");\n    process.exit(2); // 2 = bloquear\n  }\n  process.exit(0);\n});' },
    ],
  },
  repaso: [
    ['¿Qué diferencia un hook de una instrucción en CLAUDE.md?', 'El hook se ejecuta siempre (determinista); la instrucción depende de que el modelo la siga.'],
    ['¿Qué hace un hook PreToolUse que sale con código 2?', 'Bloquea la acción y le pasa a Claude el motivo.'],
    ['¿Por qué un hook sobre Edit no basta para proteger un archivo?', 'Porque Claude podría cambiarlo por otra vía, como un comando de terminal; hay que combinarlo con permisos.'],
    ['Si varios hooks devuelven decisiones distintas, ¿cuál gana?', 'La más restrictiva.'],
  ],
  masAlla: [
    ['Más momentos', 'La referencia recoge unos treinta eventos: PermissionRequest, SubagentStart y SubagentStop, PreCompact, SessionEnd, Notification y otros. Empieza por los cinco de la lección; no todos se bloquean igual.'],
    ['Tipos de hook', 'Hay cinco: command (ejecuta un programa), http (llama a una URL), mcp_tool (usa una herramienta de un servidor MCP), prompt (pide una evaluación a un modelo) y agent (lanza un agente que comprueba; experimental). Para empezar, un comando es lo más fácil de entender y probar.'],
  ],
  glosario: [
    ['Hook', 'Programa que Claude Code ejecuta automáticamente en un momento concreto.'],
    ['Matcher', 'Filtro que dice a qué herramientas o casos aplica un hook (p. ej. Edit|Write).'],
    ['Código de salida', 'Número con que termina un programa: 0 sigue, 2 bloquea.'],
    ['Determinista', 'Que ocurre siempre igual, sin depender de una decisión del modelo.'],
  ],
  fuentes: [
    ['Claude Code · Hooks guide', 'https://code.claude.com/docs/en/hooks-guide'],
  ],
};
