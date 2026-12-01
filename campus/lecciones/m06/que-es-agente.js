// Lección 06.1 · Qué es un agente — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: la directora pide «un agente de IA» para tres tareas de naturaleza muy distinta.
// Fuentes verificadas el 2026-11-27: Anthropic · Building effective agents (sistemas agénticos: flujos con caminos de código
// predefinidos y agentes que dirigen su propio proceso; modelo aumentado; empezar por lo más simple; coste y latencia a cambio de
// rendimiento; errores que se acumulan; pruebas en entornos aislados; «ground truth» del entorno; condiciones de parada; tres
// principios: simplicidad, transparencia e interfaz agente-ordenador) y Claude Agent SDK · Overview.
window.LECCIONES_V5['06-01'] = {
  id: '06-01', modulo: '06', orden: 1, formato: 7,
  titulo: 'Qué es un agente',
  subtitulo: 'Una llamada, un flujo o un agente: elegir el nivel de autonomía que la tarea necesita, y ni uno más',
  minutos: 26, minPractica: 25, dominios: ['D1'],
  aprender: [
    ['Distinguir los tres niveles', 'Una llamada al modelo, un flujo de trabajo con pasos fijos y un agente que decide sus propios pasos.'],
    ['Saber cuándo merece la pena un agente', 'Tareas abiertas cuyo número de pasos no se puede prever, a cambio de más coste, más latencia y errores que se acumulan.'],
    ['Poner los límites desde el diseño', 'Condición de parada, entorno de pruebas, permisos y puntos de revisión humana.'],
  ],

  apertura: {
    encargo: [
      'Tu directora vuelve de un congreso convencida: «Necesitamos agentes de IA». Te pide <strong>«un agente»</strong> para tres cosas: el informe mensual de absentismo, resumir los 400 comentarios abiertos de la encuesta de clima y averiguar <strong>por qué sube la rotación en Logística</strong> desde el verano.',
      'Las tres suenan a lo mismo: «que la IA lo haga». Pero no tienen nada que ver entre sí, y montar un agente para todo sería caro, lento y, en algún caso, menos fiable que lo que ya tienes.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cuál de las tres necesita de verdad un agente?',
        o: [
          ['El informe mensual de absentismo', false, 'Sus pasos son siempre los mismos: es un flujo de trabajo, más barato y predecible.'],
          ['Resumir los 400 comentarios', false, 'Es una tarea de una o pocas llamadas bien preparadas; no hay pasos que decidir.'],
          ['Averiguar por qué sube la rotación en Logística', true, 'No se sabe de antemano qué cruzar ni cuándo se tendrá la respuesta: los pasos dependen de lo que se encuentre. Sesión 1.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Tres niveles', minutos: 9,
      titulo: 'Llamada, flujo o agente',
      pregunta: '¿Qué distingue a un agente de lo demás?',
      problema: 'Para responder a tu directora necesitas una forma rápida de clasificar las tres tareas.',
      idea: [
        'Anthropic llama <strong>sistemas agénticos</strong> a todo lo que combina un modelo con herramientas, y distingue dos tipos. En un <strong>flujo de trabajo</strong> (workflow), el código decide el camino: paso 1, paso 2, paso 3, siempre igual. En un <strong>agente</strong>, el modelo decide el camino: elige qué herramienta usar, mira el resultado y decide el siguiente paso, hasta terminar o llegar a un límite.',
        'Por debajo de los dos está la <strong>llamada</strong> simple: una petición bien preparada, una respuesta. La prueba para clasificar es sencilla: si puedes escribir los pasos antes de empezar, es un flujo; si dependen de lo que se vaya encontrando, puede ser un agente.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Tres niveles de autonomía', items: [
        ['Una llamada', 'Una petición, una respuesta.', 'Resumir los comentarios de la encuesta'],
        ['Flujo de trabajo', 'El código fija los pasos.', 'Leer la exportación, calcular el absentismo, comparar y redactar'],
        ['Agente', 'El modelo decide los pasos.', '«Averigua por qué sube la rotación en Logística»'],
      ] },
      porDentro: [
        'La pieza básica de los tres es el <strong>modelo aumentado</strong>: un modelo con acceso a búsqueda, herramientas y memoria. Lo que cambia es quién decide el orden de uso de esas capacidades: nadie (llamada), el código (flujo) o el propio modelo (agente).',
        'Un agente funciona porque en cada paso recibe una señal real del entorno: la salida de un comando, el contenido de un archivo, una prueba que pasa o falla. Anthropic lo llama la «verdad del entorno». Sin ella, el agente no sabe si va bien: va a ciegas.',
      ],
      dilo: {
        termino: 'Sistema agéntico', en: 'agentic system',
        define: 'Sistema que combina un modelo de lenguaje con herramientas; incluye los flujos de trabajo (pasos fijados en código) y los agentes (el modelo decide sus pasos y herramientas de forma dinámica).',
        equipo: 'No todo lo que usa IA es un agente: si los pasos son siempre los mismos, es un flujo.',
        tecnico: 'Distinguimos workflows con rutas de código predefinidas de agentes que dirigen su propio uso de herramientas en bucle.',
        direccion: 'Usamos agentes solo donde aportan: tareas abiertas. Para lo repetitivo, flujos más baratos y predecibles.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Tareas de tu semana. ¿Qué nivel necesita cada una?',
          cajas: ['Llamada', 'Flujo de trabajo', 'Agente'],
          items: [
            ['Resumir los comentarios abiertos de la encuesta', 0, 'Una petición bien preparada.'],
            ['Cada lunes: leer la exportación, calcular rotación por área y redactar el resumen', 1, 'Pasos fijos que se repiten.'],
            ['Averiguar por qué sube la rotación en Logística', 2, 'Los pasos dependen de lo que encuentre.'],
            ['Traducir un comunicado al portugués', 0, 'Una respuesta.'],
            ['Revisar cada oferta de empleo con las mismas comprobaciones', 1, 'Siempre los mismos pasos.'],
          ] },
      ],
      llevate: 'Si puedes escribir los pasos antes de empezar, es un flujo. Si dependen de lo que se encuentre, puede ser un agente.',
    },
    {
      id: 's2', corto: 'Cuándo compensa', minutos: 8,
      recuerda: { h: 'escalon',
        p: "«¿Por qué no un agente para todo?» Según 01.4, ¿con qué criterio eliges?",
        r: "El nivel más pequeño que resuelve bien la tarea: menos coste, menos tiempo y menos errores acumulados. Y se decide con una muestra, no con impresiones." },
      titulo: 'El nivel más bajo que resuelva la tarea',
      pregunta: '¿Por qué no usar siempre un agente, si es lo más potente?',
      problema: 'Tu directora insiste: «¿Y por qué no un agente para todo? Así no hay que programar flujos».',
      idea: [
        'La guía de Anthropic es clara: empieza por la solución más simple y añade complejidad solo cuando mejore el resultado. Un agente cambia <strong>coste y tiempo</strong> por capacidad: hace más llamadas, tarda más y es menos predecible. Eso compensa en tareas abiertas; en tareas de pasos fijos, solo encarece.',
        'Y tiene un riesgo propio: los <strong>errores se acumulan</strong>. Un dato mal leído en el paso 3 contamina todo lo que viene después. En un informe que debe salir idéntico cada mes, la previsibilidad de un flujo vale más que la flexibilidad de un agente.',
      ],
      porDentro: [
        'En un flujo, entre paso y paso puede haber una <strong>comprobación en código</strong>: «¿el total cuadra con la exportación?». Si falla, se para. En un agente, el propio modelo decide si sigue, y puede seguir sobre un error sin darse cuenta.',
        'La guía también recomienda empezar con la API directamente antes que con frameworks: muchos patrones son pocas líneas, y un framework puede ocultar qué se envía al modelo y complicar encontrar errores.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Montemos un agente que haga el informe mensual de absentismo».',
         'El informe tiene siempre los mismos pasos: leer la exportación del sistema de RR. HH., calcular la tasa por área, comparar con el mes anterior y redactar. Flujo de trabajo con una comprobación en código entre pasos: más barato, más rápido y da lo mismo cada mes.',
         'pasos previsibles llevan a un flujo, no a un agente; la autonomía se reserva para lo que no se puede prever.'],
      ] },
      dilo: {
        termino: 'Errores en cascada', en: 'compounding errors',
        define: 'Fenómeno por el que un error en un paso temprano de un proceso de varios pasos se propaga y amplifica en todos los siguientes, especialmente cuando ningún control intermedio lo detecta.',
        equipo: 'En un agente, un dato mal leído al principio contamina todo lo demás: por eso ponemos comprobaciones.',
        tecnico: 'Mitigamos la acumulación de errores con gates en código entre pasos o, en agentes, con verificación del entorno en cada iteración.',
        direccion: 'Elegimos la solución más simple que funciona: más barata, más rápida y más fácil de controlar.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El informe de absentismo debe salir idéntico cada mes y llega a dirección. ¿Qué eliges?',
          o: [
            ['Un agente, porque se adapta si cambia algo', false, 'Esa flexibilidad es justo lo que no quieres en un informe que debe ser predecible.'],
            ['Un flujo de trabajo con comprobaciones en código entre pasos', true, 'Pasos fijos, resultado predecible y errores detenidos entre pasos.'],
            ['Una sola llamada con todos los datos', false, 'Sin comprobaciones intermedias, y con un único paso enorme difícil de revisar.'],
          ] },
      ],
      llevate: 'Empieza por lo más simple. Un agente cuesta más, tarda más y acumula errores: se gana su sitio cuando los pasos no se pueden prever.',
    },
    {
      id: 's3', corto: 'Los límites', minutos: 9,
      recuerda: { h: 'terminado',
        p: "El agente puede tardar veinte pasos o doscientos. Según 01.0, ¿qué tiene que estar escrito antes de que empiece?",
        r: "Terminado cuando, qué no tocar, plan antes de actuar e informe final. Un agente añade dos cosas más: límite de pasos y herramientas mínimas." },
      titulo: 'Autonomía con límites desde el diseño',
      pregunta: 'Si monto un agente para investigar un problema, ¿qué tengo que decidir antes?',
      problema: 'El agente de Logística va a leer exportaciones de bajas, encuestas de salida y datos de turnos. Puede tardar veinte pasos o doscientos. ¿Cómo sabes que parará y que no tocará lo que no debe?',
      idea: [
        'Un agente se diseña con cinco decisiones. <strong>Cuándo termina</strong>: qué es «hecho» y cómo se comprueba. Un <strong>límite de seguridad</strong>: número máximo de pasos, tiempo o coste. <strong>Qué puede tocar</strong>: herramientas mínimas y datos de prueba antes que reales. <strong>Cuándo te pregunta</strong>: antes de borrar, enviar o cuando se bloquea. Y que <strong>muestre su plan</strong> y sus pasos.',
        'Anthropic resume el diseño de agentes en tres principios: <strong>simplicidad</strong>, <strong>transparencia</strong> (mostrar los pasos de planificación) y cuidar la <strong>interfaz con sus herramientas</strong>, documentándolas y probándolas (lección 06.6). Y recomienda probarlos mucho en entornos aislados, con barreras, antes de dejarlos trabajar solos.',
      ],
      porDentro: [
        'La <strong>condición de parada</strong> es lo que separa un agente útil de uno que da vueltas. Sin ella, el agente decide por su cuenta cuándo ha terminado, que es uno de los fallos típicos que viste en la lección 05.2.',
        'Dónde los vas a encontrar: Claude Code y la propia app de Claude, cuando trabaja con archivos, son agentes listos para usar (lecciones 06.3 y 04.4). El Claude Agent SDK ofrece ese mismo bucle de agente como librería para construir los tuyos.',
      ],
      dilo: {
        termino: 'Condición de parada', en: 'stopping condition',
        define: 'Regla explícita que determina cuándo un agente debe terminar: al cumplirse un criterio de éxito comprobable o al alcanzar un límite de seguridad (pasos, tiempo o coste).',
        equipo: 'El agente sabe cuándo ha terminado y tiene un tope: no da vueltas sin fin.',
        tecnico: 'Definimos criterio de éxito verificable y max iterations; el agente expone su plan y pide confirmación antes de acciones irreversibles.',
        direccion: 'El agente tiene objetivos, límites de coste y puntos donde una persona decide.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'La ficha de diseño del agente de rotación. Falta algo esencial y una línea lo deja en evidencia. ¿Cuál falla?',
          lineas: [
            'Objetivo: explicar la subida de rotación en Logística desde junio.',
            'Herramientas: lectura de las exportaciones de bajas, encuestas de salida y turnos (copias seudonimizadas).',
            'Termina cuando: considere que tiene suficiente información.',
            'Me pregunta antes de: escribir fuera de salidas/.',
          ],
          fallo: 2,
          porque: '«Cuando considere» deja la parada a su criterio: es la puerta al «terminado antes de tiempo» o a no terminar nunca.',
          arreglo: 'Un criterio comprobable (tres hipótesis con su cifra de apoyo) y un límite: máximo 40 pasos.' },
      ],
      llevate: 'Antes de montar un agente: cuándo termina, límite de pasos, herramientas mínimas, cuándo pregunta y que muestre su plan. Primero en un entorno aislado.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo a un agente para poner límites. Después, la clasificación de tus tareas.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo para que el agente tenga límites claros.',
        original: 'Investiga por qué sube la rotación en Logística. Tienes acceso a todas las carpetas compartidas. Avísame cuando lo tengas.',
        modelo: 'Objetivo: explicar la subida de rotación voluntaria en Logística desde junio.\nTrabaja solo con datos/trabajo/ (copias seudonimizadas de bajas, encuestas de salida y turnos); no modifiques nada.\nAntes de empezar, enséñame tu plan en pasos.\nTerminas cuando tengas hasta tres hipótesis, cada una con la cifra que la apoya y su fuente. Máximo 40 pasos.\nSi te bloqueas o necesitas otros datos, para y pregúntame.',
        mira: [
          'El acceso pasa de «todas las carpetas» a una carpeta de copias.',
          'Muestra el plan antes de empezar (transparencia).',
          '«Avísame cuando lo tengas» se convierte en criterio comprobable y límite de pasos.',
          'Dice cuándo debe parar a preguntar.',
        ] },
    ],
  },

  practica: [
    ['Clasifica tus tareas', 'Elige cinco tareas de tu semana y clasifica cada una: llamada, flujo o agente. Justifica cada una en una línea.', 10],
    ['Baja un nivel', 'De las que marcaste como agente, ¿alguna se resuelve con un flujo? Escribe sus pasos fijos.', 5],
    ['Diseña los límites de tu primer agente', 'Para una tarea que sí sea de agente, rellena la ficha de diseño: objetivo, cuándo termina, herramientas, qué no puede tocar y cuándo te pregunta.', 10],
  ],
  entregable: {
    titulo: 'La respuesta a «necesitamos un agente»',
    enunciado: 'Alguien de tu entorno pide «un agente» para varias tareas. Escribe tu respuesta razonada: qué nivel necesita cada tarea y, para la que sí sea de agente, su ficha de diseño.',
    entrega: [
      'Tres tareas reales clasificadas como llamada, flujo o agente, con su porqué.',
      'Para la que sea de agente: objetivo, condición de parada, límite, herramientas, qué no toca y cuándo pregunta.',
      'Cómo se probaría antes de usarlo con datos reales.',
    ],
    rubrica: [
      ['Clasificación', 'Todo es «un agente».', 'Cada tarea con el nivel más bajo que la resuelve.', 'Y explica qué ganaría y qué perdería subiendo de nivel.'],
      ['Diseño', 'Sin límites.', 'Condición de parada comprobable y herramientas mínimas.', 'Y transparencia: muestra el plan y sus pasos.'],
      ['Prueba', 'Directo a datos reales.', 'Entorno aislado con datos ficticios.', 'Y un caso que debería hacerle parar.'],
    ],
    revisar: 'Actúa como arquitecto de IA que prefiere siempre la solución más simple que funciona. Evalúa mi respuesta con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<respuesta>\n[pega aquí la clasificación, la ficha del agente y el plan de prueba]\n</respuesta>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué tarea he sobredimensionado.',
  },

  errores: [
    ['Usar un agente para una tarea de pasos fijos.', 'Flujo de trabajo: más barato, rápido y predecible.'],
    ['Agente sin condición de parada.', '«Hecho» con su comprobación y un máximo de pasos.'],
    ['Darle todas las herramientas «por si acaso».', 'Solo las que la tarea necesita.'],
    ['Probarlo directamente con datos reales.', 'Entorno aislado y datos ficticios primero.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Te piden «un agente»",
        "frase": "¿Puedo escribir los pasos antes de empezar? Si sí, es un flujo de trabajo.",
        "evita": "Un agente caro e impredecible donde bastaba un flujo."
      },
      {
        "cuando": "Eliges la solución",
        "frase": "El nivel más bajo que resuelva la tarea: llamada, flujo o agente.",
        "evita": "Complicar lo sencillo."
      },
      {
        "cuando": "Diseñas un agente",
        "frase": "«Terminado cuando [comprobación]; máximo [n] pasos.»",
        "evita": "Un agente que no sabe cuándo parar."
      },
      {
        "cuando": "Le das herramientas",
        "frase": "Solo las que la tarea necesita.",
        "evita": "Darle todo «por si acaso»."
      },
      {
        "cuando": "Antes de usarlo con datos reales",
        "frase": "Entorno aislado y datos ficticios primero.",
        "evita": "Errores con consecuencias reales."
      }
    ],
    "ejemplos": [
      [
        "Monta un agente que prepare el informe mensual (siempre los mismos pasos).",
        "Flujo de trabajo: leer el archivo, calcular, comparar con el mes anterior y redactar, con una comprobación entre pasos.",
        "pasos fijos: flujo, más barato, rápido y predecible."
      ],
      [
        "Agente: averigua lo que pasa con los datos y arréglalo.",
        "Agente: investiga por qué sube [indicador] en [área]. Herramientas: solo lectura de los datos. Terminado cuando presentes tres causas con su evidencia; máximo 20 pasos; pregunta antes de cambiar nada.",
        "condición de parada, límites y herramientas mínimas."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "El informe mensual tiene siempre los mismos pasos. ¿Qué montas?",
        "o": [
          [
            "Un agente autónomo",
            false,
            "Sería más caro y menos predecible."
          ],
          [
            "Un flujo de trabajo con comprobaciones entre pasos",
            true,
            "Los pasos se conocen de antemano."
          ],
          [
            "Una sola llamada",
            false,
            "Son varios pasos que conviene comprobar."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "¿Cuándo se gana un agente su sitio?",
        "o": [
          [
            "Cuando la tarea es importante",
            false,
            "La importancia no cambia el tipo de tarea."
          ],
          [
            "Cuando los pasos dependen de lo que se encuentre",
            true,
            "Si no se pueden prever, puede ser un agente."
          ],
          [
            "Siempre que haya datos",
            false,
            "Muchas tareas con datos son flujos."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea del diseño del agente es peligrosa. ¿Cuál?",
        "lineas": [
          "Terminado cuando presente tres causas con evidencia.",
          "Máximo 20 pasos.",
          "Acceso a todas las herramientas disponibles.",
          "Pregunta antes de cambiar nada."
        ],
        "fallo": 2,
        "porque": "Cuantas más herramientas, más puede equivocarse y con más alcance.",
        "arreglo": "«Herramientas: solo lectura de los datos del proyecto.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Qué es un agente",
    "puntos": [
      "Si puedes escribir los pasos antes de empezar, es un flujo; si dependen de lo que se encuentre, puede ser un agente.",
      "El nivel más bajo que resuelva la tarea.",
      "Antes de montarlo: cuándo termina, límite de pasos, herramientas mínimas, cuándo pregunta; primero en un entorno aislado."
    ],
    "plantilla": "Ficha de diseño de un agente"
  },
  esencial: {
    resumen: [
      'Sistema agéntico = modelo + herramientas. Flujo: el código decide los pasos. Agente: los decide el modelo.',
      'Empieza por lo más simple; sube de nivel solo si mejora el resultado.',
      'Un agente compensa en tareas abiertas; cuesta más, tarda más y sus errores se acumulan.',
      'Diseño: condición de parada, límite, herramientas mínimas, entorno aislado, revisión humana y pasos visibles.',
    ],
    tabla: { titulo: 'Qué nivel elegir', cab: ['Si la tarea…', 'Elige'], filas: [
      ['Se resuelve con una respuesta', 'Una llamada, con buen contexto y ejemplos.'],
      ['Tiene pasos fijos que se repiten', 'Flujo de trabajo, con comprobaciones entre pasos.'],
      ['Tiene pasos que dependen de lo que se encuentra', 'Agente, con condición de parada y límites.'],
      ['Necesita resultados idénticos cada vez', 'Flujo de trabajo: el agente es menos predecible.'],
      ['Toca datos de personas o acciones que no se deshacen', 'Agente solo con permisos mínimos, datos de prueba primero y confirmación humana.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de diseño de un agente', uso: 'Antes de montar cualquier agente.',
        texto: 'Objetivo: [qué debe conseguir, en una frase]\n¿Por qué no basta un flujo?: [qué pasos no se pueden prever]\nTermina cuando: [resultado + cómo se comprueba]\nLímite de seguridad: [máx. pasos / tiempo / coste]\nHerramientas: [solo las necesarias]\nNo puede tocar: [carpetas, datos, acciones]\nMe pregunta antes de: [borrar, enviar, publicar, cuando se bloquea]\nSe prueba en: [entorno aislado con datos ficticios]' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Encargo a un agente con límites', uso: 'Para delegar una tarea abierta en Claude Code o en Claude con archivos.',
        texto: 'Objetivo: [qué quiero saber o conseguir].\nContexto: [de dónde salen los datos, qué significa cada campo].\nTrabaja solo con [carpeta]; no modifiques [originales].\nAntes de empezar, enséñame tu plan en pasos.\nPara y pregúntame si [condición de bloqueo] o antes de [acción irreversible].\nHas terminado cuando [criterio comprobable]; enséñame la evidencia. Máximo [n] pasos.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia un flujo de trabajo de un agente?', 'En el flujo, el código fija los pasos; en el agente, el modelo decide los pasos según lo que va encontrando.'],
    ['¿Cuándo compensa un agente?', 'En tareas abiertas cuyo número de pasos no se puede prever.'],
    ['¿Qué tres principios propone Anthropic para diseñar agentes?', 'Simplicidad, transparencia (mostrar sus pasos de planificación) y cuidar la interfaz con sus herramientas.'],
    ['¿Qué es una condición de parada?', 'La regla que dice cuándo termina el agente: criterio comprobable o límite de pasos, tiempo o coste.'],
  ],
  masAlla: [
    ['El modelo aumentado', 'La pieza de partida de todo sistema agéntico: un modelo que puede buscar, usar herramientas y recordar. MCP es una de las formas de conectarle herramientas (módulo 04).'],
    ['Una guía con años', 'El artículo de Anthropic sobre agentes es de finales de 2024 y la propia página avisa de que parte de lo que dice sobre herramientas concretas ha quedado superado. Los principios (simplicidad, transparencia, buenas herramientas) siguen vigentes.'],
    ['Dónde los vas a encontrar', 'Claude Code es un agente que trabaja en tu ordenador. El Claude Agent SDK ofrece ese mismo bucle como librería para construir los tuyos. Lo verás en las lecciones 06.3 y 07.A1.'],
  ],
  glosario: [
    ['Sistema agéntico', 'Cualquier combinación de modelo y herramientas: incluye flujos de trabajo y agentes.'],
    ['Flujo de trabajo', 'Sistema en el que el código fija los pasos y el modelo resuelve cada uno.'],
    ['Agente', 'Sistema en el que el modelo decide sus pasos y qué herramientas usar hasta terminar.'],
    ['Condición de parada', 'Regla que dice cuándo termina el agente: tarea comprobada o límite de pasos, tiempo o coste.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Agent SDK · Overview', 'https://code.claude.com/docs/en/agent-sdk/overview'],
  ],
};
