// Lección 04.A2 · Power BI con Claude — formato v7 (docs/plan-v7.md, 2026-11-27). Opcional, competencia C6.
// Encargo que recorre la lección: la tasa de movilidad interna del trimestre en el informe de Power BI (modelo y cifras ficticios).
// Fuentes: Microsoft Learn · DAX overview y Measures in Power BI Desktop (verificadas el 2026-11-26) y Power BI Authoring MCP server
// (verificada el 2026-11-27: crear, cambiar y borrar tablas, columnas, medidas y relaciones; renombrado en bloque; traducciones;
// refactorizar DAX; consultas DAX con límite de 100.000 filas; no cambia páginas de informe ni el diseño del diagrama;
// local disponible de forma general, alojado por Microsoft en vista previa).
window.LECCIONES_V5['04-08'] = {
  id: '04-08', modulo: '04', orden: 'A2', formato: 7,
  titulo: 'Power BI con Claude',
  subtitulo: 'Medidas DAX escritas con ayuda de Claude, comprobadas a mano y documentadas; y cuándo conectarlo al modelo con MCP',
  minutos: 26, minPractica: 35, dominios: ['D4'],
  aprender: [
    ['Pedir una medida DAX bien', 'Con el modelo de datos descrito y la definición del indicador.'],
    ['Comprobarla antes de publicarla', 'Un periodo calculado a mano en Excel frente a la tarjeta de Power BI.'],
    ['Saber cuándo usar el servidor MCP', 'Qué hace el servidor oficial de Microsoft, en qué estado está y qué no puede hacer.'],
  ],

  apertura: {
    encargo: [
      'Quieres añadir al informe de Power BI la <strong>tasa de movilidad interna</strong>: movimientos internos del periodo divididos entre la plantilla media. El modelo tiene una tabla Calendario, una tabla Plantilla con una <strong>foto a fin de cada mes</strong> (una fila por persona y mes) y una tabla Movimientos.',
      'Pides a Claude «una medida DAX de tasa de movilidad». La pegas, miras octubre y da 1,4 %, que te parece razonable. La publicas. En la reunión trimestral, el T3 aparece con un 0,5 %.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Por qué funcionaba en octubre y falla en el trimestre?',
        o: [
          ['Porque Power BI calcula mal los trimestres', false, 'Power BI hace exactamente lo que dice la medida.'],
          ['Porque la medida cuenta filas de Plantilla: en un mes es la plantilla, pero en un trimestre suma las tres fotos mensuales', true, 'El denominador se triplica en el trimestre. Claude no sabía que Plantilla es una foto mensual. Sesiones 1 y 2.'],
          ['Porque hubo menos movimientos en el trimestre', false, 'Los movimientos son los mismos; lo que cambia es el denominador.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es una medida', minutos: 8,
      titulo: 'Un cálculo que cambia con el contexto',
      pregunta: '¿Por qué una medida puede estar bien en un mes y mal en un trimestre?',
      problema: 'La medida que pegaste era correcta para un mes. Nadie la miró en un trimestre hasta la reunión.',
      idea: [
        'Según Microsoft, <strong>DAX</strong> es el lenguaje de fórmulas de Power BI, Analysis Services y Power Pivot, y una <strong>medida</strong> es un cálculo dinámico cuyo resultado cambia según el contexto: el mes, el área o el filtro que tenga el informe.',
        'Ahí está la dificultad. La misma medida se evalúa en contextos distintos: un mes, un trimestre, el total. Si su lógica no tiene en cuenta cómo se agregan los datos (sumar, promediar o tomar el último valor), puede ser correcta en uno y falsa en otro.',
      ],
      porDentro: [
        'Una tabla de <strong>foto periódica</strong> guarda el estado de la plantilla en una fecha: a fin de cada mes, una fila por persona. Sumar sus filas en un trimestre no da la plantilla del trimestre, sino tres veces la plantilla. Para una plantilla media hay que calcular la plantilla de cada mes y después promediarla.',
        'Claude escribe y explica DAX muy bien, pero no puede saber que Plantilla es una foto mensual si no se lo dices. Lo que no ve en el prompt, lo supone.',
      ],
      dilo: {
        termino: 'Contexto de evaluación', en: 'evaluation context',
        define: 'Conjunto de filtros (fecha, área, segmentaciones) bajo los que Power BI calcula una medida en cada celda o visual; la misma medida devuelve resultados distintos en contextos distintos.',
        equipo: 'Una medida se prueba en un mes, en un trimestre y en el total: cada uno es un contexto distinto.',
        tecnico: 'La medida debe agregar correctamente según la granularidad: con tablas snapshot, AVERAGEX sobre los meses del contexto.',
        direccion: 'Comprobamos que los indicadores son correctos tanto al mes como al trimestre o al año.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'La tabla Plantilla tiene una foto a fin de cada mes. ¿Cómo debe calcularse la plantilla media de un trimestre?',
          o: [
            ['Contando todas las filas de Plantilla del trimestre', false, 'Eso suma tres fotos: el triple de la plantilla.'],
            ['Calculando la plantilla de cada mes y promediando las tres', true, 'Media de las fotos mensuales del periodo.'],
            ['Tomando solo la foto del primer mes', false, 'Sería la plantilla inicial, no la media.'],
          ] },
      ],
      llevate: 'Una medida cambia con el contexto. Con tablas de foto periódica, se promedian las fotos, no se suman.',
    },
    {
      id: 's2', corto: 'Pedir y comprobar', minutos: 10,
      recuerda: { h: 'datos',
        p: "Vas a pedir una medida nueva. Según 02.6, ¿le das los datos o la estructura del modelo?",
        r: "La estructura y la definición. La pregunta decide los datos, y para escribir una medida no hace falta ninguna fila de personas." },
      titulo: 'El modelo en el prompt y un trimestre a mano',
      pregunta: '¿Cómo pido una medida que no falle donde no miro?',
      problema: 'Rehaces la medida. Esta vez quieres que esté bien a la primera y poder demostrarlo antes de publicarla.',
      idea: [
        'A Claude le das dos cosas: <strong>cómo es tu modelo</strong> (tablas, columnas clave, relaciones y, sobre todo, si alguna tabla es una foto periódica) y <strong>la definición del indicador</strong>, incluido qué pasa al agregar varios meses. Nunca datos de personas: la estructura basta.',
        'Y antes de publicar, <strong>calculas un periodo de varios meses a mano</strong> en Excel con la misma definición y lo comparas con la tarjeta de Power BI. Se prueba en un trimestre porque es donde suelen aparecer los errores de agregación.',
      ],
      porDentro: [
        'La comprobación a mano no es desconfianza en Claude: es la única forma de saber si la medida es correcta <strong>en tu modelo</strong>. Claude no ve tus datos ni cómo se comportan; tú sí puedes calcular un trimestre en cinco minutos.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'La tasa de movilidad interna del trimestre',
        situacion: 'Modelo ficticio: Calendario, Plantilla (foto a fin de mes) y Movimientos, relacionadas por fecha.',
        decisiones: [
          ['¿Qué le cuento a Claude?', 'El modelo (tablas, columnas, relaciones con Calendario) y, sobre todo, que Plantilla es una foto mensual: si no lo sabe, contará filas y sumará las fotos de tres meses.'],
          ['¿Cómo defino la plantilla media?', 'Media de la plantilla a fin de cada mes del periodo. En un trimestre: (1.180 + 1.200 + 1.220) / 3 = 1.200 personas.'],
          ['¿Cómo la compruebo?', 'En Excel, con la misma definición, el tercer trimestre: 18 movimientos internos / 1.200 = 1,5 %. La primera versión contaba filas de Plantilla y daba 18 / 3.600 = 0,5 %: correcta en un mes, falsa en un trimestre.'],
          ['¿Chat o servidor MCP?', 'Para una medida, el chat basta. Si tuviera que documentar o revisar todas las medidas del modelo, pediría a TI el servidor MCP oficial de Power BI (sesión 3).'],
        ],
        resultado: { donde: 'chat', nombre: 'Medidas DAX · tasa de movilidad interna (modelo ficticio)',
          texto: 'Plantilla media =\nAVERAGEX (\n    VALUES ( Calendario[FinDeMes] ),\n    CALCULATE ( DISTINCTCOUNT ( Plantilla[CodigoEmpleado] ) )\n)\n\nMovimientos internos =\nCALCULATE ( COUNTROWS ( Movimientos ), Movimientos[Tipo] = "Movilidad interna" )\n\nTasa de movilidad interna =\nDIVIDE ( [Movimientos internos], [Plantilla media] )\n\n-- Comprobación (T3, a mano en Excel): (1.180 + 1.200 + 1.220) / 3 = 1.200 · 18 / 1.200 = 1,5 % → la tarjeta de Power BI debe mostrar 1,5 %\n-- Descripción para el modelo: movimientos de tipo «Movilidad interna» del periodo / media de la plantilla a fin de cada mes del periodo' },
        clave: 'la medida errónea funcionaba en un mes, que es donde casi todo el mundo la prueba. Por eso se comprueba en un periodo de varios meses, a mano.',
      },
      dilo: {
        termino: 'Prueba de agregación', en: 'aggregation test',
        define: 'Comprobación de que una medida da el resultado correcto en niveles agregados (trimestre, año, total) además del nivel base, calculando esos niveles de forma independiente.',
        equipo: 'Antes de publicar una medida, calculamos un trimestre a mano y lo comparamos.',
        tecnico: 'Validamos cada medida en granularidad mensual y trimestral contra un cálculo independiente en Excel.',
        direccion: 'Los indicadores del cuadro de mando están comprobados a mano antes de publicarse.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tu prompt para la medida. Una línea sobra y además es un riesgo. ¿Cuál?',
          lineas: [
            'Mi modelo: Calendario, Plantilla (foto a fin de mes, una fila por persona y mes) y Movimientos.',
            'Definición: movimientos internos / media de la plantilla a fin de mes del periodo.',
            'Te pego 500 filas de Plantilla con nombres para que veas cómo son los datos.',
            'Explícame qué devuelve la medida en un mes y en un trimestre.',
          ],
          fallo: 2,
          porque: 'Para escribir DAX basta la estructura; pegar filas con nombres expone datos de personas sin necesidad.',
          arreglo: 'Describir columnas y tipos, sin datos.' },
      ],
      llevate: 'Modelo y definición en el prompt, sin datos de personas. Un trimestre calculado a mano antes de publicar.',
    },
    {
      id: 's3', corto: 'El servidor MCP', minutos: 8,
      recuerda: { h: 'escalon',
        p: "Una medida suelta o el modelo entero: ¿chat o servidor conectado? ¿Qué hábito te ayuda a elegir?",
        r: "El nivel más pequeño que funciona: para unas pocas medidas basta el chat; para revisar el modelo entero compensa conectarlo, con TI." },
      titulo: 'Cuándo trabajar directamente sobre el modelo',
      pregunta: '¿Y si tengo que revisar o documentar todas las medidas?',
      problema: 'Tu responsable te pide documentar las 60 medidas del modelo de RR. HH. y revisar que todas tengan descripción. Hacerlo pegando cada una en el chat llevaría días.',
      idea: [
        'Microsoft ofrece un <strong>servidor MCP oficial</strong> de Power BI (Authoring) para que un agente trabaje directamente sobre el modelo: crear, cambiar y borrar tablas, columnas, medidas y relaciones; renombrar en bloque; traducciones; refactorizar DAX; y ejecutar consultas DAX para probar las medidas (con un límite de 100.000 filas).',
        'Lo que <strong>no</strong> hace: cambiar las páginas del informe ni el diseño del diagrama del modelo. Hay dos versiones: una local, disponible de forma general, y una alojada por Microsoft, en vista previa. Como cualquier servidor MCP (lección 04.5), se usa con aprobación de TI y decidiendo qué puede escribir.',
      ],
      porDentro: [
        'Con el servidor, el agente puede hacer la prueba de agregación por sí mismo: ejecutar una consulta DAX que devuelva la medida por mes y por trimestre y compararla con lo esperado. Pero la definición de lo esperado sigue siendo tuya.',
        'Como puede borrar y cambiar medidas, el riesgo es mayor que en el chat: trabaja sobre una copia del modelo, con las herramientas de borrado bloqueadas o con aprobación, y revisa los cambios antes de publicar.',
      ],
      dilo: {
        termino: 'Modelo semántico', en: 'semantic model',
        define: 'Capa de Power BI que contiene las tablas, relaciones, medidas y metadatos sobre la que se construyen los informes; define qué significan los datos y cómo se calculan los indicadores.',
        equipo: 'Las medidas viven en el modelo semántico; el servidor MCP trabaja ahí, no en las páginas del informe.',
        tecnico: 'El servidor Power BI Authoring MCP opera sobre el modelo semántico (tablas, medidas, relaciones) y ejecuta consultas DAX; no modifica páginas de informe.',
        direccion: 'Podemos revisar y documentar todos los indicadores del modelo en horas, con control de TI.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Chat o servidor MCP de Power BI?',
          cajas: ['Chat', 'Servidor MCP (con TI)', 'A mano'],
          items: [
            ['Escribir una medida nueva de absentismo', 0, 'Una medida: el chat basta.'],
            ['Añadir descripción a las 60 medidas del modelo', 1, 'Muchos cambios en el modelo.'],
            ['Cambiar los gráficos de la página de resumen', 2, 'El servidor no cambia páginas de informe.'],
            ['Probar varias medidas con consultas DAX por mes y trimestre', 1, 'Puede ejecutar consultas DAX.'],
          ] },
      ],
      llevate: 'Una o pocas medidas: chat. Revisar o documentar el modelo entero: servidor MCP oficial, con TI. Páginas y gráficos: a mano.',
    },
  ],

  taller: {
    intro: 'Primero, una petición de medida para mejorar. Después, una medida tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición de medida DAX.',
        original: 'Dame una medida DAX de tasa de absentismo.',
        modelo: 'Mi modelo de Power BI (sin datos):\n- Calendario: Fecha, Mes, FinDeMes\n- Ausencias: CodigoEmpleado, Fecha, Horas, Tipo\n- Plantilla: foto a fin de mes, una fila por persona y mes, con HorasTeoricas\n- Relaciones: Ausencias[Fecha] y Plantilla[FinDeMes] con Calendario\nDefinición: horas de ausencia (sin vacaciones) / horas teóricas; al agregar varios meses, suma de horas de ausencia / suma de horas teóricas.\nDame la medida y explícame qué devuelve en un mes, en un trimestre y en el total.\nDime cómo la compruebo a mano en Excel para un trimestre.',
        mira: [
          'Describe el modelo y marca la foto mensual.',
          'La definición incluye qué se excluye y cómo se agrega.',
          'Pide el comportamiento en varios contextos.',
          'Pide cómo comprobarla a mano.',
        ] },
    ],
  },

  practica: [
    ['Describe tu modelo', 'Escribe en diez líneas las tablas, columnas clave y relaciones de un informe tuyo de Power BI, sin datos.', 10],
    ['Pide y comprueba una medida', 'Pide a Claude una medida que uses (absentismo, plantilla media, antigüedad media) y compárala con un trimestre calculado a mano.', 20],
    ['Documenta', 'Escribe la descripción de esa medida con su definición.', 5],
  ],
  entregable: {
    titulo: 'Una medida DAX comprobada y documentada',
    enunciado: 'Elige un indicador de tu informe de Power BI y hazlo con el método: descripción del modelo, definición, medida, comprobación de un trimestre a mano y descripción. Modelo y cifras ficticios.',
    entrega: [
      'La descripción del modelo (sin datos) y la definición del indicador.',
      'La medida DAX y su explicación en mes, trimestre y total.',
      'La comprobación a mano y la descripción para el modelo.',
    ],
    rubrica: [
      ['Prompt', 'Sin modelo ni definición.', 'Modelo y definición.', 'Y dice cómo se agrega y si hay tablas de foto periódica.'],
      ['Comprobación', 'Un mes que «tiene buena pinta».', 'Un trimestre calculado a mano.', 'Y explica qué error habría detectado.'],
      ['Documentación', 'Sin descripción.', 'Descripción con la definición.', 'Y la comprobación anotada para la próxima persona.'],
    ],
    revisar: 'Actúa como experto en modelado de Power BI. Evalúa mi medida con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<medida>\n[pega aquí el modelo, la definición, la medida, la comprobación y la descripción]\n</medida>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime en qué contexto del informe podría fallar todavía.',
  },

  errores: [
    ['Pedir la medida sin describir el modelo.', 'Tablas, columnas, relaciones y tipo de tabla.'],
    ['Probar solo un mes.', 'Un periodo de varios meses, a mano.'],
    ['Medidas sin descripción.', 'Su definición, escrita en el modelo.'],
    ['Pegar datos de personas para «que lo entienda».', 'Solo la estructura.'],
  ],
  esencial: {
    resumen: [
      'Medida = cálculo dinámico que cambia con el contexto: comprobar en más de un nivel.',
      'A Claude: estructura del modelo + definición, diciendo si hay fotos periódicas; nunca datos de personas.',
      'Un periodo de varios meses comprobado a mano antes de publicar.',
      'Servidor MCP oficial de Power BI para trabajar sobre el modelo, con aprobación de TI; no toca páginas de informe.',
    ],
    tabla: { titulo: 'Con Power BI, si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Necesitas una o pocas medidas', 'Chat: describe el modelo, pega la medida y compruébala.'],
      ['Hay que revisar o documentar todo un modelo', 'Servidor MCP de Power BI, con aprobación de TI.'],
      ['La tabla es una foto periódica', 'Dilo en el prompt: cambia cómo se agrega.'],
      ['La medida va a un informe de dirección', 'Un periodo de varios meses comprobado a mano.'],
      ['Quieres cambiar páginas o gráficos del informe', 'A mano: el servidor MCP solo trabaja con el modelo.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Pedir una medida DAX', uso: 'Para cualquier indicador en Power BI.',
        texto: 'Mi modelo de Power BI (sin datos):\n- [Tabla]: [columnas clave] · [si es una foto periódica, dilo]\n- Relaciones: [ ]\nDefinición de [indicador]: numerador = [ ] · denominador = [ ] · al agregar varios meses = [media / suma / último valor].\nDame la medida DAX y explícame qué devuelve en un mes, en un trimestre y en el total.\nDime también cómo la compruebo a mano en Excel para un trimestre.' },
    ],
  },
  repaso: [
    ['¿Qué es una medida en Power BI?', 'Un cálculo DAX dinámico cuyo resultado cambia según el contexto del informe.'],
    ['¿Por qué comprobar una medida en un trimestre y no solo en un mes?', 'Porque al agregar varios meses aparecen errores, como sumar fotos mensuales de la plantilla.'],
    ['¿Qué le das a Claude para escribir una medida?', 'La estructura del modelo (con las tablas de foto periódica señaladas) y la definición; nunca datos de personas.'],
    ['¿Qué no puede hacer el servidor MCP de Power BI?', 'Cambiar páginas de informe o el diseño del diagrama: solo trabaja con el modelo.'],
  ],
  masAlla: [
    ['Medidas rápidas', 'Power BI Desktop también tiene medidas rápidas para cálculos habituales. Igual que con Claude: compruébalas en un periodo de varios meses.'],
    ['Dos versiones del servidor', 'La versión local se instala en tu equipo y está disponible de forma general; la alojada por Microsoft está en vista previa. Decide con TI cuál y sobre qué modelos (lección 04.5).'],
  ],
  glosario: [
    ['DAX', 'Lenguaje de fórmulas de Power BI, Analysis Services y Power Pivot.'],
    ['Medida', 'Cálculo dinámico cuyo resultado depende del contexto del informe.'],
    ['Foto periódica', 'Tabla con el estado de la plantilla en una fecha (por ejemplo, a fin de cada mes).'],
    ['Modelo semántico', 'Tablas, relaciones y medidas sobre las que se construyen los informes.'],
  ],
  fuentes: [
    ['Microsoft Learn · DAX overview', 'https://learn.microsoft.com/en-us/dax/dax-overview'],
    ['Microsoft Learn · Measures in Power BI Desktop', 'https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures'],
    ['Microsoft Learn · Power BI Authoring MCP server', 'https://learn.microsoft.com/en-us/power-bi/developer/mcp/power-bi-authoring-mcp'],
  ],
};
