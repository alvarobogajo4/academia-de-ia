// Lección 03.1 · Dónde va cada cosa — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: unas instrucciones de perfil de 60 líneas que mezclan todo y empiezan a estorbar.
// Fuentes: centro de ayuda de Claude (personalización, proyectos, memoria, skills) y Claude Code · Memory (verificadas el 2026-11-25).
// Las skills se cargan solo cuando la tarea las necesita (divulgación progresiva), según «What are skills?».
window.LECCIONES_V5['03-01'] = {
  id: '03-01', modulo: '03', orden: 1, formato: 7,
  titulo: 'Dónde va cada cosa',
  subtitulo: 'Perfil, proyecto, memoria, skills o el propio mensaje: cada información en el sitio con el alcance justo',
  minutos: 26, minPractica: 20, dominios: ['D2', 'D5'],
  aprender: [
    ['Conocer los sitios donde dejar información', 'Instrucciones del perfil, proyecto, memoria, skills y el mensaje.'],
    ['Decidir por alcance', 'Si vale para todo, para un tema, para una tarea o solo para hoy.'],
    ['Mantenerlo ordenado', 'Cada regla en un solo sitio, revisado cada mes y sin datos personales.'],
  ],

  apertura: {
    encargo: [
      'Hace meses empezaste a escribir en las <strong>instrucciones de tu perfil</strong> todo lo que no querías repetir: tus preferencias, las definiciones de rotación y absentismo, el estilo de los comunicados de la marca y hasta el procedimiento del informe mensual. Ya son <strong>60 líneas</strong>.',
      'Y ha empezado a pasar algo raro: pides un correo personal para felicitar a una compañera y Claude lo escribe con el tono corporativo y una nota sobre «fuentes de los datos». Las instrucciones que te ayudaban en un sitio estorban en todos los demás.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Cuál es el problema de fondo?',
        o: [
          ['Que 60 líneas son demasiadas para Claude', false, 'La extensión influye, pero el problema principal es otro: dónde están.'],
          ['Que todo está en el sitio que aplica a todas las conversaciones, aunque cada cosa solo sirva para algunas', true, 'Cada información tiene un alcance: lo que vale para un tema o una tarea no debe ir donde aplica a todo. Lo verás en la sesión 1.'],
          ['Que Claude no entiende bien las instrucciones del perfil', false, 'Las entiende y las aplica: precisamente por eso las aplica también donde no tocan.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Los sitios', minutos: 9,
      recuerda: { h: 'justo',
        p: "Esas líneas del perfil se cargan en todas tus conversaciones, también en las que no las necesitan. ¿Qué viste en 01.3 sobre lo que sobra en el contexto?",
        r: "El contexto es un presupuesto de atención: lo que no hace falta en esa conversación resta precisión a lo que sí. Por eso cada cosa va al sitio cuyo alcance le corresponde." },
      titulo: 'Cinco sitios, cinco alcances',
      pregunta: '¿Dónde puedo dejarle información a Claude?',
      problema: 'Tus 60 líneas mezclan cuatro tipos de información: preferencias tuyas, reglas de People Analytics, el estilo de la marca y un procedimiento. Cada una tiene un sitio mejor que el perfil.',
      idea: [
        'Claude tiene varios lugares donde dejar información de forma permanente, y cada uno tiene un <strong>alcance</strong> distinto: el conjunto de conversaciones o tareas a las que aplica. Las <strong>instrucciones del perfil</strong> valen para todas tus conversaciones. Las <strong>instrucciones del proyecto</strong> (y sus documentos de conocimiento), solo para las conversaciones de ese proyecto.',
        'La <strong>memoria</strong> la va construyendo Claude con lo que habláis (lección 03.3). Las <strong>skills</strong> son procedimientos que se cargan solo cuando la tarea los necesita (lección 03.8). Y el <strong>mensaje</strong> es para lo de hoy.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Cada información en su sitio', items: [
        ['Perfil', 'Todas tus conversaciones.', '«Respuestas en español; conclusión primero»'],
        ['Proyecto', 'Las conversaciones de un tema, con sus documentos.', '«Rotación = bajas voluntarias / plantilla media»'],
        ['Memoria', 'Lo que Claude aprende de vuestras conversaciones.', 'Que trabajas con el sistema de RR. HH.'],
        ['Skill', 'Una tarea concreta, cuando se pide.', 'El procedimiento del informe mensual'],
        ['Mensaje', 'Solo esta petición.', '«Este mes, excluye los traslados»'],
      ] },
      porDentro: [
        'Todo lo que está en el perfil se envía al modelo en cada conversación: ocupa contexto y compite por su atención aunque no tenga nada que ver con la tarea (lección 01.3). Por eso la definición de un indicador «contamina» un correo que no tiene nada que ver: Claude intenta aplicar todas sus instrucciones.',
        'Los sitios más estrechos resuelven ese problema. Un proyecto solo carga sus instrucciones dentro del proyecto. Y una skill ni siquiera ocupa contexto hasta que se usa: Claude ve un nombre y una descripción breves y carga el procedimiento completo solo cuando la tarea lo pide.',
      ],
      dilo: {
        termino: 'Alcance', en: 'scope',
        define: 'Conjunto de conversaciones o tareas a las que se aplica una información o una instrucción: global (perfil), de un tema (proyecto), de una tarea (skill) o puntual (mensaje).',
        equipo: 'Antes de guardar una instrucción, pregúntate: ¿vale para todo, para un tema, para una tarea o solo para hoy?',
        tecnico: 'Asignamos cada instrucción al ámbito mínimo en el que aplica para no cargar contexto irrelevante en el resto de tareas.',
        direccion: 'Organizamos las instrucciones de la IA por áreas, como cualquier normativa interna: cada regla donde aplica.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cinco líneas de tus instrucciones de perfil. ¿Dónde debería ir cada una?',
          cajas: ['Perfil', 'Proyecto', 'Skill', 'Mensaje'],
          items: [
            ['«Responde en español y con la conclusión primero.»', 0, 'Preferencia que vale para todo.'],
            ['«Rotación = bajas voluntarias / plantilla media; periodos en año natural.»', 1, 'Regla de un tema: People Analytics.'],
            ['«Para el informe mensual: 1) carga la exportación, 2) calcula por área, 3) compara con el mes anterior…»', 2, 'Procedimiento de una tarea concreta.'],
            ['«Este trimestre, excluye las bajas por jubilación.»', 3, 'Solo vale para esta vez.'],
            ['«Usa el diccionario de campos de la exportación del sistema de RR. HH.»', 1, 'Documento de referencia del proyecto (conocimiento).'],
          ] },
      ],
      llevate: 'Perfil para todo, proyecto para un tema, skill para una tarea, mensaje para hoy. La memoria la construye Claude contigo.',
    },
    {
      id: 's2', corto: 'Decidir por alcance', minutos: 9,
      titulo: 'Ni más amplio ni más estrecho de lo necesario',
      pregunta: '¿Cómo decido dónde va algo que no está claro?',
      problema: 'El estilo de la marca: ¿va en el perfil (lo usas en muchos documentos), en el proyecto de comunicación o en una skill? Cada opción tiene un coste.',
      idea: [
        'La regla tiene dos lados. Si pones una información en un sitio <strong>más amplio</strong> de lo necesario, ocupa contexto en tareas que no la necesitan y puede chocar con ellas (el correo de felicitación). Si la pones en uno <strong>más estrecho</strong>, tendrás que repetirla una y otra vez.',
        'Para decidir, pregúntate tres cosas: ¿cuántas tareas la necesitan?, ¿es una regla breve o un procedimiento largo?, y ¿la usarán también otras personas? Un procedimiento largo que se usa en varios proyectos, como el estilo de la marca, encaja mejor en una <strong>skill</strong>: se carga solo cuando hace falta y se puede compartir.',
      ],
      porDentro: [
        'Las skills funcionan con una idea que Anthropic llama <strong>divulgación progresiva</strong>: al principio Claude solo ve el nombre y una descripción corta de cada skill; si la tarea encaja, carga las instrucciones completas, y solo si las necesita, los archivos de apoyo. Así puedes tener muchas skills sin pagar su coste de contexto en cada conversación.',
        'Las instrucciones del perfil y del proyecto, en cambio, están siempre cargadas dentro de su alcance. Por eso conviene que sean breves y estables: preferencias, definiciones y reglas, no procedimientos de veinte pasos.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Instrucciones del perfil con 60 líneas: preferencias, definiciones de RR. HH., estilo de la marca y procedimiento del informe mensual.',
         'Perfil: 5 líneas de preferencias generales.\nProyecto «People Analytics»: definiciones y diccionario de campos.\nSkill «Informe mensual»: el procedimiento.\nSkill «Marca»: el estilo corporativo, que se usa en varios proyectos.',
         'cada cosa con su alcance: el perfil queda ligero, las reglas del tema en su proyecto y los procedimientos largos en skills, que solo se cargan cuando se usan.'],
      ] },
      dilo: {
        termino: 'Divulgación progresiva', en: 'progressive disclosure',
        define: 'Diseño en el que el modelo ve primero solo un resumen de cada recurso (nombre y descripción) y carga el contenido completo únicamente cuando la tarea lo requiere.',
        equipo: 'Los procedimientos largos van en skills: Claude solo los lee cuando los necesita.',
        tecnico: 'Las instrucciones siempre cargadas se limitan a lo breve y estable; los procedimientos van en skills con divulgación progresiva para no consumir contexto.',
        direccion: 'Podemos ir sumando procedimientos de la empresa a la IA sin que se vuelva más lenta ni más confusa.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Estas son las instrucciones de un proyecto de People Analytics. Una línea está en el sitio equivocado. ¿Cuál?',
          lineas: [
            'Rotación = bajas voluntarias / plantilla media × 100.',
            'Los periodos se cuentan en año natural; el perímetro por defecto es España, plantilla propia.',
            'Llámame por mi nombre y responde siempre de tú.',
            'No muestres grupos de menos de 5 personas.',
          ],
          fallo: 2,
          porque: 'Es una preferencia personal que vale para todas tus conversaciones, no solo para este proyecto.',
          arreglo: 'Llevarla a las instrucciones del perfil.' },
      ],
      llevate: 'El sitio más estrecho que no te obligue a repetir. Lo breve y estable, en instrucciones; los procedimientos largos, en skills.',
    },
    {
      id: 's3', corto: 'Mantenerlo', minutos: 8,
      titulo: 'Un solo sitio por regla, y revisado',
      pregunta: '¿Cómo evito que se desordene otra vez?',
      problema: 'Al repartir tus 60 líneas descubres que la definición de rotación está en tres sitios: el perfil, el proyecto y la memoria. Y no es la misma en los tres: el comité la cambió hace dos meses y solo la actualizaste en uno.',
      idea: [
        'Cada regla debe vivir en <strong>un solo sitio</strong>. Si está en dos, tarde o temprano dirán cosas distintas, y Claude no sabrá cuál vale. Cuando cambie, solo hay que cambiarla allí.',
        'Dos hábitos lo mantienen. <strong>Revisar cada mes</strong>: lo que ya no aplica se borra, porque también ocupa contexto y puede confundir. Y una línea roja: <strong>nunca datos personales de empleados</strong> en instrucciones, memoria o conocimiento de proyecto. Esos sitios se reutilizan en muchas conversaciones: lo que pongas ahí se usará una y otra vez.',
      ],
      porDentro: [
        'En gestión de la información a esto se le llama <strong>fuente única de verdad</strong>: cada dato tiene un sitio oficial, y todo lo demás apunta a él. Es la misma disciplina que aplicas a una definición de indicador en Power BI, aplicada a las instrucciones de la IA.',
        'Cuando hay contradicciones, el comportamiento del modelo es impredecible: puede aplicar una, la otra o mezclarlas. No es un fallo de Claude; es un fallo de la fuente. Por eso en proyectos grandes (módulo 05) las reglas se revisan como un documento más.',
      ],
      dilo: {
        termino: 'Fuente única de verdad', en: 'single source of truth',
        define: 'Principio por el que cada dato o regla tiene un único sitio oficial, de modo que no puede haber versiones contradictorias y los cambios se hacen en un solo lugar.',
        equipo: 'Cada regla, en un solo sitio. Si cambia, se cambia allí y en ningún otro.',
        tecnico: 'Evitamos duplicar instrucciones entre perfil, proyecto y memoria; cada definición tiene un único ámbito canónico y una revisión periódica.',
        direccion: 'Las reglas que usa la IA están ordenadas y actualizadas: lo que el comité aprueba es lo que se aplica.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena cómo reorganizarías tus 60 líneas de instrucciones.',
          pasos: [
            ['Hacer inventario de lo que repites y de lo que hay escrito', 'sin inventario no se ven los duplicados.'],
            ['Asignar a cada cosa su alcance', 'todo, un tema, una tarea u hoy.'],
            ['Llevar cada cosa a su sitio y borrar los duplicados', 'un solo sitio por regla.'],
            ['Programar una revisión mensual', 'lo que ya no aplica, fuera.'],
          ] },
      ],
      llevate: 'Cada regla en un solo sitio, revisión cada mes y nunca datos personales en sitios permanentes.',
    },
  ],

  taller: {
    intro: 'Primero, unas instrucciones de perfil para recortar. Después, las tuyas.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe estas instrucciones de perfil para que solo tengan lo que vale para todas tus conversaciones.',
        original: 'Soy analista de People Analytics. Respuestas en español. La rotación se calcula como bajas voluntarias / plantilla media. Usa el tono de la marca: cercano y de tú. Para el informe mensual sigue estos 8 pasos: … No pongas nunca nombres de empleados. Este mes excluye los traslados.',
        modelo: 'Trabajo como analista de People Analytics. Quiero respuestas en español.\nPrefiero: conclusión primero, después el detalle; tablas cuando haya cifras.\nSi te falta información, pregúntame antes de suponer.\nNo incluyas datos personales de empleados en ningún resultado.',
        mira: [
          'Solo quedan preferencias que valen para todo.',
          'La definición de rotación sale (va al proyecto).',
          'El procedimiento del informe y el tono de la marca salen (van a skills).',
          'Lo de «este mes» sale (va al mensaje).',
        ] },
    ],
  },

  practica: [
    ['Inventario', 'Escribe diez cosas que repites a Claude. Asigna a cada una su sitio con la tabla.', 10],
    ['Limpieza', 'Revisa tus instrucciones de perfil y de un proyecto. Quita duplicados y lo que no aplica.', 10],
  ],
  entregable: {
    titulo: 'El mapa de tus instrucciones',
    enunciado: 'Haz el inventario de todo lo que le dices a Claude de forma repetida o tienes escrito en el perfil, la memoria o tus proyectos, y reorganízalo por alcance. Entrega el antes y el después.',
    entrega: [
      'El inventario: cada información con su alcance y dónde estaba.',
      'Dónde va ahora cada cosa, con los duplicados eliminados.',
      'Tus nuevas instrucciones de perfil (cinco líneas como mucho).',
    ],
    rubrica: [
      ['Alcance', 'Todo sigue en el perfil o en un solo sitio.', 'Cada información en el sitio con el alcance justo.', 'Y justifica los casos dudosos (por ejemplo, la marca).'],
      ['Duplicados', 'Hay reglas en varios sitios.', 'Cada regla en un solo sitio.', 'Y deja anotada la fecha de la próxima revisión.'],
      ['Datos', 'Hay datos personales en sitios permanentes.', 'Ningún dato personal fuera del mensaje.', 'Y revisa también la memoria y los documentos del proyecto.'],
    ],
    revisar: 'Actúa como experto en organizar el trabajo con Claude. Evalúa mi mapa de instrucciones con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<mapa>\n[pega aquí el inventario, la nueva distribución y tus instrucciones de perfil]\n</mapa>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué información está todavía en un sitio demasiado amplio.',
  },

  errores: [
    ['Todo en las instrucciones del perfil.', 'Repartir por alcance.'],
    ['La misma regla en tres sitios.', 'Un solo sitio por regla.'],
    ['Procedimientos largos en instrucciones.', 'Skills, que se cargan solo al usarse.'],
    ['Datos personales en sitios permanentes.', 'Solo en la petición y seudonimizados.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Una regla vale para todo lo que haces",
        "frase": "Va a las instrucciones del perfil, en pocas líneas.",
        "evita": "Repetirla en cada conversación."
      },
      {
        "cuando": "Una regla vale para un tema o un cliente",
        "frase": "Va a las instrucciones del proyecto de ese tema.",
        "evita": "Que contamine conversaciones que no tienen nada que ver."
      },
      {
        "cuando": "Es un procedimiento largo para una tarea",
        "frase": "Va a una skill, que se carga solo cuando hace falta.",
        "evita": "Ocupar contexto en cada conversación."
      },
      {
        "cuando": "Algo solo vale para hoy",
        "frase": "Va en el mensaje.",
        "evita": "Dejar reglas viejas guardadas para siempre."
      },
      {
        "cuando": "Quieres que recuerde un dato sobre ti",
        "frase": "«Recuerda esto: [dato].»",
        "evita": "Explicarlo una y otra vez."
      }
    ],
    "ejemplos": [
      [
        "(En el perfil) Respuestas en español. Rotación = bajas voluntarias / plantilla media. Formato de informe trimestral: … (40 líneas)",
        "Perfil: «Respuestas en español; conclusión primero.»\nProyecto del tema: la definición del indicador.\nSkill: el formato del informe trimestral.",
        "cada regla en el sitio más estrecho que no te obligue a repetirla."
      ],
      [
        "La misma regla de formato copiada en el perfil, en dos proyectos y en una skill.",
        "La regla, solo en la skill de formato; los proyectos la usan cuando hace falta.",
        "un solo sitio por regla: si cambia, se cambia una vez."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Un procedimiento de 3 páginas que usas en varios proyectos. ¿Dónde va?",
        "o": [
          [
            "En las instrucciones del perfil",
            false,
            "Ocuparía contexto en todas tus conversaciones."
          ],
          [
            "En una skill",
            true,
            "Se carga solo cuando la tarea lo pide y se puede compartir."
          ],
          [
            "En cada proyecto",
            false,
            "Tendrías la misma regla en varios sitios."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Una indicación que solo vale para la tarea de hoy. ¿Dónde?",
        "o": [
          [
            "En el mensaje",
            true,
            "Lo que solo vale para hoy va en la petición."
          ],
          [
            "En el perfil",
            false,
            "Se aplicaría a todo, también mañana."
          ],
          [
            "En la memoria",
            false,
            "La memoria es para lo que se usa a menudo."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea no debería estar en las instrucciones del perfil. ¿Cuál?",
        "lineas": [
          "Responde en español.",
          "Empieza por la conclusión.",
          "La empleada E-01423 está de baja hasta marzo.",
          "Usa tablas cuando compares."
        ],
        "fallo": 2,
        "porque": "Un dato personal no va en un sitio permanente.",
        "arreglo": "Ese dato, si hace falta, solo en la petición y seudonimizado."
      }
    ]
  },
  chuleta: {
    "titulo": "Dónde va cada cosa",
    "puntos": [
      "Perfil para todo, proyecto para un tema, skill para una tarea, mensaje para hoy.",
      "El sitio más estrecho que no te obligue a repetir; cada regla en un solo sitio.",
      "Nunca datos personales en sitios permanentes; revisa cada mes."
    ],
    "plantilla": "Instrucciones para Claude (perfil) en 5 líneas"
  },
  esencial: {
    resumen: [
      'Perfil: todo. Proyecto: un tema. Skill: una tarea. Mensaje: hoy. Memoria: lo que Claude aprende de ti.',
      'Decide por alcance: el sitio más estrecho que no te obligue a repetir.',
      'Lo breve y estable, en instrucciones; los procedimientos largos, en skills (se cargan solo al usarse).',
      'Fuente única de verdad: cada regla en un solo sitio, revisada cada mes y sin datos personales.',
    ],
    tabla: { titulo: 'Si la información…', cab: ['Si la información…', 'Va en'], filas: [
      ['Vale para todo lo que haces', 'Instrucciones del perfil.'],
      ['Vale para un tema o cliente', 'Instrucciones y conocimiento del proyecto.'],
      ['Es un procedimiento para una tarea', 'Skill.'],
      ['Solo vale para hoy', 'El mensaje.'],
      ['Es un dato sobre ti que se usa a menudo', 'Memoria (puedes pedir «recuerda esto»).'],
      ['Es un proyecto en Claude Code', 'CLAUDE.md (lección 05.1).'],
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
    ['¿Qué es la fuente única de verdad?', 'Que cada regla tenga un único sitio oficial, para que no haya versiones contradictorias.'],
  ],
  masAlla: [
    ['Las mismas ideas en Claude Code', 'En Claude Code el reparto es equivalente: CLAUDE.md del usuario para todo, CLAUDE.md del proyecto para el proyecto, skills para tareas y el mensaje para hoy (lecciones 05.1 y 06.9).'],
    ['Instrucciones globales de Cowork', 'Con chat y Cowork unidos, las antiguas instrucciones globales de Cowork están en Ajustes › Tu Claude › Instrucciones para Claude: un solo sitio para todo.'],
    ['En equipo', 'Si tu equipo comparte un proyecto, sus instrucciones son de todos: acordad quién las mantiene y dónde se anotan los cambios.'],
  ],
  glosario: [
    ['Alcance', 'Conjunto de conversaciones o tareas a las que aplica una información.'],
    ['Instrucciones para Claude', 'Preferencias de tu perfil que aplican a todas tus conversaciones.'],
    ['Divulgación progresiva', 'Cargar el contenido completo de un recurso solo cuando la tarea lo necesita.'],
    ['Fuente única de verdad', 'Cada regla o dato en un único sitio oficial.'],
  ],
  fuentes: [
    ['Claude Help Center · Understanding Claude’s personalization features', 'https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features'],
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · What are skills?', 'https://support.claude.com/en/articles/12512176-what-are-skills'],
  ],
};
