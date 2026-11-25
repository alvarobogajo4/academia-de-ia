// Lección 05.6 · Sesiones largas (formato v5: solo datos)
window.LECCIONES_V5['05-06'] = {
  id: '05-06', modulo: '05', orden: 6,
  titulo: 'Sesiones largas',
  subtitulo: 'Que el trabajo sobreviva al final de cada conversación',
  minutos: 15, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Saber cuándo empezar de cero', 'Una tarea, una conversación; y cuándo una conversación larga ya resta.'],
    ['Guardar el estado fuera', 'Especificación, progreso, historial y reglas en archivos, no en la conversación.'],
    ['Retomar en minutos', 'Con un mensaje de arranque, en Claude Code o en un proyecto de claude.ai.'],
  ],
  idea: {
    texto: [
      'Cada mensaje vuelve a enviar toda la conversación anterior, así que una conversación larga cuesta más y, con el tiempo, responde peor. Resumirla (compactar) ayuda, pero Anthropic observó que no basta: el resumen no siempre transmite instrucciones claras, y una sesión puede acabar a mitad de una tarea sin dejar notas.',
      'La solución es que el estado viva <strong>fuera de la conversación</strong>: qué hay que construir (especificación), qué está hecho y qué sigue (progreso), cada cambio y cómo volver atrás (git) y las reglas permanentes (CLAUDE.md o el proyecto). Con eso, una conversación nueva se pone al día en minutos.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué guardar y dónde', ancho: 560, cab: ['Qué', 'Dónde', 'Quién lo actualiza'], filas: [
      ['Qué hay que construir', 'SPEC.md o lista de requisitos', 'Tú; el agente solo marca el estado'],
      ['Qué está hecho y qué sigue', 'progreso.md', 'El agente, al cerrar cada fase'],
      ['Cada cambio y cómo volver', 'git (commits con mensaje claro)', 'El agente, al cerrar cada fase'],
      ['Reglas permanentes', 'CLAUDE.md o instrucciones del proyecto', 'Tú; añade lo que corriges dos veces'],
      ['Decisiones y su porqué', 'decisiones.md o la especificación', 'Tú, con ayuda del agente'],
    ] },
  },
  pasos: [
    ['Una tarea, una conversación', 'La guía de Claude Code recomienda limpiar la conversación (/clear) entre tareas que no tienen que ver: mejores respuestas y menos consumo.'],
    ['Al cerrar cada fase, anota y guarda', 'progreso.md con lo hecho, lo siguiente y los problemas abiertos, y un commit con mensaje claro.'],
    ['Lo que corriges dos veces, a CLAUDE.md', 'Si una instrucción solo está en la conversación, puede perderse al resumirla. En el archivo se vuelve a leer siempre.'],
    ['Empieza con el mensaje de arranque', 'Lee progreso, historial y especificación; comprueba que lo hecho funciona; sigue con la siguiente pieza (lección 05.3).'],
    ['En claude.ai, lo mismo con un proyecto', 'Pide un resumen de lo acordado, ábrelo en una conversación nueva dentro del proyecto y mantén en el proyecto solo los documentos vigentes.'],
  ],
  regla: 'si algo solo está en la conversación, se perderá. <strong>Lo importante vive en archivos.</strong>',
  antesDespues: [
    ['Llevamos tres horas en esta conversación. Sigue.',
     'Resume lo acordado para continuar en una conversación nueva: objetivo, decisiones tomadas, qué está hecho, qué falta y qué no ha funcionado. Formato: lista. Después actualiza progreso.md con lo mismo.',
     'El estado sale de la conversación antes de cerrarla'],
    ['Al terminar, apunta lo que has hecho.',
     'Al terminar, actualiza progreso.md con tres apartados: Hecho (con la evidencia de cada cosa), Siguiente (la próxima pieza) y Abierto (problemas o dudas). Haz commit con un mensaje que explique qué y por qué.',
     'Un formato fijo que la siguiente sesión sabe leer'],
  ],
  decision: { filas: [
    ['Cambias de tarea', 'Conversación nueva (o /clear en Claude Code).'],
    ['La conversación es larga y responde peor', 'Resumen de lo acordado y conversación nueva.'],
    ['Retomas el trabajo otro día', 'Mensaje de arranque con progreso, historial y especificación.'],
    ['Le vuelves a corregir lo mismo', 'A CLAUDE.md o a las instrucciones del proyecto.'],
    ['Una instrucción se olvida tras resumir', 'Estaba solo en la conversación: pásala a un archivo.'],
    ['No recuerdas por qué se decidió algo', 'Empieza un decisiones.md: decisión, fecha y porqué.'],
  ] },
  alarma: 'si para retomar un proyecto necesitas releer la conversación anterior, el estado no está en archivos. La siguiente sesión, o la siguiente persona, no debería depender de tu memoria.',
  errores: [
    ['Una conversación eterna para todo.', 'Una tarea, una conversación.'],
    ['Confiar solo en el resumen automático.', 'Progreso y reglas en archivos.'],
    ['Un progreso.md que nadie actualiza.', 'Forma parte del cierre de cada fase.'],
    ['Commits sin mensaje o con «cambios».', 'Qué cambió y por qué.'],
    ['Reanudar una sesión antigua sin necesidad.', 'Si no necesitas su historial, una nueva cuesta menos y responde mejor.'],
  ],
  practica: [
    ['Crea tu progreso.md', 'En un proyecto tuyo, con los tres apartados: Hecho, Siguiente y Abierto.', 5],
    ['Resume y empieza de nuevo', 'Elige tu conversación más larga, pide el resumen con la plantilla y continúa en una nueva. Compara la calidad.', 10],
    ['Prueba el mensaje de arranque', 'Al día siguiente, retoma el proyecto solo con el mensaje de arranque. ¿Le faltó algo? Añádelo a los archivos.', 5],
  ],
  esencial: {
    resumen: [
      'Cada mensaje reenvía toda la conversación: larga es más cara y responde peor.',
      'Resumir ayuda, pero no basta: el estado debe vivir en archivos.',
      'Especificación, progreso, git y CLAUDE.md permiten retomar en minutos.',
      'Una tarea, una conversación; lo que corriges dos veces, a CLAUDE.md.',
    ],
    plantillas: [
      { tipo: 'Plantilla', nombre: 'progreso.md', uso: 'Archivo de estado de cualquier proyecto de varias sesiones.',
        texto: '# Progreso de [proyecto]\nÚltima actualización: [fecha]\n\n## Hecho\n- [qué] · comprobado con [evidencia]\n\n## Siguiente\n- [la próxima pieza, con su comprobación]\n\n## Abierto\n- [problemas, dudas o decisiones pendientes]' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Resumen para continuar', uso: 'Antes de cerrar una conversación larga.',
        texto: 'Resume lo acordado para continuar en una conversación nueva:\n- Objetivo\n- Decisiones tomadas (y por qué)\n- Qué está hecho\n- Qué falta, en orden\n- Qué no ha funcionado y por qué\nFormato: lista breve. No incluyas nada que no hayamos acordado.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Cierre de sesión', uso: 'Al final de cada sesión de trabajo con un agente.',
        texto: 'Antes de terminar:\n1. Comprueba que lo hecho funciona y enséñame la evidencia.\n2. Haz commit con un mensaje que explique qué y por qué.\n3. Actualiza progreso.md (Hecho, Siguiente, Abierto).\n4. Si te he corregido algo dos veces, propón la línea para CLAUDE.md.' },
    ],
  },
  repaso: [
    ['¿Por qué una conversación muy larga cuesta más?', 'Porque cada mensaje vuelve a enviar toda la conversación anterior.'],
    ['¿Por qué no basta con el resumen automático?', 'Porque no siempre transmite instrucciones claras y la sesión puede acabar a mitad sin notas; el estado debe estar en archivos.'],
    ['¿Qué tres apartados tiene un buen progreso.md?', 'Hecho (con evidencia), Siguiente y Abierto.'],
  ],
  masAlla: [
    ['Notas estructuradas', 'El artículo de Anthropic sobre ingeniería de contexto describe la técnica de que el agente escriba notas fuera de su contexto (un archivo de progreso o de pendientes) y las vuelva a leer cuando las necesita. Es lo que hace progreso.md.'],
    ['Las instrucciones del chat se pierden al resumir', 'La documentación de Claude Code explica que CLAUDE.md se vuelve a leer del disco después de resumir la conversación, mientras que lo que solo se dijo en el chat puede perderse. Si algo importa, al archivo.'],
    ['Nombrar y retomar sesiones', 'En Claude Code puedes dar nombre a una sesión larga (/rename) y retomarla después (claude --resume). Úsalo cuando necesites su historial; si no, una sesión nueva con el mensaje de arranque es más barata.'],
  ],
  glosario: [
    ['Compactar', 'Resumir automáticamente una conversación larga para que quepa y cueste menos; puede perder detalles.'],
    ['Contexto limpio', 'Empezar una conversación sin el historial anterior, cargando solo los archivos necesarios.'],
    ['Mensaje de arranque', 'Petición estándar para retomar el trabajo leyendo progreso, historial y especificación.'],
  ],
  fuentes: [
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · How Claude remembers your project (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
  ],
};
