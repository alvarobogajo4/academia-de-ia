// Lección 01.2 · Tokens, contexto y coste — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: estimar si cabe y cuánto cuesta clasificar con la API los 2.000 comentarios de la encuesta de clima.
// Fuentes: Claude Docs · Models overview, Pricing, Context windows y Token counting (precios y equivalencias verificados el 2026-11-25;
// si cambian, se actualiza la tabla y el ejemplo de cálculo de la sesión 3).
window.LECCIONES_V5['01-02'] = {
  id: '01-02', modulo: '01', orden: 2, formato: 7,
  titulo: 'Tokens, contexto y coste',
  subtitulo: 'La unidad con la que Claude lee, escribe y cobra, y la memoria de trabajo donde todo tiene que caber',
  minutos: 28, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Estimar tokens', 'Qué es un token y cómo pasar de palabras a tokens con una regla rápida.'],
    ['Saber qué ocupa la ventana de contexto', 'Instrucciones, mensajes, archivos, herramientas y también la respuesta.'],
    ['Calcular el coste de una tarea', 'Tokens de entrada y de salida por el precio de cada modelo, por ejecución y al mes.'],
  ],

  apertura: {
    encargo: [
      'La encuesta de clima anual ha recogido <strong>2.000 comentarios abiertos</strong>. Quieres clasificarlos por tema y tono con Claude, a través de la API, para cargarlos en Power BI. Antes de dar el visto bueno, Informática te pregunta dos cosas: <strong>¿cabe?</strong> y <strong>¿cuánto va a costar?</strong>',
      'Para responder con criterio necesitas tres conceptos: el token, la ventana de contexto y el precio por token. Al final de la lección harás el cálculo tú.',
    ],
    preguntas: [
      { tipo: 'elegir', p: 'A ojo, ¿cuánto crees que costaría clasificar los 2.000 comentarios con un modelo intermedio?',
        o: [
          ['Unos pocos dólares', true, 'Con comentarios cortos y respuestas cortas, son en torno a un millón de tokens: con Sonnet 5.5, menos de 3 $. Lo calcularás en la sesión 3.'],
          ['Unos cientos de dólares', false, 'Es un error de intuición habitual: se piensa en «documentos» y no en tokens. Lo comprobarás con el cálculo.'],
          ['Miles de dólares', false, 'Muy por encima: el volumen de tokens de esta tarea es pequeño.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'El token', minutos: 8,
      titulo: 'Claude no lee palabras: lee tokens',
      pregunta: '¿Cuánto «ocupa» un texto para Claude?',
      problema: 'Para saber si los 2.000 comentarios caben y cuánto cuestan, no sirve contar páginas ni archivos. Hay que contar en la unidad con la que Claude trabaja.',
      idea: [
        'Claude lee y escribe por <strong>tokens</strong>: trozos de texto que pueden ser una palabra, parte de una palabra o un signo. La documentación da una referencia útil: <strong>1 millón de tokens son unas 555.000 palabras</strong>. Como regla rápida: <strong>palabras ÷ 0,55 ≈ tokens</strong>.',
        'Es una aproximación. El número exacto depende del idioma y del tipo de contenido: el código, las tablas y los números se parten en más trozos que la prosa. Y cambia entre generaciones de modelos: los más recientes usan un tokenizador que produce alrededor de un 30 % más de tokens para el mismo texto.',
      ],
      porDentro: [
        'El <strong>tokenizador</strong> es el paso previo a todo: parte el texto en piezas de un vocabulario fijo, y el modelo trabaja con esas piezas, no con letras. Las palabras frecuentes suelen ser un solo token; las raras, los nombres propios o los números largos se parten en varios.',
        'Para una tarea grande no hace falta adivinar: la API tiene un <strong>contador de tokens</strong> gratuito que dice cuánto ocupa un mensaje antes de enviarlo. La estimación con palabras sirve para decidir rápido; el contador, para presupuestar.',
      ],
      dilo: {
        termino: 'Tokenización', en: 'tokenization',
        define: 'Proceso por el que el texto se divide en tokens, las unidades con las que el modelo lee, escribe, ocupa contexto y se factura.',
        equipo: 'Claude cuenta en tokens, no en páginas: más o menos, una palabra es casi dos tokens.',
        tecnico: 'Estimamos con 0,55 palabras por token y validamos con el endpoint de conteo, teniendo en cuenta que el tokenizador cambia entre generaciones.',
        direccion: 'El coste de la IA se mide en tokens; antes de lanzar un proyecto, lo estimamos con datos reales.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Cada comentario de la encuesta tiene unas 40 palabras. ¿Cuántos tokens ocupan, a ojo, los 2.000 comentarios?',
          o: [
            ['Unos 80.000', false, 'Son las palabras (2.000 × 40), no los tokens.'],
            ['Unos 145.000', true, '80.000 palabras ÷ 0,55 ≈ 145.000 tokens.'],
            ['Unos 2 millones', false, 'Muy por encima: serían más de un millón de palabras.'],
          ] },
      ],
      llevate: 'Claude cuenta en tokens: palabras ÷ 0,55 ≈ tokens. Para presupuestar, el contador de tokens.',
    },
    {
      id: 's2', corto: 'La ventana', minutos: 9,
      titulo: 'La ventana de contexto: todo cuenta, también la respuesta',
      pregunta: '¿Cabe lo que quiero enviar?',
      problema: 'Tu idea inicial era pegar los 2.000 comentarios en una sola conversación y pedir la clasificación de todos de golpe. ¿Cabe? ¿Y conviene?',
      idea: [
        'La <strong>ventana de contexto</strong> es la memoria de trabajo de Claude: todo lo que puede tener en cuenta a la vez. Ahí cuenta <strong>todo</strong>: las instrucciones, cada mensaje, los archivos, los resultados de las herramientas y también <strong>la respuesta</strong> que está escribiendo, razonamiento incluido. Los modelos actuales tienen una ventana de 1 millón de tokens.',
        'Tus 145.000 tokens de comentarios caben de sobra. Pero la respuesta (2.000 clasificaciones) también ocupa, y hay algo más importante: <strong>caber no es lo mismo que funcionar bien</strong>. La documentación avisa de que la precisión baja a medida que crece el contexto. Para una clasificación fiable, mejor por lotes o un comentario por llamada (lección 01.3).',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué ocupa la ventana de contexto', cab: ['Elemento', '¿Cuenta?'], filas: [
        ['Instrucciones del sistema y del proyecto', 'Sí'],
        ['Todos los mensajes de la conversación', 'Sí'],
        ['Archivos y resultados de herramientas', 'Sí'],
        ['La respuesta, razonamiento incluido', 'Sí'],
      ] },
      porDentro: [
        'La ventana es un límite técnico: si la entrada no cabe, la API devuelve un error; si la respuesta se queda sin espacio, se corta a medias. Por eso, en tareas con salida larga, el límite práctico suele ser la respuesta, no la entrada.',
        'En el chat de claude.ai no ves los tokens, pero están ahí: una conversación larga con archivos va llenando la ventana. Para conversaciones muy largas existe la <strong>compactación</strong>, que resume lo anterior para poder seguir.',
      ],
      dilo: {
        termino: 'Ventana de contexto', en: 'context window',
        define: 'Cantidad máxima de tokens que el modelo puede tener en cuenta a la vez, sumando entrada (instrucciones, mensajes, archivos, herramientas) y salida.',
        equipo: 'Claude tiene una memoria de trabajo limitada, y en ella cuenta todo, también lo que responde.',
        tecnico: 'Dimensionamos entrada y salida contra la ventana, y procesamos por lotes cuando la precisión importa más que meterlo todo en una llamada.',
        direccion: 'Que algo quepa en la IA no significa que salga bien: diseñamos las tareas para que sean fiables, no solo posibles.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Cuál de estos elementos NO ocupa la ventana de contexto?',
          o: [
            ['Las instrucciones del proyecto', false, 'Sí ocupan: se envían en cada mensaje.'],
            ['La respuesta que está escribiendo Claude', false, 'Sí ocupa, y con razonamiento extendido aún más.'],
            ['Ninguno: todo lo anterior ocupa contexto', true, 'Instrucciones, mensajes, archivos, herramientas y respuesta: todo cuenta.'],
          ] },
      ],
      llevate: 'En la ventana cuenta todo, también la respuesta. Y caber no es lo mismo que funcionar bien.',
    },
    {
      id: 's3', corto: 'El coste', minutos: 9,
      titulo: 'Cuánto cuesta: entrada, salida y precio por modelo',
      pregunta: '¿Cómo calculo lo que costará una tarea?',
      problema: 'Informática necesita una cifra: ¿cuánto cuesta clasificar los 2.000 comentarios? ¿Y si se repite cada trimestre?',
      idea: [
        'En la API se paga por token, con dos precios: el de <strong>entrada</strong> (lo que envías) y el de <strong>salida</strong> (lo que genera). En los modelos actuales, la salida cuesta <strong>cinco veces más</strong> que la entrada. La fórmula: <strong>tokens de entrada × precio de entrada + tokens de salida × precio de salida</strong>, con los precios por millón de tokens.',
        'Haz el cálculo por ejecución y después multiplícalo por las veces que se repite. Para los comentarios, enviando un comentario por llamada con sus instrucciones: unos 400 tokens de entrada y 60 de salida por comentario. Es decir, 800.000 de entrada y 120.000 de salida en total.',
      ],
      visual: { tipo: 'tabla', titulo: 'Precio por millón de tokens (API, noviembre de 2026)', ancho: 520, cab: ['Modelo', 'Entrada', 'Salida'], filas: [
        ['Claude Fable 5.2', '8 $', '40 $'],
        ['Claude Opus 5.5', '4 $', '20 $'],
        ['Claude Sonnet 5.5', '2 $', '10 $'],
        ['Claude Haiku 5.5', 'desde 0,10 $', 'desde 0,50 $'],
      ] },
      porDentro: [
        'Con Sonnet 5.5: 0,8 millones × 2 $ + 0,12 millones × 10 $ = 1,60 $ + 1,20 $ = <strong>2,80 $</strong> por tanda. Con Haiku 5.5, desde unos 0,14 $. La primera lección económica es que muchas tareas de oficina cuestan muy poco en tokens. El coste real suele estar en el tiempo de diseñarlas y revisarlas.',
        'La segunda lección: la <strong>salida es la palanca</strong>. Pedir «tema, tono» en lugar de «una explicación de por qué» reduce los tokens de salida, que son los caros. Y en tareas que no corren prisa, la API ofrece procesamiento por lotes con descuento (lección 07.A2). En claude.ai no pagas por token, sino una suscripción con límites de uso; pero las conversaciones largas consumen más de esos límites y rinden peor.',
      ],
      dilo: {
        termino: 'Coste unitario', en: 'unit cost',
        define: 'Coste de una ejecución de la tarea (tokens de entrada y de salida por su precio), que multiplicado por el volumen da el coste mensual o anual.',
        equipo: 'Antes de automatizar, calculamos cuánto cuesta cada vez y cuántas veces al mes se hará.',
        tecnico: 'Modelamos el coste por ejecución con entrada, salida y precio por millón, y optimizamos primero la salida, que cuesta cinco veces más.',
        direccion: 'Clasificar 2.000 textos cortos cuesta menos de 3 $ por tanda; el coste relevante es el tiempo de diseño y de revisión.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Un informe usa 50.000 tokens de entrada y 3.000 de salida. ¿Cuánto cuesta cada ejecución con Sonnet 5.5?',
          o: [
            ['0,13 $', true, '0,05 M × 2 $ = 0,10 $ y 0,003 M × 10 $ = 0,03 $; total, 0,13 $.'],
            ['1,30 $', false, 'Revisa los millones: 50.000 tokens son 0,05 millones.'],
            ['0,10 $', false, 'Has contado solo la entrada; la salida también se paga, y más cara.'],
          ] },
      ],
      llevate: 'Coste = entrada × su precio + salida × su precio, por ejecución y por volumen. La salida es la parte cara.',
    },
  ],

  taller: {
    intro: 'Primero, recorta una petición que gasta de más. Después, tus números.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para que ocupe menos contexto y su respuesta sea más corta, sin perder lo que necesitas.',
        original: 'Te pego la exportación completa del sistema de RR. HH. (60 columnas, 4.000 filas). Explícame todo lo que veas sobre la rotación.',
        modelo: 'Te adjunto una exportación seudonimizada con 5 columnas (id_empleado, área, fecha_alta, fecha_baja, tipo_baja), filtrada al área de Logística.\nCalcula la rotación voluntaria de 2026 por trimestre.\nResponde con una tabla de cuatro filas y tres conclusiones de una frase, cada una con su cifra.\nSin introducción.',
        mira: [
          'Envía solo las columnas y filas que necesita la pregunta.',
          'Pide una tarea concreta, no «todo lo que veas».',
          'Acota el tamaño y la forma de la respuesta.',
          'Protege los datos (seudonimizados).',
        ] },
    ],
  },

  practica: [
    ['Estima tokens', 'Toma un documento de tu trabajo, cuenta sus palabras y estima sus tokens. ¿Qué parte del contexto ocuparía?', 5],
    ['Recorta una exportación', 'Con una exportación ficticia, decide qué columnas necesita realmente una pregunta concreta y cuántas sobran.', 10],
    ['Calcula un coste', 'Si un informe usa 50.000 tokens de entrada y 3.000 de salida, calcula su coste con Sonnet 5.5 y con Haiku 5.5.', 5],
  ],
  entregable: {
    titulo: 'La ficha de coste de una tarea que automatizarías',
    enunciado: 'Elige una tarea de RR. HH. que se repite y que podría hacerse con la API (clasificar el buzón, resumir entrevistas de salida, extraer datos de CV). Haz su ficha de coste con datos ficticios realistas y la recomendación de modelo.',
    entrega: [
      'La tarea, su volumen mensual y qué entra y qué sale en cada ejecución.',
      'La estimación de tokens de entrada y salida por ejecución, con el método usado.',
      'El coste por ejecución y mensual con dos modelos, y tu recomendación.',
    ],
    rubrica: [
      ['Estimación', 'Sin método o contando páginas.', 'Tokens estimados con palabras ÷ 0,55 o con el contador.', 'Y separa instrucciones, material y respuesta.'],
      ['Cálculo', 'Solo la entrada, o errores de millones.', 'Entrada y salida con su precio, por ejecución y al mes.', 'Y compara dos modelos con el mismo volumen.'],
      ['Optimización', 'No propone reducir nada.', 'Recorta la entrada o acota la salida.', 'Y explica qué ahorro da cada recorte.'],
    ],
    revisar: 'Actúa como responsable de finanzas que revisa un presupuesto de IA. Evalúa mi ficha de coste con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí la tarea, el volumen, la estimación de tokens, los cálculos y tu recomendación]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, revisa mis cálculos paso a paso y dime si alguno está mal.',
  },

  errores: [
    ['Enviar la exportación completa por comodidad.', 'Filtrar filas y columnas antes.'],
    ['Olvidar que la respuesta también ocupa.', 'Pedir el tamaño de salida necesario.'],
    ['Calcular el coste solo con la entrada.', 'Sumar la salida, que es cinco veces más cara.'],
    ['Confundir «cabe» con «funciona bien».', 'Por lotes cuando la precisión importa (lección 01.3).'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Vas a enviar un archivo grande",
        "frase": "«Te adjunto solo las columnas [lista] del periodo [fechas].»",
        "evita": "Pagar y llenar el contexto con datos que la tarea no usa."
      },
      {
        "cuando": "Solo necesitas un dato",
        "frase": "«Dame solo la cifra y cómo la has calculado, en tres líneas.»",
        "evita": "Respuestas largas: la salida es la parte cara."
      },
      {
        "cuando": "La conversación se ha hecho muy larga",
        "frase": "«Resume lo acordado en diez líneas para empezar una conversación nueva.»",
        "evita": "Peores respuestas por exceso de contexto."
      },
      {
        "cuando": "Vas a repetir una tarea muchas veces en la API",
        "frase": "Coste = entrada × su precio + salida × su precio, por ejecución y por volumen.",
        "evita": "Sorpresas en la factura."
      },
      {
        "cuando": "Quieres estimar el tamaño de un texto",
        "frase": "Palabras ÷ 0,55 ≈ tokens; para presupuestar, el contador de tokens.",
        "evita": "Calcular a ojo."
      }
    ],
    "ejemplos": [
      [
        "Te paso el archivo completo de ventas (60 columnas, 40.000 filas). ¿Cuánto se vendió en marzo?",
        "Te paso solo las columnas fecha e importe de 2026. Dime el total de marzo y cómo lo calculas, en tres líneas.",
        "menos entrada y una salida corta: más barato y con menos ruido."
      ],
      [
        "Coste = 1.000 llamadas × tokens de entrada × precio de entrada.",
        "Coste por llamada = entrada × su precio + salida × su precio. Después, × 1.000 llamadas.",
        "la respuesta también se paga, y es la parte cara."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Calculas el coste de una tarea en la API contando solo los tokens que envías. ¿Qué te falta?",
        "o": [
          [
            "Nada: es lo que se paga",
            false,
            "También se paga la respuesta."
          ],
          [
            "Los tokens de la respuesta, que cuestan más",
            true,
            "En los modelos actuales, la salida cuesta cinco veces la entrada."
          ],
          [
            "El número de palabras",
            false,
            "Las palabras solo sirven para estimar los tokens."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "El archivo cabe en la ventana de contexto. ¿Lo analizará bien?",
        "o": [
          [
            "Sí: si cabe, funciona",
            false,
            "Caber no es lo mismo que funcionar bien."
          ],
          [
            "No necesariamente: mejor filtrar o ir por lotes",
            true,
            "Cuando la precisión importa, menos material y por lotes."
          ],
          [
            "Solo si es un PDF",
            false,
            "El formato no cambia el problema."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea gasta más de lo necesario. ¿Cuál?",
        "lineas": [
          "Te adjunto las columnas fecha e importe de 2026.",
          "Dime el total de ventas de marzo.",
          "Explícalo con todo detalle en un informe de varias páginas.",
          "Indica cómo lo has calculado."
        ],
        "fallo": 2,
        "porque": "Para una cifra, un informe largo multiplica la salida, que es la parte cara.",
        "arreglo": "«Respóndeme en tres líneas: la cifra y su cálculo.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Tokens y coste",
    "puntos": [
      "Envía solo lo que la tarea usa: filtra filas y columnas antes.",
      "La respuesta también ocupa y se paga, y es la parte cara: pide el tamaño justo.",
      "Coste = entrada × su precio + salida × su precio, por ejecución y por volumen."
    ],
    "plantilla": "Cálculo de coste de una tarea en la API"
  },
  esencial: {
    resumen: [
      'Token = trozo de texto; 1 millón de tokens ≈ 555.000 palabras (palabras ÷ 0,55 ≈ tokens).',
      'La ventana de contexto incluye entrada y salida: instrucciones, mensajes, archivos, herramientas y respuesta.',
      'En la API se paga por token; la salida cuesta cinco veces la entrada en los modelos actuales.',
      'Calcula por ejecución y por volumen; enviar menos y pedir respuestas del tamaño justo ahorra y mejora el resultado.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['El archivo es muy grande', 'Filtra filas y columnas antes de enviarlo.'],
      ['Solo necesitas una cifra', 'Pide la cifra y su cálculo, no un informe.'],
      ['Vas a repetir la misma tarea muchas veces en la API', 'Calcula el coste por ejecución y elige el modelo con eso.'],
      ['La conversación es muy larga', 'Empieza una nueva con un resumen (lección 01.3).'],
      ['No sabes cuánto ocupa algo', 'Cuenta tokens antes (API) o estima con las palabras.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Cálculo de coste de una tarea en la API', uso: 'Antes de automatizar una tarea repetida.',
        texto: 'Tarea: [nombre]\nTokens de entrada por ejecución: [n]  (palabras ÷ 0,55, o contador de tokens)\nTokens de salida por ejecución: [n]\nModelo: [modelo] → [precio entrada] $/M y [precio salida] $/M\nCoste por ejecución = entrada × precio/1.000.000 + salida × precio/1.000.000 = [x] $\nEjecuciones al mes: [n] → coste mensual: [x] $' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Petición con salida acotada', uso: 'Cuando solo necesitas lo esencial.',
        texto: '[Tarea].\nResponde con [n] puntos de una frase como máximo, cada uno con la cifra que lo respalda.\nSin introducción ni conclusión.' },
    ],
  },
  repaso: [
    ['¿Cuántas palabras son, más o menos, un millón de tokens?', 'Unas 555.000 palabras, según la documentación; varía con el idioma y el contenido.'],
    ['¿Qué cuenta dentro de la ventana de contexto?', 'Todo: instrucciones, mensajes, archivos, resultados de herramientas y la respuesta, incluido el razonamiento.'],
    ['¿Qué es más caro en la API, la entrada o la salida?', 'La salida: en los modelos actuales cuesta cinco veces más por token.'],
    ['¿Cómo calculas el coste mensual de una tarea?', 'Coste por ejecución (entrada × precio + salida × precio) por el número de ejecuciones al mes.'],
  ],
  masAlla: [
    ['Formas de abaratar en la API', 'La documentación de precios recoge el procesamiento por lotes (50 % de descuento para tareas que no corren prisa) y la caché de instrucciones (lo repetido se cobra a una fracción del precio). Lo verás en la lección 07.A2.'],
    ['Qué pasa al llegar al límite', 'Si la entrada no cabe, la API devuelve un error; si la respuesta se queda sin espacio, se corta. Para conversaciones largas existe la compactación: resumir lo anterior para seguir.'],
    ['Los precios cambian', 'Los precios y los modelos cambian con frecuencia. Antes de presupuestar, consulta siempre la página oficial de precios: la tabla de esta lección es de noviembre de 2026.'],
  ],
  glosario: [
    ['Token', 'Unidad de texto con la que el modelo lee, escribe y cobra.'],
    ['Tokenizador', 'Sistema que parte el texto en tokens; cambia entre generaciones de modelos.'],
    ['Ventana de contexto', 'Cantidad máxima de tokens que el modelo puede tener en cuenta a la vez, entrada y salida incluidas.'],
    ['Coste unitario', 'Coste de una ejecución de la tarea; multiplicado por el volumen da el coste total.'],
  ],
  fuentes: [
    ['Claude Docs · Models overview', 'https://platform.claude.com/docs/en/about-claude/models/overview'],
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude Docs · Context windows', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'],
    ['Claude Docs · Token counting', 'https://platform.claude.com/docs/en/build-with-claude/token-counting'],
  ],
};
