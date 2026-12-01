// Lección 05.5 · Trabajar por fases — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el cuadro de mando de formación (exportaciones del sistema de RR. HH. y de la plataforma de formación, datos ficticios).
// Fuentes verificadas el 2026-11-27: Anthropic · Effective harnesses for long-running agents (una funcionalidad cada vez,
// «estado limpio», probar de principio a fin como un usuario) y Claude Code · Best practices (tras dos correcciones fallidas,
// /clear y una petición mejor; Esc conserva lo hecho; /rewind vuelve atrás en código o conversación).
window.LECCIONES_V5['05-05'] = {
  id: '05-05', modulo: '05', orden: 5, formato: 7,
  titulo: 'Trabajar por fases',
  subtitulo: 'Cuándo cortar, qué tamaño debe tener cada fase y cómo cerrarla antes de seguir',
  minutos: 27, minPractica: 25, dominios: ['D1', 'D2'],
  aprender: [
    ['Dividir en fases', 'Cada fase con un entregable que se puede comprobar por sí solo.'],
    ['Cerrar bien cada fase', 'Comprobar con evidencia, guardar (commit) y anotar el progreso.'],
    ['Reconducir cuando se tuerce', 'Parar, volver atrás y empezar limpio en lugar de insistir.'],
  ],

  apertura: {
    encargo: [
      'Dirección de personas quiere un <strong>cuadro de mando de formación</strong>: horas por empleado y área, coste por curso, formación obligatoria pendiente y satisfacción. Los datos vienen de dos sitios: la exportación de plantilla del <strong>sistema de RR. HH.</strong> y la de la plataforma de formación, que usa otro identificador de empleado.',
      'Tienes la SPEC y el andamiaje (lecciones 05.2 y 05.3). Tu primer impulso es pedir en Claude Code: «Hazme el cuadro completo: carga, limpieza, cruce, indicadores y el modelo para Power BI».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué pondrías en la primera fase?',
        o: [
          ['Todo el diseño visual del cuadro, para que dirección lo vea pronto', false, 'Es lo más vistoso y lo menos incierto. Si después el cruce de datos falla, el diseño no sirve de nada.'],
          ['El cruce de las dos exportaciones con un solo indicador (horas por área), comprobado contra un total conocido', true, 'Lo más incierto es unir dos sistemas con identificadores distintos: mejor saberlo al principio, y con algo que se usa de principio a fin. Sesión 1.'],
          ['Todos los indicadores a la vez, para no tener que volver sobre los datos', false, 'Es la forma de no poder comprobar nada hasta el final.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Dividir', minutos: 9,
      titulo: 'Fases que se pueden usar, y lo incierto primero',
      pregunta: '¿Cómo divido un proyecto grande en partes?',
      problema: 'Tu primer plan tiene cuatro fases: «1. Toda la carga de datos. 2. Toda la limpieza. 3. Todos los indicadores. 4. Todo el diseño». No podrás ver ni una cifra útil hasta la fase 3.',
      idea: [
        'En el experimento de Anthropic con agentes de larga duración, trabajar <strong>una funcionalidad cada vez</strong> fue clave para que el agente no intentara hacer demasiado a la vez. Una buena fase entrega algo que se puede usar y comprobar de principio a fin, aunque sea pequeño: un indicador completo, no «toda la limpieza».',
        'A eso se le llama <strong>fase vertical</strong>: atraviesa todas las capas (carga, limpieza, cálculo, presentación) para una sola cosa. Y el orden importa: primero lo que otras fases necesitan, y <strong>pronto lo más incierto</strong> (un cruce de sistemas, un dato dudoso). Si va a fallar, mejor saberlo en la semana uno.',
      ],
      visual: { tipo: 'flujo', titulo: 'Un plan por fases verticales', items: [
        ['Horas por área', 'El cruce de las dos exportaciones, con un indicador, comprobado contra un total.'],
        ['Coste por curso', 'Se suma a lo anterior; el cruce ya está probado.'],
        ['Formación obligatoria', 'Pendientes por área, con casos sembrados.'],
        ['Modelo para Power BI', 'Las tablas finales y su diccionario.'],
      ] },
      porDentro: [
        'Las fases por capas («todo el diseño, luego todo el código») esconden los errores hasta el final: cada capa parece terminada, pero nadie ha comprobado que juntas funcionan. Las verticales los sacan a la luz en cada fase, cuando todavía son pequeños y baratos de arreglar.',
        'Poner lo incierto primero es una forma de <strong>reducir el riesgo</strong>: el cruce entre el sistema de RR. HH. y la plataforma de formación puede obligarte a pedir una tabla de equivalencias a sistemas. Si lo descubres en la fase 1, cambias el plan; si lo descubres en la 4, has trabajado tres semanas sobre un supuesto falso.',
      ],
      dilo: {
        termino: 'Corte vertical', en: 'vertical slice',
        define: 'Fase o incremento de un proyecto que implementa una funcionalidad completa a través de todas sus capas (datos, lógica y presentación), de modo que se puede usar y comprobar por sí sola.',
        equipo: 'Cada fase entrega un indicador completo que se puede revisar, no una capa a medias.',
        tecnico: 'Planificamos por cortes verticales y priorizamos por dependencia y riesgo: la integración entre sistemas va primero.',
        direccion: 'Cada pocas semanas verá un indicador terminado; los riesgos se resuelven al principio, no al final.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena las fases del cuadro de mando de formación.',
          pasos: [
            ['Horas por área: cruce de las dos exportaciones con un indicador', 'lo más incierto y lo que necesitan las demás.'],
            ['Coste por curso', 'reutiliza el cruce ya probado.'],
            ['Formación obligatoria pendiente por área', 'necesita el cruce y el catálogo de cursos.'],
            ['Modelo final para Power BI con su diccionario', 'cuando los indicadores ya están comprobados.'],
          ] },
      ],
      llevate: 'Fases verticales: cada una entrega algo que se usa de principio a fin. Primero lo que otras necesitan y lo más incierto.',
    },
    {
      id: 's2', corto: 'Cerrar', minutos: 9,
      recuerda: { h: 'verificar',
        p: "«Todo funciona correctamente», dice Claude. Según 01.5, ¿lo das por bueno?",
        r: "No: el tono seguro no es prueba de nada. Las cifras se verifican con código y cuadradas contra la fuente, y lo crítico, a fondo. Fase terminada es fase comprobada con evidencia." },
      titulo: 'Comprobar, guardar y anotar',
      pregunta: '¿Cuándo está terminada una fase?',
      problema: 'Claude termina la fase 1 y te dice: «He cruzado las dos exportaciones y calculado las horas por área. Todo funciona correctamente». ¿Lo das por bueno?',
      idea: [
        'Una fase termina cuando se ha <strong>comprobado con evidencia</strong>, <strong>guardado</strong> con un commit y <strong>anotado</strong> en el progreso. «Todo funciona correctamente» es una afirmación, no una evidencia. La evidencia es el comando que se ejecutó y su salida, una captura o los pasos de usuario con su resultado: por ejemplo, que el total de horas cuadra con el de la plataforma.',
        'Anthropic llama a esto dejar el proyecto en <strong>estado limpio</strong> al final de cada sesión: algo que se podría integrar en la versión principal, sin errores graves, ordenado y documentado. Si la siguiente sesión empieza sobre algo a medias, empieza arreglando en lugar de avanzar.',
      ],
      porDentro: [
        'En el experimento, las pruebas parciales (comprobar una función suelta o una llamada) dejaban pasar funcionalidades que no funcionaban completas. Lo que las encontró fue <strong>probar como un usuario</strong>, de principio a fin. En datos, el equivalente es abrir el resultado final y cuadrarlo contra una cifra conocida, no solo ver que el script no da error.',
        'El commit es la otra mitad. Cada fase cerrada deja un punto al que volver: si la fase 3 rompe algo, puedes regresar al final de la 2 en segundos. Sin commits, el único punto de vuelta es el principio.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Ya está, ¿no?',
         'Antes de dar la fase por cerrada, enséñame la evidencia: el comando que has ejecutado y su salida, y el total de horas comparado con el de la exportación de la plataforma. Si cuadra, haz commit y actualiza progreso.md.',
         'en lugar de aceptar «funciona», se pide la prueba concreta (una cifra de control) y el cierre completo de la fase.'],
      ] },
      dilo: {
        termino: 'Definición de terminado', en: 'definition of done',
        define: 'Lista acordada de condiciones que una fase debe cumplir para considerarse cerrada: en este método, comprobación con evidencia, lo anterior funcionando, commit y progreso actualizado.',
        equipo: 'Una fase no está terminada hasta que vemos la prueba, está guardada y está anotada.',
        tecnico: 'Cerramos cada incremento con evidencia de verificación de extremo a extremo, commit atómico y registro en progreso.md.',
        direccion: 'Cada avance que le enseñamos está comprobado contra cifras conocidas, no solo «parece que funciona».',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Claude dice: «He ejecutado el script y no da errores; la fase 1 está terminada». ¿Qué falta?',
          o: [
            ['Nada: si no da errores, funciona', false, 'Un script puede ejecutarse sin errores y unir mal las dos exportaciones.'],
            ['Comprobar el resultado contra una cifra conocida, hacer commit y anotar el progreso', true, 'Sin errores no significa correcto: la evidencia es que el total cuadra.'],
            ['Pasar a la fase 2 y comprobarlo todo al final', false, 'Es la forma de descubrir el error tres fases después.'],
          ] },
      ],
      llevate: 'Fase terminada = comprobada con evidencia, guardada y anotada. «No da errores» no es «es correcto».',
    },
    {
      id: 's3', corto: 'Reconducir', minutos: 9,
      recuerda: { h: 'corregir',
        p: "Dos correcciones y el fallo sigue, ahora con otro roto. Según 02.2, ¿qué haces cuando el fallo vuelve?",
        r: "Diagnosticar qué información faltaba y, si el fallo vuelve, no insistir en la misma conversación: empezar de nuevo con una petición mejor. Aquí, con los comandos de esta sesión." },
      titulo: 'Cuando se tuerce, no insistas',
      pregunta: '¿Qué hago si una fase se complica?',
      problema: 'En la fase 3, el cálculo de formación obligatoria sale mal. Lo corriges: sale mal de otra forma. Lo vuelves a corregir: ahora también falla el coste por curso, que funcionaba.',
      idea: [
        'La guía de Claude Code da una regla concreta: tras <strong>dos correcciones fallidas</strong> sobre lo mismo, limpia la conversación (<strong>/clear</strong>) y escribe una petición mejor en lugar de una tercera corrección. La conversación arrastra el malentendido; una petición nueva que incluya lo aprendido suele funcionar antes que insistir.',
        'Para volver atrás hay dos herramientas. En la sesión, <strong>Esc</strong> detiene a Claude conservando lo hecho hasta ese momento, y <strong>/rewind</strong> permite volver atrás en el código, en la conversación o en ambos. Y fuera de la sesión, los commits de cada fase: el punto bueno al que regresar.',
      ],
      porDentro: [
        'Los puntos de control de /rewind cubren los cambios que Claude hace con sus herramientas de edición, pero no todo lo que cambia un comando que ejecuta (por ejemplo, un script que reescribe un archivo). Por eso la documentación los presenta como un complemento de git, no como su sustituto.',
        'Y una señal de alarma: si una fase lleva tres sesiones abierta, no es una fase, es un proyecto. Vuelve al plan y pártela. Las fases que se alargan suelen esconder una decisión pendiente (aquí: qué cuenta como formación obligatoria en cada país) que ninguna corrección va a resolver.',
      ],
      dilo: {
        termino: 'Punto de restauración', en: 'checkpoint',
        define: 'Estado guardado del trabajo al que se puede volver si algo sale mal; en Claude Code, los puntos de control de /rewind dentro de la sesión, y los commits de git como punto estable entre sesiones.',
        equipo: 'Si algo se tuerce, volvemos al último commit bueno y empezamos limpio con lo aprendido.',
        tecnico: 'Tras dos correcciones fallidas, /clear y prompt nuevo; usamos /rewind en la sesión y commits por fase como restauración fiable.',
        direccion: 'Un problema en una fase nunca pone en riesgo lo ya entregado: siempre podemos volver al último punto comprobado.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tu forma de actuar en la fase 3. Un paso va en contra de lo que recomienda la guía. ¿Cuál?',
          lineas: [
            'Primera corrección: le explico qué sale mal con un caso concreto.',
            'Segunda corrección: le doy el resultado esperado del caso.',
            'Tercera corrección en la misma conversación, más enfática.',
            'Si el coste por curso se ha roto, vuelvo al commit de la fase 2.',
          ],
          fallo: 2,
          porque: 'Tras dos correcciones fallidas, la guía recomienda limpiar la conversación y escribir una petición mejor.',
          arreglo: '/clear y una petición nueva que incluya lo aprendido (el caso concreto y el resultado esperado).' },
      ],
      llevate: 'Dos correcciones fallidas = /clear y petición mejor. Esc para parar, /rewind para volver en la sesión y commits para volver entre fases.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo de todo a la vez para convertir en una fase. Después, el plan de tu proyecto.',
    comprueba: [
      { tipo: 'mejorar', p: 'Convierte este encargo en el de la primera fase del cuadro de mando.',
        original: 'Hazme el cuadro de mando de formación completo: carga, limpieza, cruce de las dos exportaciones, todos los indicadores y el modelo para Power BI. Avísame cuando esté.',
        modelo: 'Fase 1 de 4: horas de formación por área.\nTerminado cuando: el total de horas cruzado coincide con el total de la exportación de la plataforma, y las personas sin correspondencia aparecen listadas aparte.\nNo toques: coste, formación obligatoria ni el modelo de Power BI.\nAntes de empezar, comprueba que el proyecto arranca.\nAl acabar: enséñame la evidencia (comando, salida y la comparación de totales), haz commit y actualiza progreso.md.',
        mira: [
          'Una sola funcionalidad, completa de principio a fin.',
          '«Terminado» con una cifra de control, no «avísame cuando esté».',
          'Lo que queda fuera está escrito.',
          'El cierre pide evidencia, commit y progreso.',
        ] },
    ],
  },

  practica: [
    ['Divide un proyecto tuyo en fases', 'Cinco fases como máximo, cada una con entregable, comprobación y lo que queda fuera.', 15],
    ['Cierra una fase de verdad', 'En tu próxima tarea, aplica la lista de cierre de fase completa.', 5],
    ['Pide evidencia', 'La próxima vez que Claude diga que algo funciona, pide la prueba. Anota si la tenía.', 5],
  ],
  entregable: {
    titulo: 'El plan por fases de tu proyecto',
    enunciado: 'Para un proyecto tuyo que dure varias semanas (el cuadro de mando de formación, el informe de plantilla, la revisión del dato maestro), escribe el plan por fases y el encargo completo de la primera.',
    entrega: [
      'Entre tres y cinco fases verticales, cada una con entregable, comprobación, lo que queda fuera y de qué depende.',
      'Por qué va primero lo que va primero (dependencias y riesgo).',
      'El encargo de la fase 1 y su lista de cierre.',
    ],
    rubrica: [
      ['Fases', 'Por capas («todo el diseño…»).', 'Verticales, cada una usable por sí sola.', 'Y ninguna tan grande que no se compruebe en una frase.'],
      ['Orden', 'Sin criterio.', 'Por dependencias.', 'Y lo más incierto al principio, con su porqué.'],
      ['Cierre', '«Avísame cuando esté.»', 'Evidencia, commit y progreso.', 'Y una cifra de control que cualquiera puede repetir.'],
    ],
    revisar: 'Actúa como jefe de proyecto de datos con experiencia. Evalúa mi plan por fases con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<plan>\n[pega aquí las fases, el porqué del orden y el encargo de la fase 1]\n</plan>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué fase tiene más riesgo de alargarse y cómo la partirías.',
  },

  errores: [
    ['Fases por capas: «todo el diseño, luego todo el código».', 'Fases verticales, que se usan y se prueban de principio a fin.'],
    ['Aceptar «funciona» sin evidencia.', 'Comando y salida, o una cifra de control que cuadra.'],
    ['Cerrar sin commit.', 'Sin commit no hay punto al que volver.'],
    ['Una tercera corrección en la misma conversación.', '/clear y una petición mejor con lo aprendido.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Planificas un trabajo grande",
        "frase": "Fases verticales: cada una entrega algo que se usa de principio a fin.",
        "evita": "Fases por capas que no se pueden probar hasta el final."
      },
      {
        "cuando": "Ordenas las fases",
        "frase": "Primero lo que otras necesitan y lo más incierto.",
        "evita": "Descubrir el problema al final."
      },
      {
        "cuando": "Una fase dice estar terminada",
        "frase": "«Enséñame el comando y su salida, o la cifra de control que cuadra.»",
        "evita": "Aceptar «funciona» sin evidencia."
      },
      {
        "cuando": "Cierras una fase",
        "frase": "Comprobada, guardada (commit) y anotada.",
        "evita": "No tener un punto al que volver."
      },
      {
        "cuando": "Dos correcciones no han funcionado",
        "frase": "/clear y una petición mejor con lo aprendido.",
        "evita": "Una tercera corrección en una conversación ya torcida."
      }
    ],
    "ejemplos": [
      [
        "Fase 1: todo el diseño. Fase 2: todo el código. Fase 3: probarlo.",
        "Fase 1: un indicador de principio a fin, comprobado contra un total. Fase 2: el siguiente, sobre lo ya probado.",
        "cada fase se usa y se comprueba en cuanto termina."
      ],
      [
        "«Ya está, no da errores.»",
        "«Terminado: el total por área coincide con el archivo de origen (salida del comando adjunta). Commit hecho y anotado.»",
        "«no da errores» no es «es correcto»."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Hay una parte del proyecto muy incierta. ¿Dónde va en el plan?",
        "o": [
          [
            "Al final, cuando todo lo demás funcione",
            false,
            "Descubrirías el problema demasiado tarde."
          ],
          [
            "Al principio",
            true,
            "Lo incierto primero."
          ],
          [
            "En una fase aparte sin fecha",
            false,
            "Se quedaría sin resolver."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Algo de una fase anterior se ha roto. ¿Qué haces?",
        "o": [
          [
            "Seguir y arreglarlo al final",
            false,
            "Todo lo que construyas encima arrastrará el fallo."
          ],
          [
            "Arreglarlo antes de seguir",
            true,
            "Se construye sobre lo que funciona."
          ],
          [
            "Ignorarlo si no afecta a esta fase",
            false,
            "Afectará más adelante."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea del cierre de fase falta o falla. ¿Cuál?",
        "lineas": [
          "Total por área comprobado contra el origen.",
          "Notas de la fase actualizadas.",
          "Sin commit: lo haré al final del proyecto.",
          "Siguiente fase definida."
        ],
        "fallo": 2,
        "porque": "Sin commit no hay punto al que volver si algo se rompe.",
        "arreglo": "«Commit de la fase con un mensaje que explique qué entrega.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Trabajar por fases",
    "puntos": [
      "Fases verticales que se usan de principio a fin; lo incierto, primero.",
      "Fase terminada = comprobada con evidencia, guardada (commit) y anotada.",
      "Dos correcciones fallidas: /clear y una petición mejor. Esc para parar, /rewind para volver."
    ],
    "plantilla": "Pedir un plan por fases"
  },
  esencial: {
    resumen: [
      'Una funcionalidad cada vez, en fases verticales: cada una se usa y se prueba de principio a fin.',
      'Primero lo que otras fases necesitan y lo más incierto: si va a fallar, mejor saberlo pronto.',
      'Fase terminada = comprobada con evidencia, guardada (commit) y anotada (progreso). Estado limpio al final de cada sesión.',
      'Tras dos correcciones fallidas, /clear y petición nueva. /rewind en la sesión; commits entre fases.',
    ],
    tabla: { titulo: 'Si al trabajar por fases…', cab: ['Si…', 'Entonces'], filas: [
      ['La fase toca muchas partes no relacionadas', 'Divídela.'],
      ['No sabes cómo comprobarla', 'Es demasiado grande o vaga: concreta el entregable.'],
      ['Algo de una fase anterior se ha roto', 'Arréglalo antes de seguir.'],
      ['Dos correcciones sin éxito', 'Conversación limpia y petición nueva con lo aprendido.'],
      ['Hay una parte muy incierta', 'Ponla al principio del plan.'],
      ['Una fase lleva tres sesiones abierta', 'Es un proyecto: vuelve al plan y pártela.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Pedir un plan por fases', uso: 'Al arrancar un proyecto o una parte grande.',
        texto: 'Antes de construir, propón un plan por fases para [objetivo].\nCada fase debe entregar algo que se pueda usar y comprobar de principio a fin.\nPara cada fase: 1) qué entrega, 2) cómo se comprueba, 3) qué queda fuera, 4) de qué fase depende.\nPon al principio lo más incierto. Máximo [5] fases. Espera mi confirmación.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Encargo de una fase', uso: 'Para cada fase del plan aprobado.',
        texto: 'Fase [n] de [total]: [entregable].\nTerminado cuando: [comprobación con una cifra de control].\nNo toques: [lo que queda fuera].\nAntes de empezar, comprueba que lo ya hecho sigue funcionando.\nAl acabar: enséñame la evidencia, haz commit y actualiza progreso.md.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Cierre de fase', uso: 'Lista para dar una fase por terminada.',
        texto: '[ ] La comprobación de la fase pasa, con evidencia (comando y salida, o captura).\n[ ] Lo hecho en fases anteriores sigue funcionando.\n[ ] Commit con un mensaje que explica qué y por qué.\n[ ] progreso.md actualizado: hecho, siguiente y problemas abiertos.\n[ ] Lo que he corregido dos veces está en CLAUDE.md.' },
    ],
  },
  repaso: [
    ['¿Cuándo está terminada una fase?', 'Cuando se ha comprobado con evidencia, se ha guardado con un commit y se ha anotado en el progreso.'],
    ['¿Qué es una fase vertical?', 'Una que entrega una funcionalidad completa, de los datos a la presentación, que se puede usar y comprobar sola.'],
    ['¿Qué fases van primero?', 'Las que necesitan las demás y las más inciertas: si fallan, mejor saberlo pronto.'],
    ['Has corregido dos veces lo mismo sin éxito. ¿Qué haces?', 'Limpiar la conversación y escribir una petición nueva que incluya lo aprendido.'],
  ],
  masAlla: [
    ['Lotes para cambios mecánicos', 'Si una fase es el mismo cambio en muchos archivos (renombrar un campo en 40 consultas), divídela en lotes pequeños que se puedan revisar por separado. Así migramos esta academia de formato: una lección piloto, revisión y después el resto, módulo a módulo.'],
    ['Trabajo en paralelo', 'Cuando las fases no dependen entre sí, se pueden hacer en paralelo en copias separadas del proyecto (worktrees), y una segunda sesión puede revisar el trabajo de la primera. Lo verás en el módulo 06.'],
    ['Lo que corriges dos veces', 'Si tienes que corregir lo mismo en dos fases distintas, no es un error puntual: es una regla que falta. Llévala a CLAUDE.md o, si es inaceptable, a un candado (lección 05.4).'],
  ],
  glosario: [
    ['Fase vertical', 'Parte del proyecto que entrega una funcionalidad completa, usable y comprobable por sí sola.'],
    ['Estado limpio', 'Proyecto que se podría entregar tras una sesión: sin errores graves, ordenado y documentado.'],
    ['Definición de terminado', 'Condiciones para cerrar una fase: evidencia, lo anterior funcionando, commit y progreso.'],
    ['Commit', 'Fotografía guardada del proyecto en git, con un mensaje; permite volver a ese punto.'],
  ],
  fuentes: [
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
