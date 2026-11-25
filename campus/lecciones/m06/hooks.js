// Lección 06.7 · Hooks (formato v5: solo datos)
// Fuente: Claude Code · Hooks guide (verificada el 2026-11-25).
window.LECCIONES_V5['06-07'] = {
  id: '06-07', modulo: '06', orden: 7,
  titulo: 'Hooks',
  subtitulo: 'Lo que debe pasar siempre, sin depender de que el modelo se acuerde',
  minutos: 25, minPractica: 30, dominios: ['D2', 'D5'],
  aprender: [
    ['Entender qué los hace distintos', 'Son código que se ejecuta en momentos fijos: no se olvidan ni se interpretan.'],
    ['Elegir el momento', 'Antes de usar una herramienta, después, al enviar un mensaje, al terminar o al arrancar.'],
    ['Bloquear con el código de salida 2', 'El hook impide la acción y le explica a Claude por qué.'],
  ],
  idea: {
    texto: [
      'Una instrucción en CLAUDE.md es una petición: casi siempre se cumple, pero depende del modelo. Un <strong>hook</strong> es un programa que Claude Code ejecuta <strong>siempre</strong> en un momento concreto. La documentación lo llama control determinista: ciertas cosas ocurren siempre, en lugar de depender de que el modelo decida hacerlas.',
      'Los momentos más usados son <strong>PreToolUse</strong> (antes de que Claude use una herramienta: puede bloquearla), <strong>PostToolUse</strong> (después: formatear, comprobar), <strong>UserPromptSubmit</strong> (al enviar tu mensaje), <strong>Stop</strong> (cuando Claude termina) y <strong>SessionStart</strong> (al arrancar o retomar). Si el hook sale con <strong>código 2</strong>, la acción se bloquea y Claude recibe el mensaje de error.',
    ],
    visual: { tipo: 'tabla', titulo: 'Momentos y usos típicos', ancho: 640, cab: ['Momento', 'Ejemplo en tu trabajo'], filas: [
      ['PreToolUse', 'Bloquear que se edite cualquier archivo de datos/originales/'],
      ['PostToolUse', 'Tras editar un .js, comprobar la sintaxis (lo hace esta academia)'],
      ['UserPromptSubmit', 'Avisar si el mensaje contiene algo con forma de DNI'],
      ['Stop', 'Al terminar, ejecutar las pruebas de cifras'],
      ['SessionStart', 'Al retomar, recordar el estado de progreso.md'],
    ] },
  },
  pasos: [
    ['Escribe la regla que no puede fallar', 'Si incumplirla una vez es grave (datos, originales, secretos), merece un hook.'],
    ['Elige el momento', 'Para impedir, antes (PreToolUse); para comprobar o arreglar, después (PostToolUse).'],
    ['Escribe el script', 'Lee lo que va a hacer Claude, decide y sale con 0 (sigue) o 2 (bloquea, con el motivo).'],
    ['Regístralo en los ajustes', '.claude/settings.json del proyecto, con un matcher que diga a qué herramientas aplica (Edit|Write).'],
    ['Pruébalo a propósito', 'Pide a Claude justo lo que debe bloquear y comprueba que se para y entiende por qué.'],
  ],
  regla: 'si incumplir una regla una sola vez es inaceptable, <strong>no la escribas más fuerte: conviértela en un hook</strong>.',
  antesDespues: [
    ['CLAUDE.md: «NUNCA modifiques los archivos de datos/originales/» (y una vez lo hizo).',
     'Hook PreToolUse con matcher Edit|Write que sale con código 2 si la ruta contiene datos/originales/: «Los originales son de solo lectura; trabaja con una copia en datos/trabajo/».',
     'Instrucción → candado'],
    ['Recordar en cada sesión «comprueba la sintaxis después de editar».',
     'Hook PostToolUse que ejecuta la comprobación tras cada edición, como el hook verificar-js de esta academia.',
     'Lo repetitivo, automático'],
  ],
  decision: { cab: ['Si…', 'Usa'], filas: [
    ['Es preferencia o estilo', 'CLAUDE.md.'],
    ['Es un procedimiento para una tarea', 'Skill.'],
    ['Debe cumplirse siempre, sin excepción', 'Hook.'],
    ['Es «no puede usar esta herramienta o archivo»', 'Permiso deny (lección 06.8); hook si la regla es más fina.'],
    ['Hay que comprobar algo tras cada cambio', 'Hook PostToolUse.'],
    ['Quieres un aviso cuando Claude te necesita', 'Hook Notification.'],
  ] },
  alarma: 'un hook ejecuta código con tus permisos cada vez que salta. Revisa cualquier hook antes de activarlo (sobre todo si viene de otro proyecto) y recuerda que cubre solo lo que comprueba: un hook que vigila Edit no impide que un comando de terminal cambie el archivo.',
  errores: [
    ['Reglas críticas solo en CLAUDE.md.', 'Hook o permiso para lo inaceptable.'],
    ['Salir con código 1 para bloquear.', 'El bloqueo es con código 2 (y un mensaje claro).'],
    ['Mensaje de bloqueo sin explicación.', 'Decir por qué y qué hacer en su lugar.'],
    ['Creer que un hook lo cubre todo.', 'Revisar otras vías (comandos de terminal) y combinar con permisos.'],
    ['Hooks lentos en cada edición.', 'Comprobaciones rápidas; lo pesado, al terminar (Stop).'],
  ],
  practica: [
    ['Lee un hook real', 'Abre .claude/settings.json y .claude/hooks/verificar-js.js de esta academia: identifica el momento, el matcher y cuándo sale con 2.', 10],
    ['Protege tus originales', 'Copia la plantilla del hook de originales en un proyecto de prueba y regístrala.', 15],
    ['Intenta saltártelo', 'Pide a Claude que edite un archivo de datos/originales/. Comprueba que se bloquea y qué te dice.', 5],
  ],
  esencial: {
    resumen: [
      'Hook = código que se ejecuta siempre en un momento fijo: control determinista.',
      'Momentos clave: PreToolUse, PostToolUse, UserPromptSubmit, Stop, SessionStart.',
      'Código de salida 2 = bloquear; el mensaje de error llega a Claude.',
      'Se configuran en los ajustes (.claude/settings.json) con un matcher; /hooks los lista.',
    ],
    tabla: { titulo: 'Códigos de salida', cab: ['Código', 'Efecto'], filas: [
      ['0', 'Sigue (sin decisión)'], ['2', 'Bloquea y pasa el error a Claude'], ['Otro', 'Normalmente sigue y se muestra el aviso'],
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
    ['¿Qué hace un hook PreToolUse que sale con código 2?', 'Bloquea la acción y le pasa a Claude el mensaje de error.'],
    ['¿Por qué un hook sobre Edit no basta para proteger un archivo?', 'Porque Claude podría cambiarlo por otra vía, como un comando de terminal; hay que combinarlo con permisos.'],
  ],
  masAlla: [
    ['Más momentos', 'La guía recoge muchos más: PermissionRequest, SubagentStart y SubagentStop, PreCompact y PostCompact, SessionEnd, Notification y otros. Empieza por los cinco de la tabla.'],
    ['Decisiones en JSON', 'En lugar del código de salida, un hook PreToolUse puede devolver JSON con una decisión (permitir, preguntar, denegar). Si varios hooks coinciden, gana la decisión más restrictiva.'],
    ['Tipos de hook', 'Además de ejecutar un comando, un hook puede llamar a una URL, a una herramienta MCP o pedir una evaluación a un modelo. Para empezar, un comando es lo más fácil de entender y probar.'],
  ],
  glosario: [
    ['Hook', 'Programa que Claude Code ejecuta automáticamente en un momento concreto.'],
    ['Matcher', 'Filtro que dice a qué herramientas o casos aplica un hook (p. ej. Edit|Write).'],
    ['Determinista', 'Que ocurre siempre igual, sin depender de una decisión del modelo.'],
  ],
  fuentes: [
    ['Claude Code · Hooks guide', 'https://code.claude.com/docs/en/hooks-guide'],
  ],
};
