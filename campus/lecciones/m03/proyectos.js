// Lección 03.3 · Proyectos bien montados (formato v5: solo datos)
// Fuentes: Claude Help Center · What are projects? y RAG for projects (verificadas el 2026-11-25).
window.LECCIONES_V5['03-03'] = {
  id: '03-03', modulo: '03', orden: 3,
  titulo: 'Proyectos bien montados',
  subtitulo: 'Un espacio por tema con sus instrucciones, sus documentos y su memoria',
  minutos: 20, minPractica: 25, dominios: ['D2', 'D5'],
  aprender: [
    ['Saber qué aporta un proyecto', 'Conversaciones agrupadas con instrucciones, conocimiento y memoria propios.'],
    ['Montarlo bien', 'Instrucciones cortas, pocos documentos de referencia y bien nombrados.'],
    ['Compartirlo con el equipo', 'Permisos de ver o editar en planes de equipo y empresa.'],
  ],
  idea: {
    texto: [
      'Un <strong>proyecto</strong> es un espacio de trabajo con sus propias conversaciones y su <strong>base de conocimiento</strong>: documentos, textos o código que Claude usa como contexto en todas las conversaciones del proyecto. Tiene además sus <strong>instrucciones</strong> (que solo aplican dentro) y su <strong>memoria</strong>.',
      'Cuando el conocimiento crece hasta acercarse al límite del contexto, en los planes de pago Claude cambia solo a un <strong>modo de búsqueda</strong> (RAG): en lugar de leerlo todo, busca en los documentos lo relevante para cada pregunta. Amplía mucho la capacidad, pero significa que ya no «tiene todo delante»: documentos claros y bien nombrados se encuentran mejor.',
    ],
    visual: { tipo: 'tabla', titulo: 'Anatomía de un proyecto de People Analytics', ancho: 620, cab: ['Pieza', 'Qué pondrías'], filas: [
      ['Nombre', 'People Analytics · Informes mensuales'],
      ['Instrucciones', 'Definiciones de indicadores, formato de salida, reglas de datos personales'],
      ['Conocimiento', 'Diccionario de campos de People Connect, plantilla del informe, dos informes de ejemplo'],
      ['Conversaciones', 'Una por informe o por análisis'],
      ['Compartir', 'Equipo de People Analytics con permiso de ver o editar'],
    ] },
  },
  pasos: [
    ['Un proyecto por tema estable', 'Informes mensuales, encuesta de clima, formación del equipo… no uno por conversación.'],
    ['Instrucciones cortas', 'Lo que aplica a todo el proyecto: definiciones, formato y reglas.'],
    ['Pocos documentos de referencia', 'Los que se usan siempre; el resto se adjunta en la conversación que lo necesite.'],
    ['Nombres que digan qué es', 'diccionario-campos-peopleconnect.md, no doc1.pdf.'],
    ['Una conversación por tarea', 'Dentro del proyecto, igual que fuera (lección 01.3).'],
  ],
  regla: 'un proyecto por tema, con <strong>instrucciones cortas y el conocimiento que se usa siempre</strong>.',
  antesDespues: [
    ['Un proyecto «Trabajo» con 35 documentos de todo tipo y sin instrucciones.',
     'Tres proyectos (informes, clima, formación), cada uno con 3-6 documentos de referencia y 10-15 líneas de instrucciones.',
     'Un tema, un proyecto'],
    ['Documentos llamados «Exportación final (2).xlsx» e «info.pdf».',
     'diccionario-campos-peopleconnect.md, definiciones-indicadores.md y plantilla-informe-mensual.docx.',
     'Nombres que se encuentran'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Repites contexto sobre un tema', 'Crea un proyecto para ese tema.'],
    ['Un documento se usa siempre', 'Conocimiento del proyecto.'],
    ['Un documento se usa una vez', 'Adjúntalo en la conversación.'],
    ['El conocimiento es muy grande', 'Documentos claros y bien nombrados: Claude buscará en ellos.'],
    ['El equipo trabaja el mismo tema', 'Comparte el proyecto (planes de equipo o empresa).'],
  ] },
  alarma: 'lo que subes al conocimiento de un proyecto compartido lo ven todas las personas con acceso. Nunca subas exportaciones con datos personales: usa diccionarios de campos, plantillas y datos agregados o ficticios.',
  errores: [
    ['Un proyecto para todo.', 'Un proyecto por tema.'],
    ['Instrucciones larguísimas.', 'Lo que aplica a todo; lo demás en skills.'],
    ['Subir todo «por si acaso».', 'Lo que se usa siempre.'],
    ['Exportaciones con datos personales en el conocimiento.', 'Diccionarios, plantillas y datos ficticios.'],
  ],
  practica: [
    ['Monta tu proyecto principal', 'Crea «People Analytics · Informes» con instrucciones (plantilla) y tres documentos de referencia sin datos personales.', 15],
    ['Pruébalo', 'Pide un informe con datos ficticios y comprueba que usa las definiciones sin que se las repitas.', 10],
  ],
  esencial: {
    resumen: [
      'Proyecto = conversaciones + instrucciones + conocimiento + memoria propios.',
      'Instrucciones cortas; conocimiento que se usa siempre; nombres claros.',
      'Con mucho conocimiento, Claude busca en él (RAG) en los planes de pago.',
      'Compartir: planes de equipo y empresa, con permiso de ver o editar.',
    ],
    tabla: { titulo: 'Qué va en el conocimiento', cab: ['Sí', 'No'], filas: [
      ['Diccionario de campos', 'Exportaciones con datos personales'], ['Definiciones de indicadores', 'Documentos de un solo uso'], ['Plantillas y ejemplos', 'Versiones antiguas'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Instrucciones de un proyecto de People Analytics', uso: 'Instrucciones del proyecto.',
        texto: 'Este proyecto es para [tema] del equipo de People Analytics.\nDatos: exportaciones de People Connect; el diccionario de campos está en el conocimiento.\nDefiniciones:\n- Rotación = bajas voluntarias / plantilla media del periodo.\n- [otro indicador] = [fórmula].\nFormato: conclusión primero; tabla con cifra, periodo y fuente.\nReglas: nunca nombres ni IDs de empleados; si falta un dato, pregúntalo.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Primera conversación del proyecto', uso: 'Para comprobar que el proyecto está bien montado.',
        texto: 'Antes de empezar: resume en 5 líneas qué sabes de este proyecto (definiciones, datos, formato y reglas) y qué te falta para trabajar bien.' },
    ],
  },
  repaso: [
    ['¿Qué tiene un proyecto que no tiene una conversación suelta?', 'Instrucciones, conocimiento y memoria propios que aplican a todas sus conversaciones.'],
    ['¿Qué ocurre cuando el conocimiento es muy grande?', 'En los planes de pago Claude pasa a buscar en él (RAG) en lugar de leerlo todo.'],
    ['¿Por qué no subir exportaciones al conocimiento?', 'Porque contienen datos personales y todo el que accede al proyecto los vería y se usarían en todas las conversaciones.'],
  ],
  masAlla: [
    ['Capacidad ampliada', 'Según el centro de ayuda, el modo de búsqueda amplía la capacidad del conocimiento hasta unas 10 veces, sin configurar nada, y vuelve al modo normal si el contenido se reduce.'],
    ['Límites del plan gratuito', 'El plan gratuito permite hasta cinco proyectos; compartir proyectos es de los planes de equipo y empresa.'],
  ],
  glosario: [
    ['Proyecto', 'Espacio de trabajo con conversaciones, instrucciones, conocimiento y memoria propios.'],
    ['RAG', 'Recuperación aumentada: buscar en documentos lo relevante en lugar de leerlo todo.'],
  ],
  fuentes: [
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · RAG for projects', 'https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects'],
  ],
};
