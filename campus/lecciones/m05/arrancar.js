// Lección 05.1 · Arrancar un proyecto (formato v5: solo datos)
window.LECCIONES_V5['05-01'] = {
  id: '05-01', modulo: '05', orden: 1,
  titulo: 'Arrancar un proyecto',
  subtitulo: 'Quince minutos de preparación que ahorran semanas: carpetas, CLAUDE.md, git y permisos desde el primer día',
  minutos: 15, minPractica: 25, dominios: ['D2'],
  aprender: [
    ['Montar el esqueleto', 'Carpetas con un papel claro: originales que no se tocan, trabajo, salidas y pruebas.'],
    ['Escribir el primer CLAUDE.md', 'Generarlo con /init y recortarlo a lo que Claude no puede deducir.'],
    ['Proteger desde el día uno', 'Git como punto de vuelta, secretos fuera y permisos que bloquean lo peligroso.'],
  ],
  idea: {
    texto: [
      'Claude trabaja mucho mejor en un proyecto que ya sabe dónde va cada cosa: qué archivos son originales y no se tocan, dónde se trabaja, dónde salen los resultados y qué reglas aplican. Si ese orden no existe al principio, Claude lo improvisa en cada sesión, y cada sesión lo improvisa distinto.',
      'Arrancar bien tiene cuatro piezas: <strong>carpetas</strong> con un papel claro, un <strong>CLAUDE.md</strong> corto, <strong>git</strong> para poder volver atrás y <strong>permisos</strong> que bloquean lo que nunca debe pasar. La documentación de Claude Code distingue además dónde vive cada archivo de instrucciones y si se comparte con el equipo.',
    ],
    visual: { tipo: 'tabla', titulo: 'Los archivos de arranque y si van al repositorio', ancho: 560, cab: ['Archivo', 'Para qué', '¿En git?'], filas: [
      ['CLAUDE.md', 'Reglas del proyecto: comandos, convenciones y trampas', 'Sí, lo comparte el equipo'],
      ['CLAUDE.local.md', 'Tus preferencias personales en este proyecto', 'No (en .gitignore)'],
      ['~/.claude/CLAUDE.md', 'Tus reglas en todos tus proyectos', 'No: vive en tu usuario'],
      ['.claude/settings.json', 'Permisos y hooks del proyecto', 'Sí'],
      ['.env', 'Claves y contraseñas', 'Nunca'],
      ['.gitignore', 'Qué no se sube al repositorio', 'Sí'],
    ] },
  },
  pasos: [
    ['Crea las carpetas', 'Usa la estructura tipo de la lección 05.3: datos/originales (solo lectura), datos/trabajo, salidas, pruebas y los archivos de estado.'],
    ['Inicia git y el .gitignore', 'git init y un .gitignore que deje fuera .env, los datos personales y lo que se genera. El primer commit es tu primer punto de vuelta.'],
    ['Genera CLAUDE.md con /init y recórtalo', 'La guía de Claude Code propone generar un primer archivo con /init y después quitar líneas: quédate con comandos, convenciones y trampas.'],
    ['Pon los permisos del proyecto', 'En .claude/settings.json: prohibir leer .env y borrar en masa; pedir confirmación antes de commits o cambios de rama.'],
    ['Comprueba antes de trabajar', 'Pregunta «¿Qué sabes de este proyecto y qué no puedes hacer?». Si la respuesta no encaja, ajusta CLAUDE.md o los permisos.'],
  ],
  regla: 'antes de la primera tarea, el proyecto ya sabe <strong>dónde va cada cosa y qué no se toca</strong>.',
  antesDespues: [
    ['Escritorio/informe-rotacion/ con 14 Excel sueltos: datos.xlsx, datos_v2.xlsx, final_bueno_v3.xlsx…',
     'informe-rotacion/\n├── CLAUDE.md\n├── datos/originales/   ← exportación de People Connect, solo lectura\n├── datos/trabajo/      ← copias con las que trabaja Claude\n├── salidas/            ← informes generados (fuera de git)\n└── pruebas/            ← comprobaciones de las cifras',
     'Cada archivo tiene un sitio y un papel'],
    ['Un CLAUDE.md generado de 300 líneas que describe cada archivo.',
     '## Comandos\n- Generar informe: python src/informe.py\n- Comprobar cifras: python pruebas/cuadrar.py\n## Convenciones\n- Rotación = bajas voluntarias / plantilla media, porque es la definición del comité.\n## Trampas\n- La exportación trae las fechas como texto dd/mm/aaaa.',
     'Solo lo que Claude no puede deducir leyendo el proyecto'],
  ],
  decision: { filas: [
    ['Es una tarea de una tarde', 'Basta una carpeta con copias de los datos; sin más ceremonia.'],
    ['Volverás a él durante semanas', 'Esqueleto completo: carpetas, git, CLAUDE.md y permisos.'],
    ['Hay datos personales', 'Originales fuera de git y solo lectura; trabajo con copias seudonimizadas.'],
    ['Hay claves o contraseñas', 'En .env, en .gitignore y con permiso que prohíbe leerlo.'],
    ['Trabajas con otras personas', 'CLAUDE.md y settings.json en git; tus preferencias, en CLAUDE.local.md.'],
    ['Claude toca lo que no debe', 'Un permiso que lo bloquee, no solo una línea en CLAUDE.md (lección 05.4).'],
  ] },
  alarma: 'si los datos originales están en la misma carpeta en la que Claude escribe, tarde o temprano se modificarán. Sepáralos desde el primer día y trabaja siempre con copias.',
  errores: [
    ['Empezar a pedir sin estructura.', 'Quince minutos de esqueleto antes de la primera tarea.'],
    ['Sin git hasta que algo se rompe.', 'git init y primer commit el primer día.'],
    ['Claves en el código o en CLAUDE.md.', 'En .env, fuera de git y con lectura prohibida.'],
    ['Un CLAUDE.md enorme generado y sin recortar.', 'Recórtalo a comandos, convenciones y trampas.'],
    ['Originales mezclados con el trabajo.', 'datos/originales en solo lectura y copias en datos/trabajo.'],
  ],
  practica: [
    ['Monta el esqueleto de un proyecto real', 'Elige un informe que repites y crea su estructura con la plantilla. Mueve los archivos sueltos a su sitio.', 15],
    ['Genera y recorta tu CLAUDE.md', 'Con /init en Claude Code (o a mano). Quita todo lo que Claude pueda deducir. Apunta cuántas líneas quedan.', 5],
    ['Pon los permisos', 'Copia el settings.json mínimo y prueba a pedir que lea .env: debe negarse.', 5],
  ],
  esencial: {
    resumen: [
      'Cuatro piezas de arranque: carpetas con papel claro, CLAUDE.md corto, git y permisos.',
      'Originales en solo lectura y separados; Claude trabaja con copias.',
      'CLAUDE.md con /init y recortado: comandos, convenciones y trampas.',
      'Secretos en .env, fuera de git y con lectura prohibida.',
    ],
    tabla: { titulo: 'Archivos de arranque', cab: ['Archivo', '¿En git?'], filas: [
      ['CLAUDE.md', 'Sí'], ['CLAUDE.local.md', 'No'], ['.claude/settings.json', 'Sí'], ['.env', 'Nunca'], ['.gitignore', 'Sí'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Crear el esqueleto de un proyecto', uso: 'Primer mensaje en Claude Code para un proyecto nuevo.',
        texto: 'Vamos a arrancar el proyecto [nombre]: [objetivo en una frase].\nCrea esta estructura: CLAUDE.md, SPEC.md, progreso.md, datos/originales, datos/trabajo, salidas, pruebas y .claude/settings.json.\nCrea un .gitignore que deje fuera .env, datos/ y salidas/.\nInicia git y haz el primer commit «Esqueleto del proyecto».\nNo toques nada fuera de esta carpeta. Al terminar, enséñame el árbol de carpetas.' },
      { tipo: 'Plantilla', secundaria: true, nombre: '.gitignore para proyectos con datos', uso: 'Para que ni secretos ni datos personales lleguen al repositorio.',
        texto: '# Secretos: nunca al repositorio\n.env\n.env.*\n\n# Datos personales y exportaciones\ndatos/\n\n# Lo que se genera\nsalidas/\n\n# Preferencias personales\nCLAUDE.local.md\n.claude/settings.local.json' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'settings.json mínimo (permisos)', uso: 'Permisos de proyecto en .claude/settings.json.',
        texto: '{\n  "permissions": {\n    "ask": [\n      "Bash(git commit *)",\n      "Bash(git push *)"\n    ],\n    "deny": [\n      "Bash(rm -rf *)",\n      "Bash(git push --force *)",\n      "Read(./.env)",\n      "Read(./.env.*)"\n    ]\n  }\n}' },
    ],
  },
  repaso: [
    ['¿Por qué separar datos/originales de datos/trabajo?', 'Para que los originales no se modifiquen nunca: Claude trabaja con copias y siempre puedes volver a la fuente.'],
    ['¿Qué diferencia hay entre CLAUDE.md y CLAUDE.local.md?', 'CLAUDE.md son las reglas del proyecto y se comparten en git; CLAUDE.local.md son tus preferencias personales y no se suben.'],
    ['¿Dónde van las claves y cómo se protegen?', 'En .env, fuera de git (.gitignore) y con un permiso que prohíbe leerlo.'],
  ],
  masAlla: [
    ['Dónde vive cada CLAUDE.md', 'Según la documentación de Claude Code, hay instrucciones de organización (gestionadas por la empresa), de usuario (~/.claude/CLAUDE.md), de proyecto (CLAUDE.md, compartido) y locales (CLAUDE.local.md, personal). Se suman de lo más general a lo más concreto.'],
    ['Los permisos de proyecto son del equipo', 'El archivo .claude/settings.json se sube al repositorio y aplica a todas las personas del proyecto; tus ajustes personales van en .claude/settings.local.json, que no se comparte.'],
    ['Este mismo proyecto', 'La academia que estás usando arrancó así: CLAUDE.md, permisos que prohíben borrar en masa y leer .env, un hook que comprueba cada archivo JavaScript y git desde el primer día. Lo verás en la lección 05.A1.'],
  ],
  glosario: [
    ['Esqueleto', 'Estructura inicial de un proyecto: carpetas, archivos de instrucciones, git y permisos.'],
    ['.gitignore', 'Lista de archivos y carpetas que git no debe subir al repositorio.'],
    ['.env', 'Archivo local con claves y contraseñas; nunca se comparte.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · How Claude remembers your project (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
  ],
};
