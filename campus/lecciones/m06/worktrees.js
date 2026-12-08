// Lección 06.A1 · Worktrees — formato v7 (docs/plan-v7.md, 2026-11-27). Ampliación.
// Encargo que recorre la lección: hacer a la vez el informe nuevo de absentismo y rehacer la limpieza de la exportación.
// Fuentes verificadas el 2026-11-27: Claude Code · Common workflows y Worktrees (claude --worktree o -w con un nombre; se crea en
// .claude/worktrees/<nombre>/ en una rama worktree-<nombre>; el repositorio necesita al menos un commit; .worktreeinclude copia
// archivos que coinciden con sus patrones y además están en .gitignore, como un .env local) y Subagents (isolation: worktree).
window.LECCIONES_V5['06-09'] = {
  id: '06-09', modulo: '06', orden: 'A1', formato: 7,
  titulo: 'Worktrees',
  subtitulo: 'Varias sesiones de Claude a la vez sobre el mismo proyecto, sin pisarse',
  minutos: 24, minPractica: 25, dominios: ['D2'],
  aprender: [
    ['Entender qué es un worktree', 'Otra copia de trabajo del mismo repositorio, en su propia rama y su propia carpeta.'],
    ['Lanzar sesiones en paralelo', 'claude --worktree nombre en una terminal por tarea.'],
    ['Juntar el trabajo', 'Revisar cada rama y unirla cuando esté comprobada.'],
  ],

  apertura: {
    encargo: [
      'En el proyecto de informes de RR. HH. tienes dos tareas largas: añadir el <strong>informe nuevo de absentismo</strong> y <strong>rehacer la limpieza</strong> de la exportación, que se ha quedado vieja. Cada una le llevará a Claude Code un par de horas, con tu revisión.',
      'Se te ocurre abrir dos terminales con Claude Code en la misma carpeta, una por tarea, y así terminar antes.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué pasará con dos sesiones en la misma carpeta?',
        o: [
          ['Nada: cada una se ocupa de su tarea', false, 'Las dos editan los mismos archivos en la misma rama: los cambios se mezclan.'],
          ['Que los cambios se mezclan y no sabrás qué hizo cada una; hace falta una copia de trabajo por sesión', true, 'Es lo que resuelve un worktree: otra carpeta y otra rama del mismo repositorio. Sesión 1.'],
          ['Que Claude Code no deja abrir dos sesiones', false, 'Sí deja; el problema es que se pisan.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es', minutos: 8,
      titulo: 'Otra copia de trabajo, en su propia rama',
      pregunta: '¿Qué es un worktree y cómo se lanza?',
      problema: 'Necesitas que las dos sesiones trabajen sobre el mismo proyecto sin tocar los mismos archivos a la vez.',
      idea: [
        'Un <strong>worktree</strong> de git es una <strong>segunda copia de trabajo del mismo repositorio</strong>, en otra carpeta y en <strong>su propia rama</strong>, que comparte el historial. Cada sesión trabaja en la suya y nadie pisa a nadie.',
        'Claude Code lo trae integrado: <code>claude --worktree absentismo</code> (o <code>-w</code>) crea el worktree y arranca una sesión en él. Se crea en .claude/worktrees/absentismo/, en una rama llamada worktree-absentismo. En otra terminal, otro nombre y otra tarea. El repositorio necesita al menos <strong>un commit</strong> para poder crearlo.',
      ],
      visual: { tipo: 'flujo', titulo: 'Dos tareas en paralelo', items: [
        ['Repositorio', 'informe-rrhh, rama main con un commit.'],
        ['Terminal 1', 'claude -w absentismo: el informe de absentismo.'],
        ['Terminal 2', 'claude -w limpieza: la limpieza de la exportación.'],
        ['Tú', 'Revisas cada rama, ejecutas las pruebas y unes a main.'],
      ] },
      porDentro: [
        'Un worktree no copia los archivos que git no sigue, como tu .env local. Para eso existe el archivo <strong>.worktreeinclude</strong>: con la misma sintaxis que .gitignore, indica qué archivos copiar a cada worktree nuevo. Solo copia los que coinciden con sus patrones y además están ignorados por git.',
      ],
      dilo: {
        termino: 'Rama', en: 'branch',
        define: 'Línea de trabajo independiente dentro de un repositorio git, que permite hacer cambios sin afectar a la versión principal hasta que se unen de forma explícita.',
        equipo: 'Cada sesión trabaja en su rama; a main solo llega lo revisado.',
        tecnico: 'Un worktree por sesión, cada uno en su rama worktree-<nombre>, con merge a main tras revisión.',
        direccion: 'Podemos avanzar varias tareas a la vez sin poner en riesgo la versión que funciona.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Lanzas «claude -w absentismo» en un repositorio recién creado, sin commits. ¿Qué pasa?',
          o: [
            ['Se crea el worktree vacío', false, 'Un worktree parte de un commit existente.'],
            ['Falla: el repositorio necesita al menos un commit', true, 'Haz el primer commit y vuelve a intentarlo.'],
            ['Se crea en la misma carpeta', false, 'Siempre en una carpeta y una rama propias.'],
          ] },
      ],
      llevate: 'Worktree = otra copia de trabajo en su carpeta y su rama. claude -w nombre; el repositorio necesita al menos un commit.',
    },
    {
      id: 's2', corto: 'Qué paralelizar', minutos: 8,
      titulo: 'Solo lo independiente',
      pregunta: '¿Qué tareas puedo hacer a la vez?',
      problema: 'Además de las dos tareas, tienes otras tres pendientes. Te tienta lanzar cinco worktrees a la vez.',
      idea: [
        'Paraleliza solo lo <strong>independiente</strong>: tareas que no tocan los mismos archivos. Si las dos cambian el mismo script, al unirlas habrá <strong>conflictos</strong> que resolver a mano. Es la paralelización por secciones de la lección 06.3, aplicada a sesiones de Claude.',
        'Y no lances más sesiones de las que puedes <strong>revisar</strong>. Dos agentes trabajando a la vez significa dos conjuntos de cambios que debes entender antes de unir. Al principio, dos o tres como máximo.',
      ],
      porDentro: [
        'Un uso menos obvio: <strong>dos enfoques de la misma tarea</strong> en dos worktrees, y te quedas con el mejor. Es la votación de la lección 06.3, aplicada a código: dos soluciones independientes y una comparación con criterios escritos.',
        'Un subagente también puede trabajar en su propio worktree con <strong>isolation: worktree</strong> en su definición (lección 06.5): útil cuando va a hacer cambios arriesgados que quieres revisar aparte.',
      ],
      dilo: {
        termino: 'Conflicto de fusión', en: 'merge conflict',
        define: 'Situación en la que dos ramas han modificado las mismas líneas de un archivo de forma distinta, y git no puede unirlas automáticamente sin que una persona decida.',
        equipo: 'Si dos tareas tocan el mismo script, mejor una detrás de otra: así no hay conflictos.',
        tecnico: 'Paralelizamos solo tareas con conjuntos de archivos disjuntos para evitar conflictos de merge.',
        direccion: 'Avanzamos en paralelo solo lo que no se pisa; lo demás, en orden.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿En paralelo o en serie?',
          cajas: ['Worktrees en paralelo', 'En serie'],
          items: [
            ['El informe de absentismo y la limpieza de la exportación, en archivos distintos', 0, 'Independientes.'],
            ['Dos cambios en el mismo script de cálculo de rotación', 1, 'Tocan el mismo archivo.'],
            ['Probar dos formas de calcular la plantilla media y quedarte con la mejor', 0, 'Dos enfoques para comparar.'],
            ['Cambiar un título de una diapositiva', 1, 'Demasiado pequeño para un worktree.'],
          ] },
      ],
      llevate: 'En paralelo solo lo que no toca los mismos archivos, y no más sesiones de las que puedes revisar.',
    },
    {
      id: 's3', corto: 'Revisar y unir', minutos: 8,
      recuerda: { h: 'probar',
        p: "Dos sesiones dicen que han terminado. Según 03.3, ¿cómo lo das por bueno?",
        r: "Con las pruebas de respuesta conocida, repetidas tras cada cambio: une de una en una y prueba entre medias." },
      titulo: 'Cada rama, revisada antes de unirla',
      pregunta: '¿Cómo junto el trabajo de las dos sesiones?',
      problema: 'Las dos sesiones dicen que han terminado. Tienes dos ramas con cambios y quieres que lleguen a main sin romper nada.',
      idea: [
        'Cada sesión trabaja por fases con commits en su rama, como siempre. Al terminar, revisas <strong>cada rama por separado</strong>, como revisarías el trabajo de dos compañeros: el diff (qué ha cambiado), las pruebas y la evidencia.',
        'Después unes a main <strong>de una en una</strong>, volviendo a ejecutar las pruebas tras cada unión: la segunda rama se une sobre una main que ya incluye la primera. Y cuando termines, elimina los worktrees que ya no uses.',
      ],
      porDentro: [
        'Unir de una en una con pruebas entre medias es la misma idea que las puertas de una cadena (lección 06.3): si algo se rompe al unir la segunda rama, sabes que es la combinación de las dos, no cualquiera de ellas por separado.',
      ],
      dilo: {
        termino: 'Revisión de código', en: 'code review',
        define: 'Inspección de los cambios propuestos (el diff) antes de incorporarlos a la versión principal, para comprobar que son correctos, comprensibles y no rompen lo existente.',
        equipo: 'Cada rama se revisa y se prueba antes de unirla, como el trabajo de un compañero.',
        tecnico: 'Revisión del diff por rama, ejecución de pruebas, merge secuencial a main con validación tras cada uno.',
        direccion: 'Ningún cambio llega a la versión principal sin revisión ni pruebas.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena cómo juntas el trabajo de las dos sesiones.',
          pasos: [
            ['Revisar el diff y la evidencia de la primera rama', 'como el trabajo de un compañero.'],
            ['Unirla a main y ejecutar las pruebas', 'main sigue funcionando.'],
            ['Revisar el diff de la segunda rama', 'por separado.'],
            ['Unirla y volver a ejecutar las pruebas', 'ahora con las dos juntas.'],
            ['Eliminar los worktrees que ya no uses', 'orden en el repositorio.'],
          ] },
      ],
      llevate: 'Revisa cada rama por separado, únelas de una en una con pruebas entre medias y limpia los worktrees al terminar.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo para una sesión en paralelo. Después, tu primer worktree.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este primer mensaje para una sesión en un worktree.',
        original: 'Haz la limpieza nueva de la exportación.',
        modelo: 'Estás en un worktree propio para la tarea «limpieza».\nAlcance: solo src/limpieza/ y pruebas/limpieza/; no toques src/informes/ (lo cambia otra sesión).\nTrabaja por fases con commit en esta rama.\nAl terminar: resumen de cambios, salida de python pruebas/cuadrar.py y lista de archivos tocados para revisar antes de unir.',
        mira: [
          'Dice que está en un worktree y para qué tarea.',
          'Alcance de archivos y lo que no debe tocar (lo de la otra sesión).',
          'Fases y commits en su rama.',
          'Evidencia y lista de archivos para la revisión.',
        ] },
    ],
  },

  practica: [
    ['Tu primer worktree', 'En un proyecto de prueba con un commit, lanza claude --worktree prueba y pide un cambio pequeño. Mira la rama y la carpeta que se crean.', 10],
    ['Dos tareas a la vez', 'Lanza dos worktrees con tareas independientes y revisa el diff de cada uno.', 10],
    ['Une y limpia', 'Une una de las ramas a main tras ejecutar las pruebas. Consulta en la documentación de worktrees cómo se eliminan.', 5],
  ],
  entregable: {
    titulo: 'Dos tareas en paralelo, unidas sin conflictos',
    enunciado: 'En un proyecto de prueba con datos ficticios, haz dos tareas independientes en dos worktrees y únelas a main con el método de la lección.',
    entrega: [
      'Las dos tareas y por qué son independientes (qué archivos toca cada una).',
      'El primer mensaje de cada sesión.',
      'La revisión de cada rama, las pruebas tras cada unión y cómo limpiaste los worktrees.',
    ],
    rubrica: [
      ['Independencia', 'Tareas que tocan los mismos archivos.', 'Tareas con archivos distintos.', 'Y el encargo de cada sesión dice qué no tocar.'],
      ['Revisión', 'Une sin mirar.', 'Revisa el diff de cada rama.', 'Y ejecuta las pruebas tras cada unión.'],
      ['Orden', 'Deja worktrees y ramas abandonados.', 'Limpia al terminar.', 'Y explica cuándo no le habría compensado usar worktrees.'],
    ],
    revisar: 'Actúa como tech lead que revisa cómo alguien paraleliza trabajo con Claude Code. Evalúa mi ejercicio con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ejercicio>\n[pega aquí las tareas, los mensajes, las revisiones y las pruebas]\n</ejercicio>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué riesgo tendría hacer esto con tres o más sesiones.',
  },

  errores: [
    ['Dos sesiones en la misma carpeta.', 'Un worktree por sesión.'],
    ['Paralelizar tareas que tocan los mismos archivos.', 'En serie, o repartir los archivos.'],
    ['Unir sin revisar.', 'Diff y pruebas de cada rama antes de unir.'],
    ['Más sesiones de las que puedes revisar.', 'Dos o tres como máximo al principio.'],
  ],
  esencial: {
    resumen: [
      'Worktree = otra copia de trabajo del repositorio, en su rama y su carpeta (.claude/worktrees/).',
      'claude --worktree nombre (o -w): sesión aislada; una terminal por tarea; hace falta al menos un commit.',
      'Solo tareas independientes; revisa y une cada rama por separado, con pruebas tras cada unión.',
      'Un subagente puede trabajar aislado con isolation: worktree; .worktreeinclude copia archivos ignorados como el .env.',
    ],
    tabla: { titulo: 'Paralelo o en serie', cab: ['Si…', 'Haz esto'], filas: [
      ['Tienes dos tareas independientes', 'Un worktree por tarea.'],
      ['Las dos tareas tocan los mismos archivos', 'En serie: una detrás de otra.'],
      ['Quieres probar dos enfoques de la misma tarea', 'Dos worktrees y te quedas con el mejor.'],
      ['Un subagente va a hacer cambios arriesgados', 'isolation: worktree en su definición.'],
      ['Es una tarea pequeña', 'Sin worktree: no compensa la gestión.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Encargo en un worktree', uso: 'Primer mensaje de cada sesión en paralelo.',
        texto: 'Estás en un worktree propio para la tarea [nombre].\nAlcance: solo [archivos o carpetas]; no toques [lo que hace la otra sesión].\nTrabaja por fases con commit en esta rama.\nAl terminar: resumen de cambios, salida de [comando de pruebas] y lista de archivos tocados para revisar antes de unir.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Comandos básicos', uso: 'Chuleta para trabajar en paralelo.',
        texto: '# Sesión aislada de Claude Code\nclaude --worktree absentismo\n\n# Ver los worktrees del repositorio\ngit worktree list\n\n# Revisar los cambios de una rama antes de unir\ngit diff main...worktree-absentismo\n\n# Unir a main\ngit switch main\ngit merge worktree-absentismo' },
    ],
  },
  repaso: [
    ['¿Qué es un worktree?', 'Una copia de trabajo adicional del mismo repositorio, en otra carpeta y en su propia rama.'],
    ['¿Por qué no abrir dos sesiones en la misma carpeta?', 'Porque editarían los mismos archivos y los cambios se mezclarían.'],
    ['¿Qué tareas no conviene paralelizar?', 'Las que tocan los mismos archivos: generan conflictos.'],
    ['¿Por qué unir las ramas de una en una?', 'Para ejecutar las pruebas tras cada unión y saber qué combinación rompe algo.'],
  ],
  masAlla: [
    ['Más detalle en su página', 'La documentación de Claude Code tiene una página propia de worktrees con la limpieza, el archivo .worktreeinclude y cómo usar otros sistemas de control de versiones.'],
    ['Paralelo con evaluación', 'Dos worktrees con dos enfoques de la misma tarea, y un tercer paso que compara ambos con criterios escritos: es la votación de la lección 06.3, aplicada a código.'],
  ],
  glosario: [
    ['Worktree', 'Copia de trabajo adicional de un repositorio git, en su propia rama.'],
    ['Rama', 'Línea de trabajo independiente dentro de un repositorio.'],
    ['Unir (merge)', 'Incorporar los cambios de una rama a otra.'],
    ['Conflicto de fusión', 'Dos ramas cambiaron lo mismo de forma distinta y hay que decidir a mano.'],
  ],
  fuentes: [
    ['Claude Code · Common workflows (worktrees)', 'https://code.claude.com/docs/en/common-workflows'],
    ['Claude Code · Worktrees', 'https://code.claude.com/docs/en/worktrees'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
  ],
};
