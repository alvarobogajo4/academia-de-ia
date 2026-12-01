// Lección 03.3 · Proyectos bien montados — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el proyecto compartido de consultas de vacaciones y permisos del equipo de administración de personal.
// Fuentes: Claude Help Center · What are projects? y RAG for projects (verificadas el 2026-11-25): conocimiento del proyecto,
// instrucciones propias, memoria propia, modo de búsqueda automático al crecer el conocimiento (hasta unas 10 veces), compartir en
// planes de equipo y empresa, hasta cinco proyectos en el plan gratuito.
window.LECCIONES_V5['03-03'] = {
  id: '03-03', modulo: '03', orden: 3, formato: 7,
  titulo: 'Proyectos bien montados',
  subtitulo: 'Un espacio por tema con sus instrucciones, sus documentos y su memoria, probado antes de compartirlo',
  minutos: 30, minPractica: 55, dominios: ['D2', 'D5'],
  aprender: [
    ['Saber qué aporta un proyecto', 'Conversaciones agrupadas con instrucciones, conocimiento y memoria propios.'],
    ['Montarlo bien', 'Un tema estable, instrucciones cortas con sus límites y solo el conocimiento vigente.'],
    ['Probarlo y compartirlo', 'Diez preguntas con respuesta conocida y permisos decididos antes de abrirlo al equipo.'],
  ],

  apertura: {
    encargo: [
      'El equipo de administración de personal responde cada semana <strong>decenas de dudas sobre vacaciones y permisos</strong>: cuántos días corresponden, cómo se piden, qué pasa si coinciden con una baja o un festivo del centro. Las respuestas dependen de la política interna, del convenio y del calendario de cada centro.',
      'Te piden montar un proyecto de Claude que las diez personas del equipo usen para preparar las respuestas. Si sale mal, darán plazos equivocados a la plantilla. Si sale bien, ahorrará horas cada semana.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué subirías al conocimiento del proyecto?',
        o: [
          ['Todo lo que tenga que ver con vacaciones, incluidas versiones antiguas y los saldos de cada persona', false, 'Las versiones antiguas pueden citarse por error y los saldos son datos personales que verían las diez personas.'],
          ['Solo lo vigente que se consulta siempre: política, extracto del convenio, calendario por centro y procedimiento', true, 'Conocimiento vigente, de uso constante y sin datos personales. Lo verás en la sesión 2.'],
          ['Nada: mejor que cada uno adjunte lo que necesite en cada conversación', false, 'Así cada persona trabajaría con versiones distintas: es justo lo que un proyecto evita.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es', minutos: 9,
      recuerda: { h: 'fuente',
        p: "Cada persona pega una versión distinta del documento y salen respuestas distintas. ¿Qué viste en 01.1 sobre de dónde saca Claude lo de tu empresa?",
        r: "Solo de lo que le das. Si cada persona le da una fuente distinta, cada una recibe una respuesta distinta. Un proyecto da a todos la misma fuente, la vigente." },
      titulo: 'Un proyecto es un espacio de trabajo con contexto propio',
      pregunta: '¿Qué aporta un proyecto frente a una conversación suelta?',
      problema: 'Hoy cada persona del equipo abre una conversación, pega la política que tiene en su carpeta (cada una, de una fecha distinta) y explica las reglas a su manera. Salen respuestas distintas para la misma pregunta.',
      idea: [
        'Un <strong>proyecto</strong> es un espacio de trabajo con cuatro piezas propias: sus <strong>conversaciones</strong>, sus <strong>instrucciones</strong> (que solo aplican dentro), su <strong>base de conocimiento</strong> (documentos que Claude usa como contexto en todas las conversaciones del proyecto) y su <strong>memoria</strong>.',
        'El valor está en que todo el que trabaja en el proyecto parte del <strong>mismo contexto</strong>: las mismas reglas y los mismos documentos, en su versión vigente. En planes de equipo y empresa, además, se comparte con permisos de ver o editar.',
      ],
      visual: { tipo: 'tabla', titulo: 'Anatomía de un proyecto', ancho: 600, cab: ['Pieza', 'En el proyecto de vacaciones y permisos'], filas: [
        ['Instrucciones', 'Citar fuentes, preguntar el centro, no resolver excepciones'],
        ['Conocimiento', 'Política, extracto del convenio, calendario por centro y procedimiento'],
        ['Conversaciones', 'Una por consulta o por tanda de consultas'],
        ['Compartir', 'El equipo, para usarlo; editar, solo quien mantiene las políticas'],
      ] },
      porDentro: [
        'El conocimiento del proyecto se añade al contexto de cada conversación. Cuando crece hasta acercarse al límite, en los planes de pago Claude cambia solo a un <strong>modo de búsqueda</strong> (RAG, lección 01.7): en lugar de leerlo todo, busca en los documentos lo relevante para cada pregunta. Según el centro de ayuda, amplía la capacidad hasta unas diez veces sin configurar nada.',
        'La consecuencia práctica: con mucho conocimiento, Claude ya no «tiene todo delante». Los documentos claros, sin duplicados y con nombres que digan qué son se encuentran mejor.',
      ],
      dilo: {
        termino: 'Espacio de trabajo compartido', en: 'shared workspace',
        define: 'Entorno con instrucciones, base de conocimiento y memoria propias que comparte un equipo, para que todas las conversaciones partan del mismo contexto y de las mismas fuentes vigentes.',
        equipo: 'Todos usamos el mismo proyecto: las mismas reglas y los mismos documentos, siempre la última versión.',
        tecnico: 'Centralizamos instrucciones y base de conocimiento por dominio; por encima del límite de contexto, el proyecto pasa a recuperación por búsqueda.',
        direccion: 'El equipo responde igual a la misma pregunta, con las fuentes oficiales: menos errores y menos tiempo por consulta.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Cuál es la principal ventaja de un proyecto compartido para el equipo de administración de personal?',
          o: [
            ['Que Claude responde más rápido', false, 'La velocidad no cambia: lo que cambia es el contexto de partida.'],
            ['Que todos parten de las mismas instrucciones y documentos vigentes', true, 'Respuestas coherentes entre personas y con las fuentes oficiales.'],
            ['Que no hace falta revisar las respuestas', false, 'Las respuestas se siguen revisando antes de enviarlas: el proyecto prepara, la persona responde.'],
          ] },
      ],
      llevate: 'Proyecto = conversaciones + instrucciones + conocimiento + memoria propios: todo el equipo parte del mismo contexto.',
    },
    {
      id: 's2', corto: 'Montarlo', minutos: 12,
      recuerda: { h: 'sitio',
        p: "Tienes que decidir qué va en las instrucciones del proyecto. Según 03.1, ¿qué va ahí y qué no?",
        r: "Lo breve y estable de ese tema, con sus límites. Los procedimientos largos, en una skill; tus preferencias, en el perfil; lo de hoy, en el mensaje. Y cada regla en un solo sitio." },
      titulo: 'Un tema estable, instrucciones cortas y solo lo vigente',
      pregunta: '¿Qué decido al montar el proyecto?',
      problema: 'Tienes que decidir qué entra y qué no, qué dicen las instrucciones y qué no debe hacer nunca Claude dentro del proyecto. Cada decisión tiene consecuencias para diez personas.',
      idea: [
        'Tres reglas. <strong>Un proyecto por tema estable</strong>: juntos los temas que comparten documentos y reglas; aparte, los que no. <strong>Instrucciones cortas</strong> con lo que aplica a cada respuesta: fuentes, formato y límites. Y en el conocimiento, <strong>solo lo vigente y de uso constante</strong>, con nombres que digan qué es.',
        'Lo más importante de las instrucciones no es lo que Claude debe hacer, sino <strong>lo que no debe hacer</strong>: resolver excepciones que decide una persona, responder sobre temas que no son del proyecto o incluir datos de personas concretas.',
      ],
      porDentro: [
        'Un proyecto compartido es, en pequeño, un <strong>sistema</strong>: lo van a usar personas que no lo han montado y que no conocen sus límites. Por eso se diseña pensando en los fallos: qué pasa si alguien pregunta por un caso con otras reglas, si pide una excepción o si pregunta por otro tema.',
        'Lo que dejas fuera del conocimiento es tan importante como lo que entra. Una versión antigua de la política puede citarse por error con total seguridad. Un archivo con datos de personas expondría esos datos a todo el que use el proyecto.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El proyecto de consultas de vacaciones y permisos',
        situacion: 'Diez personas del equipo de administración de personal lo usarán para preparar respuestas a la plantilla.',
        decisiones: [
          ['¿Un proyecto o varios?', 'Uno para vacaciones y permisos: comparten documentos y reglas. La nómina o la movilidad van aparte, aunque las consulte el mismo equipo, porque mezclarlas obligaría a Claude a buscar entre documentos que no tocan.'],
          ['¿Qué entra en el conocimiento?', 'Solo lo vigente que se consulta siempre: la política de vacaciones y permisos, el extracto del convenio sobre permisos, el calendario de festivos por centro y el procedimiento para solicitarlos. Fuera: los saldos de cada persona (datos personales) y las versiones antiguas (Claude podría citarlas).'],
          ['¿Qué dicen las instrucciones?', 'Citar el documento y el apartado, preguntar el centro y el tipo de contrato si cambia la respuesta, y no resolver casos individuales que piden una excepción, que pasan a la persona responsable.'],
        ],
        resultado: { donde: 'sistema', nombre: 'Instrucciones del proyecto · Consultas de vacaciones y permisos',
          texto: 'Este proyecto ayuda al equipo de administración de personal a preparar respuestas sobre vacaciones y permisos.\nConocimiento (versión vigente): política de vacaciones y permisos, extracto del convenio sobre permisos, calendario de festivos por centro y procedimiento de solicitud.\nAl responder:\n- Cita el documento y el apartado de cada afirmación.\n- Si la respuesta cambia según el centro o el tipo de contrato y no lo sabes, pregúntalo antes de responder.\n- Si la pregunta pide una excepción o depende del caso de una persona concreta, no la resuelvas: indica que la decide [responsable] y qué información necesitará.\n- Si la pregunta es de nómina, movilidad u otro tema, di que no está en este proyecto.\n- Nunca incluyas datos de personas concretas; trabaja con el caso descrito.\nFormato: respuesta en 3-5 líneas, en lenguaje llano, lista para enviar tras revisarla; debajo, las fuentes.' },
        clave: 'el proyecto se monta pensando en quién lo usará y en qué no debe hacer: conocimiento solo vigente y sin datos personales, e instrucciones con los límites.',
      },
      dilo: {
        termino: 'Base de conocimiento', en: 'knowledge base',
        define: 'Conjunto curado de documentos de referencia vigentes que el sistema usa como fuente para responder; su calidad (vigencia, ausencia de duplicados y de datos personales) determina la de las respuestas.',
        equipo: 'En el proyecto solo está la versión vigente de cada documento, y nunca datos de personas.',
        tecnico: 'Curamos la base de conocimiento con documentos vigentes, sin duplicados ni datos personales, nombrados para facilitar la recuperación, y con un responsable de mantenimiento.',
        direccion: 'La calidad de las respuestas de la IA depende de la calidad de la documentación: mantenerla al día es parte del servicio.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Estas instrucciones del proyecto de vacaciones tienen una línea que causará problemas. ¿Cuál?',
          lineas: [
            'Cita el documento y el apartado de cada afirmación.',
            'Si la respuesta depende del centro y no lo sabes, pregúntalo.',
            'Si alguien pide una excepción, valora si procede según la política y responde.',
            'Formato: 3-5 líneas, lenguaje llano, fuentes debajo.',
          ],
          fallo: 2,
          porque: 'Las excepciones las decide una persona con autoridad. Dejar que Claude «valore si procede» convierte el proyecto en quien decide sobre derechos de los empleados.',
          arreglo: '«Si alguien pide una excepción, no la resuelvas: indica que la decide [responsable] y qué información necesitará».' },
      ],
      llevate: 'Un tema estable, instrucciones cortas con sus límites (qué no hacer) y en el conocimiento solo lo vigente, sin datos personales.',
    },
    {
      id: 's3', corto: 'Probar y compartir', minutos: 9,
      titulo: 'Diez preguntas antes de abrirlo al equipo',
      pregunta: '¿Cómo sé que está listo para compartir?',
      problema: 'El proyecto parece bien montado. Pero en cuanto lo usen diez personas, aparecerán las preguntas que no habías previsto: un centro con otro calendario, una excepción, una duda de nómina.',
      idea: [
        'Antes de compartirlo, pruébalo con <strong>diez preguntas cuya respuesta correcta conoces</strong>, incluidas al menos tres <strong>trampa</strong>: una de otro tema, una que pide una excepción y una en la que falta un dato (el centro). Debe acertar las diez o decir que no le toca. Si falla, corriges las instrucciones o el conocimiento y vuelves a probar.',
        'Después, decide los <strong>permisos</strong>: el equipo, con permiso para usarlo; editar el conocimiento, solo quien mantiene las políticas, para que nadie suba una versión vieja. Y una frase para el equipo sobre lo que nunca se sube al proyecto.',
      ],
      porDentro: [
        'Las diez preguntas son un pequeño <strong>conjunto de evaluación</strong> (lección 01.4), y las trampa son las que más enseñan: muestran si el proyecto respeta sus límites cuando alguien se sale del camino previsto. Un proyecto que responde bien a lo fácil pero resuelve excepciones por su cuenta no está listo.',
        'Guarda las diez preguntas. Cada vez que cambie la política o se añada un documento, vuelve a pasarlas: es la forma de saber que un cambio no ha estropeado lo que funcionaba.',
      ],
      dilo: {
        termino: 'Prueba de aceptación', en: 'acceptance testing',
        define: 'Comprobar, antes de poner algo en uso, que cumple los criterios acordados con casos de resultado conocido, incluidos los casos límite que deben rechazarse.',
        equipo: 'Antes de abrirlo, le hacemos diez preguntas que sabemos responder, con tres trampa.',
        tecnico: 'Validamos el proyecto con un conjunto de preguntas con respuesta conocida, incluidos casos fuera de alcance, y lo repetimos tras cada cambio del conocimiento.',
        direccion: 'Ninguna herramienta llega al equipo sin haber pasado una prueba con casos reales y trampa.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los pasos para poner el proyecto en manos del equipo.',
          pasos: [
            ['Escribir diez preguntas con su respuesta correcta, tres de ellas trampa', 'es el criterio para darlo por bueno.'],
            ['Pasarlas al proyecto y contar los aciertos', 'incluido si rechaza bien las trampa.'],
            ['Corregir instrucciones o conocimiento y repetir la prueba', 'hasta que acierte las diez.'],
            ['Compartir con permisos decididos', 'el equipo usa; edita quien mantiene las políticas.'],
          ] },
      ],
      llevate: 'Prueba con diez preguntas de respuesta conocida, tres trampa, antes de compartir; y repítelas tras cada cambio.',
    },
  ],

  taller: {
    intro: 'Primero, unas instrucciones de proyecto para escribir tú. Después, tu proyecto real.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe estas instrucciones para un proyecto de informes mensuales de People Analytics.',
        original: 'Eres un experto en People Analytics. Ayúdame con los informes.',
        modelo: 'Este proyecto es para los informes mensuales del equipo de People Analytics.\nDatos: exportaciones del sistema de RR. HH.; el diccionario de campos está en el conocimiento.\nDefiniciones:\n- Rotación = bajas voluntarias / plantilla media del periodo.\nFormato: conclusión primero; tabla con cifra, periodo, perímetro y fuente.\nReglas: nunca nombres ni IDs de empleados; si falta un dato, pregúntalo; si la petición no es de informes, dilo.',
        mira: [
          'Dice para qué es el proyecto y para quién.',
          'Remite al conocimiento en lugar de repetirlo.',
          'Fija definiciones y formato.',
          'Tiene límites: datos personales, datos que faltan y fuera de tema.',
        ] },
    ],
  },

  practica: [
    ['Monta tu proyecto principal', 'Crea «People Analytics · Informes» con instrucciones (plantilla) y tres documentos de referencia sin datos personales.', 15],
    ['Pruébalo', 'Pide un informe con datos ficticios y comprueba que usa las definiciones sin que se las repitas.', 10],
    ['Diez preguntas antes de compartir', 'Escribe diez preguntas con su respuesta correcta para tu proyecto, tres de ellas trampa (fuera de tema, una excepción, un dato que falta). Pásaselas y cuenta los aciertos.', 15],
  ],
  entregable: {
    titulo: 'Un proyecto listo para compartir con tu equipo',
    enunciado: 'Monta un proyecto de Claude para un tema estable de tu trabajo que usen varias personas (consultas de vacaciones y permisos, informes mensuales, onboarding, selección). Usa documentos sin datos personales. Pruébalo con diez preguntas de respuesta conocida antes de darlo por bueno. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El nombre del proyecto y sus instrucciones completas.',
      'La lista de documentos del conocimiento, con lo que dejaste fuera y por qué.',
      'Las diez preguntas de prueba, cuántas acertó y qué cambiaste tras la prueba.',
    ],
    rubrica: [
      ['Alcance', 'Un proyecto para todo o uno por conversación.', 'Un tema estable con sus límites.', 'Y las instrucciones dicen qué hacer con lo que no es de ese tema.'],
      ['Conocimiento', 'Todo «por si acaso», versiones viejas o datos personales.', 'Solo lo vigente y de uso constante, con nombres claros.', 'Y queda claro quién lo mantiene y cómo se sustituye una versión.'],
      ['Instrucciones', 'Largas, vagas o sin reglas de datos.', 'Cortas: fuentes, formato y reglas de datos personales.', 'Y dicen cuándo preguntar y cuándo pasar el caso a una persona.'],
      ['Prueba', 'Sin probar.', 'Diez preguntas con respuesta conocida.', 'Con preguntas trampa, y cambios hechos a partir de los fallos.'],
      ['Compartir', 'Todos pueden editarlo todo, o no se ha pensado.', 'Permisos decididos: quién usa y quién edita.', 'Y una frase para el equipo sobre qué no subir nunca al proyecto.'],
    ],
    revisar: 'Actúa como el responsable de un equipo de RR. HH. que va a dejar que diez personas usen este proyecto de Claude para responder consultas. Evalúa mi proyecto con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<proyecto>\n[pega aquí el nombre, las instrucciones, la lista de documentos y el resultado de la prueba]\n</proyecto>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi texto que lo justifique y una mejora concreta.\nDime también qué pregunta de un empleado haría fallar este proyecto.\nNo reescribas las instrucciones: señala.',
  },

  errores: [
    ['Un proyecto para todo.', 'Un proyecto por tema estable.'],
    ['Subir todo «por si acaso», con versiones antiguas.', 'Solo lo vigente que se usa siempre.'],
    ['Exportaciones con datos personales en el conocimiento.', 'Diccionarios, plantillas y datos ficticios o agregados.'],
    ['Compartirlo sin probar.', 'Diez preguntas con respuesta conocida, tres trampa.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Repites contexto sobre un mismo tema",
        "frase": "Crea un proyecto para ese tema.",
        "evita": "Explicarlo todo en cada conversación."
      },
      {
        "cuando": "Escribes las instrucciones del proyecto",
        "frase": "Cortas, y sobre todo lo que no debe hacer: «No resuelvas excepciones; deriva a [persona].»",
        "evita": "Que se salga del tema o decida lo que no le toca."
      },
      {
        "cuando": "Subes documentos al conocimiento",
        "frase": "Solo lo vigente que se usa siempre, sin datos personales.",
        "evita": "Que cite una versión antigua con total seguridad."
      },
      {
        "cuando": "Un documento se usa una sola vez",
        "frase": "Adjúntalo en la conversación, no al proyecto.",
        "evita": "Llenar el conocimiento de ruido."
      },
      {
        "cuando": "Antes de compartirlo con el equipo",
        "frase": "Diez preguntas de respuesta conocida, tres de ellas trampa.",
        "evita": "Que el equipo descubra los fallos por ti."
      }
    ],
    "ejemplos": [
      [
        "Un proyecto «Recursos humanos» con todo dentro, versiones antiguas incluidas.",
        "Un proyecto «Vacaciones y permisos»: la política vigente, el calendario y el procedimiento; instrucciones con lo que no debe hacer.",
        "un tema estable, solo lo vigente y límites claros."
      ],
      [
        "Lo comparto con el equipo y ya veremos.",
        "Antes: diez preguntas cuya respuesta conozco, con tres trampa (otro tema, una excepción y una a la que le falta un dato).",
        "se prueba antes de abrirlo, y se repite tras cada cambio."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Un documento que usas en todas las conversaciones de un tema. ¿Dónde va?",
        "o": [
          [
            "En el conocimiento del proyecto",
            true,
            "Lo que se usa siempre vive en el proyecto."
          ],
          [
            "Adjunto cada vez",
            false,
            "Lo repetirías en cada conversación."
          ],
          [
            "En el perfil",
            false,
            "El perfil es para lo que vale en todo."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "¿Qué es lo más importante de las instrucciones de un proyecto compartido?",
        "o": [
          [
            "Que sean largas y detalladas",
            false,
            "Cortas, con lo que aplica a cada respuesta."
          ],
          [
            "Lo que no debe hacer",
            true,
            "Excepciones, otros temas y datos de personas: sus límites."
          ],
          [
            "Un rol de experto",
            false,
            "Ayuda poco si no marca los límites."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea del conocimiento del proyecto es un riesgo. ¿Cuál?",
        "lineas": [
          "Política vigente (versión 2026).",
          "Calendario por centro.",
          "Exportación con saldos de vacaciones de toda la plantilla.",
          "Procedimiento de solicitud."
        ],
        "fallo": 2,
        "porque": "Expondría datos de personas a todo el que use el proyecto.",
        "arreglo": "Datos ficticios o agregados, o adjuntarlo solo cuando haga falta."
      }
    ]
  },
  chuleta: {
    "titulo": "Proyectos bien montados",
    "puntos": [
      "Un proyecto por tema estable: conversaciones, instrucciones y conocimiento propios.",
      "Instrucciones cortas con sus límites; en el conocimiento, solo lo vigente y sin datos personales.",
      "Antes de compartir: diez preguntas de respuesta conocida, tres trampa."
    ],
    "plantilla": "Instrucciones de un proyecto compartido"
  },
  esencial: {
    resumen: [
      'Proyecto = conversaciones + instrucciones + conocimiento + memoria propios: todos parten del mismo contexto.',
      'Un tema estable; instrucciones cortas con sus límites; conocimiento vigente, sin datos personales y bien nombrado.',
      'Con mucho conocimiento, Claude busca en él (RAG) en los planes de pago.',
      'Prueba con diez preguntas (tres trampa) antes de compartir; permisos de usar y de editar decididos.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Repites contexto sobre un tema', 'Crea un proyecto para ese tema.'],
      ['Un documento se usa siempre', 'Conocimiento del proyecto.'],
      ['Un documento se usa una vez', 'Adjúntalo en la conversación.'],
      ['El conocimiento es muy grande', 'Documentos claros y bien nombrados: Claude buscará en ellos.'],
      ['El equipo trabaja el mismo tema', 'Comparte el proyecto, con permisos decididos.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', donde: 'sistema', nombre: 'Instrucciones de un proyecto compartido', uso: 'Instrucciones de un proyecto que usará el equipo.',
        texto: 'Este proyecto ayuda a [equipo] a [tarea].\nConocimiento (versión vigente): [documentos].\nAl responder:\n- Cita el documento y el apartado de cada afirmación.\n- Si la respuesta depende de [dato] y no lo sabes, pregúntalo.\n- Si la pregunta pide una excepción o depende de una persona concreta, no la resuelvas: indica que la decide [responsable].\n- Si la pregunta es de otro tema, di que no está en este proyecto.\n- Nunca incluyas datos de personas concretas.\nFormato: [extensión, tono]; debajo, las fuentes.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Instrucciones de un proyecto de People Analytics', uso: 'Instrucciones del proyecto de informes.',
        texto: 'Este proyecto es para [tema] del equipo de People Analytics.\nDatos: exportaciones del sistema de RR. HH.; el diccionario de campos está en el conocimiento.\nDefiniciones:\n- Rotación = bajas voluntarias / plantilla media del periodo.\n- [otro indicador] = [fórmula].\nFormato: conclusión primero; tabla con cifra, periodo y fuente.\nReglas: nunca nombres ni IDs de empleados; si falta un dato, pregúntalo.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Primera conversación del proyecto', uso: 'Para comprobar que el proyecto está bien montado.',
        texto: 'Antes de empezar: resume en 5 líneas qué sabes de este proyecto (definiciones, datos, formato y reglas) y qué te falta para trabajar bien.' },
    ],
  },
  repaso: [
    ['¿Qué tiene un proyecto que no tiene una conversación suelta?', 'Instrucciones, conocimiento y memoria propios que aplican a todas sus conversaciones.'],
    ['¿Qué ocurre cuando el conocimiento es muy grande?', 'En los planes de pago Claude pasa a buscar en él (RAG) en lugar de leerlo todo.'],
    ['¿Por qué no subir exportaciones al conocimiento?', 'Porque contienen datos personales: todo el que accede al proyecto los vería y se usarían en todas las conversaciones.'],
    ['¿Qué tres preguntas trampa incluirías en la prueba?', 'Una de otro tema, una que pide una excepción y una a la que le falta un dato.'],
  ],
  masAlla: [
    ['Límites del plan gratuito', 'El plan gratuito permite hasta cinco proyectos; compartir proyectos es de los planes de equipo y empresa.'],
    ['Quién mantiene el proyecto', 'Un proyecto compartido es un servicio: alguien tiene que actualizar el conocimiento cuando cambie una política y volver a pasar la prueba. Si nadie lo mantiene, en seis meses citará normas antiguas.'],
    ['Del proyecto al asistente', 'Cuando un proyecto funciona bien y lo usa mucha gente, es candidato a convertirse en un asistente más formal (en Teams, en la intranet) con las mismas instrucciones y pruebas. Lo verás en los módulos 09 y 12.'],
  ],
  glosario: [
    ['Proyecto', 'Espacio de trabajo con conversaciones, instrucciones, conocimiento y memoria propios.'],
    ['Base de conocimiento', 'Documentos de referencia vigentes que el proyecto usa como fuente.'],
    ['Prueba de aceptación', 'Comprobación con casos de respuesta conocida antes de poner algo en uso.'],
    ['RAG', 'Recuperación aumentada: buscar en documentos lo relevante en lugar de leerlo todo.'],
  ],
  fuentes: [
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · RAG for projects', 'https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects'],
  ],
};
