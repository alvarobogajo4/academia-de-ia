// Lección 01.7 · Embeddings, RAG y cuándo no hacen falta — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: un proveedor propone «entrenar un modelo con vuestras 40 políticas de RR. HH.».
// Fuentes: Claude Docs · Embeddings y Prompt engineering overview; Anthropic «Introducing Contextual Retrieval»
// (hasta unos 200.000 tokens, todo en el prompt con caché; contexto por fragmento; reducción de fallos 35 %, 49 % y 67 %).
// Verificadas el 2026-11-26.
window.LECCIONES_V5['01-09'] = {
  id: '01-09', modulo: '01', orden: 7, formato: 7,
  titulo: 'Embeddings, RAG y cuándo no hacen falta',
  subtitulo: 'Cómo «conoce» un sistema los documentos de tu empresa, y por qué muchas veces basta con dárselos',
  minutos: 30, minPractica: 20, dominios: ['D1', 'D5'],
  aprender: [
    ['Explicar qué es un embedding', 'Texto convertido en números que miden el parecido de significado.'],
    ['Explicar qué es RAG', 'Buscar los fragmentos relevantes y añadirlos al prompt, con contexto en cada fragmento.'],
    ['Elegir la solución más simple', 'Todo en el prompt, RAG o ajustar el modelo: en ese orden.'],
  ],

  apertura: {
    encargo: [
      'Un proveedor presenta a la dirección de RR. HH. un «asistente de políticas» para la plantilla. Su propuesta: <strong>«Entrenaremos un modelo con vuestras 40 políticas de RR. HH.»</strong>, con un presupuesto considerable y tres meses de proyecto.',
      'Tu directora te pregunta si tiene sentido. Las 40 políticas suman unas 120 páginas. Al terminar esta lección sabrás responder con criterio, y con el vocabulario técnico para defenderlo ante el proveedor.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué le dirías a tu directora?',
        o: [
          ['Que sí: es la única forma de que el modelo «sepa» las políticas', false, 'No es la única, ni la primera. Hay formas mucho más simples de que Claude use vuestros documentos.'],
          ['Que primero probaría a darle las 120 páginas directamente, con citas, y mediría el resultado', true, '120 páginas caben de sobra en el contexto. Es la solución más simple, la más barata y la más fácil de mantener. Lo verás en la sesión 3.'],
          ['Que hace falta un sistema de búsqueda (RAG) sí o sí', false, 'RAG tiene sentido con bases de conocimiento grandes o muy cambiantes; con 120 páginas probablemente sobra.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Embeddings', minutos: 9,
      titulo: 'Embeddings: buscar por significado',
      pregunta: '¿Cómo encuentra un sistema el texto relevante entre miles de documentos?',
      problema: 'Un empleado pregunta «¿cuántos días tengo por paternidad?». La política no usa esa palabra: habla de «permiso por nacimiento y cuidado del menor». Una búsqueda por palabras clave no lo encontraría.',
      idea: [
        'Un <strong>embedding</strong> convierte un texto en una lista de números (un vector) de forma que los textos con significado parecido quedan cerca. Así se puede <strong>buscar por significado</strong>: «baja por paternidad» encuentra «permiso por nacimiento», aunque no compartan palabras.',
        'Los embeddings los genera un modelo específico, distinto del que conversa. Anthropic no tiene modelo de embeddings propio: su documentación usa Voyage AI como ejemplo y recomienda comparar proveedores. Para ti, lo importante no es cómo se calculan, sino para qué sirven: <strong>encontrar</strong> el fragmento adecuado, no responder.',
      ],
      porDentro: [
        'Imagina un mapa en el que cada fragmento de vuestras políticas es un punto. Los que hablan de vacaciones están juntos; los de permisos por nacimiento, en otra zona. La pregunta del empleado se convierte también en un punto, y el sistema devuelve los fragmentos más cercanos.',
        'La búsqueda por significado no sustituye a la de palabras clave: la complementa. Para un código de artículo («art. 37.3») o un nombre exacto, la búsqueda por palabras es más precisa. Los buenos sistemas combinan las dos.',
      ],
      dilo: {
        termino: 'Búsqueda semántica', en: 'semantic search',
        define: 'Búsqueda por significado en lugar de por palabras exactas, basada en embeddings: vectores que sitúan cerca los textos con sentido parecido.',
        equipo: 'El sistema entiende que «paternidad» y «permiso por nacimiento» son lo mismo, aunque no compartan palabras.',
        tecnico: 'Indexamos los fragmentos con embeddings y recuperamos por similitud vectorial, combinada con búsqueda léxica para términos exactos.',
        direccion: 'La plantilla encuentra la política correcta aunque no use el vocabulario oficial.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Para qué sirve un embedding en un asistente de políticas?',
          o: [
            ['Para que el modelo redacte mejor las respuestas', false, 'Los embeddings no redactan: sirven para encontrar texto.'],
            ['Para encontrar los fragmentos con significado parecido a la pregunta, aunque no compartan palabras', true, 'Es su función: búsqueda por significado.'],
            ['Para entrenar el modelo con las políticas', false, 'Crear embeddings no modifica el modelo conversacional; solo indexa el texto.'],
          ] },
      ],
      llevate: 'Un embedding convierte texto en números que miden el parecido de significado. Sirve para encontrar, no para responder.',
    },
    {
      id: 's2', corto: 'RAG', minutos: 10,
      titulo: 'RAG: buscar primero, responder después',
      pregunta: '¿Cómo usa Claude los documentos cuando no caben enteros?',
      problema: 'Imagina que no fueran 40 políticas sino 4.000 documentos (convenios de varios países, actas de diez años, procedimientos de cada planta). No caben en una conversación. ¿Cómo responde Claude sobre ellos?',
      idea: [
        '<strong>RAG</strong> (generación aumentada por recuperación) combina búsqueda y respuesta. Primero se <strong>trocean</strong> los documentos en fragmentos y se indexan. Con cada pregunta, se <strong>recuperan</strong> los fragmentos más relevantes y se añaden al prompt. Y Claude <strong>responde</strong> usando solo esos fragmentos, idealmente con citas.',
        'Su punto débil es que un fragmento suelto pierde el contexto. «El plazo es de 15 días», ¿de qué política? Anthropic propone la <strong>recuperación contextual</strong>: añadir a cada fragmento una frase breve que lo sitúe («Política de vacaciones 2026, apartado de solicitudes»). En sus pruebas, esto redujo mucho los fallos de recuperación.',
      ],
      visual: { tipo: 'flujo', items: [
        ['Trocear', 'Los documentos, en fragmentos.'],
        ['Indexar', 'Cada fragmento, con su contexto y su embedding.'],
        ['Recuperar', 'Los fragmentos relevantes para cada pregunta.'],
        ['Responder', 'Claude, solo con esos fragmentos y con citas.'],
      ] },
      porDentro: [
        'En el artículo de Anthropic, añadir contexto a los fragmentos redujo los fallos de recuperación un 35 %; combinado con búsqueda por palabras clave, un 49 %; y añadiendo una reordenación de los resultados, un 67 %. La lección es que la calidad de un RAG depende sobre todo de la recuperación: si no encuentra el fragmento correcto, la mejor redacción no salva la respuesta.',
        'Por eso un RAG serio se <strong>evalúa</strong>: preguntas de prueba con la respuesta y el fragmento correcto conocidos, para medir si los encuentra. Es el mismo conjunto de evaluación de la lección 01.4, aplicado a la búsqueda.',
      ],
      dilo: {
        termino: 'Generación aumentada por recuperación', en: 'retrieval-augmented generation, RAG',
        define: 'Arquitectura que recupera de una base de conocimiento los fragmentos relevantes para cada pregunta y los añade al prompt, para que el modelo responda apoyándose en ellos.',
        equipo: 'Cuando hay demasiados documentos, el sistema busca primero los trozos que importan y Claude responde solo con ellos.',
        tecnico: 'Fragmentamos con contexto por fragmento, recuperamos con búsqueda híbrida y reordenación, y evaluamos la recuperación con preguntas de prueba.',
        direccion: 'Para bases documentales grandes, un buscador inteligente delante de la IA permite respuestas con fuente sin reentrenar nada.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena cómo responde un sistema RAG a «¿cuántos días tengo por paternidad?».',
          pasos: [
            ['La pregunta se convierte en embedding', 'para buscar por significado.'],
            ['Se recuperan los fragmentos más cercanos', 'por ejemplo, el del permiso por nacimiento.'],
            ['Los fragmentos se añaden al prompt', 'con su contexto (qué política y qué apartado).'],
            ['Claude responde usando solo esos fragmentos, con cita', 'y dice «no consta» si no los encuentra.'],
          ] },
      ],
      llevate: 'RAG: trocear, recuperar los fragmentos relevantes y responder con ellos. Con contexto por fragmento y evaluando la búsqueda.',
    },
    {
      id: 's3', corto: 'Cuándo no', minutos: 9,
      titulo: 'Primero dáselo todo; RAG si no cabe; ajustar, casi nunca',
      pregunta: '¿Qué solución elijo para nuestros documentos?',
      problema: 'Volvemos a la propuesta del proveedor: entrenar un modelo con 40 políticas que suman 120 páginas.',
      idea: [
        'Hay tres formas de que Claude use tus documentos, de más simple a más compleja. <strong>Todo en el prompt</strong> o en un proyecto de Claude. <strong>RAG</strong>, para bases grandes o que cambian a menudo. Y <strong>ajustar el modelo</strong> (<em>fine-tuning</em>), entrenarlo más con datos propios, para casos muy concretos de formato o estilo.',
        'El consejo de Anthropic en su artículo sobre recuperación contextual es claro: si la base de conocimiento cabe en unos <strong>200.000 tokens</strong> (unas 500 páginas), puedes darla entera en el prompt, con caché, sin RAG. Tus 120 páginas caben de sobra. La respuesta para tu directora: <strong>empezar por darle las políticas, con citas, y medirlo</strong>.',
      ],
      visual: { tipo: 'tabla', titulo: 'Tres formas de que Claude use tus documentos', ancho: 640, cab: ['Opción', 'Cuándo', 'Coste y esfuerzo'], filas: [
        ['Todo en el prompt o en un proyecto', 'Hasta unos 200.000 tokens (~500 páginas)', 'Mínimo; con caché, barato y rápido'],
        ['RAG', 'Bases grandes o que cambian a menudo', 'Medio: troceado, embeddings, búsqueda, evaluación'],
        ['Ajustar el modelo', 'Casos muy concretos de formato o estilo masivo', 'Alto; disponibilidad según proveedor'],
      ] },
      porDentro: [
        'Ajustar un modelo con tus políticas tiene además un problema de fondo: el conocimiento queda <strong>mezclado en los parámetros</strong>, sin cita y sin fecha. Cuando cambie la política de vacaciones, habría que volver a entrenar. Con el documento en el contexto, basta con sustituir el archivo, y cada respuesta lleva su cita.',
        'En una entrevista o ante un proveedor, «entrenaría un modelo con nuestros datos» suele delatar poca experiencia. La respuesta de un arquitecto es: «primero contexto, después RAG si hace falta, y lo mediría».',
      ],
      dilo: {
        termino: 'Ajuste fino', en: 'fine-tuning',
        define: 'Entrenar más un modelo con datos propios para modificar su comportamiento. Es costoso, difícil de mantener y rara vez la mejor forma de darle conocimiento documental.',
        equipo: 'No hace falta entrenar a Claude con nuestras políticas: basta con dárselas y pedirle que cite.',
        tecnico: 'Para conocimiento documental, priorizamos contexto completo con caché por debajo de unos 200.000 tokens y RAG por encima; el ajuste fino queda para casos de formato o estilo.',
        direccion: 'Podemos tener un asistente de políticas fiable sin un proyecto de entrenamiento: más barato, más rápido y fácil de actualizar.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Tres proyectos de documentos en RR. HH. ¿Qué solución propones en cada uno?',
          cajas: ['Todo en el prompt o proyecto', 'RAG', 'Ajustar el modelo'],
          items: [
            ['Asistente sobre las 40 políticas de RR. HH. (120 páginas).', 0, 'Caben de sobra: contexto completo con citas.'],
            ['Buscador sobre 4.000 documentos de convenios, actas y procedimientos de 12 países, que cambian cada semana.', 1, 'Demasiado grande y cambiante para el contexto.'],
            ['Asistente que responde dudas sobre el convenio de una planta (60 páginas).', 0, 'Cabe: no hace falta más.'],
          ] },
      ],
      llevate: 'Primero dáselo todo (hasta unos 200.000 tokens); RAG si no cabe o cambia mucho; ajustar el modelo, casi nunca.',
    },
  ],

  taller: {
    intro: 'Primero, la respuesta al proveedor. Después, tus documentos.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe la respuesta a la propuesta del proveedor para que sea la de un arquitecto.',
        original: 'Nos parece bien entrenar el modelo, adelante.',
        modelo: 'Antes de un proyecto de entrenamiento, proponemos un piloto de dos semanas:\n1. Las 40 políticas (unas 120 páginas, por debajo de 200.000 tokens) en un proyecto de Claude con instrucciones de citar el apartado.\n2. 50 preguntas reales de la plantilla con su respuesta correcta, para medir aciertos y citas.\n3. Si no cumple, valoraremos RAG; el entrenamiento solo si las dos opciones anteriores no bastan.',
        mira: [
          'Mide el tamaño de los documentos y lo compara con el límite.',
          'Propone la solución más simple primero.',
          'Define cómo se medirá (preguntas con respuesta conocida).',
          'Deja RAG y el ajuste como pasos siguientes condicionados.',
        ] },
    ],
  },

  practica: [
    ['Mide tu base de conocimiento', 'Estima en tokens las políticas o procedimientos de tu área. ¿Caben en un proyecto?', 10],
    ['Explica RAG', 'Escribe en cinco líneas qué es RAG y cuándo no lo usarías.', 5],
  ],
  entregable: {
    titulo: 'La recomendación técnica para un asistente de documentos',
    enunciado: 'Elige un conjunto de documentos de tu área (políticas, procedimientos, convenios) y escribe la recomendación técnica para un asistente que responda sobre ellos: solución, justificación con cifras y cómo se mediría. Como si respondieras a la propuesta de un proveedor.',
    entrega: [
      'El inventario: cuántos documentos, cuántas páginas, estimación en tokens y con qué frecuencia cambian.',
      'La solución recomendada (contexto, RAG o ajuste) y por qué no las otras.',
      'Cómo se mediría: preguntas de prueba con respuesta y fuente conocidas.',
    ],
    rubrica: [
      ['Dimensionado', 'Sin cifras de tamaño ni de cambio.', 'Estima tokens y frecuencia de cambio.', 'Y los compara con el umbral de unos 200.000 tokens.'],
      ['Decisión', 'Propone ajustar el modelo o RAG sin justificar.', 'Elige la solución más simple que encaja.', 'Y explica qué cambiaría su decisión (tamaño, cambios, idiomas).'],
      ['Medición', 'No dice cómo sabrá si funciona.', 'Preguntas de prueba con respuesta conocida.', 'Y mide también si cita la fuente correcta.'],
    ],
    revisar: 'Actúa como arquitecto de IA que revisa la propuesta de un compañero. Evalúa mi recomendación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<recomendacion>\n[pega aquí el inventario, la solución y el plan de medición]\n</recomendacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué objeción me haría un proveedor y cómo respondería.',
  },

  errores: [
    ['Montar RAG para 50 documentos.', 'Dárselos en un proyecto o en el prompt.'],
    ['Fragmentos sin contexto.', 'Recuperación contextual: cada fragmento con su procedencia.'],
    ['RAG sin evaluar la búsqueda.', 'Preguntas de prueba con respuesta y fuente conocidas.'],
    ['Proponer ajustar el modelo de entrada.', 'Contexto y RAG primero.'],
  ],
  esencial: {
    resumen: [
      'Embedding: texto convertido en números que miden el parecido de significado; sirve para encontrar.',
      'RAG: trocear, recuperar los fragmentos relevantes y responder con ellos, con contexto por fragmento.',
      'Hasta unos 200.000 tokens (~500 páginas): todo en el prompt o en un proyecto, con caché.',
      'Ajustar el modelo, casi nunca: el conocimiento queda sin cita y hay que reentrenar con cada cambio.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Elige'], filas: [
      ['Los documentos caben en unos 200.000 tokens', 'Todo en el prompt o en un proyecto.'],
      ['Son miles de documentos o cambian a diario', 'RAG.'],
      ['El RAG falla en encontrar lo relevante', 'Contexto por fragmento, búsqueda combinada y reordenación.'],
      ['Quieres que «aprenda» tu empresa', 'Contexto y RAG; el ajuste rara vez es la respuesta.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Decidir cómo dar documentos a la IA', uso: 'Antes de proponer un sistema con documentos de la empresa.',
        texto: 'Tengo [n] documentos de [tema], unas [páginas] páginas en total, que cambian [frecuencia].\nLos usarán [quién] para [qué tipo de preguntas].\nRecomiéndame entre: todo en un proyecto o en el prompt, RAG, o ajustar un modelo.\nJustifica con tamaño, frecuencia de cambio, coste, mantenimiento y cómo mediría la calidad.' },
    ],
  },
  repaso: [
    ['¿Qué es un embedding?', 'Una representación numérica de un texto que permite medir el parecido de significado.'],
    ['¿Qué es RAG?', 'Recuperar los fragmentos relevantes de una base de conocimiento y añadirlos al prompt.'],
    ['¿Qué es la recuperación contextual?', 'Añadir a cada fragmento una frase que lo sitúe (documento y apartado) para que no pierda el contexto.'],
    ['¿Cuándo no hace falta RAG según Anthropic?', 'Cuando la base de conocimiento cabe en unos 200.000 tokens: se puede incluir entera en el prompt, con caché.'],
  ],
  masAlla: [
    ['Caché de instrucciones', 'Si das las mismas 120 páginas en cada pregunta, la caché de la API cobra lo repetido a una fracción del precio y responde más rápido. Es lo que hace viable «dárselo todo» (lección 07.A2).'],
    ['Prompting frente a otras palancas', 'La guía de ingeniería de prompts de Anthropic recuerda que no todo fallo se arregla con el prompt: a veces la latencia o el coste mejoran más eligiendo otro modelo.'],
    ['RAG en productos que ya usas', 'Muchos productos de empresa (buscadores internos, asistentes de intranet) ya hacen RAG por dentro. Saber cómo funciona te permite preguntar al proveedor cómo trocea, cómo recupera y cómo lo evalúa.'],
  ],
  glosario: [
    ['Embedding', 'Representación numérica del significado de un texto.'],
    ['Búsqueda semántica', 'Búsqueda por significado basada en embeddings.'],
    ['RAG', 'Generación aumentada por recuperación: buscar y añadir información al prompt.'],
    ['Fragmento (chunk)', 'Trozo de documento que se indexa y recupera.'],
    ['Recuperación contextual', 'Añadir a cada fragmento una frase que lo sitúe dentro de su documento.'],
    ['Ajuste fino (fine-tuning)', 'Entrenar más un modelo con datos propios.'],
  ],
  fuentes: [
    ['Claude Docs · Embeddings', 'https://platform.claude.com/docs/en/build-with-claude/embeddings'],
    ['Anthropic · Introducing Contextual Retrieval', 'https://www.anthropic.com/news/contextual-retrieval'],
    ['Claude Docs · Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'],
  ],
};
