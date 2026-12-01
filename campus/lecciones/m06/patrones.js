// Lección 06.2 · Patrones de agentes — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: Selección pide «un agente» para revisar las ofertas de empleo antes de publicarlas (fichas ficticias).
// Fuentes verificadas el 2026-11-27: Anthropic · Building effective agents (cinco flujos: encadenar con comprobaciones en código
// «gate», enrutar, paralelizar por secciones o por votación, orquestador-trabajadores y evaluador-optimizador).
// Marco legal del ejemplo: Directiva (UE) 2023/970 y Real Decreto-ley 39/2026 (lección 08.6); alto riesgo del reglamento de IA (08.2).
window.LECCIONES_V5['06-02'] = {
  id: '06-02', modulo: '06', orden: 2, formato: 7,
  titulo: 'Patrones de agentes',
  subtitulo: 'Cinco formas probadas de combinar llamadas al modelo antes de dar autonomía total',
  minutos: 30, minPractica: 50, dominios: ['D1'],
  aprender: [
    ['Reconocer los cinco patrones', 'Encadenar, enrutar, paralelizar, orquestar trabajadores y evaluar-optimizar.'],
    ['Elegir el patrón por la forma de la tarea', 'Pasos en serie, tipos de entrada distintos, partes independientes o calidad que se itera.'],
    ['Combinarlos sin complicarse', 'Empezar por el más simple y añadir piezas solo cuando el resultado lo pida.'],
  ],

  apertura: {
    encargo: [
      'Selección publica unas <strong>20 ofertas de empleo al mes</strong>. Cada una sale de la ficha del puesto y la revisan dos personas: que los requisitos coincidan con la ficha, que no pida nada que discrimine y que incluya la retribución inicial y el convenio aplicable, como exige la normativa de transparencia retributiva (lección 08.6).',
      'La responsable de Selección te pide <strong>«un agente que lo haga»</strong>. Tú ya sabes (lección 06.1) que los pasos son siempre los mismos. Pero «un flujo» tampoco dice mucho: ¿cómo se monta exactamente?',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cómo revisarías que una oferta no contiene lenguaje discriminatorio?',
        o: [
          ['Una sola revisión del modelo, con un buen prompt', false, 'Un único fallo decide; en una revisión de sesgo, un falso «todo bien» sale caro.'],
          ['Varias revisiones independientes, y si cualquiera marca algo, pasa a una persona', true, 'Es la paralelización por votación: más confianza donde equivocarse sale caro. Sesión 2.'],
          ['Que el agente decida cuántas veces revisarla', false, 'Deja en manos del modelo justo lo que quieres controlar.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Encadenar y enrutar', minutos: 10,
      recuerda: { h: 'formato',
        p: "En una cadena, cada paso lee lo que entrega el anterior. Según 02.5, ¿qué forma debe tener esa salida?",
        r: "Si la lee una máquina, siempre la misma forma, con una regla para lo que falta. Así una comprobación en código puede decidir si se pasa al paso siguiente." },
      titulo: 'Pasos en fila y tipos de entrada',
      pregunta: '¿Cuáles son los patrones más básicos?',
      problema: 'La revisión de una oferta tiene pasos que van en orden: redactar desde la ficha, comprobar, revisar el lenguaje y publicar. Y el buzón de Selección, además, recibe consultas de tipos muy distintos.',
      idea: [
        '<strong>Encadenar</strong> (prompt chaining): cada paso usa la salida del anterior. Su ventaja es que entre pasos puedes poner una <strong>puerta</strong>, una comprobación en código: «¿el documento tiene todos los campos? ¿la cifra coincide con la de la fuente?». Si falla, no sigue. No hace falta un modelo para comparar dos cifras.',
        '<strong>Enrutar</strong> (routing): una primera llamada clasifica la entrada y la manda a un tratamiento especializado. Las consultas de un buzón compartido no se tratan con el mismo prompt genérico: cada tipo va a su especialista, con sus instrucciones y su documentación.',
      ],
      porDentro: [
        'La guía de Anthropic describe cinco patrones que aparecen una y otra vez en sistemas que funcionan. Todos usan el mismo ladrillo (un modelo con herramientas) y se diferencian en <strong>quién decide el orden</strong> y <strong>cómo se reparte el trabajo</strong>.',
        'La puerta en código es lo que hace fiable una cadena: detiene un error en el paso donde se produce, antes de que contamine los siguientes. Es la respuesta directa a los errores en cascada de la lección 06.1.',
      ],
      dilo: {
        termino: 'Puerta de control', en: 'gate',
        define: 'Comprobación programática entre dos pasos de una cadena que valida la salida del paso anterior (formato, totales, campos obligatorios) y detiene el flujo si no se cumple.',
        equipo: 'Entre paso y paso, una comprobación automática: si algo no cuadra, el flujo se para.',
        tecnico: 'Prompt chaining con gates deterministas entre etapas; las validaciones exactas se hacen en código, no con el modelo.',
        direccion: 'El proceso se detiene solo si detecta un error, antes de que llegue a publicarse.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué patrón encaja en cada proceso?',
          cajas: ['Encadenar', 'Enrutar'],
          items: [
            ['Redactar la oferta, comprobar los campos, revisar el lenguaje y publicar', 0, 'Pasos fijos en orden.'],
            ['El buzón de Selección: consultas de nómina, vacaciones y formación', 1, 'Tipos de entrada distintos.'],
            ['Clasificar 400 comentarios por tema, comprobar que todos tienen tema, resumir y redactar', 0, 'Una cadena con una puerta en medio.'],
            ['Solicitudes de certificado: de empresa, de retenciones o de vacaciones', 1, 'Cada tipo, su plantilla y sus reglas.'],
          ] },
      ],
      llevate: 'Pasos en fila: encadenar, con puertas en código entre pasos. Tipos de entrada distintos: enrutar a especialistas.',
    },
    {
      id: 's2', corto: 'Paralelizar y orquestar', minutos: 9,
      titulo: 'A la vez, o repartido sobre la marcha',
      pregunta: '¿Y cuando hay partes independientes o subtareas que no se conocen?',
      problema: 'Además de la revisión, Selección quiere un informe trimestral con las ofertas de ocho países. Y la revisión del lenguaje discriminatorio te preocupa: una sola revisión puede dejar pasar algo.',
      idea: [
        '<strong>Paralelizar</strong> tiene dos variantes. Por <strong>secciones</strong>: partes independientes a la vez (los ocho países, cada uno en su llamada). Por <strong>votación</strong>: la misma tarea varias veces, y se comparan los resultados; encaja en decisiones delicadas, donde un falso «todo bien» sale caro.',
        '<strong>Orquestador y trabajadores</strong>: un modelo central parte la tarea en subtareas <strong>sobre la marcha</strong> y las reparte. Se usa cuando no sabes de antemano qué subtareas habrá. Si las conoces (los ocho países), basta paralelizar: más barato y predecible.',
      ],
      porDentro: [
        'La diferencia entre paralelizar por secciones y orquestar es <strong>quién define las partes</strong>: en la primera, tú, antes de empezar; en la segunda, el modelo, mientras trabaja. El orquestador da más flexibilidad y cuesta más: solo se justifica cuando las partes no se pueden prever.',
        'La votación no exige tres modelos distintos: basta lanzar la misma revisión varias veces o con enfoques distintos. La regla de decisión la pones tú: «si cualquiera marca algo, a una persona».',
      ],
      dilo: {
        termino: 'Votación', en: 'voting',
        define: 'Variante de la paralelización en la que la misma tarea se ejecuta varias veces de forma independiente y se combinan los resultados con una regla explícita, para aumentar la confianza en decisiones delicadas.',
        equipo: 'En la revisión de sesgo, tres revisiones independientes: si una marca algo, lo mira una persona.',
        tecnico: 'Parallelization con voting (n=3) y regla de agregación conservadora para la detección de lenguaje discriminatorio.',
        direccion: 'Donde un error sale caro, el sistema revisa varias veces y ante la duda decide una persona.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El informe trimestral necesita analizar las ofertas de ocho países, cada uno por separado. ¿Qué patrón?',
          o: [
            ['Orquestador y trabajadores', false, 'Las partes ya se conocen (los ocho países): no hace falta que el modelo las decida.'],
            ['Paralelizar por secciones', true, 'Partes independientes y conocidas: en paralelo y después se juntan.'],
            ['Votación', false, 'No es la misma tarea repetida, sino ocho tareas distintas.'],
          ] },
      ],
      llevate: 'Partes independientes y conocidas: paralelizar por secciones. Decisión delicada: votación. Subtareas que no se conocen: orquestador.',
    },
    {
      id: 's3', corto: 'Evaluar y combinar', minutos: 11,
      recuerda: { h: 'probar',
        p: "Un evaluador va a mejorar los textos solo. Según 03.3, ¿cómo sabes que el evaluador acierta?",
        r: "Con casos de respuesta conocida, incluida alguna trampa, y repitiéndolos tras cada cambio de criterios." },
      titulo: 'Iterar con criterios, y montar el flujo completo',
      pregunta: '¿Cómo mejoro la calidad del texto y cómo junto todo?',
      problema: 'Las ofertas salen correctas pero farragosas: 700 palabras, requisitos antes que funciones y siglas internas. Quieres que el sistema las mejore solo, sin dar vueltas eternas.',
      idea: [
        '<strong>Evaluador-optimizador</strong>: un modelo genera, otro evalúa con <strong>criterios escritos</strong> y se repite hasta cumplirlos. Funciona si los criterios son comprobables («menos de 400 palabras», «funciones antes que requisitos») y si hay un <strong>límite de vueltas</strong>. Un evaluador sin criterios solo gasta.',
        'Los patrones se combinan. Un sistema real suele ser una cadena con alguna puerta, una votación donde equivocarse sale caro y un evaluador con límite al final. La regla: empieza por una pieza, mide y añade la siguiente solo si mejora el resultado.',
      ],
      porDentro: [
        'Cada patrón añade llamadas, coste y tiempo. La pregunta antes de añadir uno es: ¿qué fallo concreto resuelve? Si una sola llamada bien preparada da el resultado, no añadas patrones.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El flujo de revisión de las ofertas de empleo antes de publicarlas',
        situacion: 'Te piden «un agente». Diseñas el flujo con los patrones de la lección. Fichas de práctica ficticias.',
        decisiones: [
          ['¿Agente o flujo?', 'Flujo. Los pasos se conocen de antemano y siempre son los mismos, así que una cadena fija es más barata, más predecible y más fácil de auditar. Y es una tarea de selección: cuanto más predecible, mejor.'],
          ['¿Qué patrón lleva cada parte?', 'Cadena: redactar desde la ficha → comprobar → revisar el lenguaje → publicar. La revisión de lenguaje discriminatorio va por votación: tres revisiones, y si cualquiera marca algo, pasa a una persona.'],
          ['¿Dónde pongo puertas en código?', 'Tras redactar: la oferta tiene los campos obligatorios, la retribución inicial coincide con la de la ficha, figura el convenio aplicable y cada requisito aparece en la ficha. Si falla, no sigue.'],
          ['¿Evaluador-optimizador?', 'Sí, para la claridad del texto, porque hay criterios escritos y como máximo 3 vueltas. Si no aprueba, va a una persona con la lista de fallos.'],
          ['¿Qué no automatizo?', 'La publicación (la aprueba una persona) y cualquier decisión sobre candidatos: elegir o descartar personas es un uso de alto riesgo según el reglamento europeo de IA (lección 08.2), y queda fuera de este flujo.'],
        ],
        resultado: { nombre: 'Diseño del flujo · revisión de ofertas de empleo',
          texto: '1. REDACTAR (modelo) · entrada: ficha del puesto → borrador de oferta en formato fijo\n   PUERTA (código): campos obligatorios presentes · retribución inicial = la de la ficha · convenio aplicable presente · cada requisito existe en la ficha → si falla, vuelve con el motivo\n2. REVISAR LENGUAJE (modelo, votación ×3) · ¿pide algo por edad, sexo, nacionalidad, estado civil o salud sin relación con el puesto?\n   Si una de las tres revisiones marca algo → a una persona de Selección con la frase marcada\n3. MEJORAR CLARIDAD (evaluador-optimizador, máximo 3 vueltas) · criterios: lenguaje llano · menos de 400 palabras · funciones antes que requisitos · sin siglas internas\n   Si no aprueba en 3 vueltas → a una persona con la lista de fallos\n4. APROBAR Y PUBLICAR (persona) · ve la oferta, las tres revisiones y el resultado de la puerta\nFuera del flujo: cribado y valoración de candidaturas (alto riesgo, lección 08.2)\nMedición: % de ofertas que pasan sin intervención, ofertas marcadas por lenguaje, tiempo de la ficha a la publicación' },
        clave: 'se pidió «un agente» y la respuesta experta es una cadena con una puerta en código, una votación donde equivocarse sale caro y un evaluador con límite de vueltas. La decisión sobre personas queda fuera.',
      },
      dilo: {
        termino: 'Evaluador-optimizador', en: 'evaluator-optimizer',
        define: 'Patrón en el que un modelo genera un resultado y otro lo evalúa contra criterios explícitos, devolviendo correcciones, en un bucle con un número máximo de iteraciones.',
        equipo: 'Una IA redacta y otra la revisa con una lista de criterios; como mucho tres vueltas.',
        tecnico: 'Bucle generator-evaluator con rúbrica comprobable y max_iterations=3; si no converge, escalado a revisión humana.',
        direccion: 'Las ofertas se revisan con criterios fijos de calidad antes de que las vea una persona.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tu diseño del paso de mejora de claridad. Una línea lo convierte en un riesgo de coste. ¿Cuál?',
          lineas: [
            'Criterios: lenguaje llano, menos de 400 palabras, funciones antes que requisitos.',
            'El evaluador devuelve cumple / no cumple por criterio, citando el fragmento.',
            'Se repite hasta que el evaluador apruebe la oferta.',
            'Si no aprueba, va a una persona con la lista de fallos.',
          ],
          fallo: 2,
          porque: 'Sin límite de vueltas, el bucle puede no terminar nunca y gastar sin control.',
          arreglo: 'Máximo 3 vueltas; después, a una persona.' },
      ],
      llevate: 'Evaluador con criterios escritos y límite de vueltas. Combina patrones, pero cada pieza con un fallo concreto que resolver.',
    },
  ],

  taller: {
    intro: 'Primero, un prompt gigante para partir en una cadena. Después, el flujo de un proceso tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Convierte este prompt único en una cadena con puertas.',
        original: 'Lee los 400 comentarios de la encuesta de clima, clasifícalos por tema, resume cada área y redacta el informe para dirección.',
        modelo: '1. CLASIFICAR (modelo, en paralelo por lotes de 50): cada comentario → un tema de la lista cerrada.\n   PUERTA (código): los 400 comentarios tienen tema; ninguno fuera de la lista.\n2. RESUMIR POR ÁREA (modelo, en paralelo por área): 5 ideas por área con su número de comentarios.\n   PUERTA (código): la suma de comentarios por área = 400; ningún grupo de menos de 5 personas.\n3. REDACTAR (modelo): informe de una página con las ideas principales.\n4. REVISAR (persona) antes de enviar.',
        mira: [
          'Un paso por llamada, con salida comprobable.',
          'Puertas en código donde hay una respuesta exacta.',
          'Paralelización donde las partes son independientes.',
          'Una persona antes de que salga.',
        ] },
    ],
  },

  practica: [
    ['Nombra el patrón', 'Toma tres procesos de tu área (informe mensual, buzón de consultas, revisión de ofertas) y di qué patrón encaja en cada uno y por qué.', 10],
    ['Dibuja una cadena con puertas', 'Para tu informe más repetido, escribe los pasos y qué comprobación en código pondrías entre cada uno.', 10],
    ['Escribe los criterios del evaluador', 'Para un texto que generas a menudo (comunicado, resumen), escribe 5 criterios comprobables.', 5],
  ],
  entregable: {
    titulo: 'El diseño del flujo de un proceso tuyo',
    enunciado: 'Elige un proceso de tu trabajo que alguien quiera «automatizar con un agente» (las consultas de vacaciones y permisos, las cartas de cambio de condiciones, el informe mensual, la revisión de ofertas) y diseña su flujo con los patrones de la lección, como en el ejemplo. No hace falta construirlo. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El flujo paso a paso, con el patrón de cada parte y por qué.',
      'Las puertas en código y los puntos donde decide una persona.',
      'Lo que queda fuera del flujo y cómo medirás si funciona.',
    ],
    rubrica: [
      ['Elección del patrón', 'Un agente autónomo o un prompt gigante sin justificar.', 'El patrón más simple que encaja con la forma de cada parte.', 'Y explica qué patrón más complejo descartó y por qué.'],
      ['Puertas', 'Ninguna comprobación entre pasos.', 'Comprobaciones en código donde hay una respuesta exacta.', 'Y cada puerta dice qué pasa si falla (vuelve, para o va a una persona).'],
      ['Evaluación y votación', 'Evaluador sin criterios o bucle sin límite.', 'Criterios escritos y límite de vueltas.', 'Y usa votación solo donde un error sale caro, con el motivo.'],
      ['Personas', 'No hay ninguna o están en todos los pasos.', 'Una persona aprueba lo que sale fuera y lo que el flujo no resuelve.', 'Y lo que afecta a decisiones sobre personas queda fuera, con su motivo.'],
      ['Medición', 'Sin indicadores.', 'Indicadores de calidad y de tiempo.', 'Y un criterio para decidir si una pieza sobra.'],
    ],
    revisar: 'Actúa como un arquitecto de sistemas de IA que prefiere siempre la solución más simple que funciona. Evalúa el diseño de mi flujo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<flujo>\n[pega aquí el proceso y el diseño completo del flujo]\n</flujo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi diseño que lo justifique y una mejora concreta.\nDime también qué pieza quitarías y qué riesgo no he cubierto.\nNo rediseñes el flujo: señala.',
  },

  errores: [
    ['Un prompt gigante para una tarea de varios pasos.', 'Cadena: un paso por llamada y puertas entre pasos.'],
    ['Orquestador para pasos que ya conoces.', 'Una cadena o una paralelización fija es más barata y predecible.'],
    ['Evaluador sin criterios escritos.', 'Lista de comprobación concreta antes de iterar.'],
    ['Bucle de mejora sin límite.', 'Máximo de vueltas (por ejemplo, 3).'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "La tarea tiene pasos fijos en orden",
        "frase": "Encadena: un paso por llamada, con una puerta en código entre pasos.",
        "evita": "Un prompt gigante sin puntos de control."
      },
      {
        "cuando": "Llegan entradas de tipos distintos",
        "frase": "Enruta: primero clasificar, después cada tipo a su especialista.",
        "evita": "Un prompt genérico que lo trata todo igual."
      },
      {
        "cuando": "Hay partes independientes",
        "frase": "Paraleliza por secciones.",
        "evita": "Esperar a que termine una para empezar otra."
      },
      {
        "cuando": "Es una decisión delicada",
        "frase": "Votación: varias revisiones y, si una marca algo, a una persona.",
        "evita": "Fiarlo todo a una sola respuesta."
      },
      {
        "cuando": "Quieres iterar hasta que esté bien",
        "frase": "Evaluador con criterios escritos y un máximo de vueltas (por ejemplo, 3).",
        "evita": "Un bucle sin fin o sin criterio."
      }
    ],
    "ejemplos": [
      [
        "Un solo prompt: lee, calcula, compara, redacta y revisa.",
        "Cadena: 1) leer y validar (puerta: el recuento cuadra) → 2) calcular → 3) redactar → 4) revisar con criterios.",
        "un paso por llamada y comprobaciones entre medias."
      ],
      [
        "Mejóralo hasta que esté perfecto.",
        "Evalúa el texto con esta lista: [criterios]. Si falla alguno, corrige solo eso. Máximo 3 vueltas.",
        "criterios escritos y un límite."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Consultas de tres tipos (nómina, vacaciones, formación). ¿Qué patrón?",
        "o": [
          [
            "Encadenar",
            false,
            "Encadenar sirve para pasos en fila, no para tipos de entrada."
          ],
          [
            "Enrutar a especialistas",
            true,
            "Cada tipo, con sus instrucciones y su documentación."
          ],
          [
            "Orquestador",
            false,
            "Las subtareas ya se conocen."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "No se sabe de antemano qué subtareas tendrá el trabajo. ¿Qué patrón?",
        "o": [
          [
            "Paralelizar por secciones",
            false,
            "Ahí las partes se conocen antes de empezar."
          ],
          [
            "Orquestador y trabajadores",
            true,
            "El modelo decide las partes mientras trabaja."
          ],
          [
            "Una cadena fija",
            false,
            "Necesita conocer los pasos."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea del evaluador dará problemas. ¿Cuál?",
        "lineas": [
          "Criterios: cifras con fuente, menos de 200 palabras, tono neutro.",
          "Si falla un criterio, corrige solo eso.",
          "Repite hasta que esté perfecto.",
          "Devuelve qué criterios pasan."
        ],
        "fallo": 2,
        "porque": "Sin un máximo de vueltas, el bucle puede no terminar.",
        "arreglo": "«Máximo 3 vueltas; después, a revisión humana.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Patrones de agentes",
    "puntos": [
      "Pasos en fila: encadenar, con puertas en código. Tipos de entrada distintos: enrutar.",
      "Partes conocidas: paralelizar. Decisión delicada: votación. Subtareas desconocidas: orquestador.",
      "Evaluador con criterios escritos y límite de vueltas; cada pieza, para un fallo concreto."
    ],
    "plantilla": "Paso de una cadena"
  },
  esencial: {
    resumen: [
      'Cinco patrones: encadenar, enrutar, paralelizar (secciones o votación), orquestador-trabajadores y evaluador-optimizador.',
      'Pasos conocidos → cadena con puertas; tipos de entrada → enrutador; partes independientes → paralelo.',
      'Decisión delicada → votación; subtareas imprevisibles → orquestador; criterios claros → evaluador con límite.',
      'Cada patrón añade coste: empieza por una pieza y añade la siguiente solo si mejora.',
    ],
    tabla: { titulo: 'Patrón según la tarea', cab: ['Si la tarea…', 'Patrón'], filas: [
      ['Tiene pasos fijos en orden', 'Encadenar, con puertas entre pasos.'],
      ['Recibe entradas de tipos distintos', 'Enrutar a tratamientos especializados.'],
      ['Tiene partes independientes', 'Paralelizar por secciones.'],
      ['Es una decisión delicada', 'Paralelizar por votación.'],
      ['No se sabe qué subtareas tendrá', 'Orquestador y trabajadores.'],
      ['Tiene criterios de calidad claros', 'Evaluador-optimizador, con un máximo de vueltas.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'sistema', nombre: 'Paso de una cadena', uso: 'Cada eslabón de una cadena: una tarea, una salida comprobable.',
        texto: 'Paso [n] de [total]: [qué hace este paso].\nEntrada: la salida del paso anterior, entre <entrada></entrada>.\nDevuelve solo [formato exacto, p. ej. JSON con campos …].\nSi la entrada no permite hacer el paso, devuelve {"error": "[motivo]"} y no inventes.\n<entrada>\n[salida del paso anterior]\n</entrada>' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Enrutador de consultas', uso: 'Primera llamada que decide a qué especialista va cada entrada.',
        texto: 'Clasifica esta consulta en una sola categoría: nómina, vacaciones, formación, datos personales u otra.\nDevuelve solo JSON: {"categoria": "...", "confianza": "alta|media|baja"}.\nSi dudas entre dos, elige «otra» y confianza baja: la revisará una persona.\n<consulta>\n[texto]\n</consulta>' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Evaluador con criterios', uso: 'Para revisar un borrador antes de la siguiente vuelta.',
        texto: 'Evalúa el borrador con estos criterios. Para cada uno: cumple / no cumple y por qué, citando el fragmento.\n1. [criterio comprobable]\n2. [criterio comprobable]\n3. [criterio comprobable]\nTermina con: APROBADO si cumple todos; si no, la lista de cambios concretos.\n<borrador>\n[texto]\n</borrador>' },
    ],
  },
  repaso: [
    ['¿Qué diferencia un orquestador-trabajadores de la paralelización por secciones?', 'En la paralelización, las partes se definen de antemano; en el orquestador, el modelo decide las subtareas sobre la marcha.'],
    ['¿Para qué sirve una puerta entre pasos de una cadena?', 'Para detectar un error en un paso antes de que contamine los siguientes.'],
    ['¿Cuándo usar votación?', 'En decisiones delicadas donde un falso «todo bien» sale caro, como una revisión de sesgo.'],
    ['¿Qué necesita un evaluador-optimizador para funcionar?', 'Criterios claros y comprobables, y un límite de vueltas.'],
  ],
  masAlla: [
    ['De patrón a agente', 'El agente es el último escalón: el modelo decide los pasos en un bucle con herramientas. Si un orquestador con trabajadores ya resuelve la tarea, no necesitas más autonomía.'],
    ['Los patrones en esta academia', 'La publicación de la academia es una cadena con puertas: el script de construcción falla si encuentra lecciones o una clave secreta, y no se publica nada. Es una puerta en código, sin modelo.'],
  ],
  glosario: [
    ['Encadenar', 'Dividir una tarea en pasos donde cada uno usa la salida del anterior.'],
    ['Enrutar', 'Clasificar la entrada y enviarla al tratamiento especializado que le corresponde.'],
    ['Orquestador', 'Modelo que divide una tarea en subtareas y las reparte a trabajadores.'],
    ['Evaluador-optimizador', 'Bucle en el que un modelo genera y otro evalúa con criterios hasta cumplirlos.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['EUR-Lex · Directiva (UE) 2023/970 de transparencia retributiva (artículo 5)', 'https://eur-lex.europa.eu/eli/dir/2023/970/oj'],
    ['BOE · Real Decreto-ley 39/2026 (artículo tercero: ofertas de empleo)', 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24121'],
  ],
};
