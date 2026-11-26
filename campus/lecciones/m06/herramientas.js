// Lección 06.6 · Diseñar herramientas (formato v5: solo datos)
// Fuentes: Anthropic «Writing effective tools for agents» y «Building effective agents» (verificadas el 2026-11-25).
window.LECCIONES_V5['06-06'] = {
  id: '06-06', modulo: '06', orden: 6,
  titulo: 'Diseñar herramientas',
  subtitulo: 'Un agente es tan bueno como sus herramientas: pocas, claras, que devuelvan lo útil y que cuesten poco contexto',
  minutos: 25, minPractica: 25, dominios: ['D4'],
  aprender: [
    ['Elegir qué herramientas crear', 'Pocas y pensadas para tareas completas, no una por cada función de un sistema.'],
    ['Escribir descripciones que el modelo entienda', 'Como para una persona nueva en el equipo: qué hace, cuándo usarla, qué espera.'],
    ['Devolver lo útil y en poco espacio', 'Nombres en vez de códigos internos, filtros, paginación y errores que dicen cómo arreglarlos.'],
  ],
  idea: {
    texto: [
      'Una <strong>herramienta</strong> es una función que el agente puede llamar: buscar empleados, leer una exportación, calcular un indicador. El modelo solo sabe de ella lo que dicen su <strong>nombre, su descripción y sus parámetros</strong>, y solo ve lo que <strong>devuelve</strong>. Anthropic cuenta que en uno de sus agentes dedicó más tiempo a las herramientas que al prompt: esa es la proporción correcta.',
      'Los principios son de sentido común, pero se olvidan fácilmente: <strong>pocas herramientas</strong> que resuelvan tareas completas, <strong>nombres agrupados</strong> por sistema, respuestas con <strong>información significativa</strong> (nombres, no identificadores sin sentido), <strong>poco texto</strong> (filtros y paginación) y descripciones escritas como para un compañero nuevo. Y diseñarlas para que <strong>equivocarse sea difícil</strong>.',
    ],
    visual: { tipo: 'tabla', titulo: 'Herramienta mal diseñada frente a bien diseñada', ancho: 660, cab: ['Aspecto', 'Mal', 'Bien'], filas: [
      ['Alcance', 'listar_empleados (devuelve 4.000 filas)', 'buscar_empleados(area, estado, desde) con filtros'],
      ['Nombre', 'buscar', 'peopleconnect_empleados_buscar'],
      ['Parámetros', 'user', 'id_empleado (formato E-000000)'],
      ['Respuesta', 'IDs internos y códigos de sistema', 'Área, puesto, fecha de alta: lo que el modelo necesita'],
      ['Error', '«Error 400»', '«Fecha en formato dd/mm/aaaa; usa AAAA-MM-DD»'],
    ] },
  },
  pasos: [
    ['Parte de las tareas, no del sistema', 'Lista lo que el agente tiene que conseguir y crea herramientas para eso, aunque una herramienta haga varios pasos por dentro.'],
    ['Nombra por sistema y recurso', 'Prefijos como peopleconnect_ o nomina_ ayudan al modelo a elegir entre muchas.'],
    ['Escribe la descripción como para alguien nuevo', 'Qué hace, cuándo usarla y cuándo no, formato de cada parámetro y un ejemplo.'],
    ['Recorta la respuesta', 'Solo campos útiles, filtros, paginación y un modo conciso por defecto.'],
    ['Pruébala con tareas reales', 'Varias tareas de varios pasos; lee qué hace el agente, dónde se equivoca y corrige la herramienta.'],
  ],
  regla: 'diseña cada herramienta <strong>como si el modelo fuera un compañero nuevo</strong>: sin contexto, con poco tiempo y solo con lo que le escribes.',
  antesDespues: [
    ['Tres herramientas: listar_bajas, listar_plantilla y calcular_division. El agente las encadena mal y mezcla periodos.',
     'Una herramienta rotacion_calcular(area, desde, hasta) que hace los tres pasos con la definición del comité y devuelve tasa, bajas y plantilla media.',
     'Una herramienta por tarea completa'],
    ['Una herramienta aceptaba rutas relativas y fallaba cuando el agente cambiaba de carpeta.',
     'La herramienta exige rutas absolutas: el error deja de ser posible. Es el ejemplo que da la propia guía de Anthropic.',
     'Hacer imposible el error («a prueba de fallos»)'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['El agente encadena mal varias herramientas pequeñas', 'Únelas en una que haga la tarea completa.'],
    ['Tiene muchas herramientas parecidas', 'Prefijos por sistema y descripciones que digan cuándo no usarla.'],
    ['Las respuestas llenan el contexto', 'Filtros, paginación, truncado y modo conciso.'],
    ['Confunde un parámetro', 'Nombre inequívoco (id_empleado) y formato con ejemplo.'],
    ['Repite el mismo error', 'Que el mensaje de error diga cómo corregir la llamada.'],
    ['Un error es peligroso', 'Diseño que lo impida (validación, rutas absolutas, solo lectura).'],
  ] },
  alarma: 'lo que devuelve una herramienta entra en el contexto del modelo. Si devuelve datos personales que la tarea no necesita (DNI, salario, dirección), los estás exponiendo sin motivo. Devuelve solo lo necesario.',
  errores: [
    ['Una herramienta por cada función del sistema.', 'Pocas, para tareas completas.'],
    ['Descripciones de una línea.', 'Qué, cuándo, cuándo no, formatos y ejemplo.'],
    ['Devolver todo «por si acaso».', 'Solo campos útiles, con filtros y paginación.'],
    ['Errores crípticos.', 'Mensajes que dicen cómo arreglar la llamada.'],
    ['No probarlas con tareas reales.', 'Evaluación con tareas de varios pasos y lectura de lo que hizo el agente.'],
  ],
  practica: [
    ['Rediseña una herramienta', 'Imagina «listar_empleados» sobre una exportación de People Connect. Rediséñala con la plantilla: nombre, parámetros con formato, filtros y respuesta mínima.', 10],
    ['Escribe la descripción', 'Redacta su descripción como para un compañero nuevo, con cuándo no usarla y un ejemplo.', 10],
    ['Diseña el error', 'Escribe tres mensajes de error que digan cómo corregir la llamada.', 5],
  ],
  esencial: {
    resumen: [
      'El modelo solo ve nombre, descripción, parámetros y respuesta: cuídalos como el prompt.',
      'Pocas herramientas para tareas completas, con prefijos por sistema.',
      'Respuestas útiles y cortas: nombres, filtros, paginación, modo conciso.',
      'Errores que explican la corrección y diseño que impide los fallos peligrosos.',
    ],
    tabla: { titulo: 'Lista de comprobación', cab: ['Pregunta', 'Bien si…'], filas: [
      ['¿Resuelve una tarea?', 'No es un simple envoltorio'], ['¿Nombre claro?', 'Prefijo de sistema + acción'], ['¿Parámetros inequívocos?', 'Nombre y formato con ejemplo'], ['¿Respuesta corta?', 'Filtros y paginación'], ['¿Errores útiles?', 'Dicen cómo corregir'],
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
    ['¿Qué debe decir un buen mensaje de error?', 'Qué falló y cómo corregir la llamada.'],
    ['¿Qué significa diseñar una herramienta «a prueba de fallos»?', 'Que el error sea imposible por diseño, como exigir rutas absolutas en lugar de relativas.'],
  ],
  masAlla: [
    ['La interfaz agente-ordenador', 'La guía de agentes de Anthropic propone dedicar a la interfaz con las herramientas el mismo esfuerzo que a una interfaz para personas: formatos fáciles de escribir para el modelo, cercanos a lo que ha visto en internet, sin obligarle a contar líneas o escapar texto.'],
    ['Límite de respuesta en Claude Code', 'El artículo sobre herramientas indica que Claude Code limita por defecto las respuestas de herramientas a 25.000 tokens. Es otra razón para paginar y filtrar.'],
    ['Evaluar herramientas', 'Anthropic recomienda tareas realistas de varios pasos con resultado comprobable, ejecutarlas de forma automática, leer las transcripciones y guardar un conjunto de pruebas aparte. Lo verás en la lección 07.1.'],
  ],
  glosario: [
    ['Herramienta', 'Función que el agente puede llamar, descrita por nombre, descripción y parámetros.'],
    ['Paginación', 'Devolver los resultados por partes en lugar de todos a la vez.'],
    ['A prueba de fallos', 'Diseño que hace imposible un error en lugar de avisar de él.'],
  ],
  fuentes: [
    ['Anthropic · Writing effective tools for agents', 'https://www.anthropic.com/engineering/writing-tools-for-agents'],
    ['Anthropic · Building effective agents (apéndice sobre herramientas)', 'https://www.anthropic.com/engineering/building-effective-agents'],
  ],
};
