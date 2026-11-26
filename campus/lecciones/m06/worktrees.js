// Lección 06.A1 · Worktrees (formato v5: solo datos)
// Fuentes: Claude Code · Common workflows y Subagents (verificadas el 2026-11-25).
window.LECCIONES_V5['06-09'] = {
  id: '06-09', modulo: '06', orden: 'A1',
  titulo: 'Worktrees',
  subtitulo: 'Varias sesiones de Claude a la vez sobre el mismo proyecto, sin pisarse',
  minutos: 15, minPractica: 25, dominios: ['D2'],
  aprender: [
    ['Entender qué es un worktree', 'Otra copia de trabajo del mismo repositorio, en su propia rama y su propia carpeta.'],
    ['Lanzar sesiones en paralelo', 'claude --worktree nombre en una terminal por tarea.'],
    ['Juntar el trabajo', 'Revisar cada rama y unirla cuando esté comprobada.'],
  ],
  idea: {
    texto: [
      'Si abres dos sesiones de Claude Code en la misma carpeta, las dos editan los mismos archivos y se pisan. Un <strong>worktree</strong> de git resuelve eso: es una <strong>segunda copia de trabajo del mismo repositorio</strong>, en otra carpeta y en <strong>su propia rama</strong>, que comparte el historial. Cada sesión trabaja en la suya.',
      'Claude Code lo trae integrado: <code>claude --worktree nombre</code> arranca una sesión aislada en un worktree. En otra terminal, otro nombre y otra tarea. Al final revisas cada rama como revisarías el trabajo de dos compañeros y unes lo que esté bien. Un subagente también puede trabajar en un worktree propio (isolation: worktree).',
    ],
    visual: { tipo: 'flujo', titulo: 'Dos tareas en paralelo', items: [
      ['Repositorio', 'informe-rrhh, rama main con un commit'],
      ['Terminal 1', 'claude --worktree absentismo: añade el informe de absentismo'],
      ['Terminal 2', 'claude --worktree limpieza: rehace la limpieza de la exportación'],
      ['Tú', 'Revisas cada rama, ejecutas las pruebas y unes a main'],
    ] },
  },
  pasos: [
    ['Asegura un commit inicial', 'Un worktree se crea a partir de un commit existente: el repositorio necesita al menos uno.'],
    ['Elige tareas independientes', 'Que no toquen los mismos archivos: si las dos cambian el mismo script, habrá conflictos.'],
    ['Lanza una sesión por tarea', 'claude --worktree [nombre] en terminales distintas.'],
    ['Trabaja cada una por fases', 'Igual que siempre: plan, fase, evidencia y commit en su rama.'],
    ['Revisa y une', 'Revisa el diff de cada rama, ejecuta las pruebas y únelas a main de una en una.'],
  ],
  regla: 'paralelo solo lo que es <strong>independiente</strong>; cada sesión en su worktree y su rama.',
  antesDespues: [
    ['Dos sesiones en la misma carpeta: una arregla el informe y otra cambia la limpieza. Los cambios se mezclan y nadie sabe qué hizo cada una.',
     'Dos worktrees: cada sesión en su rama. Al terminar, dos diffs limpios que revisas por separado.',
     'Aislar para poder revisar'],
    ['Esperar a que acabe una tarea larga para empezar otra.',
     'Mientras una sesión rehace la limpieza en su worktree, en otra preparas el informe nuevo.',
     'Paralelo de verdad'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Tienes dos tareas independientes', 'Un worktree por tarea.'],
    ['Las dos tareas tocan los mismos archivos', 'Mejor en serie: una detrás de otra.'],
    ['Quieres probar dos enfoques de la misma tarea', 'Dos worktrees y te quedas con el mejor.'],
    ['Un subagente va a hacer cambios arriesgados', 'isolation: worktree en su definición.'],
    ['Es una tarea pequeña', 'Sin worktree: no compensa la gestión.'],
  ] },
  alarma: 'paralelizar multiplica también lo que tienes que revisar. Dos agentes trabajando a la vez significa dos conjuntos de cambios que debes entender antes de unir. No lances más sesiones de las que puedes revisar.',
  errores: [
    ['Dos sesiones en la misma carpeta.', 'Un worktree por sesión.'],
    ['Paralelizar tareas que tocan los mismos archivos.', 'En serie, o repartir los archivos.'],
    ['Unir sin revisar.', 'Diff y pruebas de cada rama antes de unir.'],
    ['Repositorio sin commits.', 'Primer commit antes de crear worktrees.'],
    ['Más sesiones de las que puedes revisar.', 'Dos o tres como máximo al principio.'],
  ],
  practica: [
    ['Tu primer worktree', 'En un proyecto de prueba con un commit, lanza claude --worktree prueba y pide un cambio pequeño. Mira la rama y la carpeta que se crean.', 10],
    ['Dos tareas a la vez', 'Lanza dos worktrees con tareas independientes y revisa el diff de cada uno.', 10],
    ['Une y limpia', 'Une una de las ramas a main tras ejecutar las pruebas. Consulta en la documentación de worktrees cómo se eliminan.', 5],
  ],
  esencial: {
    resumen: [
      'Worktree = otra copia de trabajo del repositorio, en su rama y su carpeta.',
      'claude --worktree nombre: sesión aislada; una terminal por tarea.',
      'Solo tareas independientes; revisa y une cada rama por separado.',
      'Un subagente puede trabajar aislado con isolation: worktree.',
    ],
    tabla: { titulo: 'Paralelo o en serie', cab: ['Tareas', 'Cómo'], filas: [
      ['Independientes', 'Worktrees en paralelo'], ['Tocan los mismos archivos', 'En serie'], ['Dos enfoques a comparar', 'Dos worktrees'], ['Pequeña', 'Sin worktree'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Encargo en un worktree', uso: 'Primer mensaje de cada sesión en paralelo.',
        texto: 'Estás en un worktree propio para la tarea [nombre].\nAlcance: solo [archivos o carpetas]; no toques [lo que hace la otra sesión].\nTrabaja por fases con commit en esta rama.\nAl terminar: resumen de cambios, salida de [comando de pruebas] y lista de archivos tocados para revisar antes de unir.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Comandos básicos', uso: 'Chuleta para trabajar en paralelo.',
        texto: '# Sesión aislada de Claude Code\nclaude --worktree absentismo\n\n# Ver los worktrees del repositorio\ngit worktree list\n\n# Revisar los cambios de una rama antes de unir\ngit diff main...[rama]\n\n# Unir a main\ngit switch main\ngit merge [rama]' },
    ],
  },
  repaso: [
    ['¿Qué es un worktree?', 'Una copia de trabajo adicional del mismo repositorio, en otra carpeta y en su propia rama.'],
    ['¿Por qué no abrir dos sesiones en la misma carpeta?', 'Porque editarían los mismos archivos y los cambios se mezclarían.'],
    ['¿Qué tareas no conviene paralelizar?', 'Las que tocan los mismos archivos: generan conflictos.'],
  ],
  masAlla: [
    ['Más detalle en su página', 'La documentación de Claude Code tiene una página propia de worktrees con la limpieza, el archivo .worktreeinclude (para copiar archivos que git no sigue, como un .env local) y otros sistemas de control de versiones.'],
    ['Paralelo con evaluación', 'Dos worktrees con dos enfoques de la misma tarea, y un tercer paso que compara ambos con criterios escritos: es el patrón de paralelización por votación de la lección 06.2, aplicado a código.'],
  ],
  glosario: [
    ['Worktree', 'Copia de trabajo adicional de un repositorio git, en su propia rama.'],
    ['Rama', 'Línea de trabajo independiente dentro de un repositorio.'],
    ['Unir (merge)', 'Incorporar los cambios de una rama a otra.'],
  ],
  fuentes: [
    ['Claude Code · Common workflows (worktrees)', 'https://code.claude.com/docs/en/common-workflows'],
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
  ],
};
