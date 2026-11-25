// Lección 10.4 · Conversaciones: seguir, retomar o empezar de cero (formato v5: solo datos)
// Fuentes: Claude Code · Best practices y Common workflows (--continue, --resume, /clear, /compact, /rename). Verificadas el 2026-11-26.
window.LECCIONES_V5['10-04'] = {
  id: '10-04', modulo: '10', orden: 4,
  titulo: 'Seguir, retomar o empezar de cero',
  subtitulo: 'Cuándo continuar la misma conversación, cuándo retomarla otro día y cuándo limpiar y empezar de nuevo',
  minutos: 15, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Elegir entre seguir, retomar o limpiar', 'Según la tarea, el tiempo y cómo va la conversación.'],
    ['Usar las órdenes de sesión', '--continue, --resume, /clear, /compact y /rename.'],
    ['Saber cuándo rendirse', 'Tras dos correcciones fallidas, limpiar y pedir mejor.'],
  ],
  idea: {
    texto: [
      'Una conversación con un agente acumula todo: lo que pediste, lo que leyó, lo que se equivocó. Eso ayuda mientras trabajas en lo mismo y estorba en cuanto cambias de tarea (lección 01.3). Por eso hay tres decisiones distintas. <strong>Seguir</strong>: misma tarea, la conversación va bien. <strong>Retomar</strong>: la misma tarea otro día, con <code>claude --continue</code> (la última sesión de esa carpeta) o <code>claude --resume</code> (eliges de una lista). <strong>Empezar de cero</strong>: <code>/clear</code> cuando cambias de tarea o la conversación se ha torcido.',
      'La guía de buenas prácticas da una regla muy útil: si llevas <strong>dos correcciones sin éxito</strong> sobre lo mismo, una tercera corrección rara vez funciona; es mejor <code>/clear</code> y una petición nueva que incluya lo aprendido. Y si la conversación es larga pero va bien, <code>/compact</code> la resume para seguir con menos contexto.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué hacer con la conversación', ancho: 640, cab: ['Situación', 'Decisión', 'Cómo'], filas: [
      ['Misma tarea y va bien', 'Seguir', 'Siguiente paso, sin repetir contexto'],
      ['Misma tarea, otro día', 'Retomar', 'claude --continue o --resume'],
      ['Conversación larga pero útil', 'Compactar', '/compact (con el foco que quieras)'],
      ['Tarea nueva', 'Empezar de cero', '/clear y mensaje de arranque'],
      ['Dos correcciones fallidas', 'Empezar de cero', '/clear y petición nueva con lo aprendido'],
    ] },
  },
  pasos: [
    ['Pregúntate si es la misma tarea', 'Sí → seguir o retomar. No → /clear.'],
    ['Cuenta las correcciones', 'A la segunda fallida sobre lo mismo, para.'],
    ['Escribe lo aprendido', '«Ya probamos X y falló porque Y». Eso va en la petición nueva.'],
    ['Limpia y arranca', '/clear y el mensaje de arranque (lee CLAUDE.md y progreso.md).'],
    ['Pon nombre a las sesiones largas', '/rename, para encontrarlas al retomar.'],
  ],
  regla: '<strong>misma tarea → seguir o retomar; tarea nueva o dos fallos → /clear</strong> y una petición mejor.',
  antesDespues: [
    ['Cuarta corrección en la misma conversación: «que no, que el botón tiene que ir arriba».',
     '/clear y: «En la cabecera de la lección, añade el botón X arriba a la derecha. Ya probamos ponerlo en el pie y no se veía en móvil. No toques el resto de la cabecera».',
     'Petición nueva con lo aprendido'],
    ['Abrir Claude Code al día siguiente y explicar el proyecto otra vez.',
     'claude --continue (o --resume y elegir la sesión) y «seguimos: ¿dónde estábamos?».',
     'Retomar sin repetir'],
  ],
  decision: { cab: ['Si…', 'Usa'], filas: [
    ['Vuelves a la última sesión de esa carpeta', 'claude --continue.'],
    ['Quieres elegir una sesión anterior', 'claude --resume (o /resume dentro).'],
    ['Cambias de tarea', '/clear.'],
    ['La sesión es larga pero va bien', '/compact.'],
    ['Llevas dos correcciones fallidas', '/clear y petición nueva.'],
  ] },
  alarma: 'retomar una sesión antigua recupera también sus errores y malentendidos. Si la última vez acabó mal, es mejor empezar limpio con un buen mensaje de arranque que retomarla.',
  errores: [
    ['Una conversación eterna para todo.', 'Una por tarea.'],
    ['Corregir cinco veces lo mismo.', 'A la segunda, /clear.'],
    ['Repetir el contexto cada día.', '--continue o archivos de estado.'],
    ['Retomar una sesión que acabó mal.', 'Empezar limpio.'],
  ],
  practica: [
    ['Retoma', 'Mañana, abre tu proyecto con claude --continue y comprueba qué recuerda.', 5],
    ['Practica la regla de dos', 'En tu próxima corrección fallida, para, escribe lo aprendido y haz /clear con la petición nueva.', 10],
    ['Nombra sesiones', 'Pon nombre con /rename a tus dos sesiones principales y recupéralas con --resume.', 5],
  ],
  esencial: {
    resumen: [
      'Seguir (misma tarea), retomar (otro día) o empezar de cero (tarea nueva o conversación torcida).',
      '--continue: última sesión; --resume: elegir sesión; /clear: limpiar; /compact: resumir.',
      'Dos correcciones fallidas → /clear y petición nueva con lo aprendido.',
      'No retomes sesiones que acabaron mal.',
    ],
    tabla: { titulo: 'Órdenes de sesión', cab: ['Orden', 'Para qué'], filas: [
      ['claude --continue', 'Retomar la última'], ['claude --resume', 'Elegir una anterior'], ['/clear', 'Empezar de cero'], ['/compact', 'Resumir y seguir'], ['/rename', 'Nombrar la sesión'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Petición nueva tras dos fallos', uso: 'Después de /clear.',
        texto: 'Objetivo: [qué quiero].\nYa probamos [intento 1] y [intento 2]; fallaron porque [motivo].\nRestricciones: [qué no tocar].\nSe comprueba así: [evidencia].\nAntes de cambiar nada, propón un enfoque distinto a los anteriores.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre --continue y --resume?', '--continue retoma la última sesión de la carpeta; --resume te deja elegir de una lista.'],
    ['¿Qué haces tras dos correcciones fallidas?', '/clear y una petición nueva que incluya lo aprendido.'],
    ['¿Para qué sirve /compact?', 'Para resumir una conversación larga que va bien y seguir con menos contexto.'],
  ],
  masAlla: [
    ['En el chat también', 'En claude.ai la regla es la misma: conversación nueva por tarea y, tras dos correcciones fallidas, una petición nueva con lo aprendido (lección 02.3).'],
    ['Sesiones con nombre', 'La guía menciona /rename para dar nombre a una sesión y encontrarla después; la página de sesiones de la documentación explica más opciones.'],
  ],
  glosario: [
    ['/clear', 'Orden que vacía la conversación para empezar una tarea limpia.'],
    ['/compact', 'Orden que resume la conversación para seguir con menos contexto.'],
    ['--continue / --resume', 'Opciones para retomar sesiones anteriores al abrir Claude Code.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Common workflows', 'https://code.claude.com/docs/en/common-workflows'],
  ],
};
