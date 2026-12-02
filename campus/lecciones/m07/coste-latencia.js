// Lección 07.A2 · Coste y latencia — formato v7 (docs/plan-v7.md; migrada el 2026-12-02). Opcional.
// Hilo del módulo: el extractor nocturno y, al lado, la clasificación trimestral de comentarios de la encuesta de clima (datos ficticios).
// Fuentes: Claude Docs · Prompt caching, Batch processing, Rate limits y Pricing (verificadas el 2026-12-02).
window.LECCIONES_V5['07-04'] = {
  id: '07-04', modulo: '07', orden: 'A2', formato: 7,
  titulo: 'Coste y latencia',
  subtitulo: 'Caché, procesamiento por lotes y el modelo adecuado: pagar menos y esperar menos sin perder calidad',
  minutos: 26, minPractica: 30, dominios: ['D5'],
  aprender: [
    ['Usar la caché', 'Lo que se repite al principio de cada llamada se cobra a una fracción.'],
    ['Usar lotes para lo que no corre prisa', 'La mitad de precio a cambio de esperar.'],
    ['Elegir modelo y salida', 'El modelo más pequeño que cumple la evaluación y respuestas del tamaño justo.'],
  ],

  apertura: {
    encargo: [
      'El extractor funciona cada noche. Ahora Personas quiere usar la misma integración para otra cosa: <strong>clasificar los 20.000 comentarios abiertos</strong> de la encuesta de clima cada trimestre, con unas instrucciones de 3.000 tokens (categorías, definiciones y ejemplos) en cada llamada.',
      'El proveedor presupuesta procesarlos en tiempo real, uno a uno, con el modelo más potente y una explicación de cada clasificación «por si acaso». Tu responsable pregunta si se puede hacer más barato <strong>sin que empeore</strong>.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué palancas aplicas primero?',
        o: [
          ['Cambiar a un modelo más pequeño', false, 'Puede funcionar, pero cambia la calidad: va después y con evaluación.'],
          ['Lotes y caché de las instrucciones fijas', true, 'Ahorran mucho sin tocar la calidad. Sesiones 1 y 2.'],
          ['Quitar ejemplos de las instrucciones', false, 'Ahorra poco y puede empeorar el resultado.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Caché', minutos: 9,
      recuerda: { h: 'justo',
        p: "Cada llamada repite 3.000 tokens de instrucciones. Según 01.3, ¿qué miras antes de pensar en el precio?",
        r: "Si todo eso hace falta: el contexto justo. Lo que sobra cuesta y resta precisión. Lo que sí hace falta y se repite es lo que conviene cachear." },
      titulo: 'Lo que se repite se cobra a una fracción',
      pregunta: '¿Cómo funciona la caché y qué hay que hacer para aprovecharla?',
      problema: 'Las 20.000 llamadas empiezan igual: las mismas instrucciones, las mismas categorías y los mismos ejemplos. Solo cambia el comentario del final.',
      idea: [
        'La <strong>caché de instrucciones</strong> guarda el principio de la petición. La primera vez se escribe (un poco más caro que la entrada normal) y las siguientes llamadas que empiezan igual lo <strong>leen a una fracción del precio</strong>: en general el 10 %, y aún menos en algunos modelos recientes. Dura <strong>5 minutos</strong> por defecto, se renueva con cada uso y se puede ampliar a <strong>1 hora</strong>.',
        'Para aprovecharla, <strong>lo fijo va al principio y lo variable al final</strong>. La caché cubre el prefijo en este orden: herramientas, instrucciones de sistema y mensajes. Si cambias algo al principio, se invalida lo de después.',
      ],
      visual: { tipo: 'tabla', titulo: 'Caché: precio respecto a la entrada normal', ancho: 600, cab: ['Operación', 'Precio relativo', 'Cuándo'], filas: [
        ['Escritura (5 min)', '1,25×', 'La primera llamada'],
        ['Escritura (1 h)', '2×', 'Si las llamadas van espaciadas'],
        ['Lectura', '0,1× (menos en algunos modelos)', 'Las llamadas siguientes'],
        ['Bloque demasiado corto', 'Sin ahorro', 'Por debajo del mínimo de tokens'],
      ] },
      porDentro: [
        'Hay un mínimo: por debajo de unos 512 tokens en los modelos más recientes (más en otros), el bloque no se cachea, y no da error: simplemente no ahorra. Los multiplicadores exactos de cada modelo están en la documentación de caché; en algunos modelos nuevos la lectura baja al 5 % o al 2,5 %.',
        'Además, las lecturas de caché <strong>no cuentan</strong> para el límite de tokens de entrada por minuto (07.2): la caché ahorra dinero y también margen de uso.',
      ],
      dilo: {
        termino: 'Caché de instrucciones', en: 'prompt caching',
        define: 'Mecanismo que guarda el prefijo repetido de las peticiones para que las siguientes lo lean a una fracción del precio y con menos espera.',
        equipo: 'Las instrucciones se pagan enteras una vez; después, casi nada.',
        tecnico: 'Prefijo estable (tools, system, ejemplos) con cache_control; TTL de 5 min o 1 h; lecturas fuera del ITPM.',
        direccion: 'Lo que se repite en cada caso deja de costar casi todo, sin cambiar el resultado.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué está mal ordenado en esta petición para aprovechar la caché?',
          lineas: [
            '1. El comentario de la encuesta que hay que clasificar',
            '2. Instrucciones de sistema con las categorías',
            '3. Definiciones de cada categoría',
            '4. Diez ejemplos clasificados',
          ],
          fallo: 0, porque: 'Lo que cambia en cada llamada está al principio: el prefijo nunca se repite y la caché no sirve.', arreglo: 'Instrucciones, definiciones y ejemplos primero; el comentario, al final.' },
      ],
      llevate: 'Lo fijo al principio y lo variable al final. Las lecturas de caché cuestan una fracción de la entrada y no cuentan para el límite por minuto.',
    },
    {
      id: 's2', corto: 'Lotes', minutos: 8,
      titulo: 'Lo que puede esperar, a mitad de precio',
      pregunta: '¿Cuándo compensa el procesamiento por lotes?',
      problema: 'Los 20.000 comentarios se presentan al comité dentro de dos semanas. Nadie está esperando cada clasificación delante de una pantalla.',
      idea: [
        'El <strong>procesamiento por lotes</strong> (Message Batches) cobra <strong>el 50 %</strong> de todo el uso a cambio de no responder al momento. La mayoría de lotes termina en <strong>menos de una hora</strong>, y como máximo en <strong>24 horas</strong>; si no termina, el lote caduca. Los resultados se pueden descargar durante <strong>29 días</strong>.',
        'Encaja con todo lo que puede esperar: clasificaciones trimestrales, el extractor nocturno, informes periódicos. No encaja con un asistente al que alguien está preguntando ahora. Y se puede usar junto con la caché.',
      ],
      porDentro: [
        'Los resultados pueden llegar <strong>en cualquier orden</strong>: cada petición lleva un identificador propio (custom_id) para emparejarla con su resultado. Un lote admite hasta 100.000 peticiones.',
        'Los lotes tienen sus propios límites, separados del tráfico en tiempo real, y no les afecta el límite de rampa: mover lo no urgente a lotes deja margen para lo que sí corre prisa.',
      ],
      dilo: {
        termino: 'Procesamiento por lotes', en: 'batch processing',
        define: 'Envío de muchas peticiones juntas que se procesan de forma asíncrona, con descuento, a cambio de no recibir la respuesta al momento.',
        equipo: 'Los comentarios se clasifican esta noche, a mitad de precio.',
        tecnico: 'Message Batches API: 50 % de descuento, resultados en menos de 24 h, emparejados por custom_id.',
        direccion: 'Lo que no es urgente cuesta la mitad.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Lote o tiempo real?',
          cajas: ['Lote', 'Tiempo real'],
          items: [
            ['Clasificar 20.000 comentarios para el comité de dentro de dos semanas', 0, 'Puede esperar horas.'],
            ['El asistente que responde dudas de política a un empleado', 1, 'Alguien espera la respuesta.'],
            ['El extractor nocturno del dato maestro', 0, 'Se carga por la mañana.'],
            ['Resumir un documento que alguien acaba de subir y está mirando', 1, 'Espera delante de la pantalla.'],
          ] },
      ],
      llevate: 'Lotes: 50 % de descuento, casi siempre en menos de una hora y como máximo en 24. Todo lo que puede esperar, en lote, y con caché.',
    },
    {
      id: 's3', corto: 'Modelo y salida', minutos: 9,
      recuerda: { h: 'escalon',
        p: "El proveedor propone el modelo más potente para clasificar comentarios. Según 01.4, ¿qué criterio aplicas?",
        r: "El modelo más pequeño que hace bien la tarea, comprobado con una muestra: aquí, con la evaluación de 07.1." },
      titulo: 'El modelo más pequeño que cumple, y la salida justa',
      pregunta: '¿Cómo se ahorra con el modelo y la salida sin empeorar?',
      problema: 'Con lotes y caché el coste ya ha bajado mucho. Queda la propuesta del modelo más potente y de una explicación por cada comentario.',
      idea: [
        'La tercera palanca es la de siempre: <strong>el modelo más pequeño que cumple tu evaluación</strong>. Un modelo pequeño cuesta varias veces menos por token y responde antes. Pero esta palanca, a diferencia de la caché y los lotes, <strong>sí puede cambiar la calidad</strong>: solo se cambia si pasa la misma evaluación (07.1).',
        'Y la <strong>salida justa</strong>: la salida es la parte más cara y la que más tarda. Una categoría en JSON en lugar de un párrafo de explicación reduce mucho el coste. La explicación se pide solo para los casos dudosos.',
      ],
      porDentro: [
        'Para quien espera delante de la pantalla, el <strong>streaming</strong> muestra la respuesta mientras se genera: no reduce el tiempo total, pero sí la espera percibida. En un lote no tiene sentido.',
        'El orden de las palancas importa: primero las que no tocan la calidad (caché y lotes), después las que sí (modelo y salida), siempre con la evaluación delante.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Revisión de coste de la clasificación trimestral',
        situacion: '20.000 comentarios por trimestre, 3.000 tokens fijos y unos 100 variables por llamada. Sin precios concretos: proporciones respecto a la propuesta inicial.',
        decisiones: [
          ['¿Caché?', 'Sí: los 3.000 tokens fijos van al principio. Tras la primera escritura, la entrada fija se lee a una fracción del precio.'],
          ['¿Lotes?', 'Sí: el comité es dentro de dos semanas. 50 % de todo el uso.'],
          ['¿Modelo más pequeño?', 'Probado con 200 comentarios etiquetados: el pequeño acierta 182 y el grande 185. Diferencia dentro del umbral acordado: se cambia.'],
          ['¿Salida?', 'Solo la categoría en JSON. Explicación solo si la confianza es baja, unos 600 casos.'],
        ],
        resultado: { nombre: 'Revisión de coste · clasificación de comentarios de clima',
          texto: 'Integración: clasificación trimestral · 20.000 llamadas · entrada fija 3.000 tokens · variable ~100 · salida ~10 (antes ~150)\nCaché: sí, bloque fijo al principio → la entrada fija pasa a leerse a una fracción\nLotes: sí → 50 % de todo el uso\nModelo: pequeño, validado con 200 casos (182 frente a 185; umbral ≥ 90 %)\nSalida: solo categoría en JSON; explicación en ~600 casos dudosos\nResultado: el coste baja a una pequeña parte de la propuesta inicial; la calidad, medida con la misma evaluación\nRevisión: cada trimestre' },
        clave: 'primero las palancas que no cambian la calidad; el cambio de modelo, solo con la evaluación delante.' },
      dilo: {
        termino: 'Latencia percibida', en: 'perceived latency',
        define: 'Tiempo que la persona siente que espera, que puede reducirse mostrando la respuesta mientras se genera aunque el tiempo total sea el mismo.',
        equipo: 'Para el asistente, la respuesta aparece mientras se escribe; los informes, en lote.',
        tecnico: 'Streaming para interacción en vivo; batch para volumen asíncrono; modelo y max_tokens dimensionados por la evaluación.',
        direccion: 'Gastamos según la prisa: rápido donde alguien espera, barato donde no.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena las palancas de ahorro según cuándo aplicarlas.',
          pasos: [
            ['Medir el coste actual', 'tokens de entrada, de salida y llamadas.'],
            ['Caché del bloque fijo', 'no cambia la calidad.'],
            ['Lotes para lo que puede esperar', 'no cambia la calidad.'],
            ['Modelo más pequeño', 'solo si pasa la evaluación.'],
            ['Salida justa', 'y medir de nuevo.'],
          ] },
      ],
      llevate: 'Primero caché y lotes, que no cambian la calidad; después modelo y salida, siempre con la evaluación delante.',
    },
  ],

  taller: {
    intro: 'Primero, reordena un prompt para la caché. Después, la revisión de coste de una integración tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta propuesta del proveedor para que cueste menos sin empeorar.',
        original: 'Procesaremos los 20.000 comentarios en tiempo real con el modelo más potente, con una explicación de cada clasificación.',
        modelo: 'Lote trimestral (50 % de descuento), con las instrucciones, categorías y ejemplos al principio y en caché.\nSalida: solo la categoría en JSON; explicación solo en los casos de confianza baja.\nModelo: el más pequeño que pase la evaluación de 200 comentarios etiquetados (umbral ≥ 90 %).\nRevisión de coste y calidad cada trimestre.',
        mira: [
          'Lote para lo que puede esperar.',
          'Lo fijo al principio, en caché.',
          'Salida justa.',
          'Modelo elegido con evaluación.',
        ] },
    ],
  },

  practica: [
    ['Calcula el ahorro', 'Para 20.000 llamadas con 3.000 tokens fijos y 100 variables, estima en proporción cuánto baja la entrada con caché y cuánto todo con lotes.', 15],
    ['Reordena un prompt', 'Toma un prompt de integración y ordénalo: lo fijo arriba, lo variable abajo.', 10],
    ['Lote o tiempo real', 'Clasifica tus usos de IA según si alguien espera la respuesta.', 5],
  ],
  entregable: {
    titulo: 'La revisión de coste de una integración',
    enunciado: 'Elige una integración con IA (real o prevista) y revisa su coste con la plantilla: volumen, caché, lotes, modelo y salida. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El volumen: llamadas al mes, tokens de entrada fijos y variables, y salida media.',
      'Qué palancas aplicas y en qué orden.',
      'Cómo compruebas que la calidad no empeora.',
    ],
    rubrica: [
      ['Volumen', 'Sin cifras.', 'Llamadas, entrada fija y variable y salida.', 'Y cómo crece con el uso previsto.'],
      ['Palancas', 'Solo cambiar de modelo.', 'Caché y lotes donde encajan, y salida justa.', 'Y el orden razonado: primero lo que no cambia la calidad.'],
      ['Calidad', 'Sin medir.', 'Cambio de modelo validado con evaluación.', 'Y revisión periódica de coste y calidad juntos.'],
    ],
    revisar: 'Actúa como responsable de costes de una plataforma de IA. Evalúa mi revisión de coste con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<revision>\n[pega aquí la integración, el volumen y las palancas]\n</revision>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué palanca has pasado por alto.',
  },

  errores: [
    ['Lo variable antes de lo fijo.', 'Lo fijo al principio, para que se pueda cachear.'],
    ['Tiempo real para todo.', 'Lotes para lo que puede esperar.'],
    ['Cambiar de modelo sin medir.', 'Evaluación antes y después.'],
    ['Salidas largas «por si acaso».', 'Formato cerrado; explicación solo en los dudosos.'],
  ],
  esencial: {
    resumen: [
      'Caché: el prefijo fijo se lee a una fracción del precio (en general el 10 %); dura 5 minutos o 1 hora.',
      'Lotes: 50 % de descuento; casi siempre en menos de una hora, como máximo en 24.',
      'Modelo más pequeño que cumple la evaluación y salida justa.',
      'Caché y lotes no cambian la calidad; el modelo sí: mide.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Usa'], filas: [
      ['Repites un bloque largo al principio de cada llamada', 'Caché.'],
      ['El resultado puede esperar horas', 'Lotes.'],
      ['La tarea es sencilla y de mucho volumen', 'Modelo pequeño validado.'],
      ['Alguien espera delante de la pantalla', 'Streaming y salida corta.'],
      ['El bloque fijo es muy corto', 'No compensa cachear (hay un mínimo).'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Estructura de prompt para cachear', uso: 'Integraciones con muchas llamadas.',
        texto: '[BLOQUE FIJO, se cachea]\nInstrucciones de sistema completas\nDiccionario de campos / definiciones\nEjemplos canónicos\n---- (punto de caché) ----\n[BLOQUE VARIABLE, cambia en cada llamada]\nEl caso concreto a procesar' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Revisión de coste', uso: 'Cada trimestre, para cada integración.',
        texto: 'Integración: [nombre]\nLlamadas/mes: [n] · Entrada fija: [tokens] · Variable: [tokens] · Salida media: [tokens]\n¿Bloque fijo cacheable? [sí/no] → ahorro estimado [x]\n¿Puede ir en lotes? [sí/no] → ahorro estimado [x]\n¿Modelo más pequeño probado con evaluación? [resultado]\n¿Salida acotada? [sí/no]' },
    ],
  },
  repaso: [
    ['¿Cuánto descuento da el procesamiento por lotes?', 'El 50 % de todo el uso.'],
    ['¿Dónde colocas lo que quieres cachear?', 'Al principio de la petición, antes de lo que cambia en cada llamada.'],
    ['¿Cuánto dura la caché?', '5 minutos por defecto, renovados con cada uso; se puede ampliar a 1 hora.'],
    ['¿Qué palanca puede empeorar la calidad?', 'Cambiar a un modelo más pequeño; por eso se valida con la evaluación.'],
  ],
  masAlla: [
    ['Mínimos de la caché', 'Por debajo de un mínimo de tokens (512 en los modelos más recientes), el bloque no se cachea y no da error: simplemente no ahorra.'],
    ['Resultados de lotes', 'Los resultados pueden llegar desordenados: se emparejan por custom_id. Se conservan 29 días.'],
    ['Latencia percibida', 'Para quien espera delante de la pantalla, el streaming muestra la respuesta mientras se genera: no reduce el tiempo total, pero mejora mucho la experiencia.'],
  ],
  glosario: [
    ['Caché de instrucciones', 'Guardar el prefijo de la petición para reutilizarlo a menor coste.'],
    ['Lote (batch)', 'Conjunto de peticiones que se procesan de forma asíncrona con descuento.'],
    ['Streaming', 'Recibir la respuesta por partes mientras se genera.'],
    ['Latencia percibida', 'La espera que siente la persona.'],
  ],
  fuentes: [
    ['Claude Docs · Prompt caching', 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching'],
    ['Claude Docs · Batch processing', 'https://platform.claude.com/docs/en/build-with-claude/batch-processing'],
    ['Claude Docs · Rate limits', 'https://platform.claude.com/docs/en/api/rate-limits'],
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
  ],
};
