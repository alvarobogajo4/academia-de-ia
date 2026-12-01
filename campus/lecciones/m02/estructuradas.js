// Lección 02.5 · Salidas estructuradas — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: 180 candidaturas de un proceso de selección, que deben acabar en un panel de Power BI.
// Fuentes: Anthropic «Prompting best practices» (decir lo que quieres; etiquetas como indicador de formato),
// «Structured outputs» (la API ajusta la respuesta a un esquema JSON) y AI Act, anexo III, punto 4
// (sistemas para la selección de personas: alto riesgo).
window.LECCIONES_V5['02-04'] = {
  id: '02-04', modulo: '02', orden: 5, formato: 7,
  titulo: 'Salidas estructuradas',
  subtitulo: 'Tablas, CSV y JSON con forma fija, para reutilizar el resultado sin retocarlo y sin errores invisibles',
  minutos: 28, minPractica: 35, dominios: ['D3', 'D5'],
  aprender: [
    ['Elegir el formato según el destino', 'Una persona, Excel o Power BI, un programa u otra petición.'],
    ['Definir un contrato de datos', 'Campos, tipos, valores permitidos y qué hacer si falta un dato.'],
    ['Validar la salida antes de usarla', 'Recuentos, valores fuera de lista y datos deducidos.'],
  ],

  apertura: {
    encargo: [
      'Selección ha cerrado la convocatoria de <strong>Técnico de mantenimiento</strong> con 180 candidaturas. La responsable quiere un panel en Power BI con años de experiencia, titulación, carné de carretillero y disponibilidad para turnos, para decidir a quién llamar primero.',
      'Le pides a Claude «saca en una tabla los datos de los CV». La tabla es preciosa. Pero al importarla en Power BI, la columna de experiencia mezcla «5», «cinco años» y «más de 3», y en la de turnos aparecen siete valores distintos para decir «sí».',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué ha fallado?',
        o: [
          ['Claude no sabe hacer tablas para Power BI', false, 'Sabe perfectamente. Lo que no sabía es qué forma exacta necesitaba tu panel.'],
          ['La petición no fijaba los campos, los tipos ni los valores permitidos', true, 'Si una máquina va a leer el resultado, su forma se define como un contrato. Lo verás en la sesión 2.'],
          ['Había demasiados CV para una sola petición', false, 'Puede ser un problema aparte, pero no explica que los valores salgan en formatos distintos.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'El destino', minutos: 7,
      titulo: 'El destino elige el formato',
      pregunta: '¿Quién o qué va a usar este resultado?',
      problema: 'Para leerla en pantalla, la tabla era perfecta. Para Power BI, inútil. El mismo contenido sirve o no según adónde vaya.',
      idea: [
        'Antes de pedir un formato, pregúntate quién va a usar el resultado. Si lo lee una <strong>persona</strong>, importa que se entienda. Si lo lee una <strong>máquina</strong> (Excel, Power BI, un programa u otra petición a Claude), importa que tenga exactamente la forma esperada, porque una columna con otro nombre o un valor distinto rompe el paso siguiente sin avisar.',
        'Ese es el salto de esta lección: dejar de pedir resultados «bonitos» y empezar a pedir resultados <strong>reutilizables</strong>.',
      ],
      visual: { tipo: 'tabla', titulo: 'Formato según el destino', cab: ['Destino', 'Formato', 'Por qué'], filas: [
        ['Lo va a leer una persona', 'Tabla o documento', 'Se lee y se revisa fácil'],
        ['Excel o Power BI', 'CSV con cabecera fija', 'Se importa sin retocar columnas'],
        ['Un programa o una automatización', 'JSON con esquema', 'Tipos y valores cerrados que se validan con código'],
        ['Otra petición a Claude', 'Texto entre etiquetas', 'Se extrae y se reutiliza sin confusión'],
      ] },
      porDentro: [
        'Una persona tolera la variación: entiende que «5», «cinco» y «unos 5 años» son lo mismo. Un programa no. Y Claude, si nadie le fija la forma, varía con naturalidad, porque escribe como se escribe un texto. Fijar el formato no es pedirle que «lo haga bien»: es eliminar la variación que una máquina no sabe interpretar.',
        'La guía de Anthropic sugiere también usar etiquetas como indicador de formato: si el resultado va a otro paso, pide que lo ponga dentro de &lt;tabla&gt;…&lt;/tabla&gt;. Así se localiza y se extrae sin ambigüedad.',
      ],
      dilo: {
        termino: 'Interoperabilidad', en: 'interoperability',
        define: 'Capacidad de un resultado para ser usado por otro sistema sin transformación manual: nombres, tipos y valores coinciden con lo que ese sistema espera.',
        equipo: 'Si lo va a leer Power BI, no basta con que se entienda: tiene que tener siempre la misma forma.',
        tecnico: 'Diseñamos la salida según el consumidor: CSV con cabecera fija para BI, JSON con esquema para código y etiquetas para encadenar prompts.',
        direccion: 'Lo que genera la IA entra directamente en nuestros paneles e informes, sin horas de limpieza manual.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cuatro resultados del proceso de selección. ¿Qué formato pide cada uno?',
          cajas: ['Tabla para leer', 'CSV con cabecera fija', 'JSON con esquema', 'Entre etiquetas'],
          items: [
            ['Resumen de las diez mejores candidaturas para la responsable de Selección.', 0, 'Lo lee una persona.'],
            ['Datos de las 180 candidaturas para el panel de Power BI.', 1, 'Se importa en Power BI: cabecera y valores fijos.'],
            ['Respuesta que un flujo de Power Automate usará para enviar el correo de citación.', 2, 'La lee un programa: tipos y valores validables.'],
            ['Lista de candidaturas que se pasará a una segunda petición para redactar las preguntas de entrevista.', 3, 'Va a otro prompt: se extrae limpia de la respuesta.'],
          ] },
      ],
      llevate: 'Si lo lee una persona, que se entienda. Si lo lee una máquina, que tenga siempre exactamente la misma forma.',
    },
    {
      id: 's2', corto: 'El contrato', minutos: 12,
      recuerda: { h: 'ejemplos',
        p: "Necesitas que cientos de filas salgan exactamente con la misma forma. Según 02.4, ¿qué enseña el formato mejor que un párrafo de reglas?",
        r: "Un ejemplo: una fila modelo con el formato exacto. Las reglas dicen qué; el ejemplo enseña cómo. En un contrato de datos, la fila de ejemplo va siempre." },
      titulo: 'El contrato de datos: campos, tipos, valores y vacíos',
      pregunta: '¿Cómo fijo la forma exacta del resultado?',
      problema: 'Necesitas que la experiencia sea siempre un número, que la titulación salga de una lista concreta y que la disponibilidad para turnos sea solo «sí» o «no». ¿Y qué pasa con los CV que no dicen nada de turnos?',
      idea: [
        'Cuando una máquina va a leer el resultado, defínelo como un <strong>contrato de datos</strong>. Para cada campo, cuatro cosas: el <strong>nombre</strong> exacto, el <strong>tipo</strong> (número entero, fecha AAAA-MM-DD, texto), los <strong>valores permitidos</strong> si es una categoría (una lista cerrada, con «otro») y la <strong>regla para los datos que faltan</strong>.',
        'La última es la más importante y la que más se olvida. Si no dices qué hacer cuando un documento no trae un dato que pides, Claude tenderá a completarlo con lo más plausible. Y ese error no se ve, porque está perfectamente formateado. La regla es siempre la misma: vacío o «no consta», nunca deducido.',
      ],
      porDentro: [
        'Un dato inventado y bien formateado es el peor error posible en un análisis: pasa todas las comprobaciones de forma y llega al panel como si fuera cierto. Por eso el contrato no solo dice qué forma tiene un dato correcto, sino también cómo se representa la ausencia de dato. En analítica, distinguir «no» de «no consta» cambia los resultados.',
        'Dos detalles que reducen errores. Enseña <strong>una fila de ejemplo</strong> con la forma exacta, porque vale más que la descripción. Y pide <strong>solo el formato</strong> («devuelve solo el CSV, sin texto antes ni después»), para que se pueda copiar o procesar directamente. En aplicaciones, la API de Claude ofrece además <strong>salidas estructuradas</strong>: le das un esquema JSON y la respuesta se ajusta a él (módulo 07).',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Saca en una tabla los datos de los CV.',
         'De cada CV adjunto (seudonimizado), extrae una fila.\nDevuelve solo un CSV con esta cabecera, sin texto antes ni después:\ncandidato_id,anios_experiencia,titulacion,carne_carretillero,turnos\n- anios_experiencia: número entero; si no consta, vacío.\n- titulacion: FP Grado Medio, FP Grado Superior, Grado universitario, otra o no consta.\n- carne_carretillero y turnos: si, no o no consta.\nNo deduzcas nada que no esté escrito en el CV.\nEjemplo de fila: C017,6,FP Grado Superior,si,no consta',
         'cada campo tiene nombre, tipo y valores permitidos; los vacíos tienen su regla; hay una fila de ejemplo y se pide solo el CSV.'],
      ] },
      dilo: {
        termino: 'Contrato de datos', en: 'data contract',
        define: 'Especificación de una salida que acuerda nombres de campo, tipos, valores permitidos y el tratamiento de los datos ausentes, para que quien la consume pueda confiar en su forma.',
        equipo: 'Para cada columna decimos cómo se llama, qué tipo de dato lleva, qué valores valen y qué poner si no consta.',
        tecnico: 'Definimos el esquema con dominios cerrados por campo y una representación explícita de los nulos; el modelo no puede imputar valores.',
        direccion: 'Los datos que extrae la IA llegan limpios y comparables, y lo que no consta aparece como tal: no hay cifras inventadas.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Este contrato de campos tiene un hueco que acabará metiendo datos inventados en el panel. ¿Qué línea lo provoca?',
          lineas: [
            'Devuelve solo un CSV con esta cabecera: candidato_id,anios_experiencia,turnos',
            'anios_experiencia: número entero; si no consta, vacío.',
            'turnos: si o no.',
            'No añadas texto antes ni después del CSV.',
          ],
          fallo: 2,
          porque: 'Si un CV no dice nada de turnos, solo puede elegir «sí» o «no»: tendrá que deducirlo, y el dato inventado llegará al panel como si fuera real.',
          arreglo: '«turnos: si, no o no consta. No lo deduzcas.»' },
      ],
      llevate: 'Para cada campo, nombre, tipo, valores permitidos y qué hacer si falta. Vacío o «no consta», nunca deducido.',
    },
    {
      id: 's3', corto: 'Validar', minutos: 6,
      recuerda: { h: 'verificar',
        p: "La salida parece perfecta. Según 01.1 y 01.5, ¿qué hace Claude cuando le falta un dato, y cómo lo detectas?",
        r: "Lo rellena con algo plausible. Se previene permitiendo el «no consta» y se detecta verificando: recuento de filas, valores fuera de lista y datos que no estaban en la fuente." },
      titulo: 'Validar antes de usar, y decide una persona',
      pregunta: '¿Cómo sé que puedo fiarme de lo que voy a cargar en el panel?',
      problema: 'El CSV parece perfecto. Pero ¿hay 180 filas o 176? ¿Se ha colado algún «quizá» en la columna de turnos? Y hay algo más importante: con ese panel se va a decidir a quién se llama.',
      idea: [
        'Antes de usar una salida estructurada, valídala con tres comprobaciones: el <strong>recuento</strong> (¿tantas filas como documentos?), los <strong>valores</strong> (¿todos dentro de las listas?) y los <strong>datos deducidos</strong> (¿alguno no estaba escrito?). Puedes pedírselo a Claude, pero el recuento compruébalo tú o con código: es la cifra que más a menudo falla sin que se note.',
        'Y un límite que no es técnico. Si la tabla sirve para decidir sobre personas (por ejemplo, a quién se llama en un proceso de selección), es un uso de <strong>alto riesgo</strong> según el AI Act. Claude prepara la información; la valoración y la decisión son de una persona, y conviene que quede documentado.',
      ],
      porDentro: [
        'El AI Act clasifica como de alto riesgo los sistemas de IA destinados a la contratación o la selección de personas, en particular para filtrar candidaturas y evaluar candidatos (anexo III, punto 4). Usar Claude para preparar una tabla no convierte tu proceso en un sistema de alto riesgo por sí solo, pero si la tabla filtra o puntúa a personas, la supervisión humana deja de ser opcional. Lo verás a fondo en el módulo 08.',
        'Para una aplicación en producción, la validación no se deja a la buena voluntad: la API de Claude puede ajustar la respuesta a un esquema JSON, y aun así se valida con código antes de usarla.',
      ],
      dilo: {
        termino: 'Supervisión humana', en: 'human oversight',
        define: 'Que una persona con criterio y autoridad revise y decida sobre lo que propone un sistema de IA, sobre todo cuando afecta a personas. En los usos de alto riesgo, el AI Act la exige.',
        equipo: 'Claude prepara la tabla; lo que se decide sobre personas lo decidimos nosotros, y lo dejamos anotado.',
        tecnico: 'Validamos el esquema y los recuentos, y mantenemos a una persona en el circuito de decisión: si afecta a decisiones sobre personas, como la selección, es de alto riesgo según el AI Act.',
        direccion: 'La IA acelera la preparación del trabajo, pero las decisiones sobre personas las toma una persona, como exige la normativa.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los pasos desde los CV hasta la lista de candidaturas a las que se llama.',
          pasos: [
            ['Definir el contrato de datos', 'sin contrato, la extracción sale con formas distintas.'],
            ['Extraer con Claude, solo el CSV', 'una fila por CV, sin texto añadido.'],
            ['Validar recuento, valores y datos deducidos', 'antes de que nada llegue al panel.'],
            ['Una persona revisa y decide a quién llamar', 'selección de personas: alto riesgo, con decisión humana documentada.'],
          ] },
      ],
      llevate: 'Recuento, valores y datos deducidos antes de usar la salida. Si afecta a personas, prepara Claude y decide una persona.',
    },
  ],

  taller: {
    intro: 'Primero, un contrato para escribir sin ayuda. Después, tus extracciones reales.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición como un contrato de datos que se pueda contar en Power BI sin retocarlo.',
        original: 'Resume los comentarios de la encuesta de clima.',
        modelo: 'Clasifica cada comentario abierto (anonimizado) y devuelve solo este JSON:\n{"comentarios": [{"id": "C001", "tema": "carga | liderazgo | formación | salario | otro", "tono": "positivo | neutro | negativo", "cita": "frase literal de máximo 15 palabras"}]}\nUsa solo esos valores para tema y tono; si un comentario no encaja, «otro».\nNo incluyas comentarios que identifiquen a una persona.',
        mira: [
          'Cada campo tiene nombre y valores permitidos.',
          'Las categorías son una lista cerrada con «otro».',
          'Pide solo el formato, sin texto añadido.',
          'Protege a las personas (anonimizado y sin citas identificables).',
        ] },
    ],
  },

  practica: [
    ['Diseña un contrato de campos', 'Elige una extracción que repites (de CV, encuestas, correos) y escribe su cabecera, tipos, valores y regla para datos que faltan.', 10],
    ['Clasifica con valores cerrados', 'Pide una clasificación de comentarios o tickets con una lista cerrada de temas y cuenta cuántos caen en «otro».', 10],
    ['Valida una salida', 'Comprueba con la plantilla de validación una salida real antes de usarla.', 5],
  ],
  entregable: {
    titulo: 'El contrato de datos de una extracción que repites',
    enunciado: 'Elige una extracción que hagas a menudo (de CV, de encuestas, de correos del buzón de RR. HH.) y escribe su contrato de datos completo y la petición que lo usa. Pruébala con documentos ficticios y valida la salida.',
    entrega: [
      'El destino del resultado y el formato elegido, con su porqué.',
      'El contrato: cada campo con nombre, tipo, valores permitidos y regla para los datos que faltan.',
      'El resultado de la validación: recuento, valores fuera de lista y datos deducidos.',
    ],
    rubrica: [
      ['Formato', 'No justifica el formato o no encaja con el destino.', 'Formato acorde al destino.', 'Y explica qué fallaría en el paso siguiente con otro formato.'],
      ['Contrato', 'Columnas sin tipos ni valores.', 'Nombre, tipo y valores cerrados en cada campo.', 'Y una fila de ejemplo y «solo el formato».'],
      ['Datos ausentes', 'No dice qué hacer si falta un dato.', 'Vacío o «no consta», nunca deducido.', 'Y distingue en el análisis «no» de «no consta».'],
      ['Validación y personas', 'No valida o usa datos reales.', 'Valida recuento y valores, con datos ficticios.', 'Y si afecta a personas, deja claro quién decide.'],
    ],
    revisar: 'Actúa como un analista de datos exigente. Evalúa mi contrato de datos con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<contrato>\n[pega aquí el destino, el contrato, la petición y el resultado de la validación]\n</contrato>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué dato podría llegar inventado al destino con este contrato.',
  },

  errores: [
    ['Pedir «en una tabla» sin decir las columnas.', 'Cabecera exacta, tipo y valores de cada campo.'],
    ['No decir qué hacer si falta un dato.', 'Vacío o «no consta», nunca deducido.'],
    ['Fiarse del recuento que da Claude.', 'Cuenta tú las filas o hazlo con código.'],
    ['Usar la tabla para descartar candidaturas sin revisión.', 'Selección de personas: alto riesgo. Prepara Claude, decide una persona.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "El resultado va a Excel, Power BI o un programa",
        "frase": "«Devuelve solo el CSV, sin introducción ni comentarios.»",
        "evita": "Texto extra que rompe la importación."
      },
      {
        "cuando": "Defines las columnas",
        "frase": "Para cada campo: nombre, tipo, valores permitidos y qué hacer si falta.",
        "evita": "Columnas que cambian de una vez a otra."
      },
      {
        "cuando": "Puede faltar un dato",
        "frase": "«Si no consta, deja el campo vacío; nunca lo deduzcas.»",
        "evita": "Datos inventados con un formato perfecto."
      },
      {
        "cuando": "Hay categorías",
        "frase": "«Usa solo estas categorías: [lista] u «otro».»",
        "evita": "Categorías nuevas que no esperabas."
      },
      {
        "cuando": "Antes de usar la salida",
        "frase": "Comprueba el recuento de filas y los valores fuera de la lista.",
        "evita": "Fiarte del recuento que da Claude."
      }
    ],
    "ejemplos": [
      [
        "Pásalo a una tabla.",
        "Devuelve solo un CSV con la cabecera id;fecha;importe;categoria. fecha en AAAA-MM-DD; importe con punto decimal; categoria solo «material», «servicios» u «otro». Si un dato no consta, vacío.",
        "cabecera exacta, tipos, valores permitidos y regla para lo que falta."
      ],
      [
        "¿Cuántas filas hay? (y te fías de la respuesta)",
        "Cuenta las filas con código y compáralas con las del archivo original.",
        "el recuento se comprueba, no se cree."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "La salida irá a Power BI. ¿Qué formato pides?",
        "o": [
          [
            "Una tabla en el chat",
            false,
            "Para leer está bien; para importar, no."
          ],
          [
            "Un CSV con cabecera exacta y sin texto adicional",
            true,
            "Si lo lee una máquina, siempre la misma forma."
          ],
          [
            "Un resumen en párrafos",
            false,
            "Una máquina no puede leerlo de forma fiable."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Un documento no menciona un dato que pides en una columna. ¿Qué regla pones?",
        "o": [
          [
            "Que lo deduzca del contexto",
            false,
            "Quedará bien formateado y quizá sea falso."
          ],
          [
            "Vacío o «no consta»",
            true,
            "Nunca deducido."
          ],
          [
            "Que ponga un cero",
            false,
            "Un cero es un dato, y sería falso."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea del contrato de datos dará problemas. ¿Cuál?",
        "lineas": [
          "Cabecera: id;fecha;importe;categoria",
          "fecha en formato AAAA-MM-DD",
          "categoria: la que mejor encaje",
          "Si un dato no consta, deja el campo vacío"
        ],
        "fallo": 2,
        "porque": "Sin una lista cerrada, inventará categorías.",
        "arreglo": "«categoria: solo material, servicios u otro»"
      }
    ]
  },
  chuleta: {
    "titulo": "Salidas estructuradas",
    "puntos": [
      "El destino elige el formato: tabla para leer, CSV para Excel o Power BI, JSON para código.",
      "Contrato de datos: nombre, tipo, valores permitidos y qué hacer si falta (vacío, nunca deducido).",
      "Valida antes de usar: recuento, valores y datos deducidos. Si afecta a personas, decide una persona."
    ],
    "plantilla": "Contrato de datos (CSV)"
  },
  esencial: {
    resumen: [
      'El destino elige el formato: tabla para leer, CSV para Excel o Power BI, JSON para código, etiquetas para otro prompt.',
      'Contrato de datos: nombre, tipo, valores permitidos y regla para los datos que faltan.',
      'Fila de ejemplo y «solo el formato»; valida recuento, valores y datos deducidos antes de usar.',
      'En selección de personas, decide una persona; en aplicaciones, salidas estructuradas de la API.',
    ],
    tabla: { titulo: 'Si te pasa esto…', cab: ['Si…', 'Haz esto'], filas: [
      ['Añade texto antes o después del formato', '«Devuelve solo el [CSV/JSON], sin introducción ni comentarios».'],
      ['Se inventa categorías fuera de la lista', 'Lista cerrada con una opción «otro».'],
      ['Rellena datos que no constan', 'Regla explícita: vacío o «no consta».'],
      ['Las columnas cambian de una vez a otra', 'Fija el contrato en un proyecto o en una skill.'],
      ['Hay muchas filas y se corta', 'Divide por lotes o pide un archivo en lugar de texto.'],
      ['Lo necesitas en una aplicación, sin fallos', 'Salidas estructuradas de la API, y validación con código (módulo 07).'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Contrato de datos (CSV)', uso: 'Extracciones que irán a Excel o Power BI.',
        texto: 'De [cada documento / cada fila], extrae una fila.\nDevuelve solo un CSV con esta cabecera, sin texto antes ni después:\n[campo1],[campo2],[campo3]\n- [campo1]: [tipo]; si no consta, [vacío / «no consta»].\n- [campo2]: uno de [valor A, valor B, valor C, otro].\n- [campo3]: [formato, p. ej. fecha AAAA-MM-DD].\nNo deduzcas nada que no esté escrito.\nEjemplo de fila: [una fila con la forma exacta]' },
      { tipo: 'Esquema de prompt', donde: 'sistema', secundaria: true, nombre: 'Salida JSON con valores cerrados', uso: 'Clasificaciones que se contarán o procesarán con código.',
        texto: 'Clasifica cada [elemento] y devuelve solo este JSON:\n{"[elementos]": [{"id": "[id]", "[categoria]": "[valor1 | valor2 | otro]", "[campo]": "[descripción]"}]}\nUsa solo los valores indicados. Si un elemento no encaja, usa «otro».' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Validar una salida', uso: 'Después de recibir una tabla o un JSON, antes de usarlo.',
        texto: 'Comprueba tu salida anterior:\n1. ¿Cuántos [elementos] había en el material y cuántas filas has devuelto?\n2. ¿Algún valor está fuera de las listas permitidas?\n3. ¿Algún dato lo has deducido en lugar de leerlo? Márcalo.\nDevuelve solo la lista de problemas encontrados.' },
    ],
  },
  repaso: [
    ['Vas a importar el resultado en Power BI. ¿Qué formato pides y qué no puede faltar?', 'CSV con cabecera fija; tipo de cada campo, valores cerrados en las categorías y qué hacer si falta un dato.'],
    ['¿Por qué es peligroso no decir qué hacer cuando falta un dato?', 'Porque Claude tiende a completarlo con algo plausible, y el error pasa desapercibido al estar bien formateado.'],
    ['¿Qué tres cosas validas antes de usar una salida estructurada?', 'El recuento de filas, que los valores estén dentro de las listas y que no haya datos deducidos.'],
    ['¿Por qué extraer datos de candidaturas exige más cuidado?', 'Porque la selección de personas es un uso de alto riesgo según el AI Act: Claude prepara y decide una persona, de forma documentada.'],
  ],
  masAlla: [
    ['Salidas estructuradas en la API', 'En la API de Claude se puede indicar un esquema JSON y la respuesta se ajusta a él. Para un prototipo en el chat basta un buen contrato; para una aplicación en producción, usa la función de la API y valida igualmente con código.'],
    ['Lotes', 'Con cientos de documentos, la salida puede cortarse o perder calidad hacia el final. Divide por lotes (por ejemplo, de 30 en 30), valida cada lote y únelos después. O pide un archivo en lugar de texto en el chat.'],
    ['Sesgo en la extracción', 'Aunque el contrato sea perfecto, revisa que los campos no introduzcan sesgos: años de experiencia sin tener en cuenta interrupciones de carrera, o titulaciones que excluyen equivalencias. El contrato también es una decisión.'],
  ],
  glosario: [
    ['CSV', 'Texto con valores separados por comas y una primera fila de cabecera; se abre directamente en Excel.'],
    ['JSON', 'Formato de datos con campos y valores entre llaves; lo leen los programas.'],
    ['Contrato de datos', 'Definición de la salida: nombres, tipos, valores permitidos y regla para los datos que faltan.'],
    ['Valores cerrados', 'Lista fija de opciones para un campo de categoría, normalmente con «otro».'],
    ['Interoperabilidad', 'Capacidad de un resultado para ser usado por otro sistema sin transformarlo a mano.'],
    ['Supervisión humana', 'Que una persona revise y decida sobre lo que propone un sistema de IA; obligatoria en usos de alto riesgo.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Structured outputs', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
    ['Reglamento de Inteligencia Artificial (AI Act)', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'],
  ],
};
