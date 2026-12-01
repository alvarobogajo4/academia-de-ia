// Lección 02.1 · Las piezas de una buena petición — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: resumir el informe de absentismo del tercer trimestre para el comité de planta.
// Fuentes: Anthropic «Prompting best practices» (ser claro y directo; la regla de oro del colega con poco contexto;
// explicar el motivo de una instrucción, con el ejemplo del lector de voz y los puntos suspensivos; documentos largos
// arriba y la pregunta al final, hasta un 30 % mejor en sus pruebas; los modelos recientes siguen las instrucciones con precisión).
window.LECCIONES_V5['02-01'] = {
  id: '02-01', modulo: '02', orden: 1, formato: 7,
  titulo: 'Las piezas de una buena petición',
  subtitulo: 'Contexto, tarea, formato, material y límites: lo que Claude necesita para acertar a la primera',
  minutos: 28, minPractica: 35, dominios: ['D3'],
  aprender: [
    ['Especificar una petición completa', 'Con las cinco piezas: contexto, tarea, formato, material y límites.'],
    ['Detectar los huecos antes de enviar', 'Con la prueba del compañero recién llegado.'],
    ['Ajustar la extensión a la complejidad', 'Corta, media o por secciones, según las reglas y el material, no según lo importante que sea.'],
  ],

  apertura: {
    encargo: [
      'Miércoles, 16:40. El director de planta te reenvía el informe de absentismo del tercer trimestre (12 páginas) con una línea: <strong>«Resúmemelo para el comité de mañana»</strong>.',
      'Sabes algo que el correo no dice: el comité tiene que decidir si refuerza el turno de noche, y solo habrá cinco minutos para el punto. Esa diferencia entre lo que te piden y lo que de verdad se necesita es justo lo que Claude no puede adivinar.',
    ],
    preguntas: [
      { tipo: 'elegir', p: 'Si le pasas a Claude el informe con «Resume este informe», ¿qué es lo más probable?',
        o: [
          ['Un resumen malo, porque la petición es corta', false, 'La extensión no es el problema: una petición corta puede ser perfecta si la tarea es sencilla.'],
          ['Un resumen correcto que no sirve para la decisión del comité', true, 'Claude resumirá lo que parece importante en general. Sin saber para qué es, no puede priorizar lo que afecta al turno de noche. Es la pieza que más se olvida: el contexto.'],
          ['Que Claude pregunte para qué es el resumen', false, 'Puede pasar, pero no es lo habitual: los modelos recientes hacen lo que se les pide con precisión. Si quieres que pregunte, díselo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'El compañero', minutos: 8,
      recuerda: { h: 'fuente',
        p: "Antes de seguir: Claude solo tiene el documento y una frase tuya. Según viste en 01.1, ¿de dónde saca lo que no está en ninguno de los dos?",
        r: "De lo general que aprendió en su entrenamiento: lo supone. Lo de tu caso (para qué es, quién lo lee, qué se decide) solo lo sabe si se lo das. Esta sesión va de eso." },
      titulo: 'Claude es un compañero brillante que acaba de llegar',
      pregunta: '¿Por qué una petición «clara» para mí no lo es para Claude?',
      problema: 'Para ti, «resúmemelo para el comité» está clarísimo: conoces la planta, el problema del turno de noche y al director. Claude solo tiene el informe y esa frase.',
      idea: [
        'Claude sabe mucho de casi todo, pero nada de tu empresa, de tu público ni de tu criterio. Lo que no le das, lo completa con <strong>suposiciones razonables</strong>, y una suposición razonable no tiene por qué ser la tuya. El resultado puede parecer impecable y aun así no servir.',
        'Anthropic lo resume en su guía con una regla práctica: enseña tu petición a un compañero con poco contexto. Si se confundiría, Claude también. Es la <strong>prueba del compañero recién llegado</strong>, y se pasa <em>antes</em> de enviar, no después de ver el resultado.',
      ],
      porDentro: [
        'Un modelo de lenguaje genera la continuación más probable dado todo lo que tiene delante. Si el contexto no fija el propósito, el resultado converge hacia lo que sería un buen resumen <em>en general</em>: ordenado, equilibrado y neutro. Eso es precisamente lo que no necesita quien va a usarlo.',
        'Además, la guía de Anthropic advierte de que los modelos recientes siguen las instrucciones con mucha precisión: hacen lo que pides, no lo que tenías en mente. Si quieres más (preguntas, opciones, un enfoque concreto), hay que pedirlo de forma explícita.',
      ],
      dilo: {
        termino: 'Especificación de la tarea', en: 'task specification',
        define: 'Describir el encargo con la información suficiente para que quien lo ejecuta no tenga que suponer: propósito, entregable, formato, material y límites.',
        equipo: 'Claude no conoce nuestro trabajo: si no le contamos para qué es, hará algo correcto pero genérico.',
        tecnico: 'El modelo completa la información que falta con la distribución más probable; una especificación incompleta da resultados plausibles pero mal enfocados.',
        direccion: 'La calidad de lo que devuelve la IA depende de cómo se encarga. Unos minutos de especificación ahorran rehacer el trabajo.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Cuál de estas peticiones pasa la prueba del compañero recién llegado?',
          o: [
            ['«Prepárame lo del absentismo para mañana.»', false, '«Lo del absentismo» y «mañana» solo tienen sentido para ti: un recién llegado no sabría qué entregar ni para quién.'],
            ['«Resume el informe adjunto en 5 puntos para el comité de planta, que decide si refuerza el turno de noche.»', true, 'Dice qué, para quién y qué decisión apoya: alguien sin contexto podría hacerlo.'],
            ['«Eres un experto en absentismo. Haz el mejor resumen posible.»', false, 'El superlativo no aporta información. Sigue sin saber para qué es ni para quién.'],
          ] },
      ],
      llevate: 'Lo que no le das a Claude, lo supone. Pasa la prueba del compañero recién llegado antes de enviar.',
    },
    {
      id: 's2', corto: 'Las cinco piezas', minutos: 12,
      titulo: 'Las cinco piezas de una petición',
      pregunta: '¿Qué tiene que llevar una petición para no dejar huecos?',
      problema: 'Quieres pedir el resumen bien, pero ¿qué le cuentas? ¿El problema del turno de noche? ¿Cuántos puntos? ¿Que cite las páginas? ¿Qué hace si un dato no está en el informe?',
      idea: [
        'Una petición completa responde a cinco preguntas, y cada una es una pieza. No hace falta etiquetarlas ni escribirlas en orden: basta con que estén.',
        'La que más se olvida es el <strong>contexto</strong>, y es la que más rinde. Una regla sin contexto solo se cumple en los casos que previste quien la escribió. Con el contexto, Claude puede decidir bien también en los que no.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las cinco piezas', items: [
        ['Contexto', 'Para qué es, quién lo va a leer y qué hay detrás.', '«El comité decide si refuerza el turno de noche»'],
        ['Tarea', 'Un verbo y un entregable concretos.', '«Resume en 5 puntos…»'],
        ['Formato', 'Extensión, estructura, tono y tipo de archivo.', '«Cada punto con su cifra y su página»'],
        ['Material', 'Documentos, datos o ejemplos. Mejor adjuntar que describir.', '«Te adjunto el informe del tercer trimestre»'],
        ['Límites', 'Qué no debe hacer y cuándo debe avisar.', '«Si algo no consta, dilo; no lo deduzcas»'],
      ] },
      porDentro: [
        'La guía de Anthropic pone un ejemplo muy claro de por qué funciona el contexto. «No uses puntos suspensivos» es una regla. «Tu respuesta la leerá en voz alta un sintetizador, así que no uses puntos suspensivos, porque no sabrá pronunciarlos» es una regla con su motivo. Con el motivo, Claude entiende la intención y la aplica a casos parecidos que no habías mencionado, como evitar también los símbolos o las tablas.',
        'Con el material hay un detalle de orden: con documentos largos, pon el documento arriba y la pregunta al final. En las pruebas de Anthropic, esto mejora la calidad de la respuesta hasta en un 30 %.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Resume este informe.',
         'Te adjunto el informe de absentismo del tercer trimestre (12 páginas).\nLo presentaré en 5 minutos al comité de planta, que debe decidir si refuerza el turno de noche.\nResume en 5 puntos lo que afecta a esa decisión, cada uno con su cifra y la página de donde sale.\nSi algo no consta en el informe, dilo; no lo deduzcas.',
         'aparecen las cinco piezas: material (el informe), contexto (comité, 5 minutos y la decisión), tarea (resume lo que afecta a la decisión), formato (5 puntos con cifra y página) y límites (no deducir).'],
      ] },
      dilo: {
        termino: 'Contexto de la tarea', en: 'task context',
        define: 'La información sobre el propósito, el destinatario y la situación de un encargo. Permite al modelo priorizar y generalizar más allá de las reglas explícitas.',
        equipo: 'Antes de pedirle nada, cuéntale para qué es y quién lo va a leer: es lo que más mejora el resultado.',
        tecnico: 'Damos el propósito y el motivo de cada restricción para que el modelo generalice la intención, no solo la letra de la instrucción.',
        direccion: 'Si explicamos para qué es cada informe, la IA prioriza lo que importa para la decisión y no un resumen genérico.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Esta petición mejorada tiene cinco frases. ¿Qué pieza aporta cada una?',
          cajas: ['Contexto', 'Tarea', 'Formato', 'Material', 'Límites'],
          items: [
            ['«Te adjunto el informe de absentismo del tercer trimestre.»', 3, 'Es lo que Claude va a leer.'],
            ['«El comité de planta decide si refuerza el turno de noche.»', 0, 'Dice para qué es y qué decisión apoya.'],
            ['«Resume lo que afecta a esa decisión.»', 1, 'Verbo y entregable.'],
            ['«En 5 puntos, cada uno con su cifra y su página.»', 2, 'Extensión y estructura.'],
            ['«Si algo no consta, dilo; no lo deduzcas.»', 4, 'Qué no debe hacer y cómo avisar.'],
          ] },
      ],
      llevate: 'Contexto, tarea, formato, material y límites. Y del contexto, sobre todo el para qué.',
    },
    {
      id: 's3', corto: 'Cuánto escribir', minutos: 6,
      recuerda: { h: 'justo',
        p: "La tentación es escribir media página «para que no falte nada». ¿Qué viste en 01.3 sobre dar más contexto del necesario?",
        r: "El contexto es un presupuesto de atención: lo que sobra resta precisión a lo que importa. Se da el conjunto más pequeño que consigue el resultado." },
      titulo: 'La extensión depende de la complejidad, no de la importancia',
      pregunta: '¿Cuándo basta una frase y cuándo hace falta una página?',
      problema: 'El resumen para el comité es importante, así que la tentación es escribir una petición de media página «para que no falte nada». Pero el director también te pide un correo de dos líneas para convocar a los mandos, y es igual de urgente.',
      idea: [
        'Lo que decide la extensión de una petición es su <strong>complejidad</strong>: cuántas reglas hay, cuánto material y cuántos pasos. La importancia no cuenta. Un correo urgente al director se puede pedir en dos frases. Un informe rutinario con diez reglas de formato, no.',
        'Si la petición no cabe en un párrafo, no la alargues sin más: pasa al <strong>esquema por secciones</strong> o divídela en pasos (lo verás en la lección 02.3). Y si repites el mismo contexto cada día, ese contexto no va en el mensaje, sino en las instrucciones de un proyecto (módulo 03).',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué extensión pide cada tarea', cab: ['Si la tarea…', 'Petición'], filas: [
        ['Es una consulta o algo sencillo', 'Corta: una o dos frases con la tarea y el formato'],
        ['Tiene material y un resultado concreto', 'Media: las cinco piezas en un párrafo'],
        ['Tiene muchas reglas o varios archivos', 'Por secciones (lección 02.3)'],
        ['No sabes bien qué quieres', 'Pide antes opciones o preguntas'],
      ] },
      porDentro: [
        'La extensión tiene coste. Todo lo que escribes ocupa contexto y compite por la atención del modelo; una petición inflada con instrucciones obvias diluye las que importan. Por eso el objetivo no es escribir mucho, sino que no falte nada y que no sobre nada.',
        'Cuando no sabes qué quieres, una técnica útil es invertir la dirección: termina con «antes de empezar, hazme las preguntas que necesites». Claude detecta huecos que no habías visto y la conversación cubre lo que la petición no cubría.',
      ],
      dilo: {
        termino: 'Petición proporcional', en: 'right-sized prompt',
        define: 'Petición cuya extensión y estructura se ajustan a la complejidad de la tarea: suficiente para no dejar huecos, sin instrucciones que no aporten.',
        equipo: 'No hace falta escribir una página para todo: lo que manda es cuántas reglas y cuánto material hay.',
        tecnico: 'Ajustamos la petición a la complejidad de la tarea: las instrucciones de relleno consumen contexto y diluyen las relevantes.',
        direccion: 'Pedir bien no es escribir más: es escribir lo justo, y eso se nota en el tiempo que dedica el equipo.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El director te pide un correo de tres líneas para convocar a los mandos al comité. Es urgente e importante. ¿Qué petición haces?',
          o: [
            ['Una petición por secciones, porque es importante', false, 'La importancia no decide la extensión. Tres líneas sin reglas especiales no piden secciones.'],
            ['Una o dos frases: qué, para quién, tono y extensión', true, 'Es una tarea sencilla: «Redacta un correo de 3 líneas convocando a los mandos al comité de planta del jueves a las 10; tono directo».'],
            ['Pedirle primero que te haga preguntas', false, 'Útil cuando no sabes qué quieres. Aquí lo sabes perfectamente.'],
          ] },
      ],
      llevate: 'La extensión la decide la complejidad: reglas, material y pasos. Lo urgente puede pedirse en dos frases.',
    },
  ],

  taller: {
    intro: 'Primero, una petición para arreglar sin ayuda. Después, tus peticiones reales.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición con las cinco piezas. Inventa los datos que necesites, siempre ficticios.',
        original: 'Analiza estos datos.',
        modelo: 'Te adjunto la exportación del sistema de RR. HH. de altas y bajas de 2026, seudonimizada (departamento, fecha de alta, fecha de baja, motivo).\nLa usaré para explicar a la dirección dónde se concentra la rotación.\nCalcula la rotación por departamento y trimestre y explica la fórmula que usas.\nEntrega una tabla y tres conclusiones, cada una con su cifra.\nAntes de calcular, avísame si ves fechas incoherentes.',
        mira: [
          'Dice qué material es y qué contiene (material).',
          'Dice para qué es y para quién (contexto).',
          'Tiene un verbo y un entregable concretos (tarea).',
          'Fija la forma del resultado (formato).',
          'Dice qué hacer ante datos raros (límites).',
        ] },
    ],
  },

  practica: [
    ['Audita tres peticiones tuyas', 'Busca tres peticiones que hiciste esta semana. Marca qué piezas tenían y cuál faltaba en la que peor salió.', 10],
    ['Reescribe la peor', 'Rehazla con la plantilla de las cinco piezas, ábrela en una conversación nueva y compara los dos resultados.', 10],
    ['Pasa la prueba del compañero', 'Antes de enviar tu próxima petición importante, usa la plantilla «Prueba del compañero recién llegado» y añade lo que Claude diga que falta.', 5],
  ],
  entregable: {
    titulo: 'Tu petición de cinco piezas para un encargo real',
    enunciado: 'Elige un encargo de tu semana que te hayan pedido con poco contexto (un resumen, una tabla, un correo importante) y escribe la petición completa para Claude. Usa datos ficticios o seudonimizados. Pásale después la prueba del compañero y revísala con el prompt de abajo.',
    entrega: [
      'El encargo tal como te llegó, en una frase.',
      'Tu petición con las cinco piezas.',
      'Lo que añadiste tras pasar la prueba del compañero recién llegado.',
    ],
    rubrica: [
      ['Contexto', 'No dice para qué es ni para quién.', 'Dice el destinatario y el propósito.', 'Y la decisión concreta que apoya el resultado.'],
      ['Tarea y formato', 'Verbo vago o sin entregable.', 'Verbo y entregable concretos, con formato.', 'Y el formato se justifica por el uso («5 minutos de comité»).'],
      ['Límites', 'No dice qué hacer si falta información.', 'Pide que avise de lo que no consta, sin deducirlo.', 'Y fija lo que no debe tocar o incluir, con su porqué.'],
      ['Proporción', 'Mucho más larga o más corta de lo que pide la tarea.', 'Extensión acorde a la complejidad.', 'Y no tiene ninguna frase que se pueda quitar sin perder nada.'],
    ],
    revisar: 'Actúa como un compañero recién llegado que va a ejecutar esta petición sin poder preguntarme nada. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<peticion>\n[pega aquí tu petición]\n</peticion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, lista las suposiciones que tendrías que hacer para ejecutarla.',
  },

  errores: [
    ['Pedir sin decir para qué es.', 'Empieza por el propósito y por quién lo va a leer.'],
    ['Verbos vagos: «mira», «haz algo con», «info sobre».', 'Un verbo y un entregable: «compara en una tabla…».'],
    ['Describir un documento en lugar de adjuntarlo.', 'Adjunta el material; describe solo lo que no está en él.'],
    ['Alargar la petición porque el encargo es importante.', 'La extensión la decide la complejidad, no la importancia.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Al empezar cualquier petición",
        "frase": "«Es para [quién] y servirá para [decisión o uso].»",
        "evita": "Un resultado correcto pero genérico."
      },
      {
        "cuando": "Defines la tarea",
        "frase": "Un verbo y un entregable: «Compara en una tabla…», «Resume en cinco puntos…».",
        "evita": "Verbos vagos como «mira» o «haz algo con»."
      },
      {
        "cuando": "Das una regla",
        "frase": "«[Regla], porque [motivo].»",
        "evita": "Que solo se cumpla en los casos que previste quien la escribió."
      },
      {
        "cuando": "Tienes un documento",
        "frase": "Adjúntalo y describe solo lo que no está en él.",
        "evita": "Que trabaje sobre tu resumen y no sobre el original."
      },
      {
        "cuando": "Puede faltar información",
        "frase": "«Si algo no consta, dilo; no lo deduzcas.»",
        "evita": "Suposiciones que no ves."
      }
    ],
    "ejemplos": [
      [
        "Hazme un resumen del informe.",
        "Resume el informe adjunto en cinco puntos para el comité de dirección, que decide si amplía el turno de noche. Cada punto con su cifra y su página. Si algo no consta, dilo.",
        "contexto (para quién y para qué), tarea, formato, material y límites."
      ],
      [
        "Esto es muy importante para mañana: hazlo perfecto, con todo detalle, revisa todo…",
        "Reescribe este aviso en tono cercano, en menos de 80 palabras, para todo el equipo.",
        "lo urgente se pide en dos frases: la extensión la decide la complejidad, no la importancia."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "«Resume el informe adjunto en cinco puntos, cada uno con su cifra.» ¿Qué pieza falta?",
        "o": [
          [
            "La tarea",
            false,
            "«Resume en cinco puntos» ya es la tarea."
          ],
          [
            "El contexto: para quién es y para qué",
            true,
            "Sin el para qué hará un buen resumen en general, no el que necesitas."
          ],
          [
            "El formato",
            false,
            "«Cinco puntos con su cifra» ya es el formato."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Un encargo urgente y sencillo. ¿Qué extensión le das?",
        "o": [
          [
            "Una página, porque es importante",
            false,
            "La importancia no añade información que Claude necesite."
          ],
          [
            "Dos o tres frases con las piezas que hacen falta",
            true,
            "La extensión la deciden las reglas, el material y los pasos."
          ],
          [
            "Una palabra clave",
            false,
            "Le faltarían el contexto y la tarea."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea es demasiado vaga. ¿Cuál?",
        "lineas": [
          "Es para el comité de dirección del jueves.",
          "Mira lo de las ventas y haz algo.",
          "Usa el Excel adjunto.",
          "Si falta algún dato, dilo."
        ],
        "fallo": 1,
        "porque": "«Mira» y «haz algo» no dicen qué entregar.",
        "arreglo": "«Compara las ventas por región en una tabla, con la variación frente al año anterior.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Las cinco piezas",
    "puntos": [
      "Contexto, tarea, formato, material y límites. La que más rinde: el para qué.",
      "Pasa la prueba del compañero recién llegado: ¿lo entendería sin preguntarte?",
      "La extensión la decide la complejidad, no la importancia."
    ],
    "plantilla": "Petición de cinco piezas"
  },
  esencial: {
    resumen: [
      'Claude no conoce tu contexto: lo que no le das, lo supone.',
      'Cinco piezas: contexto, tarea, formato, material y límites. La que más rinde es el contexto.',
      'Una regla con su motivo se generaliza; con documentos largos, el material arriba y la pregunta al final.',
      'La extensión la decide la complejidad (reglas, material, pasos), no la importancia.',
    ],
    tabla: { titulo: 'Las cinco piezas de una petición', cab: ['Pieza', 'Pregunta que responde'], filas: [
      ['Contexto', '¿Para qué es, para quién y qué hay detrás?'], ['Tarea', '¿Qué verbo y qué entregable?'], ['Formato', '¿Qué extensión, estructura, tono y archivo?'],
      ['Material', '¿Con qué datos, documentos o ejemplos trabaja?'], ['Límites', '¿Qué no debe hacer y cuándo debe avisar?'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Petición de cinco piezas', uso: 'Para cualquier tarea con un resultado concreto.',
        texto: 'CONTEXTO: [para qué es, quién lo leerá, qué decisión apoya]\nTAREA: [verbo + entregable concreto]\nFORMATO: [extensión, estructura, tono, tipo de archivo]\nMATERIAL: [adjunto X / datos pegados abajo]\nLÍMITES: [qué no debe hacer o incluir; qué hacer si falta información]\n\nAntes de empezar, hazme las preguntas que necesites.' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Prueba del compañero recién llegado', uso: 'Pégala justo después de tu petición para que Claude detecte los huecos antes de empezar.',
        texto: 'Antes de hacer nada: lee mi petición como la leería un compañero capaz que acaba de llegar y no conoce mi trabajo. Dime qué información te falta o qué podrías interpretar de varias maneras. No empieces la tarea todavía.' },
    ],
  },
  repaso: [
    ['¿Qué pieza se olvida más y por qué importa?', 'El contexto (para quién y para qué). Con él, Claude decide bien en los casos que no has previsto; sin él, supone.'],
    ['¿Por qué una regla con su motivo funciona mejor que la regla sola?', 'Porque Claude entiende la intención y la aplica también a casos parecidos que no habías mencionado.'],
    ['Tienes un informe de 40 páginas y una pregunta. ¿En qué orden los pones?', 'Primero el documento y la pregunta al final: en las pruebas de Anthropic mejora la calidad hasta en un 30 %.'],
    ['¿Qué decide si una petición debe ser corta o por secciones?', 'La complejidad de la tarea (reglas, material y pasos), no su importancia.'],
  ],
  masAlla: [
    ['Los modelos recientes hacen lo que pides, no más', 'Siguen las instrucciones con mucha precisión. Si quieres que vaya más allá (más detalle, más opciones, propuestas que no has pedido), pídelo de forma explícita: no lo deducirá.'],
    ['Rol en una frase', 'Una frase al principio, como «Actúas como analista de People Analytics que prepara material para el comité de planta», orienta el enfoque y el tono. Lo verás a fondo en la lección 02.4.'],
    ['Cuando el contexto se repite', 'Si cada día explicas lo mismo (quién eres, tu empresa, tus formatos), ese contexto no va en la petición: va en tus instrucciones personales o en las de un proyecto (módulo 03).'],
  ],
  glosario: [
    ['Prompt', 'La petición que se le da al modelo: instrucciones, contexto y material.'],
    ['Especificación de la tarea', 'Descripción del encargo con la información suficiente para que quien lo ejecuta no tenga que suponer.'],
    ['Contexto de la tarea', 'Información sobre el propósito, el destinatario y la situación de un encargo.'],
    ['Prueba del compañero recién llegado', 'Comprobar si alguien capaz pero sin contexto entendería la petición; si no, Claude tampoco.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'],
  ],
};
