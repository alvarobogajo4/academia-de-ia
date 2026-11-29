// Lección 04.4 · Cowork — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el dossier de horas extra para el comité de empresa, a partir de 24 exportaciones mensuales (datos ficticios).
// Fuentes verificadas el 2026-11-27: Claude Help Center · Get started with Claude Cowork (misma arquitectura que Claude Code;
// el trabajo sigue si cierras el portátil; archivos locales con la app de escritorio abierta; modos Manually approve, Automatically
// approve y Skip all approvals; el administrador decide si Auto está disponible; agrupar trabajo en una tarea) y Use Claude Cowork
// safely (carpetas conectadas; computer use no se limita a ellas; el permiso para borrados permanentes no cubre computer use).
window.LECCIONES_V5['04-04'] = {
  id: '04-04', modulo: '04', orden: 4, formato: 7,
  titulo: 'Cowork',
  subtitulo: 'El agente de Claude sin terminal: describes el resultado y él planifica y ejecuta el trabajo',
  minutos: 26, minPractica: 30, dominios: ['D1', 'D5'],
  aprender: [
    ['Entender qué es Cowork', 'La arquitectura de agente de Claude Code, sin terminal, para trabajo de varios pasos.'],
    ['Darle acceso con cuidado', 'Carpetas concretas, modos de aprobación y web limitada.'],
    ['Encargar bien', 'Resultado, alcance, puntos de revisión y evidencia.'],
  ],

  apertura: {
    encargo: [
      'El comité de empresa pide un <strong>dossier de horas extra</strong> de los dos últimos años: evolución mensual por área, las diez secciones con más horas y una presentación para la reunión. Tienes <strong>24 exportaciones mensuales</strong> del sistema de RR. HH., cada una con un formato ligeramente distinto.',
      'Hacerlo a mano te llevaría dos días. Con Cowork, describes el resultado y Claude planifica y ejecuta los pasos: unir las exportaciones, limpiarlas, calcular y preparar el Excel y la presentación. Tu carpeta Documentos tiene, además, las nóminas de tu área y las evaluaciones del desempeño.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿A qué le das acceso a Cowork?',
        o: [
          ['A Documentos entero, para que encuentre todo lo que necesite', false, 'Claude podría leer y escribir en las nóminas y las evaluaciones, que la tarea no necesita.'],
          ['A una carpeta dedicada con copias de las 24 exportaciones, sin columnas personales que no hagan falta', true, 'Acceso mínimo: solo lo que la tarea necesita, y con copias. Sesión 2.'],
          ['A nada: le pegas los datos en el chat', false, 'Con 24 archivos, Cowork trabaja mejor sobre la carpeta; lo importante es cuál le das.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es', minutos: 8,
      titulo: 'Describes el resultado; Claude hace los pasos',
      pregunta: '¿En qué se diferencia Cowork del chat?',
      problema: 'En el chat tendrías que pedir cada paso: «une estos archivos», «ahora limpia», «ahora calcula»… y revisar cada respuesta. Son 24 exportaciones y una docena de pasos.',
      idea: [
        '<strong>Cowork</strong> usa la misma arquitectura de agente que Claude Code, pero sin terminal. Describes el <strong>resultado</strong> que quieres y Claude planifica y ejecuta el trabajo de varios pasos: abrir archivos, ejecutar código, crear documentos. Según el centro de ayuda, el trabajo sigue aunque cierres el portátil.',
        'Hay una condición: para trabajar con <strong>archivos de tu ordenador</strong>, la app de escritorio tiene que estar abierta, y Claude solo lee y escribe en las <strong>carpetas que conectas</strong>. Es la diferencia práctica con el chat: no le das archivos uno a uno, le das un espacio de trabajo.',
      ],
      porDentro: [
        'Un agente trabaja en un <strong>bucle</strong>: decide un paso, lo ejecuta con una herramienta, mira el resultado y decide el siguiente, hasta cumplir el objetivo (lo verás a fondo en el módulo 06). Por eso un encargo a Cowork se parece más a un encargo a una persona que a una pregunta: qué quieres, dónde, con qué límites y cuándo debe pararse a consultarte.',
        'Esa autonomía es la ventaja y el riesgo. Lo que hace en diez pasos sin preguntarte lo hace con el acceso que le hayas dado. De ahí que la sesión 2 trate del acceso y los modos.',
      ],
      dilo: {
        termino: 'Agente', en: 'agent',
        define: 'Sistema de IA que, a partir de un objetivo, decide y ejecuta por sí mismo una secuencia de acciones con herramientas, observando el resultado de cada una, hasta completar la tarea.',
        equipo: 'Con Cowork le encargo el resultado, no cada paso; yo reviso los puntos clave.',
        tecnico: 'Cowork es un agente con la arquitectura de Claude Code: bucle de herramientas sobre las carpetas conectadas, en un entorno aislado.',
        direccion: 'Trabajos de dos días se preparan en horas, con una persona revisando los puntos de control.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué tarea encaja mejor en Cowork?',
          o: [
            ['Una pregunta rápida sobre cómo se calcula la rotación', false, 'Es una respuesta, no un trabajo de varios pasos: chat.'],
            ['Unir 24 exportaciones, calcular horas extra por área y preparar un Excel y una presentación', true, 'Varios pasos con tus archivos y un resultado concreto.'],
            ['Un proyecto de código que vas a mantener durante meses', false, 'Para eso está Claude Code (lección 06.3), con git y pruebas.'],
          ] },
      ],
      llevate: 'Cowork = agente sin terminal: describes el resultado y planifica y ejecuta los pasos en las carpetas que conectas.',
    },
    {
      id: 's2', corto: 'Acceso y modos', minutos: 9,
      titulo: 'Una carpeta dedicada y el modo justo',
      pregunta: '¿Cuánto acceso y cuánta autonomía le doy?',
      problema: 'Vas a conectar una carpeta y elegir un modo. Es la primera vez que haces esta tarea con Cowork, y los datos son de horas extra por persona.',
      idea: [
        'El acceso se da por <strong>carpetas</strong>. El centro de ayuda recomienda no dar acceso a archivos sensibles y usar una <strong>carpeta dedicada con copia de seguridad</strong>. En tu caso: Cowork-Comite/ con copias de las 24 exportaciones, sin nombres si no hacen falta.',
        'Y hay tres modos: <strong>aprobar manualmente</strong> (apruebas tú cada acción), <strong>aprobar automáticamente</strong> (sigue salvo que una comprobación automática marque la acción como arriesgada) y <strong>saltar todas las aprobaciones</strong>. En empresa, el administrador decide si el modo automático está disponible. Para una tarea nueva con datos de personas: manual.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Los modos de Cowork', items: [
        ['Aprobar manualmente', 'Tú apruebas cada acción.', 'Tareas nuevas o con datos delicados'],
        ['Aprobar automáticamente', 'Sigue salvo que una comprobación marque riesgo.', 'Tareas conocidas, si la empresa lo permite'],
        ['Saltar aprobaciones', 'Sin comprobaciones.', 'Casi nunca; nunca con datos de personas'],
      ] },
      porDentro: [
        'Cowork pide tu permiso explícito antes de <strong>borrar archivos de forma permanente</strong>. Pero el centro de ayuda hace dos avisos: el <strong>uso del ordenador</strong> (computer use, cuando Claude maneja aplicaciones de tu pantalla) no se limita a las carpetas conectadas, y esa protección contra borrados no lo cubre.',
        'Por eso el uso del ordenador se activa solo cuando hace falta y vigilando. Las carpetas conectadas son un límite para los archivos, no para todo lo que puede hacer un agente con acceso a tu pantalla.',
      ],
      dilo: {
        termino: 'Autonomía graduada', en: 'graduated autonomy',
        define: 'Práctica de aumentar el margen de acción de un agente de forma progresiva, a medida que demuestra un comportamiento fiable en una tarea, en lugar de concederle autonomía completa desde el principio.',
        equipo: 'Las tareas nuevas, en modo manual; cuando ya la conocemos, más autonomía.',
        tecnico: 'Acceso por carpeta dedicada, modo manual en tareas nuevas y automático solo tras varias ejecuciones sin incidencias y si la organización lo permite.',
        direccion: 'La IA gana autonomía tarea a tarea, a medida que demuestra que funciona.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué modo usarías en cada caso?',
          cajas: ['Aprobar manualmente', 'Aprobar automáticamente'],
          items: [
            ['Primera vez que preparas el dossier de horas extra', 0, 'Tarea nueva con datos de personas.'],
            ['Renombrar los informes mensuales como hiciste las últimas cinco veces, sin datos personales', 1, 'Tarea conocida y de bajo riesgo, si tu empresa lo permite.'],
            ['Una tarea que usa el ordenador fuera de las carpetas conectadas', 0, 'El uso del ordenador no se limita a las carpetas.'],
            ['Limpiar la carpeta de trabajo borrando archivos intermedios', 0, 'Borrar merece ver cada acción.'],
          ] },
      ],
      llevate: 'Carpeta dedicada con copias, nunca la de datos sensibles. Modo manual al principio; la autonomía se gana tarea a tarea.',
    },
    {
      id: 's3', corto: 'Encargar bien', minutos: 9,
      titulo: 'Resultado, límites, punto de revisión y evidencia',
      pregunta: '¿Qué tiene un buen encargo a Cowork?',
      problema: 'Escribes «prepara el dossier de horas extra para el comité». Cowork empieza, y una hora después tienes una presentación de 25 diapositivas con un cálculo que no es el que usa el comité.',
      idea: [
        'Un buen encargo a un agente tiene cuatro partes. El <strong>resultado</strong> concreto, con formato. El <strong>alcance</strong>: en qué carpeta trabaja, dónde deja los resultados y qué no toca. Un <strong>punto de revisión</strong>: antes del paso caro (la presentación), que te enseñe lo intermedio (el Excel) y espere. Y la <strong>evidencia</strong> al final: qué archivos ha creado y qué comprobaciones ha hecho.',
        'El punto de revisión es lo que más ahorra: si la definición de horas extra está mal, lo ves en el Excel, antes de que se construyan 25 diapositivas encima.',
      ],
      porDentro: [
        'El centro de ayuda recomienda también <strong>agrupar el trabajo relacionado en una sola tarea</strong>, en lugar de varias, para usar mejor los límites de uso (lección 04.6). Un encargo completo con su punto de revisión es justo eso: una tarea con una pausa, no cinco tareas sueltas.',
        'Y si mezclas documentos de fuera (una web, un PDF recibido) con tus datos internos, recuerda la inyección de instrucciones (lección 04.1): limita la web a sitios de confianza y no combines en la misma carpeta contenido externo y datos sensibles.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Prepara el dossier de horas extra para el comité.',
         'Resultado: un Excel con las horas extra mensuales por área de los últimos 24 meses y las 10 secciones con más horas, y una presentación de 6 diapositivas con la skill de marca.\nTrabaja solo en Cowork-Comite/; deja los resultados en salidas/. No borres ni sobrescribas las exportaciones.\nHoras extra = columna HORAS_EXTRA de cada exportación; no incluyas horas complementarias.\nAntes de crear la presentación, enséñame el Excel y espera mi visto bueno.\nAl terminar: lista de archivos creados y la comprobación de que el total de cada mes cuadra con su exportación.',
         'resultado concreto, alcance, definición, un punto de revisión antes de lo caro y la evidencia al final.'],
      ] },
      dilo: {
        termino: 'Punto de control humano', en: 'human-in-the-loop checkpoint',
        define: 'Momento predefinido de un proceso automatizado en el que el agente se detiene, presenta un resultado intermedio y espera la validación de una persona antes de continuar.',
        equipo: 'Antes de la presentación, Cowork me enseña el Excel: si algo está mal, se corrige ahí.',
        tecnico: 'Encargo con checkpoint previo a la fase de generación y evidencia de verificación por mes.',
        direccion: 'Una persona valida los datos antes de que se prepare la presentación.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena las partes del encargo a Cowork.',
          pasos: [
            ['El resultado concreto, con formato', 'qué quieres obtener.'],
            ['El alcance: carpeta, dónde dejar resultados y qué no tocar', 'acceso mínimo.'],
            ['El punto de revisión antes del paso caro', 'el Excel antes de la presentación.'],
            ['La evidencia al terminar', 'archivos creados y comprobaciones.'],
          ] },
      ],
      llevate: 'Resultado, alcance, punto de revisión y evidencia. Agrupa el trabajo en una tarea y revisa antes del paso caro.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo vago para convertir en uno bueno. Después, tu primera tarea con Cowork.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo a Cowork.',
        original: 'Ordena mis informes de Documentos y haz un resumen de todo.',
        modelo: 'Resultado: los 30 informes de Cowork-Informes/ renombrados como AAAA-MM_tipo.xlsx y un índice.xlsx con fecha, tipo y una línea de contenido de cada uno.\nTrabaja solo en Cowork-Informes/ (son copias). No borres nada.\nAntes de renombrar, enséñame la lista de nombres nuevos y espera mi visto bueno.\nAl terminar: lista de archivos renombrados y cualquier informe que no hayas podido clasificar.',
        mira: [
          '«Documentos» se cambia por una carpeta dedicada con copias.',
          '«Ordena» se concreta: patrón de nombre e índice.',
          'Punto de revisión antes de renombrar.',
          'Evidencia al terminar, incluido lo que no pudo hacer.',
        ] },
    ],
  },

  practica: [
    ['Prepara tu carpeta', 'Crea Cowork-RRHH/ con copias ficticias de tres informes.', 5],
    ['Primer encargo', 'Con la plantilla, pide renombrar y crear un índice, en modo Manual. Revisa cada acción.', 15],
    ['Encargo con revisión', 'Pide un análisis y una presentación con un punto de revisión intermedio.', 10],
  ],
  entregable: {
    titulo: 'Tu primer encargo a Cowork',
    enunciado: 'Elige una tarea de varios pasos de tu trabajo (un dossier para el comité, el informe trimestral, ordenar y resumir documentos) y prepárala para Cowork con datos ficticios: la carpeta, el modo y el encargo.',
    entrega: [
      'La carpeta dedicada: qué copias contiene y qué queda fuera.',
      'El modo elegido y por qué.',
      'El encargo con resultado, alcance, punto de revisión y evidencia.',
    ],
    rubrica: [
      ['Acceso', 'Carpetas amplias o con datos sensibles.', 'Carpeta dedicada con copias.', 'Y sin columnas personales que la tarea no necesite.'],
      ['Modo', 'Saltar aprobaciones.', 'Manual en tarea nueva.', 'Y dice cuándo pasaría a automático.'],
      ['Encargo', '«Prepara el dossier».', 'Resultado, alcance, revisión y evidencia.', 'Y la definición del cálculo, para que la revisión sea rápida.'],
    ],
    revisar: 'Actúa como responsable de datos de RR. HH. que va a autorizar esta tarea de Cowork. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<tarea>\n[pega aquí la carpeta, el modo y el encargo]\n</tarea>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué es lo peor que podría hacer el agente con este acceso.',
  },

  errores: [
    ['Conectar carpetas enteras con datos sensibles.', 'Carpeta dedicada con copias.'],
    ['Empezar saltando aprobaciones.', 'Manual hasta conocer la tarea.'],
    ['Encargos sin resultado concreto.', 'Resultado, alcance, revisión y evidencia.'],
    ['Activar el uso del ordenador sin vigilar.', 'Solo cuando haga falta: no se limita a las carpetas.'],
  ],
  esencial: {
    resumen: [
      'Cowork = agente de Claude Code sin terminal: describes el resultado y planifica y ejecuta los pasos.',
      'Archivos locales: app de escritorio abierta y solo carpetas conectadas; el uso del ordenador no se limita a ellas.',
      'Modos: aprobar manualmente, automáticamente o saltar aprobaciones. Autonomía graduada.',
      'Encargo: resultado, alcance, punto de revisión antes del paso caro y evidencia al final.',
    ],
    tabla: { titulo: 'Con Cowork, si la tarea…', cab: ['Si la tarea…', 'Haz esto'], filas: [
      ['Es de varios pasos con tus archivos', 'Cowork con carpeta dedicada.'],
      ['Es nueva o con datos delicados', 'Aprobar manualmente.'],
      ['Ya la has hecho varias veces sin problemas', 'Aprobar automáticamente, si tu empresa lo permite.'],
      ['Necesita internet', 'Solo sitios de confianza.'],
      ['Necesita el uso del ordenador', 'Activarlo solo entonces y vigilar.'],
      ['Es un proyecto de código', 'Claude Code (lección 06.3).'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Encargo a Cowork', uso: 'Tareas de varios pasos con tus archivos.',
        texto: 'Resultado: [qué quiero obtener, con formato].\nTrabaja solo en la carpeta [nombre]; deja los resultados en [subcarpeta].\nNo borres ni sobrescribas archivos originales.\n[Definición o regla clave del cálculo].\nAntes de [paso importante], enséñame [lo intermedio] y espera mi visto bueno.\nAl terminar: lista de archivos creados y comprobaciones hechas.' },
    ],
  },
  repaso: [
    ['¿Qué necesita Cowork para trabajar con tus archivos?', 'La app de escritorio abierta y las carpetas conectadas; solo lee y escribe en ellas.'],
    ['¿Qué modo usarías en una tarea nueva con datos de RR. HH.?', 'Aprobar manualmente.'],
    ['¿Se limita el uso del ordenador a las carpetas conectadas?', 'No: por eso se activa solo cuando hace falta y vigilando.'],
    ['¿Para qué sirve el punto de revisión?', 'Para validar lo intermedio antes del paso caro y no construir sobre un error.'],
  ],
  masAlla: [
    ['Mismo motor que Claude Code', 'Todo lo del módulo 06 aplica: encargos con resultado comprobable, puntos de revisión y límites. Cowork te lo da sin terminal.'],
    ['Herramientas que siempre preguntan', 'En los permisos de los conectores de Cowork puedes marcar herramientas para que pregunten siempre, incluso en los modos con menos aprobaciones.'],
    ['Control de la empresa', 'En planes de equipo y empresa, el administrador decide si el modo de aprobación automática está disponible.'],
  ],
  glosario: [
    ['Cowork', 'Agente de Claude para tareas de varios pasos, sin terminal.'],
    ['Carpeta conectada', 'Carpeta de tu ordenador a la que das acceso a Cowork.'],
    ['Autonomía graduada', 'Dar más margen al agente a medida que demuestra fiabilidad.'],
    ['Punto de control humano', 'Pausa en la que el agente espera la validación de una persona.'],
  ],
  fuentes: [
    ['Claude Help Center · Get started with Claude Cowork', 'https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork'],
    ['Claude Help Center · Use Claude Cowork safely', 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely'],
  ],
};
