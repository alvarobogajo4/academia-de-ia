// Lección 10.4 · Seguir, retomar o empezar de cero — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: una semana de trabajo en el panel de onboarding con varias conversaciones (datos ficticios).
// Fuentes verificadas el 2026-11-29: Claude Code · Best practices (/clear entre tareas no relacionadas; tras dos correcciones
// fallidas, /clear y una petición mejor en lugar de una tercera; /compact con un foco), Common workflows y Sessions
// (claude --continue: la sesión más reciente de la carpeta; claude --resume, o /resume dentro, para elegir de una lista;
// /rename o claude -n para nombrar; claude --resume <nombre>; /clear <nombre> nombra la sesión que dejas) y Memory
// (el CLAUDE.md de la raíz sobrevive a /compact: se vuelve a leer del disco).
// Incluye la antigua lección 05.6 (Sesiones largas: el estado vive en archivos), fusionada el 2026-11-26.
window.LECCIONES_V5['10-04'] = {
  id: '10-04', modulo: '10', orden: 4, formato: 7,
  titulo: 'Seguir, retomar o empezar de cero',
  subtitulo: 'Cuándo continuar, retomar otro día o limpiar, y cómo dejar el estado en archivos para que el trabajo sobreviva a cada conversación',
  minutos: 26, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Elegir entre seguir, retomar o limpiar', 'Según la tarea, el tiempo y cómo va la conversación.'],
    ['Usar las órdenes de sesión', '--continue, --resume, /clear, /compact y /rename.'],
    ['Guardar el estado fuera', 'Especificación, progreso.md, git y CLAUDE.md: lo importante vive en archivos.'],
  ],

  apertura: {
    encargo: [
      'Es lunes. El viernes dejaste a medias el filtro «Mis altas» del <strong>panel de onboarding</strong>, en una conversación de tres horas en la que también arreglaste la tabla del móvil y discutiste el diseño de los avisos. Hoy además tienes que preparar el informe mensual de incorporaciones con el mismo proyecto.',
      'Abres Claude Code y no sabes si seguir aquella conversación, empezar otra o explicarlo todo de nuevo.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué haces con la conversación del viernes?',
        o: [
          ['Seguir en ella con todo: así lo recuerda todo', false, 'Arrastra tres tareas mezcladas y lo que salió mal; para el informe mensual estorba más que ayuda.'],
          ['Retomarla para terminar el filtro y, para el informe, empezar una conversación nueva', true, 'Misma tarea → retomar; tarea nueva → empezar limpio. Sesión 1.'],
          ['Explicar el proyecto otra vez desde cero en una conversación nueva', false, 'Si el estado está en archivos, no hace falta explicar nada: basta con que los lea. Sesión 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Decidir', minutos: 9,
      titulo: 'Seguir, retomar o limpiar',
      pregunta: '¿Qué hago con la conversación antes de pedir nada?',
      problema: 'El filtro «Mis altas» es la misma tarea del viernes; el informe mensual es otra distinta.',
      idea: [
        'Una conversación acumula todo: lo que pediste, lo que leyó y lo que salió mal. Ayuda mientras trabajas en lo mismo y estorba en cuanto cambias de tarea. Por eso hay tres decisiones. <strong>Seguir</strong>: misma tarea y va bien. <strong>Retomar</strong>: la misma tarea otro día, con <code>claude --continue</code> (la última sesión de esa carpeta) o <code>claude --resume</code> (eliges de una lista). <strong>Empezar de cero</strong>: <code>/clear</code> cuando cambias de tarea.',
        'Las sesiones largas conviene <strong>nombrarlas</strong>: <code>/rename filtro-mis-altas</code> dentro de la sesión, o <code>claude -n filtro-mis-altas</code> al abrir. Después, <code>claude --resume filtro-mis-altas</code> la retoma directamente.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué hacer con la conversación', ancho: 640, cab: ['Situación', 'Decisión', 'Cómo'], filas: [
        ['Misma tarea y va bien', 'Seguir', 'Siguiente paso, sin repetir contexto'],
        ['Misma tarea, otro día', 'Retomar', 'claude --continue o --resume'],
        ['Tarea nueva', 'Empezar de cero', '/clear y mensaje de arranque'],
        ['Conversación larga pero útil', 'Compactar', '/compact con el foco que quieras'],
      ] },
      porDentro: [
        'Todo lo que hay en la conversación compite por la atención del modelo (lección 01.3). Lo que fue útil para la tabla del móvil es ruido para el informe mensual. /clear no borra tu proyecto ni tus archivos: solo vacía la conversación.',
        'Si quieres guardar el nombre de la sesión que dejas, <code>/clear nombre</code> la nombra antes de limpiar. Así podrás volver a ella con --resume.',
      ],
      dilo: {
        termino: 'Higiene de contexto', en: 'context hygiene',
        define: 'Práctica de mantener en la conversación solo lo relevante para la tarea actual: separar tareas en sesiones, limpiar al cambiar y resumir cuando crece.',
        equipo: 'Una conversación por tarea; al cambiar de tarea, empezamos limpio.',
        tecnico: 'Sesión por tarea con /clear entre tareas, --resume por nombre y /compact con foco cuando el contexto crece.',
        direccion: 'Trabajamos ordenados: cada tarea en su sitio, sin arrastrar errores de una a otra.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué haces en cada caso?',
          cajas: ['Seguir', 'Retomar', 'Empezar de cero'],
          items: [
            ['Terminar el filtro «Mis altas» que dejaste el viernes', 1, 'Misma tarea, otro día.'],
            ['Preparar el informe mensual de incorporaciones', 2, 'Tarea nueva.'],
            ['Ajustar el texto del botón que acabas de añadir', 0, 'Misma tarea, ahora mismo.'],
            ['Cambiar de proyecto a la encuesta de clima', 2, 'Nada de lo anterior sirve.'],
          ] },
      ],
      llevate: 'Misma tarea → seguir o retomar (--continue, --resume nombre). Tarea nueva → /clear. Nombra las sesiones largas.',
    },
    {
      id: 's2', corto: 'Dos fallos', minutos: 8,
      recuerda: { h: 'corregir',
        p: "Dos correcciones y el fallo vuelve, ahora con otra cosa rota. Según 02.2, ¿qué haces?",
        r: "Dejar de insistir en la misma conversación: diagnosticar qué faltaba y empezar de nuevo con una petición mejor." },
      titulo: 'La regla de las dos correcciones',
      pregunta: '¿Cuándo dejo de corregir y empiezo de nuevo?',
      problema: 'Retomas el filtro. Claude coloca el botón abajo; le dices que arriba. Lo pone arriba pero rompe la tabla. Se lo dices; ahora la tabla va bien y el botón vuelve a estar abajo.',
      idea: [
        'La guía de buenas prácticas da una regla muy útil: si llevas <strong>dos correcciones sin éxito</strong> sobre lo mismo, no escribas una tercera. Haz <code>/clear</code> y una <strong>petición nueva que incluya lo aprendido</strong>: qué se probó, por qué falló y qué debe quedar igual.',
        'La razón es que, tras varios intentos fallidos, la conversación está llena de soluciones equivocadas que el modelo sigue teniendo delante. Una petición limpia y mejor suele acertar donde la tercera corrección no. Si la conversación es larga pero va bien, en cambio, <code>/compact</code> la resume y sigues.',
      ],
      porDentro: [
        '<code>/compact</code> admite un foco: «/compact conserva los cambios del filtro y los comandos de prueba». Así el resumen guarda lo que importa. Lo que solo se dijo en la conversación puede perderse al resumir; lo que está en CLAUDE.md, no (se vuelve a leer del disco).',
        'Escribir lo aprendido antes de limpiar es lo que hace que funcione. Sin esa frase («ya probamos ponerlo en el pie y no se veía en el móvil»), la conversación nueva puede repetir el mismo error.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Tercera corrección: «que no, que el botón tiene que ir arriba y sin romper la tabla».',
         '/clear y: «En la cabecera del panel, añade el filtro “Mis altas” arriba a la derecha. Ya probamos ponerlo en el pie y no se veía en el móvil, y al moverlo se rompió la tabla. No toques la tabla ni el resto de la cabecera. Propón un enfoque distinto antes de cambiar nada».',
         'petición nueva con lo aprendido, lo que no se toca y un plan antes de actuar.'],
      ] },
      dilo: {
        termino: 'Contexto contaminado', en: 'context pollution',
        define: 'Situación en la que una conversación acumula intentos fallidos e información irrelevante que empeoran las respuestas siguientes del modelo.',
        equipo: 'Después de dos intentos fallidos, empezamos limpio con lo aprendido.',
        tecnico: 'Tras dos correcciones sin éxito, reset de contexto y prompt nuevo con las restricciones descubiertas.',
        direccion: 'Cuando algo se atasca, cortamos y replanteamos en lugar de insistir.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Llevas dos correcciones sin éxito sobre el filtro. ¿Qué haces?',
          o: [
            ['Una tercera corrección, más enfática', false, 'El énfasis no cambia lo que tiene delante el modelo: los intentos fallidos.'],
            ['/clear y una petición nueva con lo que se probó, por qué falló y qué no se toca', true, 'La regla de la guía de buenas prácticas.'],
            ['/compact y seguir corrigiendo', false, '/compact es para conversaciones que van bien; aquí arrastrarías el resumen de los errores.'],
          ] },
      ],
      llevate: 'A la segunda corrección fallida, para: /clear y una petición nueva con lo aprendido. /compact, solo si la conversación va bien.',
    },
    {
      id: 's3', corto: 'Archivos', minutos: 9,
      recuerda: { h: 'sitio',
        p: "Decisiones importantes que solo se dijeron en una conversación. Según 03.1, ¿dónde deberían estar?",
        r: "Por escrito, en un solo sitio: el archivo que les corresponde. Una conversación se cierra; un archivo se queda." },
      titulo: 'El estado vive en archivos',
      pregunta: '¿Cómo consigo que una conversación nueva se ponga al día en minutos?',
      problema: 'Para el informe mensual empiezas limpio. Pero el informe depende de decisiones que tomaste hace dos semanas y que solo se dijeron en una conversación.',
      idea: [
        'Lo que hace posible empezar de cero sin perder nada es que <strong>lo importante viva en archivos</strong>, no en la conversación. Qué hay que construir: <strong>SPEC.md</strong>. Qué está hecho y qué sigue: <strong>progreso.md</strong>. Cada cambio: <strong>git</strong>. Las reglas permanentes: <strong>CLAUDE.md</strong>. Con ellos, una conversación nueva se pone al día leyéndolos.',
        'Por eso cada sesión se <strong>cierra</strong> igual: comprobar lo hecho, commit con un mensaje que diga qué y por qué, actualizar progreso.md (Hecho, Siguiente, Abierto) y, si corregiste algo dos veces, proponer la línea para CLAUDE.md.',
      ],
      porDentro: [
        'Anthropic describe esta técnica en su artículo sobre ingeniería de contexto: que el agente escriba notas fuera de su contexto (un archivo de progreso o de pendientes) y las vuelva a leer cuando las necesita. Es memoria que no depende de la conversación.',
        'Retomar una sesión antigua recupera también sus errores y malentendidos. Si la última vez acabó mal, es mejor empezar limpio con un buen mensaje de arranque que leer los archivos de estado.',
      ],
      dilo: {
        termino: 'Estado externo', en: 'external state',
        define: 'Información del trabajo (qué se decidió, qué está hecho, qué falta) guardada en archivos en lugar de en la memoria de la conversación, para que cualquier sesión nueva pueda continuarlo.',
        equipo: 'Lo importante está en progreso.md y en git: cualquiera, incluida una sesión nueva, sabe dónde estamos.',
        tecnico: 'Estado persistido en artefactos versionados (spec, progreso, commits, CLAUDE.md) y rehidratado al inicio de cada sesión.',
        direccion: 'El trabajo no depende de una conversación ni de una persona: está documentado y se puede retomar.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el cierre de una sesión de trabajo.',
          pasos: [
            ['Comprobar lo hecho y ver la evidencia', 'nada se cierra sin verlo.'],
            ['Commit con un mensaje que diga qué y por qué', 'el punto de vuelta.'],
            ['Actualizar progreso.md: Hecho, Siguiente, Abierto', 'para la próxima sesión.'],
            ['Pasar a CLAUDE.md lo que corregiste dos veces', 'que no se repita.'],
          ] },
      ],
      llevate: 'Lo importante vive en archivos: SPEC.md, progreso.md, git y CLAUDE.md. Cada sesión se cierra dejándolos al día.',
    },
  ],

  taller: {
    intro: 'Primero, una tercera corrección para convertir en una petición nueva. Después, tu progreso.md.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta tercera corrección como una petición nueva tras /clear.',
        original: 'Que no, que te he dicho que el total tiene que salir por área y otra vez me lo das por persona. Hazlo bien.',
        modelo: 'Objetivo: el informe mensual de incorporaciones con el total de altas por área (no por persona).\nYa probamos agrupar en la hoja «Detalle» y salía por persona porque esa hoja tiene una fila por alta.\nUsa la hoja «Altas» y agrupa por la columna AREA.\nSe comprueba así: el total de todas las áreas coincide con el número de filas de «Altas».\nNo cambies las hojas de origen. Propón el enfoque antes de construir.',
        mira: [
          'Objetivo claro, sin reproches.',
          'Qué se probó y por qué falló.',
          'Cómo se comprueba.',
          'Qué no se toca y plan antes de actuar.',
        ] },
    ],
  },

  practica: [
    ['Crea tu progreso.md', 'En un proyecto tuyo, con los tres apartados: Hecho, Siguiente y Abierto.', 5],
    ['Retoma por nombre', 'Pon nombre a una sesión con /rename y mañana retómala con claude --resume y su nombre.', 5],
    ['Practica la regla de dos', 'En tu próxima corrección fallida, para, escribe lo aprendido y haz /clear con la petición nueva.', 10],
    ['Cierra una sesión', 'Usa la plantilla de cierre: evidencia, commit, progreso.md y la línea para CLAUDE.md.', 5],
  ],
  entregable: {
    titulo: 'Una semana de trabajo que sobrevive a las conversaciones',
    enunciado: 'Durante unos días de trabajo con un agente en un proyecto tuyo (datos ficticios), aplica las tres decisiones y deja el estado en archivos. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Tres momentos en que decidiste seguir, retomar o empezar de cero, y por qué.',
      'Una petición nueva escrita tras dos correcciones fallidas, con lo aprendido.',
      'Tu progreso.md y los mensajes de commit de esos días.',
    ],
    rubrica: [
      ['Decisiones', 'Una conversación para todo.', 'Sigue, retoma o limpia según la tarea.', 'Y nombra las sesiones largas para retomarlas.'],
      ['Dos correcciones', 'Corrige hasta cinco veces lo mismo.', 'A la segunda, /clear y petición nueva.', 'Y la petición incluye qué se probó, por qué falló y qué no se toca.'],
      ['Estado', 'Todo en la conversación.', 'progreso.md y commits al día.', 'Y lo corregido dos veces pasa a CLAUDE.md.'],
    ],
    revisar: 'Actúa como tech lead que revisa cómo alguien organiza su trabajo con un agente de IA durante varios días. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<semana>\n[pega aquí las decisiones, la petición nueva, tu progreso.md y los commits]\n</semana>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué información solo estaba en una conversación y debería estar en un archivo.',
  },

  errores: [
    ['Una conversación eterna para todo.', 'Una por tarea, con /clear al cambiar.'],
    ['Corregir cinco veces lo mismo.', 'A la segunda, /clear y petición nueva con lo aprendido.'],
    ['Repetir el contexto cada día.', '--continue, --resume y archivos de estado.'],
    ['Un progreso.md que nadie actualiza.', 'Forma parte del cierre de cada sesión.'],
  ],
  esencial: {
    resumen: [
      'Seguir (misma tarea), retomar (otro día) o empezar de cero (tarea nueva o conversación torcida).',
      '--continue: última sesión; --resume: elegir o por nombre; /rename o -n: nombrar; /clear: limpiar; /compact: resumir con foco.',
      'Dos correcciones fallidas → /clear y petición nueva con lo aprendido.',
      'El estado vive en archivos: SPEC.md, progreso.md, git y CLAUDE.md (que sobrevive a /compact).',
    ],
    tabla: { titulo: 'Con la conversación, si…', cab: ['Si…', 'Usa'], filas: [
      ['Vuelves a la última sesión de esa carpeta', 'claude --continue.'],
      ['Quieres elegir una sesión anterior', 'claude --resume (o por su nombre).'],
      ['Cambias de tarea', '/clear.'],
      ['La sesión es larga pero va bien', '/compact con el foco que quieras.'],
      ['Llevas dos correcciones fallidas', '/clear y petición nueva.'],
      ['Una instrucción se olvida tras resumir', 'Estaba solo en la conversación: pásala a CLAUDE.md.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Petición nueva tras dos fallos', uso: 'Después de /clear.',
        texto: 'Objetivo: [qué quiero].\nYa probamos [intento 1] y [intento 2]; fallaron porque [motivo].\nRestricciones: [qué no tocar].\nSe comprueba así: [evidencia].\nAntes de cambiar nada, propón un enfoque distinto a los anteriores.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'progreso.md', uso: 'Archivo de estado de cualquier proyecto de varias sesiones.',
        texto: '# Progreso de [proyecto]\nÚltima actualización: [fecha]\n\n## Hecho\n- [qué] · comprobado con [evidencia]\n\n## Siguiente\n- [la próxima pieza, con su comprobación]\n\n## Abierto\n- [problemas, dudas o decisiones pendientes]' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Cierre de sesión', uso: 'Al final de cada sesión de trabajo con un agente.',
        texto: 'Antes de terminar:\n1. Comprueba que lo hecho funciona y enséñame la evidencia.\n2. Haz commit con un mensaje que explique qué y por qué.\n3. Actualiza progreso.md (Hecho, Siguiente, Abierto).\n4. Si te he corregido algo dos veces, propón la línea para CLAUDE.md.' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Resumen para continuar', uso: 'Antes de cerrar una conversación larga.',
        texto: 'Resume lo acordado para continuar en una conversación nueva:\n- Objetivo\n- Decisiones tomadas (y por qué)\n- Qué está hecho\n- Qué falta, en orden\n- Qué no ha funcionado y por qué\nFormato: lista breve. No incluyas nada que no hayamos acordado.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre --continue y --resume?', '--continue retoma la última sesión de la carpeta; --resume te deja elegir de una lista o por su nombre.'],
    ['¿Qué haces tras dos correcciones fallidas?', '/clear y una petición nueva que incluya lo aprendido.'],
    ['¿Para qué sirve /compact?', 'Para resumir una conversación larga que va bien y seguir con menos contexto; admite un foco.'],
    ['¿Por qué el estado debe vivir en archivos?', 'Porque lo que solo está en la conversación se pierde al limpiar o al resumir; los archivos los lee cualquier sesión nueva.'],
  ],
  masAlla: [
    ['Notas estructuradas', 'El artículo de Anthropic sobre ingeniería de contexto describe que el agente escriba notas fuera de su contexto y las vuelva a leer cuando las necesita. Es lo que hace progreso.md.'],
    ['CLAUDE.md sobrevive al resumen', 'La documentación de Claude Code explica que el CLAUDE.md de la raíz se vuelve a leer del disco después de /compact, mientras que lo que solo se dijo en la conversación puede perderse.'],
    ['En la app de Claude también', 'La regla es la misma en una conversación de Claude: una conversación por tarea y, tras dos correcciones fallidas, una petición nueva con lo aprendido (lección 02.5).'],
  ],
  glosario: [
    ['/clear', 'Orden que vacía la conversación para empezar una tarea limpia.'],
    ['/compact', 'Orden que resume la conversación para seguir con menos contexto.'],
    ['--continue / --resume', 'Opciones para retomar sesiones anteriores al abrir Claude Code.'],
    ['/rename', 'Orden que pone nombre a la sesión actual para retomarla después.'],
    ['Estado externo', 'Lo que se decidió, se hizo y falta, guardado en archivos y no en la conversación.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Sessions', 'https://code.claude.com/docs/en/sessions'],
    ['Claude Code · Common workflows', 'https://code.claude.com/docs/en/common-workflows'],
    ['Claude Code · How Claude remembers your project (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
  ],
};
