// Lección 05.4 · Muchas reglas — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el CLAUDE.md del informe mensual de plantilla, con 230 líneas acumuladas durante un año.
// Fuentes verificadas el 2026-11-27: Claude Code · Memory (menos de 200 líneas; si dos instrucciones se contradicen, Claude
// puede elegir una arbitrariamente; los CLAUDE.md se suman; reglas con «paths») y Claude Code · Best practices (CLAUDE.md
// no determinista frente a hooks deterministas; «añadir IMPORTANT probablemente no lo arregle»).
window.LECCIONES_V5['05-04'] = {
  id: '05-04', modulo: '05', orden: 4, formato: 7,
  titulo: 'Muchas reglas',
  subtitulo: 'Dónde vive cada regla, cuál manda cuando chocan y cuáles deben ser obligatorias de verdad',
  minutos: 27, minPractica: 25, dominios: ['D2', 'D5'],
  aprender: [
    ['Clasificar reglas por alcance', 'Siempre, en una parte, procedimiento, sin excepciones o solo hoy.'],
    ['Pedir o imponer', 'Distinguir lo que se le pide al modelo de lo que se impone con un candado.'],
    ['Resolver contradicciones', 'Encontrar las reglas que chocan y dejar escrita la prioridad.'],
  ],

  apertura: {
    encargo: [
      'Llevas un año generando con Claude Code el <strong>informe mensual de plantilla</strong> para dirección. Cada vez que algo salía mal, añadías una regla al CLAUDE.md. Hoy tiene <strong>230 líneas</strong> y unas 60 reglas.',
      'Y aun así, este mes el informe ha salido con dos fallos: una tabla con el nombre de una persona de un equipo de tres, y un resumen ejecutivo de dos páginas cuando dirección pidió cinco líneas. Las dos reglas estaban escritas. Una de ellas, en mayúsculas.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué harías con la regla de no poner nombres, que ya estaba en mayúsculas?',
        o: [
          ['Escribirla todavía más fuerte y al principio del archivo', false, 'La guía de Claude Code lo dice claro: si Claude ignora una línea, añadir énfasis probablemente no lo arregle.'],
          ['Dejarla escrita con su porqué y añadir un candado del sistema que bloquee cualquier salida con nombres', true, 'Lo que no puede fallar nunca no se pide: se impone. Lo verás en la sesión 2.'],
          ['Repetirla en cada mensaje', false, 'Repetir no la convierte en obligatoria; solo añade más texto que compite.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Cada regla, su sitio', minutos: 9,
      recuerda: { h: 'sitio',
        p: "Sesenta reglas en un solo archivo. Según 03.1, ¿qué haces con ellas?",
        r: "Cada una al sitio más estrecho que le corresponde, una sola vez y revisada: lo de siempre, en el archivo principal; lo de una parte, aparte; lo de un día, en el mensaje; lo caducado, fuera." },
      titulo: 'Sesenta reglas no caben en un solo sitio',
      pregunta: '¿Por qué un CLAUDE.md largo se cumple peor?',
      problema: 'En tus 230 líneas hay de todo: reglas que valen siempre, reglas solo para los gráficos, el procedimiento entero del informe y hasta instrucciones de un mes concreto que nadie borró.',
      idea: [
        'La documentación de Claude Code recomienda que cada CLAUDE.md tenga <strong>menos de 200 líneas</strong>: los archivos más largos ocupan más contexto y reducen el cumplimiento. Con 60 reglas juntas, cada una pesa menos, y las importantes se pierden entre las demás.',
        'La solución es repartir por <strong>alcance</strong>, como en la lección 03.1. Lo que vale siempre, en CLAUDE.md y en una línea. Lo de una sola parte, en una <strong>regla por carpeta</strong>, que solo se carga cuando Claude trabaja allí. Los procedimientos, en una skill. Y lo de hoy, en el mensaje.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Cada regla en su sitio', items: [
        ['CLAUDE.md', 'Siempre, en todo el proyecto. Corta.', '«Solo id_empleado en los datos de trabajo»'],
        ['Regla por carpeta', 'Solo en una parte. Se carga al trabajar ahí.', 'En /graficos, paleta corporativa y sin 3D'],
        ['Skill', 'Un procedimiento de varios pasos.', 'Cómo se monta el informe mensual'],
        ['Mensaje', 'Solo para esta tarea.', '«Este mes, sin el centro de Lisboa»'],
      ] },
      porDentro: [
        'En Claude Code, un archivo en <strong>.claude/rules/</strong> puede llevar un filtro de rutas en su cabecera (<code>paths</code>): según la documentación, entonces solo se aplica cuando Claude trabaja con archivos que coinciden. Es la forma de tener muchas reglas sin pagarlas todas en cada sesión.',
        'Además, los CLAUDE.md de distintos niveles se <strong>suman</strong>, no se sustituyen: la documentación explica que todos los archivos encontrados se concatenan en el contexto. Si el de tu usuario dice una cosa y el del proyecto otra, Claude ve las dos.',
      ],
      dilo: {
        termino: 'Carga condicional', en: 'conditional loading',
        define: 'Mecanismo por el que una instrucción solo entra en el contexto del modelo cuando se cumple una condición (por ejemplo, trabajar en ciertas rutas o invocar cierta tarea), en lugar de estar siempre presente.',
        equipo: 'Las reglas de los gráficos solo se cargan cuando trabajamos en los gráficos.',
        tecnico: 'Movemos las reglas específicas a .claude/rules con filtro paths y los procedimientos a skills; el CLAUDE.md queda por debajo de 200 líneas.',
        direccion: 'Hemos ordenado las reglas de la IA para que cada una se aplique solo donde toca y se cumplan mejor.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Reglas de tu CLAUDE.md de 230 líneas. ¿Dónde debería vivir cada una?',
          cajas: ['CLAUDE.md', 'Regla por carpeta', 'Skill', 'Mensaje'],
          items: [
            ['«Responde en español de España y con la conclusión primero.»', 0, 'Vale en todo el proyecto.'],
            ['«En los gráficos, paleta corporativa, sin 3D y con el eje empezando en cero.»', 1, 'Solo cuando se trabaja en los gráficos.'],
            ['«Para el informe: 1) carga la exportación, 2) calcula altas y bajas por área, 3) compara con el mes anterior, 4) …»', 2, 'Procedimiento de varios pasos.'],
            ['«En marzo, excluye a los becarios del recuento.»', 3, 'Era de un mes: nunca debió quedarse en el archivo.'],
          ] },
      ],
      llevate: 'Menos de 200 líneas en CLAUDE.md. Lo de una parte, en reglas por carpeta; los procedimientos, en skills; lo de hoy, en el mensaje.',
    },
    {
      id: 's2', corto: 'Pedir o imponer', minutos: 9,
      recuerda: { h: 'datos',
        p: "La regla de no poner nombres de personas falló. Según 02.6, ¿qué datos debería tener el agente a su alcance?",
        r: "Solo los necesarios: si los nombres se quitan o se seudonimizan antes, no pueden salir en el informe. Esta sesión añade la otra mitad: imponerlo en vez de pedirlo." },
      titulo: 'Lo que no puede fallar no se pide: se impone',
      pregunta: '¿Por qué una regla escrita en mayúsculas sigue fallando?',
      problema: 'La regla «NUNCA PONGAS NOMBRES DE EMPLEADOS» estaba en tu CLAUDE.md. Este mes falló igual. ¿Qué más puedes hacer?',
      idea: [
        'La guía de Claude Code distingue dos tipos de reglas. Las peticiones, CLAUDE.md y las skills las lee el modelo: son <strong>no deterministas</strong>, no hay garantía de que se cumplan siempre. Los <strong>hooks</strong> (automatismos que se ejecutan antes o después de una acción y pueden bloquearla) y los <strong>permisos</strong> los aplica el sistema: son <strong>deterministas</strong>, se cumplen cada vez.',
        'Por eso, ante cada regla, la pregunta es: <strong>¿qué pasa si se incumple?</strong> Si es molesto pero se corrige, se pide. Si es inaceptable (datos personales, borrar originales, publicar algo), no se escribe más fuerte: se convierte en un <strong>candado</strong>.',
      ],
      porDentro: [
        'La guía lo dice con estas ideas: si Claude sigue ignorando una línea de CLAUDE.md, añadir «IMPORTANT» probablemente no lo arregle. O el archivo ha crecido tanto que la línea se pierde, o es una regla que no admite excepciones, y entonces su sitio es un hook.',
        'Un hook es un pequeño programa que se ejecuta en un momento fijo: por ejemplo, después de cada vez que Claude escribe un archivo en /salidas. Si detecta un patrón de DNI o un nombre de la lista de plantilla, bloquea el archivo y le devuelve el error a Claude, que tiene que corregirlo. No depende de que el modelo se acuerde.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['NUNCA JAMÁS PONGAS NOMBRES DE EMPLEADOS!!!',
         'En CLAUDE.md: «Usa el id_empleado, nunca nombres ni DNI, porque el informe se comparte con dirección».\nY un hook que revisa cada archivo de /salidas y lo bloquea si encuentra un DNI o un nombre de la plantilla.',
         'la regla se pide con su porqué, para guiar, y lo inaceptable se impone con un candado que no depende de que el modelo la recuerde.'],
      ] },
      dilo: {
        termino: 'Control determinista', en: 'deterministic control',
        define: 'Regla que aplica el propio sistema (un hook o un permiso) y que se cumple siempre, a diferencia de una instrucción al modelo, cuyo cumplimiento es probable pero no garantizado.',
        equipo: 'Lo que no puede pasar nunca no se le pide a Claude: se bloquea con un candado.',
        tecnico: 'Las invariantes críticas (PII, borrado, publicación) se implementan como hooks o reglas deny; el CLAUDE.md queda para guías no críticas.',
        direccion: 'La protección de datos personales en los informes no depende de la IA: hay un control automático que impide que salgan.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué pasa si se incumple? Decide si cada regla se pide o se impone.',
          cajas: ['Se pide', 'Se impone (hook o permiso)'],
          items: [
            ['Resumen ejecutivo de cinco líneas como máximo.', 0, 'Si falla, se corrige en la revisión.'],
            ['Ningún archivo de /salidas con DNI o nombres.', 1, 'Inaceptable: el informe llega a dirección.'],
            ['No modificar nada en datos/originales.', 1, 'Un original estropeado no tiene vuelta atrás.'],
            ['Gráficos con la paleta corporativa.', 0, 'Molesta, pero se arregla.'],
            ['No hacer push al repositorio compartido sin preguntar.', 1, 'Publica para todo el equipo: permiso «ask».'],
          ] },
      ],
      llevate: 'Lo que lee el modelo se puede pasar por alto; lo que aplica el sistema, no. Inaceptable = candado. El énfasis no hace obligatoria una regla.',
    },
    {
      id: 's3', corto: 'Contradicciones', minutos: 9,
      titulo: 'Cuando dos reglas chocan, decide tú cuál gana',
      pregunta: '¿Por qué el resumen salió de dos páginas si pedía cinco líneas?',
      problema: 'Buscas en el archivo y encuentras dos reglas escritas con meses de diferencia: «Sé breve: resumen de cinco líneas» y «Explica cada cálculo en detalle para que dirección lo entienda».',
      idea: [
        'La documentación de memoria de Claude Code lo avisa: si dos instrucciones se contradicen, Claude <strong>puede elegir una arbitrariamente</strong>. No es un fallo del modelo; es un fallo de las reglas. Este mes eligió explicar; el mes que viene puede elegir resumir.',
        'Hay dos salidas. Reescribirlas para que no choquen («resumen de cinco líneas; el detalle de cada cálculo, en un anexo») o escribir la <strong>prioridad</strong>: cuál gana cuando chocan y por qué. Y una costumbre que lo previene: <strong>revisar las reglas</strong> cada cierto tiempo, quitando las que ya no aplican y las que repiten lo que Claude ve en el proyecto.',
      ],
      porDentro: [
        'Las contradicciones aparecen sobre todo cuando las reglas se añaden <strong>de forma reactiva</strong>: algo sale mal, se añade una línea, y nadie mira si choca con otra. Y como los CLAUDE.md de distintos niveles se suman, una regla de tu archivo de usuario puede chocar con otra del proyecto sin que estén en el mismo archivo.',
        'Una buena forma de encontrarlas es pedírselo a Claude: que audite las reglas y señale cuáles se contradicen, cuáles son vagas y cuáles deberían ser un candado, sin reescribir nada. Es una revisión que lleva diez minutos y que conviene hacer cada pocos meses.',
      ],
      dilo: {
        termino: 'Precedencia explícita', en: 'explicit precedence',
        define: 'Indicación escrita de qué regla prevalece cuando dos instrucciones entran en conflicto, con su justificación, para que el resultado no dependa de una elección arbitraria del modelo.',
        equipo: 'Si dos reglas pueden chocar, escribimos cuál gana y por qué.',
        tecnico: 'Resolvemos los conflictos entre instrucciones con reglas de precedencia explícitas y auditamos el CLAUDE.md periódicamente.',
        direccion: 'Las reglas de la IA se revisan como cualquier normativa: sin contradicciones, cada una con su prioridad.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Cuatro reglas de tu archivo. Una choca con otra. ¿Cuál?',
          lineas: [
            'Resumen ejecutivo de cinco líneas como máximo.',
            'Cada cifra con su fuente y su periodo.',
            'Incluye en el resumen la explicación completa de cada cálculo.',
            'Usa el id_empleado, nunca nombres, porque el informe llega a dirección.',
          ],
          fallo: 2,
          porque: 'Choca con el límite de cinco líneas: Claude puede seguir cualquiera de las dos.',
          arreglo: 'Llevar la explicación a un anexo, o escribir cuál gana: «si chocan, gana la brevedad en el resumen; el detalle va en el anexo».' },
      ],
      llevate: 'Ante reglas contradictorias, Claude elige cualquiera. Reescríbelas o escribe la prioridad, y revisa las reglas cada pocos meses.',
    },
  ],

  taller: {
    intro: 'Primero, un trozo de un CLAUDE.md acumulado para ordenar. Después, el inventario de tus reglas.',
    comprueba: [
      { tipo: 'mejorar', p: 'Ordena este trozo de CLAUDE.md: qué se queda, qué se mueve, qué se convierte en candado y qué se borra.',
        original: '- MUY IMPORTANTE: NUNCA nombres.\n- Sé breve.\n- Explica todos los cálculos.\n- En marzo quita los becarios.\n- Los gráficos sin 3D.\n- La carpeta src tiene el código.\n- No toques los originales.',
        modelo: 'CLAUDE.md:\n- Usa el id_empleado, nunca nombres ni DNI, porque el informe llega a dirección.\n- Resumen ejecutivo de 5 líneas; el detalle de cada cálculo, en un anexo.\n\n.claude/rules/graficos.md (paths: graficos/**):\n- Paleta corporativa, sin 3D, eje desde cero.\n\nCandados:\n- Hook en /salidas que bloquea DNI y nombres.\n- Permiso deny de escritura en datos/originales.\n\nBorradas: «en marzo quita los becarios» y «la carpeta src tiene el código».',
        mira: [
          'La regla de nombres se queda, sin mayúsculas y con su porqué, y además se impone con un hook.',
          'Brevedad y detalle dejan de chocar: resumen corto y anexo.',
          'Lo de los gráficos pasa a una regla por carpeta.',
          'Se borran la instrucción caducada y la que Claude puede ver solo.',
        ] },
    ],
  },

  practica: [
    ['Haz el inventario', 'Lista todas las reglas de un proyecto o tarea que repites. Cuenta cuántas hay.', 10],
    ['¿Qué pasa si se incumple?', 'Marca cada regla como «se pide» o «se impone». Para las que se imponen, apunta qué candado haría falta.', 10],
    ['Resuelve una contradicción', 'Encuentra dos reglas que puedan chocar y escribe la prioridad con su porqué.', 5],
  ],
  entregable: {
    titulo: 'El inventario y reparto de tus reglas',
    enunciado: 'Toma todas las reglas de un proyecto o tarea que repites (las de tu CLAUDE.md, las instrucciones de un proyecto, las que dices en cada mensaje) y ordénalas: dónde vive cada una, cuáles se imponen y cómo se resuelven los choques.',
    entrega: [
      'El inventario: cada regla con su alcance, qué pasa si se incumple y dónde va.',
      'Los candados que harían falta, con lo que bloquea cada uno.',
      'Las contradicciones encontradas y cómo las has resuelto.',
    ],
    rubrica: [
      ['Reparto', 'Todo sigue en un archivo.', 'Cada regla en el sitio de su alcance.', 'Y el CLAUDE.md resultante queda por debajo de 200 líneas.'],
      ['Pedir o imponer', 'Lo crítico se confía al énfasis.', 'Lo inaceptable tiene su candado.', 'Y no hay candados para simples preferencias.'],
      ['Contradicciones', 'No se buscan.', 'Cada choque reescrito o con su prioridad.', 'Y una fecha para la próxima revisión.'],
    ],
    revisar: 'Actúa como responsable de calidad de un equipo que trabaja con Claude Code. Evalúa mi inventario de reglas con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<reglas>\n[pega aquí el inventario, los candados y las contradicciones resueltas]\n</reglas>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué regla fallaría primero y por qué.',
  },

  errores: [
    ['Una lista plana de 60 reglas en CLAUDE.md.', 'Repartir por alcance y bajar de 200 líneas.'],
    ['Confiar en el énfasis para lo crítico.', 'Lo inaceptable, con hook o permiso.'],
    ['Reglas contradictorias sin prioridad.', 'Reescribirlas o escribir cuál gana y por qué.'],
    ['Convertirlo todo en candado.', 'Candado solo para lo inaceptable; el resto, pedido.'],
  ],
  esencial: {
    resumen: [
      'Cada regla en su sitio según su alcance: siempre (CLAUDE.md), una parte (regla por carpeta), procedimiento (skill) u hoy (mensaje).',
      'Lo que lee el modelo es no determinista; los hooks y permisos los aplica el sistema siempre.',
      'Lo inaceptable se impone con un candado, no con mayúsculas.',
      'Si dos reglas chocan, Claude elige cualquiera: escribe la prioridad o reescríbelas, y revisa las reglas de vez en cuando.',
    ],
    tabla: { titulo: '¿Qué hago con esta regla?', cab: ['Si…', 'Entonces'], filas: [
      ['Tu CLAUDE.md pasa de 200 líneas', 'Mueve lo de una parte a reglas por carpeta y los procedimientos a skills.'],
      ['Claude incumple una regla a veces', 'Hazla más concreta, con su porqué, y revisa que no choque con otra.'],
      ['Incumplirla sería inaceptable', 'Hook o permiso: un candado que no depende de que el modelo se acuerde.'],
      ['Dos reglas chocan', 'Reescríbelas o escribe cuál gana y por qué.'],
      ['Una regla solo aplica a una carpeta', 'Regla por carpeta con filtro de rutas.'],
      ['Tienes decenas de candados', 'Revisa: la mayoría serán preferencias que no necesitan bloqueo.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Inventario de reglas', uso: 'Para ordenar las reglas de un proyecto antes de repartirlas.',
        texto: 'Regla | Alcance (siempre / una parte / procedimiento / sin excepciones / hoy) | Si se incumple… | Dónde va\n[regla] | [alcance] | [consecuencia] | [CLAUDE.md / regla por carpeta / skill / hook / mensaje]\n[regla] | [alcance] | [consecuencia] | [destino]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Regla bien escrita', uso: 'Para cada línea de CLAUDE.md o de las instrucciones del proyecto.',
        texto: '- [Qué hacer, en positivo], porque [motivo].\n  Ejemplo: [caso concreto].\n  Si choca con [otra regla], gana [esta / la otra], porque [motivo].' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Auditar mis reglas', uso: 'Pídeselo a Claude sobre tu CLAUDE.md o las instrucciones del proyecto.',
        texto: 'Revisa estas reglas:\n<reglas>\n[pega tus reglas]\n</reglas>\nDime: 1) cuáles se contradicen entre sí, 2) cuáles son vagas o no se pueden comprobar, 3) cuáles repiten lo que se ve en el proyecto, y 4) cuáles serían inaceptables de incumplir y deberían ser un candado (hook o permiso). No reescribas nada todavía.' },
    ],
  },
  repaso: [
    ['¿Qué pregunta decide si una regla se pide o se impone?', '¿Qué pasa si se incumple? Si es inaceptable, se impone con un hook o un permiso.'],
    ['Claude ignora a veces una línea de CLAUDE.md. ¿Escribirla en mayúsculas lo arregla?', 'Probablemente no. O el archivo es demasiado largo, o la regla debe ser un candado.'],
    ['¿Qué hace Claude si dos reglas se contradicen y no dices cuál gana?', 'Puede elegir cualquiera de las dos. Hay que escribir la prioridad o reescribirlas.'],
    ['¿Qué es una regla por carpeta?', 'Una regla en .claude/rules con filtro de rutas: solo se aplica cuando Claude trabaja con esos archivos.'],
  ],
  masAlla: [
    ['Los permisos comparan acciones, no intenciones', 'La guía de Claude Code avisa: un permiso que prohíbe leer .env frena «leer .env», pero no un script que abra ese archivo por su cuenta. Para lo crítico, combina permisos con el sandbox (lección 05.1 y módulo 06).'],
    ['Cómo se escribe un hook', 'Los hooks se configuran en .claude/settings.json y se ejecutan en momentos fijos (antes o después de usar una herramienta, al terminar…). Los verás paso a paso en el módulo 06. Esta academia usa uno que comprueba cada archivo JavaScript tras editarlo.'],
    ['Reglas que envejecen', 'Una regla que nació para arreglar un fallo puntual suele quedarse para siempre. Anota junto a cada regla por qué existe: así, cuando cambie el motivo, sabrás que puedes quitarla.'],
  ],
  glosario: [
    ['Candado', 'Regla que aplica el sistema (hook o permiso) y que no depende de que el modelo la recuerde.'],
    ['Hook', 'Automatismo que se ejecuta antes o después de una acción de Claude y puede bloquearla.'],
    ['Regla por carpeta', 'Regla que solo se carga cuando se trabaja con archivos de una ruta concreta.'],
    ['Precedencia explícita', 'Indicación escrita de qué regla gana cuando dos chocan, y por qué.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · How Claude remembers your project (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
  ],
};
