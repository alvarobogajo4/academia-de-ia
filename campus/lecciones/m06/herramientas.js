// Lección 06.10 · Diseñar herramientas — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: las herramientas de un agente de consultas de plantilla sobre el sistema de RR. HH. que construirá TI.
// Fuentes verificadas el 2026-11-27: Anthropic · Writing effective tools for agents (pocas herramientas para flujos de alto impacto,
// consolidar; prefijos; nombres en vez de identificadores; response_format conciso o detallado; paginación, filtros y truncado;
// Claude Code limita las respuestas de herramientas a 25.000 tokens por defecto; errores concretos y accionables; describir como
// a una persona nueva; evaluar con tareas de varios pasos, transcripciones y conjunto de prueba aparte) y Building effective agents
// (más tiempo en las herramientas que en el prompt; rutas absolutas, «poka-yoke»).
window.LECCIONES_V5['06-06'] = {
  id: '06-06', modulo: '06', orden: 10, formato: 7,
  titulo: 'Diseñar herramientas',
  subtitulo: 'Un agente es tan bueno como sus herramientas: pocas, claras, que devuelvan lo útil y que cuesten poco contexto',
  minutos: 26, minPractica: 25, dominios: ['D4'],
  aprender: [
    ['Elegir qué herramientas crear', 'Pocas y pensadas para tareas completas, no una por cada función de un sistema.'],
    ['Escribir descripciones que el modelo entienda', 'Como para una persona nueva en el equipo: qué hace, cuándo usarla, qué espera.'],
    ['Devolver lo útil y en poco espacio', 'Nombres en vez de códigos internos, filtros, paginación y errores que dicen cómo arreglarlos.'],
  ],

  apertura: {
    encargo: [
      'TI va a construir un <strong>agente de consultas de plantilla</strong> para los responsables de equipo: «¿cuánta rotación tuvo mi área el último trimestre?», «¿quién del equipo tiene formación obligatoria pendiente?». Te piden que especifiques sus herramientas, porque tú conoces los datos del sistema de RR. HH.',
      'El prototipo de TI tiene cuatro herramientas: <strong>listar_empleados</strong> (devuelve las 4.000 filas con todas las columnas, DNI incluido), listar_bajas, listar_plantilla y calcular_division. En las pruebas, el agente mezcla periodos y una respuesta incluyó el DNI de una persona.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué cambiarías primero?',
        o: [
          ['Mejorar el prompt del agente para que no mezcle periodos ni muestre DNI', false, 'El problema está en las herramientas: le dan 4.000 filas con DNI y le obligan a encadenar tres pasos.'],
          ['Sustituir las cuatro por pocas herramientas que resuelvan tareas completas y devuelvan solo lo necesario', true, 'Una herramienta rotacion_calcular(área, desde, hasta) no puede mezclar periodos, y si no devuelve DNI, no puede mostrarlo. Sesiones 1 y 3.'],
          ['Usar un modelo más potente', false, 'Un modelo mejor sigue recibiendo 4.000 filas con DNI.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué herramientas', minutos: 9,
      titulo: 'Pocas, y para tareas completas',
      pregunta: '¿Cuántas herramientas creo y de qué tamaño?',
      problema: 'Para calcular la rotación, el agente llama a listar_bajas, después a listar_plantilla y después a calcular_division. A veces toma las bajas de un trimestre y la plantilla de otro.',
      idea: [
        'Una <strong>herramienta</strong> es una función que el agente puede llamar. El modelo solo sabe de ella lo que dicen su nombre, su descripción y sus parámetros, y solo ve lo que devuelve. Anthropic cuenta que en uno de sus agentes dedicó <strong>más tiempo a las herramientas que al prompt</strong>.',
        'La guía de Anthropic recomienda <strong>pocas herramientas pensadas para tareas completas</strong>, no una por cada función del sistema. En lugar de listar_bajas + listar_plantilla + calcular_division, una <strong>rotacion_calcular(área, desde, hasta)</strong> que hace los tres pasos con la definición del comité. Y nombres agrupados por sistema con prefijos (peopleconnect_…) para que elija bien entre muchas.',
      ],
      porDentro: [
        'Cada vez que el agente encadena herramientas pequeñas es una oportunidad de error (lección 06.1): un parámetro mal pasado, un periodo cambiado. Una herramienta que hace la tarea completa por dentro, con código, elimina esos pasos. El modelo decide <strong>qué</strong> calcular; el código decide <strong>cómo</strong>.',
        'Además, cada herramienta que el agente tiene disponible ocupa contexto con su definición. Muchas herramientas parecidas confunden y cuestan: menos y mejores.',
      ],
      dilo: {
        termino: 'Consolidación de herramientas', en: 'tool consolidation',
        define: 'Principio de diseño que agrupa varias operaciones de bajo nivel en una sola herramienta orientada a una tarea completa, para reducir llamadas, errores de encadenamiento y contexto.',
        equipo: 'En vez de tres herramientas que el agente tiene que encadenar, una que calcula la rotación entera.',
        tecnico: 'Exponemos herramientas orientadas a flujos (rotacion_calcular) en lugar de envoltorios de cada endpoint; la lógica de negocio va en código.',
        direccion: 'El agente usa operaciones de negocio ya validadas, no piezas sueltas que podría combinar mal.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El agente necesita responder «¿cuál fue la rotación de Logística en el T3?». ¿Qué herramienta es mejor?',
          o: [
            ['listar_bajas, listar_plantilla y calcular_division, para que tenga flexibilidad', false, 'Flexibilidad para equivocarse: tres pasos que puede encadenar mal.'],
            ['peopleconnect_rotacion_calcular(area, desde, hasta), que aplica la definición del comité', true, 'Una tarea completa, con la definición fijada en código.'],
            ['sql_ejecutar(consulta), para que escriba la consulta que necesite', false, 'Le da todo el acceso y le obliga a conocer el esquema y la definición.'],
          ] },
      ],
      llevate: 'Pocas herramientas para tareas completas, con prefijos por sistema. El modelo decide qué; el código, cómo.',
    },
    {
      id: 's2', corto: 'Descripciones', minutos: 8,
      recuerda: { h: 'piezas',
        p: "La descripción de la herramienta dice solo «Busca usuarios». Según 02.1, ¿qué le falta?",
        r: "Lo que necesita alguien recién llegado: para qué sirve, cuándo usarla, el formato de lo que recibe y sus límites. Lo que no le das, lo supone." },
      titulo: 'Escribir como para alguien nuevo en el equipo',
      pregunta: '¿Qué pongo en la descripción y los parámetros?',
      problema: 'La herramienta de TI tiene un parámetro «user» y la descripción «Busca usuarios». El agente le pasa a veces un nombre, a veces un correo y a veces un código.',
      idea: [
        'La guía propone describir cada herramienta <strong>como se la explicarías a una persona nueva en el equipo</strong>: qué hace, cuándo usarla y cuándo no, qué formato espera cada parámetro y un ejemplo. El modelo no tiene más contexto que ese texto.',
        'Los parámetros, <strong>inequívocos</strong>: no «user», sino «id_empleado (formato E-000000)». Y, cuando un error es peligroso, mejor <strong>hacerlo imposible</strong> que avisar de él. Anthropic cambió una herramienta para que exigiera rutas absolutas en lugar de relativas, y ese error desapareció. En calidad industrial a esto se le llama <strong>poka-yoke</strong>.',
      ],
      porDentro: [
        'Anthropic lo llama la <strong>interfaz agente-ordenador</strong>, y propone dedicarle el mismo esfuerzo que a una interfaz para personas: formatos fáciles de escribir para el modelo, cercanos a lo que ha visto en internet, sin obligarle a contar líneas ni escapar caracteres.',
      ],
      dilo: {
        termino: 'A prueba de errores', en: 'poka-yoke',
        define: 'Principio de diseño, procedente de la calidad industrial, que hace físicamente imposible cometer un error en lugar de detectarlo después (por ejemplo, exigir un formato que no admite la entrada equivocada).',
        equipo: 'Si el agente puede equivocarse en un parámetro, lo diseñamos para que no pueda.',
        tecnico: 'Parámetros tipados y validados (id_empleado con patrón E-\\d{6}, fechas ISO, rutas absolutas) en lugar de entradas libres.',
        direccion: 'Las herramientas del agente están diseñadas para que ciertos errores no puedan ocurrir.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'La ficha de una herramienta. Una línea provoca confusiones. ¿Cuál?',
          lineas: [
            'Nombre: peopleconnect_empleados_buscar',
            'Cuándo usarla: para encontrar personas de un área con un estado (activo, baja).',
            'Parámetro: user (texto)',
            'Cuándo NO usarla: para cifras agregadas; usa peopleconnect_rotacion_calcular.',
          ],
          fallo: 2,
          porque: '«user» admite un nombre, un correo o un código: el agente adivinará.',
          arreglo: 'id_empleado (formato E-000000), y un ejemplo en la descripción.' },
      ],
      llevate: 'Descripción como para alguien nuevo: qué, cuándo, cuándo no, formatos y ejemplo. Parámetros inequívocos y, si un error es peligroso, hazlo imposible.',
    },
    {
      id: 's3', corto: 'Respuestas y errores', minutos: 9,
      recuerda: { h: 'datos',
        p: "La herramienta devuelve miles de filas con DNI, dirección y salario. Según 02.6, ¿qué debería devolver?",
        r: "Solo lo que la tarea necesita. Cada columna de más gasta contexto y expone a personas sin motivo." },
      titulo: 'Devolver lo útil, en poco espacio',
      pregunta: '¿Qué debe devolver una herramienta?',
      problema: 'listar_empleados devuelve 4.000 filas con 40 columnas: DNI, dirección, salario, códigos internos. El agente solo necesitaba saber quién del equipo tiene formación pendiente.',
      idea: [
        'Lo que devuelve una herramienta <strong>entra en el contexto del modelo</strong>. Por eso: información <strong>significativa</strong> (nombres de área y de puesto, no códigos internos sin sentido), <strong>filtros</strong> y <strong>paginación</strong> en lugar de todo a la vez, y un modo <strong>conciso</strong> por defecto con uno <strong>detallado</strong> si hace falta. Claude Code, por ejemplo, limita las respuestas de herramientas a 25.000 tokens por defecto.',
        'Los <strong>errores</strong>, concretos y accionables: no «Error 400», sino «Fecha en formato dd/mm/aaaa; usa AAAA-MM-DD». Y una regla de RR. HH.: si la tarea no necesita DNI, salario o dirección, la herramienta <strong>no los devuelve nunca</strong>. Lo que no entra en el contexto no puede salir en una respuesta.',
      ],
      porDentro: [
        'Para saber si las herramientas funcionan, la guía propone <strong>evaluarlas</strong>: tareas realistas de varios pasos con resultado comprobable, leer las transcripciones de lo que hizo el agente (dónde se equivocó, qué herramienta confundió) y guardar un conjunto de pruebas aparte para no ajustarlas solo a las que ya conoces (lección 07.1).',
      ],
      dilo: {
        termino: 'Minimización de datos', en: 'data minimisation',
        define: 'Principio de protección de datos (RGPD) por el que solo se tratan los datos personales adecuados, pertinentes y limitados a lo necesario para la finalidad; aplicado a herramientas, que no devuelvan campos que la tarea no requiere.',
        equipo: 'La herramienta no devuelve DNI ni salario si la consulta no los necesita: así no pueden aparecer en una respuesta.',
        tecnico: 'Respuestas con proyección mínima de campos, modo conciso por defecto, paginación y exclusión estructural de PII no necesaria.',
        direccion: 'El agente solo accede a los datos imprescindibles para cada consulta, como exige el RGPD.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Rasgos de una herramienta. ¿Bien o mal diseñados?',
          cajas: ['Bien', 'Mal'],
          items: [
            ['Devuelve las 4.000 filas «por si acaso»', 1, 'Llena el contexto y expone datos.'],
            ['Filtros por área y estado, y 50 resultados por página', 0, 'Solo lo necesario.'],
            ['Error: «Fecha en formato dd/mm/aaaa; usa AAAA-MM-DD»', 0, 'Dice cómo corregir la llamada.'],
            ['Devuelve el código interno AR-0042 en lugar de «Logística»', 1, 'El modelo no sabe qué significa.'],
            ['No devuelve nunca DNI, dirección ni salario', 0, 'Minimización de datos.'],
          ] },
      ],
      llevate: 'Respuestas significativas, filtradas, paginadas y concisas; errores que dicen cómo corregir; y ningún dato personal que la tarea no necesite.',
    },
  ],

  taller: {
    intro: 'Primero, una herramienta para rediseñar. Después, la ficha de una herramienta tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Rediseña la herramienta listar_empleados.',
        original: 'listar_empleados()\nDescripción: Lista los empleados.\nDevuelve: todas las filas y columnas de la exportación.',
        modelo: 'Nombre: peopleconnect_empleados_buscar\nTarea: encontrar personas de un área con un estado, para consultas de responsables de equipo.\nCuándo NO usarla: para cifras agregadas (usa peopleconnect_rotacion_calcular).\nParámetros: area (nombre, p. ej. «Logística») · estado (activo | baja) · pagina (número, 50 por página)\nDevuelve (conciso): id_empleado, puesto, fecha de alta.\nErrores: área inexistente → «No existe el área X; áreas válidas: …».\nNunca devuelve: DNI, dirección, salario.',
        mira: [
          'Nombre con prefijo de sistema y una tarea concreta.',
          'Cuándo no usarla, apuntando a la alternativa.',
          'Filtros y paginación en lugar de todo.',
          'Respuesta mínima, error accionable y datos personales excluidos.',
        ] },
    ],
  },

  practica: [
    ['Rediseña una herramienta', 'Imagina «listar_empleados» sobre una exportación del sistema de RR. HH. Rediséñala con la plantilla: nombre, parámetros con formato, filtros y respuesta mínima.', 10],
    ['Escribe la descripción', 'Redacta su descripción como para un compañero nuevo, con cuándo no usarla y un ejemplo.', 10],
    ['Diseña el error', 'Escribe tres mensajes de error que digan cómo corregir la llamada.', 5],
  ],
  entregable: {
    titulo: 'Las herramientas de un agente de RR. HH.',
    enunciado: 'Para un agente que podría usar tu equipo (consultas de plantilla, dudas de vacaciones, seguimiento del onboarding), especifica sus herramientas como se las entregarías a TI.',
    entrega: [
      'La lista de herramientas (tres a cinco) y por qué esas y no más.',
      'La ficha completa de la más importante.',
      'Tres tareas de prueba de varios pasos con su resultado esperado.',
    ],
    rubrica: [
      ['Selección', 'Una por cada función del sistema.', 'Pocas, para tareas completas.', 'Y explica qué herramienta pequeña ha consolidado y por qué.'],
      ['Descripción', 'Una línea.', 'Qué, cuándo, cuándo no, formatos y ejemplo.', 'Y algún parámetro diseñado para que el error sea imposible.'],
      ['Respuesta', 'Todo, por si acaso.', 'Mínima, filtrada y paginada, con errores accionables.', 'Y excluye por diseño los datos personales que la tarea no necesita.'],
    ],
    revisar: 'Actúa como ingeniero que construye agentes y conoce el RGPD. Evalúa la especificación de estas herramientas con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<herramientas>\n[pega aquí la lista, la ficha y las tareas de prueba]\n</herramientas>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué tarea de prueba haría fallar al agente con estas herramientas.',
  },

  errores: [
    ['Una herramienta por cada función del sistema.', 'Pocas, para tareas completas.'],
    ['Descripciones de una línea.', 'Qué, cuándo, cuándo no, formatos y ejemplo.'],
    ['Devolver todo «por si acaso».', 'Solo campos útiles, con filtros y paginación.'],
    ['Errores crípticos.', 'Mensajes que dicen cómo arreglar la llamada.'],
  ],
  esencial: {
    resumen: [
      'El modelo solo ve nombre, descripción, parámetros y respuesta: cuídalos tanto como el prompt.',
      'Pocas herramientas para tareas completas (consolidación), con prefijos por sistema.',
      'Parámetros inequívocos y diseño a prueba de errores (poka-yoke).',
      'Respuestas útiles y cortas, errores accionables y minimización de datos personales.',
    ],
    tabla: { titulo: 'Con una herramienta, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['El agente encadena mal varias herramientas pequeñas', 'Únelas en una que haga la tarea completa.'],
      ['Tiene muchas herramientas parecidas', 'Prefijos por sistema y descripciones que digan cuándo no usarla.'],
      ['Las respuestas llenan el contexto', 'Filtros, paginación, truncado y modo conciso.'],
      ['Confunde un parámetro', 'Nombre inequívoco (id_empleado) y formato con ejemplo.'],
      ['Repite el mismo error', 'Que el mensaje de error diga cómo corregir la llamada.'],
      ['Un error es peligroso', 'Diseño que lo impida (validación, rutas absolutas, solo lectura).'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de una herramienta', uso: 'Antes de programar o pedir una herramienta para un agente.',
        texto: 'Nombre: [sistema]_[recurso]_[acción]  (p. ej. peopleconnect_empleados_buscar)\nTarea que resuelve: [qué consigue el agente con ella]\nCuándo usarla: [...]\nCuándo NO usarla: [usa X en su lugar]\nParámetros:\n- [nombre] ([tipo], formato [ejemplo]): [significado]\nDevuelve (modo conciso): [campos mínimos]\nDevuelve (modo detallado): [campos extra]\nLímites: máx. [n] resultados por página\nErrores: [situación] → «[mensaje que dice cómo corregir]»\nDatos personales: [qué NO devuelve nunca]' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Pedir a Claude que revise tus herramientas', uso: 'Tras probar un agente con tareas reales.',
        texto: 'Te paso las definiciones de mis herramientas y las transcripciones de [n] tareas del agente.\nIdentifica: llamadas fallidas, herramientas confundidas entre sí, respuestas demasiado largas y parámetros mal entendidos.\nPropón cambios concretos en nombres, descripciones, parámetros y respuestas, con el motivo de cada uno.' },
    ],
  },
  repaso: [
    ['¿Por qué es mejor una herramienta para una tarea completa que varias pequeñas?', 'Porque el agente se equivoca menos al no tener que encadenar pasos, y gasta menos contexto y llamadas.'],
    ['¿Cómo se escribe la descripción de una herramienta?', 'Como para una persona nueva: qué hace, cuándo usarla y cuándo no, formatos y un ejemplo.'],
    ['¿Qué significa diseñar una herramienta «a prueba de errores»?', 'Que el error sea imposible por diseño, como exigir rutas absolutas en lugar de relativas.'],
    ['¿Por qué una herramienta no debe devolver DNI si la tarea no lo necesita?', 'Porque lo que devuelve entra en el contexto y podría acabar en una respuesta: minimización de datos.'],
  ],
  masAlla: [
    ['Evaluar herramientas', 'Anthropic recomienda tareas realistas que requieran varias llamadas, ejecutarlas de forma automática, leer las transcripciones y guardar un conjunto de pruebas aparte. Lo verás en la lección 07.1.'],
    ['Que Claude mejore sus herramientas', 'La misma guía cuenta que pasaron a Claude las transcripciones de las evaluaciones para que propusiera mejoras de las herramientas, con buenos resultados. Es la plantilla secundaria de esta lección.'],
  ],
  glosario: [
    ['Herramienta', 'Función que el agente puede llamar, descrita por nombre, descripción y parámetros.'],
    ['Consolidación', 'Agrupar operaciones pequeñas en una herramienta para una tarea completa.'],
    ['Paginación', 'Devolver los resultados por partes en lugar de todos a la vez.'],
    ['A prueba de errores (poka-yoke)', 'Diseño que hace imposible un error en lugar de avisar de él.'],
  ],
  fuentes: [
    ['Anthropic · Writing effective tools for agents', 'https://www.anthropic.com/engineering/writing-tools-for-agents'],
    ['Anthropic · Building effective agents (apéndice sobre herramientas)', 'https://www.anthropic.com/engineering/building-effective-agents'],
  ],
};
