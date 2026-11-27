// Lección 01.4 · Modelos y esfuerzo — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: elegir modelo y esfuerzo para tres tareas del año con exigencias muy distintas.
// Fuentes: Claude Docs · Models overview, Effort y Extended thinking (verificadas el 2026-11-25). Los nombres de modelos
// cambian varias veces al año: la tabla se actualiza con la página oficial; el criterio (elegir con una muestra) perdura.
window.LECCIONES_V5['01-04'] = {
  id: '01-04', modulo: '01', orden: 4, formato: 7,
  titulo: 'Modelos y esfuerzo',
  subtitulo: 'Qué modelo usar para cada tarea, cuánto dejarle pensar y cómo decidirlo con datos',
  minutos: 27, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Conocer la familia actual', 'Fable, Opus, Sonnet y Haiku: para qué recomienda Anthropic cada uno.'],
    ['Ajustar el esfuerzo', 'Cuánto piensa y se extiende el modelo: más calidad a cambio de tiempo y coste.'],
    ['Decidir con una muestra', 'El modelo más pequeño que hace bien la tarea, comprobado con casos de respuesta conocida.'],
  ],

  apertura: {
    encargo: [
      'Planificas el año de People Analytics y hay tres tareas con IA sobre la mesa. <strong>1.</strong> Clasificar los 5.000 comentarios de la encuesta de clima. <strong>2.</strong> Los informes mensuales de rotación y absentismo. <strong>3.</strong> Diseñar el modelo de datos del nuevo cuadro de mando de plantilla, que tendrá que aguantar varios años.',
      'Tu instinto es usar el mejor modelo para todo, por si acaso. Informática te pide que lo justifiques: el modelo más potente es varias veces más caro y más lento.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué modelo usarías para clasificar los 5.000 comentarios?',
        o: [
          ['El más potente, para asegurar la calidad', false, 'Para clasificar con categorías cerradas, un modelo pequeño suele acertar igual, mucho más rápido y barato. Pero no lo supongas: lo comprobarás con una muestra (sesión 3).'],
          ['El más pequeño que acierte igual, comprobado con una muestra', true, 'Es el criterio profesional: capacidad suficiente al menor coste y tiempo, decidido con datos.'],
          ['Da igual: todos los modelos clasifican igual', false, 'No es así: en tareas ambiguas los modelos difieren. Por eso se mide.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'La familia', minutos: 9,
      titulo: 'Varios modelos para tareas distintas',
      pregunta: '¿Para qué sirve cada modelo?',
      problema: 'Las tres tareas del año no se parecen: una es mucho volumen y poca dificultad, otra es trabajo del día a día y la tercera es un diseño exigente que no admite errores de planteamiento.',
      idea: [
        'Anthropic ofrece varios modelos a la vez porque no todas las tareas necesitan lo mismo. Los más capaces razonan mejor en problemas difíciles y largos. Los más pequeños son mucho más rápidos y baratos en tareas sencillas y de mucho volumen. Todos los actuales tienen una ventana de 1 millón de tokens.',
        'Elegir modelo es gestionar un <strong>compromiso entre capacidad, coste y velocidad</strong>. El criterio profesional no es «el mejor», sino <strong>el más pequeño que hace bien la tarea</strong>. Para tus tres tareas: Haiku para clasificar, Sonnet para los informes y un modelo más capaz (Opus o Fable) para el diseño.',
      ],
      visual: { tipo: 'tabla', titulo: 'La familia actual (noviembre de 2026)', ancho: 640, cab: ['Modelo', 'Para qué lo recomienda Anthropic', 'Ejemplo en tu trabajo'], filas: [
        ['Fable 5.2', 'Razonamiento exigente y trabajo agéntico de largo recorrido', 'Diseñar el modelo de datos de un cuadro de mando'],
        ['Opus 5.5', 'Programación agéntica larga y trabajo de conocimiento', 'Un proyecto de varios días con Claude Code'],
        ['Sonnet 5.5', 'El mejor equilibrio entre velocidad e inteligencia', 'Análisis e informes del día a día'],
        ['Haiku 5.5', 'Mucho volumen y respuesta rápida: clasificar, extraer, enrutar', 'Clasificar 5.000 comentarios de una encuesta'],
      ] },
      porDentro: [
        'Los modelos más grandes tienen más capacidad para sostener razonamientos largos, planificar y no perder el hilo en tareas de muchos pasos. Esa capacidad tiene un precio: más tiempo por respuesta y un coste por token mayor (lección 01.2). En una tarea sencilla, esa capacidad extra no se nota en el resultado, pero sí en la factura y en la espera.',
        'Los nombres y versiones de los modelos cambian varias veces al año. Lo que perdura es el criterio: capacidad frente a velocidad y coste, comprobado con una muestra. Consulta siempre la página oficial de modelos antes de decidir.',
      ],
      dilo: {
        termino: 'Selección de modelo', en: 'model selection',
        define: 'Elegir, para cada tarea, el modelo que ofrece la calidad necesaria con el menor coste y latencia, partiendo del compromiso entre capacidad, coste y velocidad.',
        equipo: 'No usamos el modelo más potente para todo: cada tarea, el más pequeño que la haga bien.',
        tecnico: 'Asignamos el modelo por tarea según el compromiso capacidad–coste–latencia y lo revisamos cuando sale una versión nueva.',
        direccion: 'Ajustar el modelo a cada tarea reduce mucho el coste sin perder calidad donde importa.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cinco tareas de RR. HH. ¿Qué modelo probarías primero en cada una?',
          cajas: ['Haiku', 'Sonnet', 'Opus o Fable'],
          items: [
            ['Etiquetar por tema 5.000 comentarios con una lista cerrada.', 0, 'Mucho volumen, poca ambigüedad.'],
            ['Redactar el informe mensual de rotación a partir de una tabla.', 1, 'Trabajo diario de análisis y redacción.'],
            ['Diseñar con Claude Code el modelo de datos del cuadro de mando de plantilla.', 2, 'Razonamiento exigente y trabajo largo.'],
            ['Extraer cinco campos de 300 CV.', 0, 'Extracción repetida con contrato de datos.'],
            ['Analizar la encuesta de clima y proponer líneas de acción por área.', 1, 'Análisis del día a día con algo de criterio.'],
          ] },
      ],
      llevate: 'El modelo más pequeño que hace bien la tarea: capacidad suficiente al menor coste y tiempo.',
    },
    {
      id: 's2', corto: 'El esfuerzo', minutos: 8,
      titulo: 'El esfuerzo: cuánto dejarle pensar',
      pregunta: '¿Qué hago cuando el modelo se queda corto, o tarda de más?',
      problema: 'Los informes mensuales con Sonnet salen bien casi siempre, pero el de diciembre, con cambios de perímetro y fusiones de departamentos, se equivoca en el razonamiento. ¿Cambias de modelo o hay otra palanca?',
      idea: [
        'Además del modelo existe el <strong>esfuerzo</strong> (<em>effort</em>): una señal de cuánto debe pensar y extenderse. Con más esfuerzo, el modelo razona más y es más minucioso, pero tarda y cuesta más. Con menos, responde rápido y escueto. Los modelos actuales usan <strong>razonamiento adaptativo</strong>: deciden por sí mismos cuánto pensar, guiados por ese esfuerzo.',
        'Ante un razonamiento difícil, prueba <strong>más esfuerzo antes que cambiar de modelo a ciegas</strong>. Y al revés: en tareas sencillas y repetidas, menos esfuerzo responde antes y gasta menos.',
      ],
      visual: { tipo: 'tabla', titulo: 'Niveles de esfuerzo (API)', cab: ['Nivel', 'Cuándo'], filas: [
        ['low', 'Tareas simples y rápidas'],
        ['medium', 'Uso general'],
        ['high', 'Análisis y tareas complejas'],
        ['xhigh / max', 'Lo más difícil (no en todos los modelos)'],
      ] },
      porDentro: [
        'En la API, el esfuerzo se fija con el parámetro <code>effort</code>. No es un presupuesto fijo de tokens, sino una señal de comportamiento que afecta al texto, a las llamadas a herramientas y al razonamiento. En claude.ai eliges el modelo en el selector; en Claude Code, con /model, y el esfuerzo también se puede ajustar.',
        'El razonamiento no es gratis: los tokens que el modelo usa para pensar ocupan contexto y se cobran como salida, que es la parte cara (lección 01.2). Más esfuerzo es más calidad en lo difícil, pero también más coste y más espera.',
      ],
      dilo: {
        termino: 'Razonamiento adaptativo', en: 'adaptive reasoning',
        define: 'Capacidad del modelo para decidir si razona antes de responder y cuánto, guiado por el nivel de esfuerzo; el razonamiento consume tokens de salida.',
        equipo: 'Si Claude se equivoca en algo difícil, primero le damos más margen para pensar; si es fácil, menos.',
        tecnico: 'Ajustamos el parámetro effort por tarea: más esfuerzo en razonamiento complejo, menos en extracción y clasificación, teniendo en cuenta que el pensamiento se factura como salida.',
        direccion: 'Pagamos el razonamiento extra solo en las tareas que lo necesitan.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El informe de diciembre se equivoca al tratar la fusión de dos departamentos. ¿Qué pruebas primero?',
          o: [
            ['Subir el esfuerzo y comparar con el resultado anterior', true, 'Es un problema de razonamiento puntual: más esfuerzo es la palanca más directa y barata de probar.'],
            ['Cambiar a Haiku para que vaya más rápido', false, 'Un modelo más pequeño razona menos: empeoraría el problema.'],
            ['Pasar todos los informes del año al modelo más caro', false, 'Resuelve un caso a costa de encarecer los once que ya salían bien.'],
          ] },
      ],
      llevate: 'Ante un razonamiento difícil, más esfuerzo antes que cambiar de modelo a ciegas; en lo sencillo, menos.',
    },
    {
      id: 's3', corto: 'Decidir con datos', minutos: 8,
      titulo: 'Decidir con una muestra, no con impresiones',
      pregunta: '¿Cómo justifico ante Informática el modelo que elijo?',
      problema: 'Crees que Haiku clasificará bien los comentarios. Informática pregunta: «¿Cómo lo sabes?». Una impresión no basta para decidir 5.000 casos.',
      idea: [
        'La forma profesional de elegir es <strong>probar con una muestra</strong>: unos 50 casos cuya respuesta correcta ya conoces (por ejemplo, comentarios que clasificó a mano alguien del equipo). Pasas la muestra por dos modelos, o por dos niveles de esfuerzo, y comparas <strong>aciertos, tiempo y coste</strong>.',
        'Si el modelo pequeño acierta lo mismo que el grande, usas el pequeño para los 5.000 casos a una fracción del coste. Si no llega, ya sabes cuánto pierdes y puedes decidir con números.',
      ],
      porDentro: [
        'Esa muestra con respuestas conocidas es un <strong>conjunto de evaluación</strong>, la herramienta básica de cualquier sistema de IA serio. Sirve para elegir el modelo hoy y para volver a comprobar cuando salga una versión nueva o cambie la tarea. Lo trabajarás a fondo en el módulo 07.',
        'Dos cuidados. La muestra tiene que parecerse a los casos reales, incluidos los difíciles y ambiguos, no solo los fáciles. Y la respuesta correcta la fija una persona con criterio: si el «correcto» está mal, la comparación no vale.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Usar el modelo más potente para clasificar 5.000 comentarios, por si acaso.',
         'Probar Haiku y Sonnet con 50 comentarios ya clasificados a mano.\nHaiku: 46/50 aciertos. Sonnet: 47/50.\nDecisión: Haiku para los 5.000, por una fracción del coste; revisar a mano los que marque como «otro».',
         'la decisión se apoya en aciertos, coste y tiempo medidos en una muestra representativa, e incluye qué se revisa a mano.'],
      ] },
      dilo: {
        termino: 'Conjunto de evaluación', en: 'evaluation set',
        define: 'Muestra representativa de casos con su respuesta correcta conocida, usada para comparar modelos, prompts o versiones con métricas objetivas (aciertos, tiempo y coste).',
        equipo: 'Antes de elegir, probamos con 50 casos que ya sabemos resolver y vemos cuál acierta más por menos.',
        tecnico: 'Comparamos variantes sobre un conjunto de evaluación representativo, incluidos casos difíciles, con precisión, latencia y coste por caso como métricas.',
        direccion: 'Las decisiones sobre qué IA usar se toman con pruebas medidas, no por intuición: sabemos cuánto acierta y cuánto cuesta.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los pasos para elegir el modelo de la clasificación de comentarios.',
          pasos: [
            ['Reunir 50 comentarios representativos, también difíciles', 'la muestra debe parecerse a los casos reales.'],
            ['Clasificarlos a mano con criterio', 'es la respuesta correcta con la que se compara.'],
            ['Pasar la muestra por dos modelos', 'mismo prompt y mismos casos.'],
            ['Comparar aciertos, tiempo y coste, y decidir', 'el más pequeño que acierta lo suficiente.'],
          ] },
      ],
      llevate: 'Decide el modelo con una muestra de casos con respuesta conocida: aciertos, tiempo y coste.',
    },
  ],

  taller: {
    intro: 'Primero, una decisión de modelo para justificar. Después, tus tareas.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta justificación para que Informática la acepte.',
        original: 'Usaremos el modelo más potente para todo porque es el mejor.',
        modelo: 'Clasificación de comentarios: Haiku 5.5, esfuerzo bajo. En una muestra de 50 casos acertó 46 (Sonnet, 47) a una fracción del coste.\nInformes mensuales: Sonnet 5.5; subimos el esfuerzo solo en los meses con cambios de perímetro.\nDiseño del cuadro de mando: Opus 5.5, esfuerzo alto, porque es un trabajo largo y los errores de planteamiento son caros.\nRevisaremos la elección cuando salga un modelo nuevo, con la misma muestra.',
        mira: [
          'Un modelo por tarea, no uno para todo.',
          'La decisión de la tarea de volumen se apoya en una muestra medida.',
          'El esfuerzo se ajusta según la dificultad.',
          'Dice cuándo se revisará la decisión.',
        ] },
    ],
  },

  practica: [
    ['Clasifica tus tareas por modelo', 'Lista cinco tareas de tu semana y asigna a cada una un modelo y un esfuerzo. Justifícalo.', 10],
    ['Prueba con muestra', 'Con 10 comentarios ficticios ya clasificados, compara un modelo pequeño y uno intermedio. Cuenta aciertos.', 10],
  ],
  entregable: {
    titulo: 'La decisión de modelo de una tarea repetida, con su muestra',
    enunciado: 'Elige una tarea repetida de tu trabajo (clasificar, extraer, resumir) y decide su modelo con una muestra: al menos 20 casos ficticios con la respuesta correcta conocida, dos modelos o dos niveles de esfuerzo, y la decisión justificada.',
    entrega: [
      'La tarea, su volumen y cómo has construido la muestra (incluidos los casos difíciles).',
      'Los resultados: aciertos, tiempo y coste estimado por caso para cada opción.',
      'La decisión, qué se revisa a mano y cuándo se volverá a comprobar.',
    ],
    rubrica: [
      ['Muestra', 'Pocos casos y solo fáciles.', 'Al menos 20 casos con respuesta conocida.', 'Y representativa: incluye ambiguos y raros.'],
      ['Comparación', 'Una sola opción o impresiones.', 'Dos opciones con aciertos, tiempo y coste.', 'Y analiza en qué casos falla cada una.'],
      ['Decisión', 'Elige el más potente sin justificar.', 'El más pequeño que acierta lo suficiente.', 'Y define qué se revisa a mano y cuándo se repite la prueba.'],
    ],
    revisar: 'Actúa como responsable técnico que aprueba el uso de IA en la empresa. Evalúa mi decisión de modelo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<decision>\n[pega aquí la tarea, la muestra, los resultados y la decisión]\n</decision>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué sesgo podría tener mi muestra.',
  },

  errores: [
    ['Usar siempre el modelo más potente.', 'Elegir por tarea y comprobar con una muestra.'],
    ['Cambiar de modelo sin medir.', 'Comparar en los mismos 20-50 casos.'],
    ['Esfuerzo máximo para todo.', 'Subirlo solo cuando la tarea lo pide.'],
    ['Aprender los nombres de memoria.', 'Consultar la página oficial de modelos.'],
  ],
  esencial: {
    resumen: [
      'Fable y Opus: lo más exigente y largo; Sonnet: equilibrio; Haiku: rápido y barato para volumen.',
      'Esfuerzo: más pensamiento y detalle a cambio de tiempo y coste; el razonamiento se paga como salida.',
      'Ante un razonamiento difícil, más esfuerzo antes que cambiar de modelo a ciegas.',
      'Elige el modelo más pequeño que funciona, comprobándolo con una muestra de casos con respuesta conocida.',
    ],
    tabla: { titulo: 'Si la tarea…', cab: ['Si la tarea…', 'Elige'], filas: [
      ['Es sencilla y de mucho volumen', 'Haiku, esfuerzo bajo o medio.'],
      ['Es trabajo diario de análisis y redacción', 'Sonnet.'],
      ['Es un proyecto largo con agentes', 'Opus (o Fable si es muy exigente).'],
      ['Requiere razonamiento difícil', 'Más esfuerzo antes que cambiar a ciegas de modelo.'],
      ['Necesita respuesta rápida', 'Esfuerzo bajo o modelo pequeño.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Comparar modelos con una muestra', uso: 'Antes de decidir el modelo de una tarea repetida.',
        texto: 'Tarea: [descripción]\nMuestra: [n] casos con la respuesta correcta conocida\nModelo A: [nombre, esfuerzo] → aciertos [x/n], tiempo medio [s], coste por caso [$]\nModelo B: [nombre, esfuerzo] → aciertos [x/n], tiempo medio [s], coste por caso [$]\nDecisión: [modelo], porque [motivo]\nRevisar si: [cambia la tarea / sale un modelo nuevo]' },
    ],
  },
  repaso: [
    ['¿Qué modelo recomienda Anthropic para clasificar y extraer con mucho volumen?', 'Haiku: rápido y barato para tareas sencillas y repetidas.'],
    ['¿Qué controla el esfuerzo?', 'Cuánto piensa y se extiende el modelo: más esfuerzo, más minucioso pero más lento y caro.'],
    ['¿Por qué el razonamiento cuesta dinero?', 'Porque los tokens de pensamiento ocupan contexto y se cobran como salida.'],
    ['¿Cómo decides entre dos modelos?', 'Comparándolos en una muestra de casos con respuesta conocida: aciertos, tiempo y coste.'],
  ],
  masAlla: [
    ['Cada fase, su modelo', 'En un mismo proyecto puedes combinar modelos: uno muy capaz y con esfuerzo alto para diseñar la arquitectura, y uno rápido para las tareas repetidas del sistema ya construido.'],
    ['Esfuerzo en la API', 'El parámetro effort admite low, medium, high y, en algunos modelos, xhigh y max. Es una señal de comportamiento, no un límite fijo de tokens.'],
    ['Cuando sale un modelo nuevo', 'Repite la muestra antes de cambiar. Un modelo nuevo suele ser mejor en general, pero puede comportarse distinto en tu tarea concreta (lección 07.4).'],
  ],
  glosario: [
    ['Selección de modelo', 'Elegir para cada tarea el modelo con la calidad necesaria al menor coste y latencia.'],
    ['Esfuerzo (effort)', 'Señal de cuánto debe pensar y extenderse el modelo.'],
    ['Razonamiento adaptativo', 'El modelo decide si piensa antes de responder y cuánto, guiado por el esfuerzo.'],
    ['Conjunto de evaluación', 'Muestra de casos con respuesta conocida para comparar opciones con métricas.'],
  ],
  fuentes: [
    ['Claude Docs · Models overview', 'https://platform.claude.com/docs/en/about-claude/models/overview'],
    ['Claude Docs · Effort', 'https://platform.claude.com/docs/en/build-with-claude/effort'],
    ['Claude Docs · Extended thinking', 'https://platform.claude.com/docs/en/build-with-claude/extended-thinking'],
  ],
};
