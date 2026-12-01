// Lección 02.6 · Peticiones sobre datos de personas — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: la rotación por departamento para el comité de dirección trimestral.
// Fuentes: RGPD art. 5.1.c (minimización), art. 4.5 (seudonimización) y considerando 26 (datos anónimos);
// AI Act art. 5.1.f (prohibido inferir emociones en el trabajo, salvo motivos médicos o de seguridad) y anexo III, punto 4
// (empleo: alto riesgo). El umbral de 5 personas es una práctica habitual de agregación, no una cifra legal.
window.LECCIONES_V5['02-07'] = {
  id: '02-07', modulo: '02', orden: 6, formato: 7,
  titulo: 'Peticiones sobre datos de personas',
  subtitulo: 'Cifras que se pueden comprobar y personas que no quedan expuestas',
  minutos: 30, minPractica: 35, dominios: ['D5'],
  aprender: [
    ['Preparar los datos antes de subirlos', 'Mínimos, seudonimizados y con los grupos pequeños agregados.'],
    ['Pedir cifras trazables', 'Perímetro descrito, fórmula acordada y cálculo con código.'],
    ['Verificar y presentar con su ficha', 'Recuento, una cifra a mano y cada dato con su definición y su fuente.'],
  ],

  apertura: {
    encargo: [
      'El comité de dirección del trimestre quiere saber <strong>dónde se concentra la rotación</strong> y si hay algún departamento en alarma. Tienes la exportación del sistema de RR. HH. con altas, bajas y motivos de 2026, y dos días.',
      'La exportación trae de todo: nombres, DNI, fecha de nacimiento, salario, motivo de baja y, en algunas filas, observaciones de la entrevista de salida. Y en Calidad solo hay tres personas.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Qué subes a Claude?',
        o: [
          ['La exportación completa: la cuenta de empresa es segura', false, 'Que la cuenta esté aprobada no cambia el principio de minimización: solo los datos necesarios para la pregunta.'],
          ['Una copia con solo las columnas necesarias, un ID en lugar del nombre y Calidad agregada con otro departamento', true, 'Minimizar, seudonimizar y agregar los grupos pequeños. Es la sesión 1.'],
          ['La exportación completa, pidiendo a Claude que no mire los nombres', false, 'Pedir que no mire no reduce lo que has compartido. Lo que no hace falta no se sube.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Preparar', minutos: 10,
      recuerda: { h: 'justo',
        p: "Antes de leer: la exportación trae muchas más columnas de las que pide la pregunta. ¿Qué te dice el hábito de 01.3?",
        r: "El conjunto más pequeño que consigue el resultado. Aquí, además, cada columna de más es un riesgo para las personas: esta sesión lo convierte en regla." },
      titulo: 'Solo los datos que la pregunta necesita',
      pregunta: '¿Qué datos subo y cómo los preparo?',
      problema: 'Para saber dónde se concentra la rotación, ¿hace falta el nombre? ¿El salario? ¿La fecha de nacimiento? ¿Las observaciones de la entrevista de salida?',
      idea: [
        'La pregunta decide los datos, no al revés. Para una cifra por departamento basta con un identificador, el departamento y las fechas o importes que usa la pregunta. Todo lo demás sobra. Es el principio de <strong>minimización</strong> del RGPD: tratar solo los datos adecuados, pertinentes y limitados a lo necesario para la finalidad.',
        'Tres operaciones, sobre una <strong>copia</strong>, nunca sobre el original: <strong>quitar</strong> lo que la pregunta no usa, <strong>seudonimizar</strong> (cambiar el nombre por un ID) y <strong>agregar</strong> los grupos pequeños (un departamento de tres personas se une a otro o pasa a «otros»), porque con tres personas una cifra señala a alguien.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Tres operaciones antes de subir', items: [
        ['Quitar', 'Lo que la pregunta no usa: salud, salario, contacto, observaciones libres.', 'Minimización'],
        ['Seudonimizar', 'El nombre y el DNI, por un identificador.', 'Siguen siendo datos personales'],
        ['Agregar', 'Los grupos de menos de 5 personas, en uno mayor o en «otros».', 'Para que una cifra no señale a nadie'],
      ] },
      porDentro: [
        '<strong>Seudonimizar no es anonimizar.</strong> El RGPD define la seudonimización como tratar los datos de forma que ya no se puedan atribuir a una persona sin información adicional que se guarda por separado. Pero si esa tabla de correspondencia existe, los datos siguen siendo personales y se les aplican todas las reglas. Solo son anónimos cuando ya no es posible identificar a la persona con medios razonables.',
        'Agregar los grupos pequeños es lo que en protección de datos se conoce como la idea del <em>k-anonimato</em>: que cada combinación de datos visible corresponda al menos a <em>k</em> personas. Un umbral de 5 es una práctica habitual, no una cifra legal; si tu empresa tiene el suyo, manda el de tu empresa.',
      ],
      dilo: {
        termino: 'Minimización de datos', en: 'data minimisation',
        define: 'Principio del RGPD (art. 5.1.c): los datos personales deben ser adecuados, pertinentes y limitados a lo necesario para la finalidad para la que se tratan.',
        equipo: 'Antes de subir una exportación, quitamos todo lo que la pregunta no necesita y cambiamos los nombres por un ID.',
        tecnico: 'Aplicamos minimización por finalidad, seudonimización con la tabla de correspondencia fuera del entorno y agregación con un umbral mínimo de grupo.',
        direccion: 'Usamos la IA con datos de personas sin exponer a nadie: solo lo necesario y sin poder identificar a las personas en los resultados.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Columnas de la exportación del sistema de RR. HH. ¿Qué haces con cada una para analizar la rotación por departamento?',
          cajas: ['Se queda', 'Se quita', 'Se transforma'],
          items: [
            ['Nombre y apellidos', 2, 'Se sustituye por un identificador (seudonimización).'],
            ['Departamento', 0, 'Es la dimensión del análisis (y Calidad se agrega).'],
            ['Salario bruto anual', 1, 'La pregunta no lo necesita.'],
            ['Fecha de baja', 0, 'Imprescindible para calcular la rotación.'],
            ['Observaciones de la entrevista de salida', 1, 'Texto libre que puede identificar a la persona y no es necesario para la cifra.'],
          ] },
      ],
      llevate: 'La pregunta decide los datos: quitar, seudonimizar y agregar, sobre una copia. Seudonimizar no es anonimizar.',
    },
    {
      id: 's2', corto: 'Cifras trazables', minutos: 12,
      titulo: 'Cada cifra con su fórmula, su perímetro y su fuente',
      pregunta: '¿Cómo pido una cifra que pueda defender ante el comité?',
      problema: 'Claude te dice que la rotación de Logística es del 18 %. En el informe del año pasado salía el 11 %. ¿Ha subido o se ha calculado distinto?',
      idea: [
        'Muchos indicadores tienen <strong>varias definiciones</strong> válidas: la rotación, con todas las bajas o solo las voluntarias; un margen, bruto o neto; un plazo, en días naturales o hábiles. Si no se fija cuál, dos cifras correctas no se pueden comparar. Por eso, antes de calcular, describe el <strong>periodo</strong> y el <strong>perímetro</strong> (quién entra: país, sede, colectivo) y pide que Claude <strong>proponga la fórmula y espere tu confirmación</strong>.',
        'Y que calcule con <strong>código</strong>. Claude no consulta una base de datos: genera texto. Con la herramienta de análisis activa, el cálculo lo hace un programa y puedes ver la tabla de cálculo. Hecho «de cabeza» sobre cientos de filas, el resultado puede parecer correcto sin serlo.',
      ],
      porDentro: [
        'La mayoría de los descuadres no son errores de cálculo, sino de <strong>definición</strong>: otra fórmula, otro periodo u otro perímetro. Por eso un analista sénior no presenta una cifra sin su ficha: definición, fórmula, periodo, perímetro y fuente (archivo y fecha de extracción). Cualquiera puede rehacerla y llegar al mismo número.',
        'Pedir primero el recuento y las incoherencias («dime cuántas filas lees y si ves fechas imposibles o duplicados») detecta antes de calcular los problemas de la exportación, que de otro modo acabarían escondidos dentro de un porcentaje.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Aquí tienes el Excel de la plantilla. ¿Cuál es la rotación?',
         'Adjunto una exportación del sistema de RR. HH. seudonimizada (id_empleado, departamento, fecha_alta, fecha_baja, motivo_baja).\nPeriodo: 1 de enero a 31 de diciembre de 2026. Perímetro: España, plantilla propia.\n1. Dime cuántas filas lees y si hay fechas incoherentes o duplicados.\n2. Propón la fórmula de rotación y espera mi confirmación.\n3. Calcula con código por departamento y muéstrame la tabla de cálculo.\n4. No muestres grupos de menos de 5 personas.',
         'perímetro y periodo explícitos, recuento antes de calcular, fórmula acordada, cálculo con código visible y umbral de grupo.'],
      ] },
      dilo: {
        termino: 'Trazabilidad de una métrica', en: 'metric lineage',
        define: 'Poder reconstruir una cifra desde su origen: de qué datos sale, con qué fórmula, para qué periodo y perímetro, y quién la calculó y cuándo.',
        equipo: 'Ninguna cifra sale sin su fórmula, su periodo, su perímetro y su fuente.',
        tecnico: 'Acordamos la definición antes de calcular, ejecutamos el cálculo con código reproducible y documentamos la procedencia de cada métrica.',
        direccion: 'Cada número que presentamos se puede rehacer y comparar: si cambia, sabemos si es la realidad o la forma de medir.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Esta petición dará una cifra que no podrás defender ante el comité. ¿Qué línea lo provoca?',
          lineas: [
            'Adjunto la exportación seudonimizada de altas y bajas de 2026 (España, plantilla propia).',
            'Dime cuántas filas lees y si hay fechas incoherentes.',
            'Calcula directamente la rotación por departamento con la fórmula que te parezca más adecuada.',
            'Muéstrame la tabla de cálculo.',
          ],
          fallo: 2,
          porque: 'Si la fórmula la elige Claude, la cifra puede no ser comparable con la de tu empresa ni con la del año pasado, y no sabrás por qué.',
          arreglo: '«Propón la fórmula de rotación y espera mi confirmación antes de calcular.»' },
      ],
      llevate: 'Periodo y perímetro escritos, fórmula acordada antes de calcular y cálculo con código. Cada cifra, con su ficha.',
    },
    {
      id: 's3', corto: 'Verificar', minutos: 6,
      recuerda: { h: 'verificar',
        p: "Tienes la cifra y mañana la presentas. Según 01.5, ¿qué haces antes?",
        r: "Las cifras se verifican con código y cuadradas contra la fuente: recuento de filas, una cifra calculada a mano y el mismo periodo, perímetro y fórmula que la referencia." },
      titulo: 'Verificar antes de presentar, y los límites',
      pregunta: '¿Qué compruebo antes de llevarlo al comité, y qué no debo pedir nunca?',
      problema: 'Tienes la tabla. Logística sale en el 17,2 %. Antes del comité, ¿cómo sabes que es correcta? Y un miembro del comité pregunta si se podría usar la IA para detectar qué empleados están desmotivados a partir de sus correos.',
      idea: [
        'Dos comprobaciones rápidas evitan el error que nadie ve: que el <strong>total de filas</strong> coincida con la exportación y que <strong>una cifra</strong>, calculada por ti en Excel, coincida con la de Claude. Si no coincide, casi siempre es la fórmula, el periodo o el perímetro.',
        'Y dos límites. Si el resultado se usa para <strong>decidir sobre una persona</strong> (promociones, despidos, asignación de tareas), es un uso de alto riesgo según el AI Act: Claude propone, decide y revisa una persona, y queda documentado. Y <strong>inferir las emociones</strong> de los empleados en el trabajo está prohibido por el AI Act, salvo por motivos médicos o de seguridad.',
      ],
      porDentro: [
        'El AI Act prohíbe los sistemas de IA que infieren las emociones de una persona física en el lugar de trabajo (art. 5.1.f), con excepciones por motivos médicos o de seguridad. Analizar los temas de una encuesta anónima y agregada no es lo mismo que inferir el estado emocional de un empleado concreto a partir de sus correos. Ante la duda, consulta con Legal y con el delegado de protección de datos.',
        'En empleo, el anexo III del AI Act considera de alto riesgo los sistemas que se usan para tomar decisiones sobre las condiciones laborales, la promoción o la extinción de la relación, para asignar tareas según el comportamiento o los rasgos personales, o para supervisar y evaluar el rendimiento. La cifra de rotación por departamento informa una decisión organizativa; una puntuación de «riesgo de fuga» por empleado ya decide sobre personas.',
      ],
      dilo: {
        termino: 'Uso de alto riesgo', en: 'high-risk use',
        define: 'En el AI Act, uso de un sistema de IA que puede afectar de forma significativa a los derechos de las personas, como las decisiones de empleo; exige supervisión humana, documentación y otras obligaciones.',
        equipo: 'Para ver tendencias por departamento, adelante. Para decidir sobre una persona concreta, Claude prepara y decide alguien del equipo.',
        tecnico: 'Distinguimos el análisis agregado del uso que afecta a personas concretas: en el segundo hay supervisión humana documentada, y la inferencia de emociones en el trabajo queda fuera.',
        direccion: 'Usamos la IA para entender tendencias, no para juzgar a personas: así cumplimos el AI Act y protegemos la confianza del equipo.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Un miembro del comité propone usar Claude para detectar qué empleados están desmotivados a partir del tono de sus correos. ¿Qué respondes?',
          o: [
            ['Que sí, si se hace con datos seudonimizados', false, 'Seudonimizar no cambia la naturaleza del uso: inferir emociones de empleados en el trabajo está prohibido por el AI Act.'],
            ['Que no: inferir emociones de empleados en el trabajo está prohibido. Propones analizar la encuesta de clima, anónima y agregada', true, 'Rechazas el uso prohibido y ofreces una alternativa legítima que responde a la misma preocupación.'],
            ['Que sí, si una persona revisa después los resultados', false, 'La supervisión humana es necesaria en los usos de alto riesgo, pero no convierte en legal un uso prohibido.'],
          ] },
      ],
      llevate: 'Recuento y una cifra a mano antes de presentar. Sobre personas concretas, decide una persona; inferir emociones en el trabajo, nunca.',
    },
  ],

  taller: {
    intro: 'Primero, una petición para arreglar. Después, tus datos reales (siempre con una copia preparada).',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para que no exponga a nadie y dé cifras que puedas defender.',
        original: 'Analiza el absentismo de [nombre y apellidos de una empleada] y de su equipo con el Excel adjunto.',
        modelo: 'Adjunto una exportación seudonimizada de ausencias de 2026 (id_empleado, departamento, tipo_ausencia, días), sin diagnósticos.\nPerímetro: Logística, España, plantilla propia.\n1. Dime cuántas filas lees y si ves datos incoherentes.\n2. Propón la fórmula de la tasa de absentismo y espera mi confirmación.\n3. Calcula con código por departamento y tipo de ausencia.\nNo muestres grupos de menos de 5 personas: agrúpalos en «otros».',
        mira: [
          'No nombra a nadie ni analiza a una persona concreta.',
          'Sube solo las columnas necesarias, sin datos de salud.',
          'Describe el perímetro y acuerda la fórmula antes de calcular.',
          'Calcula con código y agrega los grupos pequeños.',
        ] },
    ],
  },

  practica: [
    ['Prepara una exportación', 'Haz una copia de una exportación real y aplícale la lista de anonimización: columnas mínimas, IDs y grupos pequeños agrupados.', 10],
    ['Fórmula primero', 'Pide un indicador que uses (rotación, absentismo) haciendo que Claude proponga la fórmula y espere tu confirmación.', 10],
    ['Comprueba una cifra a mano', 'Del resultado, elige una cifra y calcúlala tú en Excel. Si no coincide, encuentra por qué.', 5],
  ],
  entregable: {
    titulo: 'Un indicador de plantilla, de la exportación a la ficha',
    enunciado: 'Elige un indicador que presentes a menudo (rotación, absentismo, antigüedad media) y llévalo de principio a fin con datos ficticios que imiten tu exportación del sistema de RR. HH.: preparación, petición, verificación y ficha de la cifra.',
    entrega: [
      'La lista de columnas: cuáles quedan, cuáles se quitan y cuáles se transforman, con su porqué.',
      'La petición con perímetro, fórmula acordada y cálculo con código.',
      'La verificación (recuento y una cifra a mano) y la ficha completa de la cifra.',
    ],
    rubrica: [
      ['Preparación', 'Sube columnas innecesarias o nombres.', 'Columnas mínimas, seudonimizadas y grupos pequeños agregados.', 'Y explica quién guarda la tabla de correspondencia y dónde.'],
      ['Definición', 'Fórmula sin acordar o perímetro sin escribir.', 'Periodo, perímetro y fórmula confirmados antes de calcular.', 'Y compara su definición con la oficial de la empresa.'],
      ['Verificación', 'Acepta la cifra sin comprobarla.', 'Recuento y una cifra a mano coinciden.', 'Y explica una diferencia encontrada y cómo la resolvió.'],
      ['Ficha y límites', 'Cifra sin fuente.', 'Ficha completa: definición, fórmula, periodo, perímetro y fuente.', 'Y deja claro qué no se puede concluir sobre personas concretas.'],
    ],
    revisar: 'Actúa como responsable de protección de datos y analista de People Analytics a la vez. Evalúa mi trabajo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<trabajo>\n[pega aquí las columnas, la petición, la verificación y la ficha]\n</trabajo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime si alguna cifra o combinación de datos podría identificar a una persona.',
  },

  errores: [
    ['Subir la exportación completa con nombres.', 'Copia reducida, seudonimizada y con grupos pequeños agregados.'],
    ['Aceptar una cifra sin fórmula.', 'Fórmula propuesta por Claude y confirmada por ti antes de calcular.'],
    ['Cálculos «de cabeza» sobre muchas filas.', 'Que calcule con código y te enseñe la tabla.'],
    ['Usar el análisis para decidir sobre una persona sin revisión.', 'Alto riesgo: propone Claude, decide una persona, y queda documentado.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Vas a subir datos de personas",
        "frase": "Antes, sobre una copia: quita lo que la pregunta no usa, cambia nombres por un identificador y agrupa los grupos pequeños.",
        "evita": "Exponer a personas concretas."
      },
      {
        "cuando": "Pides un indicador",
        "frase": "«Propón la fórmula y espera mi confirmación antes de calcular.»",
        "evita": "Dos cifras correctas que no se pueden comparar."
      },
      {
        "cuando": "Delimitas el análisis",
        "frase": "«Periodo: [fechas]. Perímetro: [quién entra].»",
        "evita": "Cifras sin contexto."
      },
      {
        "cuando": "Hay muchas filas",
        "frase": "«Calcula con código y enséñame la tabla.»",
        "evita": "Cálculos de cabeza."
      },
      {
        "cuando": "Presentas la cifra",
        "frase": "Cada cifra con su ficha: definición, fórmula, periodo, perímetro y fuente.",
        "evita": "Cifras que nadie puede comprobar."
      }
    ],
    "ejemplos": [
      [
        "Te paso la exportación completa, con nombres. ¿Qué departamento tiene más bajas?",
        "Te paso una copia con id, departamento, fecha de alta, fecha de baja y motivo: sin nombres, y los departamentos de menos de 5 personas en «otros». Propón la fórmula de la tasa de bajas por departamento y espera mi confirmación.",
        "solo lo que la pregunta necesita, seudonimizado y agregado; la fórmula, antes de calcular."
      ],
      [
        "Rotación: 17 %.",
        "Rotación de Logística 2026: 17,2 %. Bajas voluntarias / plantilla media × 100. Periodo: enero a diciembre de 2026. Perímetro: España, plantilla propia. Fuente: exportación del 05-01-2027.",
        "con su ficha, la cifra se puede comprobar y comparar."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Cambias los nombres por un identificador. ¿Ya son datos anónimos?",
        "o": [
          [
            "Sí",
            false,
            "Seudonimizar no es anonimizar."
          ],
          [
            "No: siguen siendo datos personales",
            true,
            "Con otros datos se puede volver a identificar a la persona."
          ],
          [
            "Solo si borras también las fechas",
            false,
            "Ayuda, pero no los convierte en anónimos por sí solo."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Quieres usar el análisis para decidir sobre una persona concreta. ¿Cómo?",
        "o": [
          [
            "Que lo decida Claude con los datos",
            false,
            "Es un uso de alto riesgo."
          ],
          [
            "Propone Claude, decide una persona y queda documentado",
            true,
            "Sobre personas concretas, decide una persona."
          ],
          [
            "Decides tú, sin dejar constancia",
            false,
            "La supervisión humana debe quedar registrada."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea puede señalar a alguien. ¿Cuál?",
        "lineas": [
          "Usa la copia seudonimizada.",
          "Muestra la tasa por departamento.",
          "Incluye el departamento de Calidad aunque solo tenga 3 personas.",
          "Calcula con código."
        ],
        "fallo": 2,
        "porque": "Con tres personas, una cifra señala a alguien.",
        "arreglo": "«Agrupa los departamentos de menos de 5 personas en «otros».»"
      }
    ]
  },
  chuleta: {
    "titulo": "Datos de personas",
    "puntos": [
      "La pregunta decide los datos: quitar, seudonimizar y agregar, sobre una copia.",
      "Periodo y perímetro escritos; fórmula acordada antes de calcular; cálculo con código.",
      "Cada cifra con su ficha. Sobre personas concretas, decide una persona."
    ],
    "plantilla": "Análisis con cifras trazables"
  },
  esencial: {
    resumen: [
      'La pregunta decide los datos: quitar, seudonimizar y agregar, sobre una copia. Seudonimizar no es anonimizar.',
      'Periodo y perímetro escritos; fórmula acordada antes de calcular; cálculo con código.',
      'Recuento y una cifra a mano antes de presentar; cada cifra con su ficha.',
      'Sobre personas concretas, decide una persona; inferir emociones en el trabajo está prohibido.',
    ],
    tabla: { titulo: 'Ficha de una cifra', cab: ['Campo', 'Ejemplo'], filas: [
      ['Cifra', 'Rotación de Logística 2026: 17,2 %'], ['Definición', 'Bajas voluntarias sobre plantilla media'], ['Fórmula', 'bajas voluntarias / plantilla media × 100'],
      ['Periodo', '1 ene – 31 dic 2026'], ['Perímetro', 'España, plantilla propia'], ['Fuente', 'Exportación del sistema de RR. HH. del 05-01-2027'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Análisis con cifras trazables', uso: 'Cualquier indicador calculado a partir de una exportación.',
        texto: 'Adjunto [exportación] seudonimizada con estas columnas: [columnas y qué significan].\nPeriodo: [desde – hasta]. Perímetro: [sede, país, colectivo].\n1. Dime cuántas filas lees y si ves datos incoherentes (fechas imposibles, duplicados).\n2. Propón la fórmula de [indicador] y espera mi confirmación.\n3. Calcula con código por [dimensión] y muéstrame la tabla de cálculo.\n4. No muestres grupos de menos de [5] personas.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de anonimización antes de subir', uso: 'Repásala antes de adjuntar datos de personas.',
        texto: '[ ] Trabajo con una copia, no con el original.\n[ ] Solo las columnas que necesita la pregunta.\n[ ] Nombres, DNI y contactos sustituidos o eliminados.\n[ ] Sin columnas de salud, nómina o datos especiales si no son imprescindibles.\n[ ] Grupos de menos de [5] personas agregados.\n[ ] Sé quién puede volver a identificar a las personas y dónde está esa tabla.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Ficha de cifra para presentar', uso: 'Para cada dato que vaya a un informe o a dirección.',
        texto: 'Cifra: [valor]\nDefinición: [qué mide]\nFórmula: [cálculo]\nPeriodo: [desde – hasta]\nPerímetro: [quién entra]\nFuente: [archivo y fecha de extracción]' },
    ],
  },
  repaso: [
    ['Tu cifra de rotación no coincide con la del informe oficial. ¿Qué compruebas primero?', 'La fórmula, el periodo y el perímetro: casi todos los descuadres vienen de definiciones distintas.'],
    ['¿Es lo mismo seudonimizar que anonimizar?', 'No. Si el ID se puede volver a unir con la persona, siguen siendo datos personales para el RGPD.'],
    ['¿Por qué pedir que calcule con código?', 'Porque el cálculo lo hace un programa revisable, en lugar de una estimación que puede parecer correcta sin serlo.'],
    ['¿Se puede usar Claude para detectar empleados desmotivados a partir de sus correos?', 'No: inferir emociones de las personas en el trabajo está prohibido por el AI Act, salvo motivos médicos o de seguridad.'],
  ],
  masAlla: [
    ['Del análisis puntual a la skill', 'Cuando un análisis se repite cada mes, la fórmula, el perímetro y las comprobaciones deben fijarse en una skill o un script, para que salga igual cada vez. Es el puente entre este módulo y el 03.'],
    ['Combinaciones que identifican', 'Aunque cada columna sea inocente, su combinación puede señalar a alguien: «mujer, mayor de 55, Calidad, Girona» puede ser una sola persona. Revisa las combinaciones visibles, no solo las columnas.'],
    ['Quién puede ver qué', 'Minimizar también es decidir quién ve el resultado. Una tabla agregada para el comité no necesita el detalle por persona que sí puede necesitar el equipo de Relaciones Laborales.'],
  ],
  glosario: [
    ['Minimización', 'Principio del RGPD: tratar solo los datos personales necesarios para la finalidad.'],
    ['Seudonimización', 'Sustituir datos identificativos por un código que se puede revertir con información guardada aparte. Siguen siendo datos personales.'],
    ['Anonimización', 'Tratamiento tras el cual ya no es posible identificar a la persona; los datos dejan de ser personales.'],
    ['Perímetro', 'Qué población entra en una cifra: sede, país, colectivo, tipo de contrato.'],
    ['Trazabilidad de una métrica', 'Poder reconstruir una cifra desde su origen: datos, fórmula, periodo, perímetro y fuente.'],
    ['K-anonimato', 'Que cada combinación de datos visible corresponda al menos a k personas, para que no se pueda señalar a nadie.'],
  ],
  fuentes: [
    ['Reglamento General de Protección de Datos (RGPD)', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'],
    ['Reglamento de Inteligencia Artificial (AI Act)', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'],
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
  ],
};
