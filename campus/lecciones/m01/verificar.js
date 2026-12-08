// Lección 01.5 · Qué hace bien y cómo verificar — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: las preguntas frecuentes sobre permisos del convenio y la cifra de absentismo, antes de enviarlas a la plantilla.
// Fuente: Claude Docs · Reduce hallucinations (permitir «no lo sé», citas literales, verificar con citas, varias respuestas,
// refinar preguntando y limitarse a los documentos; las técnicas reducen el problema, no lo eliminan). Verificada el 2026-11-25.
window.LECCIONES_V5['01-05'] = {
  id: '01-05', modulo: '01', orden: 5, formato: 7,
  titulo: 'Qué hace bien y cómo verificar',
  subtitulo: 'En qué tareas puedes apoyarte, en cuáles tienes que comprobar y cómo hacerlo sin rehacer el trabajo',
  minutos: 28, minPractica: 30, dominios: ['D5'],
  aprender: [
    ['Calibrar tu confianza', 'Fuerte trabajando sobre lo que le das; débil aportando cifras, nombres o normativa de memoria.'],
    ['Aplicar las técnicas oficiales', 'Permitir «no lo sé», citas literales, verificar con citas, varias respuestas y limitarse a tus documentos.'],
    ['Verificar con método', 'Comprobar a fondo lo crítico, no releerlo todo.'],
  ],

  apertura: {
    encargo: [
      'Mañana se envía a toda la plantilla el documento de <strong>preguntas frecuentes sobre permisos</strong> (matrimonio, mudanza, fallecimiento de un familiar…) y, en el boletín, la <strong>tasa de absentismo del trimestre</strong>. Los ha preparado Claude y se leen muy bien.',
      'Pero si un plazo de permiso está mal, cien personas lo pedirán mal, y la cifra de absentismo la citará el comité. No tienes tiempo de revisarlo todo línea a línea. ¿Qué compruebas, y cómo?',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Por dónde empiezas a revisar?',
        o: [
          ['Releer todo el documento con atención', false, 'Cansa, lleva mucho tiempo y no garantiza nada: un error bien redactado pasa desapercibido.'],
          ['Los días de cada permiso contra el convenio y la cifra de absentismo contra la exportación', true, 'Es lo crítico: si fuera falso, tendría consecuencias. Lo demás (tono, orden) se revisa por encima. Lo verás en la sesión 3.'],
          ['Pedirle a Claude que confirme que todo está bien', false, 'Le estás pidiendo que evalúe su propio trabajo sin fuente: tenderá a confirmarlo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Dónde fiarse', minutos: 9,
      titulo: 'Fuerte con lo que le das, débil con lo que aporta de memoria',
      pregunta: '¿En qué puedo apoyarme y en qué no?',
      problema: 'El documento de preguntas frecuentes mezcla dos cosas: la redacción (clara, ordenada, bien escrita) y los datos (días de permiso, requisitos, plazos). Las dos parecen igual de fiables. No lo son.',
      idea: [
        'Claude es excelente <strong>trabajando sobre lo que le das</strong>: resumir, reorganizar, redactar, clasificar, explicar y razonar sobre datos que tiene delante. Es menos fiable cuando tiene que <strong>aportar datos concretos de memoria</strong>: cifras, fechas, nombres, citas o normativa exacta. Ahí aparecen las alucinaciones (lección 01.1).',
        'La pregunta que decide tu confianza no es si la respuesta suena bien, sino <strong>de dónde ha salido cada dato</strong>. Si los días de permiso los ha leído en el convenio que le diste, puedes comprobarlos con la cita. Si los ha escrito de memoria, pueden ser los de otro convenio, los de una versión antigua o directamente inventados.',
      ],
      visual: { tipo: 'tabla', titulo: 'Nivel de confianza por tipo de tarea', ancho: 620, cab: ['Tarea', 'Confianza', 'Qué verificar'], filas: [
        ['Redactar a partir de tus puntos', 'Alta', 'Tono y que no añada nada'],
        ['Resumir un documento que le das', 'Alta con citas', 'Dos o tres citas al azar'],
        ['Calcular con código sobre tus datos', 'Alta si ejecuta el código', 'Un total contra la fuente'],
        ['Dar cifras, fechas o normativa de memoria', 'Baja', 'Todo, contra la fuente oficial'],
      ] },
      porDentro: [
        'El motivo está en cómo funciona el modelo. Cuando trabaja sobre tu documento, cada afirmación puede apoyarse en un fragmento concreto que está en su contexto. Cuando responde de memoria, recurre a su conocimiento paramétrico: mezclado, sin fuente y con fecha de corte.',
        'Y el tono no ayuda a distinguirlo: escribe con la misma seguridad cuando acierta y cuando rellena. Esto pesa más cuando el resultado afecta a personas o a dinero: un plazo legal o una cifra mal dada tiene consecuencias.',
      ],
      dilo: {
        termino: 'Calibración de la confianza', en: 'trust calibration',
        define: 'Ajustar cuánto te fías de un resultado de IA según de dónde sale cada dato y qué pasaría si fuera falso, en lugar de según lo bien que suena.',
        equipo: 'De lo que Claude redacta con nuestros documentos nos fiamos; lo que dice de memoria, lo comprobamos.',
        tecnico: 'Calibramos la confianza por procedencia: material en el contexto con cita, cálculo ejecutado o conocimiento paramétrico, que siempre se verifica.',
        direccion: 'Usamos la IA donde es fiable y verificamos donde no lo es: así ganamos velocidad sin perder rigor.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Partes del documento de preguntas frecuentes. ¿Cuánto te fías de cada una?',
          cajas: ['Alta: revisión ligera', 'Baja: verificar a fondo'],
          items: [
            ['La introducción y el orden de las preguntas.', 0, 'Redacción sobre tus puntos.'],
            ['«El permiso por matrimonio es de 15 días naturales.» (sin convenio adjunto)', 1, 'Normativa aportada de memoria.'],
            ['El resumen de la política de mudanzas que le adjuntaste, con citas.', 0, 'Trabajo sobre tu documento, comprobable con las citas.'],
            ['«La tasa de absentismo del trimestre es del 4,8 %.» (calculada «de cabeza»)', 1, 'Una cifra sin cálculo visible: se cuadra siempre.'],
          ] },
      ],
      llevate: 'Fíate de Claude para trabajar sobre lo que le das; verifica siempre lo que aporta de memoria.',
    },
    {
      id: 's2', corto: 'Las técnicas', minutos: 10,
      titulo: 'Las técnicas oficiales contra las alucinaciones',
      pregunta: '¿Cómo pido para que invente menos?',
      problema: 'Quieres rehacer el documento de preguntas frecuentes de forma que cada plazo salga del convenio y se pueda comprobar en segundos.',
      idea: [
        'La guía oficial de Anthropic propone varias técnicas. <strong>Permitir que diga «no lo sé»</strong>. Pedir <strong>citas literales</strong> antes de analizar un documento largo. <strong>Verificar con citas</strong>: cada afirmación con su fragmento, y retirar lo que no lo tenga. Comparar <strong>varias respuestas</strong> a la misma pregunta. Y <strong>limitarse a los documentos</strong> que le das, sin conocimiento externo.',
        'La propia guía avisa: estas técnicas <strong>reducen</strong> el problema, no lo eliminan. Son la base para que verificar sea rápido, no un sustituto de verificar.',
      ],
      visual: { tipo: 'tabla', titulo: 'Técnicas y cómo pedirlas', cab: ['Técnica', 'Cómo pedirla'], filas: [
        ['Permitir «no lo sé»', '«Si no lo encuentras, dilo»'],
        ['Citas literales primero', '«Extrae primero las citas relevantes»'],
        ['Verificar con citas', '«Retira lo que no tenga cita»'],
        ['Solo tus documentos', '«Usa solo el texto adjunto»'],
      ] },
      porDentro: [
        'Separar <strong>encontrar</strong> de <strong>responder</strong> es lo que hace eficaces las citas. Primero, «copia los artículos del convenio que hablan de permisos»: es una tarea de localizar y copiar, en la que inventar es difícil. Después, «redacta las respuestas usando solo esas citas». Si una respuesta no tiene cita, el problema se ve.',
        'Preguntar dos veces lo mismo es otra comprobación barata. Si dos respuestas a la misma pregunta no coinciden (15 días en una, 10 en otra), es la señal de que el modelo no tiene una base firme y hay que ir a la fuente.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['¿Cuántos días de permiso por matrimonio da el convenio?',
         'Responde solo con la información del convenio adjunto; no uses conocimiento externo.\n1. Extrae primero las citas literales sobre el permiso por matrimonio.\n2. Responde basándote solo en esas citas, indicando el artículo.\n3. Si el convenio no lo dice, responde «no consta en el convenio».',
         'limita la respuesta al documento, separa encontrar de responder, exige el artículo y permite el «no consta».'],
      ] },
      dilo: {
        termino: 'Verificación con citas', en: 'citation-based verification',
        define: 'Exigir que cada afirmación del modelo vaya acompañada del fragmento literal de la fuente que la respalda, y retirar las que no lo tengan.',
        equipo: 'Cada dato que sale de un documento, con la frase exacta y el artículo de donde sale.',
        tecnico: 'Separamos extracción de citas y generación, restringimos al material aportado y descartamos las afirmaciones sin respaldo textual.',
        direccion: 'Cada respuesta que damos sobre una norma se puede rastrear hasta el artículo que la respalda.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Esta petición para las preguntas frecuentes deja una puerta abierta a la invención. ¿Qué línea?',
          lineas: [
            'Redacta las preguntas frecuentes sobre permisos usando el convenio adjunto.',
            'Cada respuesta debe indicar el artículo del convenio en el que se basa.',
            'Si el convenio no regula algún permiso, indica lo que establece la ley con carácter general.',
            'Tono claro, para toda la plantilla.',
          ],
          fallo: 2,
          porque: '«Lo que establece la ley con carácter general» le pide normativa de memoria, sin fuente, mezclada con lo que sí sale del convenio.',
          arreglo: '«Si el convenio no regula algún permiso, escribe "no consta en el convenio" para que lo revise Relaciones Laborales».' },
      ],
      llevate: 'Permite el «no lo sé», pide citas literales y limita la respuesta a tus documentos. Reduce el problema; no lo elimina.',
    },
    {
      id: 's3', corto: 'Verificar', minutos: 9,
      titulo: 'Verificar con método: lo crítico, a fondo',
      pregunta: '¿Cómo compruebo sin rehacer todo el trabajo?',
      problema: 'El documento tiene doce preguntas y el boletín, una cifra. Releerlo todo con lupa lleva una tarde. No comprobar nada es un riesgo inaceptable.',
      idea: [
        'Verificar bien no es releerlo todo, sino <strong>comprobar a fondo lo que sería grave si estuviera mal</strong>. Primero, marca lo crítico: cifras, plazos, nombres y normativa. Después, compruébalo contra la fuente: cada plazo contra el artículo citado y cada cifra contra los datos de origen.',
        'Para las cifras hay dos reglas. Que se calculen <strong>con código</strong> (Claude ejecuta el cálculo y puedes ver la fórmula), no «de cabeza». Y <strong>cuadrar</strong> al menos un total contra la fuente: si el total de días de ausencia coincide con la exportación, el cálculo descansa sobre los datos correctos.',
      ],
      porDentro: [
        'A este enfoque se le llama <strong>verificación basada en el riesgo</strong>: el esfuerzo de comprobación es proporcional a la consecuencia de un error. Una errata en la introducción no cambia nada. Un plazo de permiso equivocado genera reclamaciones.',
        'Pedirle a Claude que confirme su propio trabajo sin una fuente delante sirve de poco: tenderá a darlo por bueno. La comprobación útil es contra algo externo: el convenio, la exportación o una segunda respuesta independiente.',
      ],
      dilo: {
        termino: 'Verificación basada en el riesgo', en: 'risk-based verification',
        define: 'Concentrar la comprobación en las partes de un resultado cuyo error tendría consecuencias (cifras, plazos, normativa, nombres), contrastándolas con la fuente original.',
        equipo: 'No lo releemos todo: comprobamos a fondo las cifras y los plazos contra su fuente.',
        tecnico: 'Priorizamos la verificación por impacto: cálculos ejecutados y cuadrados contra el origen, normativa contra la fuente oficial y revisión ligera del resto.',
        direccion: 'Ninguna cifra ni plazo sale del equipo sin comprobar contra su fuente.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena la revisión del documento y del boletín antes de enviarlos.',
          pasos: [
            ['Marcar lo crítico: plazos, cifras, nombres y normativa', 'es lo que se va a comprobar a fondo.'],
            ['Comprobar cada plazo contra el artículo citado', 'la cita hace que sea rápido.'],
            ['Cuadrar la cifra de absentismo con la exportación', 'un total que coincide.'],
            ['Revisión ligera del tono y del orden', 'lo que no es crítico, por encima.'],
          ] },
      ],
      llevate: 'Verifica según el riesgo: lo crítico a fondo y contra la fuente, las cifras con código y cuadradas, el resto por encima.',
    },
  ],

  taller: {
    intro: 'Primero, una respuesta para anclar a su fuente. Después, tus documentos.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para que la tasa de absentismo se pueda presentar con garantías.',
        original: '¿Cuál ha sido la tasa de absentismo este trimestre?',
        modelo: 'Te adjunto la exportación de ausencias del tercer trimestre de 2026 (seudonimizada) y la plantilla media del periodo.\nDefinición: tasa de absentismo = días de ausencia no planificada / días teóricos de trabajo × 100. No cuentan vacaciones ni permisos retribuidos.\nCalcula la tasa con código y enséñame la fórmula y la tabla de cálculo.\nDime el total de días de ausencia para que lo cuadre con la exportación.\nSi falta algún dato, dime cuál.',
        mira: [
          'Le da los datos en lugar de preguntarle de memoria.',
          'Fija la definición y qué cuenta.',
          'Pide el cálculo con código y visible.',
          'Pide una cifra de control para cuadrar contra la fuente.',
        ] },
    ],
  },

  practica: [
    ['Clasifica un informe', 'En un informe reciente, marca cada afirmación como «trabajo sobre mis datos» o «aportado de memoria». ¿Cuántas de las segundas verificaste?', 10],
    ['Verifica con citas', 'Pide un resumen con citas de un documento ficticio y retira los puntos sin cita.', 10],
    ['Cuadra una cifra', 'Pide un indicador con código sobre una exportación ficticia y cuadra el total a mano.', 5],
  ],
  entregable: {
    titulo: 'El plan de verificación de un documento que envías',
    enunciado: 'Elige un documento que prepares con Claude y que vaya a la plantilla o a dirección (unas preguntas frecuentes, un informe, un comunicado con cifras). Diseña su verificación: qué es crítico, cómo se comprueba cada cosa y la petición que lo hace verificable. Datos ficticios.',
    entrega: [
      'La lista de afirmaciones del documento, marcadas como críticas o no, con su procedencia (tus datos o de memoria).',
      'La petición reescrita con citas, «no consta» y cálculo con código.',
      'El resultado de verificar dos afirmaciones críticas contra la fuente.',
    ],
    rubrica: [
      ['Priorización', 'Lo revisa todo igual o no revisa nada.', 'Marca lo crítico: cifras, plazos, nombres y normativa.', 'Y justifica la consecuencia de que cada dato crítico fuera falso.'],
      ['Técnicas', 'Pregunta sin fuente.', 'Citas literales, «no consta» y solo sus documentos.', 'Y separa extraer citas de responder.'],
      ['Comprobación', 'Pide a Claude que confirme su trabajo.', 'Comprueba contra la fuente original.', 'Y cuadra al menos una cifra con su origen.'],
    ],
    revisar: 'Actúa como auditor de calidad de la información de RR. HH. Evalúa mi plan de verificación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<plan>\n[pega aquí la lista de afirmaciones, la petición reescrita y tus comprobaciones]\n</plan>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué afirmación crítica he dejado sin verificar.',
  },

  errores: [
    ['Pedir normativa o cifras de memoria.', 'Dar la fuente y pedir la cita.'],
    ['Releerlo todo sin método.', 'Verificar lo crítico, a fondo, contra la fuente.'],
    ['Calcular «de cabeza» en el chat.', 'Cálculo con código ejecutado y cuadrado.'],
    ['Creer que las técnicas eliminan los errores.', 'Reducen; lo crítico se comprueba igual.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Necesitas normativa, cifras o datos externos",
        "frase": "«Usa solo el documento adjunto y cita la frase exacta de la que sale cada dato.»",
        "evita": "Datos de memoria que suenan bien y son falsos."
      },
      {
        "cuando": "Puede que la información no esté",
        "frase": "«Si no lo sabes o no aparece en el documento, dilo.»",
        "evita": "Que rellene el hueco con algo plausible."
      },
      {
        "cuando": "El resultado tiene cifras que vas a presentar",
        "frase": "«Calcula con código y enséñame la tabla y el total.»",
        "evita": "Cálculos de cabeza sobre muchas filas."
      },
      {
        "cuando": "Quieres que se revise a sí mismo",
        "frase": "«Comprueba que cada afirmación tiene su cita; retira las que no la tengan.»",
        "evita": "Afirmaciones sin respaldo."
      },
      {
        "cuando": "Vas a revisar el resultado",
        "frase": "Primero marca lo crítico (cifras, plazos, nombres, normativa) y compruébalo contra la fuente.",
        "evita": "Releerlo todo sin método."
      }
    ],
    "ejemplos": [
      [
        "¿Qué comisión cobra el contrato por cancelación anticipada?",
        "<contrato>\n[texto del contrato]\n</contrato>\nSegún este contrato, ¿qué comisión hay por cancelación anticipada? Cita la cláusula exacta. Si no aparece, dilo.",
        "la respuesta sale de tu fuente, con cita y permiso para decir «no consta»."
      ],
      [
        "Suma los importes de esta tabla de 3.000 filas y dame el total.",
        "Calcula el total con código, enséñame el código y comprueba que has leído 3.000 filas.",
        "las cifras se calculan con código y se cuadran, no de cabeza."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Claude resume un informe que le has adjuntado. ¿Qué compruebas?",
        "o": [
          [
            "Todo, línea a línea",
            false,
            "Sin método cuesta mucho y no es mejor."
          ],
          [
            "Dos o tres citas al azar contra el documento",
            true,
            "Sobre tu material es fuerte: basta con muestrear sus citas."
          ],
          [
            "Nada: lo ha leído",
            false,
            "Fuerte no es infalible."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Claude cita de memoria el artículo de una ley. ¿Qué haces?",
        "o": [
          [
            "Fiarte: suena preciso",
            false,
            "El tono es igual de seguro cuando acierta y cuando rellena."
          ],
          [
            "Comprobarlo contra la fuente oficial",
            true,
            "Lo que aporta de memoria se verifica siempre, y más si es normativa."
          ],
          [
            "Pedirle que lo confirme",
            false,
            "Lo confirmará con la misma seguridad."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea hace que la respuesta no sea fiable. ¿Cuál?",
        "lineas": [
          "Usa solo el contrato adjunto.",
          "Cita la cláusula de la que sale cada dato.",
          "Si algo no aparece, complétalo con lo habitual en el sector.",
          "Al final, lista lo que no has encontrado."
        ],
        "fallo": 2,
        "porque": "Le pides que rellene con conocimiento general: justo lo que hay que evitar.",
        "arreglo": "«Si algo no aparece, escribe «no consta».»"
      }
    ]
  },
  chuleta: {
    "titulo": "Verificar con método",
    "puntos": [
      "Fíate de lo que hace sobre tu material; verifica siempre lo que aporta de memoria.",
      "Permite el «no lo sé», pide citas literales y limita la respuesta a tus documentos.",
      "Verifica según el riesgo: lo crítico, a fondo y contra la fuente; las cifras, con código."
    ],
    "plantilla": "Respuesta anclada a documentos"
  },
  esencial: {
    resumen: [
      'Fuerte trabajando sobre lo que le das; débil aportando cifras, nombres o normativa de memoria.',
      'Técnicas oficiales: «no lo sé», citas literales, verificar con citas, varias respuestas y solo tus documentos.',
      'Reducen las alucinaciones, no las eliminan.',
      'Verificación basada en el riesgo: lo crítico, a fondo y contra la fuente; las cifras, con código y cuadradas.',
    ],
    tabla: { titulo: 'Si el resultado…', cab: ['Si el resultado…', 'Verifica así'], filas: [
      ['Es un texto redactado con tus puntos', 'Léelo: que no añada afirmaciones nuevas.'],
      ['Es un resumen de un documento', 'Citas por punto, y comprueba algunas.'],
      ['Contiene cifras que vas a presentar', 'Cálculo con código y cuadre contra la fuente.'],
      ['Cita normativa o hechos externos', 'Contra la fuente oficial, todo.'],
      ['Es una decisión importante', 'Varias respuestas y revisión humana.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Respuesta anclada a documentos', uso: 'Preguntas sobre convenios, políticas o actas.',
        texto: 'Responde solo con la información del documento entre <documento></documento>; no uses conocimiento externo.\n1. Extrae primero las citas literales relevantes para la pregunta.\n2. Responde basándote solo en esas citas, indicando cuál respalda cada afirmación.\n3. Si el documento no lo dice, responde «no consta en el documento».\nPregunta: [pregunta]\n<documento>\n[texto]\n</documento>' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de verificación antes de presentar', uso: 'Antes de enviar un informe o una presentación.',
        texto: '[ ] Cada cifra tiene su fuente (archivo, periodo, perímetro).\n[ ] Los cálculos se hicieron con código y los he visto.\n[ ] He cuadrado al menos un total contra la exportación.\n[ ] La normativa citada está comprobada en la fuente oficial.\n[ ] No hay nombres ni datos personales innecesarios.' },
    ],
  },
  repaso: [
    ['¿En qué es más fiable Claude?', 'Trabajando sobre información que le das: resumir, redactar, reorganizar, calcular con código.'],
    ['Nombra tres técnicas oficiales contra las alucinaciones.', 'Permitir «no lo sé», pedir citas literales y verificar con citas (también: varias respuestas y limitarse a los documentos).'],
    ['¿Eliminan estas técnicas los errores?', 'No: los reducen. Lo crítico hay que comprobarlo.'],
    ['¿Qué es verificar según el riesgo?', 'Comprobar a fondo lo que sería grave si estuviera mal (cifras, plazos, normativa), contra la fuente, y el resto por encima.'],
  ],
  masAlla: [
    ['Refinar preguntando', 'Otra técnica de la guía: usar las respuestas de Claude como base para preguntas de seguimiento que comprueben o amplíen lo dicho, detectando incoherencias.'],
    ['Una segunda mirada independiente', 'Para lo más importante, pide la revisión en una conversación nueva, sin el texto original, solo con la fuente y las afirmaciones a comprobar. Así la revisión no hereda los sesgos de quien lo escribió.'],
    ['De la lección al procedimiento', 'Si verificas siempre igual (las mismas comprobaciones para cada informe), conviértelo en una skill de verificación de cifras: se repetirá igual cada vez (lección 06.6).'],
  ],
  glosario: [
    ['Calibración de la confianza', 'Ajustar cuánto te fías de un resultado según la procedencia de cada dato y la consecuencia de un error.'],
    ['Verificación con citas', 'Exigir que cada afirmación se respalde con un fragmento literal y retirar lo que no lo tenga.'],
    ['Verificación basada en el riesgo', 'Comprobar a fondo lo que sería grave si fuera falso, y el resto por encima.'],
    ['Cuadrar', 'Comprobar que una cifra coincide con su fuente original.'],
  ],
  fuentes: [
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
  ],
};
