// Tema 01.7 · Embeddings y búsqueda por significado: qué es RAG y cuándo no hace falta — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-10).
// Encargo que recorre la lección: un proveedor propone «entrenar un modelo con vuestras 40 políticas de RR. HH.». Conserva todo lo útil de la versión v7
// (embeddings, RAG, recuperación contextual, umbral de 200.000 tokens, ajuste fino, plantilla de decisión) y lo reorganiza en tres escalones.
// Fuentes verificadas el 2026-12-10 (documentación oficial):
// - platform.claude.com/docs/en/build-with-claude/embeddings: «Anthropic does not offer its own embedding model. One embeddings provider with a wide
//   variety of models and capabilities is Voyage AI by MongoDB»; «you should assess a variety of embeddings vendors»; criterios de elección: tamaño y
//   especialización del conjunto de entrenamiento, rendimiento de inferencia y personalización; la guía usa Voyage (modelos voyage-4-large, voyage-4,
//   voyage-4-lite, voyage-finance-2, voyage-law-2, rerankers rerank-3) con la clave en una variable de entorno y se accede con el paquete voyageai o por HTTP;
//   ejemplo de búsqueda: embeber documentos (input_type «document») y la consulta (input_type «query») y quedarse con el más cercano por similitud.
//   Los nombres de modelos cambian: no se fijan en la lección salvo como ejemplo con fecha.
// - anthropic.com/news/contextual-retrieval: «si tu base de conocimiento tiene menos de 200.000 tokens (unas 500 páginas), puedes incluirla entera en el
//   prompt, sin RAG»; prompt caching: latencia más de 2 veces menor y coste hasta un 90 % menor; fallos de recuperación (top 20, 1 menos recall@20): -35 %
//   con embeddings contextuales, -49 % combinados con BM25 contextual, -67 % con reordenación (reranking); pasar los 20 mejores fragmentos rindió más que 5 o
//   10; ajustar tamaño de fragmento y solapamiento a tus datos; evaluar en tu propio caso de uso.
// - support.claude.com/en/articles/9517075-what-are-projects y /11473015-retrieval-augmented-generation-rag-for-projects: cuando el conocimiento de un
//   proyecto se acerca al límite de contexto, Claude activa un modo RAG que amplía la capacidad hasta 10 veces; solo en planes de pago.
// - NO confirmado: disponibilidad actual de ajuste fino de modelos Claude para clientes; la lección dice «según proveedor» y remite a comprobarlo.
window.LECCIONES_V5['01-09'] = {
  id: '01-09', modulo: '01', orden: 7, formato: 7,
  titulo: 'Embeddings y búsqueda por significado: qué es RAG y cuándo no hace falta',
  subtitulo: 'Cómo encuentra un sistema el texto adecuado entre miles de documentos, cómo usa Claude esa búsqueda y por qué muchas veces basta con dárselo todo',
  minutos: 40, minPractica: 30, dominios: ['D1', 'D5'],
  aprender: [
    ['Entender un embedding', 'Un texto convertido en coordenadas de significado: las frases parecidas quedan cerca en un mapa, aunque no compartan palabras.'],
    ['Explicar RAG y dónde lo usa Claude', 'Buscar los trozos relevantes y dárselos al modelo antes de responder; Claude lo hace solo en los proyectos con mucho conocimiento.'],
    ['Decidir entre contexto, proyecto, RAG o ajuste fino', 'Empezar por lo más simple, medir con preguntas de respuesta conocida y subir de complejidad solo si hace falta.'],
  ],

  apertura: {
    encargo: [
      'Un proveedor presenta a la dirección de RR. HH. un «asistente de políticas» para la plantilla. Su propuesta: <strong>«Entrenaremos un modelo con vuestras 40 políticas de RR. HH.»</strong>, con un presupuesto considerable y tres meses de proyecto.',
      'Tu directora te pregunta si tiene sentido. Las 40 políticas suman unas 120 páginas. Al terminar esta lección sabrás responder con criterio, con los términos técnicos para defenderlo ante el proveedor y con un método para medir si el asistente funciona.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué le dirías a tu directora?',
        o: [
          ['Que sí: es la única forma de que el modelo «sepa» las políticas', false, 'No es la única, ni la primera. Hay formas mucho más simples de que Claude use vuestros documentos. Sesiones 2 y 3.'],
          ['Que hace falta un sistema de búsqueda (RAG) sí o sí', false, 'RAG tiene sentido con bases de conocimiento grandes o muy cambiantes; con 120 páginas probablemente sobra. Sesión 3.'],
          ['Que primero probaría a darle las 120 páginas directamente, con citas, y mediría el resultado con preguntas de respuesta conocida', true, '120 páginas caben de sobra en el contexto. Es la solución más simple, barata y fácil de mantener. Y se mide, no se supone. Sesiones 3 y 4.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 10,
      titulo: 'Desde cero: un embedding es una coordenada de significado',
      pregunta: '¿Cómo encuentra un sistema el texto relevante entre miles de documentos, si no usa las mismas palabras?',
      problema: 'Un empleado pregunta «¿cuántos días tengo por paternidad?». La política no usa esa palabra: habla de «permiso por nacimiento y cuidado del menor». Una búsqueda por palabras exactas no la encontraría.',
      idea: [
        'Piensa en un <strong>mapa de una ciudad</strong>. Cada sitio tiene unas coordenadas, y los sitios cercanos en la realidad quedan cerca en el mapa. Ahora imagina un mapa de <strong>significados</strong>: cada frase es un punto, y las frases que quieren decir cosas parecidas quedan juntas («baja por paternidad» y «permiso por nacimiento»), aunque no compartan ni una palabra. Un <strong>embedding</strong> (en español, «incrustación» o vector de significado) es esas coordenadas: una <strong>lista de números</strong> que un modelo calcula para cada texto.',
        'Eso permite la <strong>búsqueda por significado</strong> (<strong>búsqueda semántica</strong>, <em>semantic search</em>): conviertes la pregunta en sus coordenadas y miras qué fragmentos de documentos tienen coordenadas cercanas. La alternativa de siempre es la <strong>búsqueda por palabras exactas</strong> (la del «Ctrl+F»), que solo encuentra lo que está escrito igual. Las dos sirven, para cosas distintas: por significado para dudas en lenguaje natural; por palabras para códigos y nombres exactos («art. 37.3»).',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Dos formas de buscar el mismo texto', items: [
        ['Por palabras exactas (Ctrl+F)', 'Busca «paternidad» y solo encuentra textos que contengan esa palabra. Rápida y precisa para códigos, nombres y cifras. No entiende sinónimos.'],
        ['Por significado (embeddings)', 'Convierte la pregunta en coordenadas y devuelve lo más cercano en el mapa: «permiso por nacimiento». Entiende sinónimos y frases distintas. Puede equivocarse con códigos exactos.'],
      ] },
      porDentro: [
        'Los embeddings los genera un <strong>modelo específico</strong>, distinto del que conversa: no escribe respuestas, solo produce coordenadas. Cada texto se convierte en una lista de cientos o miles de números (las «dimensiones»), imposible de dibujar, pero con la misma idea que un mapa. Para medir la cercanía se usa una cuenta sencilla (la <strong>similitud</strong>, por ejemplo el <strong>coseno</strong>): cuanto más parecidas las listas, más parecido el significado.',
        'Dato importante, de la documentación oficial de Anthropic (consultada el 2026-12-10): <strong>Anthropic no ofrece su propio modelo de embeddings</strong>. Su guía recuerda que hay que evaluar varios proveedores y usa como ejemplo a <strong>Voyage AI</strong>. Para ti, lo importante no es cómo se calculan, sino para qué sirven: <strong>encontrar</strong> el fragmento adecuado, no responder. Crear embeddings tampoco modifica a Claude: solo indexa tu texto.',
      ],
      dilo: {
        termino: 'Búsqueda semántica', en: 'semantic search',
        define: 'Búsqueda por significado en lugar de por palabras exactas, basada en embeddings: listas de números (coordenadas) que sitúan cerca los textos con sentido parecido.',
        equipo: 'El sistema entiende que «paternidad» y «permiso por nacimiento» son lo mismo, aunque no compartan palabras.',
        tecnico: 'Indexamos los fragmentos con embeddings y recuperamos por similitud vectorial, combinada con búsqueda léxica para términos exactos.',
        direccion: 'La plantilla encuentra la política correcta aunque no use el vocabulario oficial.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Para cada consulta, ¿qué búsqueda es la mejor?',
          cajas: ['Por significado (embeddings)', 'Por palabras exactas'],
          items: [
            ['«¿Cuántos días tengo si me nace un hijo?»', 0, 'Es una duda en lenguaje natural: el texto dirá «permiso por nacimiento».'],
            ['«Artículo 37.3 del convenio»', 1, 'Un código exacto: la búsqueda por palabras es más precisa.'],
            ['«¿Puedo trabajar desde otro país unas semanas?»', 0, 'La política hablará de «teletrabajo transfronterizo» o «movilidad temporal».'],
            ['«Formulario RH-204»', 1, 'Un nombre exacto de formulario: se busca tal cual.'],
          ] },
        { tipo: 'elegir', p: '¿Para qué sirve un embedding en un asistente de políticas?',
          o: [
            ['Para que el modelo redacte mejor las respuestas', false, 'Los embeddings no redactan: sirven para encontrar texto.'],
            ['Para entrenar el modelo con las políticas', false, 'Crear embeddings no modifica el modelo conversacional; solo indexa el texto.'],
            ['Para encontrar los fragmentos con significado parecido a la pregunta, aunque no compartan palabras', true, 'Es su función: búsqueda por significado.'],
          ] },
      ],
      llevate: 'Un embedding son coordenadas de significado: textos parecidos, puntos cercanos. Sirve para encontrar, no para responder; y Anthropic no tiene modelo propio de embeddings.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 12,
      recuerda: { h: 'justo', p: 'Según 01.3, ¿es mejor dar a Claude todos los documentos que tengas o solo los necesarios?', r: 'Solo lo necesario: más contexto no es mejor, porque lo irrelevante estorba y cuesta. Eso es justo lo que intenta resolver una búsqueda antes de responder.' },
      titulo: 'RAG: buscar primero, responder después (y dónde lo hace Claude ya)',
      pregunta: '¿Cómo usa Claude los documentos cuando no caben enteros, y cuándo basta con dárselos?',
      problema: 'Imagina que no fueran 40 políticas sino 4.000 documentos (convenios de varios países, actas de diez años, procedimientos de cada planta). No caben en una conversación. ¿Cómo responde Claude sobre ellos?',
      idea: [
        'Un bibliotecario no se lee la biblioteca para contestarte: <strong>busca los tres libros que importan, los abre por la página y te responde con ellos delante</strong>. Eso es <strong>RAG</strong> (<em>retrieval-augmented generation</em>, «generación aumentada por recuperación»): primero se <strong>trocean</strong> los documentos en <strong>fragmentos</strong> (<em>chunks</em>) y se guardan con su embedding (<strong>indexar</strong>); con cada pregunta se <strong>recuperan</strong> los fragmentos más cercanos y se <strong>añaden al prompt</strong>; y Claude <strong>responde</strong> usando solo esos fragmentos, idealmente con cita.',
        'Su punto débil es que un fragmento suelto pierde el contexto: «el plazo es de 15 días», ¿de qué política? Anthropic propone la <strong>recuperación contextual</strong> (<em>contextual retrieval</em>): añadir a cada fragmento una frase corta que lo sitúe («Política de vacaciones 2026, apartado de solicitudes»). Y si todo cabe, no hace falta nada de esto: <strong>se da el documento entero en el contexto</strong>, y es la opción más simple.',
      ],
      visual: { tipo: 'flujo', titulo: 'RAG en cuatro pasos', items: [
        ['Trocear', 'Los documentos, en fragmentos con su procedencia.'],
        ['Indexar', 'Cada fragmento, con su embedding, en un índice.'],
        ['Recuperar', 'Los fragmentos más cercanos a cada pregunta.'],
        ['Responder', 'Claude, solo con esos fragmentos y con citas.'],
      ] },
      porDentro: [
        '<strong>Dónde lo usa ya Claude.</strong> En los <strong>proyectos</strong> de Claude (tema 03.2): mientras el conocimiento cabe en el contexto, Claude lo lee entero; cuando se acerca al límite, según el Centro de ayuda de Anthropic activa <strong>modo RAG</strong> y la capacidad puede ampliarse hasta unas diez veces. Es una función de los planes de pago. No montas tú el índice: subes los archivos y Claude busca. En una aplicación propia sí lo montas tú (con tu propio proveedor de embeddings), pero es un proyecto de ingeniería con su coste y su mantenimiento.',
        '<strong>Cuándo basta con el contexto.</strong> Anthropic lo dice sin rodeos en su artículo de recuperación contextual: si tu base de conocimiento tiene <strong>menos de unos 200.000 tokens (unas 500 páginas)</strong>, puedes incluirla entera en el prompt y no hace falta RAG. Además, la <em>caché de prompts</em> (guardar la parte repetida del prompt) reduce, según el mismo artículo, la latencia más de 2 veces y el coste hasta un 90 %. Los tokens se explicaron en 01.2; el límite de contexto, en 01.1.',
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
        { tipo: 'elegir', p: 'Tienes 40 políticas (unas 120 páginas) y quieres consultarlas con Claude. ¿Qué haces?',
          o: [
            ['Montar un sistema RAG con un proveedor de embeddings', false, 'Es más trabajo del necesario: caben de sobra en el contexto.'],
            ['Subirlas a un proyecto de Claude, o pegarlas en el prompt, y pedir citas', true, 'Es lo más simple y suficiente a este tamaño; si crecieran mucho, el proyecto activaría RAG por sí solo.'],
            ['Pedir a Claude que las memorice para siempre', false, 'Claude no aprende entre conversaciones: lo que no está en el contexto o en un proyecto, no lo tiene.'],
          ] },
      ],
      llevate: 'RAG es el bibliotecario: trocear, indexar, recuperar lo relevante y responder con citas. Claude lo hace solo en los proyectos grandes; hasta unos 200.000 tokens basta con dárselo todo.',
    },
    {
      id: 's3', corto: 'Decidir', minutos: 11,
      recuerda: { h: 'verificar', p: 'Según 01.5, ¿qué haces antes de fiarte de una respuesta de Claude sobre una política concreta?', r: 'Comprobarla contra la fuente: la cita del apartado, y una muestra de casos con respuesta conocida si se va a usar a escala.' },
      titulo: 'Decidir: contexto, proyecto, RAG o ajuste fino, y medirlo con preguntas de respuesta conocida',
      pregunta: '¿Qué solución elijo para nuestros documentos y cómo sé que funciona?',
      problema: 'Volvemos a la propuesta del proveedor: entrenar un modelo con 40 políticas que suman 120 páginas. Antes de gastar, hay que decidir con criterio y demostrar con números.',
      idea: [
        'Hay cuatro formas de que Claude use tus documentos, de más simple a más compleja. <strong>Todo en el prompt</strong> (contexto). <strong>Un proyecto de Claude</strong>, que guarda los archivos y los reutiliza. <strong>RAG propio</strong>, para bases grandes o que cambian a menudo. Y <strong>ajuste fino</strong> (<em>fine-tuning</em>): entrenar más el modelo con datos propios, para casos muy concretos de formato o estilo. La regla: <strong>empieza por la más simple que cabe y sube solo si falla</strong>.',
        'El ajuste fino, para dar conocimiento, tiene un problema de fondo: el contenido queda <strong>mezclado en los parámetros</strong> del modelo, sin cita y sin fecha; cuando cambie la política de vacaciones habría que volver a entrenar. Con el documento en el contexto basta con sustituir el archivo, y cada respuesta lleva su cita. Y para saber qué opción funciona hay una sola vía: <strong>medir con preguntas de respuesta conocida</strong> (un <strong>conjunto de evaluación</strong>, <em>eval</em>): 40 preguntas reales con su respuesta y el apartado correcto. Es un adelanto: el bloque de conocimiento lo desarrollará a fondo.',
      ],
      visual: { tipo: 'tabla', titulo: 'Cuatro formas de que Claude use tus documentos', ancho: 760, cab: ['Opción', 'Cuándo', 'No la uses cuando'], filas: [
        ['Todo en el prompt', 'Pocos documentos, hasta unos 200.000 tokens, uso puntual o desde un programa', 'Los documentos cambian cada día y los usa mucha gente'],
        ['Proyecto de Claude', 'Un equipo consulta el mismo conjunto estable en el chat; planes de pago', 'Necesitas integrarlo en tu propia aplicación o controlar la búsqueda'],
        ['RAG propio', 'Miles de documentos o cambios constantes; quieres controlar fragmentos y citas', 'Caben en el contexto: sería complejidad sin beneficio'],
        ['Ajuste fino', 'Formato o estilo masivo y muy concreto; disponibilidad según proveedor', 'Quieres que «sepa» documentos: no cita y se queda viejo'],
      ] },
      porDentro: [
        'Un RAG falla casi siempre en la <strong>recuperación</strong>, no en la redacción: si no encuentra el fragmento correcto, ni el mejor modelo acierta. En las pruebas de Anthropic (artículo de recuperación contextual, con 20 fragmentos recuperados), añadir contexto a cada fragmento redujo los fallos de recuperación un 35 %; combinado con búsqueda por palabras (<strong>búsqueda híbrida</strong>), un 49 %; y añadiendo una <strong>reordenación</strong> de los resultados (<em>reranking</em>: un segundo modelo ordena lo recuperado por relevancia real), un 67 %. Son resultados de sus datos: por eso se recomienda evaluar en tu propio caso.',
        'Dos métricas sencillas para tu conjunto de preguntas: <strong>acierto de recuperación</strong> (¿está el fragmento correcto entre los recuperados?) y <strong>acierto de respuesta con cita</strong> (¿responde bien y cita el apartado correcto?). Si la primera es baja, arreglas la búsqueda (fragmentos, contexto, búsqueda híbrida, reordenación); si la primera es alta y la segunda baja, arreglas el prompt o el modelo. Medir por separado dice dónde está el fallo.',
      ],
      recorrido: {
        titulo: 'El buscador de políticas de RR. HH., del piloto sencillo a la decisión',
        situacion: 'Datos ficticios: 40 políticas, unas 120 páginas (alrededor de 50.000 tokens), que se actualizan unas 6 veces al año. Se prueba la opción más simple y se mide antes de proponer nada más compleja.',
        pasos: [
          ['Tú', 'Paso 1 · Medir el tamaño',
            'Tamaño: 120 páginas ≈ 120 × 400 tokens = unos 48.000 tokens (estimación; se confirma contando los tokens reales de los archivos).\nLímite de referencia de Anthropic para prescindir de RAG: unos 200.000 tokens (~500 páginas).\nFrecuencia de cambio: 6 veces al año (sustituir un archivo).\nUsuarios: 3.000 empleados, unas 200 consultas al día.\nConclusión provisional: caben con holgura; la opción de partida es contexto completo con caché, no RAG.',
            'Se mide antes de elegir: tamaño, cambios, usuarios y volumen deciden la arquitectura.'],
          ['Tú', 'Paso 2 · El conjunto de evaluación',
            '40 preguntas reales de la plantilla (con la forma en que de verdad preguntan, no con el lenguaje de la política), cada una con:\n- pregunta (ej.: «¿cuántos días tengo si adopto?»)\n- respuesta correcta esperada\n- política y apartado donde está\n- tipo: directa / con sinónimos / de dos políticas a la vez / trampa (no está en ninguna: la respuesta correcta es «no consta»)\nReparto: 20 directas, 10 con sinónimos, 5 de dos políticas, 5 trampa.',
            'Las preguntas «trampa» comprueban que dice «no consta» en lugar de inventar.'],
          ['Tú', 'Paso 3 · Prompt del asistente (contexto completo)',
            'Eres el asistente de políticas de RR. HH. de la empresa. Responde SOLO con los documentos entre <politicas>. No uses conocimiento externo.\n\nREGLAS:\n1. Cada afirmación lleva su cita: [nombre de la política, apartado].\n2. Si la respuesta no está en las políticas, responde exactamente: "No consta en las políticas vigentes; consulta con tu responsable de RR. HH." No supongas.\n3. Si dos políticas se contradicen, muéstralas las dos con su fecha de vigencia y no elijas.\n4. No des asesoramiento legal ni resuelvas casos individuales; explica la norma.\n5. Español claro, máximo 120 palabras, sin jerga.\n\n<politicas>\n[las 40 políticas con su nombre, versión y fecha de vigencia]\n</politicas>\n\nPREGUNTA DEL EMPLEADO: [pregunta]',
            'Límites claros (solo lo documentado), cita obligatoria, «no consta» literal y qué hacer ante contradicciones.'],
          ['Código', 'Paso 4 · Resultados de la prueba (ficticios)',
            'Contexto completo + caché, 40 preguntas:\n- Respuesta correcta con cita correcta: 34/40 (85 %).\n- Directas 20/20; con sinónimos 9/10; de dos políticas 2/5; trampa 3/5 (dos veces inventó una cifra).\nFallos: las 3 de dos políticas fallan al combinar y 2 trampa inventan. Tiempo medio: 4 s. Coste medio por consulta: ver usage (tokens de entrada cacheados).',
            'No se mira solo el total: se mira por tipo de pregunta, que es donde está el fallo.'],
          ['Tú', 'Paso 5 · Corregir antes de complicar',
            'Cambios al prompt, sin tocar la arquitectura:\n- Para preguntas de dos políticas: «Antes de responder, lista las políticas que afectan a la pregunta y combina sus condiciones».\n- Para las trampa: «Si no encuentras la cifra literal en el texto, no la calcules ni la estimes».\nSegunda ronda: 38/40 (95 %). Fallos restantes: 2 preguntas con contradicción real entre dos políticas (un asunto de contenido, no de IA: se corrige la política).',
            'Medir, corregir lo barato (el prompt) y volver a medir. Subir a RAG solo si esto no basta.'],
          ['Persona', 'Paso 6 · La decisión y la respuesta al proveedor',
            'Decisión: contexto completo con caché, sin RAG y sin ajuste fino. Resultado medido: 95 % en 40 preguntas, con cita y «no consta».\nCuándo reconsiderar: si el corpus supera ~150.000 tokens (por añadir convenios de otros países), si empiezan a fallar las preguntas de dos políticas con más documentos, o si hace falta buscar en documentos que cambian a diario.\nRespuesta al proveedor: no entrenar; si quiere aportar valor, que mejore la evaluación o la integración con la intranet.\nRiesgo a gestionar: una persona de RR. HH. revisa las consultas sensibles (despidos, acoso, salud) y no se responden con el asistente.',
            'Se decide con una medición, se dejan por escrito las condiciones que cambiarían la decisión y se acota el riesgo.'],
        ],
        clave: 'Mide tamaño y cambios; prueba lo más simple con un conjunto de 40 preguntas de respuesta conocida (con trampas); corrige el prompt antes de la arquitectura; y escribe qué cambiaría tu decisión.',
      },
      dilo: {
        termino: 'Conjunto de evaluación', en: 'evaluation set, eval',
        define: 'Lista de preguntas reales con su respuesta y su fuente conocidas, usada para medir objetivamente si un sistema funciona y si un cambio lo mejora o lo empeora.',
        equipo: 'Tenemos 40 preguntas reales con la respuesta correcta; probamos el asistente con ellas cada vez que cambiamos algo.',
        tecnico: 'Medimos por separado acierto de recuperación y acierto de respuesta con cita, segmentado por tipo de pregunta, incluyendo casos negativos sin respuesta en el corpus.',
        direccion: 'Podemos demostrar con un 95 % medido en preguntas reales que el asistente funciona, antes de gastar en un proyecto de entrenamiento.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Un colegio quiere un asistente para consultar su normativa interna y el reglamento de convivencia.',
          datos: [
            ['Tamaño', 'Unas 90 páginas en total'],
            ['Cambios', '2 actualizaciones al año'],
            ['Usuarios', '60 docentes, consultas puntuales'],
            ['Presupuesto', 'Muy limitado; nadie con perfil técnico'],
          ],
          o: [
            ['Un RAG propio con proveedor de embeddings y base vectorial', false, 'Cabe de sobra en el contexto; RAG añade coste y mantenimiento que nadie podría asumir.'],
            ['Un proyecto de Claude con la normativa subida, instrucciones de citar y una prueba de unas 30 preguntas', true, 'Cabe, cambia poco, lo usan pocas personas y sin infraestructura: lo más simple, medido.'],
            ['Entrenar un modelo con la normativa', false, 'Sin cita, difícil de actualizar y caro para 90 páginas.'],
          ],
          experto: 'Con 90 páginas no hay problema de tamaño: contexto o proyecto. Lo que sí necesita es una prueba con preguntas reales y una persona que mantenga los documentos al día.' },
        { tipo: 'escenario', p: 'Un departamento de análisis financiero quiere consultar 15 años de informes trimestrales y notas de prensa de 300 empresas.',
          datos: [
            ['Tamaño', 'Más de 60.000 documentos, decenas de millones de tokens'],
            ['Cambios', 'Se añaden informes cada semana'],
            ['Consultas', 'Cifras exactas, nombres de empresas y comparaciones entre periodos'],
            ['Riesgo', 'Una cifra inventada puede mover una decisión de inversión'],
          ],
          o: [
            ['Contexto completo: pegarlo todo', false, 'No cabe, ni siquiera con el mejor contexto: son decenas de millones de tokens.'],
            ['RAG con búsqueda híbrida (por significado y por palabras para cifras y nombres), citas con página y evaluación con preguntas de respuesta conocida', true, 'Gran volumen y cambio constante: RAG. La búsqueda por palabras ayuda con nombres y cifras exactas; y la cita permite verificar.'],
            ['Ajustar un modelo con los informes para que «se los sepa»', false, 'Sin cita, se queda viejo cada semana y puede inventar cifras sin que se note.'],
          ],
          experto: 'RAG, sí, pero para cifras exactas la regla es que el modelo cite y que una persona verifique contra el documento: la búsqueda encuentra, no garantiza.' },
        { tipo: 'auditar', p: 'Auditoría · Diseño de un asistente de políticas propuesto por un proveedor. Hay cuatro fallos.',
          lineas: [
            'Se entrenará un modelo con las 40 políticas (120 páginas) en una sola vez.',
            'No se contempla qué ocurre cuando una política cambie: «se reentrenará si hace falta».',
            'La calidad se juzgará por «una demo con tres preguntas» ante la dirección.',
            'Las respuestas no incluirán la fuente: «el modelo ya sabe de dónde saca la información».',
            'Los embeddings se generarán con un modelo elegido por el proveedor, sin comparar ninguno.',
            'Se registrará cada consulta sin datos personales para revisar los fallos.',
          ],
          fallos: [
            [0, 'Es la opción más cara y menos mantenible para 120 páginas, que caben en el contexto; no se ha probado lo simple.', 'Probar primero contexto completo o un proyecto, medir y escalar solo si no basta.'],
            [1, 'Cada cambio de política exigiría un nuevo entrenamiento y el modelo mezclaría versiones.', 'Documentos en el contexto o en un índice, sustituibles en minutos y con fecha de vigencia.'],
            [2, 'Tres preguntas no miden nada y favorecen lo que sale bien en la demo.', 'Un conjunto de al menos 40 preguntas reales con respuesta y apartado conocidos, incluidas preguntas trampa.'],
            [3, 'Sin cita no se puede verificar; el modelo no «sabe» de dónde saca algo.', 'Citas obligatorias (política y apartado) y «no consta» cuando no esté.'],
          ] },
      ],
      llevate: 'Primero contexto o proyecto, luego RAG si no cabe o cambia mucho, y el ajuste fino casi nunca para conocimiento. Lo que decide es una medición con preguntas de respuesta conocida, por tipo de pregunta.',
    },
  ],

  taller: {
    intro: 'Primero, la respuesta al proveedor. Después, un escenario de otro ámbito y la auditoría de un RAG con fallos en la búsqueda.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe la respuesta a la propuesta del proveedor para que sea la de un arquitecto.',
        original: 'Nos parece bien entrenar el modelo, adelante.',
        modelo: 'Antes de un proyecto de entrenamiento, proponemos un piloto de dos semanas:\n1. Las 40 políticas (unas 120 páginas, por debajo de 200.000 tokens) en un proyecto de Claude con instrucciones de citar el apartado y decir «no consta» cuando no esté.\n2. 40 preguntas reales de la plantilla con su respuesta y su apartado correctos (incluidas 5 trampa), para medir aciertos y citas por tipo de pregunta.\n3. Si no cumple el umbral que fijemos (por ejemplo, 90 %), valoraremos RAG; el entrenamiento solo si las dos opciones anteriores no bastan, y lo justificaremos con los datos.',
        mira: [
          'Mide el tamaño de los documentos y lo compara con el límite.',
          'Propone la solución más simple primero.',
          'Define cómo se medirá (preguntas con respuesta conocida, umbral y casos trampa).',
          'Deja RAG y el ajuste como pasos siguientes condicionados.',
        ] },
      { tipo: 'escenario', p: 'Escenario · Educación y datos. Una academia de formación quiere un asistente que responda a los alumnos sobre el contenido de sus 80 cursos.',
        datos: [
          ['Tamaño', 'Unos 80 cursos, 6.000 páginas en total (más de 2 millones de tokens)'],
          ['Cambios', 'Se actualizan cursos cada mes'],
          ['Consultas', '«¿Dónde se explica la regresión lineal?», «¿Qué curso me conviene si vengo de Excel?»'],
          ['Requisito', 'Cada respuesta debe indicar el curso y la lección donde está'],
        ],
        o: [
          ['Todo en el prompt, con caché, porque es lo más simple', false, 'Aquí no cabe: son más de 2 millones de tokens, diez veces el límite de referencia.'],
          ['RAG: fragmentos por lección con su curso y título como contexto, búsqueda por significado, y una evaluación con preguntas reales', true, 'Corpus grande y cambiante, con necesidad de citar curso y lección: RAG con contexto por fragmento.'],
          ['Ajuste fino con los textos de los cursos', false, 'Sin cita de la lección y desactualizado en cuanto cambie un curso.'],
        ],
        experto: 'Aquí sí hace falta RAG, y lo importante es el contexto por fragmento: «Curso de Estadística, lección 4, regresión lineal». Sin él, un fragmento suelto no dice a qué curso pertenece.' },
      { tipo: 'auditar', p: 'Auditoría · Un RAG de políticas que falla. Hay cuatro fallos en su diseño y su evaluación.',
        lineas: [
          'Los documentos se parten cada 2.000 caracteres, sin respetar apartados, y sin indicar de qué política viene cada trozo.',
          'Solo se usa búsqueda por significado; los códigos de formulario («RH-204») rara vez se encuentran.',
          'Se pasan al modelo los 2 fragmentos más cercanos, sin comprobar cuántos hacen falta.',
          'La calidad se evalúa preguntando «¿qué tal está la respuesta?» a un compañero.',
          'El prompt exige citar la política y el apartado, y responder «no consta» si no están en los fragmentos.',
        ],
        fallos: [
          [0, 'Un fragmento sin su procedencia pierde el contexto («el plazo es de 15 días», ¿de qué política?), y partir a ciegas rompe apartados.', 'Trocear por apartados con solapamiento y añadir a cada fragmento política, versión y apartado (recuperación contextual).'],
          [1, 'La búsqueda por significado falla con identificadores exactos.', 'Búsqueda híbrida: significado más palabras exactas.'],
          [2, 'Pocos fragmentos aumentan el riesgo de que falte el correcto; el artículo de Anthropic encontró mejor resultado con 20 que con 5 o 10.', 'Probar cuántos fragmentos pasar y reordenar los resultados antes de dárselos al modelo.'],
          [3, 'Una opinión no mide ni compara versiones.', 'Conjunto de preguntas con respuesta y fragmento conocidos, midiendo recuperación y respuesta por separado.'],
        ] },
    ],
  },

  practica: [
    ['Mide tu base de conocimiento', 'Estima en tokens las políticas o procedimientos de tu área (unas 400 tokens por página es una aproximación). ¿Caben en un proyecto? ¿Cuánto cambian?', 10],
    ['Prueba la búsqueda por significado', 'En un proyecto de Claude, sube 3 documentos tuyos y haz 5 preguntas con sinónimos y sin las palabras del texto. Anota cuáles acierta con cita y cuáles no.', 15],
    ['Opcional: escribe 10 preguntas de evaluación', 'Con respuesta esperada y apartado, incluida una trampa que no esté en ningún documento. Será la semilla de tu conjunto de evaluación.', 15],
  ],
  entregable: {
    titulo: 'La recomendación técnica para un asistente de documentos',
    enunciado: 'Elige un conjunto de documentos de tu área (políticas, procedimientos, convenios, informes) y escribe la recomendación técnica para un asistente que responda sobre ellos: solución, justificación con cifras y plan de medición con preguntas de respuesta conocida. Como si respondieras a la propuesta de un proveedor.',
    entrega: [
      'El inventario: cuántos documentos, cuántas páginas, estimación en tokens y con qué frecuencia cambian.',
      'La solución recomendada (contexto, proyecto, RAG o ajuste) y por qué no las otras, con las condiciones que cambiarían tu decisión.',
      'Cómo se mediría: al menos 10 preguntas de prueba con respuesta y fuente conocidas (una trampa) y el umbral de calidad.',
    ],
    rubrica: [
      ['Dimensionado', 'Sin cifras de tamaño ni de cambio.', 'Estima tokens y frecuencia de cambio.', 'Y los compara con el umbral de unos 200.000 tokens.'],
      ['Decisión', 'Propone ajustar el modelo o RAG sin justificar.', 'Elige la solución más simple que encaja.', 'Y explica qué cambiaría su decisión (tamaño, cambios, tipo de consulta).'],
      ['Medición', 'No dice cómo sabrá si funciona.', 'Preguntas de prueba con respuesta conocida.', 'Y mide por separado recuperación y respuesta con cita, con casos trampa y umbral.'],
    ],
    revisar: 'Actúa como arquitecto de IA que revisa la propuesta de un compañero. Evalúa mi recomendación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<recomendacion>\n[pega aquí el inventario, la solución y el plan de medición]\n</recomendacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué objeción me haría un proveedor y cómo respondería.',
  },

  errores: [
    ['Montar RAG para 50 documentos.', 'Dárselos en un proyecto o en el prompt: caben.'],
    ['Fragmentos sin contexto.', 'Recuperación contextual: cada fragmento con su procedencia.'],
    ['RAG sin evaluar la búsqueda.', 'Preguntas de prueba con respuesta y fuente conocidas, midiendo recuperación y respuesta por separado.'],
    ['Proponer ajustar el modelo de entrada para dar conocimiento.', 'Contexto y RAG primero: citan y se actualizan.'],
  ],
  clave: {
    frases: [
      { cuando: 'Te proponen entrenar un modelo con tus documentos', frase: '¿Cuánto ocupan? Si caben en el contexto, probamos primero eso y lo medimos.', evita: '«Adelante, entrenemos el modelo».' },
      { cuando: 'Alguien dice que necesita RAG', frase: '¿Cuántos documentos, cuánto cambian y cómo mediremos si encuentra lo correcto?', evita: '«Lleva RAG porque es lo que se usa».' },
      { cuando: 'Pides respuestas sobre documentos', frase: 'Responde solo con el texto, cita política y apartado, y di «no consta» si no está.', evita: '«Responde sobre las políticas» sin más.' },
      { cuando: 'Presentas un asistente a dirección', frase: 'Acierta 38 de 40 preguntas reales, con cita y con casos trampa.', evita: '«Lo hemos probado y va bien».' },
    ],
    ejemplos: [
      ['«Propongo montar un RAG con embeddings para las políticas.»', '«Las políticas ocupan unos 50.000 tokens: las pongo en un proyecto con citas, mido con 40 preguntas y solo paso a RAG si bajo del 90 %.»', 'Decide por tamaño y medición, no por moda.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Tu base de conocimiento ocupa unos 80.000 tokens y cambia 3 veces al año. ¿Qué eliges de entrada?',
        o: [['RAG propio con base vectorial', false, 'Es más de lo necesario: cabe en el contexto.'], ['Contexto completo o proyecto, con preguntas de prueba', true, 'Cabe, cambia poco: lo más simple, medido.'], ['Ajuste fino del modelo', false, 'Sin cita y difícil de actualizar.']] },
      { tipo: 'detectar', p: '¿Qué línea del diseño de un RAG es un fallo?',
        lineas: ['Cada fragmento lleva su política y su apartado.', 'Se evalúa con 40 preguntas de respuesta conocida.', 'Los fragmentos se parten cada 2.000 caracteres, sin saber de qué documento vienen.', 'Si no está en los fragmentos, responde «no consta».'],
        fallo: 2, porque: 'Un fragmento sin procedencia pierde el contexto y a veces no se sabe de qué política habla.', arreglo: 'Trocear por apartados y añadir a cada fragmento una frase que lo sitúe (recuperación contextual).' },
    ],
  },
  chuleta: {
    titulo: 'Documentos con IA: contexto, RAG o ajuste fino',
    puntos: [
      'Embedding = coordenadas de significado: busca por parecido, no por palabras. Sirve para encontrar, no para responder.',
      'Hasta unos 200.000 tokens (~500 páginas): todo en el prompt o en un proyecto. RAG si no cabe o cambia mucho. Ajuste fino, casi nunca para conocimiento.',
      'Mide con preguntas de respuesta conocida (con trampas): recuperación y respuesta con cita, por separado.',
    ],
    plantilla: 'Decidir cómo dar documentos a la IA',
  },
  entrevista: [
    ['Explícame qué es un embedding a alguien que no es técnico.',
     'Es convertir un texto en coordenadas de significado, como situar frases en un mapa donde las parecidas quedan cerca, aunque no compartan palabras. Sirve para buscar por significado («permiso por nacimiento» al preguntar por paternidad). No responde: encuentra. Y Anthropic no ofrece modelo propio de embeddings, así que se usa un proveedor externo.',
     'Que sepas explicarlo sin jerga y con una analogía, y que conozcas el dato de que Anthropic no tiene embeddings propios.'],
    ['Un proveedor propone entrenar un modelo con nuestras 120 páginas de políticas. ¿Qué haces?',
     'Mido el tamaño (unos 50.000 tokens, bajo el umbral de unos 200.000 que cita Anthropic para prescindir de RAG), pruebo contexto completo o un proyecto con citas y lo evalúo con 40 preguntas reales de respuesta conocida, incluidas trampas. Si no llega al umbral, valoro RAG; el ajuste fino casi nunca, porque no cita y exige reentrenar con cada cambio.',
     'Criterio de arquitecto: lo más simple primero, medición objetiva y justificación de cada paso.'],
    ['¿Cómo evalúas un sistema RAG?',
     'Con un conjunto de preguntas reales con respuesta y fragmento correctos, incluidas preguntas sin respuesta. Mido por separado el acierto de recuperación y el acierto de respuesta con cita, y segmento por tipo de pregunta. Si falla la recuperación, mejoro fragmentos, contexto por fragmento, búsqueda híbrida o reordenación; si no, el prompt o el modelo.',
     'Que no te fíes de una demo y sepas localizar el fallo.'],
    ['¿Cuándo no usarías RAG?',
     'Cuando los documentos caben en el contexto (unos 200.000 tokens), cambian poco y los usa un grupo reducido: contexto o proyecto, con caché. RAG añade fragmentación, un proveedor de embeddings, un índice y evaluación, con riesgos propios de recuperación.',
     'Madurez para no complicar innecesariamente.'],
  ],
  esencial: {
    resumen: [
      'Embedding: texto convertido en coordenadas de significado; textos parecidos quedan cerca. Sirve para encontrar, no para responder.',
      'Búsqueda por significado frente a por palabras exactas: se complementan (híbrida). Anthropic no ofrece modelo de embeddings propio; usa Voyage AI como ejemplo y recomienda comparar proveedores.',
      'RAG: trocear, indexar, recuperar los fragmentos relevantes y responder con ellos, con contexto por fragmento. Claude lo activa solo en proyectos grandes (planes de pago).',
      'Hasta unos 200.000 tokens (~500 páginas): todo en el prompt o en un proyecto, con caché (Anthropic).',
      'Se decide midiendo: preguntas de respuesta conocida (con trampas), recuperación y respuesta con cita por separado. Ajuste fino, casi nunca para conocimiento.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Elige'], filas: [
      ['Los documentos caben en unos 200.000 tokens y cambian poco', 'Todo en el prompt o en un proyecto, con citas y evaluación.'],
      ['Son miles de documentos o cambian a diario', 'RAG con contexto por fragmento y búsqueda híbrida.'],
      ['El RAG falla en encontrar lo relevante', 'Contexto por fragmento, búsqueda combinada y reordenación.'],
      ['Los códigos y nombres exactos no se encuentran', 'Añadir búsqueda por palabras a la de significado.'],
      ['Quieres que «aprenda» tu empresa', 'Contexto y RAG; el ajuste rara vez es la respuesta.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Decidir cómo dar documentos a la IA', uso: 'Antes de proponer un sistema con documentos de la empresa.',
        texto: 'Tengo [n] documentos de [tema], unas [páginas] páginas en total (unos [tokens] tokens estimados), que cambian [frecuencia].\nLos usarán [quién] para [qué tipo de preguntas], unas [consultas] al día.\nRecomiéndame entre: todo en el prompt, un proyecto de Claude, RAG propio o ajustar un modelo.\nJustifica con tamaño, frecuencia de cambio, coste, mantenimiento y riesgo.\nDime qué cambiaría tu recomendación y propón cómo mediría la calidad con preguntas de respuesta conocida.\nSi falta un dato para decidir, pregúntamelo antes.' },
      { tipo: 'Plantilla', secundaria: true, donde: 'sistema', nombre: 'Prompt de asistente documental con citas', uso: 'Para un proyecto o prompt de sistema que responde solo con tus documentos.',
        texto: 'Eres el asistente de [área] de [empresa]. Responde SOLO con los documentos entre <documentos>. No uses conocimiento externo.\n\nREGLAS:\n1. Cada afirmación lleva su cita: [documento, apartado].\n2. Si la respuesta no está, responde exactamente: "No consta en los documentos; consulta con [persona o área]." No supongas ni calcules cifras que no estén literales.\n3. Si dos documentos se contradicen, muestra los dos con su fecha de vigencia y no elijas.\n4. No resuelvas casos individuales ni des asesoramiento legal.\n5. Español claro, máximo [n] palabras.\n\n<documentos>\n[documentos con nombre, versión y fecha]\n</documentos>\n\nPREGUNTA: [pregunta]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Conjunto de evaluación de un asistente documental', uso: 'Para medir si un asistente de documentos funciona antes y después de cada cambio.',
        texto: 'Pregunta | Respuesta esperada | Documento y apartado | Tipo (directa / sinónimos / dos documentos / trampa) | ¿Recuperó el fragmento correcto? | ¿Respuesta correcta con cita correcta?\n\nMínimo 40 filas con la forma real de preguntar de los usuarios.\nIncluye al menos 5 trampas (no están en ningún documento; la respuesta correcta es "no consta").\nMide por separado: acierto de recuperación y acierto de respuesta con cita, por tipo de pregunta.\nUmbral acordado antes de probar: [por ejemplo 90 %].' },
    ],
  },
  repaso: [
    ['¿Qué es un embedding?', 'Una representación numérica de un texto (sus coordenadas de significado) que permite medir el parecido: textos con sentido parecido quedan cerca.'],
    ['¿Qué es RAG?', 'Recuperar los fragmentos relevantes de una base de conocimiento y añadirlos al prompt antes de que el modelo responda.'],
    ['¿Ofrece Anthropic su propio modelo de embeddings?', 'No: su documentación lo dice y usa Voyage AI como ejemplo, recomendando evaluar varios proveedores.'],
    ['¿Cuándo no hace falta RAG según Anthropic?', 'Cuando la base de conocimiento cabe en unos 200.000 tokens (unas 500 páginas): se puede incluir entera en el prompt, con caché.'],
    ['¿Cómo se mide la calidad de un asistente documental?', 'Con preguntas reales de respuesta y fuente conocidas (con trampas), midiendo por separado la recuperación y la respuesta con cita.'],
  ],
  masAlla: [
    ['Caché de instrucciones', 'Si das las mismas 120 páginas en cada pregunta, la caché de prompts reduce, según Anthropic, hasta un 90 % el coste y más de 2 veces la latencia de lo repetido. Es lo que hace viable «dárselo todo».'],
    ['Reordenación (reranking)', 'Un segundo modelo ordena por relevancia real los fragmentos recuperados. En las pruebas de Anthropic, combinado con contexto y búsqueda híbrida, redujo un 67 % los fallos de recuperación. Se evalúa siempre con tus datos.'],
    ['Elegir un proveedor de embeddings', 'La documentación de Anthropic sugiere comparar proveedores por tamaño y especialización de los datos de entrenamiento, rendimiento de inferencia y posibilidad de personalización (por ejemplo, modelos especializados en finanzas o derecho). Antes de enviar datos de la empresa a un proveedor, consulta con TI y Protección de datos.'],
    ['RAG en productos que ya usas', 'Muchos productos de empresa (buscadores internos, asistentes de intranet) ya hacen RAG por dentro. Saber cómo funciona te permite preguntar al proveedor cómo trocea, cómo recupera y cómo lo evalúa.'],
  ],
  glosario: [
    ['Embedding', 'Representación numérica (coordenadas) del significado de un texto.'],
    ['Búsqueda semántica', 'Búsqueda por significado basada en embeddings, en lugar de por palabras exactas.'],
    ['RAG', 'Generación aumentada por recuperación: buscar y añadir información al prompt antes de responder.'],
    ['Fragmento (chunk)', 'Trozo de documento que se indexa y recupera.'],
    ['Recuperación contextual', 'Añadir a cada fragmento una frase que lo sitúe dentro de su documento.'],
    ['Búsqueda híbrida', 'Combinar búsqueda por significado y por palabras exactas.'],
    ['Reordenación (reranking)', 'Reordenar los fragmentos recuperados por relevancia real antes de dárselos al modelo.'],
    ['Conjunto de evaluación (eval)', 'Preguntas con respuesta y fuente conocidas para medir la calidad de un sistema.'],
    ['Ajuste fino (fine-tuning)', 'Entrenar más un modelo con datos propios; rara vez es la forma de dar conocimiento documental.'],
  ],
  fuentes: [
    ['Claude Docs · Embeddings', 'https://platform.claude.com/docs/en/build-with-claude/embeddings'],
    ['Anthropic · Introducing Contextual Retrieval', 'https://www.anthropic.com/news/contextual-retrieval'],
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · RAG for projects', 'https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects'],
  ],
};
