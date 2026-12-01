// Lección 04.6 · Uso eficiente — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: la semana del cierre trimestral y el aviso de límite semanal que llega el martes.
// Fuentes verificadas el 2026-11-27: Claude Help Center · How do usage and length limits work (límite de sesión que se renueva
// cada cinco horas desde el primer mensaje, límites semanales, Ajustes › Uso, claude.ai + Claude Code + escritorio comparten límite,
// factores de consumo, «Tools and connectors are token-intensive», apagar herramientas, acortar instrucciones, esfuerzo y razonamiento;
// gestión automática de conversaciones largas con ejecución de código) y Usage limit best practices (agrupar peticiones, ser concreto,
// proyectos: las partes en caché cuentan menos).
window.LECCIONES_V5['04-06'] = {
  id: '04-06', modulo: '04', orden: 6, formato: 7,
  titulo: 'Uso eficiente',
  subtitulo: 'Cómo funcionan los límites de uso y cómo sacar más trabajo de tu plan',
  minutos: 24, minPractica: 15, dominios: ['D5'],
  aprender: [
    ['Entender los límites', 'Límite de sesión que se renueva cada 5 horas, límites semanales y límite de longitud.'],
    ['Saber qué consume más', 'Conversaciones largas, adjuntos, herramientas, modelo, esfuerzo y tareas de varios pasos.'],
    ['Aplicar los hábitos oficiales', 'Agrupar, ser concreto, proyectos, conversaciones nuevas y apagar lo que no usas.'],
  ],

  apertura: {
    encargo: [
      'Es la semana del <strong>cierre trimestral</strong>: informe de plantilla, presentación para dirección y el dossier del comité. El <strong>martes</strong> por la tarde Claude te avisa de que te acercas a tu límite semanal.',
      'Revisas tu lunes: una conversación de cuatro horas en la que lo hiciste todo, con diez conectores activos, el modelo más potente y el esfuerzo al máximo para todo, y unas treinta correcciones del tipo «más corto», «ahora con tabla», «quita la introducción».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué crees que consumió más uso?',
        o: [
          ['Que el informe de plantilla era largo', false, 'La longitud del resultado cuenta, pero no explica un consumo tan alto.'],
          ['La suma de una conversación eterna, herramientas activas que no usabas y muchas correcciones, cada una sobre todo el contexto anterior', true, 'Cada mensaje en una conversación larga arrastra todo lo anterior, y cada herramienta activa añade peso. Sesión 2.'],
          ['Que Claude va más lento a final de mes', false, 'El uso no depende del calendario, sino de lo que envías y cómo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Los límites', minutos: 7,
      titulo: 'Tres límites que conviene distinguir',
      pregunta: '¿Cómo funcionan los límites de uso?',
      problema: 'No sabes si el aviso del martes significa que no podrás usar Claude hasta el lunes, o solo durante unas horas.',
      idea: [
        'Los planes de pago tienen un <strong>límite de sesión</strong> que se renueva cada cinco horas, contadas desde tu primer mensaje, y <strong>límites semanales</strong>. Los ves en Ajustes › Uso. Lo que haces en claude.ai, Claude Code y la app de escritorio <strong>cuenta para el mismo límite</strong>.',
        'Aparte está el <strong>límite de longitud</strong>: lo que cabe en una conversación, que viene de la ventana de contexto (lección 01.2). No es lo mismo quedarse sin uso de la semana que tener una conversación demasiado larga: lo primero se resuelve esperando o con más uso; lo segundo, empezando una conversación nueva.',
      ],
      porDentro: [
        'El uso se mide en el trabajo que hace el modelo, no en número de mensajes. Un mensaje corto en una conversación larga puede costar mucho más que un mensaje largo en una nueva, porque el modelo procesa todo lo que hay en la conversación cada vez.',
        'Por eso Anthropic no publica los límites como «X mensajes»: depende de lo que envías. Y los puede ajustar. No planifiques una entrega importante contando con «me quedan tantos mensajes»: mira el uso en Ajustes y deja margen.',
      ],
      dilo: {
        termino: 'Límite de uso', en: 'usage limit',
        define: 'Cantidad de procesamiento disponible en un plan durante una ventana de tiempo (sesión de cinco horas y semana), medida por el trabajo que hace el modelo y no por el número de mensajes.',
        equipo: 'El límite no son mensajes: una conversación larga gasta mucho más por mensaje.',
        tecnico: 'El consumo escala con el contexto procesado por petición; claude.ai, Claude Code y escritorio comparten cuota.',
        direccion: 'Con buenos hábitos, el mismo plan da para bastante más trabajo.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El martes has usado mucho Claude Code para el dossier. El miércoles abres claude.ai para el informe. ¿Qué pasa con tu uso?',
          o: [
            ['Empiezas de cero: son productos distintos', false, 'Comparten el mismo límite.'],
            ['Cuenta todo junto: claude.ai, Claude Code y escritorio comparten límite', true, 'Por eso conviene mirar Ajustes › Uso antes de una semana intensa.'],
            ['Claude Code no cuenta para el límite', false, 'Cuenta igual que el resto.'],
          ] },
      ],
      llevate: 'Sesión de cinco horas y límites semanales, compartidos entre claude.ai, Claude Code y escritorio. El límite de longitud es otra cosa: el de cada conversación.',
    },
    {
      id: 's2', corto: 'Qué consume', minutos: 8,
      recuerda: { h: 'justo',
        p: "Una conversación de cuatro horas en la que lo hiciste todo. Según 01.3, ¿qué le pasa al contexto?",
        r: "Cada mensaje carga todo lo anterior: lo que sobra cuesta y resta precisión. Una tarea por conversación." },
      titulo: 'Lo que más pesa',
      pregunta: '¿Qué hace que una sesión consuma tanto?',
      problema: 'Tu lunes tuvo de todo: una conversación de cuatro horas, adjuntos grandes, diez conectores, el modelo más potente y el esfuerzo máximo. ¿Qué pesó más?',
      idea: [
        'El centro de ayuda lista lo que influye en el uso: la longitud de los mensajes, el tamaño de los adjuntos, la <strong>longitud de la conversación</strong>, las <strong>herramientas</strong> (búsqueda web, investigación, conectores), el <strong>modelo</strong> elegido, el nivel de <strong>esfuerzo</strong>, los artefactos y las tareas de varios pasos.',
        'Dos destacan. La <strong>conversación larga</strong>, porque cada mensaje se procesa con todo lo anterior. Y las <strong>herramientas y conectores</strong>: según el centro de ayuda, consumen muchos tokens, incluso cuando solo están activos, porque sus definiciones viajan con cada mensaje.',
      ],
      porDentro: [
        'Piensa en el contexto como una mochila (lección 01.3). En cada mensaje, el modelo carga la mochila entera: instrucciones, documentos del proyecto, definiciones de herramientas y toda la conversación. Treinta correcciones en una conversación de cuatro horas son treinta veces cargar una mochila cada vez más pesada.',
        'El modelo y el esfuerzo multiplican ese coste: el más potente y con más razonamiento hace más trabajo por mensaje. Merece la pena para lo difícil; para un resumen o un cambio de formato, es gastar de más.',
      ],
      dilo: {
        termino: 'Contexto acumulado', en: 'accumulated context',
        define: 'Todo lo que el modelo debe procesar en cada petición de una conversación: instrucciones, documentos, definiciones de herramientas y mensajes anteriores. Crece con cada intercambio y es el principal motor del consumo.',
        equipo: 'Una conversación por tarea: cada mensaje en una conversación eterna arrastra todo lo anterior.',
        tecnico: 'El coste por petición escala con el contexto de entrada; reducimos herramientas activas y reiniciamos conversaciones por tarea.',
        direccion: 'El consumo depende sobre todo de cómo se trabaja, no de cuánto se usa la herramienta.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tu forma de trabajar del lunes. ¿Qué hábito disparó más el consumo?',
          lineas: [
            'Usar un proyecto con las definiciones de indicadores.',
            'Hacer los tres entregables en una sola conversación de cuatro horas con treinta correcciones.',
            'Pedir el informe con el formato descrito.',
            'Adjuntar solo la exportación del trimestre.',
          ],
          fallo: 1,
          porque: 'Cada corrección se procesó con toda la conversación anterior: el coste crece con cada mensaje.',
          arreglo: 'Una conversación por entregable y peticiones completas a la primera.' },
      ],
      llevate: 'Pesan más las conversaciones largas, las herramientas y conectores activos, y el modelo y el esfuerzo altos. Cada mensaje carga la mochila entera.',
    },
    {
      id: 's3', corto: 'Hábitos', minutos: 9,
      recuerda: { h: 'escalon',
        p: "Te quedan tres días y poco margen de uso. Según 01.4, ¿qué modelo y esfuerzo eliges para cada tarea?",
        r: "El modelo más pequeño que hace bien la tarea, y más esfuerzo solo en lo difícil. Ahorra y no empeora el resultado." },
      titulo: 'Los hábitos que ahorran también mejoran',
      pregunta: '¿Qué cambio para que me llegue la semana?',
      problema: 'Te quedan tres días de cierre y el informe más importante. Necesitas que el uso te alcance sin trabajar peor.',
      idea: [
        'Los hábitos que recomienda el centro de ayuda son los mismos que dan mejores resultados. <strong>Agrupar</strong> peticiones relacionadas en un mensaje. Ser <strong>concreto</strong> y pedir completo a la primera (módulo 02). Usar <strong>proyectos</strong> para el material de referencia, porque las partes en caché cuentan menos.',
        'Y además: una <strong>conversación nueva</strong> para cada trabajo distinto; <strong>apagar</strong> los conectores que no uses; <strong>bajar el esfuerzo</strong> o quitar el razonamiento cuando basta; y <strong>acortar las instrucciones</strong> del proyecto y quitar archivos que sobran. Cuando Claude trabaja con archivos, agrupa el trabajo relacionado en una sola tarea.',
      ],
      porDentro: [
        'La <strong>caché</strong> es contenido que el sistema ya ha procesado y puede reutilizar. Los documentos de un proyecto se repiten igual en cada conversación, así que se aprovechan de ella; si los pegas cada vez en el chat, se procesan de nuevo.',
        'Con la ejecución de código activada, las conversaciones largas se resumen automáticamente para poder seguir. Ayuda, pero no es gratis ni perfecto: una conversación nueva que empieza con un buen resumen tuyo suele rendir mejor.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Cinco mensajes seguidos: «hazme un resumen», «más corto», «con tabla», «añade el área», «quita la introducción».',
         'Un mensaje: «Resumen de 5 líneas con una tabla por área, sin introducción».',
         'cuatro correcciones, cada una sobre todo el contexto anterior, se convierten en una sola petición completa.'],
      ] },
      dilo: {
        termino: 'Higiene de contexto', en: 'context hygiene',
        define: 'Conjunto de hábitos para mantener en cada conversación solo la información y las herramientas necesarias: conversaciones por tarea, herramientas activadas a demanda, material fijo en proyectos e instrucciones breves.',
        equipo: 'Una conversación por tarea, solo los conectores que hacen falta y el material fijo en el proyecto.',
        tecnico: 'Minimizamos el contexto por petición: aprovechamos la caché de proyectos, activamos herramientas bajo demanda y ajustamos modelo y esfuerzo a la tarea.',
        direccion: 'Trabajando con método, el mismo plan rinde más y las respuestas son mejores.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Hábitos para los tres días que quedan. ¿Ahorran uso o lo gastan?',
          cajas: ['Ahorra', 'Gasta'],
          items: [
            ['Una conversación nueva para el informe, empezando con un resumen de lo decidido', 0, 'No arrastras el contexto del lunes.'],
            ['Dejar los diez conectores activos por si acaso', 1, 'Sus definiciones viajan con cada mensaje.'],
            ['Poner las definiciones de indicadores en el proyecto', 0, 'La caché hace que cuenten menos.'],
            ['Esfuerzo máximo para cambiar el formato de una tabla', 1, 'Tarea sencilla: menos esfuerzo basta.'],
            ['Pedir el informe completo en un solo mensaje bien descrito', 0, 'Menos correcciones.'],
          ] },
      ],
      llevate: 'Planifica, agrupa y limpia: conversación por tarea, herramientas a demanda, material fijo en proyectos y modelo y esfuerzo a la medida de la tarea.',
    },
  ],

  taller: {
    intro: 'Primero, una sesión de trabajo para reorganizar. Después, tu propia auditoría.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reorganiza este plan de trabajo para el miércoles del cierre.',
        original: 'Seguir en la conversación del lunes (ya lo tiene todo). Dejar los conectores activos. Ir pidiendo cosas sobre la marcha y corrigiendo. Modelo y esfuerzo al máximo para no arriesgar.',
        modelo: '1. Conversación nueva para el informe de plantilla, dentro del proyecto de People Analytics, empezando con un resumen de 5 líneas de lo decidido.\n2. Solo el conector de SharePoint activo; el resto apagado.\n3. Una petición completa (secciones, formato y criterio de terminado) en lugar de correcciones sueltas.\n4. Modelo potente y esfuerzo alto solo para el análisis; para el formato y los resúmenes, más ligero.',
        mira: [
          'Conversación nueva con un resumen, en lugar de arrastrar cuatro horas.',
          'Solo las herramientas de la tarea.',
          'Una petición completa en vez de muchas correcciones.',
          'Modelo y esfuerzo según la dificultad de cada parte.',
        ] },
    ],
  },

  practica: [
    ['Auditoría de hábitos', 'Revisa tus cinco últimas conversaciones: ¿cuántos mensajes eran correcciones? ¿Cuántas mezclaban tareas?', 10],
    ['Limpia un proyecto', 'Quita archivos sobrantes y acorta las instrucciones de tu proyecto principal.', 5],
  ],
  entregable: {
    titulo: 'Tu auditoría de uso',
    enunciado: 'Revisa una semana normal de trabajo con Claude y escribe qué consumió más y qué cambiarás, con los hábitos de la lección.',
    entrega: [
      'Tres conversaciones de la semana: duración, número de correcciones y herramientas activas.',
      'Qué factor pesó más en cada una y por qué.',
      'Tus cinco hábitos para la próxima semana de cierre.',
    ],
    rubrica: [
      ['Diagnóstico', 'Impresión general («uso mucho»).', 'Datos de tres conversaciones.', 'Y el factor principal de cada una, explicado.'],
      ['Hábitos', 'Genéricos.', 'Concretos y ligados a lo encontrado.', 'Y que además mejoran el resultado, no solo el consumo.'],
      ['Seguimiento', 'Ninguno.', 'Mira Ajustes › Uso antes de una semana intensa.', 'Y deja margen para lo importante.'],
    ],
    revisar: 'Actúa como formador experto en el uso de Claude en empresa. Evalúa mi auditoría de uso con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<auditoria>\n[pega aquí las conversaciones, el diagnóstico y los hábitos]\n</auditoria>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué hábito tendría más impacto.',
  },

  errores: [
    ['Muchos mensajes cortos de corrección.', 'Un mensaje completo.'],
    ['Conversaciones eternas.', 'Una por tarea, empezando con un resumen.'],
    ['Todo activado siempre.', 'Conectores y búsqueda solo cuando hacen falta.'],
    ['Modelo y esfuerzo máximos para todo.', 'Ajustar por tarea.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Vas a corregir varias cosas",
        "frase": "Todas en un solo mensaje completo.",
        "evita": "Muchos mensajes cortos que cargan la conversación entera cada vez."
      },
      {
        "cuando": "La conversación se ha hecho larga",
        "frase": "«Resume lo acordado» y sigue en una conversación nueva.",
        "evita": "Gastar más y obtener peores respuestas."
      },
      {
        "cuando": "Tienes conectores y búsqueda activos",
        "frase": "Actívalos solo cuando la tarea los necesita.",
        "evita": "Que pesen en cada mensaje."
      },
      {
        "cuando": "Usas siempre el mismo material",
        "frase": "Ponlo en un proyecto.",
        "evita": "Volver a subirlo cada vez."
      },
      {
        "cuando": "La tarea es sencilla",
        "frase": "Modelo ligero y menos esfuerzo.",
        "evita": "Gastar de más donde no aporta."
      }
    ],
    "ejemplos": [
      [
        "Cambia el título. / Ahora el color. / Y quita la última fila. / Y…",
        "Haz estos tres cambios: título con la cifra principal; tabla sin la última fila; el resto, igual.",
        "un mensaje completo en lugar de cinco correcciones."
      ],
      [
        "Llevo tres días en la misma conversación.",
        "Resume en diez líneas lo acordado y empiezo una conversación nueva con ese resumen.",
        "cada mensaje carga la conversación entera: conviene empezar limpio."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Llegas al límite de uso a menudo. ¿Qué revisas primero?",
        "o": [
          [
            "Cambiar de cuenta",
            false,
            "No arregla lo que gasta."
          ],
          [
            "Conversaciones largas, adjuntos y herramientas activas",
            true,
            "Es lo que más pesa en cada mensaje."
          ],
          [
            "Escribir más rápido",
            false,
            "No cambia el consumo."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "El límite de una conversación y el límite de uso, ¿son lo mismo?",
        "o": [
          [
            "Sí",
            false,
            "Son límites distintos."
          ],
          [
            "No: uno es de cada conversación; el otro, de la sesión y la semana",
            true,
            "Y los de uso se comparten entre claude.ai, Claude Code y la aplicación de escritorio."
          ],
          [
            "Solo en el plan gratuito",
            false,
            "La diferencia existe en todos los planes."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Un hábito gasta más de lo necesario. ¿Cuál?",
        "lineas": [
          "Una conversación por tarea.",
          "El material fijo en un proyecto.",
          "Todos los conectores activos siempre, por si acaso.",
          "Modelo ligero para tareas sencillas."
        ],
        "fallo": 2,
        "porque": "Las herramientas activas pesan en cada mensaje aunque no se usen.",
        "arreglo": "«Conectores y búsqueda, solo cuando hacen falta.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Uso eficiente",
    "puntos": [
      "Pesan las conversaciones largas, las herramientas activas y el modelo y el esfuerzo altos.",
      "Planifica, agrupa y limpia: un mensaje completo, una conversación por tarea, material fijo en proyectos.",
      "Modelo y esfuerzo a la medida de la tarea."
    ],
    "plantilla": "Lista de uso eficiente"
  },
  esencial: {
    resumen: [
      'Límite de sesión que se renueva cada 5 horas + límites semanales; se ven en Ajustes › Uso y los comparten claude.ai, Claude Code y escritorio.',
      'El uso depende del trabajo del modelo, no del número de mensajes: cada mensaje procesa el contexto acumulado.',
      'Pesan más: conversaciones largas, herramientas y conectores activos, adjuntos, modelo y esfuerzo.',
      'Hábitos: agrupar, ser concreto, proyectos (caché), conversación nueva por tarea, apagar lo que no se usa.',
    ],
    tabla: { titulo: 'Si te pasa…', cab: ['Si…', 'Haz esto'], filas: [
      ['Llegas al límite a menudo', 'Revisa conversaciones largas, adjuntos y herramientas activas.'],
      ['Repites el mismo material', 'Proyecto: las partes en caché cuentan menos.'],
      ['La conversación es muy larga', 'Resumen y conversación nueva.'],
      ['La tarea es sencilla', 'Modelo ligero y menos esfuerzo.'],
      ['Claude trabaja con tus archivos', 'Agrupa el trabajo relacionado en una tarea.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Lista de uso eficiente', uso: 'Antes de una sesión larga de trabajo.',
        texto: '[ ] ¿Tengo el mensaje completo planificado (tarea, contexto, formato)?\n[ ] ¿El material fijo está en un proyecto?\n[ ] ¿Solo están activos los conectores que necesito?\n[ ] ¿Es una conversación nueva para esta tarea?\n[ ] ¿Modelo y esfuerzo adecuados a la dificultad?' },
    ],
  },
  repaso: [
    ['¿Qué límites tienen los planes de pago?', 'Un límite de sesión que se renueva cada 5 horas y límites semanales, además del límite de longitud de cada conversación.'],
    ['¿Por qué una corrección en una conversación larga cuesta más?', 'Porque el modelo procesa toda la conversación anterior en cada mensaje.'],
    ['¿Por qué ayudan los proyectos a ahorrar uso?', 'Porque el material de referencia en caché cuenta menos.'],
    ['¿Cuentan Claude Code y claude.ai para el mismo límite?', 'Sí, comparten el límite.'],
  ],
  masAlla: [
    ['Gestión automática del contexto', 'Con la ejecución de código activada, las conversaciones largas se resumen automáticamente para seguir trabajando; aun así, una conversación nueva con un buen resumen suele rendir mejor.'],
    ['Más uso', 'El centro de ayuda describe opciones para ampliar el uso en planes de pago. Antes de ampliarlo, revisa los hábitos: suelen dar más margen que cualquier ampliación.'],
  ],
  glosario: [
    ['Límite de sesión', 'Cantidad de uso disponible en una ventana de 5 horas desde el primer mensaje.'],
    ['Contexto acumulado', 'Todo lo que el modelo procesa en cada mensaje de una conversación.'],
    ['Caché', 'Contenido ya procesado que se reutiliza y cuenta menos.'],
  ],
  fuentes: [
    ['Claude Help Center · How do usage and length limits work?', 'https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work'],
    ['Claude Help Center · Usage limit best practices', 'https://support.claude.com/en/articles/9797557-usage-limit-best-practices'],
  ],
};
