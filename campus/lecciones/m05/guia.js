// Guía del módulo 05 (formato v7, 2026-11-27): apertura y cierre del módulo. La pinta campus/js/modulo-v7.js.
window.GUIAS_MODULO['05'] = {
  porque: [
    'En el módulo 03 organizaste tu trabajo diario con Claude. Este módulo trata de lo que pasa cuando el trabajo ya no cabe en una conversación: un proyecto de semanas, con muchas reglas, varias sesiones y un agente como Claude Code que construye por ti.',
    'Es donde la mayoría de los proyectos con IA se tuercen: el agente lo intenta todo a la vez, se da por terminado antes de tiempo u olvida lo que se decidió hace tres sesiones. El método de este módulo (especificar, preparar, repartir las reglas y avanzar por fases) es el que separa una demo de un proyecto que se entrega.',
  ],
  caso: 'Cinco proyectos de un departamento de RR. HH.: la encuesta de clima con 14 Excel sueltos, la revisión mensual del dato maestro del sistema de RR. HH., un generador de certificados para empleados, el informe mensual de plantilla con un CLAUDE.md de 230 líneas y el cuadro de mando de formación que cruza dos sistemas. En la ampliación, el caso real de esta academia.',
  requisitos: [
    'Haber hecho los módulos 02 y 03 (pedir bien y organizar el trabajo), o al menos sus diagnósticos.',
    'Tener Claude Code instalado (en el portátil de empresa, si está aprobado) y saber abrir una carpeta con él.',
    'Nociones de git: qué es un commit. Si no, la lección 05.1 te da lo justo.',
  ],
  diagnostico: [
    { l: '05-01', p: 'Arrancas un proyecto con exportaciones del sistema de RR. HH. ¿Dónde van los originales?',
      o: ['Junto a los informes que genera Claude', 'En una carpeta de solo lectura, fuera de git; Claude trabaja con copias', 'Dentro del repositorio, para no perderlos', 'En CLAUDE.md'], c: 1 },
    { l: '05-02', p: '¿Cuál es un requisito de verdad?',
      o: ['«Que detecte bien los errores»', '«Toda baja anterior a su alta aparece en la lista; se comprueba con 2 casos sembrados»', '«Que sea fiable y rápido»', '«Que se integre con todo»'], c: 1 },
    { l: '05-03', p: '¿Qué debe hacer la primera sesión de un proyecto de semanas?',
      o: ['Construir lo máximo posible', 'Preparar: estructura, progreso, cómo arrancar y probar, primer commit y plan por fases', 'Leer todo y resumirlo', 'Probar varias tecnologías'], c: 1 },
    { l: '05-04', p: 'Claude a veces pone nombres en los informes, y es inaceptable. ¿Qué haces?',
      o: ['Escribir la regla en mayúsculas', 'Dejar la regla con su porqué y añadir un hook que bloquee las salidas con nombres', 'Repetirla en cada mensaje', 'Cambiar de modelo'], c: 1 },
    { l: '05-05', p: 'Claude dice «el script no da errores; la fase está terminada». ¿Qué pides?',
      o: ['Nada', 'La evidencia contra una cifra conocida, el commit y el progreso actualizado', 'Que lo repase', 'Pasar a la siguiente fase'], c: 1 },
  ],
  sintesis: {
    ideas: [
      'Antes de construir, un esqueleto: originales en solo lectura, CLAUDE.md corto, git y permisos con varias capas.',
      'Una especificación de una o dos páginas fija qué es «terminado»: requisitos con su comprobación y un «no entra».',
      'El primer mensaje prepara (andamiaje y plan); cada sesión siguiente se pone al día, comprueba lo anterior y hace una sola pieza.',
      'Cada regla en el sitio de su alcance; lo inaceptable, con candado; las contradicciones, con prioridad escrita.',
      'Fases verticales, lo incierto primero y cada fase cerrada con evidencia, commit y progreso.',
    ],
    decision: { titulo: 'Qué lección aplicar según el problema', cab: ['Si te pasa…', 'Vuelve a'], filas: [
      ['Los archivos están mezclados y no sabes cuál es el bueno', '05.1 · Arrancar un proyecto'],
      ['El agente dice «terminado» y falta la mitad', '05.2 · Especificar'],
      ['Cada sesión empieza con «te recuerdo que…»', '05.3 · El prompt inicial'],
      ['Claude incumple una regla que está escrita', '05.4 · Muchas reglas'],
      ['Llevas tres sesiones con la misma fase', '05.5 · Trabajar por fases'],
    ] },
  },
  proyecto: {
    titulo: 'Un proyecto de semanas, arrancado y en marcha',
    enunciado: 'Elige un proyecto real de tu trabajo que dure varias semanas (la revisión del dato maestro, el cuadro de mando de formación, el informe de plantilla automatizado) y llévalo con Claude Code hasta cerrar su primera fase, con datos ficticios que imiten tus exportaciones del sistema de RR. HH. Es la suma de los entregables del módulo, aplicada a un solo proyecto.',
    entrega: [
      'El esqueleto: carpetas, CLAUDE.md recortado, .gitignore y permisos (05.1).',
      'La SPEC.md con requisitos comprobables y casos sembrados (05.2).',
      'El primer mensaje, el mensaje de arranque y progreso.md tras dos sesiones (05.3).',
      'El inventario de reglas con sus candados y prioridades (05.4).',
      'El plan por fases y la evidencia de cierre de la fase 1: comando, salida, commit (05.5).',
    ],
    rubrica: [
      ['Arranque', 'Archivos mezclados, sin git.', 'Esqueleto completo y permisos.', 'Y originales en solo lectura con una prueba que cuadra cifras.'],
      ['Especificación', 'Deseos.', 'Requisitos con su comprobación y «no entra».', 'Y casos sembrados que cualquiera puede repetir.'],
      ['Sesiones', 'Cada sesión empieza de cero.', 'Primer mensaje que prepara y arranque estándar.', 'Y progreso.md que permite retomarlo a otra persona.'],
      ['Reglas', 'Todo en CLAUDE.md, con énfasis.', 'Reglas repartidas y candados para lo inaceptable.', 'Y sin contradicciones, con prioridad escrita.'],
      ['Fases', 'Por capas o sin cierre.', 'Verticales, cerradas con evidencia y commit.', 'Y lo más incierto al principio, con su porqué.'],
    ],
    revisar: 'Actúa como tech lead que va a heredar este proyecto. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<proyecto>\n[pega aquí el árbol de carpetas, CLAUDE.md, SPEC.md, los mensajes, progreso.md, el inventario de reglas y la evidencia de la fase 1]\n</proyecto>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime si podrías continuar la fase 2 mañana sin preguntar nada a quien lo montó, y qué te faltaría.',
  },
};
