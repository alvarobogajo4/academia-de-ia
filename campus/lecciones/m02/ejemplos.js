// Lección 02.4 · Ejemplos, rol y razonamiento — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: lanzar el programa de mentoring (comunicados con el tono de la casa y elección de proveedor).
// Fuentes: Anthropic «Prompting best practices» (ejemplos relevantes, variados y entre etiquetas, de 3 a 5; dar un rol;
// pedir a Claude que evalúe o genere ejemplos; dejar pensar antes de responder) y documentación de Claude sobre el
// razonamiento extendido y el esfuerzo. Separar hechos de interpretación es práctica de análisis, no una norma de Anthropic.
window.LECCIONES_V5['02-03'] = {
  id: '02-03', modulo: '02', orden: 2, formato: 7,
  titulo: 'Ejemplos, rol y razonamiento',
  subtitulo: 'Tres palancas para guiar el resultado cuando las instrucciones no bastan, y cómo saber cuál usar',
  minutos: 30, minPractica: 30, dominios: ['D3'],
  aprender: [
    ['Guiar la forma con ejemplos', 'Que Claude imite el tono y la estructura sin copiar el contenido.'],
    ['Orientar el enfoque con un rol', 'Una frase con puesto, público y criterio, no un adorno.'],
    ['Ordenar la lógica con razonamiento', 'Hechos antes que conclusiones, y el esfuerzo ajustado a la dificultad.'],
  ],

  apertura: {
    encargo: [
      'Talento lanza en enero un <strong>programa de mentoring</strong> para mandos nuevos. Te encargan dos cosas. La primera, los mensajes de bienvenida a los 24 mentorizados, que deben sonar como los comunicados de la casa. La segunda, una recomendación entre los dos proveedores que han presentado propuesta.',
      'Las instrucciones ya las sabes escribir. Pero los primeros mensajes suenan a plantilla genérica, y la comparación de proveedores es un resumen de cada uno, sin criterio. Hacen falta otras palancas.',
    ],
    preguntas: [
      { tipo: 'elegir', p: 'Los mensajes de bienvenida no suenan como los de tu empresa. ¿Qué harías?',
        o: [
          ['Describir mejor el tono: «cálido, cercano, profesional, con energía»', false, 'Esos adjetivos significan cosas distintas para cada persona. Es difícil describir un tono con palabras.'],
          ['Pegar dos o tres comunicados reales de la casa y pedir que imite su tono', true, 'El tono se enseña mejor que se describe. Es la primera palanca de la lección: los ejemplos.'],
          ['Decirle que es el mejor redactor de comunicación interna del mundo', false, 'Un superlativo no le da ninguna información sobre cómo escribís vosotros.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Ejemplos', minutos: 10,
      recuerda: { h: 'fuente',
        p: "Quieres que suene como los textos de tu casa. Según el hábito de 01.1, ¿qué le das: una descripción del estilo o textos reales?",
        r: "Textos reales. Describir el estilo («cálido y cercano») deja que Claude lo imagine; darle la fuente le enseña cómo es de verdad. Esta sesión convierte esa idea en ejemplos bien elegidos." },
      titulo: 'Las instrucciones describen; los ejemplos enseñan',
      pregunta: '¿Cómo consigo que suene como nosotros?',
      problema: 'Pides «mensajes cálidos y cercanos» y salen correctos, pero con frases que nunca usaríais: «nos complace darte la bienvenida a esta apasionante aventura».',
      idea: [
        'Hay cosas que no se describen bien con palabras: un tono, una estructura, un nivel de detalle. Para eso están los <strong>ejemplos</strong>. La guía de Anthropic los señala como una de las formas más fiables de orientar el formato, el tono y la estructura, y recomienda de tres a cinco.',
        'Tres condiciones para que funcionen. Que sean <strong>relevantes</strong> (del mismo tipo de texto), que sean <strong>variados</strong> (distintos entre sí, para que no copie uno) y que estén <strong>separados</strong> del resto, por ejemplo entre etiquetas &lt;ejemplo&gt;. Y una instrucción que diga qué imitar: «el tono y la extensión, no el contenido».',
      ],
      porDentro: [
        'A esto se le llama <em>few-shot</em> o <em>multishot prompting</em>: el modelo infiere el patrón a partir de unos pocos casos. Lo que aprende es lo que los ejemplos tienen <strong>en común</strong>. Si solo hay un ejemplo, todo es «común», incluidos el contenido y las frases concretas, y tenderá a copiarlo. Con tres variados (uno de Operaciones, otro de Finanzas y otro de Comercial), lo común es el tono y la estructura, que es justo lo que quieres.',
        'La guía también sugiere un atajo: pedirle a Claude que evalúe si tus ejemplos son relevantes y variados, o que genere más a partir de los tuyos. Revisa siempre que no introduzca patrones que no quieres.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Escribe los mensajes de bienvenida al programa de mentoring con un tono cálido.',
         'Escribe el mensaje de bienvenida al programa de mentoring para cada mentorizado de la lista adjunta.\nImita el tono y la extensión de estos comunicados de la casa, no su contenido:\n<ejemplos>\n<ejemplo>[comunicado real 1, de Operaciones]</ejemplo>\n<ejemplo>[comunicado real 2, de Finanzas]</ejemplo>\n<ejemplo>[comunicado real 3, de Comercial]</ejemplo>\n</ejemplos>',
         'el tono ya no se describe: se enseña con tres comunicados variados, separados con etiquetas y con la instrucción de qué imitar y qué no.'],
      ] },
      dilo: {
        termino: 'Aprendizaje con pocos ejemplos', en: 'few-shot prompting',
        define: 'Incluir en la petición unos pocos casos del resultado esperado para que el modelo infiera el patrón (tono, estructura, nivel de detalle) en lugar de describirlo.',
        equipo: 'Si no sabes describir cómo lo quieres, enséñale dos o tres ejemplos buenos y dile qué copiar.',
        tecnico: 'Usamos de tres a cinco ejemplos variados, delimitados con etiquetas, e indicamos qué rasgos generalizar para evitar que copie el contenido.',
        direccion: 'Con un banco de ejemplos propios, todo lo que genera la IA suena a nuestra empresa, no a una plantilla.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Claude copia casi literalmente el único comunicado que le diste. ¿Cuál es el mejor arreglo?',
          o: [
            ['Quitar el ejemplo y describir el tono', false, 'Vuelves al problema inicial: el tono descrito es ambiguo.'],
            ['Dar dos o tres ejemplos variados y decir qué imitar (el tono, no el contenido)', true, 'Con varios ejemplos distintos, lo común es el tono; y la instrucción deja claro qué copiar.'],
            ['Pedirle que sea más creativo', false, '«Creativo» no dice qué conservar del ejemplo ni qué cambiar.'],
          ] },
      ],
      llevate: 'Instrucción para el qué, ejemplo para el cómo: de tres a cinco ejemplos variados, entre etiquetas y diciendo qué imitar.',
    },
    {
      id: 's2', corto: 'Rol', minutos: 8,
      titulo: 'Un rol útil dice qué hace y para quién, no cuánto sabe',
      pregunta: '¿Cómo consigo una respuesta con criterio y no genérica?',
      problema: 'Pides comparar las dos propuestas de proveedor y Claude hace un resumen equilibrado de cada una. Todo es cierto, pero nadie diría con qué quedarse.',
      idea: [
        'El <strong>rol</strong> le dice a Claude desde qué puesto responde, para quién y con qué criterio. No es un adorno: cambia qué considera importante. Un responsable de formación que revisa propuestas antes de aprobar presupuesto se fija en el coste por participante, en cómo se medirá el impacto y en el riesgo de que el proveedor no cumpla. Un resumen neutro no se fija en nada.',
        'Un rol útil cabe en una frase con tres datos: <strong>puesto</strong>, <strong>público</strong> y <strong>criterio</strong>. Sin superlativos: «el mejor experto del mundo con 30 años de experiencia» no le aporta ninguna información.',
      ],
      porDentro: [
        'La guía de Anthropic recomienda asignar un rol, incluso de una sola frase, para centrar el comportamiento y el tono. Funciona porque activa un marco de referencia: qué preguntas hace ese profesional, qué vocabulario usa y qué considera un riesgo.',
        'El criterio es la parte que más rinde. «Tu criterio principal es que el programa se pueda medir» convierte una comparación neutra en una evaluación con prioridades. Si el rol va a usarse siempre igual (por ejemplo, en todos tus análisis de formación), su sitio son las instrucciones del proyecto, no cada mensaje.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Eres el mejor experto mundial en formación con 30 años de experiencia. Compara estas propuestas.',
         'Actúas como responsable de formación que revisa propuestas antes de aprobar presupuesto. Tu criterio principal es que el impacto del programa se pueda medir a los seis meses.\nCompara las dos propuestas adjuntas para el programa de mentoring.',
         'el rol dice qué hace (revisar antes de aprobar presupuesto), para qué y con qué criterio (impacto medible), sin superlativos.'],
      ] },
      dilo: {
        termino: 'Asignación de rol', en: 'role prompting',
        define: 'Indicar al modelo desde qué puesto, para qué público y con qué criterio responde, para centrar el enfoque, el vocabulario y las prioridades.',
        equipo: 'Dile a Claude qué papel tiene: «responsable de formación que decide presupuesto», no «experto».',
        tecnico: 'Definimos el rol con puesto, audiencia y criterio de decisión; los superlativos no aportan información y el rol estable va en las instrucciones del sistema.',
        direccion: 'Le damos a la IA el papel y el criterio de la empresa, para que sus análisis respondan a nuestras prioridades.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Vas a preparar una conversación difícil con un mando cuyo equipo tiene mucha rotación. ¿Qué rol es más útil?',
          o: [
            ['«Eres el mejor experto mundial en RR. HH.»', false, 'No dice qué hace, para quién ni con qué criterio.'],
            ['«Actúas como HR Business Partner que prepara una conversación difícil con un mando, para que entienda el impacto de su estilo en el equipo.»', true, 'Puesto, situación y criterio: el enfoque queda definido.'],
            ['«Eres una IA muy inteligente y empática.»', false, 'Adjetivos sin información sobre el encargo.'],
          ] },
      ],
      llevate: 'Rol en una frase: puesto, público y criterio. Si se repite siempre, va a las instrucciones del proyecto.',
    },
    {
      id: 's3', corto: 'Razonamiento', minutos: 8,
      recuerda: { h: 'verificar',
        p: "Claude mezcla lo que dice el documento con opiniones suyas. ¿Qué técnica de 01.5 te permite separar una cosa de la otra?",
        r: "Pedir una cita literal del documento para cada afirmación y permitir el «no consta»: lo que no tenga cita es una valoración suya, y así se ve." },
      titulo: 'Hechos primero, conclusión después',
      pregunta: '¿Cómo consigo una recomendación que pueda defender?',
      problema: 'Con el rol, Claude ya recomienda el proveedor B. Pero mezcla datos de la propuesta con valoraciones propias («su metodología es más moderna») y no puedes distinguir qué está en el documento y qué es opinión.',
      idea: [
        'Cuando la tarea es un análisis o una decisión, pide un orden: primero los <strong>hechos</strong> (lo que dice el material, con referencia), después la <strong>interpretación</strong> (marcada como tal) y al final la <strong>recomendación</strong> con su motivo principal. Así puedes revisar cada capa por separado.',
        'Además, en tareas difíciles puedes darle a Claude más margen para razonar antes de responder: el <strong>razonamiento extendido</strong> o un <strong>esfuerzo</strong> más alto, según dónde lo uses. En tareas sencillas (reformular, dar formato), bájalo: responde antes y consume menos.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Qué palanca usar según lo que falla', items: [
        ['Ejemplos', 'Falla la forma: tono, estructura o extensión.', 'De tres a cinco variados, y qué imitar'],
        ['Rol', 'Falla el enfoque: respuesta genérica, sin criterio.', 'Puesto, público y criterio'],
        ['Razonamiento', 'Falla la lógica: concluye sin justificar o salta pasos.', 'Hechos, interpretación y recomendación'],
      ] },
      porDentro: [
        'Un modelo genera el texto en orden. Si escribe la conclusión primero, todo lo que viene después tiende a justificarla. Si escribe primero los hechos, la conclusión se construye sobre ellos. Por eso «hechos antes que conclusiones» no es solo una cuestión de presentación: cambia el resultado.',
        'Las palancas no se suman. Usar las tres a la vez para todo alarga la petición sin mejorarla. La guía de Anthropic, además, sugiere que con los modelos que razonan suele funcionar mejor una instrucción general («piensa a fondo antes de recomendar») que un guion rígido de pasos.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['¿Cuál de los dos proveedores es mejor?',
         'Actúas como responsable de formación que revisa propuestas antes de aprobar presupuesto.\nAnaliza las dos propuestas adjuntas en este orden:\n1. Hechos: coste por participante, duración, formato y cómo miden el impacto, citando la página.\n2. Interpretación: tu valoración, marcada como tal.\n3. Recomendación: A, B o ninguna, con el motivo principal.\nSi falta información para decidir, dilo en lugar de suponerla.',
         'rol con criterio y tres capas separadas: puedes comprobar los hechos en las propuestas y discutir la interpretación antes de aceptar la recomendación.'],
      ] },
      dilo: {
        termino: 'Cadena de razonamiento', en: 'chain of thought',
        define: 'Pedir al modelo que desarrolle los pasos de un análisis antes de concluir. Mejora la lógica en tareas complejas y deja visible en qué se apoya la conclusión.',
        equipo: 'Pídele primero los datos, luego su opinión y al final la recomendación: así ves en qué se basa.',
        tecnico: 'Forzamos el orden hechos → interpretación → decisión para que la conclusión se condicione a la evidencia, y ajustamos el razonamiento extendido a la dificultad.',
        direccion: 'Cada recomendación viene con los datos en los que se apoya, separados de la opinión: se puede auditar antes de decidir.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cuatro problemas del programa de mentoring. ¿Qué palanca usas en cada uno?',
          cajas: ['Ejemplos', 'Rol', 'Razonamiento', 'Bajar el esfuerzo'],
          items: [
            ['El plan de sesiones tiene la estructura de otra empresa, no la vuestra.', 0, 'La estructura se enseña con ejemplos propios.'],
            ['La comparación de proveedores no prioriza nada.', 1, 'Falta desde dónde y con qué criterio se compara.'],
            ['Recomienda el proveedor B, pero no ves en qué datos se apoya.', 2, 'Hechos primero, conclusión después.'],
            ['Tarda mucho en pasar a mayúsculas los nombres de una lista.', 3, 'Tarea sencilla: menos razonamiento, más rapidez.'],
          ] },
      ],
      llevate: 'En análisis y decisiones: hechos, interpretación y recomendación, por ese orden. Y el esfuerzo, según la dificultad.',
    },
  ],

  taller: {
    intro: 'Primero, un rol para arreglar. Después, tus casos reales.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición con un rol útil y el orden hechos, interpretación y recomendación.',
        original: 'Eres un experto en formación. Dime si este plan de formación está bien.',
        modelo: 'Actúas como responsable de formación que revisa planes antes de aprobar presupuesto. Tu criterio principal es que el plan cubra a los colectivos con más rotación.\nRevisa el plan adjunto:\n1. Hechos: coste, horas y colectivos cubiertos, con la página de donde sale cada dato.\n2. Valoración, marcada como tal.\n3. Decisión: aprobar, aprobar con cambios o rechazar, con el motivo principal.',
        mira: [
          'El rol tiene puesto, situación y criterio, sin superlativos.',
          'Separa hechos y valoración.',
          'Los hechos llevan referencia al documento.',
          'Termina con una decisión entre opciones cerradas.',
        ] },
    ],
  },

  practica: [
    ['Crea tu banco de ejemplos', 'Reúne tres ejemplos buenos de un documento que repites (ofertas, comunicados, informes), anonimízalos y guárdalos para reutilizarlos.', 10],
    ['Prueba con y sin rol', 'Haz la misma petición dos veces, sin rol y con un rol de una frase. Compara qué cambia en el enfoque.', 5],
    ['Separa hechos e interpretación', 'Pide un análisis de un documento tuyo con hechos y valoración separados. Comprueba que los hechos están en el documento.', 5],
  ],
  entregable: {
    titulo: 'Tu banco de ejemplos y tu rol de trabajo',
    enunciado: 'Prepara un recurso reutilizable para un tipo de documento que produces a menudo (comunicados, ofertas, informes): tres ejemplos anonimizados, el rol que usarías y una petición que los combine. Revísalo con el prompt de abajo.',
    entrega: [
      'Tres ejemplos anonimizados y por qué los has elegido (en qué se diferencian).',
      'El rol en una frase, con puesto, público y criterio.',
      'Una petición que use ejemplos y rol, con la instrucción de qué imitar.',
    ],
    rubrica: [
      ['Ejemplos', 'Uno solo, o tres casi iguales.', 'Tres, variados y separados con etiquetas.', 'Y explica qué rasgo común debe imitar y cuál no.'],
      ['Rol', 'Superlativos o adjetivos.', 'Puesto, público y criterio.', 'Y decide si el rol va en la petición o en las instrucciones del proyecto.'],
      ['Datos', 'Ejemplos con datos reales de personas.', 'Ejemplos anonimizados.', 'Y sin rasgos que permitan identificar a nadie (cargo único, área pequeña).'],
    ],
    revisar: 'Actúa como experto en redactar peticiones para IA. Evalúa mi banco de ejemplos y mi rol con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<recurso>\n[pega aquí los ejemplos, el rol y la petición]\n</recurso>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué patrón no deseado podría copiar Claude de mis ejemplos.',
  },

  errores: [
    ['Dar un solo ejemplo.', 'De tres a cinco, distintos entre sí, y decir qué imitar.'],
    ['Rol de adorno («el mejor experto del mundo»).', 'Puesto, público y criterio en una frase.'],
    ['Pedir la conclusión sin los hechos.', 'Hechos con referencia, interpretación marcada y recomendación al final.'],
    ['Usar las tres palancas para todo.', 'Diagnostica qué falla (forma, enfoque o lógica) y usa la que toca.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Quieres un tono o una estructura concretos",
        "frase": "«Te paso tres ejemplos en &lt;ejemplos&gt;. Imita el tono y la estructura, no el contenido.»",
        "evita": "Que copie los ejemplos o ignore el estilo."
      },
      {
        "cuando": "La respuesta sale genérica",
        "frase": "«Eres [puesto], escribes para [público] y priorizas [criterio].»",
        "evita": "Roles de adorno como «el mejor experto del mundo»."
      },
      {
        "cuando": "Pides un análisis o una decisión",
        "frase": "«Primero los hechos con su fuente, después tu interpretación y al final la recomendación.»",
        "evita": "Conclusiones sin justificar."
      },
      {
        "cuando": "Das ejemplos",
        "frase": "De tres a cinco, distintos entre sí.",
        "evita": "Que tome un solo ejemplo como plantilla."
      },
      {
        "cuando": "No sabes qué palanca usar",
        "frase": "Forma: ejemplos. Enfoque: rol. Lógica: razonamiento.",
        "evita": "Usar las tres para todo."
      }
    ],
    "ejemplos": [
      [
        "Eres el mejor experto del mundo en comunicación. Escribe el anuncio.",
        "Eres responsable de comunicación interna y escribes para mandos intermedios con poco tiempo: prioriza qué cambia para ellos y qué tienen que hacer.",
        "puesto, público y criterio en una frase."
      ],
      [
        "¿Deberíamos abrir una segunda oficina?",
        "Con los datos adjuntos: 1) los hechos con su fuente; 2) tu interpretación, marcada como tal; 3) una recomendación y qué la haría cambiar.",
        "los hechos van antes que las conclusiones."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "El contenido es bueno, pero el tono no es el vuestro. ¿Qué palanca usas?",
        "o": [
          [
            "Un rol",
            false,
            "El rol cambia el enfoque más que la forma."
          ],
          [
            "Ejemplos variados y qué imitar",
            true,
            "La forma se enseña con ejemplos."
          ],
          [
            "Más razonamiento",
            false,
            "El razonamiento ordena la lógica, no el tono."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Claude copia casi literalmente tus ejemplos. ¿Qué haces?",
        "o": [
          [
            "Quitar los ejemplos",
            false,
            "Perderías la forma que buscabas."
          ],
          [
            "Ejemplos más variados y «el tono, no el contenido»",
            true,
            "Variedad y decir qué imitar."
          ],
          [
            "Dejar un solo ejemplo",
            false,
            "Con uno solo lo copiará todavía más."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea no aporta nada al resultado. ¿Cuál?",
        "lineas": [
          "Eres el mejor analista del mundo.",
          "Escribes para el comité de dirección.",
          "Prioriza el impacto en costes.",
          "Primero los hechos, después la recomendación."
        ],
        "fallo": 0,
        "porque": "El superlativo no le dice qué hacer ni para quién.",
        "arreglo": "«Eres analista financiero y escribes para el comité de dirección.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Ejemplos, rol y razonamiento",
    "puntos": [
      "Ejemplos para la forma, rol para el enfoque, razonamiento para la lógica.",
      "De tres a cinco ejemplos variados, entre etiquetas, diciendo qué imitar.",
      "En análisis: hechos, interpretación y recomendación, por ese orden."
    ],
    "plantilla": "Petición con ejemplos"
  },
  esencial: {
    resumen: [
      'Ejemplos para la forma, rol para el enfoque, razonamiento para la lógica.',
      'De tres a cinco ejemplos relevantes y variados, entre etiquetas, diciendo qué imitar.',
      'Rol en una frase: puesto, público y criterio; sin superlativos.',
      'En análisis, hechos antes que conclusiones; y el esfuerzo, ajustado a la dificultad.',
    ],
    tabla: { titulo: 'Qué palanca usar', cab: ['Si falla…', 'Usa'], filas: [
      ['El tono o la estructura', 'Ejemplos variados y qué imitar'],
      ['Copia los ejemplos casi literalmente', 'Ejemplos más variados y «el tono, no el contenido»'],
      ['El enfoque: respuesta genérica', 'Rol con puesto, público y criterio'],
      ['La lógica: concluye sin justificar', 'Hechos, interpretación y recomendación; o más esfuerzo'],
      ['Tarda o razona de más en algo sencillo', 'Menos esfuerzo o un modelo más ligero'],
      ['Necesitas el mismo estilo siempre', 'Ejemplos y rol en un proyecto o una skill (módulo 03)'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Petición con ejemplos', uso: 'Cuando el tono o la estructura importan más que describirlos.',
        texto: '[Tarea].\nImita [el tono / la estructura / la extensión] de estos ejemplos, no su contenido:\n<ejemplos>\n<ejemplo>[ejemplo 1]</ejemplo>\n<ejemplo>[ejemplo 2, distinto del primero]</ejemplo>\n<ejemplo>[ejemplo 3]</ejemplo>\n</ejemplos>' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Rol útil en una frase', uso: 'Al principio de la petición o en las instrucciones del proyecto.',
        texto: 'Actúas como [puesto] que [qué hace y para quién], y tu criterio principal es [qué valoras al decidir].' },
      { tipo: 'Plantilla', donde: 'ambos', secundaria: true, nombre: 'Hechos antes que conclusiones', uso: 'Análisis, revisiones y decisiones.',
        texto: 'Analiza [material] en este orden:\n1. Hechos: lo que dice el material, con la referencia de dónde sale.\n2. Interpretación: tu valoración, marcada como tal.\n3. Recomendación: [opciones posibles], con el motivo principal.\nSi falta información para decidir, dilo en lugar de suponerla.' },
    ],
  },
  repaso: [
    ['La respuesta tiene buen contenido pero el tono no es el vuestro. ¿Qué palanca usas?', 'Ejemplos: de tres a cinco reales y variados, diciendo que imite el tono y no el contenido.'],
    ['¿Por qué un solo ejemplo tiende a copiarse?', 'Porque el modelo imita lo que los ejemplos tienen en común; con uno solo, todo es común, incluido el contenido.'],
    ['¿Qué tres datos debe tener un rol útil?', 'Puesto, público y criterio: qué hace, para quién y qué valora al decidir.'],
    ['¿Por qué pedir los hechos antes que la conclusión?', 'Porque el modelo genera en orden: si concluye primero, el resto tiende a justificarlo; con los hechos primero, la conclusión se apoya en ellos.'],
  ],
  masAlla: [
    ['Ejemplos de razonamiento', 'Además de ejemplos del resultado, puedes dar ejemplos del proceso: un caso resuelto con el problema, el método y la respuesta. Sirve para análisis que repites con el mismo método.'],
    ['Pedir que verifique, con medida', 'Pedir que revise su propio trabajo ayuda en cálculos y código. Una comprobación concreta («comprueba que los totales cuadran») vale más que «revísalo todo varias veces».'],
    ['Del ejemplo a la skill', 'Cuando un banco de ejemplos y un rol funcionan, guárdalos en un proyecto o en una skill (módulo 03): así todo el equipo produce con el mismo estilo sin pegar los ejemplos cada vez.'],
  ],
  glosario: [
    ['Ejemplos (few-shot)', 'Casos del resultado esperado que se incluyen en la petición para guiar forma y tono.'],
    ['Rol', 'Frase que indica desde qué puesto, para quién y con qué criterio responde Claude.'],
    ['Cadena de razonamiento', 'Desarrollar los pasos de un análisis antes de concluir.'],
    ['Esfuerzo', 'Ajuste de cuánto razona Claude antes de responder: más esfuerzo, más calidad en tareas difíciles y más consumo.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Extended thinking', 'https://platform.claude.com/docs/en/build-with-claude/extended-thinking'],
  ],
};
