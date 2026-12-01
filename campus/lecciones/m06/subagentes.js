// Lección 06.4 · Subagentes — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el informe trimestral de movilidad internacional a partir de unos 40 expedientes (ficticios).
// Fuente verificada el 2026-11-27: Claude Code · Subagents (contexto propio y resumen de vuelta; de serie Explore y Plan de solo
// lectura, con el modelo de la conversación, y general-purpose; Explore y Plan arrancan sin CLAUDE.md ni estado de git; sin «tools»
// hereda todas las herramientas; sin «model» usa el de la conversación; un subagente propio con el mismo nombre sustituye al de serie;
// prioridad: gestionados, --agents, proyecto, usuario, plugins).
window.LECCIONES_V5['06-04'] = {
  id: '06-04', modulo: '06', orden: 4, formato: 7,
  titulo: 'Subagentes',
  subtitulo: 'Especialistas con su propio contexto, sus herramientas y sus permisos, que devuelven solo un resumen',
  minutos: 28, minPractica: 55, dominios: ['D1', 'D2'],
  aprender: [
    ['Entender para qué sirven', 'Sacar del contexto principal el trabajo ruidoso, limitar herramientas y especializar.'],
    ['Escribir uno', 'Un archivo Markdown con nombre, descripción, herramientas y modelo, y sus instrucciones.'],
    ['Decidir cuándo compensa', 'Frente a hacerlo en la conversación principal o con una skill.'],
  ],

  apertura: {
    encargo: [
      'Cada trimestre preparas el <strong>informe de movilidad internacional</strong> para dirección a partir de unos <strong>40 expedientes de asignación</strong>: carta de asignación, país, fechas de inicio y fin, anexos. Formatos distintos, documentos largos.',
      'Hasta ahora lo hacías en la conversación principal de Claude Code. A mitad del trabajo, el contexto ya estaba lleno de expedientes, Claude empezaba a olvidar lo que habíais acordado sobre el informe y, para colmo, revisaba sus propias cifras.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué harías con la lectura de los 40 expedientes?',
        o: [
          ['Leerlos en la conversación principal, de diez en diez', false, 'El contexto se sigue llenando, solo que más despacio.'],
          ['Delegarla en un especialista con su propio contexto, que devuelva solo una tabla', true, 'Es un subagente: lee aparte y a tu conversación solo vuelve el resumen. Sesión 1.'],
          ['Pedir a Claude que resuma cada expediente en una línea antes de seguir', false, 'Los resúmenes siguen entrando en tu contexto, y los expedientes también al leerlos.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué son', minutos: 9,
      recuerda: { h: 'justo',
        p: "No quieres que cuarenta documentos largos ocupen la conversación donde vas a redactar. Según 01.3, ¿qué haces con las partes independientes?",
        r: "El contexto es un presupuesto: las partes independientes van a subtareas con contexto limpio, y vuelve solo el resumen." },
      titulo: 'Trabajo aparte, resumen de vuelta',
      pregunta: '¿Qué es un subagente y qué gano con él?',
      problema: 'Necesitas que alguien lea los 40 expedientes, pero no quieres que todo ese texto ocupe la conversación donde vas a redactar el informe.',
      idea: [
        'Un <strong>subagente</strong> es un asistente especializado con <strong>su propia ventana de contexto</strong>, sus instrucciones, sus herramientas y sus permisos. Claude le delega una tarea, el subagente trabaja aparte y a la conversación principal solo vuelve <strong>un resumen</strong>. Todo lo que leyó por el camino no ocupa tu contexto.',
        'Claude Code trae algunos de serie: <strong>Explore</strong> (solo lectura, para buscar en el proyecto), <strong>Plan</strong> (investigación de solo lectura) y uno de <strong>propósito general</strong> con todas las herramientas. Y puedes escribir los tuyos: un lector de expedientes, un revisor de cifras.',
      ],
      visual: { tipo: 'flujo', titulo: 'Cómo trabaja un subagente', items: [
        ['Tú', 'Pides la tabla de los 40 expedientes.'],
        ['Claude', 'Lee las descripciones y delega en «lector-expedientes».'],
        ['Subagente', 'En su propio contexto lee los expedientes (solo lectura).'],
        ['Claude', 'Recibe solo la tabla: 40 filas, 3 con FALTA.'],
      ] },
      porDentro: [
        'El contexto de la conversación principal es un recurso escaso (lección 01.3): cada expediente leído compite con lo que habéis acordado. Delegar es una forma de <strong>aislar el contexto</strong>: el trabajo ruidoso ocurre en otra ventana y solo vuelve la conclusión.',
        'Explore y Plan arrancan, además, sin tu CLAUDE.md ni el estado de git: van rápido y no gastan contexto en reglas que no necesitan para buscar. Usan el modelo de tu conversación.',
      ],
      dilo: {
        termino: 'Aislamiento de contexto', en: 'context isolation',
        define: 'Técnica que ejecuta una subtarea en una ventana de contexto separada, de modo que solo su resultado (y no todo el material procesado) vuelve a la conversación principal.',
        equipo: 'La lectura pesada la hace un subagente aparte; a mi conversación solo vuelve la tabla.',
        tecnico: 'Delegamos la extracción en un subagente con contexto propio; el hilo principal recibe un resumen estructurado y conserva su presupuesto de contexto.',
        direccion: 'Dividimos el trabajo en especialistas: más ordenado, más barato y más fácil de revisar.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Qué vuelve a tu conversación cuando un subagente lee los 40 expedientes?',
          o: [
            ['Los 40 expedientes completos', false, 'Precisamente eso es lo que se queda en su contexto.'],
            ['Solo el resumen que devuelve, por ejemplo la tabla', true, 'Su trabajo intermedio no ocupa tu contexto.'],
            ['Nada: tienes que pedirle el resultado después', false, 'El resultado vuelve al terminar.'],
          ] },
      ],
      llevate: 'Subagente = contexto propio + instrucciones + herramientas; trabaja aparte y devuelve un resumen. De serie: Explore, Plan y uno general.',
    },
    {
      id: 's2', corto: 'Escribir uno', minutos: 10,
      recuerda: { h: 'permisos',
        p: "Cada subagente necesita sus herramientas. Según 04.1, ¿cuántas le das?",
        r: "Las mínimas para su tarea: el que solo lee, solo lectura. Lo que no necesita, fuera." },
      titulo: 'Un archivo con nombre, descripción, herramientas y modelo',
      pregunta: '¿Cómo creo mi propio subagente?',
      problema: 'Vas a crear dos subagentes: uno que lea los expedientes y otro que revise las cifras del informe. Cada uno necesita las herramientas justas y el modelo adecuado.',
      idea: [
        'Un subagente es un archivo Markdown en <strong>.claude/agents/</strong> (del proyecto) o <strong>~/.claude/agents/</strong> (tuyo, en todos los proyectos). La cabecera lleva el <strong>nombre</strong>, la <strong>descripción</strong> (Claude la lee para decidir cuándo delegar), las <strong>herramientas</strong> y el <strong>modelo</strong>; debajo, sus instrucciones.',
        'Dos campos piden atención. Si no pones <strong>tools</strong>, hereda todas las herramientas: un revisor que puede escribir puede estropear lo que revisa. Y si no pones <strong>model</strong>, usa el de tu conversación, que puede ser el más caro. Ambos se eligen a propósito.',
      ],
      porDentro: [
        'El subagente <strong>no ve tu conversación</strong>: solo sabe lo que dicen sus instrucciones y el encargo que le pasa Claude. Si necesita una definición («qué cuenta como asignación de larga duración»), tiene que estar en su archivo o en el encargo.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El equipo de subagentes del informe trimestral de movilidad internacional',
        situacion: 'Diseñas los subagentes del informe con expedientes ficticios con la misma forma que los reales.',
        decisiones: [
          ['¿Qué delego y qué no?', 'Leer los 40 expedientes es ruidoso y solo necesito una tabla: subagente. Redactar el informe necesita lo que hemos hablado y el criterio del comité: conversación principal. Revisar las cifras debe hacerlo alguien que no las haya escrito: otro subagente.'],
          ['¿Qué herramientas le doy a cada uno?', 'Los dos subagentes solo leen (Read, Grep, Glob). Escribir el informe lo hace únicamente la conversación principal, que es la que reviso. Si un subagente no puede escribir, no puede estropear nada.'],
          ['¿Qué modelo pongo?', 'El lector extrae fechas y países de documentos con formatos distintos: sonnet, porque un error aquí se arrastra a todo el informe. El revisor también. Si dejo model vacío, hereda el modelo de mi sesión, que puede ser el más caro.'],
          ['¿Qué me devuelve?', 'Una tabla fija con las mismas columnas siempre. Así el contexto principal recibe 40 filas, no 40 expedientes, y puedo comprobarla contra la exportación del sistema de RR. HH.'],
        ],
        resultado: { nombre: '.claude/agents/lector-expedientes.md',
          texto: '---\nname: lector-expedientes\ndescription: Lee expedientes de asignaciones internacionales (cartas de asignación y anexos) y devuelve una tabla con sus datos clave. Úsalo cuando haya que extraer datos de varios expedientes de movilidad.\ntools: Read, Grep, Glob\nmodel: sonnet\n---\nEres un analista de movilidad internacional. No escribes ni cambias archivos.\nPara cada expediente de la carpeta que te indiquen:\n1. Extrae: código de empleado, país de origen, país de destino, tipo (larga duración, corta duración, traslado), fecha de inicio, fecha de fin prevista.\n2. Si un dato no aparece en el documento, escribe FALTA. No lo deduzcas.\n3. Si dos documentos del mismo expediente se contradicen, marca CONFLICTO y cita ambos.\nDevuelve solo una tabla con esas columnas y una línea final: expedientes leídos, con FALTA y con CONFLICTO.\nNo incluyas datos del paquete retributivo: no hacen falta para este informe.' },
        clave: 'cada subagente tiene una sola tarea, solo las herramientas que esa tarea necesita y un modelo elegido a propósito; y lo que devuelve es pequeño y comprobable.',
      },
      dilo: {
        termino: 'Revisión independiente', en: 'independent review',
        define: 'Verificación realizada por un agente o persona distinta de quien produjo el trabajo, sin acceso a su razonamiento previo, para evitar el sesgo de confirmar lo propio.',
        equipo: 'Las cifras no las revisa quien las escribió: las revisa otro subagente que solo puede leer.',
        tecnico: 'Subagente revisor con tools de solo lectura y contexto limpio; recalcula cada cifra contra la fuente.',
        direccion: 'Cada informe pasa por una revisión independiente antes de llegar a dirección.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'La cabecera de tu subagente revisor de cifras. Una línea es un riesgo. ¿Cuál?',
          lineas: [
            'name: revisor-cifras',
            'description: Revisa que las cifras de un informe cuadren con la exportación. Úsalo tras generar un informe.',
            '(sin campo tools)',
            'model: sonnet',
          ],
          fallo: 2,
          porque: 'Sin campo tools hereda todas las herramientas, incluidas las de escribir: podría cambiar lo que revisa.',
          arreglo: 'tools: Read, Grep, Glob.' },
      ],
      llevate: 'Archivo en .claude/agents/: descripción que diga cuándo usarlo, tools mínimas (sin tools, las hereda todas) y model elegido (sin model, el de tu conversación).',
    },
    {
      id: 's3', corto: 'Cuándo compensa', minutos: 9,
      titulo: 'Subagente, conversación principal o skill',
      pregunta: '¿Cuándo merece la pena delegar?',
      problema: 'Te entusiasmas y piensas en subagentes para todo: uno para redactar, otro para formatear tablas, otro para cambiar una palabra del título.',
      idea: [
        'Delegar tiene coste: el subagente arranca sin tu contexto y hay que explicarle la tarea. Compensa en tres casos: <strong>trabajo ruidoso</strong> del que solo quieres la conclusión, <strong>revisión independiente</strong> y tareas que pueden ir con un <strong>modelo más barato</strong>.',
        'No compensa cuando la tarea necesita lo que habéis hablado (redactar el informe con el criterio del comité: conversación principal) ni para algo de dos líneas. Y si lo que quieres es reutilizar un procedimiento dentro de la conversación, eso es una <strong>skill</strong> (lección 06.5).',
      ],
      porDentro: [
        'Los subagentes de serie no se editan, pero si creas uno propio con el mismo nombre (por ejemplo, Explore con model: haiku), el tuyo tiene prioridad. Es útil porque las búsquedas son muchas y el modelo barato basta.',
        'Si hay dos subagentes con el mismo nombre en sitios distintos, gana el de mayor prioridad: los gestionados por la empresa, después los de sesión (opción --agents), los del proyecto, los tuyos y por último los de plugins.',
      ],
      dilo: {
        termino: 'Delegación', en: 'delegation',
        define: 'Transferir una subtarea a otro agente con su propio contexto e instrucciones, a cambio del coste de explicarle la tarea y de recibir solo su resultado.',
        equipo: 'Delegamos lo ruidoso y lo que debe revisarse de forma independiente; lo que necesita nuestro contexto, lo hacemos aquí.',
        tecnico: 'Delegamos cuando el ahorro de contexto o la independencia compensan el coste de arranque del subagente.',
        direccion: 'Especializamos el trabajo donde aporta, sin multiplicar piezas sin necesidad.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Dónde harías cada tarea?',
          cajas: ['Subagente', 'Conversación principal', 'Skill'],
          items: [
            ['Leer 30 exportaciones para encontrar dónde cambia el código de área', 0, 'Mucha lectura; solo quieres la conclusión.'],
            ['Redactar el informe con lo que habéis acordado del comité', 1, 'Necesita el contexto de la conversación.'],
            ['Revisar que las cifras del informe cuadren', 0, 'Revisión independiente.'],
            ['El procedimiento de limpieza de exportaciones que repites en cada proyecto', 2, 'Procedimiento reutilizable.'],
            ['Cambiar el título de una diapositiva', 1, 'Demasiado pequeño para delegar.'],
          ] },
      ],
      llevate: 'Delega lo ruidoso, la revisión independiente y lo que puede ir con un modelo más barato. Lo que necesita tu contexto, aquí; los procedimientos, en skills.',
    },
  ],

  taller: {
    intro: 'Primero, la definición de un subagente para mejorar. Después, el tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta definición de subagente.',
        original: '---\nname: ayudante\ndescription: Ayuda con los informes.\n---\nAyuda con lo que te pidan sobre informes.',
        modelo: '---\nname: revisor-cifras\ndescription: Revisa que las cifras de un informe de RR. HH. cuadren con la exportación del sistema de RR. HH. Úsalo después de generar o cambiar un informe.\ntools: Read, Grep, Glob\nmodel: sonnet\n---\nEres un revisor de cifras de People Analytics. No escribes ni cambias archivos.\nPara cada cifra: localiza su origen en datos/trabajo/, recalcula con la definición de definiciones.md y marca CUADRA o NO CUADRA.\nDevuelve solo una tabla: cifra, valor del informe, valor recalculado, estado, causa probable.',
        mira: [
          'Una sola tarea, nombrada con claridad.',
          'La descripción dice qué hace y cuándo usarlo.',
          'Herramientas de solo lectura y modelo elegido.',
          'Salida fija y comprobable; dónde están las definiciones.',
        ] },
    ],
  },

  practica: [
    ['Usa Explore', 'En un proyecto, pide «usa el subagente Explore para averiguar dónde se calcula la rotación». Mira cuánto ocupa la respuesta frente a leerlo tú.', 5],
    ['Escribe tu revisor', 'Crea .claude/agents/revisor-cifras.md con la plantilla, solo con herramientas de lectura.', 15],
    ['Pruébalo con un fallo', 'Mete a propósito una cifra mal en un informe de prueba y comprueba si el revisor la encuentra.', 10],
  ],
  entregable: {
    titulo: 'Un subagente para una tarea de tu trabajo',
    enunciado: 'Elige una tarea de tu trabajo con mucha lectura o que pida una revisión independiente (leer expedientes, revisar cifras, comprobar un checklist de onboarding contra la exportación) y escribe su subagente. Pruébalo en un proyecto de prueba con datos ficticios, incluyendo un caso con un fallo metido a propósito. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El archivo del subagente (.claude/agents/[nombre].md) completo.',
      'Por qué esa tarea va a un subagente y no a la conversación principal o a una skill.',
      'El resultado de la prueba: qué devolvió y si encontró el fallo metido a propósito.',
    ],
    rubrica: [
      ['Descripción', 'Vaga («ayuda con informes»).', 'Dice qué hace y cuándo usarlo.', 'Y Claude lo elige solo en la prueba, sin nombrarlo.'],
      ['Herramientas', 'Sin campo tools (las hereda todas) o con escritura sin necesitarla.', 'Solo las que la tarea necesita.', 'Y justifica por qué no le da escritura (o por qué sí, y dónde).'],
      ['Modelo', 'Sin pensar: campo vacío (hereda el de la sesión).', 'Elegido según la tarea.', 'Y explica el coste de equivocarse frente al ahorro.'],
      ['Contexto e instrucciones', 'Supone que sabe lo que habéis hablado.', 'Lleva las definiciones y reglas que necesita.', 'Y dice qué hacer cuando falta un dato o hay una contradicción.'],
      ['Salida y prueba', 'Devuelve texto libre y no se ha probado.', 'Devuelve un formato fijo y se ha probado.', 'Y la prueba incluye un fallo a propósito que encuentra.'],
    ],
    revisar: 'Actúa como un arquitecto de sistemas de agentes, exigente con el coste y la seguridad. Evalúa mi subagente con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<subagente>\n[pega aquí el archivo .md completo, por qué es un subagente y el resultado de la prueba]\n</subagente>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi texto que lo justifique y una mejora concreta.\nDime también qué herramienta o permiso le sobra y qué caso de prueba añadirías.\nNo reescribas el archivo: señala.',
  },

  errores: [
    ['Descripción vaga («ayuda con informes»).', 'Decir qué hace y cuándo usarlo.'],
    ['Sin campo tools: hereda todas.', 'Solo las necesarias: un revisor no necesita escribir.'],
    ['Suponer que sabe lo que hablasteis.', 'Todo el contexto necesario en sus instrucciones o en el encargo.'],
    ['Subagente para algo de dos líneas.', 'Hacerlo directamente; delegar también cuesta.'],
  ],
  esencial: {
    resumen: [
      'Subagente = contexto propio + instrucciones + herramientas + permisos; devuelve un resumen.',
      'De serie: Explore y Plan (solo lectura, con el modelo de tu conversación) y uno de propósito general.',
      'Se definen en .claude/agents/ o ~/.claude/agents/; sin tools hereda todas, sin model usa el de la conversación.',
      'Compensa para lo ruidoso, la revisión independiente y lo que puede ir con un modelo más barato.',
    ],
    tabla: { titulo: 'Subagente o no', cab: ['Si…', 'Elige'], filas: [
      ['Necesitas leer mucho y solo quieres la conclusión', 'Subagente (Explore o uno tuyo).'],
      ['Quieres una revisión independiente', 'Subagente revisor de solo lectura.'],
      ['Una tarea sencilla y repetida puede ir con un modelo más barato', 'Subagente con model: haiku.'],
      ['Quieres reutilizar un procedimiento en la conversación', 'Skill (lección 06.5).'],
      ['La tarea necesita tu conversación y su contexto', 'La conversación principal.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Subagente revisor de cifras (.claude/agents/revisor-cifras.md)', uso: 'Revisión independiente de informes de RR. HH.',
        texto: '---\nname: revisor-cifras\ndescription: Revisa que las cifras de un informe de RR. HH. cuadren con la exportación del sistema de RR. HH. Úsalo después de generar o cambiar un informe.\ntools: Read, Grep, Glob\nmodel: sonnet\n---\nEres un revisor de cifras de People Analytics. No escribes ni cambias archivos.\nPara cada cifra del informe:\n1. Localiza su origen en datos/trabajo/.\n2. Recalcula con la definición de CLAUDE.md (p. ej. rotación = bajas voluntarias / plantilla media).\n3. Marca CUADRA o NO CUADRA, con el cálculo.\nDevuelve solo una tabla: cifra, valor del informe, valor recalculado, estado, causa probable.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Delegar en un subagente', uso: 'Cuando quieres elegir tú el especialista.',
        texto: 'Usa el subagente [nombre] para [tarea].\nDale este contexto: [archivos, definiciones, periodo].\nQuiero de vuelta solo: [formato del resumen].' },
    ],
  },
  repaso: [
    ['¿Qué ventaja principal da un subagente?', 'Trabaja en su propio contexto y solo devuelve un resumen, así el contexto principal no se llena.'],
    ['¿Cómo decide Claude a qué subagente delegar?', 'Comparando la tarea con la descripción de cada subagente.'],
    ['¿Qué pasa si no pones el campo tools?', 'El subagente hereda todas las herramientas, incluidas las de escritura.'],
    ['¿Ve el subagente tu conversación?', 'No: solo sus instrucciones y el encargo que le pasa Claude.'],
  ],
  masAlla: [
    ['Otros campos útiles', 'La documentación recoge más opciones: permissionMode, effort, maxTurns (límite de turnos), disallowedTools, hooks propios, mcpServers, skills, memory e isolation: worktree para que trabaje en una copia aislada del repositorio.'],
    ['Pedírselo a Claude', 'Puedes pedir a Claude que cree el archivo del subagente a partir de una descripción. Revísalo siempre: sobre todo, las herramientas y el modelo.'],
  ],
  glosario: [
    ['Subagente', 'Asistente especializado con su propio contexto, herramientas y permisos, que devuelve un resumen.'],
    ['Explore', 'Subagente de serie de solo lectura para buscar en el proyecto.'],
    ['Aislamiento de contexto', 'Hacer una subtarea en otra ventana para que solo vuelva su resultado.'],
    ['Revisión independiente', 'Revisión hecha por quien no produjo el trabajo.'],
  ],
  fuentes: [
    ['Claude Code · Subagents', 'https://code.claude.com/docs/en/sub-agents'],
  ],
};
