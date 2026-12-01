// Lección 02.2 · Cuando no te gusta el resultado — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el comunicado a la plantilla de planta sobre el nuevo calendario de turnos.
// Fuentes: Anthropic «Prompting best practices» (decir qué hacer en lugar de qué no hacer; explicar el motivo;
// el lenguaje demasiado enfático puede hacer que Opus 4.5 y 4.6 apliquen una regla de más, según la guía; verbos de acción
// para que un modelo actúe en lugar de sugerir) y «Building effective agents» (patrón evaluador-optimizador).
window.LECCIONES_V5['02-05'] = {
  id: '02-05', modulo: '02', orden: 2, formato: 7,
  titulo: 'Cuando no te gusta el resultado',
  subtitulo: 'Diagnostica qué ha fallado, pide el cambio con precisión y decide cuándo empezar de cero',
  minutos: 28, minPractica: 30, dominios: ['D3'],
  aprender: [
    ['Diagnosticar la causa raíz', 'Reconocer cuál de las cinco causas explica un resultado que no encaja.'],
    ['Pedir un cambio preciso', 'Con la fórmula qué, dónde, qué mantener y por qué, en positivo.'],
    ['Decidir cómo seguir', 'Cuándo pedir una autocrítica, cuándo empezar una conversación nueva y cuándo corregir el origen.'],
  ],

  apertura: {
    encargo: [
      'Desde el 1 de marzo, la planta pasa a un nuevo calendario de turnos rotativos. Relaciones Laborales ya ha cerrado el contenido con el comité de empresa; a ti te toca <strong>el comunicado para los 140 operarios</strong>, que lo leerán en el móvil, en la pantalla del comedor y en el tablón.',
      'Le pides a Claude un borrador y te devuelve una página correcta, formal y con párrafos largos. No sirve. Y tu primer impulso es escribir: «Mejóralo».',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué pasará si respondes «Mejóralo»?',
        o: [
          ['Claude entenderá que el tono es demasiado formal', false, 'No tiene cómo saberlo: «mejor» puede ser más corto, más completo, más formal o más cercano.'],
          ['Hará cambios, pero adivinando qué querías', true, 'Cambiará algo (probablemente lo hará más largo o más pulido) sin saber qué fallaba. Lo que funciona es nombrar el fallo y darle la información que le faltaba.'],
          ['Nada: devolverá el mismo texto', false, 'Casi siempre cambia algo. El problema no es que no cambie, sino que no sabe qué cambiar.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Diagnosticar', minutos: 8,
      recuerda: { h: 'piezas',
        p: "El resultado no sirve. Antes de leer: de las cinco piezas de 02.1, ¿cuál crees que faltaba?",
        r: "Casi siempre el contexto, y dentro de él el para qué: quién lo lee, dónde y qué tiene que conseguir. Por eso aquí se diagnostica antes de corregir." },
      titulo: 'Un mal resultado casi siempre es información que faltaba',
      pregunta: '¿Por qué ha salido así?',
      problema: 'El borrador es formal y largo. ¿Por qué? Claude no sabía que lo leerán operarios en el móvil, ni que tiene que caber en la pantalla del comedor.',
      idea: [
        'Claude responde con lo que sabe de tu encargo. Si el resultado no encaja, casi nunca es mala suerte: le faltaba algo que tú tenías en la cabeza. Antes de corregir, conviene saber <strong>qué</strong> faltaba, porque cada causa tiene un arreglo distinto.',
        'Hay cinco causas habituales. Identificar la buena es un <strong>análisis de causa raíz</strong> a pequeña escala: no corriges el síntoma («es largo»), sino lo que lo produjo («no sabía dónde se iba a leer»).',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las cinco causas de un resultado que no encaja', items: [
        ['Contexto', 'No sabía para quién ni para qué era.', 'Di el público, el uso y el porqué'],
        ['Criterio', 'No sabía cómo es un resultado bueno para ti.', 'Di cómo lo vas a juzgar'],
        ['Ejemplo', 'Se lo describiste, pero no se lo enseñaste.', 'Adjunta un ejemplo de lo que te gusta'],
        ['Formato', 'Extensión, estructura o tono sin concretar.', 'Di lo que quieres, con un límite concreto'],
        ['Tamaño', 'La tarea era demasiado grande para un solo paso.', 'Divide: primero el índice, luego cada parte'],
      ] },
      porDentro: [
        'Si falta información, Claude no se queda en blanco: elige la opción más probable para un encargo de ese tipo. Para «un comunicado de un cambio interno», lo más probable es un texto institucional, completo y formal. El resultado no está mal hecho; está bien hecho para otro encargo.',
        'Por eso el diagnóstico importa. Si el fallo es de contexto y respondes con una regla de formato («máximo 6 líneas»), arreglas este borrador, pero el siguiente volverá a salir institucional.',
      ],
      dilo: {
        termino: 'Análisis de causa raíz', en: 'root cause analysis',
        define: 'Buscar qué produjo un fallo, en lugar de corregir solo su síntoma. Con IA, casi siempre es una pieza de información que faltaba en el encargo.',
        equipo: 'Si no te gusta lo que sale, pregúntate qué no le dijiste: casi siempre es eso.',
        tecnico: 'Diagnosticamos el fallo por categorías (contexto, criterio, ejemplo, formato o tamaño) y corregimos la especificación, no solo la salida.',
        direccion: 'Cuando algo sale mal, corregimos cómo lo pedimos, no solo el documento: así no se repite.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cinco resultados que no encajan. ¿Cuál es la causa más probable de cada uno?',
          cajas: ['Contexto', 'Criterio', 'Ejemplo', 'Formato', 'Tamaño'],
          items: [
            ['El comunicado es correcto, pero suena a circular de dirección y no a tu planta.', 2, 'El tono de la casa se enseña con un ejemplo, no se describe.'],
            ['Te da un buen resumen de dos proveedores, pero tú tenías que elegir uno.', 1, 'No sabía qué decisión debía apoyar ni cómo ibas a juzgar el resultado.'],
            ['El texto no cabe en la pantalla del comedor.', 3, 'Faltaba un límite concreto de extensión.'],
            ['Pediste «el plan de comunicación completo del cambio de turnos» y salió superficial en todo.', 4, 'Era demasiado para un paso: primero el índice, luego cada pieza.'],
            ['El borrador usa términos jurídicos que los operarios no entienden.', 0, 'No sabía quién lo iba a leer.'],
          ] },
      ],
      llevate: 'Antes de corregir, diagnostica: contexto, criterio, ejemplo, formato o tamaño. Cada causa tiene su arreglo.',
    },
    {
      id: 's2', corto: 'Pedir el cambio', minutos: 10,
      titulo: 'Qué cambiar, qué mantener y por qué',
      pregunta: '¿Cómo pido el cambio para que salga bien a la siguiente?',
      problema: 'Ya sabes que faltaba contexto: el público y dónde se lee. Ahora tienes que decirlo de forma que Claude cambie lo que sobra sin estropear lo que estaba bien, porque las fechas y los turnos están validados y no se pueden tocar.',
      idea: [
        'Una corrección precisa tiene cuatro partes: <strong>qué cambiar</strong>, <strong>dónde</strong>, <strong>qué mantener</strong> y <strong>por qué</strong>. La parte que más se olvida es «qué mantener». Si no lo dices, Claude puede reescribir también lo que estaba bien.',
        'Dos reglas de forma. Pide en <strong>positivo</strong>: «escribe como se lo contarías a un compañero en el comedor» funciona mejor que «no seas tan formal». Y usa <strong>verbos de acción</strong>: «cambia», «acorta», «sustituye», no «¿podrías revisar…?».',
      ],
      porDentro: [
        'La guía de Anthropic recomienda decir lo que quieres en lugar de lo que no quieres. Una prohibición deja abierto el espacio de lo que sí vale («no formal» puede ser coloquial, telegráfico o infantil); una instrucción en positivo, y mejor con un modelo, lo cierra.',
        'También advierte de que algunos modelos recientes (cita Opus 4.5 y 4.6) responden tanto a las instrucciones que las mayúsculas y los «SIEMPRE» o «NUNCA» repetidos pueden hacer que apliquen la regla de más; su consejo es suavizar ese lenguaje. Funciona mejor una instrucción tranquila con su motivo. Y el motivo vuelve a ser la clave: «porque lo leerán en el móvil» hace que Claude ajuste también cosas que no le has nombrado, como los párrafos largos o las tablas.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Mejóralo, que es muy formal.',
         'Hazlo más directo y cercano: lo leerán operarios de planta en el móvil y en la pantalla del comedor.\nEscríbelo como se lo contarías a un compañero: frases cortas y de tú.\nMantén exactamente las fechas, los turnos y el nombre de la persona de contacto: están validados por Relaciones Laborales.\nMáximo 8 líneas.',
         'dice qué cambiar (tono y longitud), lo pide en positivo y con un modelo («como a un compañero»), protege lo validado y da el motivo y un límite concreto.'],
      ] },
      dilo: {
        termino: 'Retroalimentación accionable', en: 'actionable feedback',
        define: 'Corrección que dice qué cambiar, dónde, qué conservar y por qué, de forma que quien la recibe puede aplicarla sin adivinar.',
        equipo: 'En vez de «mejóralo», di qué cambiar, qué dejar igual y para qué: así acierta a la siguiente.',
        tecnico: 'Iteramos con instrucciones en positivo, acotadas y motivadas, y fijamos explícitamente lo que no debe variar.',
        direccion: 'Pedimos los cambios de forma precisa, con menos rondas y sin que se pierda lo que ya estaba validado.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Esta corrección tiene cuatro líneas. Una provocará problemas. ¿Cuál?',
          lineas: [
            'Acorta el comunicado a 8 líneas como máximo: se leerá en la pantalla del comedor.',
            'Escribe de tú y con frases cortas.',
            'Mejora también lo que creas conveniente.',
            'Mantén las fechas y los turnos tal como están.',
          ],
          fallo: 2,
          porque: '«Lo que creas conveniente» le da permiso para cambiar cualquier cosa, incluido el contenido validado, y anula la precisión del resto de líneas.',
          arreglo: 'Quitar esa línea, o acotarla: «Si ves algo que pueda confundir a un operario, señálalo al final sin cambiarlo».' },
      ],
      llevate: 'Cambia [qué] en [dónde]; mantén [lo que estaba bien]; porque [motivo]. En positivo y con verbos de acción.',
    },
    {
      id: 's3', corto: 'Seguir o reiniciar', minutos: 8,
      recuerda: { h: 'justo',
        p: "El mismo fallo vuelve después de corregirlo dos veces. ¿Qué viste en 01.3 sobre las conversaciones que se alargan?",
        r: "Una tarea por conversación: cada ronda añade ruido y lo que corregiste compite con lo que había antes. Cuando el fallo vuelve, se empieza de nuevo con lo que ya funciona." },
      titulo: 'Autocrítica, conversación nueva o corregir el origen',
      pregunta: '¿Qué hago si no sé qué falla, o si el fallo vuelve?',
      problema: 'Tres rondas después, el tono ya está bien, pero en cada versión vuelve a colarse la frase «según lo dispuesto en el acuerdo», que a los operarios no les dice nada. Lo has corregido dos veces.',
      idea: [
        'Tienes tres herramientas, una para cada situación. Si <strong>notas que algo falla pero no sabes qué</strong>, pide una autocrítica con criterios: que Claude revise su texto como lo leería tu público y te diga los tres problemas principales, sin reescribir todavía.',
        'Si <strong>el mismo error vuelve ronda tras ronda</strong>, la conversación está arrastrando el malentendido: resume lo acordado y empieza una conversación nueva. Y si <strong>corriges lo mismo en cada conversación</strong>, el problema está en el origen: esa pieza tiene que ir en la petición inicial, en las instrucciones del proyecto o en una skill.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué hacer según la situación', cab: ['Situación', 'Qué hacer'], filas: [
        ['Algo falla y no sabes qué', 'Autocrítica con criterios, sin reescribir'],
        ['El mismo error vuelve en la misma conversación', 'Resumen de lo acordado y conversación nueva'],
        ['Corriges lo mismo en cada conversación', 'Corregir el origen: petición, proyecto o skill'],
        ['Está bien, pero no es lo que querías', 'Faltaba el criterio: explica qué decisión apoya'],
      ] },
      porDentro: [
        'La autocrítica funciona porque separa dos trabajos: generar y evaluar. En «Building effective agents», Anthropic describe el patrón <strong>evaluador-optimizador</strong>: una llamada produce, otra evalúa con criterios claros y la primera mejora con esa evaluación. Es útil cuando los criterios de evaluación son claros y la iteración aporta valor de verdad. Tú haces lo mismo, a mano, cuando le das criterios y le pides que se revise.',
        'Empezar de cero no es perder el trabajo. Una conversación larga acumula intentos fallidos y frases que siguen influyendo en las respuestas siguientes. Un resumen de lo decidido lleva lo útil a un contexto limpio y deja fuera el ruido.',
      ],
      dilo: {
        termino: 'Evaluador-optimizador', en: 'evaluator-optimizer',
        define: 'Patrón en el que un paso genera un resultado, otro lo evalúa con criterios explícitos y el primero lo mejora con esa evaluación, hasta cumplir los criterios.',
        equipo: 'Cuando no sé qué falla, le pido a Claude que se revise con mis criterios y elijo qué corregir.',
        tecnico: 'Separamos generación y evaluación: criterios explícitos, crítica sin reescritura y una iteración dirigida sobre los problemas priorizados.',
        direccion: 'La calidad no depende de la suerte: revisamos cada entregable con criterios fijos antes de darlo por bueno.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Llevas tres rondas y la frase «según lo dispuesto en el acuerdo» vuelve a aparecer. ¿Qué haces?',
          o: [
            ['Repetirlo en mayúsculas: «NUNCA USES ESA FRASE»', false, 'Con algunos modelos recientes, el énfasis excesivo puede hacer que aplique la regla de más. Y no ataca la causa: la conversación arrastra el malentendido.'],
            ['Resumir lo acordado, abrir una conversación nueva y poner en la petición inicial «sin referencias jurídicas, porque lo leen operarios»', true, 'Contexto limpio y la pieza que faltaba en el origen, con su porqué.'],
            ['Seguir corrigiendo a mano cada versión', false, 'Funciona hoy, pero el próximo comunicado volverá a salir igual.'],
          ] },
      ],
      llevate: 'Si no sabes qué falla, pide autocrítica con criterios. Si el fallo vuelve, conversación nueva. Si se repite siempre, corrige el origen.',
    },
  ],

  taller: {
    intro: 'Primero, una corrección para reescribir. Después, tus casos reales.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta corrección para que Claude cambie lo necesario y nada más.',
        original: 'Esto no es lo que quería, hazlo otra vez mejor.',
        modelo: 'Quería decidir entre los dos proveedores de formación, no un resumen de cada uno.\nHaz una tabla comparativa con coste, plazo, formato y riesgo.\nMantén los datos que ya has extraído de las dos propuestas.\nTermina con tu recomendación y el motivo principal, en dos líneas.',
        mira: [
          'Dice qué fallaba (criterio: qué decisión apoya).',
          'Dice qué entregar ahora, con un formato concreto.',
          'Dice qué se mantiene.',
          'Está en positivo y con verbos de acción.',
        ] },
    ],
  },

  practica: [
    ['Diagnostica un resultado real', 'Elige algo de esta semana que no te convenció. ¿Cuál de las cinco causas fue? Escribe la corrección con la fórmula y pruébala.', 10],
    ['Pide una autocrítica con criterios', 'Sobre un texto tuyo, usa la plantilla de autocrítica con tres criterios propios. Elige solo dos de los cambios que proponga.', 5],
    ['Arregla el origen', 'Reescribe la petición inicial de ese caso incluyendo la pieza que faltaba. Abre una conversación nueva y compara.', 5],
  ],
  entregable: {
    titulo: 'Diagnóstico y corrección de un resultado real',
    enunciado: 'Elige un resultado de Claude que no te sirviera (un texto, una tabla, un análisis). Diagnostica la causa, escribe la corrección y la versión corregida de la petición inicial. Datos ficticios o seudonimizados.',
    entrega: [
      'El resultado que no encajaba, resumido en dos líneas, y la causa que diagnosticas.',
      'La corrección con la fórmula: qué, dónde, qué mantener y por qué.',
      'La petición inicial reescrita con la pieza que faltaba.',
    ],
    rubrica: [
      ['Diagnóstico', 'Describe el síntoma («es largo») sin causa.', 'Identifica una de las cinco causas.', 'Y explica por qué el síntoma se deriva de esa causa.'],
      ['Corrección', '«Mejóralo» o una prohibición sin alternativa.', 'Qué cambiar y qué mantener, en positivo.', 'Y con el motivo y un límite concreto.'],
      ['Origen', 'No toca la petición inicial.', 'La petición inicial incluye la pieza que faltaba.', 'Y decide si esa pieza debe vivir en un proyecto o una skill.'],
    ],
    revisar: 'Actúa como un experto en dirigir trabajo con IA. Evalúa mi diagnóstico y mi corrección con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<caso>\n[pega aquí el resultado resumido, tu diagnóstico, la corrección y la petición reescrita]\n</caso>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime si el diagnóstico es el más probable o si hay otra causa que pase por alto.',
  },

  errores: [
    ['Decir «mejóralo» o «no me convence».', 'Diagnostica la causa y usa la fórmula.'],
    ['No decir qué mantener.', 'Indica lo que estaba bien, o puede cambiarlo también.'],
    ['Pedir en negativo o con mayúsculas.', 'En positivo, con un modelo y con el motivo.'],
    ['Corregir siempre lo mismo en cada conversación.', 'Lleva la corrección a la petición inicial, al proyecto o a una skill.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "No te gusta el resultado",
        "frase": "«Cambia [qué] en [dónde]; mantén [lo que estaba bien]; porque [motivo].»",
        "evita": "«Mejóralo», que no dice nada."
      },
      {
        "cuando": "Ha cambiado cosas que no pediste",
        "frase": "«Solo el apartado [n]; el resto, idéntico.»",
        "evita": "Que rehaga lo que ya estaba bien."
      },
      {
        "cuando": "No sabes qué falla",
        "frase": "«Revisa tu respuesta con estos criterios: [criterios]. Dime qué falla antes de cambiar nada.»",
        "evita": "Corregir a ciegas."
      },
      {
        "cuando": "El mismo error vuelve",
        "frase": "«Resume lo que hemos acordado» y empieza una conversación nueva con ese resumen.",
        "evita": "Arrastrar el error en una conversación cargada."
      },
      {
        "cuando": "Un agente sugiere en vez de hacer",
        "frase": "Verbo de acción: «cambia», «crea», «corrige».",
        "evita": "Recibir consejos cuando querías el cambio hecho."
      }
    ],
    "ejemplos": [
      [
        "No me convence, mejóralo.",
        "Cambia la conclusión para que empiece por la cifra principal; mantén las tres secciones y el tono; porque dirección solo lee el primer párrafo.",
        "qué cambia, dónde, qué se queda y por qué."
      ],
      [
        "¡¡NO USES TECNICISMOS!!",
        "Escribe para personas sin formación técnica: cambia cada término técnico por una explicación de una frase.",
        "en positivo y con el motivo, sin mayúsculas."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "El resumen es demasiado largo. ¿Qué pides?",
        "o": [
          [
            "«Hazlo más corto»",
            false,
            "No dice cuánto ni qué sobra."
          ],
          [
            "«Máximo 150 palabras; quita los antecedentes y deja las cifras»",
            true,
            "Un límite concreto y qué sobra."
          ],
          [
            "«Esfuérzate más»",
            false,
            "No le da información nueva."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Corriges lo mismo en cada conversación nueva. ¿Qué haces?",
        "o": [
          [
            "Seguir corrigiéndolo",
            false,
            "Volverá a pasar."
          ],
          [
            "Llevar la corrección a la petición inicial, al proyecto o a una skill",
            true,
            "Si se repite siempre, se corrige el origen."
          ],
          [
            "Cambiar de modelo",
            false,
            "El problema es información que falta, no el modelo."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea puede estropear lo que ya estaba bien. ¿Cuál?",
        "lineas": [
          "Cambia el título para que diga la cifra principal.",
          "Reescribe todo el informe con un tono más directo.",
          "Mantén las tablas como están.",
          "Porque dirección solo lee el título."
        ],
        "fallo": 1,
        "porque": "«Reescribe todo» contradice el cambio puntual y pone en riesgo lo que estaba bien.",
        "arreglo": "«Solo el título; el resto, idéntico.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Corregir con precisión",
    "puntos": [
      "Diagnostica antes de corregir: ¿falta contexto, criterio, ejemplo, formato o tamaño?",
      "Cambia [qué] en [dónde]; mantén [lo que estaba bien]; porque [motivo].",
      "Autocrítica si no sabes qué falla; conversación nueva si vuelve; corrige el origen si se repite siempre."
    ],
    "plantilla": "Corrección precisa"
  },
  esencial: {
    resumen: [
      'Un mal resultado casi siempre es información que faltaba: contexto, criterio, ejemplo, formato o tamaño.',
      'Fórmula: cambia [qué] en [dónde]; mantén [lo que estaba bien]; porque [motivo].',
      'En positivo, con verbos de acción y sin énfasis excesivo.',
      'Autocrítica si no sabes qué falla; conversación nueva si el fallo vuelve; corregir el origen si se repite siempre.',
    ],
    tabla: { titulo: 'Si te pasa esto…', cab: ['Si…', 'Haz esto'], filas: [
      ['Es demasiado largo', 'Da un límite concreto y di qué sobra.'],
      ['Inventa datos o cifras', 'Que use solo tu material, cite de dónde sale cada cifra y diga «no consta» si falta.'],
      ['Cambia cosas que no pediste', 'Di qué debe quedarse igual: «solo el apartado 2; el resto idéntico».'],
      ['Un agente sugiere en vez de hacer', 'Verbo de acción: «cambia», «crea», «corrige».'],
      ['Un agente hace de más', 'Pide la solución mínima: «solo lo necesario para X».'],
      ['El mismo error vuelve', 'Resume lo acordado y empieza una conversación nueva.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', donde: 'ambos', nombre: 'Corrección precisa', uso: 'Para pedir un cambio sobre algo ya creado.',
        texto: 'Cambia [qué] en [dónde].\nMantén [lo que estaba bien].\nMotivo: [para quién es / por qué importa].\n[Límite concreto: extensión, formato…]' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Autocrítica con criterios', uso: 'Cuando notas que algo falla pero no sabes qué.',
        texto: 'Revisa tu respuesta como la leería [público].\nCriterios:\n1. [criterio]\n2. [criterio]\n3. [criterio]\nDime los tres problemas principales, ordenados por importancia. No reescribas nada todavía.' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Empezar de nuevo sin perder lo hecho', uso: 'Cuando la conversación arrastra un malentendido o se ha alargado mucho.',
        texto: 'Resume en una lista lo que hemos decidido hasta ahora (objetivo, reglas, formato y lo que no ha funcionado), para continuar en una conversación nueva.' },
    ],
  },
  repaso: [
    ['Claude te entrega un informe correcto, pero no sirve para la reunión de mañana. ¿Qué causa es la más probable?', 'Criterio: no sabía qué decisión debía apoyar. Explícale para qué lo usarás.'],
    ['¿Cuáles son las cuatro partes de una corrección precisa?', 'Qué cambiar, dónde, qué mantener y por qué.'],
    ['¿Por qué no conviene escribir las reglas en mayúsculas?', 'Con algunos modelos recientes (la guía cita Opus 4.5 y 4.6), el énfasis excesivo puede hacer que apliquen la regla de más. Mejor una instrucción tranquila con su motivo.'],
    ['Llevas tres rondas y vuelve el mismo error. ¿Qué haces?', 'Resumir lo acordado y empezar una conversación nueva; y llevar la pieza que faltaba a la petición inicial o al proyecto.'],
  ],
  masAlla: [
    ['¿Cambia algo con un agente?', 'Sí, en tres cosas. Los agentes siguen las instrucciones al pie de la letra: si pides «sugiere», sugerirán; usa verbos de acción. Tienden a resumir poco después de actuar: si quieres un informe de lo hecho, pídelo. Y lo que corrijas a menudo debe quedar escrito en su archivo de instrucciones (por ejemplo, CLAUDE.md), porque cada sesión empieza sin recordar la anterior.'],
    ['Junta las correcciones', 'Diez correcciones en diez mensajes generan diez versiones y más ruido en la conversación. Mejor una sola corrección con los cambios en lista.'],
    ['El evaluador puede ser otra conversación', 'Para revisiones importantes, pide la crítica en una conversación nueva, donde Claude no tiene el sesgo de haber escrito el texto. Es la misma idea del evaluador-optimizador, con los dos papeles separados.'],
  ],
  glosario: [
    ['Iterar', 'Mejorar un resultado en rondas sucesivas, dando en cada una la información que faltaba.'],
    ['Análisis de causa raíz', 'Buscar qué produjo un fallo en lugar de corregir solo su síntoma.'],
    ['Retroalimentación accionable', 'Corrección que dice qué cambiar, dónde, qué conservar y por qué.'],
    ['Evaluador-optimizador', 'Patrón en el que un paso genera, otro evalúa con criterios y el primero mejora con esa evaluación.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
  ],
};
