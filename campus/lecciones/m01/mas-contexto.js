// Lección 01.3 · Más contexto no es mejor — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: una conversación de tres horas en la que el comunicado final mezcla cifras de otra tarea.
// Fuentes: Anthropic «Effective context engineering for AI agents» (context rot; presupuesto de atención con rendimientos
// decrecientes; el conjunto más pequeño de tokens de alta señal; ejemplos canónicos en lugar de listas de casos raros;
// carga «justo a tiempo»; compactación, notas estructuradas y subagentes) y Claude Docs · Context windows.
window.LECCIONES_V5['01-03'] = {
  id: '01-03', modulo: '01', orden: 3, formato: 7,
  titulo: 'Más contexto no es mejor',
  subtitulo: 'La atención del modelo es limitada: lo que sobra en la conversación empeora la respuesta',
  minutos: 27, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Explicar el deterioro del contexto', 'Por qué la precisión baja a medida que la conversación crece.'],
    ['Dar el contexto justo', 'El conjunto más pequeño de información útil, con ejemplos en lugar de listas de reglas.'],
    ['Sostener trabajos largos', 'Compactar, tomar notas fuera de la conversación y separar en subtareas.'],
  ],

  apertura: {
    encargo: [
      'Viernes. Llevas tres horas en la misma conversación con Claude: por la mañana analizasteis la rotación de Logística, a mediodía el absentismo de Producción y ahora le pides el comunicado para la plantilla sobre el nuevo plan de bienestar.',
      'El comunicado sale bien escrito, pero <strong>menciona «una rotación del 17 %»</strong>, que no tiene nada que ver con el plan de bienestar. Y cuando le pides que lo quite, en la siguiente versión vuelve a aparecer otra cifra de la mañana.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué está pasando?',
        o: [
          ['Claude no ha entendido el encargo del comunicado', false, 'Lo ha entendido: el problema es todo lo que hay alrededor en la misma conversación.'],
          ['La conversación arrastra información de otras tareas que compite con la actual', true, 'Todo lo anterior sigue en el contexto y compite por la atención del modelo. Es la idea central de esta lección.'],
          ['El modelo es demasiado pequeño para tareas tan largas', false, 'Un modelo mayor también sufre el mismo efecto: es una propiedad del contexto, no del tamaño.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'El deterioro', minutos: 9,
      titulo: 'El contexto es un presupuesto de atención',
      pregunta: '¿Por qué empeora una conversación larga?',
      problema: 'Tres horas, tres tareas, decenas de cifras. El comunicado sobre bienestar tiene delante todo eso, y algo de ello se cuela.',
      idea: [
        'Es tentador pensar que cuanto más le des a Claude, mejor. No es así. Anthropic llama <strong>deterioro del contexto</strong> (<em>context rot</em>) a un efecto medido: a medida que aumentan los tokens en la ventana, al modelo le cuesta más recordar y usar con precisión cada dato.',
        'La imagen útil es un <strong>presupuesto de atención</strong>. Cada token nuevo gasta una parte, y el rendimiento es decreciente: los primeros datos relevantes ayudan mucho, pero a partir de cierto punto cada dato más resta precisión a los demás. Un error que corregiste también sigue ahí, ocupando atención, y puede reaparecer.',
      ],
      visual: { tipo: 'tabla', titulo: 'Contexto que ayuda frente a contexto que estorba', ancho: 620, cab: ['Ayuda', 'Estorba'], filas: [
        ['La definición exacta del indicador', 'Tres versiones antiguas de la definición'],
        ['Las 5 columnas que necesita la pregunta', 'Las 60 columnas de la exportación'],
        ['Dos ejemplos buenos del formato', 'Veinte reglas para casos raros'],
        ['El estado actual del trabajo', 'La conversación de ayer con sus errores'],
      ] },
      porDentro: [
        'En el artículo sobre ingeniería de contexto, Anthropic explica que la arquitectura de los modelos relaciona cada token con todos los demás. Con muchos tokens, esas relaciones se reparten y la atención sobre cada dato se diluye. Por eso, dice, el contexto debe tratarse como un <strong>recurso finito con rendimientos decrecientes</strong>.',
        'La consecuencia práctica: una ventana de un millón de tokens no es una invitación a llenarla. Que algo quepa (lección 01.2) no significa que el modelo vaya a usarlo bien.',
      ],
      dilo: {
        termino: 'Deterioro del contexto', en: 'context rot',
        define: 'Pérdida de precisión del modelo al recordar y usar información a medida que aumenta la cantidad de tokens en su ventana de contexto.',
        equipo: 'Cuanto más larga es la conversación, peor recuerda cada detalle: cuando cambiamos de tarea, abrimos una nueva.',
        tecnico: 'Tratamos el contexto como un presupuesto de atención con rendimientos decrecientes; el ruido acumulado degrada la recuperación de los datos relevantes.',
        direccion: 'Trabajar con la IA en sesiones cortas y bien acotadas da resultados más fiables que una conversación interminable.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Vas a pedir el análisis de rotación de Logística. ¿Qué ayuda y qué estorba?',
          cajas: ['Ayuda', 'Estorba'],
          items: [
            ['La definición de rotación que usa el comité.', 0, 'Imprescindible para calcular bien.'],
            ['La exportación completa con las 60 columnas.', 1, 'Solo hacen falta cinco: el resto diluye la atención.'],
            ['El análisis de absentismo de esta mañana.', 1, 'Es otra tarea: compite con la actual.'],
            ['Dos ejemplos de cómo presentáis la rotación al comité.', 0, 'Orientan el formato con pocos tokens.'],
          ] },
      ],
      llevate: 'El contexto es un presupuesto de atención: cada dato que sobra resta precisión a los que importan.',
    },
    {
      id: 's2', corto: 'El contexto justo', minutos: 9,
      titulo: 'El conjunto más pequeño que consigue el resultado',
      pregunta: '¿Qué le doy y qué dejo fuera?',
      problema: 'Para el comunicado del plan de bienestar solo hacían falta el contenido del plan, el público y el tono de la casa. Todo lo demás, en este momento, sobraba.',
      idea: [
        'El objetivo que propone Anthropic es claro: <strong>el conjunto más pequeño de información con mucha señal</strong> que consigue el resultado. Antes de enviar, pregúntate de cada bloque: «¿lo necesita para esta tarea?». Si no, fuera.',
        'Dos técnicas lo hacen práctico. <strong>Ejemplos en lugar de listas de reglas</strong>: dos o tres ejemplos buenos enseñan más, con menos tokens, que veinte reglas para casos raros. Y <strong>cargar cuando hace falta</strong>: en lugar de pegarlo todo al principio, indicar dónde está («el archivo está en…») y que se lea al necesitarlo.',
      ],
      porDentro: [
        'El mismo artículo desaconseja meter en las instrucciones una lista larga de casos límite y recomienda un conjunto de <strong>ejemplos variados y canónicos</strong>: para un modelo, los ejemplos son la forma más eficiente de transmitir el comportamiento esperado.',
        'La carga <strong>justo a tiempo</strong> es como funcionan los agentes bien diseñados: guardan referencias ligeras (rutas de archivo, consultas, enlaces) y leen el dato cuando lo necesitan. Claude Code lo hace así: lee CLAUDE.md al empezar y busca el resto de archivos según los necesita.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Un proyecto de Claude con 40 documentos «por si acaso»: convenios antiguos, actas, borradores y tres versiones de la política de bienestar.',
         'El proyecto con los 6 documentos de referencia que se usan siempre (la política vigente, el convenio en vigor, la guía de estilo…).\nEl resto se adjunta solo cuando una tarea concreta lo necesita.',
         'menos documentos, ninguna versión antigua que pueda confundir y el resto, cargado cuando hace falta.'],
      ] },
      dilo: {
        termino: 'Carga justo a tiempo', en: 'just-in-time context',
        define: 'Mantener referencias ligeras a la información (rutas, consultas, enlaces) y cargarla en el contexto solo cuando la tarea la necesita, en lugar de precargarlo todo.',
        equipo: 'No le damos todo al principio: le decimos dónde está cada cosa y la usa cuando la necesita.',
        tecnico: 'Curamos el contexto mínimo de alta señal, sustituimos listas de casos límite por ejemplos canónicos y cargamos los datos bajo demanda.',
        direccion: 'Darle a la IA solo lo necesario mejora la calidad y reduce el coste de cada tarea.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Esta petición para el comunicado del plan de bienestar lleva algo que sobra y puede contaminar el resultado. ¿Qué línea?',
          lineas: [
            'Redacta el comunicado del nuevo plan de bienestar para toda la plantilla.',
            'Te adjunto la política del plan, aprobada en noviembre.',
            'Te adjunto también los análisis de rotación y absentismo de este año, por si te sirven de contexto.',
            'Tono cercano, máximo 200 palabras, como los dos comunicados de ejemplo.',
          ],
          fallo: 2,
          porque: '«Por si te sirven» es la señal de alarma: son cifras de otras tareas que el comunicado no necesita y que pueden colarse en él.',
          arreglo: 'Quitar esa línea. Si alguna cifra fuera necesaria, darla de forma explícita y con su fuente.' },
      ],
      llevate: 'Da el conjunto más pequeño que consigue el resultado: ejemplos en lugar de listas de reglas, y los datos cuando hagan falta.',
    },
    {
      id: 's3', corto: 'Trabajos largos', minutos: 8,
      titulo: 'Compactar, tomar notas y separar',
      pregunta: '¿Cómo trabajo en algo que dura horas o días?',
      problema: 'Algunos trabajos son largos de verdad: el informe anual de plantilla lleva una semana. No se puede hacer en una conversación limpia de diez minutos.',
      idea: [
        'Para trabajos largos, Anthropic describe tres técnicas. <strong>Compactar</strong>: cuando la conversación se alarga, pedir un resumen del estado (decisiones, cifras acordadas, pendientes, errores ya corregidos) y seguir en una conversación nueva con ese resumen. <strong>Tomar notas fuera</strong>: guardar el progreso en un documento que se lee al empezar, no en el chat. Y <strong>separar en subtareas</strong> con su propio contexto limpio, que devuelven solo su resultado.',
        'La regla de uso diario es sencilla: <strong>una tarea por conversación</strong>. Cuando cambias de tema, abres una nueva. Y cuando una conversación empieza a dar peores respuestas, relevo: resumen y conversación nueva.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Tres técnicas para trabajos largos', items: [
        ['Compactar', 'Resumen del estado y seguir en una conversación limpia.', 'Cuando la conversación se alarga'],
        ['Notas fuera', 'Un archivo de progreso que se lee al empezar.', 'Cuando el trabajo dura varios días'],
        ['Subtareas', 'Conversaciones o subagentes con contexto propio.', 'Cuando hay partes independientes'],
      ] },
      porDentro: [
        'El resumen funciona porque conserva la <strong>señal</strong> (lo decidido) y descarta el <strong>ruido</strong> (los intentos fallidos, las versiones antiguas, las cifras de otras tareas). Es lo que Claude Code hace de forma automática cuando compacta una conversación larga.',
        'Los subagentes llevan la idea más lejos: exploran con su propio contexto, que puede ser muy grande, y devuelven a la conversación principal solo un resumen corto. La conversación principal se mantiene limpia. Lo verás a fondo en la lección 06.4.',
      ],
      dilo: {
        termino: 'Compactación', en: 'compaction',
        define: 'Resumir la parte anterior de una conversación conservando las decisiones y los datos relevantes, para seguir trabajando con un contexto limpio y más pequeño.',
        equipo: 'Cuando una conversación se alarga, le pedimos un resumen de lo decidido y seguimos en una nueva.',
        tecnico: 'Aplicamos compactación, notas estructuradas persistentes y subagentes con contexto aislado para sostener tareas largas sin degradar la atención.',
        direccion: 'Los trabajos largos con IA se organizan por fases con su resumen, igual que un proyecto: nada se pierde y la calidad se mantiene.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el relevo de una conversación larga que empieza a fallar.',
          pasos: [
            ['Pedir un resumen del estado', 'decisiones, cifras acordadas, pendientes y errores ya corregidos.'],
            ['Revisar el resumen', 'que no falte nada importante ni se cuele un error.'],
            ['Abrir una conversación nueva con el resumen', 'contexto limpio, solo con la señal.'],
            ['Seguir con la siguiente tarea', 'una tarea por conversación.'],
          ] },
      ],
      llevate: 'Una tarea por conversación. Si se alarga, compacta; si dura días, notas fuera; si hay partes independientes, subtareas.',
    },
  ],

  taller: {
    intro: 'Primero, un resumen de relevo para escribir tú. Después, tus conversaciones reales.',
    comprueba: [
      { tipo: 'mejorar', p: 'Escribe la petición de relevo para la conversación de las tres horas, antes de pasar a una nueva para el comunicado.',
        original: 'Resume la conversación.',
        modelo: 'Vamos a seguir en una conversación nueva solo con el comunicado del plan de bienestar. Resume en menos de 10 líneas:\n- El objetivo del comunicado y su público.\n- Lo decidido sobre contenido, tono y extensión.\n- Lo que no debe aparecer (cifras de rotación y absentismo).\n- Lo que queda pendiente.\nNo incluyas nada de los análisis de rotación y absentismo.',
        mira: [
          'Dice para qué es el resumen (seguir con una tarea concreta).',
          'Pide solo lo decidido, no toda la conversación.',
          'Incluye los errores que no deben repetirse.',
          'Deja fuera expresamente lo de otras tareas.',
        ] },
    ],
  },

  practica: [
    ['Haz dieta de contexto', 'Toma tu último prompt largo y quita todo lo que no necesitaba. ¿Cuánto se reduce? ¿Cambia el resultado?', 10],
    ['Practica el relevo', 'En una conversación larga, pide el resumen con la plantilla y continúa en una nueva. Compara la calidad.', 5],
    ['Reglas por ejemplos', 'Sustituye cinco reglas de formato por dos ejemplos bien hechos.', 5],
  ],
  entregable: {
    titulo: 'La dieta de contexto de una tarea tuya',
    enunciado: 'Elige una tarea en la que sueles dar mucho material a Claude (un informe, un análisis, un proyecto con muchos documentos). Haz su dieta de contexto y compara el resultado antes y después con datos ficticios.',
    entrega: [
      'La lista de lo que dabas antes, marcando qué ayuda y qué estorba.',
      'La versión reducida: qué queda, qué se sustituye por ejemplos y qué se carga solo cuando hace falta.',
      'La comparación de los dos resultados y, si la tarea es larga, su plan de relevo.',
    ],
    rubrica: [
      ['Diagnóstico', 'No distingue lo que ayuda de lo que estorba.', 'Marca cada bloque como necesario o no para la tarea.', 'Y detecta versiones antiguas o datos de otras tareas.'],
      ['Reducción', 'Quita poco o quita lo necesario.', 'Deja el conjunto mínimo y sustituye reglas por ejemplos.', 'Y propone qué cargar solo cuando haga falta.'],
      ['Evidencia', 'No compara resultados.', 'Compara los dos resultados con un criterio.', 'Y explica qué mejoró o empeoró y por qué.'],
    ],
    revisar: 'Actúa como experto en ingeniería de contexto. Evalúa mi dieta de contexto con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<dieta>\n[pega aquí lo que dabas antes, la versión reducida y la comparación]\n</dieta>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué bloque de la versión reducida todavía podría quitarse.',
  },

  errores: [
    ['Pegarlo todo «por si acaso».', 'Solo lo que la tarea necesita.'],
    ['Varias tareas en la misma conversación.', 'Una conversación por tarea.'],
    ['Arrastrar una conversación con muchos errores.', 'Resumen y conversación nueva.'],
    ['Listas largas de reglas para casos raros.', 'Dos o tres ejemplos canónicos.'],
  ],
  esencial: {
    resumen: [
      'Deterioro del contexto: más tokens, menos precisión al recordar y usar cada dato.',
      'Objetivo: el conjunto más pequeño de información con mucha señal; ejemplos en lugar de listas de reglas.',
      'Trabajos largos: compactar, notas fuera y subtareas con contexto limpio.',
      'Una tarea por conversación; los datos, cuando hagan falta.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Las respuestas empeoran en una conversación larga', 'Resumen del estado y conversación nueva.'],
      ['Cambias de tarea', 'Conversación nueva (o /clear en Claude Code).'],
      ['Pegas un archivo enorme', 'Filtra lo que la tarea necesita.'],
      ['Hay muchas reglas para casos raros', 'Sustitúyelas por dos o tres ejemplos buenos.'],
      ['El trabajo dura varios días', 'Archivo de progreso fuera de la conversación.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Resumen para el relevo', uso: 'Antes de cambiar a una conversación nueva.',
        texto: 'Vamos a seguir en una conversación nueva. Resume en menos de 15 líneas:\n- Objetivo de la tarea.\n- Decisiones tomadas y por qué.\n- Cifras y definiciones acordadas.\n- Lo que queda por hacer.\n- Errores que ya corregimos (para no repetirlos).\nNo incluyas nada más.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de dieta de contexto', uso: 'Antes de enviar una petición grande.',
        texto: '¿Necesita cada documento para ESTA tarea?\n¿Necesita todas las columnas y filas?\n¿Hay versiones antiguas que puedan confundir?\n¿Puedo sustituir reglas por 2-3 ejemplos?\n¿Esta conversación tiene restos de otra tarea?' },
    ],
  },
  repaso: [
    ['¿Qué es el deterioro del contexto?', 'La pérdida de precisión del modelo al recordar y usar información a medida que crece el número de tokens.'],
    ['¿Cuál es el objetivo al preparar el contexto?', 'Dar el conjunto más pequeño de información relevante que consigue el resultado.'],
    ['¿Por qué ejemplos en lugar de una lista larga de reglas?', 'Porque transmiten el comportamiento esperado con menos tokens y de forma más eficaz.'],
    ['¿Qué haces cuando una conversación larga empieza a dar peores respuestas?', 'Pedir un resumen del estado y seguir en una conversación nueva.'],
  ],
  masAlla: [
    ['De ingeniería de prompts a ingeniería de contexto', 'Anthropic presenta la ingeniería de contexto como el paso siguiente: no solo escribir bien la petición, sino decidir qué información entra en cada momento, incluidas instrucciones, herramientas, ejemplos e historial.'],
    ['Subagentes y contexto limpio', 'Un subagente explora con su propio contexto y devuelve un resumen corto. El artículo menciona resúmenes de unos pocos miles de tokens frente a exploraciones mucho mayores (lección 06.4).'],
    ['Las herramientas también ocupan', 'En un agente, las definiciones de herramientas y sus resultados también consumen contexto. Un agente con veinte herramientas que no necesita tiene menos atención para la tarea.'],
  ],
  glosario: [
    ['Deterioro del contexto', 'Pérdida de precisión a medida que aumenta la cantidad de tokens en el contexto.'],
    ['Presupuesto de atención', 'Idea de que cada token del contexto consume parte de la capacidad del modelo para atender a los demás.'],
    ['Carga justo a tiempo', 'Cargar la información solo cuando la tarea la necesita, a partir de referencias ligeras.'],
    ['Compactar', 'Resumir la parte anterior de una conversación para seguir con menos tokens.'],
    ['Ingeniería de contexto', 'Decidir qué información entra en el contexto del modelo en cada momento.'],
  ],
  fuentes: [
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
    ['Claude Docs · Context windows', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'],
  ],
};
