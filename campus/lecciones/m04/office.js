// Lección 04.3 · Claude en Excel, Word y PowerPoint — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: el Excel mensual de plantilla del equipo, que alimenta otros informes, y la presentación trimestral.
// Fuentes verificadas el 2026-11-27: Claude Help Center · Use skills in Claude (las skills se aplican en los complementos de
// Excel, PowerPoint, Word y Outlook), Create and edit files y Use Claude Cowork safely (los complementos de Excel y PowerPoint
// pueden pasarse contexto entre aplicaciones). La disponibilidad depende del plan y de la empresa.
window.LECCIONES_V5['04-03'] = {
  id: '04-03', modulo: '04', orden: 3, formato: 7,
  titulo: 'Claude en Excel, Word y PowerPoint',
  subtitulo: 'Dos caminos: que Claude cree los archivos o que trabaje dentro de ellos con los complementos',
  minutos: 25, minPractica: 25, dominios: ['D3', 'D4'],
  aprender: [
    ['Distinguir los dos caminos', 'Pedirle a Claude que cree el archivo o trabajar dentro de Office con los complementos de Claude.'],
    ['Elegir según la tarea', 'Archivo nuevo frente a modificar uno que ya usa tu equipo.'],
    ['Mantener el formato', 'Skills de marca y de formato también dentro de los complementos.'],
  ],

  apertura: {
    encargo: [
      'Cada mes actualizas el <strong>Excel de plantilla</strong> del equipo: una hoja por mes, una hoja «Resumen» con fórmulas y unos rangos con nombre que alimentan el cuadro de mando de Power BI y dos informes de otros departamentos. Y cada trimestre, una <strong>presentación</strong> para dirección con esas cifras.',
      'Este mes pruebas a pedirle a Claude en el chat «un Excel de plantilla con los datos de noviembre». El archivo que te devuelve está muy bien hecho… y el cuadro de mando deja de cargar.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué ha fallado?',
        o: [
          ['Claude ha calculado mal las cifras', false, 'Las cifras pueden estar bien: el problema es otro.'],
          ['Has pedido un archivo nuevo cuando necesitabas cambiar el que ya usan otros, respetando su estructura', true, 'Un archivo nuevo no tiene los nombres de hojas ni los rangos de los que dependen los demás. Sesiones 1 y 2.'],
          ['Power BI no admite archivos hechos con IA', false, 'A Power BI le da igual quién haga el archivo; le importa su estructura.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Dos caminos', minutos: 8,
      titulo: 'Crear el archivo o trabajar dentro',
      pregunta: '¿De qué formas puede trabajar Claude con Office?',
      problema: 'Tienes tres tareas este mes: el Excel de plantilla que ya existe, un informe nuevo de absentismo en Word y la presentación trimestral, que se monta sobre la del trimestre anterior.',
      idea: [
        'Hay dos caminos. El primero ya lo conoces (lección 03.6): <strong>pedir el archivo</strong> en la conversación de Claude, y lo crea de cero. El segundo son los <strong>complementos de Claude</strong> para Excel, PowerPoint, Word y Outlook: Claude trabaja <strong>dentro</strong> del archivo que tienes abierto.',
        'La regla para elegir es sencilla: si el archivo no existe, se pide; si ya existe y otros dependen de él, se trabaja dentro, respetando su estructura. La disponibilidad de los complementos depende de tu plan y de lo que haya aprobado tu empresa: compruébalo con TI.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Qué camino elegir', items: [
        ['Crear el archivo', 'Pídeselo a Claude en la conversación, cuando no existe.', 'El informe nuevo de absentismo'],
        ['Complemento de Excel', 'Dentro de una hoja que ya usa el equipo.', 'Añadir noviembre al Excel de plantilla'],
        ['Complemento de PowerPoint', 'Dentro de una presentación ya hecha.', 'Actualizar la presentación trimestral'],
      ] },
      porDentro: [
        'Un archivo que lleva tiempo en uso tiene <strong>dependencias</strong> que no se ven: un rango con nombre que lee Power BI, una hoja que otro libro enlaza, una tabla con un nombre concreto. Un archivo nuevo, por bueno que sea, no las tiene, y todo lo que dependía del antiguo se rompe.',
        'Con el complemento, Claude ve el archivo real: sus hojas, sus fórmulas y su formato. Puede seguir el patrón de lo que ya hay en lugar de inventar uno nuevo.',
      ],
      dilo: {
        termino: 'Dependencia aguas abajo', en: 'downstream dependency',
        define: 'Proceso, informe o sistema que consume la salida de otro y que deja de funcionar si esa salida cambia de estructura (nombres, columnas, rangos).',
        equipo: 'Ese Excel lo leen otros: se cambia por dentro, sin tocar su estructura.',
        tecnico: 'El libro es fuente de un modelo de Power BI y de dos libros enlazados; mantenemos el esquema y los rangos con nombre.',
        direccion: 'Actualizamos los datos sin romper los informes que dependen de ellos.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Tus tareas del mes. ¿Qué camino eliges para cada una?',
          cajas: ['Crear el archivo', 'Trabajar dentro (complemento)'],
          items: [
            ['El informe nuevo de absentismo en Word', 0, 'No existe todavía.'],
            ['Añadir noviembre al Excel de plantilla', 1, 'Otros dependen de su estructura.'],
            ['Actualizar la presentación trimestral sobre la del trimestre anterior', 1, 'Ya tiene formato y estructura.'],
            ['Una hoja de cálculo para un análisis puntual que solo usarás tú', 0, 'Nadie depende de ella.'],
          ] },
      ],
      llevate: 'Archivo nuevo: pídelo. Archivo que ya usa tu equipo: trabaja dentro con el complemento, respetando su estructura.',
    },
    {
      id: 's2', corto: 'Sin romper nada', minutos: 9,
      recuerda: { h: 'terminado',
        p: "Vas a pedir un cambio en un archivo que usan otras personas. Según 01.0, ¿qué tiene que llevar el encargo?",
        r: "Terminado cuando (con qué cifra lo compruebas), qué no tocar y el patrón que debe seguir. Y aquí, además, una copia antes de empezar." },
      titulo: 'Cambiar un archivo que otros usan',
      pregunta: '¿Cómo pido un cambio dentro de un Excel del equipo?',
      problema: 'Ahora sí, con el complemento abierto en el Excel de plantilla. Vas a pedir que añada noviembre. ¿Qué le dices para que no toque lo que no debe?',
      idea: [
        'Antes de pedir nada: <strong>guarda una copia</strong>. Después, el encargo dice tres cosas. Qué cambiar, sobre qué hoja. Qué <strong>no puede tocar</strong>: nombres de hojas, encabezados, rangos con nombre y fórmulas de otras hojas. Y qué <strong>patrón seguir</strong>: «las mismas fórmulas que octubre».',
        'Al final, pide que te diga qué celdas ha cambiado y que compruebe una cifra de control: por ejemplo, que el total del mes coincide con el de los datos de origen.',
      ],
      porDentro: [
        'Un <strong>rango con nombre</strong> es un conjunto de celdas con una etiqueta («Plantilla_Total») que otras fórmulas y otros programas usan para encontrarlas. Si alguien inserta una columna o renombra la hoja, el rango puede dejar de apuntar a donde debe sin dar ningún error visible.',
        'Por eso decir «no cambies» es más útil que confiar en que Claude lo deduzca: no sabe qué rangos usa Power BI. Tú sí.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Añade los datos de noviembre.',
         'En la hoja Noviembre (créala copiando Octubre), pega los datos de la exportación adjunta siguiendo las mismas fórmulas que Octubre.\nNo cambies: nombres de hojas, encabezados, rangos con nombre ni la hoja Resumen salvo para extender sus fórmulas a noviembre.\nAl terminar, dime qué celdas has cambiado y comprueba que el total de plantilla de noviembre coincide con 1.214.',
         'el encargo dice qué tocar, qué no, qué patrón seguir y con qué cifra comprobarlo.'],
      ] },
      dilo: {
        termino: 'Cambio no disruptivo', en: 'non-breaking change',
        define: 'Modificación que añade o actualiza contenido sin alterar la estructura de la que dependen otros (nombres, columnas, interfaces), de modo que lo que ya funcionaba sigue funcionando.',
        equipo: 'Añadimos el mes sin tocar nombres ni rangos: el cuadro de mando sigue cargando.',
        tecnico: 'Extensión del libro respetando esquema y rangos con nombre; validación con un total de control.',
        direccion: 'Los informes se actualizan sin interrupciones.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tu encargo al complemento de Excel. Una línea puede romper el cuadro de mando. ¿Cuál?',
          lineas: [
            'Crea la hoja Noviembre copiando Octubre y pega los datos nuevos.',
            'Sigue las mismas fórmulas que Octubre.',
            'Aprovecha para renombrar las hojas con un formato más claro (2026-11, 2026-10…).',
            'Dime qué celdas has cambiado y comprueba el total de plantilla.',
          ],
          fallo: 2,
          porque: 'Renombrar hojas puede romper los enlaces y los rangos de los que dependen Power BI y los otros informes.',
          arreglo: 'No tocar nombres de hojas; si quieres cambiarlos, es otro proyecto, con los dueños de los informes.' },
      ],
      llevate: 'Copia antes, di qué no puede tocar, qué patrón seguir y con qué cifra comprobarlo.',
    },
    {
      id: 's3', corto: 'Marca y paso de datos', minutos: 8,
      recuerda: { h: 'verificar',
        p: "Una cifra se quedó con el valor del periodo anterior y nadie lo vio. Según 01.5, ¿cómo se comprueban las cifras?",
        r: "Contra la fuente y cuadradas, no a ojo. Pide de qué celda sale cada cifra y comprueba al menos las que van a quien decide." },
      titulo: 'Tu marca dentro de Office, y las cifras sin copiar a mano',
      pregunta: '¿Cómo llevo las cifras del Excel a la presentación sin errores?',
      problema: 'Cada trimestre copias a mano veinte cifras del Excel a la presentación. El trimestre pasado, una se quedó con el valor del anterior y nadie lo vio hasta la reunión.',
      idea: [
        'Dos ayudas. Según el centro de ayuda, <strong>las skills también se aplican en los complementos</strong> de Excel, PowerPoint, Word y Outlook: tu skill de marca (lección 03.5) funciona dentro de PowerPoint. Y los complementos de <strong>Excel y PowerPoint pueden pasarse contexto</strong> entre sí, así que las cifras pueden ir del libro a las diapositivas sin copiarlas a mano.',
        'Otra opción es que <strong>Claude, trabajando con tus archivos,</strong> prepare el análisis y la presentación (lección 04.4) y después los ajustes con los complementos. En los dos casos, la revisión final se hace en el propio archivo: cifras, fórmulas y estilo.',
      ],
      porDentro: [
        'Copiar a mano no es solo lento: es la forma más común de que una presentación diga una cifra distinta a la del informe. Cada copia manual es un punto donde puede entrar un error que nadie va a buscar.',
        'Cuando las cifras pasan de una aplicación a otra con Claude, el riesgo cambia de sitio: ya no es un error de tecleo, sino tomar la celda equivocada. Por eso se pide que diga de qué celda sale cada cifra, y se comprueban dos o tres.',
      ],
      dilo: {
        termino: 'Fuente única de las cifras', en: 'single source of truth',
        define: 'Principio por el que cada cifra que aparece en varios documentos procede de un único origen, sin copias manuales intermedias que puedan desincronizarse.',
        equipo: 'Las cifras de la presentación salen del Excel, no de copiarlas a mano.',
        tecnico: 'Las diapositivas se alimentan del libro mediante el complemento; cada cifra referencia su celda de origen.',
        direccion: 'La presentación y el informe siempre dicen lo mismo, porque salen del mismo sitio.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Quieres actualizar la presentación trimestral con las cifras del Excel y con la marca de la empresa. ¿Qué haces?',
          o: [
            ['Pedir en el chat una presentación nueva y pegar las cifras a mano', false, 'Pierdes el formato de la presentación existente y vuelves a copiar a mano.'],
            ['Con el complemento de PowerPoint y tu skill de marca, actualizar la presentación tomando las cifras del Excel y diciendo de qué celda sale cada una', true, 'Trabajas dentro, con tu marca y sin copias manuales; y puedes comprobar el origen de cada cifra.'],
            ['Hacer una captura del Excel y pegarla en una diapositiva', false, 'Rápido, pero ilegible y sin marca; y la captura no se actualiza.'],
          ] },
      ],
      llevate: 'Las skills funcionan en los complementos; Excel y PowerPoint se pasan las cifras. Pide de qué celda sale cada una y compruébalo.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo para el complemento de Excel. Después, tus tareas del mes.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo para el complemento de PowerPoint.',
        original: 'Actualiza la presentación con los datos nuevos y ponla bonita.',
        modelo: 'Actualiza esta presentación con las cifras del tercer trimestre del Excel de plantilla (hoja Resumen).\nMantén la estructura y el orden de las diapositivas; aplica la skill de marca.\nEn cada diapositiva, indica en las notas de qué celda sale cada cifra.\nNo añadas ni quites diapositivas.\nAl terminar, dime qué cifras han cambiado respecto al trimestre anterior.',
        mira: [
          '«Datos nuevos» se concreta: qué trimestre, qué libro, qué hoja.',
          '«Bonita» se sustituye por la skill de marca.',
          'Cada cifra con su celda de origen, para poder comprobarla.',
          'Se protege la estructura de la presentación.',
        ] },
    ],
  },

  practica: [
    ['Elige el camino', 'Lista tres tareas con Office de tu mes y decide para cada una: crear o trabajar dentro.', 5],
    ['Cambio respetuoso', 'Con un Excel ficticio, escribe el prompt para añadir un mes nuevo sin tocar nombres de hojas ni columnas.', 10],
    ['Prueba lo que tengas', 'Usa el camino que tengas disponible y revisa fórmulas y formato en el archivo.', 10],
  ],
  entregable: {
    titulo: 'El encargo de un cambio en un archivo del equipo',
    enunciado: 'Elige un Excel o una presentación que tu equipo usa cada mes y de la que dependen otros (un cuadro de mando, un informe de otro departamento). Escribe el encargo para actualizarlo con el complemento, con datos ficticios.',
    entrega: [
      'Qué depende de ese archivo y qué no se puede tocar (hojas, rangos, columnas).',
      'El encargo completo: qué cambiar, qué no, qué patrón seguir y con qué cifra comprobarlo.',
      'Cómo comprobarás el resultado en el propio archivo.',
    ],
    rubrica: [
      ['Dependencias', 'No las identifica.', 'Lista lo que depende del archivo.', 'Y nombra los rangos u hojas concretos que no se tocan.'],
      ['Encargo', '«Actualízalo».', 'Qué cambiar, qué no y qué patrón seguir.', 'Y pide la lista de celdas cambiadas.'],
      ['Comprobación', 'Ninguna.', 'Una cifra de control.', 'Y comprueba también que lo que depende del archivo sigue funcionando.'],
    ],
    revisar: 'Actúa como responsable de reporting de RR. HH. Evalúa mi encargo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<encargo>\n[pega aquí las dependencias, el encargo y la comprobación]\n</encargo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué podría romperse sin que nadie lo note.',
  },

  errores: [
    ['Rehacer desde cero un archivo que otros usan.', 'Trabajar dentro, respetando su estructura.'],
    ['Cambios sin copia previa.', 'Copia antes de modificar.'],
    ['Copiar cifras a mano entre Excel y PowerPoint.', 'Que pasen de una aplicación a otra, con su celda de origen.'],
    ['Dar por hecho que tienes los complementos.', 'Comprobar plan y aprobación de la empresa.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "El archivo no existe",
        "frase": "Pídeselo a Claude en la conversación.",
        "evita": "Montarlo a mano."
      },
      {
        "cuando": "El archivo ya lo usa tu equipo",
        "frase": "Trabaja dentro con el complemento: «Respeta la estructura; no cambies [hojas o fórmulas].»",
        "evita": "Romper lo que otros usan."
      },
      {
        "cuando": "Antes de cambiar un archivo compartido",
        "frase": "Haz una copia.",
        "evita": "No poder volver atrás."
      },
      {
        "cuando": "Al terminar un cambio",
        "frase": "«Dime qué celdas has cambiado y comprueba que [cifra de control] coincide.»",
        "evita": "Errores que nadie ve."
      },
      {
        "cuando": "Las cifras van del Excel a la presentación",
        "frase": "«Indica de qué celda sale cada cifra.»",
        "evita": "Copiar a mano y equivocarte."
      }
    ],
    "ejemplos": [
      [
        "Rehazme el Excel de seguimiento mensual con los datos de noviembre.",
        "En este Excel, añade la hoja de noviembre siguiendo el patrón de octubre. No toques las fórmulas del resumen. Al final, dime qué celdas has cambiado y comprueba que el total del mes coincide con el de los datos de origen.",
        "se trabaja dentro, con un patrón, lo que no se toca y una cifra de control."
      ],
      [
        "Copio las cifras del Excel a las diapositivas a mano.",
        "En PowerPoint, actualiza las cifras desde el Excel e indica la celda de origen de cada una.",
        "las cifras pasan solas y se pueden rastrear."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Un Excel que usa todo el equipo necesita una columna nueva. ¿Cómo?",
        "o": [
          [
            "Pedirle a Claude uno nuevo",
            false,
            "Romperías lo que otros usan."
          ],
          [
            "Con el complemento, dentro del archivo, tras hacer una copia",
            true,
            "Respetando su estructura."
          ],
          [
            "Copiarlo todo a mano en otro archivo",
            false,
            "Más trabajo y más errores."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "¿Qué pides al final de un cambio en un archivo compartido?",
        "o": [
          [
            "Nada, si no da error",
            false,
            "«No da error» no es «es correcto»."
          ],
          [
            "Las celdas cambiadas y una cifra de control",
            true,
            "Así compruebas en un minuto."
          ],
          [
            "Que lo rehaga por si acaso",
            false,
            "No aporta ninguna comprobación."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea pone en riesgo el archivo. ¿Cuál?",
        "lineas": [
          "Añade la hoja de diciembre siguiendo el patrón de noviembre.",
          "Reorganiza las hojas como te parezca mejor.",
          "No cambies las fórmulas del resumen.",
          "Comprueba que el total coincide."
        ],
        "fallo": 1,
        "porque": "Cambiar la estructura de un archivo compartido rompe lo que depende de él.",
        "arreglo": "«Respeta el orden y los nombres de las hojas.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Claude en Excel, Word y PowerPoint",
    "puntos": [
      "Archivo nuevo: pídelo. Archivo que ya usa tu equipo: trabaja dentro con el complemento.",
      "Copia antes; di qué no puede tocar, qué patrón seguir y con qué cifra comprobarlo.",
      "Las cifras, de una aplicación a otra con su celda de origen, no copiadas a mano."
    ],
    "plantilla": "Cambio dentro de un Excel existente"
  },
  esencial: {
    resumen: [
      'Dos caminos: crear archivos (pidiéndoselo a Claude) o trabajar dentro (complementos de Excel, Word, PowerPoint y Outlook).',
      'Archivo que otros usan: copia, qué no tocar, qué patrón seguir y una cifra de control.',
      'Las skills (por ejemplo, la de marca) también se aplican en los complementos.',
      'Excel y PowerPoint se pasan contexto: cifras sin copiar a mano, con su celda de origen.',
    ],
    tabla: { titulo: 'Con Office, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['El archivo no existe', 'Pídeselo a Claude en la conversación.'],
      ['El archivo existe y otros dependen de él', 'Complemento, sin cambiar su estructura.'],
      ['Necesitas la marca', 'Skill de marca (funciona en los complementos).'],
      ['Las cifras van del Excel a la presentación', 'Complementos de Excel y PowerPoint, con la celda de origen.'],
      ['No tienes los complementos aprobados', 'Pídele a Claude el archivo y ajústalo tú.'],
      ['Son datos de personas', 'Agregados y seudonimizados, en ambos caminos.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Cambio dentro de un Excel existente', uso: 'Con el complemento de Excel o sobre un archivo subido.',
        texto: 'En este Excel, [cambio] en la hoja [nombre].\nNo cambies: nombres de hojas, encabezados, rangos con nombre ni fórmulas de otras hojas.\nSigue el mismo patrón de fórmulas que [columna o fila de referencia].\nAl terminar, dime qué celdas has cambiado y comprueba que [total] cuadra con [cifra de control].' },
    ],
  },
  repaso: [
    ['¿Cuáles son los dos caminos para trabajar con Office?', 'Pedir que Claude cree el archivo, o trabajar dentro del archivo con los complementos.'],
    ['¿Qué haces antes de cambiar un Excel del equipo?', 'Guardar copia y decir qué no puede tocar (hojas, encabezados, rangos con nombre).'],
    ['¿Funcionan las skills dentro de los complementos?', 'Sí: según el centro de ayuda se aplican en los de Excel, PowerPoint, Word y Outlook.'],
    ['¿Por qué no copiar cifras a mano a la presentación?', 'Porque cada copia manual es un punto donde puede entrar un error; mejor que pasen del libro con su celda de origen.'],
  ],
  masAlla: [
    ['Claude con archivos y los complementos', 'Las hojas y presentaciones que genera Claude se pueden editar después con los complementos. Es una buena combinación para el trabajo trimestral: Claude prepara, tú ajustas dentro.'],
    ['Si no tienes los complementos', 'Sube el archivo al chat y usa el mismo encargo («no cambies nombres de hojas ni rangos»). Claude devolverá una versión modificada que debes revisar antes de sustituir la original.'],
  ],
  glosario: [
    ['Complemento', 'Extensión que añade Claude dentro de una aplicación de Office.'],
    ['Rango con nombre', 'Conjunto de celdas de Excel con un nombre que usan otras fórmulas y programas.'],
    ['Dependencia aguas abajo', 'Proceso o informe que deja de funcionar si cambia la estructura de su fuente.'],
  ],
  fuentes: [
    ['Claude Help Center · Create and edit files with Claude', 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude'],
    ['Claude Help Center · Use skills in Claude', 'https://support.claude.com/en/articles/12512180-use-skills-in-claude'],
    ['Claude Help Center · Use Claude Cowork safely', 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely'],
  ],
};
