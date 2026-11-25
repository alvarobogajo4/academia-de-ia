// Lección 03.1 · Dónde va cada cosa (formato v5: solo datos)
// Fuentes: centro de ayuda de Claude (personalización, proyectos, memoria, skills) y Claude Code · Memory (verificadas el 2026-11-25).
window.LECCIONES_V5['03-01'] = {
  id: '03-01', modulo: '03', orden: 1,
  titulo: 'Dónde va cada cosa',
  subtitulo: 'Preferencias, instrucciones de proyecto, memoria, skills o el propio mensaje: cada información en su sitio',
  minutos: 20, minPractica: 20, dominios: ['D2', 'D5'],
  aprender: [
    ['Conocer los sitios donde dejar información', 'Instrucciones generales, proyecto, memoria, skills y el mensaje.'],
    ['Decidir por alcance', 'Si vale para todo, para un tema, para una tarea o solo para hoy.'],
    ['Evitar duplicados y contradicciones', 'Cada regla en un solo sitio.'],
  ],
  idea: {
    texto: [
      'Claude tiene varios lugares donde puedes dejarle información de forma permanente, y cada uno tiene un <strong>alcance</strong> distinto. Las <strong>instrucciones para Claude</strong> de tu perfil valen para todas tus conversaciones. Las <strong>instrucciones del proyecto</strong>, solo para las conversaciones de ese proyecto. La <strong>memoria</strong> la va construyendo Claude con lo que habláis. Las <strong>skills</strong> son procedimientos que se cargan solo cuando la tarea los necesita. Y el <strong>mensaje</strong> es para lo de hoy.',
      'La pregunta que lo ordena todo es: <strong>¿a qué alcanza esta información?</strong> Si la pones en un sitio más amplio de lo necesario, ocupa contexto y puede chocar con otras tareas; si la pones en uno más estrecho, tendrás que repetirla.',
    ],
    visual: { tipo: 'tabla', titulo: 'Cada información en su sitio', ancho: 680, cab: ['Sitio', 'Alcance', 'Ejemplo de People Analytics'], filas: [
      ['Instrucciones para Claude (perfil)', 'Todas tus conversaciones', '«Respondo en español; prefiero tablas a párrafos largos»'],
      ['Instrucciones del proyecto', 'Las conversaciones del proyecto', '«Rotación = bajas voluntarias / plantilla media; periodos en año natural»'],
      ['Conocimiento del proyecto', 'Documentos de referencia del proyecto', 'Diccionario de campos de la exportación de People Connect'],
      ['Memoria', 'Lo que Claude aprende de vuestras conversaciones', 'Que trabajas con People Connect y en qué informes'],
      ['Skill', 'Una tarea concreta, cuando se pide', 'Procedimiento del informe mensual de rotación'],
      ['El mensaje', 'Solo esta petición', '«Este mes excluye las bajas por traslado»'],
    ] },
  },
  pasos: [
    ['Haz inventario', 'Apunta lo que repites a Claude en cada conversación.'],
    ['Pon a cada cosa su alcance', 'Todo, un tema, una tarea o solo hoy.'],
    ['Colócala en su sitio', 'Perfil, proyecto, skill o mensaje, según la tabla.'],
    ['Quita los duplicados', 'Si una regla está en dos sitios, deja solo uno.'],
    ['Revisa cada mes', 'Lo que ya no aplica se borra: también ocupa contexto.'],
  ],
  regla: 'pon cada información en el sitio con <strong>el alcance justo</strong>: ni más amplio (estorba) ni más estrecho (lo repites).',
  antesDespues: [
    ['Las instrucciones del perfil tienen 60 líneas con definiciones de RR. HH., el estilo de la marca y el procedimiento del informe mensual.',
     'Perfil: 5 líneas de preferencias generales. Proyecto «People Analytics»: definiciones. Skill: procedimiento del informe. Skill de marca: estilo corporativo.',
     'Cada cosa en su alcance'],
    ['Escribir en cada conversación «trabajo con exportaciones de People Connect con fechas dd/mm/aaaa».',
     'Una línea en las instrucciones del proyecto y el diccionario de campos en el conocimiento del proyecto.',
     'Lo que repites, por escrito una vez'],
  ],
  decision: { cab: ['Si la información…', 'Va en'], filas: [
    ['Vale para todo lo que haces', 'Instrucciones para Claude (perfil).'],
    ['Vale para un tema o cliente', 'Instrucciones y conocimiento del proyecto.'],
    ['Es un procedimiento para una tarea', 'Skill.'],
    ['Solo vale para hoy', 'El mensaje.'],
    ['Es un dato sobre ti que se usa a menudo', 'Memoria (puedes pedir «recuerda esto»).'],
    ['Es un proyecto en Claude Code', 'CLAUDE.md (lección 05.1).'],
  ] },
  alarma: 'nunca dejes datos personales de empleados en instrucciones, memoria o conocimiento del proyecto. Esos sitios se reutilizan en muchas conversaciones: lo que pongas ahí se usará una y otra vez.',
  errores: [
    ['Todo en las instrucciones del perfil.', 'Repartir por alcance.'],
    ['La misma regla en tres sitios.', 'Un solo sitio por regla.'],
    ['Procedimientos largos en instrucciones.', 'Skills, que se cargan solo al usarse.'],
    ['Datos personales en sitios permanentes.', 'Solo en la petición y seudonimizados.'],
  ],
  practica: [
    ['Inventario', 'Escribe diez cosas que repites a Claude. Asigna a cada una su sitio con la tabla.', 10],
    ['Limpieza', 'Revisa tus instrucciones de perfil y de un proyecto. Quita duplicados y lo que no aplica.', 10],
  ],
  esencial: {
    resumen: [
      'Perfil: todo. Proyecto: un tema. Skill: una tarea. Mensaje: hoy. Memoria: lo que Claude aprende de ti.',
      'Decide por alcance: lo justo, ni más ni menos.',
      'Cada regla en un solo sitio; revisa cada mes.',
      'Nada de datos personales en sitios permanentes.',
    ],
    tabla: { titulo: 'Alcance de cada sitio', cab: ['Sitio', 'Alcance'], filas: [
      ['Perfil', 'Todo'], ['Proyecto', 'Un tema'], ['Skill', 'Una tarea'], ['Memoria', 'Lo aprendido de ti'], ['Mensaje', 'Hoy'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Instrucciones para Claude (perfil) en 5 líneas', uso: 'Ajustes › Tu Claude › Instrucciones para Claude.',
        texto: 'Trabajo como [puesto] en [área]. Respondo y quiero respuestas en español.\nPrefiero: conclusión primero, después el detalle; tablas cuando haya cifras.\nSi te falta información, pregúntame antes de suponer.\nCuando des cifras, indica de dónde salen y cómo se calculan.\nNo incluyas datos personales de empleados en ningún resultado.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Inventario de información', uso: 'Para ordenar lo que repites.',
        texto: 'Información | Alcance (todo / tema / tarea / hoy) | Sitio | ¿Duplicada en otro sitio?\n[...] | | |' },
    ],
  },
  repaso: [
    ['¿Dónde pondrías la definición de rotación de tu comité?', 'En las instrucciones del proyecto de People Analytics: vale para ese tema, no para todo.'],
    ['¿Dónde va el procedimiento del informe mensual?', 'En una skill: se carga solo cuando se pide ese informe.'],
    ['¿Por qué no poner todo en el perfil?', 'Porque ocupa contexto en todas las conversaciones y puede chocar con otras tareas.'],
  ],
  masAlla: [
    ['Las mismas ideas en Claude Code', 'En Claude Code el reparto es equivalente: CLAUDE.md del usuario para todo, CLAUDE.md del proyecto para el proyecto, skills para tareas y el mensaje para hoy (lecciones 05.1 y 06.5).'],
    ['Instrucciones globales de Cowork', 'Según el centro de ayuda, las instrucciones globales de Cowork forman parte ahora de las instrucciones para Claude del perfil.'],
  ],
  glosario: [
    ['Alcance', 'Conjunto de conversaciones o tareas a las que aplica una información.'],
    ['Instrucciones para Claude', 'Preferencias de tu perfil que aplican a todas tus conversaciones.'],
  ],
  fuentes: [
    ['Claude Help Center · Understanding Claude’s personalization features', 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features'],
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · What are skills?', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
  ],
};
