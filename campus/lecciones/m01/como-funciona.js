// Lección 01.1 · Cómo funciona un modelo de lenguaje — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: una cifra de rotación dada con total seguridad… sin haber visto los datos.
// Fuentes: Anthropic «Tracing the thoughts of a large language model» (planifica por adelantado, p. ej. la rima;
// por defecto tiende a no responder si no sabe y ese freno se inhibe con entidades que «le suenan») y
// Claude Docs «Reduce hallucinations» (permitir «no lo sé», apoyarse en citas literales, verificar con citas).
window.LECCIONES_V5['01-01'] = {
  id: '01-01', modulo: '01', orden: 1, formato: 7,
  titulo: 'Cómo funciona un modelo de lenguaje',
  subtitulo: 'Lo justo de lo que pasa por dentro para saber cuándo fiarte y cómo pedir mejor',
  minutos: 28, minPractica: 30, dominios: ['D3', 'D5'],
  aprender: [
    ['Explicar cómo genera texto un modelo', 'Por trozos llamados tokens, eligiendo continuaciones probables, y a veces planificando por adelantado.'],
    ['Distinguir de dónde sale lo que sabe', 'Del entrenamiento (hasta una fecha), de lo que le das en la conversación y de sus herramientas.'],
    ['Reducir las invenciones', 'Permitirle decir «no lo sé», apoyarlo en citas y verificar lo importante.'],
  ],

  apertura: {
    encargo: [
      'Martes, 11:30. En plena reunión, el director de Operaciones pregunta: «¿Cuánta rotación tenemos en Logística?». Abres Claude en el móvil y escribes la pregunta tal cual.',
      'La respuesta llega en segundos y suena impecable: <strong>«La rotación de Logística se sitúa en torno al 14 %, por encima de la media del sector»</strong>. Pero Claude no ha visto ningún dato de tu empresa. ¿De dónde ha salido ese 14 %?',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué ha pasado?',
        o: [
          ['Claude ha consultado las bases de datos de la empresa', false, 'No tiene acceso a tus datos salvo que se los des o se conecte a ellos de forma explícita.'],
          ['Ha generado una cifra plausible para ese tipo de pregunta, sin base en tus datos', true, 'Un modelo de lenguaje produce la continuación más probable. Sin tus datos, «plausible» es lo mejor que puede ofrecer. Lo verás en las sesiones 1 y 3.'],
          ['Ha buscado la cifra en internet', false, 'Solo busca si la búsqueda está activada, y aun así no encontraría la rotación interna de tu empresa.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Palabra a palabra', minutos: 9,
      titulo: 'Un modelo de lenguaje escribe continuando el texto',
      pregunta: '¿Qué hace exactamente Claude cuando responde?',
      problema: 'Para entender de dónde sale el 14 %, hay que entender qué hace Claude cuando le escribes. No busca la respuesta en ningún archivo: la escribe.',
      idea: [
        'Un modelo de lenguaje como Claude se entrena con enormes cantidades de texto y aprende sus propias estrategias para continuarlo. Cuando le escribes, genera la respuesta <strong>trozo a trozo</strong>. Esos trozos se llaman <strong>tokens</strong> (palabras o partes de palabra). En cada paso elige una continuación probable teniendo en cuenta todo lo anterior: tu mensaje, la conversación y lo que ya lleva escrito.',
        'No es un simple autocompletado. La investigación de interpretabilidad de Anthropic muestra que a veces <strong>planifica por adelantado</strong>. Por ejemplo, al escribir un verso con rima, elige antes la palabra con la que rimará y construye la línea para llegar a ella. Pero el mecanismo de base sigue siendo generar texto, no consultar una tabla de datos.',
      ],
      porDentro: [
        'De ahí sale la primera consecuencia práctica. Ante «¿cuánta rotación tenemos en Logística?», el texto más probable es una cifra razonable para la logística en general, con un tono seguro, porque así suelen ser las respuestas a ese tipo de preguntas. El modelo no tiene un indicador interno que distinga «esto lo sé» de «esto suena bien» con la fiabilidad que necesitarías en un comité.',
        'La segunda consecuencia: lo que le das cambia lo que genera. Si en el mensaje hay una exportación y una definición de rotación, la continuación más probable pasa a ser un cálculo sobre esos datos. Pedir bien (módulo 02) no es cortesía: es cambiar las probabilidades a tu favor.',
      ],
      dilo: {
        termino: 'Modelo de lenguaje', en: 'large language model, LLM',
        define: 'Sistema entrenado con grandes cantidades de texto que genera respuestas prediciendo, token a token, la continuación más probable según el contexto que recibe.',
        equipo: 'Claude no busca las respuestas en una base de datos: las escribe. Por eso sabe mucho en general, pero no nuestras cifras.',
        tecnico: 'Es un modelo generativo que predice el siguiente token condicionado al contexto; puede planificar a varios tokens vista, pero no recupera datos salvo que se los demos o use herramientas.',
        direccion: 'La IA redacta y razona muy bien, pero no sustituye a nuestras fuentes de datos: las cifras salen de nuestros sistemas, no de ella.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Cuál de estas frases describe mejor lo que hace Claude al responder?',
          o: [
            ['Busca la respuesta en una base de conocimiento y la copia', false, 'No hay una base de respuestas: genera el texto en cada ocasión.'],
            ['Genera la respuesta por tokens, eligiendo continuaciones probables según todo lo anterior, y a veces planifica por adelantado', true, 'Es la descripción precisa: generación condicionada al contexto, con cierta planificación.'],
            ['Autocompleta palabra a palabra sin ninguna planificación', false, 'La investigación de Anthropic muestra que a veces planifica, como al elegir antes la rima de un verso.'],
          ] },
      ],
      llevate: 'Claude no consulta tus datos: escribe la continuación más probable. Lo que le das cambia lo que genera.',
    },
    {
      id: 's2', corto: 'Qué sabe', minutos: 9,
      titulo: 'Tres fuentes: entrenamiento, conversación y herramientas',
      pregunta: '¿Qué sabe Claude de mi trabajo y qué no?',
      problema: 'Claude sabe qué es la rotación de personal, cómo se suele calcular y qué factores la explican. Pero no sabe cuántas bajas hubo en Logística en octubre ni cómo define la rotación tu comité.',
      idea: [
        'Lo que Claude puede usar para responder sale de tres fuentes. Del <strong>entrenamiento</strong>: lenguaje, conocimiento general y capacidad de razonar, aprendidos hasta una <strong>fecha de corte</strong>. De la <strong>conversación</strong>: lo que le escribes o adjuntas. Y de sus <strong>herramientas</strong>, si están activadas: búsqueda web, lectura de archivos, cálculos con código o conectores con otros servicios.',
        'Tu empresa casi nunca está en la primera fuente. La definición de rotación de tu comité, la exportación del sistema de RR. HH. o la política de teletrabajo vigente solo existen para Claude si las pones en la conversación o si una herramienta se las trae.',
      ],
      visual: { tipo: 'tabla', titulo: 'De dónde sale cada respuesta', ancho: 600, cab: ['Fuente', 'Qué aporta', 'Límite'], filas: [
        ['Entrenamiento', 'Lenguaje, conocimiento general, razonamiento', 'Hasta su fecha de corte; no conoce tu empresa'],
        ['Tu conversación', 'Tus datos, definiciones y ejemplos', 'Solo lo que le das y cabe'],
        ['Herramientas', 'Búsqueda, archivos, cálculos, conectores', 'Solo si están activadas'],
      ] },
      porDentro: [
        'Al conocimiento que el modelo trae del entrenamiento se le llama <strong>conocimiento paramétrico</strong>: está codificado en sus parámetros, mezclado y sin referencia a la fuente. Al que le das en la conversación, <strong>contexto</strong>. La diferencia práctica es enorme: lo que está en el contexto se puede citar y comprobar; lo paramétrico, no.',
        'Por eso la estrategia profesional es <strong>llevar al contexto lo que importa</strong>: adjuntar el documento en lugar de preguntar por él, pegar la definición en lugar de suponer que la conoce, y activar la búsqueda (o dar la fuente) para todo lo reciente.',
      ],
      dilo: {
        termino: 'Conocimiento paramétrico frente a contexto', en: 'parametric knowledge vs. context',
        define: 'Lo que el modelo aprendió en el entrenamiento (en sus parámetros, sin fuente ni fecha posterior al corte) frente a lo que recibe en la conversación (citable y comprobable).',
        equipo: 'Lo general lo sabe; lo nuestro, solo si se lo damos. Siempre que sea importante, se lo adjuntamos.',
        tecnico: 'Llevamos al contexto los datos y las definiciones de la empresa para que la respuesta se apoye en material citable y no en conocimiento paramétrico.',
        direccion: 'Para que la IA hable de nuestra empresa con rigor, hay que darle nuestros documentos y datos: si no, responde con generalidades.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿De dónde tendría que salir la respuesta a cada pregunta?',
          cajas: ['Entrenamiento', 'Tu conversación', 'Herramientas'],
          items: [
            ['¿Qué diferencia hay entre rotación voluntaria e involuntaria?', 0, 'Conocimiento general del oficio.'],
            ['¿Cuántas bajas hubo en Logística en octubre?', 1, 'Solo está en tu exportación: hay que dársela.'],
            ['¿Qué ha cambiado este mes en la normativa de registro horario?', 2, 'Es reciente: búsqueda web o la fuente oficial.'],
            ['¿Cumple nuestra política de teletrabajo el convenio?', 1, 'Hay que adjuntar los dos documentos.'],
          ] },
      ],
      llevate: 'Lo general lo trae del entrenamiento; lo de tu empresa, solo si se lo das; lo reciente, con búsqueda o con la fuente.',
    },
    {
      id: 's3', corto: 'Por qué inventa', minutos: 8,
      titulo: 'Por qué a veces inventa, y cómo evitarlo',
      pregunta: '¿Cómo consigo que diga «no lo sé» en lugar de rellenar?',
      problema: 'El 14 % no era una mentira: era una alucinación. Claude produjo algo plausible donde no tenía información. Y lo hizo con el mismo tono seguro con el que acierta.',
      idea: [
        'Una <strong>alucinación</strong> es una respuesta plausible pero sin base real. No es un fallo raro: es la consecuencia natural de un sistema que genera la continuación más probable. Cuando no sabe, lo más probable sigue siendo algo que suene bien.',
        'Tres instrucciones la reducen mucho, según la guía de Anthropic: <strong>permitir el «no lo sé»</strong> («si no está en los datos, dilo; no lo supongas»), <strong>pedir que se apoye en citas literales</strong> de tus documentos y <strong>verificar</strong> lo importante contra la fuente. Y una regla de actitud: el tono seguro no es una prueba.',
      ],
      porDentro: [
        'La investigación de Anthropic sobre cómo «piensa» Claude encontró algo revelador. Por defecto, el modelo tiende a <strong>no responder</strong> cuando no sabe algo. Pero si una entidad le resulta familiar (un nombre que le «suena»), ese freno se desactiva, aunque no tenga el dato concreto. Entonces aparece una respuesta plausible sin base. Por eso los nombres poco conocidos, las cifras concretas y los datos internos son terreno de riesgo.',
        'Pedir citas funciona porque cambia la tarea: en lugar de «responde», es «encuentra en el texto y copia». Si no hay cita que lo respalde, el punto se cae. Es una forma de <strong>anclar</strong> la respuesta a una fuente que tú puedes revisar.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['¿Cuál es la rotación de Logística este año?',
         'Con esta exportación del sistema de RR. HH. (adjunta) y la definición rotación = bajas voluntarias / plantilla media, calcula la rotación de Logística de enero a octubre.\nSi falta algún dato, dime cuál; no lo supongas.',
         'le das los datos y la definición (contexto), y le permites decir qué falta en lugar de rellenar.'],
      ] },
      dilo: {
        termino: 'Anclaje en fuentes', en: 'grounding',
        define: 'Hacer que cada afirmación del modelo se apoye en una fuente concreta que se le ha dado (con cita), y que diga explícitamente cuándo la fuente no lo cubre.',
        equipo: 'Si es importante, le pedimos que cite de dónde sale cada dato y que diga «no consta» si no lo encuentra.',
        tecnico: 'Reducimos las alucinaciones anclando la respuesta en citas literales del material, permitiendo la abstención y verificando contra la fuente.',
        direccion: 'Cada dato que da la IA en nuestros informes viene con su fuente; si no hay fuente, no hay dato.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Esta petición sobre la política de teletrabajo deja abierta la puerta a que Claude invente. ¿Qué línea lo provoca?',
          lineas: [
            'Resume la política de teletrabajo adjunta en cinco puntos.',
            'Cada punto debe ir con la cita literal en la que se basa.',
            'Si algún punto que te pido no aparece, complétalo con lo habitual en otras empresas.',
            'Escribe para mandos intermedios, en tono claro.',
          ],
          fallo: 2,
          porque: '«Lo habitual en otras empresas» pide expresamente contenido sin base en el documento: es invitar a la alucinación, y quedará mezclado con lo que sí está en la política.',
          arreglo: '«Si algo no aparece en la política, escribe "no consta"».' },
      ],
      llevate: 'Una respuesta bien escrita no es una respuesta correcta. Permite el «no lo sé», pide citas y verifica lo importante.',
    },
  ],

  taller: {
    intro: 'Primero, una pregunta para arreglar. Después, con tus propias preguntas.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta pregunta para que la respuesta se apoye en tus datos y no invente.',
        original: '¿Cuántos días de absentismo tuvimos en Producción el trimestre pasado?',
        modelo: 'Te adjunto la exportación de ausencias del sistema de RR. HH. del tercer trimestre de 2026, seudonimizada (id_empleado, departamento, tipo_ausencia, días).\nCalcula el total de días de ausencia de Producción, sin contar vacaciones ni permisos retribuidos.\nDime cuántas filas has leído y cuántas son de Producción.\nSi falta algún dato para responder, dime cuál; no lo supongas.',
        mira: [
          'Le da los datos (contexto), no le pregunta por algo que no tiene.',
          'Define qué cuenta y qué no.',
          'Pide una comprobación (filas leídas).',
          'Le permite decir qué falta en lugar de suponer.',
        ] },
    ],
  },

  practica: [
    ['Detecta lo que no sabe', 'Escribe tres preguntas de tu trabajo y marca qué parte depende de información que Claude no tiene.', 5],
    ['Reescribe con contexto', 'Reescribe una de ellas dándole los datos, la definición y el permiso para decir «no lo sé». Compara respuestas.', 10],
    ['Pide citas', 'Pásale un documento interno ficticio y pide un resumen con cita por punto. Comprueba dos citas.', 5],
  ],
  entregable: {
    titulo: 'Tres preguntas de tu trabajo, a prueba de invenciones',
    enunciado: 'Elige tres preguntas reales que harías a Claude sobre tu trabajo (una cifra, un documento interno y algo reciente). Para cada una, identifica de qué fuente debe salir la respuesta y reescríbela para que se apoye en esa fuente. Pruébalas con datos ficticios y comprueba dos citas.',
    entrega: [
      'Las tres preguntas originales y la fuente de la que debe salir cada respuesta.',
      'Las tres preguntas reescritas.',
      'El resultado de comprobar dos citas o una cifra contra la fuente.',
    ],
    rubrica: [
      ['Fuente', 'No distingue qué sabe Claude y qué no.', 'Identifica la fuente correcta de cada respuesta.', 'Y explica el riesgo concreto si se respondiera desde el entrenamiento.'],
      ['Contexto', 'Pregunta sin dar datos ni definiciones.', 'Da los datos, la definición y el periodo.', 'Y pide una comprobación (filas, citas) dentro de la petición.'],
      ['Abstención', 'No permite el «no lo sé».', 'Permite decir qué falta, sin suponer.', 'Y pide citas literales para cada afirmación sobre documentos.'],
    ],
    revisar: 'Actúa como un revisor escéptico que busca dónde podría inventar un modelo de lenguaje. Evalúa mis preguntas con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<preguntas>\n[pega aquí las preguntas originales, sus fuentes, las reescritas y tu comprobación]\n</preguntas>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime cuál de mis preguntas sigue teniendo más riesgo de alucinación y por qué.',
  },

  errores: [
    ['Suponer que conoce tus datos o tus definiciones.', 'Dárselos en la petición.'],
    ['Preguntar por hechos recientes sin fuente.', 'Búsqueda web activada o el documento adjunto.'],
    ['Fiarse del tono seguro.', 'Comprobar cifras y datos concretos contra la fuente.'],
    ['No dejarle decir «no lo sé».', 'Escribirlo explícitamente en la petición.'],
  ],
  esencial: {
    resumen: [
      'Genera la respuesta por tokens, eligiendo continuaciones probables; a veces planifica por adelantado.',
      'Sabe lo general hasta su fecha de corte; lo de tu empresa, solo si se lo das; lo reciente, con búsqueda o fuente.',
      'Puede rellenar con algo plausible (alucinación): permite el «no lo sé», pide citas y verifica.',
      'El tono seguro no es prueba de nada.',
    ],
    tabla: { titulo: 'Si la pregunta…', cab: ['Si la pregunta…', 'Haz esto'], filas: [
      ['Es de conocimiento general', 'Pregunta directamente.'],
      ['Depende de datos de tu empresa', 'Dale los datos y las definiciones.'],
      ['Es sobre algo reciente', 'Activa la búsqueda web o dale la fuente.'],
      ['Pide una cifra o un dato concreto', 'Pide la fuente y compruébalo.'],
      ['Se basa en un documento largo', 'Pide citas literales para cada afirmación.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Pregunta con contexto y permiso para no saber', uso: 'Cualquier pregunta sobre datos de tu trabajo.',
        texto: 'Contexto: [qué datos te doy y de dónde salen].\nDefiniciones: [indicador] = [fórmula].\nPregunta: [qué quiero saber, periodo y perímetro].\nSi algún dato no está en lo que te doy, dime cuál falta; no lo supongas.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Resumen con citas', uso: 'Para documentos largos (políticas, convenios, actas).',
        texto: 'Resume el documento entre <documento></documento> en [n] puntos.\nCada punto debe ir con la cita literal en la que se basa.\nSi no encuentras una cita que lo respalde, quita el punto.\nSi algo que pregunto no aparece, escribe «no consta».\n<documento>\n[texto]\n</documento>' },
    ],
  },
  repaso: [
    ['¿Cómo genera Claude una respuesta?', 'Por tokens, eligiendo continuaciones probables según todo lo anterior; a veces planifica por adelantado.'],
    ['¿Por qué no conoce la definición de rotación de tu comité?', 'Porque no estaba en su entrenamiento: solo la sabe si se la das en la conversación.'],
    ['¿Qué es una alucinación y por qué ocurre?', 'Una respuesta plausible sin base real; ocurre porque el modelo genera lo más probable incluso cuando no tiene la información.'],
    ['¿Qué tres instrucciones reducen las invenciones?', 'Permitir el «no lo sé», pedir citas literales y verificar contra la fuente.'],
  ],
  masAlla: [
    ['Ni sus creadores lo entienden del todo', 'Anthropic reconoce que todavía no entiende cómo hacen los modelos la mayor parte de lo que hacen; por eso investiga su interpretabilidad. Para ti, la conclusión práctica es la misma: verificar lo que importa.'],
    ['El transformer y el entrenamiento', 'Si quieres ver más a fondo la arquitectura que hay debajo (el transformer y la atención) y cómo se entrena un modelo, tienes las lecciones opcionales 01.A1 y 01.A2.'],
    ['Cuando los documentos no caben', 'Si el material es demasiado grande para la conversación, un sistema puede buscar los fragmentos relevantes y dárselos al modelo. Es lo que se llama RAG, y lo verás en la lección 01.7.'],
  ],
  glosario: [
    ['Modelo de lenguaje', 'Sistema entrenado con mucho texto que genera texto prediciendo la continuación más probable.'],
    ['Token', 'Trozo de texto (palabra o parte de palabra) con el que trabaja el modelo.'],
    ['Fecha de corte', 'Límite temporal de lo que el modelo aprendió en su entrenamiento.'],
    ['Conocimiento paramétrico', 'Lo que el modelo aprendió en el entrenamiento, sin fuente citable.'],
    ['Alucinación', 'Respuesta plausible pero sin base real.'],
    ['Anclaje en fuentes', 'Apoyar cada afirmación en una fuente dada, con cita, y abstenerse si no la hay.'],
  ],
  fuentes: [
    ['Anthropic · Tracing the thoughts of a large language model', 'https://www.anthropic.com/research/tracing-thoughts-language-model'],
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
  ],
};
