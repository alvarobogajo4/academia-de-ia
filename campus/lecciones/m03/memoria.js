// Lección 03.2 · La memoria (formato v5: solo datos)
// Fuente: Claude Help Center · Use Claude's chat search and memory (verificada el 2026-11-25).
window.LECCIONES_V5['03-02'] = {
  id: '03-02', modulo: '03', orden: 2,
  titulo: 'La memoria',
  subtitulo: 'Qué recuerda Claude entre conversaciones, cómo revisarlo y cuándo trabajar sin memoria',
  minutos: 15, minPractica: 15, dominios: ['D5'],
  aprender: [
    ['Distinguir memoria y búsqueda en chats', 'Lo que Claude guarda como temas y lo que busca en conversaciones anteriores.'],
    ['Controlarla', 'Ver, editar, borrar, pausar y separar la memoria de cada proyecto.'],
    ['Saber cuándo apagarla', 'Chats sin memoria o de incógnito para temas que no deben quedar.'],
  ],
  idea: {
    texto: [
      'Claude puede recordar entre conversaciones de dos formas. La <strong>memoria</strong> guarda información como temas mientras habláis (o cuando le dices «recuerda esto»), y la usa en conversaciones futuras. La <strong>búsqueda en chats</strong> (planes de pago) le permite buscar en conversaciones anteriores cuando se lo pides; aparece como una herramienta que ves usar.',
      'Cada <strong>proyecto tiene su propia memoria</strong>, y puedes separarla por completo de la de tu cuenta. Puedes ver y editar lo que recuerda en Ajustes, pausarla o borrarla. Y para lo que no debe quedar, existen el chat sin memoria y el <strong>chat de incógnito</strong>, que no se guarda en el historial ni en la memoria.',
    ],
    visual: { tipo: 'tabla', titulo: 'Controles de memoria', ancho: 620, cab: ['Control', 'Qué hace'], filas: [
      ['Gestionar (Ajustes › Tu Claude)', 'Ver, editar o borrar los temas guardados'],
      ['«Recuerda esto» / «olvida esto»', 'Pedirlo en la propia conversación'],
      ['Memoria del proyecto', 'Cada proyecto recuerda por separado; puedes desligarla de la cuenta'],
      ['Pausar', 'Deja de usar y añadir memoria, sin borrarla'],
      ['Restablecer', 'Borra toda la memoria de forma permanente'],
      ['Incógnito', 'Conversación que no se guarda ni se recuerda'],
    ] },
  },
  pasos: [
    ['Revisa lo que recuerda', 'Ajustes › Tu Claude › Gestionar. Lee los temas y corrige lo que esté mal.'],
    ['Enséñale lo útil', '«Recuerda que trabajo con exportaciones de People Connect y que mi comité define rotación así…».'],
    ['Separa por proyectos', 'En proyectos sensibles, desactiva usar la memoria de la cuenta.'],
    ['Usa incógnito para lo delicado', 'Temas que no quieres que influyan después.'],
    ['Revisa cada mes', 'Borra lo que ya no es cierto.'],
  ],
  regla: 'la memoria es útil si <strong>la revisas</strong>: lo que recuerda mal se repite en cada conversación.',
  antesDespues: [
    ['Claude sigue usando la definición antigua de absentismo que cambió el comité hace tres meses.',
     'Revisar la memoria, borrar el tema antiguo y decir «recuerda la nueva definición: …». Mejor aún: la definición en las instrucciones del proyecto.',
     'Revisar lo que recuerda'],
    ['Una consulta sobre una situación personal delicada influye en respuestas posteriores.',
     'Hacer ese tipo de consultas en un chat de incógnito.',
     'Lo que no debe quedar, sin memoria'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Es una preferencia estable', 'Memoria o instrucciones del perfil.'],
    ['Es una regla de un tema', 'Instrucciones del proyecto (más fiable que la memoria).'],
    ['No quieres que influya después', 'Incógnito o chat sin memoria.'],
    ['El proyecto es sensible', 'Memoria del proyecto separada de la cuenta.'],
    ['Necesitas algo de una conversación antigua', 'Búsqueda en chats.'],
  ] },
  alarma: 'en cuentas de empresa, la memoria la controla también la organización: los propietarios pueden activarla o desactivarla para todos. Pregunta la política de tu empresa antes de contar con ella.',
  errores: [
    ['No revisar nunca la memoria.', 'Revisión mensual.'],
    ['Reglas críticas solo en la memoria.', 'Por escrito en instrucciones o CLAUDE.md.'],
    ['Temas delicados en chats normales.', 'Incógnito.'],
    ['Mezclar memoria de proyectos distintos.', 'Separar la memoria del proyecto.'],
  ],
  practica: [
    ['Audita tu memoria', 'Abre Gestionar y clasifica los temas en «correcto», «corregir» y «borrar».', 10],
    ['Prueba el incógnito', 'Haz una consulta en incógnito y comprueba que no aparece en el historial.', 5],
  ],
  esencial: {
    resumen: [
      'Memoria: temas guardados de vuestras conversaciones. Búsqueda en chats: buscar en conversaciones anteriores.',
      'Cada proyecto tiene su memoria y se puede separar de la cuenta.',
      'Se ve y edita en Ajustes; se puede pausar o restablecer.',
      'Incógnito: no se guarda en historial ni memoria.',
    ],
    tabla: { titulo: 'Memoria o instrucciones', cab: ['Información', 'Mejor en'], filas: [
      ['Preferencias que Claude va aprendiendo', 'Memoria'], ['Reglas que deben cumplirse', 'Instrucciones'], ['Algo puntual y delicado', 'Incógnito'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Enseñar algo a la memoria', uso: 'Cuando quieres que lo tenga en cuenta siempre.',
        texto: 'Recuerda esto para futuras conversaciones: [dato estable sobre tu trabajo o tus preferencias].\nNo guardes datos de personas concretas.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Revisar lo que recuerda', uso: 'Revisión mensual.',
        texto: '¿Qué recuerdas de mí y de mi trabajo? Enuméralo en una lista.\nDespués: olvida [lo que ya no es cierto] y recuerda [la versión correcta].' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre memoria y búsqueda en chats?', 'La memoria guarda temas que se usan en conversaciones futuras; la búsqueda consulta conversaciones anteriores cuando se pide.'],
    ['¿Qué es un chat de incógnito?', 'Una conversación que no se guarda en el historial ni en la memoria.'],
    ['¿Dónde pondrías una regla que debe cumplirse siempre en un tema?', 'En las instrucciones del proyecto, no solo en la memoria.'],
  ],
  masAlla: [
    ['Lo que nunca se guarda', 'Según el centro de ayuda, por defecto no se guardan temas sensibles (salud, política, religión…) salvo que lo permitas, y algunos datos no se guardan nunca, como números de documentos oficiales o de cuentas financieras.'],
    ['Memoria en Cowork', 'Las sesiones de Cowork en la nube comparten memoria con el chat; las sesiones locales no.'],
    ['Memoria automática en Claude Code', 'Claude Code también puede guardar por su cuenta lo que aprende de un proyecto (preferencias, decisiones, rutas) en archivos de memoria que vuelve a leer en las sesiones siguientes. Revísalos de vez en cuando como revisarías tu CLAUDE.md. Se gestiona y se desactiva desde /memory, con el ajuste autoMemoryEnabled o con la variable CLAUDE_CODE_DISABLE_AUTO_MEMORY.'],
  ],
  glosario: [
    ['Memoria', 'Información que Claude guarda de vuestras conversaciones para usarla después.'],
    ['Incógnito', 'Modo de conversación que no queda en el historial ni en la memoria.'],
  ],
  fuentes: [
    ['Claude Help Center · Use Claude’s chat search and memory', 'https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context'],
  ],
};
