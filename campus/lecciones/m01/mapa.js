// Lección 01.6 · El mapa de Claude — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: la empresa aprueba Claude y el equipo de RR. HH. pregunta qué usar para qué.
// Fuentes: centro de ayuda de Claude (colecciones de producto), Claude Code overview y Claude Docs (verificadas el 2026-11-25),
// y Claude Help Center · «Claude Cowork and chat are one Claude» (verificada el 2026-11-29: chat y Cowork son una sola
// conversación, que trabaja con archivos en la nube o, con Claude Desktop, en una carpeta del ordenador). Las superficies
// cambian a menudo: consultar el centro de ayuda.
window.LECCIONES_V5['01-06'] = {
  id: '01-06', modulo: '01', orden: 6, formato: 7,
  titulo: 'El mapa de Claude',
  subtitulo: 'Dónde está Claude, qué superficie usar para cada trabajo y qué está permitido con datos de la empresa',
  minutos: 24, minPractica: 20, dominios: ['D2'],
  aprender: [
    ['Conocer las superficies', 'Claude (web, escritorio y móvil, con el chat y Cowork ya unidos), Claude en Chrome, Claude Code y la API.'],
    ['Elegir el escalón adecuado', 'El más sencillo que resuelve la tarea, según el resultado y dónde están los datos.'],
    ['Trabajar dentro de lo aprobado', 'Solo superficies y conectores autorizados con datos de la empresa.'],
  ],

  apertura: {
    encargo: [
      'Tu empresa acaba de aprobar Claude para el departamento de RR. HH. En la reunión de equipo, tus compañeros preguntan: <strong>«¿Y qué usamos para qué?»</strong>. Una quiere redactar comunicados, otro ordenar cientos de nóminas escaneadas, otra rellenar formularios en el portal de un proveedor y tú quieres automatizar la clasificación del buzón.',
      'Para responder necesitas el mapa: qué superficies tiene Claude, para qué sirve cada una y qué se puede usar con datos de la empresa.',
    ],
    preguntas: [
      { tipo: 'elegir', p: 'Tu compañero quiere ordenar y renombrar cientos de archivos de su carpeta. ¿Qué le recomiendas?',
        o: [
          ['Subirlos por tandas a una conversación', false, 'Es lento y los archivos no quedan ordenados en su carpeta: para actuar sobre cientos de archivos en varios pasos conviene encargárselo a Claude como agente.'],
          ['Darle a Claude acceso a una carpeta con copias (con Claude Desktop) o usar Claude Code', true, 'Es trabajo de agente con archivos de su ordenador. En la app de Claude no necesita terminal; Claude Code es más potente para proyectos.'],
          ['La API', false, 'La API sirve para integrar Claude en un sistema que funciona sin ti. Para una tarea puntual es demasiado.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Las superficies', minutos: 9,
      titulo: 'Un mismo modelo, varias superficies',
      pregunta: '¿Dónde está Claude y para qué sirve cada sitio?',
      problema: 'Cuatro compañeros, cuatro necesidades distintas. Si todos se limitan a hacer preguntas en una conversación, dos de ellos se frustrarán: ordenar una carpeta o rellenar formularios en otra web pide algo más.',
      idea: [
        'Claude no es solo una ventana de chat. Es el mismo modelo disponible en varias <strong>superficies</strong>, cada una pensada para un tipo de trabajo. Muchas frustraciones vienen de pedir como pregunta lo que pedía un encargo a un agente, o de montar algo complejo cuando bastaba una conversación.',
        'Hay cuatro superficies principales. <strong>Claude</strong> (claude.ai, escritorio y móvil): desde 2026, el chat y Cowork son una sola conversación. Responde y, cuando la tarea necesita archivos o código, la continúa en un entorno en la nube o, con Claude Desktop, en una carpeta de tu ordenador; también admite tareas programadas. <strong>Claude en Chrome</strong>, que trabaja junto a cualquier página web. <strong>Claude Code</strong>, el agente para proyectos, en la terminal, el editor, el escritorio o la web. Y la <strong>API</strong>, para integrar Claude en tus propios sistemas.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las superficies de Claude', items: [
        ['Claude', 'Conversaciones y proyectos; trabaja con archivos en la nube o en tu ordenador. Módulos 02 a 04.', 'Pensar, redactar, analizar y tareas con documentos'],
        ['Claude en Chrome', 'Claude junto a cualquier página web. Módulo 04.', 'Tareas en aplicaciones web'],
        ['Claude Code', 'Agente en terminal, editor, escritorio y web. Módulos 05 y 06.', 'Proyectos, webs y automatizaciones'],
        ['API', 'Claude dentro de tus sistemas. Módulo 07.', 'Procesos que funcionan sin ti'],
      ] },
      porDentro: [
        'Detrás de todas está el mismo modelo; lo que cambia es <strong>a qué tiene acceso y cuánto actúa por sí mismo</strong>. En una conversación ve lo que le das; cuando trabaja con archivos (en su entorno en la nube, en la carpeta que le abras o en Claude Code), puede leerlos, escribirlos y ejecutar pasos. En Chrome puede leer y operar páginas. A través de la API, recibe lo que el sistema le envía y devuelve lo que el sistema espera.',
        'Las superficies se amplían con <strong>conectores</strong> (MCP), que les dan acceso a otras aplicaciones: el correo, el calendario o una carpeta compartida. Lo verás en el módulo 04.',
      ],
      dilo: {
        termino: 'Superficie', en: 'surface',
        define: 'Aplicación o entorno desde el que se usa el modelo (chat, agente de escritorio, extensión del navegador, agente de programación o API), con sus propios accesos y nivel de autonomía.',
        equipo: 'Es el mismo Claude en sitios distintos: la app para conversar y trabajar con documentos, Claude Code para proyectos y la API para procesos.',
        tecnico: 'Cada superficie expone el modelo con un conjunto de herramientas, permisos y nivel de autonomía distintos; la elección determina el alcance de acción y el riesgo.',
        direccion: 'Con una sola licencia de IA tenemos varias herramientas; el valor depende de usar la adecuada para cada trabajo.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Las peticiones de tu equipo. ¿Qué superficie corresponde a cada una?',
          cajas: ['Una conversación', 'Un encargo con archivos (Claude o Claude Code)', 'Claude en Chrome', 'API'],
          items: [
            ['Redactar los comunicados de la campaña de vacaciones.', 0, 'Una conversación con los puntos clave.'],
            ['Ordenar y renombrar cientos de nóminas escaneadas de una carpeta.', 1, 'Muchos archivos y varios pasos.'],
            ['Rellenar formularios en el portal web de un proveedor de formación.', 2, 'Trabajo dentro de una aplicación web.'],
            ['Clasificar cada correo que llega al buzón, sin nadie delante.', 3, 'Integrado en un proceso que funciona solo.'],
          ] },
      ],
      llevate: 'Mismo modelo, cuatro superficies: Claude (chat y Cowork unidos), Claude en Chrome, Claude Code y API. Cada una para un tipo de trabajo.',
    },
    {
      id: 's2', corto: 'Elegir', minutos: 8,
      titulo: 'El escalón más bajo que funciona',
      pregunta: '¿Cómo elijo sin complicarme?',
      problema: 'Una compañera ha visto una demostración de Claude Code y quiere montar un proyecto para redactar sus correos. Otro sigue pegando Excel uno a uno en el chat para unificarlos. Los dos están en el escalón equivocado.',
      idea: [
        'Piensa en las superficies como una <strong>escalera de autonomía</strong>: conversar, trabajar con tus archivos o en el navegador (Claude con archivos, Claude en Chrome), agente en proyectos (Claude Code) e integrar en sistemas (API). Cada escalón hace más, pero también pide más preparación y tiene más riesgo.',
        'La regla es elegir <strong>el escalón más bajo que resuelve la tarea</strong>. Para decidir, dos preguntas: ¿qué resultado necesitas (una respuesta, archivos trabajados, una tarea en una web, un proyecto o un proceso automático)? Y ¿dónde están los datos (adjuntos, en tu ordenador, en una web o en un sistema de la empresa)?',
      ],
      visual: { tipo: 'flujo', items: [
        ['Conversar', 'Claude: respuestas, textos, análisis.'],
        ['Trabajar con archivos', 'Claude con archivos (nube o tu ordenador) o Claude en Chrome.'],
        ['Agente en proyectos', 'Claude Code.'],
        ['Integrar en sistemas', 'API.'],
      ] },
      porDentro: [
        'Es el mismo principio que Anthropic aplica a los agentes: empezar por la solución más simple que funcione y solo añadir complejidad cuando aporta. Un proyecto en Claude Code para redactar un correo añade preparación sin ninguna ganancia. Unificar doce Excel pegándolos uno a uno y pidiéndolo como una pregunta cuesta horas y errores que un encargo bien hecho a un agente evita.',
        'Subir de escalón también cambia el riesgo: en el chat, el riesgo es creer una respuesta; con un agente, que actúe donde no debe; con la API, que falle sin que nadie lo vea. Por eso cada escalón pide más límites y más comprobación (lección 01.0).',
      ],
      dilo: {
        termino: 'Escalera de autonomía', en: 'autonomy ladder',
        define: 'Ordenar las formas de usar la IA de menos a más autonomía (conversar, actuar con archivos, agente en proyectos, sistema integrado) y elegir el escalón más bajo que resuelve la tarea.',
        equipo: 'Empezamos siempre por lo más sencillo: si basta el chat, chat; si hay muchos archivos, un agente.',
        tecnico: 'Seleccionamos la superficie mínima suficiente según resultado y ubicación de los datos, porque cada escalón de autonomía añade preparación y superficie de riesgo.',
        direccion: 'No montamos sistemas complejos donde basta una herramienta sencilla: el coste y el riesgo crecen con la autonomía.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Una compañera quiere montar un proyecto en Claude Code para redactar los correos de convocatoria a entrevistas. ¿Qué le dices?',
          o: [
            ['Que es buena idea: así lo tiene todo en un proyecto', false, 'Añade preparación (proyecto, archivos, permisos) sin ganancia: redactar un correo es una conversación.'],
            ['Que basta una conversación, y si los redacta a menudo, un proyecto de Claude con sus plantillas', true, 'El escalón más bajo que funciona. Para algo que repite, un proyecto del chat con instrucciones (módulo 03).'],
            ['Que lo automatice con la API', false, 'Sube dos escalones de golpe para algo que necesita su revisión en cada correo.'],
          ] },
      ],
      llevate: 'Elige el escalón más bajo que resuelve la tarea, según el resultado que necesitas y dónde están los datos.',
    },
    {
      id: 's3', corto: 'Lo aprobado', minutos: 7,
      titulo: 'Con datos de la empresa, solo lo aprobado',
      pregunta: '¿Qué puedo usar con datos de la empresa?',
      problema: 'Tu compañero comenta que, como en la cuenta de empresa aún no está activado que Claude trabaje con carpetas del ordenador, va a hacer lo de las nóminas en casa con su cuenta personal. «Total, es lo mismo».',
      idea: [
        'No es lo mismo. Cada superficie tiene <strong>permisos distintos sobre tus datos</strong>, y tu empresa decide qué superficies, cuentas y conectores están aprobados, con qué configuración y para qué datos. Una cuenta personal no tiene las condiciones del contrato de empresa, ni sus controles, ni su registro.',
        'La regla: con datos de la empresa, <strong>solo las superficies y conectores aprobados, desde la cuenta de empresa</strong>. Nunca conectes sistemas de la empresa a una cuenta personal ni subas datos de personas a herramientas no autorizadas. Si algo útil no está aprobado, se pide, no se rodea.',
      ],
      porDentro: [
        'A usar herramientas de IA no autorizadas para trabajo de la empresa se le llama <strong>IA en la sombra</strong> (<em>shadow AI</em>). Es uno de los riesgos que más preocupan a los responsables de seguridad: datos de personas fuera de los sistemas controlados, sin contrato que los proteja y sin rastro de quién hizo qué.',
        'Para alguien de RR. HH., que trabaja con los datos más sensibles de la empresa, esta disciplina es parte de la credibilidad profesional. Lo verás a fondo en los módulos 08 (RGPD) y 09 (ciberseguridad).',
      ],
      dilo: {
        termino: 'IA en la sombra', en: 'shadow AI',
        define: 'Uso de herramientas de IA no aprobadas por la organización para trabajo de la empresa, fuera de sus contratos, controles y registros.',
        equipo: 'Con datos de la empresa, solo la cuenta y las herramientas aprobadas; si necesitamos otra, la pedimos.',
        tecnico: 'Restringimos el uso a superficies y conectores aprobados en el tenant corporativo, con sus controles de datos y registro de actividad.',
        direccion: 'Ofrecer herramientas aprobadas y útiles es la mejor forma de evitar que el equipo use IA por su cuenta con datos sensibles.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'En la cuenta de empresa aún no está activado el trabajo con carpetas del ordenador. Tu compañero quiere usar su cuenta personal para ordenar las nóminas. ¿Qué haces?',
          o: [
            ['Le parece bien si después borra los archivos', false, 'Borrar después no deshace haber subido datos de personas a una cuenta sin las condiciones de la empresa.'],
            ['Le dices que no con datos de la empresa, y pedís juntos que se active o buscáis otra vía aprobada', true, 'Solo superficies aprobadas con datos de la empresa; lo que falta se pide.'],
            ['Que lo haga con los nombres cambiados', false, 'Seudonimizar reduce el riesgo, pero no convierte en aprobada una herramienta que no lo está.'],
          ] },
      ],
      llevate: 'Con datos de la empresa, solo superficies y conectores aprobados, desde la cuenta de empresa. Lo que falta se pide, no se rodea.',
    },
  ],

  taller: {
    intro: 'Primero, una recomendación para tu equipo. Después, tu mapa real.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta recomendación para tu equipo para que sirva de verdad.',
        original: 'Usad Claude para todo, que es muy bueno.',
        modelo: 'Claude (cuenta de empresa): comunicados, resúmenes y análisis de lo que adjuntéis.\nClaude con archivos (o Claude Code): tareas de varios pasos, siempre sobre copias.\nClaude en Chrome: formularios y tareas en portales web aprobados.\nPara automatizar algo que se repite (el buzón), lo planteamos con Informática.\nCon datos de personas: solo herramientas aprobadas y solo las columnas necesarias.',
        mira: [
          'Asigna cada superficie a un tipo de trabajo.',
          'Incluye un límite de seguridad (copias, datos mínimos).',
          'Deja la automatización para un proceso con Informática.',
          'Dice qué está aprobado y qué no.',
        ] },
    ],
  },

  practica: [
    ['Tu mapa', 'Lista diez tareas de tu mes y asigna a cada una la superficie adecuada. ¿Cuántas haces hoy en la superficie equivocada?', 10],
    ['Comprueba lo aprobado', 'Averigua qué superficies y conectores tiene aprobados tu empresa y anótalo en tu CLAUDE.md personal.', 5],
  ],
  entregable: {
    titulo: 'La guía de superficies de tu equipo',
    enunciado: 'Prepara una guía de una página para tu equipo de RR. HH.: qué superficie usar para cada tipo de trabajo, qué está aprobado en vuestra empresa y las reglas con datos de personas. Pensada para que la entienda alguien que empieza.',
    entrega: [
      'Una tabla de tareas habituales del equipo con su superficie y el motivo.',
      'Qué superficies y conectores están aprobados (o qué hay que preguntar a Informática).',
      'Tres reglas para trabajar con datos de personas.',
    ],
    rubrica: [
      ['Asignación', 'Todo en el chat, o la herramienta más compleja para todo.', 'Cada tarea en el escalón más bajo que funciona.', 'Y señala el riesgo de cada escalón.'],
      ['Gobierno', 'No dice qué está aprobado.', 'Distingue lo aprobado de lo pendiente.', 'Y dice a quién pedir lo que falta.'],
      ['Claridad', 'Lenguaje técnico que el equipo no entiende.', 'La entiende alguien que empieza.', 'Y cabe en una página.'],
    ],
    revisar: 'Actúa como responsable de RR. HH. que va a repartir esta guía al equipo. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<guia>\n[pega aquí tu guía]\n</guia>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pregunta me haría el equipo que la guía no responde.',
  },

  errores: [
    ['Pedir como una pregunta un trabajo de muchos pasos sobre archivos.', 'Un encargo a un agente: Claude con archivos o Claude Code.'],
    ['Montar un agente para una respuesta.', 'Una conversación.'],
    ['Usar superficies no aprobadas con datos de la empresa.', 'Solo las autorizadas, desde la cuenta de empresa.'],
  ],
  esencial: {
    resumen: [
      'Mismo modelo, cuatro superficies: Claude (chat y Cowork unidos), Claude en Chrome, Claude Code y API.',
      'Escalera de autonomía: conversar, trabajar con archivos, agente en proyectos e integrar en sistemas.',
      'Elige el escalón más bajo que funciona, según el resultado y dónde están los datos.',
      'Con datos de la empresa, solo superficies y conectores aprobados (nada de IA en la sombra).',
    ],
    tabla: { titulo: 'Si necesitas…', cab: ['Si necesitas…', 'Usa'], filas: [
      ['Pensar, redactar o analizar algo que adjuntas', 'Una conversación con Claude.'],
      ['Que trabaje con archivos de tu ordenador en varios pasos', 'Claude con acceso a una carpeta (Claude Desktop) o Claude Code.'],
      ['Que haga algo en una aplicación web', 'Claude en Chrome.'],
      ['Construir o mantener un proyecto', 'Claude Code.'],
      ['Que funcione sin ti, integrado en un proceso', 'API.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Mapa de tareas y superficies', uso: 'Para ordenar tu forma de trabajar con Claude.',
        texto: 'Tarea | Frecuencia | Dónde están los datos | Superficie | ¿Aprobada en mi empresa?\n[informe mensual] | mensual | exportación del sistema de RR. HH. | Claude Code | [sí/no]\n[comunicado] | semanal | mis notas | Claude | sí\n[...] | | | |' },
    ],
  },
  repaso: [
    ['¿Qué superficie usarías para unificar 12 Excel de tu ordenador?', 'Un encargo a un agente sobre una carpeta con copias: Claude con acceso a la carpeta (Claude Desktop) o Claude Code.'],
    ['¿Cuándo tiene sentido la API?', 'Cuando Claude debe funcionar integrado en un proceso o producto, sin ti delante.'],
    ['¿Qué es la escalera de autonomía?', 'Ordenar las superficies de menos a más autonomía y elegir el escalón más bajo que resuelve la tarea.'],
    ['¿Qué es la IA en la sombra y por qué es un riesgo?', 'Usar IA no aprobada con datos de la empresa: quedan fuera de contratos, controles y registros.'],
  ],
  masAlla: [
    ['Claude Code en todas partes', 'La documentación de Claude Code recoge que funciona en la terminal, en VS Code y JetBrains, en la app de escritorio (macOS y Windows) y en la web, además de integraciones con GitHub Actions o Slack.'],
    ['Las superficies cambian', 'Aparecen superficies nuevas con frecuencia. Ejemplo: en 2026 el chat y Cowork se unieron en una sola conversación, que llega por planes en fechas distintas (en Team se activa por defecto el 1 de diciembre de 2026 y la versión separada se retira el 1 de febrero de 2027). Consulta el centro de ayuda oficial para la lista actual y su disponibilidad en tu plan.'],
    ['Microsoft 365', 'Si tu empresa trabaja con Microsoft 365, Claude también puede conectarse a sus documentos y correo con los permisos que fije la empresa (lección 04.2).'],
  ],
  glosario: [
    ['Superficie', 'Aplicación o entorno desde el que se usa Claude, con sus accesos y su nivel de autonomía.'],
    ['Claude con archivos', 'Claude en su app trabajando como agente con archivos y código: en un entorno en la nube o en una carpeta de tu ordenador (antes, Cowork).'],
    ['API', 'Interfaz para usar Claude desde tus propios programas y procesos.'],
    ['Escalera de autonomía', 'Ordenar las formas de usar la IA de menos a más autonomía y elegir el escalón más bajo suficiente.'],
    ['IA en la sombra', 'Uso de herramientas de IA no aprobadas para trabajo de la empresa.'],
  ],
  fuentes: [
    ['Centro de ayuda de Claude', 'https://support.claude.com'],
    ['Claude Help Center · Claude Cowork and chat are one Claude', 'https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude'],
    ['Claude Code · Overview', 'https://code.claude.com/docs/en/overview'],
    ['Claude Developer Platform · Docs', 'https://platform.claude.com/docs/en/'],
  ],
};
