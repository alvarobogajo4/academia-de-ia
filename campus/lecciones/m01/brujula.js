// Lección 01.0 · La brújula: chat, agente o sistema — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: tres peticiones de la misma mañana, una para cada sitio (chat, agente, sistema).
// Fuentes: Anthropic «Building effective agents» (flujos frente a agentes; condiciones de parada, entornos aislados y
// puntos de revisión humana), Claude Code · Best practices (verificadas el 2026-11-25) y Claude Help Center · «Claude Cowork and chat
// are one Claude» (verificada el 2026-11-29: chat y Cowork son una sola conversación; ya no se elige modo).
// Es la lección de referencia del sello de cada prompt (Chat · Agente · Chat o agente · Sistema) y del selector de prompts.
// Incluye la antigua lección 02.1 (Chat, Cowork o agente), fusionada el 2026-11-26.
window.LECCIONES_V5['01-00'] = {
  id: '01-00', modulo: '01', orden: 0, formato: 7,
  titulo: 'La brújula: chat, agente o sistema',
  subtitulo: 'Antes de escribir un prompt, dos preguntas: dónde estás hablando y en qué momento de la conversación estás',
  minutos: 32, minPractica: 35, dominios: ['D1', 'D2', 'D3'],
  aprender: [
    ['Elegir dónde hablar con Claude', 'Chat (te responde), agente (actúa en tus archivos) o sistema (se ejecuta sin ti), según el resultado que necesitas.'],
    ['Pedir según el momento', 'Empezar, continuar, mejorar, corregir o cerrar: solo el primer mensaje lleva todo el contexto.'],
    ['Delegar con control', 'Un encargo con criterio de terminado, límites, plan antes de actuar e informe final.'],
  ],

  apertura: {
    encargo: [
      'Lunes, 9:00. Tu responsable te deja tres peticiones antes de entrar a una reunión:',
      '<strong>1.</strong> Un texto para el boletín interno sobre el nuevo plan de formación. <strong>2.</strong> Unir en un Excel los doce CSV mensuales de altas exportados del sistema de RR. HH., con una pestaña por mes y el total por departamento. <strong>3.</strong> Que, a partir de ahora, cada solicitud de certificado de empresa que llegue al buzón de RR. HH. se clasifique sola y vaya a la persona que la tramita.',
      'Las tres se pueden hacer con Claude. Pero no en el mismo sitio, ni pidiéndolas igual. Esta lección es la brújula de todo el máster: antes de escribir un prompt, saber dónde estás y en qué momento.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Cómo pedirías la petición 2, la de unir los doce CSV?',
        o: [
          ['Como una pregunta: «únemelos en un Excel», y ya veré qué sale', false, 'Claude lo hará (en la misma conversación pasa a trabajar con archivos), pero sin saber cuándo está terminado ni qué no debe tocar: no podrás comprobar el total.'],
          ['Como un encargo a un agente: Claude trabajando con copias de los archivos, con criterio de terminado y plan antes de actuar', true, 'Hay que crear un archivo a partir de otros doce, en varios pasos: es trabajo de agente, en la conversación de Claude o en Claude Code. Lo verás en las sesiones 1 y 3.'],
          ['Con un flujo automático de Power Automate', false, 'Se hace una vez: montar un flujo para algo que no se repite es más caro que hacerlo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Dónde', minutos: 12,
      titulo: 'Chat, agente o sistema: qué tipo de trabajo es',
      pregunta: '¿Cómo reconozco qué tipo de trabajo es cada petición?',
      problema: 'Las tres peticiones de tu responsable parecen iguales: «hazme esto con Claude». Pero una pide un texto, otra pide crear un archivo a partir de doce y la tercera pide algo que se repita solo, cada día, sin ti.',
      idea: [
        'Claude trabaja de tres formas muy distintas. Como <strong>chat</strong>, conversas: Claude responde, redacta o analiza lo que le das, y <strong>tú</strong> decides qué haces con ello. Como <strong>agente</strong>, le encargas un trabajo: Claude <strong>actúa</strong> sobre tus archivos o tu proyecto, en varios pasos, y tú revisas el resultado. Como <strong>sistema</strong> (un paso de Power Automate, una llamada a la API o una tarea programada de Claude), el prompt queda escrito dentro de un proceso y <strong>se ejecuta solo</strong>, cada vez que toca.',
        'Las dos primeras formas comparten sitio: en la app de Claude (web, escritorio y móvil), el chat y Cowork son desde 2026 <strong>una sola conversación</strong>. No eliges modo: cuando una tarea necesita archivos o código, Claude la continúa en un entorno en la nube o, con Claude Desktop, en una carpeta de tu ordenador. Para proyectos, webs y código está además <strong>Claude Code</strong>. Por eso lo que decide ya no es dónde escribes, sino <strong>cómo lo pides</strong>: una pregunta o un encargo.',
        'La pregunta que decide es qué necesitas al final. Si es una respuesta o un texto, chat. Si son archivos creados o cambiados, agente. Si es algo que se repite igual muchas veces, sistema. El texto va al chat, los doce archivos van a un agente y el buzón que se clasifica solo va a un sistema.',
      ],
      visual: { tipo: 'tabla', titulo: 'Las tres formas de trabajar con Claude', ancho: 640, cab: ['', 'Chat', 'Agente', 'Sistema'], filas: [
        ['Quién actúa', 'Tú, con lo que te responde', 'Claude, en tus archivos', 'El proceso, sin ti'],
        ['Dónde', 'La conversación de Claude', 'La misma conversación, con archivos, o Claude Code', 'Power Automate, API, tareas programadas'],
        ['Úsalo para', 'Pensar, redactar, analizar', 'Crear o cambiar archivos en varios pasos', 'Lo que se repite igual'],
        ['Riesgo típico', 'Creer lo que dice sin comprobar', 'Que toque lo que no debe', 'Que falle sin que nadie lo vea'],
      ] },
      porDentro: [
        'La diferencia de fondo es <strong>quién decide los pasos</strong>. En el chat, cada paso lo das tú. En «Building effective agents», Anthropic distingue entre <strong>flujos de trabajo</strong>, en los que los pasos están fijados de antemano, y <strong>agentes</strong>, en los que el modelo dirige su propio proceso y decide qué herramientas usar. Un sistema de Power Automate es un flujo: el camino está escrito. Claude trabajando con tus archivos y Claude Code son agentes: Claude decide qué archivo abrir, qué cambiar y cuándo comprobar.',
        'Por eso el riesgo cambia de sitio. En el chat, el riesgo es creerte una respuesta sin comprobarla. En un agente, que actúe donde no debe. En un sistema, que falle cien veces sin que nadie lo mire. Anthropic recomienda además empezar por lo más simple que funcione: muchas tareas no necesitan un agente.',
      ],
      dilo: {
        termino: 'Nivel de autonomía', en: 'level of autonomy',
        define: 'Cuánto decide el sistema por sí mismo y cuánto la persona: desde responder (chat) hasta actuar en varios pasos (agente) o ejecutarse sin supervisión directa (flujo automático).',
        equipo: 'Para pensar o redactar, el chat. Para crear o cambiar archivos, un agente. Para lo que se repite cada día, un flujo.',
        tecnico: 'Elegimos el nivel de autonomía según la tarea: interacción conversacional, agente con herramientas y puntos de control, o flujo determinista con el modelo como un paso.',
        direccion: 'No todo se automatiza igual: elegimos cuánto decide la IA según el riesgo y lo que se repite el proceso.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cinco encargos de tu semana. ¿Dónde va cada uno?',
          cajas: ['Chat', 'Agente', 'Sistema'],
          items: [
            ['Ideas para la agenda de la jornada de acogida de enero.', 0, 'Pensar y redactar: una conversación.'],
            ['Renombrar y ordenar por fecha las 200 actas de la carpeta de comités.', 1, 'Actuar sobre muchos archivos en varios pasos.'],
            ['Que cada correo del buzón con una baja médica se etiquete y se avise a Nóminas.', 2, 'Se repite con cada correo, sin ti.'],
            ['Revisar si el borrador de la política de vacaciones contradice el convenio.', 0, 'Analizar dos documentos y responderte.'],
            ['Crear la web interna del programa de mentoring a partir de un documento.', 1, 'Crear archivos y una web en varios pasos.'],
          ] },
      ],
      llevate: 'Una respuesta o un texto, chat. Archivos creados o cambiados, agente. Algo que se repite solo, sistema.',
    },
    {
      id: 's2', corto: 'Cuándo', minutos: 10,
      titulo: 'Los cinco momentos de una conversación',
      pregunta: '¿Cómo pido según dónde estoy de la conversación?',
      problema: 'El texto del boletín ya está hecho, pero quieres que el segundo párrafo sea más corto. Tu primer impulso es pegar otra vez todo el contexto del plan de formación «para que lo tenga claro». O, al revés, escribir solo «mejóralo».',
      idea: [
        'Una conversación tiene cinco momentos y cada uno se pide de una forma. <strong>Empezar</strong>: todo el contexto (objetivo, datos, formato, límites y cómo se comprueba). <strong>Continuar</strong> otro día: apuntar a dónde está el estado, sin reescribirlo. <strong>Mejorar</strong> algo que ya existe: qué cambia, cómo lo reconocerás y qué no tocar. <strong>Corregir</strong>: qué está mal, dónde y cómo debería ser. <strong>Cerrar</strong>: dejar el estado por escrito para la próxima vez.',
        'Solo el primer mensaje necesita todo el contexto. Después, cada mensaje es <strong>un cambio sobre lo que ya hay</strong>. Los dos errores más comunes son simétricos: escribir cada mensaje como si fuera el primero, y pedir «mejóralo» sin decir qué ni cómo.',
      ],
      visual: { tipo: 'flujo', items: [
        ['Empezar', 'Todo: objetivo, datos, formato, límites y comprobación.'],
        ['Continuar', '«Lee el estado» y qué toca hoy.'],
        ['Mejorar o corregir', 'Qué cambia, cómo lo reconoceré y qué no tocar.'],
        ['Cerrar', 'El estado, por escrito.'],
      ] },
      porDentro: [
        'Dentro de una conversación, Claude ya tiene delante todo lo anterior: su <strong>ventana de contexto</strong> incluye tus mensajes y sus respuestas. Repetir el contexto no le informa de nada nuevo; solo añade texto que compite por su atención (lo verás a fondo en la lección 01.3). Lo que sí necesita es saber qué cambia.',
        'Entre conversaciones, en cambio, empieza de cero: no recuerda la sesión anterior salvo que la herramienta guarde memoria. Por eso, en los agentes, la guía de buenas prácticas de Claude Code recomienda guardar lo importante en archivos que se leen al empezar (como CLAUDE.md) y limpiar la conversación entre tareas. Cerrar bien es lo que permite que el siguiente «continuar» sea una sola línea.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['En Claude Code, sobre la web que ya funciona: «Mejora la página de inicio».',
         'En la página de inicio, las tarjetas de módulos se ven todas iguales y no sé cuál toca.\nQuiero que el módulo en curso destaque y muestre su avance.\nNo cambies el menú lateral ni los colores.\nAntes de tocar nada, dime qué archivos cambiarás.\nAl terminar, enséñame una captura a 1280 y a 390 px.',
         'es una petición de mejora: qué cambia (el módulo en curso destaca), cómo lo reconocerás (las capturas) y qué no tocar (menú y colores). No repite el contexto del proyecto, que el agente ya tiene en sus archivos.'],
      ] },
      dilo: {
        termino: 'Gestión del estado de la conversación', en: 'conversation state management',
        define: 'Decidir qué información arrastra cada mensaje y dónde se guarda entre sesiones, para que el modelo tenga lo necesario sin repetir ni perder contexto.',
        equipo: 'El primer mensaje lleva todo; después, solo lo que cambia. Y al terminar, dejamos por escrito dónde estamos.',
        tecnico: 'El contexto vive en la ventana durante la sesión y en archivos persistentes entre sesiones; cada turno se formula como un cambio sobre el estado, no como una petición nueva.',
        direccion: 'Trabajamos con la IA por fases que se pueden retomar: nada depende de que alguien recuerde lo que se habló ayer.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cuatro mensajes. ¿En qué momento estás en cada uno?',
          cajas: ['Empezar', 'Continuar', 'Mejorar', 'Cerrar'],
          items: [
            ['«Lee CLAUDE.md y progreso.md. Resume en tres líneas dónde estamos. Hoy toca la fase 3.»', 1, 'Apunta al estado guardado, no lo reescribe.'],
            ['«Necesito un texto de 200 palabras para el boletín sobre el plan de formación 2027, para toda la plantilla…»', 0, 'Primer mensaje: lleva todo el contexto.'],
            ['«Acorta el segundo párrafo a tres líneas. Mantén las fechas.»', 2, 'Un cambio sobre lo que ya existe.'],
            ['«Resume lo decidido hoy y lo pendiente en progreso.md.»', 3, 'Deja el estado por escrito.'],
          ] },
      ],
      llevate: 'Solo el primer mensaje lleva todo el contexto. Después, pide cambios: qué cambia, cómo lo reconocerás y qué no tocar.',
    },
    {
      id: 's3', corto: 'Delegar', minutos: 10,
      titulo: 'Delegar: el encargo con criterio de terminado',
      pregunta: '¿Qué tiene que llevar una petición cuando Claude va a actuar sin mí?',
      problema: 'Le das a Claude acceso a la carpeta y escribes: «Mira la carpeta de altas y a ver qué puedes hacer». El agente hace algo: crea un Excel, quizá renombra archivos… y no sabes si el total cuadra ni si ha tocado los originales.',
      idea: [
        'Hay una regla que resume la lección: <strong>cuanto menos vas a estar en el bucle, más tiene que llevar la petición</strong>. En el chat corriges en cada respuesta. En un agente, Claude da varios pasos seguidos y tú solo revisas al principio (el plan) y al final (el resultado).',
        'Por eso un encargo a un agente lleva cuatro piezas que una pregunta de chat no necesita. <strong>Terminado cuando</strong>: una comprobación verificable («el total coincide con la suma de los doce archivos»). <strong>Qué no tocar</strong>, con su porqué. <strong>Plan antes de actuar</strong>. E <strong>informe final</strong>: qué ha hecho, cómo lo ha comprobado y qué queda.',
      ],
      porDentro: [
        'La guía de agentes de Anthropic insiste en tres salvaguardas: <strong>condiciones de parada</strong> (para que el agente sepa cuándo terminar), <strong>entornos aislados</strong> para probar (trabajar con copias, no con los originales) y <strong>puntos de revisión humana</strong> en los que el agente se detiene a esperar tu visto bueno. El «terminado cuando», el «no toques» y el «plan antes de actuar» son esas tres salvaguardas escritas en tu idioma.',
        'El informe final cierra el círculo: un agente tiende a contar poco de lo que ha hecho si no se le pide. Pedir qué comprobó y qué no ha podido comprobar convierte «confía en mí» en evidencia revisable.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['A Claude, con acceso a la carpeta: «Mira la carpeta de altas y a ver qué puedes hacer».',
         'En la carpeta «Altas 2026» hay un CSV por mes exportado del sistema de RR. HH.\nCrea un único Excel con una pestaña por mes y otra con el total por departamento.\nTerminado cuando: el total de altas coincide con la suma de los 12 archivos.\nNo modifiques ni borres los originales.\nAntes de empezar, dime tu plan en tres pasos.\nAl acabar, dime el total y si algún mes tenía columnas distintas.',
         'resultado concreto, criterio de terminado verificable, qué no tocar, plan antes de actuar e informe final con la cifra de control.'],
      ] },
      dilo: {
        termino: 'Persona en el circuito', en: 'human in the loop',
        define: 'Diseño en el que una persona revisa y aprueba en puntos definidos (el plan, las acciones que no se pueden deshacer, el resultado) antes de que el agente siga.',
        equipo: 'Al delegar en un agente, le decimos cuándo está terminado, qué no puede tocar y le pedimos el plan antes de empezar.',
        tecnico: 'Definimos condición de parada verificable, alcance restringido a copias y puntos de aprobación humana; exigimos un informe con la evidencia de cada comprobación.',
        direccion: 'La IA puede hacer trabajo de varios pasos, pero con controles: sabemos cuándo para, qué no toca y quién da el visto bueno.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Este encargo a un agente tiene una línea que hará que no puedas saber si ha terminado bien. ¿Cuál?',
          lineas: [
            'En la carpeta «Bajas 2026» hay un CSV por mes exportado del sistema de RR. HH.',
            'Crea un Excel con el total de bajas por motivo y por mes.',
            'Terminado cuando: lo tengas todo listo.',
            'No modifiques ni borres los originales.',
          ],
          fallo: 2,
          porque: '«Lo tengas todo listo» no se puede comprobar: es la opinión del agente sobre su propio trabajo.',
          arreglo: '«Terminado cuando: el total de bajas del Excel coincide con la suma de las filas de los 12 CSV.»' },
      ],
      llevate: 'Cuanto menos vas a estar en el bucle, más lleva la petición: terminado cuando, qué no tocar, plan antes de actuar e informe final.',
    },
  ],

  taller: {
    intro: 'Primero, la tercera petición de tu responsable, la del buzón, para pensarla sin ayuda. Después, tus casos reales.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para la mejora de un informe que ya funciona en tu proyecto (con un agente).',
        original: 'Mejora el informe mensual de absentismo.',
        modelo: 'En el informe mensual de absentismo (informes/absentismo.xlsx), ahora la pestaña «Resumen» mezcla horas y días y el comité no la entiende.\nQuiero que el resumen muestre solo días, con una fila por departamento y el total.\nLo reconoceré porque el total coincide con la suma de la pestaña «Datos».\nNo cambies las pestañas de datos ni las fórmulas de origen.\nAntes de tocar nada, dime qué celdas vas a cambiar y tu plan en tres pasos.',
        mira: [
          'Dice qué parte cambia y qué pasa hoy.',
          'Dice el resultado concreto que quieres.',
          'Dice cómo reconocerás que está bien (una cifra que cuadra).',
          'Dice qué no se toca y pide el plan antes de actuar.',
        ] },
    ],
  },

  practica: [
    ['Clasifica tu semana', 'Escribe diez cosas que has pedido a Claude esta semana y marca dónde deberían haber ido: chat, agente o sistema.', 5],
    ['Reescribe una mejora', 'Toma una petición vaga que hayas hecho («mejora esto») y reescríbela con la plantilla de mejora.', 10],
    ['Escribe un encargo completo', 'Para una tarea de varios archivos, escribe el encargo con la plantilla: objetivo, terminado cuando, qué no tocar e informe final. Pruébalo con copias.', 15],
    ['Prueba el selector', 'Abre el selector de prompts con tres situaciones reales tuyas y compara su plantilla con lo que habrías escrito.', 5],
  ],
  entregable: {
    titulo: 'Tu brújula: dónde va cada trabajo y un encargo completo',
    enunciado: 'Haz el mapa de tu trabajo con IA: diez tareas reales de tu semana clasificadas en chat, agente o sistema, y un encargo completo para la tarea de agente que más tiempo te ahorraría. Datos ficticios o copias.',
    entrega: [
      'Diez tareas con su sitio (chat, agente o sistema) y el motivo en una línea.',
      'El encargo completo para una de las tareas de agente: objetivo, terminado cuando, qué no tocar, plan e informe final.',
      'Una tarea que hoy haces a mano y podría ser un sistema, con lo que tendría que comprobar el proceso.',
    ],
    rubrica: [
      ['Clasificación', 'Elige el sitio por costumbre o por la herramienta que conoce.', 'Elige según el resultado: respuesta, archivos o repetición.', 'Y señala el riesgo típico de cada sitio en sus tareas.'],
      ['Encargo', 'Sin criterio de terminado o con uno que no se puede comprobar.', 'Terminado cuando verificable, qué no tocar e informe final.', 'Y plan antes de actuar, con una cifra de control.'],
      ['Sistema', 'Propone automatizar algo que no se repite.', 'Tarea repetida con una salida definida.', 'Y dice quién revisa los casos que el proceso no sabe resolver.'],
    ],
    revisar: 'Actúa como arquitecto de IA que asesora a un equipo de RR. HH. Evalúa mi brújula con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<brujula>\n[pega aquí tus diez tareas, el encargo y la tarea candidata a sistema]\n</brujula>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué tarea he clasificado peor y dónde debería ir.',
  },

  errores: [
    ['Pedir en el chat trabajo que requiere actuar sobre muchos archivos.', 'Un agente, sobre una carpeta con copias.'],
    ['Repetir todo el contexto en cada mensaje.', 'Pedir cambios: qué, cómo lo reconoceré y qué no tocar.'],
    ['Delegar sin criterio de terminado.', 'Una comprobación verificable, no «cuando esté listo».'],
    ['Copiar un prompt de agente dentro de un flujo.', 'Prompt de sistema con salida exacta; mira el sello de cada plantilla.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Pides un cambio sobre algo que ya existe",
        "frase": "«Cambia [qué]; lo reconoceré porque [señal]; no toques [lo que está bien].»",
        "evita": "Repetir todo el contexto o que cambie lo que no pediste."
      },
      {
        "cuando": "Delegas en un agente",
        "frase": "«Terminado cuando: [comprobación que puedas hacer tú].»",
        "evita": "Que te diga «listo» sin que puedas comprobarlo."
      },
      {
        "cuando": "El agente trabaja cerca de archivos importantes",
        "frase": "«No toques [carpeta o archivo], porque [motivo].»",
        "evita": "Cambios en lo que no debía tocar."
      },
      {
        "cuando": "Antes de que un agente actúe",
        "frase": "«Propón un plan antes de cambiar nada y espera mi visto bueno.»",
        "evita": "Que actúe sobre una idea equivocada."
      },
      {
        "cuando": "Al cerrar un encargo",
        "frase": "«Resume qué has hecho, cómo lo has comprobado y qué queda pendiente.»",
        "evita": "No saber qué ha pasado mientras no mirabas."
      }
    ],
    "ejemplos": [
      [
        "(En el chat) Revisa las 40 hojas de la carpeta y corrige los formatos de fecha.",
        "OBJETIVO\nQue las 40 hojas de /informes usen fechas AAAA-MM-DD.\nTERMINADO CUANDO\nNinguna hoja tiene otro formato de fecha.\nNO HAGAS\nNo cambies /originales.\nAL TERMINAR\nLista de hojas cambiadas y cómo lo has comprobado.",
        "cambiar muchos archivos es trabajo de agente: con criterio de terminado, qué no tocar e informe final."
      ],
      [
        "No, así no. Vuelve a hacerlo mejor, más claro, con todo lo que te dije al principio…",
        "Cambia la conclusión para que empiece por la cifra principal; mantén las tres secciones; el resto, igual.",
        "una corrección dice qué cambia y qué se queda, sin repetir todo el contexto."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Cada mañana llegan correos de clientes y quieres que cada uno se clasifique solo, sin que intervengas. ¿Dónde va el prompt?",
        "o": [
          [
            "En el chat",
            false,
            "En el chat decides tú cada vez; aquí no habrá nadie delante."
          ],
          [
            "En un agente",
            false,
            "Un agente hace un encargo sobre archivos; esto se repite igual con cada correo."
          ],
          [
            "En un sistema (un flujo o la API)",
            true,
            "Se repite igual cada vez: es un prompt de sistema dentro de un proceso, con salida exacta."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Quieres que Claude cree una web de varias páginas a partir de tu borrador. ¿Dónde?",
        "o": [
          [
            "En el chat",
            false,
            "Te daría el texto, pero no crearía ni cambiaría los archivos."
          ],
          [
            "En un agente",
            true,
            "Crear y cambiar archivos es trabajo de agente."
          ],
          [
            "En un sistema",
            false,
            "No se repite: es un encargo puntual."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Encargo a un agente. ¿Qué línea impide comprobar que ha terminado?",
        "lineas": [
          "Ordena las facturas de /entrada por proveedor.",
          "No toques /originales.",
          "Avísame cuando esté listo.",
          "Al terminar, dime cuántas has movido."
        ],
        "fallo": 2,
        "porque": "«Cuando esté listo» no se puede comprobar: es su opinión.",
        "arreglo": "«Terminado cuando: cada factura está en la carpeta de su proveedor y el total coincide con /entrada.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Chat, agente o sistema",
    "puntos": [
      "Una respuesta o un texto: chat. Crear o cambiar archivos: agente. Algo que se repite solo: sistema.",
      "Solo el primer mensaje lleva todo el contexto; después, pide cambios concretos.",
      "Cuanto menos vas a estar delante, más lleva la petición: terminado cuando, qué no tocar, plan e informe final."
    ],
    "plantilla": "Petición de mejora sobre algo que ya existe"
  },
  esencial: {
    resumen: [
      'Chat: conversas y decides tú. Agente: Claude actúa en tus archivos. Sistema: el prompt se ejecuta solo dentro de un proceso.',
      'Cinco momentos: empezar, continuar, mejorar, corregir y cerrar. Solo el primer mensaje lleva todo el contexto.',
      'Cuanto menos estés en el bucle, más lleva la petición: terminado cuando, qué no tocar, plan e informe final.',
      'Mira el sello de cada plantilla (Chat, Agente, Chat o agente, Sistema) antes de usarla.',
    ],
    tabla: { titulo: 'Si necesitas…', cab: ['Si necesitas…', 'Habla con'], filas: [
      ['Una respuesta, una idea, un texto o un análisis', 'Chat'],
      ['Que se creen o cambien archivos, una web o un proyecto', 'Agente'],
      ['Que algo se repita igual cada día o con cada correo', 'Sistema (flujo o API)'],
      ['Pensar el diseño de algo que luego construirá un agente', 'Chat para pensar, agente para construir'],
      ['No lo tienes claro', 'Pregunta en el chat cómo lo harías; si la respuesta es «crea o cambia archivos», pásalo a un agente'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Petición de mejora sobre algo que ya existe', uso: 'Cuando el proyecto, la web o el informe ya funcionan y quieres mejorar una parte.',
        texto: 'En [parte concreta: página, archivo, informe], ahora [qué pasa hoy / qué no me gusta, con un ejemplo].\nQuiero que [resultado concreto].\nLo reconoceré porque [cómo se comprueba: captura, cifra, prueba].\nNo cambies [lo que debe seguir igual].\nAntes de tocar nada, dime qué archivos vas a cambiar y tu plan en 3 pasos.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Encargo para una tarea con archivos', uso: 'Varios archivos de una carpeta y un resultado claro.',
        texto: 'En la carpeta «[carpeta]» hay [qué archivos].\n[Tarea: qué crear o cambiar].\nTerminado cuando: [comprobación verificable].\nNo modifiques ni borres [originales / carpeta].\nAntes de empezar, dime tu plan en tres pasos.\nGuarda el resultado en [dónde] con el nombre [nombre].\nAl acabar, dime [cifra de control] y cualquier archivo que no encajara.' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Siguiente paso en la misma conversación', uso: 'Para seguir sin repetir el contexto.',
        texto: 'Bien. Ahora [siguiente paso concreto].\nMantén [lo que ya está bien].\nCambia solo [qué].' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Retomar un proyecto en una sesión nueva', uso: 'Primer mensaje del día en un proyecto que ya existe.',
        texto: 'Lee CLAUDE.md y progreso.md.\nResume en 3 líneas dónde estamos y qué queda pendiente.\nHoy quiero [objetivo de la sesión].\nNo empieces hasta que confirme tu resumen.' },
      { tipo: 'Plantilla', donde: 'agente', secundaria: true, nombre: 'Informe final del agente', uso: 'Añádelo al final de cualquier encargo delegado.',
        texto: 'Al terminar, resume:\n1. Qué has hecho (archivos creados o cambiados).\n2. Cómo has comprobado que funciona.\n3. Qué no has podido comprobar o queda pendiente.\n4. Cualquier decisión que hayas tomado sin preguntarme.' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre pedir algo como chat y como agente?', 'Como pregunta (chat), Claude responde y tú actúas; como encargo (agente), Claude actúa en tus archivos o proyecto en varios pasos, en la misma conversación o en Claude Code.'],
    ['¿Qué es un prompt de «sistema» en este máster?', 'Uno que vive dentro de un flujo o de la API y se ejecuta solo, sin ti, cada vez que llega un caso.'],
    ['¿Qué tres cosas lleva una petición de mejora?', 'Qué cambia, cómo lo reconocerás y qué no se debe tocar.'],
    ['¿Qué cuatro piezas lleva un encargo a un agente?', 'Terminado cuando (verificable), qué no tocar, plan antes de actuar e informe final.'],
  ],
  masAlla: [
    ['El agente sugiere en vez de hacer, o hace de más', 'Los agentes siguen las instrucciones al pie de la letra. Si responde con sugerencias, usa un verbo de acción («cambia», «crea», «corrige»). Si hace de más, pide la solución mínima y di qué queda fuera.'],
    ['Flujos fijos o agentes', 'Anthropic distingue entre flujos de trabajo (los pasos los fija el código o tú) y agentes (el modelo decide los pasos), y recomienda empezar por lo más simple que funcione. Lo verás a fondo en el módulo 06.'],
    ['Claude con archivos y Claude Code', 'Los dos actúan como agentes. En la app de Claude no hace falta terminal y es ideal para trabajo con documentos; Claude Code es más potente para proyectos, webs y código. El sello «Agente» vale para ambos. La unión de chat y Cowork llega por planes en fechas distintas (en Team se activa por defecto el 1 de diciembre de 2026; la versión separada se retira el 1 de febrero de 2027): si aún ves «Chat» y «Cowork» por separado, Cowork es el agente.'],
    ['Aprobar sin leer', 'Cuando un agente pide permiso para una acción, lee qué va a hacer antes de aceptarlo. Es tu punto de revisión: si apruebas sin leer, desaparece.'],
  ],
  glosario: [
    ['Chat', 'Conversación en la que Claude responde y tú decides qué hacer.'],
    ['Agente', 'Claude actuando en tus archivos o proyecto en varios pasos, decidiendo él los pasos.'],
    ['Sistema', 'Prompt fijo dentro de un proceso automático que se ejecuta sin ti.'],
    ['Nivel de autonomía', 'Cuánto decide el sistema por sí mismo y cuánto la persona.'],
    ['Petición de mejora', 'Mensaje que pide un cambio sobre algo que ya existe, sin repetir el contexto inicial.'],
    ['Criterio de terminado', 'Comprobación verificable que dice cuándo un encargo está acabado.'],
    ['Persona en el circuito', 'Una persona revisa y aprueba en puntos definidos antes de que el agente siga.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Claude Help Center · Claude Cowork and chat are one Claude', 'https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude'],
    ['Claude · Set up the unified Claude experience for your Team organization', 'https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization'],
  ],
};
