// Lección 01.9 · Embeddings, RAG y cuándo no hacen falta (formato v5: solo datos)
// Fuentes: Claude Docs · Embeddings y Prompt engineering overview; Anthropic «Introducing Contextual Retrieval». Verificadas el 2026-11-26.
window.LECCIONES_V5['01-09'] = {
  id: '01-09', modulo: '01', orden: 9,
  titulo: 'Embeddings, RAG y cuándo no hacen falta',
  subtitulo: 'Cómo «conoce» un sistema los documentos de tu empresa, y por qué muchas veces basta con dárselos',
  minutos: 25, minPractica: 15, dominios: ['D1', 'D5'],
  aprender: [
    ['Entender los embeddings', 'Convertir texto en números que miden parecido de significado.'],
    ['Entender RAG', 'Buscar los fragmentos relevantes y añadirlos al prompt.'],
    ['Elegir la solución más simple', 'Todo en el prompt, RAG o ajustar el modelo: en ese orden.'],
  ],
  idea: {
    texto: [
      'Un <strong>embedding</strong> convierte un texto en una lista de números de forma que textos con significado parecido quedan cerca. Sirve para buscar por significado: «baja por paternidad» encuentra «permiso de nacimiento». Anthropic no tiene modelo de embeddings propio; su documentación usa Voyage AI como ejemplo y recomienda comparar proveedores.',
      '<strong>RAG</strong> (generación aumentada por recuperación) usa esa búsqueda: trocea los documentos, encuentra los fragmentos relevantes para cada pregunta y los añade al prompt. Su problema es que un fragmento suelto pierde contexto; Anthropic propone añadir a cada fragmento una breve frase de contexto (<strong>recuperación contextual</strong>). Y un consejo clave del mismo artículo: si la base de conocimiento cabe en unos <strong>200.000 tokens</strong> (unas 500 páginas), puedes darla entera en el prompt, con caché, sin RAG.',
    ],
    visual: { tipo: 'tabla', titulo: 'Tres formas de que Claude use tus documentos', ancho: 680, cab: ['Opción', 'Cuándo', 'Coste y esfuerzo'], filas: [
      ['Todo en el prompt (o en un proyecto)', 'Hasta unos 200.000 tokens (~500 páginas)', 'Mínimo; con caché, barato y rápido'],
      ['RAG', 'Bases de conocimiento grandes o que cambian a menudo', 'Medio: troceado, embeddings, búsqueda, evaluación'],
      ['Ajustar el modelo (fine-tuning)', 'Casos muy concretos de formato o estilo masivo', 'Alto; disponibilidad según proveedor'],
    ] },
  },
  pasos: [
    ['Mide el tamaño de tus documentos', 'En tokens (lección 01.2).'],
    ['Si caben, dáselos', 'En un proyecto de Claude o en el prompt con caché.'],
    ['Si no caben o cambian mucho, RAG', 'Con troceado cuidadoso, contexto por fragmento y evaluación.'],
    ['Evalúa la búsqueda', '¿Encuentra los fragmentos correctos? Mídelo con preguntas de prueba.'],
    ['Deja el ajuste para el final', 'Solo si contexto y RAG no bastan y el proveedor lo ofrece.'],
  ],
  regla: '<strong>primero dáselo todo; RAG si no cabe; ajustar el modelo, casi nunca</strong>.',
  antesDespues: [
    ['«Necesitamos entrenar un modelo con nuestras 40 políticas de RR. HH.».',
     '«Las 40 políticas ocupan unas 120 páginas: caben en un proyecto de Claude. Sin entrenamiento ni RAG; con citas para comprobar cada respuesta».',
     'La solución más simple que funciona'],
    ['Un RAG que devuelve «el plazo es de 15 días» sin saber de qué política.',
     'Recuperación contextual: cada fragmento lleva delante «Política de vacaciones 2026, apartado de solicitudes».',
     'Fragmentos con contexto'],
  ],
  decision: { cab: ['Si…', 'Elige'], filas: [
    ['Los documentos caben en ~200.000 tokens', 'Todo en el prompt o en un proyecto.'],
    ['Son miles de documentos o cambian a diario', 'RAG.'],
    ['El RAG falla en encontrar lo relevante', 'Contexto por fragmento, búsqueda combinada y reordenación.'],
    ['Quieres que «aprenda» tu empresa', 'Contexto y RAG; el ajuste rara vez es la respuesta.'],
  ] },
  alarma: 'en una entrevista, la respuesta «entrenaría un modelo con nuestros datos» suele delatar poca experiencia. Lo que se espera es: «primero contexto, después RAG si hace falta, y lo mediría».',
  errores: [
    ['Montar RAG para 50 documentos.', 'Dárselos en un proyecto.'],
    ['Fragmentos sin contexto.', 'Recuperación contextual.'],
    ['RAG sin evaluar la búsqueda.', 'Preguntas de prueba con respuesta conocida.'],
    ['Proponer ajustar el modelo de entrada.', 'Contexto y RAG primero.'],
  ],
  practica: [
    ['Mide tu base de conocimiento', 'Estima en tokens las políticas o procedimientos de tu área. ¿Caben en un proyecto?', 10],
    ['Explica RAG', 'Escribe en cinco líneas qué es RAG y cuándo no lo usarías.', 5],
  ],
  esencial: {
    resumen: [
      'Embedding: texto convertido en números que miden parecido de significado.',
      'RAG: buscar fragmentos relevantes y añadirlos al prompt.',
      'Hasta ~200.000 tokens: todo en el prompt o en un proyecto, con caché.',
      'Recuperación contextual: añadir contexto a cada fragmento; ajustar el modelo, casi nunca.',
    ],
    tabla: { titulo: 'Escalera de soluciones', cab: ['Paso', 'Solución'], filas: [
      ['1', 'Todo en el prompt / proyecto'], ['2', 'RAG con contexto por fragmento'], ['3', 'Ajustar el modelo (excepcional)'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Decidir cómo dar documentos a la IA', uso: 'Antes de proponer un sistema con documentos de la empresa.',
        texto: 'Tengo [n] documentos de [tema], unas [páginas] páginas en total, que cambian [frecuencia].\nLos usarán [quién] para [qué tipo de preguntas].\nRecomiéndame entre: todo en un proyecto o en el prompt, RAG, o ajustar un modelo.\nJustifica con tamaño, frecuencia de cambio, coste, mantenimiento y cómo mediría la calidad.' },
    ],
  },
  repaso: [
    ['¿Qué es un embedding?', 'Una representación numérica de un texto que permite medir el parecido de significado.'],
    ['¿Qué es RAG?', 'Recuperar los fragmentos relevantes de una base de conocimiento y añadirlos al prompt.'],
    ['¿Cuándo no hace falta RAG según Anthropic?', 'Cuando la base de conocimiento cabe en unos 200.000 tokens: se puede incluir entera en el prompt, con caché.'],
  ],
  masAlla: [
    ['Cifras de la recuperación contextual', 'En el artículo de Anthropic, añadir contexto a los fragmentos redujo los fallos de recuperación un 35 %; combinado con búsqueda por palabras clave, un 49 %; y con reordenación, un 67 %.'],
    ['Prompting frente a otras palancas', 'La guía de ingeniería de prompts de Anthropic recuerda que no todo fallo se arregla con el prompt: a veces la latencia o el coste mejoran más eligiendo otro modelo.'],
  ],
  glosario: [
    ['Embedding', 'Representación numérica del significado de un texto.'],
    ['RAG', 'Generación aumentada por recuperación: buscar y añadir información al prompt.'],
    ['Fragmento (chunk)', 'Trozo de documento que se indexa y recupera.'],
    ['Ajuste fino (fine-tuning)', 'Entrenar más un modelo con datos propios.'],
  ],
  fuentes: [
    ['Claude Docs · Embeddings', 'https://platform.claude.com/docs/en/build-with-claude/embeddings'],
    ['Anthropic · Introducing Contextual Retrieval', 'https://www.anthropic.com/news/contextual-retrieval'],
    ['Claude Docs · Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'],
  ],
};
