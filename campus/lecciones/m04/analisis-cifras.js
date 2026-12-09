// Lección 04.A1 · Cifras que se pueden defender — formato v7 (docs/plan-v7.md, 2026-11-27). Opcional, competencia C6.
// Encargo que recorre la lección: el abandono voluntario en el primer año de las altas de 2025 (cifras ficticias).
// Fuente verificada el 2026-11-27: Claude Docs · Reduce hallucinations (permitir «no lo sé», citas literales, verificar con citas y
// retirar lo que no tenga apoyo; técnicas avanzadas: verificación del razonamiento, best-of-N, refinamiento iterativo y
// restricción al material dado; reducen las alucinaciones pero no las eliminan del todo).
window.LECCIONES_V5['04-07'] = {
  id: '04-07', modulo: '04', orden: 'A1', formato: 7,
  titulo: 'Cifras que se pueden defender',
  subtitulo: 'Analizar una exportación de personas con Claude de forma que cada cifra tenga definición, origen y comprobación',
  minutos: 27, minPractica: 35, dominios: ['D5'],
  aprender: [
    ['Perfilar antes de calcular', 'Filas, columnas, vacíos, duplicados y valores raros, antes de la primera cifra.'],
    ['Calcular con una definición escrita', 'El indicador definido antes, y el cálculo hecho con código o fórmula, no «a ojo».'],
    ['Cuadrar y citar', 'Totales que cuadran con la exportación y cada conclusión con su cifra y su origen.'],
  ],

  apertura: {
    encargo: [
      'Dirección pregunta qué porcentaje de las personas que entraron en 2025 se fue <strong>voluntariamente antes de cumplir un año</strong>, porque sospecha que el onboarding falla. Tienes la exportación de altas y bajas del sistema de RR. HH. (para practicar, una ficticia con la misma forma).',
      'Le pides a Claude el cálculo y en un minuto tienes la respuesta: <strong>31 bajas de 240 altas, 12,9 %</strong>. La reunión es mañana.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Llevas el 12,9 % a la reunión?',
        o: [
          ['Sí: Claude ha hecho el cálculo y la división es correcta', false, 'La división puede ser correcta y la cifra no: depende de qué se ha contado.'],
          ['Todavía no: primero perfilar la exportación, escribir la definición y cuadrar el resultado con la fuente', true, 'Con el método, la cifra acaba siendo otra (sesiones 1 y 2).'],
          ['Sí, pero redondeando a «en torno al 13 %» por prudencia', false, 'Redondear no corrige un error de definición o de recuento.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Perfilar', minutos: 8,
      titulo: 'Mirar los datos antes de calcular',
      pregunta: '¿Por qué no calcular directamente?',
      problema: 'Pides a Claude un perfil de la exportación antes de recalcular. Aparecen 6 códigos de empleado repetidos: recontrataciones y cambios de sociedad que figuran como alta dos veces.',
      idea: [
        '<strong>Perfilar</strong> es describir los datos antes de analizarlos: cuántas filas y columnas hay, cuántos vacíos por columna, si hay códigos repetidos y si hay valores fuera de rango (fechas imposibles, antigüedades negativas). Se pide <strong>sin calcular nada</strong>.',
        'El perfil es lo que te dice si la primera cifra es fiable. En este caso, 6 personas aparecen dos veces como alta: el denominador (240) está inflado. Sin perfil, el error habría llegado a dirección con aspecto de cifra exacta.',
      ],
      porDentro: [
        'Las exportaciones de un sistema de RR. HH. reflejan <strong>eventos</strong>, no personas: un alta, un traslado, una recontratación. Una misma persona puede generar varias filas. Si el indicador es sobre personas, contar filas da un resultado que parece preciso y no lo es.',
        'Pedir el perfil por separado tiene otra ventaja: obliga a Claude a describir lo que hay, en lugar de suponerlo. Es la primera de las técnicas de la guía de Anthropic para reducir invenciones: trabajar sobre lo que el material dice, no sobre lo que se espera que diga.',
      ],
      dilo: {
        termino: 'Perfilado de datos', en: 'data profiling',
        define: 'Análisis descriptivo previo de un conjunto de datos (volumen, vacíos, duplicados, rangos y tipos) para detectar problemas de calidad antes de calcular indicadores.',
        equipo: 'Antes de calcular, miramos qué trae la exportación: duplicados y vacíos cambian la cifra.',
        tecnico: 'Perfilado previo con recuento de nulos por columna, unicidad de la clave de empleado y validación de rangos.',
        direccion: 'Revisamos la calidad de los datos antes de darles una cifra.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'El perfil de la exportación. ¿Qué línea afecta directamente al denominador?',
          lineas: [
            'Filas: 240 · Columnas: 9',
            'Vacíos en «motivo_baja»: 4 filas',
            'Códigos de empleado repetidos: 6',
            'Fechas de alta entre 02/01/2025 y 30/12/2025',
          ],
          fallo: 2,
          porque: 'Si hay personas repetidas, 240 no son 240 personas: el denominador está inflado.',
          arreglo: 'Contar personas distintas por código de empleado.' },
      ],
      llevate: 'Perfil primero, sin calcular: filas, vacíos, duplicados y rangos. Las exportaciones cuentan eventos, no personas.',
    },
    {
      id: 's2', corto: 'Definir y calcular', minutos: 10,
      titulo: 'La definición escrita, y el cálculo con código',
      pregunta: '¿Cómo me aseguro de que el cálculo es el que quiero?',
      problema: 'Además de los duplicados, ves que algunas «bajas» son traslados entre sociedades del grupo. ¿Cuentan o no? Depende de la definición, y todavía no la has escrito.',
      idea: [
        'Antes de calcular, la definición <strong>por escrito</strong>: qué entra en el numerador, qué en el denominador, el periodo y qué queda fuera. Con ella, el cálculo deja de depender de lo que Claude interprete.',
        'Y el cálculo, con <strong>código o fórmula</strong>, nunca de memoria: en Claude Code con un script o pidiendo la fórmula de Excel que tú ejecutas. Así se puede volver a ejecutar, revisar y explicar. Que Claude te enseñe el cálculo, no solo el resultado.',
      ],
      porDentro: [
        'Un modelo de lenguaje no «calcula» al escribir una cifra en texto: la genera. Para números pequeños suele acertar, pero no hay garantía. Cuando ejecuta código, en cambio, la cifra sale de la ejecución. Por eso, en datos, la regla es: cálculos con herramientas, explicaciones con lenguaje.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El abandono voluntario en el primer año de las altas de 2025',
        situacion: 'Tienes el perfil y la sospecha de los traslados. Rehaces el cálculo con método.',
        decisiones: [
          ['¿Me fío del 12,9 %?', 'Todavía no: el perfil muestra 6 códigos de empleado repetidos (recontrataciones y cambios de sociedad que figuran como alta dos veces).'],
          ['¿Qué dice la definición?', 'La escribo antes de recalcular: numerador = bajas voluntarias antes de 12 meses de antigüedad; denominador = personas distintas dadas de alta en 2025; fuera = traslados entre sociedades del grupo, que no son bajas. Con ella, 3 de las 31 «bajas» son traslados.'],
          ['¿Cómo calculo?', 'Con código que cuenta personas distintas, no filas, y aplica la definición tal cual. Resultado: 28 bajas de 234 personas = 12,0 %.'],
          ['¿Cómo lo cuadro?', '240 filas de altas − 6 duplicados = 234 personas: cuadra con la exportación. Compruebo a mano 5 de las 28 bajas en el sistema de RR. HH.: las 5 son voluntarias y antes de 12 meses.'],
          ['¿Qué presento?', 'El 12,0 %, con la definición, el periodo, el perímetro, la fuente y la diferencia con el cálculo rápido explicada.'],
        ],
        resultado: { nombre: 'Ficha de la cifra · abandono voluntario en el primer año (cifras ficticias)',
          texto: 'Cifra: 12,0 % de las personas dadas de alta en 2025 causó baja voluntaria antes de cumplir 12 meses\nCálculo: 28 bajas voluntarias / 234 personas dadas de alta\nDefinición: numerador = bajas voluntarias con antigüedad < 12 meses · denominador = personas distintas con alta en 2025\nPerímetro: todas las sociedades del grupo en España; excluidos los traslados entre sociedades (3), que no son bajas\nFuente: exportación de altas y bajas del sistema de RR. HH. a 15/01/2026\nComprobación: 240 filas − 6 altas duplicadas = 234 personas (cuadra) · 5 bajas revisadas a mano en el sistema de RR. HH. (correctas)\nDiferencia con el cálculo rápido (12,9 %): duplicados en el denominador y traslados contados como bajas\nNo comprobado: el motivo de baja declarado, que depende de cómo se registró' },
        clave: 'la cifra cambió de 12,9 % a 12,0 % sin cambiar los datos: solo aplicando el método. Y la ficha deja escrito por qué, para que nadie tenga que fiarse.',
      },
      dilo: {
        termino: 'Definición operativa', en: 'operational definition',
        define: 'Especificación exacta de cómo se mide un indicador: numerador, denominador, periodo, perímetro y exclusiones, de forma que dos personas que la apliquen a los mismos datos obtengan la misma cifra.',
        equipo: 'Sin definición escrita, cada uno calcula su rotación. Primero la definición, después la cifra.',
        tecnico: 'El cálculo implementa la definición operativa en código, con conteo de identificadores únicos y exclusiones explícitas.',
        direccion: 'La cifra viene con su definición: si alguien obtiene otra, sabremos exactamente por qué.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Por qué la cifra pasa de 12,9 % a 12,0 % sin cambiar los datos?',
          o: [
            ['Porque Claude se equivocó al dividir', false, 'La división estaba bien; lo que cambió es qué se contaba.'],
            ['Porque se cuentan personas distintas y se excluyen los traslados, según la definición escrita', true, 'Denominador sin duplicados y numerador sin traslados.'],
            ['Porque se redondea distinto', false, 'No es un efecto del redondeo.'],
          ] },
      ],
      llevate: 'Definición escrita antes del cálculo, y el cálculo con código o fórmula, contando personas, no filas.',
    },
    {
      id: 's3', corto: 'Cuadrar y citar', minutos: 9,
      recuerda: { h: 'verificar',
        p: "Alguien dirá «la semana pasada me dieron otra cifra». Según 01.5, ¿qué necesitas para responder?",
        r: "Cifras calculadas con código y cuadradas contra la fuente, con su definición, periodo y perímetro escritos. Así se explica la diferencia en treinta segundos." },
      titulo: 'Que cada cifra se pueda comprobar',
      pregunta: '¿Cómo presento la cifra para que nadie tenga que fiarse?',
      problema: 'Mañana alguien de dirección dirá: «la semana pasada me dijeron 12,9 %». Necesitas poder explicar la diferencia en treinta segundos.',
      idea: [
        '<strong>Cuadrar</strong> es comprobar que los totales usados coinciden con la fuente: 240 filas − 6 duplicados = 234 personas. Y una comprobación a mano: revisar unos pocos casos en el sistema de origen. Después, la cifra se presenta con su <strong>ficha</strong>: cálculo, definición, perímetro, fuente, comprobación y lo que no se pudo comprobar.',
        'La guía de Anthropic para reducir las invenciones propone tres técnicas básicas: <strong>permitir que Claude diga «no lo sé»</strong>, apoyarse en <strong>citas literales</strong> del material y <strong>verificar cada afirmación con su fuente</strong>, retirando la que no la tenga. En datos: si algo no está en el archivo, «falta»; y cada conclusión, con su cifra y su columna.',
      ],
      porDentro: [
        'La misma guía añade técnicas avanzadas: verificar el razonamiento paso a paso, comparar varias respuestas a la misma pregunta (best-of-N), refinar en varias vueltas y limitar a Claude al material que le das. Y advierte de que reducen las alucinaciones, pero <strong>no las eliminan del todo</strong>.',
        'Por eso el cuadre y la comprobación a mano no se saltan nunca, por bien escrito que esté el prompt. Son la parte del método que no depende del modelo.',
      ],
      dilo: {
        termino: 'Conciliación', en: 'reconciliation',
        define: 'Comprobación de que los totales de un análisis coinciden con los de la fuente de origen, explicando cada diferencia (exclusiones, duplicados), para garantizar que no se han perdido ni añadido registros.',
        equipo: 'Antes de enviar una cifra, cuadramos el total con la exportación.',
        tecnico: 'Conciliamos registros de entrada y salida, documentamos exclusiones y validamos una muestra contra el sistema origen.',
        direccion: 'Cada cifra está cuadrada con el sistema oficial y lleva su ficha.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el método completo.',
          pasos: [
            ['Perfilar la exportación sin calcular', 'duplicados, vacíos y rangos.'],
            ['Escribir la definición del indicador', 'numerador, denominador, periodo y exclusiones.'],
            ['Calcular con código o fórmula', 'contando personas distintas.'],
            ['Cuadrar con la fuente y comprobar casos a mano', 'el total y una muestra.'],
            ['Presentar con la ficha de la cifra', 'definición, fuente y lo no comprobado.'],
          ] },
      ],
      llevate: 'Cuadrar con la fuente, comprobar a mano y presentar con ficha. Permitir «falta» y exigir el origen reduce invenciones, pero no las elimina.',
    },
  ],

  taller: {
    intro: 'Primero, una petición de cálculo para mejorar. Después, una cifra tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para que la cifra se pueda defender.',
        original: 'Analiza esta exportación y dime la tasa de abandono.',
        modelo: 'Te adjunto una exportación ficticia de altas y bajas.\n1. PERFIL (sin calcular): filas, columnas, vacíos por columna, códigos de empleado repetidos y valores fuera de rango.\n2. Espera a que confirme la definición: numerador = bajas voluntarias con antigüedad < 12 meses · denominador = personas distintas con alta en 2025 · fuera = traslados entre sociedades.\n3. CALCULA con código, contando personas distintas. Enséñame el cálculo.\n4. CUADRA: filas usadas frente a filas de la exportación, con lo excluido y su motivo.\nSi un dato no está en el archivo, escribe «falta».',
        mira: [
          'El perfil va antes y sin cálculos.',
          'La definición, escrita y confirmada.',
          'Cálculo con código y contando personas.',
          'Cuadre explícito y permiso para «falta».',
        ] },
    ],
  },

  practica: [
    ['Perfila una exportación', 'Con una exportación ficticia de altas y bajas, pide el perfil completo sin cálculos y anota qué te habría cambiado la cifra.', 10],
    ['Define dos indicadores', 'Escribe la definición completa (numerador, denominador, periodo, perímetro) de dos indicadores que reportes a menudo.', 10],
    ['Haz una ficha de cifra', 'Calcula uno de ellos con el método y rellena la ficha de la plantilla.', 15],
  ],
  entregable: {
    titulo: 'La ficha de una cifra tuya',
    enunciado: 'Elige un indicador que reportes a menudo y calcúlalo con el método completo sobre una exportación ficticia con la forma de las del sistema de RR. HH.',
    entrega: [
      'El perfil de la exportación y qué encontraste.',
      'La definición operativa del indicador.',
      'La ficha de la cifra, con el cuadre y la comprobación a mano.',
    ],
    rubrica: [
      ['Perfil', 'No se hace.', 'Duplicados, vacíos y rangos.', 'Y explica cómo cambia la cifra cada problema encontrado.'],
      ['Definición', 'Implícita.', 'Numerador, denominador, periodo y exclusiones.', 'Y figura junto a la cifra.'],
      ['Comprobación', 'Ninguna.', 'Cuadre con la exportación.', 'Y una muestra revisada a mano, con lo no comprobado.'],
    ],
    revisar: 'Actúa como responsable de People Analytics exigente con la calidad del dato. Evalúa la ficha de esta cifra con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<cifra>\n[pega aquí el perfil, la definición y la ficha]\n</cifra>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pregunta de dirección no podría responder con esta ficha.',
  },

  errores: [
    ['Calcular sin perfilar.', 'Perfil primero: duplicados y vacíos cambian la cifra.'],
    ['Contar filas en vez de personas.', 'Personas distintas por código.'],
    ['Definición implícita.', 'Escrita y junto a la cifra.'],
    ['Aceptar la cifra sin cuadrar.', 'Total contra la exportación y una comprobación a mano.'],
  ],
  esencial: {
    resumen: [
      'Perfilar → definir → calcular con código o fórmula → cuadrar → presentar.',
      'Cada cifra con definición, periodo, perímetro, fuente y comprobación.',
      'Permitir «falta» y exigir el origen de cada conclusión reduce las invenciones, pero no las elimina.',
      'A la IA, solo códigos seudonimizados y las columnas necesarias.',
    ],
    tabla: { titulo: 'Con una cifra para dirección, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Es la primera vez que ves esa exportación', 'Perfil completo antes de calcular nada.'],
      ['El indicador admite varias definiciones', 'Escribe la tuya y que figure junto a la cifra.'],
      ['El cálculo tiene más de un paso', 'Código o fórmula que puedas volver a ejecutar.'],
      ['La cifra va a dirección', 'Cuadre con la exportación y al menos una comprobación a mano.'],
      ['Un dato no está en el archivo', 'Que lo diga («falta»), no que lo suponga.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Análisis con cifras defendibles', uso: 'Para cualquier indicador a partir de una exportación.',
        texto: 'Te adjunto [exportación ficticia o seudonimizada].\n1. PERFIL (sin calcular): filas, columnas, vacíos por columna, códigos de empleado repetidos y valores fuera de rango.\n2. Espera a que confirme la definición.\nDefinición de [indicador]: numerador = [ ] · denominador = [ ] · periodo = [ ] · fuera = [ ].\n3. CALCULA con código (o dame la fórmula de Excel), contando personas distintas. Enséñame el cálculo.\n4. CUADRA: filas usadas frente a filas de la exportación, con lo excluido y su motivo.\nSi un dato no está en el archivo, escribe «falta»; no lo deduzcas.\nCada conclusión, con la cifra y la columna de la que sale.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Ficha de una cifra', uso: 'Para acompañar cualquier cifra que vaya a dirección.',
        texto: 'Cifra: [valor y frase]\nCálculo: [numerador] / [denominador]\nDefinición: [ ]\nPerímetro: [incluido · excluido y por qué]\nFuente: [exportación y fecha]\nComprobación: [cuadre · revisión a mano]\nNo comprobado: [ ]' },
    ],
  },
  repaso: [
    ['¿Qué haces antes de calcular un indicador sobre una exportación nueva?', 'Perfilarla: filas, columnas, vacíos, duplicados y valores fuera de rango.'],
    ['¿Por qué contar personas distintas y no filas?', 'Porque recontrataciones y cambios de sociedad pueden repetir a una persona y falsear el denominador.'],
    ['¿Por qué calcular con código y no pedir la cifra en texto?', 'Porque el modelo genera el texto; con código, la cifra sale de una ejecución que se puede repetir y revisar.'],
    ['¿Qué tres técnicas de la guía de Anthropic reducen las invenciones?', 'Permitir «no lo sé», apoyarse en citas literales y verificar cada afirmación con su fuente.'],
  ],
  masAlla: [
    ['Las skills de tus cifras', 'Si repites este método a menudo, conviértelo en una skill (lección 03.8) con tus definiciones: el análisis y la verificación salen iguales cada vez.'],
    ['Grupos pequeños', 'Para analizar, Claude no necesita nombres ni DNI. Y ninguna cifra agregada debe permitir reconocer a una persona: no muestres grupos de menos de 5.'],
  ],
  glosario: [
    ['Perfilar', 'Describir un conjunto de datos (tamaño, vacíos, duplicados, rangos) antes de analizarlo.'],
    ['Definición operativa', 'Cómo se mide exactamente un indicador: numerador, denominador, periodo y exclusiones.'],
    ['Perímetro', 'Qué personas, sociedades y periodos entran en una cifra y cuáles no.'],
    ['Cuadrar (conciliar)', 'Comprobar que los totales usados coinciden con la fuente.'],
  ],
  fuentes: [
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
  ],
};
