// Lección 01.1 · Cómo funciona un modelo de lenguaje (formato v5: solo datos)
// Fuentes: Anthropic «Tracing the thoughts of a large language model» y guía «Reduce hallucinations» (verificadas el 2026-11-25).
window.LECCIONES_V5['01-01'] = {
  id: '01-01', modulo: '01', orden: 1,
  titulo: 'Cómo funciona un modelo de lenguaje',
  subtitulo: 'Lo justo de lo que pasa por dentro para saber cuándo fiarte y cómo pedir mejor',
  minutos: 15, minPractica: 20, dominios: ['D3', 'D5'],
  aprender: [
    ['Entender el mecanismo básico', 'El modelo escribe palabra a palabra, eligiendo la continuación más probable según lo que aprendió.'],
    ['Saber de dónde sale lo que sabe', 'De su entrenamiento (hasta una fecha) y de lo que le das en la conversación.'],
    ['Entender por qué a veces inventa', 'Y qué hacer para que diga «no lo sé» en lugar de rellenar.'],
  ],
  idea: {
    texto: [
      'Un modelo de lenguaje como Claude se entrena con enormes cantidades de texto y aprende sus propias estrategias para continuarlo. Cuando le escribes, genera la respuesta <strong>palabra a palabra</strong> (en realidad, por trozos llamados tokens), eligiendo cada vez una continuación probable según todo lo anterior. Las investigaciones de Anthropic muestran que, aun así, a veces <strong>planifica por adelantado</strong>: no es un simple autocompletado.',
      'De ahí salen dos consecuencias prácticas. Primera: <strong>sabe lo que aprendió hasta su fecha de corte</strong> y lo que tú le pongas delante; no conoce tu exportación de People Connect ni la definición de rotación de tu comité si no se la das. Segunda: como está hecho para continuar el texto, a veces <strong>rellena con algo plausible</strong> cuando no sabe. Eso es una alucinación, y se reduce pidiéndole que pueda decir «no lo sé» y que se apoye en citas de tus documentos.',
    ],
    visual: { tipo: 'tabla', titulo: 'De dónde sale cada respuesta', ancho: 600, cab: ['Fuente', 'Qué aporta', 'Límite'], filas: [
      ['Entrenamiento', 'Lenguaje, conocimiento general, razonamiento', 'Hasta su fecha de corte; no conoce tu empresa'],
      ['Tu conversación', 'Tus datos, definiciones y ejemplos', 'Solo lo que cabe y le das'],
      ['Herramientas', 'Búsqueda, archivos, cálculos', 'Solo si están activadas'],
    ] },
  },
  pasos: [
    ['Pregúntate qué necesita saber', 'Lo general lo sabe; lo de tu empresa (definiciones, áreas, periodos), no.'],
    ['Dáselo en la petición', 'Pega la definición, adjunta el archivo o describe la estructura de la exportación.'],
    ['Permite el «no lo sé»', 'Escribe: «si no está en los datos, dilo; no lo supongas».'],
    ['Pide que se apoye en el texto', 'Para documentos: que cite el fragmento en el que basa cada afirmación.'],
    ['Comprueba lo importante', 'Cifras y datos concretos se verifican contra la fuente (lección 01.5).'],
  ],
  regla: 'Claude sabe mucho en general y <strong>nada de tu empresa que no le des</strong>; y si no sabe, puede rellenar: déjale decir «no lo sé».',
  antesDespues: [
    ['«¿Cuál es la rotación de Logística este año?»',
     '«Con esta exportación de People Connect (adjunta) y la definición rotación = bajas voluntarias / plantilla media, calcula la rotación de Logística de enero a octubre. Si falta algún dato, dime cuál; no lo supongas».',
     'Darle los datos y permitirle no saber'],
    ['«Resume la política de teletrabajo».',
     '«Resume la política adjunta. Cada punto del resumen debe ir con la cita literal en la que se basa; si algo no aparece, escribe "no consta"».',
     'Apoyarse en citas reduce lo inventado'],
  ],
  decision: { cab: ['Si la pregunta…', 'Haz esto'], filas: [
    ['Es de conocimiento general', 'Pregunta directamente.'],
    ['Depende de datos de tu empresa', 'Dale los datos y las definiciones.'],
    ['Es sobre algo reciente', 'Activa la búsqueda web o dale la fuente.'],
    ['Pide una cifra o un dato concreto', 'Pide la fuente y compruébalo.'],
    ['Se basa en un documento largo', 'Pide citas literales para cada afirmación.'],
  ] },
  alarma: 'una respuesta bien escrita no es una respuesta correcta. El modelo escribe con la misma seguridad cuando acierta y cuando rellena; la confianza del tono no es una prueba.',
  errores: [
    ['Suponer que conoce tus datos o tus definiciones.', 'Dárselos en la petición.'],
    ['Preguntar por hechos recientes sin fuente.', 'Búsqueda web o documento adjunto.'],
    ['Fiarse del tono seguro.', 'Comprobar cifras y datos concretos.'],
    ['No dejarle decir «no lo sé».', 'Escribirlo explícitamente en la petición.'],
  ],
  practica: [
    ['Detecta lo que no sabe', 'Escribe tres preguntas de tu trabajo y marca qué parte depende de información que Claude no tiene.', 5],
    ['Reescribe con contexto', 'Reescribe una de ellas dándole los datos, la definición y el permiso para decir «no lo sé». Compara respuestas.', 10],
    ['Pide citas', 'Pásale un documento interno ficticio y pide un resumen con cita por punto. Comprueba dos citas.', 5],
  ],
  esencial: {
    resumen: [
      'Genera la respuesta palabra a palabra (tokens), con estrategias aprendidas en el entrenamiento.',
      'Sabe lo general hasta su fecha de corte; lo de tu empresa, solo si se lo das.',
      'Puede rellenar con algo plausible: permite el «no lo sé» y pide citas.',
      'El tono seguro no es prueba: verifica lo importante.',
    ],
    tabla: { titulo: 'Qué sabe Claude', cab: ['Tipo de información', '¿La tiene?'], filas: [
      ['Conocimiento general', 'Sí, hasta su fecha de corte'], ['Datos y definiciones de tu empresa', 'Solo si se los das'], ['Hechos recientes', 'Con búsqueda web o fuente'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Pregunta con contexto y permiso para no saber', uso: 'Cualquier pregunta sobre datos de tu trabajo.',
        texto: 'Contexto: [qué datos te doy y de dónde salen].\nDefiniciones: [indicador] = [fórmula].\nPregunta: [qué quiero saber, periodo y perímetro].\nSi algún dato no está en lo que te doy, dime cuál falta; no lo supongas.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Resumen con citas', uso: 'Para documentos largos (políticas, convenios, actas).',
        texto: 'Resume el documento entre <documento></documento> en [n] puntos.\nCada punto debe ir con la cita literal en la que se basa.\nSi no encuentras una cita que lo respalde, quita el punto.\nSi algo que pregunto no aparece, escribe «no consta».\n<documento>\n[texto]\n</documento>' },
    ],
  },
  repaso: [
    ['¿Cómo genera Claude una respuesta?', 'Palabra a palabra (por tokens), eligiendo continuaciones según lo aprendido; a veces planifica por adelantado.'],
    ['¿Por qué no conoce la definición de rotación de tu comité?', 'Porque no estaba en su entrenamiento: solo la sabe si se la das.'],
    ['¿Qué dos instrucciones reducen las invenciones?', 'Permitirle decir «no lo sé» y pedirle que se apoye en citas literales.'],
  ],
  masAlla: [
    ['Por qué inventa', 'Según la investigación de Anthropic, el entrenamiento premia producir siempre una continuación. Claude tiende por defecto a no responder cuando no sabe, pero si algo le «suena», ese freno puede desactivarse y aparece una respuesta plausible sin base. Por eso los nombres y datos poco conocidos son terreno de riesgo.'],
    ['Nadie lo entiende del todo', 'Anthropic reconoce que ni sus creadores comprenden por completo cómo el modelo llega a cada respuesta; por eso investiga su «interpretabilidad». Para ti, la conclusión práctica es la misma: verificar lo que importa.'],
  ],
  glosario: [
    ['Modelo de lenguaje', 'Sistema entrenado con mucho texto que genera texto continuando lo que recibe.'],
    ['Token', 'Trozo de texto (palabra o parte de palabra) con el que trabaja el modelo.'],
    ['Alucinación', 'Respuesta plausible pero sin base real.'],
    ['Fecha de corte', 'Límite temporal de lo que el modelo aprendió en su entrenamiento.'],
  ],
  fuentes: [
    ['Anthropic · Tracing the thoughts of a large language model', 'https://www.anthropic.com/research/tracing-thoughts-language-model'],
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
  ],
};
