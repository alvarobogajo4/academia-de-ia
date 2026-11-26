// Lección 04.A2 · Power BI con Claude (opcional, competencia C6; formato v6: ejemplo resuelto)
// Fuentes: Microsoft Learn · DAX overview, Measures in Power BI Desktop y Power BI Authoring MCP server (verificadas el 2026-11-26). Cifras del ejemplo: ficticias.
window.LECCIONES_V5['04-08'] = {
  id: '04-08', modulo: '04', orden: 'A2',
  titulo: 'Power BI con Claude',
  subtitulo: 'Medidas DAX escritas con ayuda de Claude, comprobadas a mano y documentadas; y cuándo conectarlo al modelo con MCP',
  minutos: 20, minPractica: 35, dominios: ['D4'],
  aprender: [
    ['Pedir una medida DAX bien', 'Con el modelo de datos descrito y la definición del indicador.'],
    ['Comprobarla antes de publicarla', 'Un periodo calculado a mano en Excel frente a la tarjeta de Power BI.'],
    ['Saber cuándo usar el servidor MCP', 'Qué hace el servidor oficial de Microsoft, en qué estado está y qué no puede hacer.'],
  ],
  idea: {
    texto: [
      'Según Microsoft, DAX es el lenguaje de fórmulas de Power BI, Analysis Services y Power Pivot, y una <strong>medida</strong> es un cálculo dinámico cuyo resultado cambia según el contexto: el mes, el área o el filtro que tenga el informe. Ahí está la dificultad: una medida puede dar bien el total de un mes y mal el de un trimestre.',
      'Claude escribe y explica DAX muy bien si le das dos cosas: <strong>cómo es tu modelo</strong> (tablas, columnas, relaciones; sin datos de personas) y <strong>la definición del indicador</strong>. Lo que no puede hacer por ti es saber si la cifra es correcta en tu modelo: eso se comprueba <strong>calculando un periodo a mano</strong> y comparando. Si TI lo aprueba, Microsoft ofrece además un servidor MCP oficial para que un agente trabaje directamente sobre el modelo.',
    ],
    visual: { tipo: 'tabla', titulo: 'Dos formas de trabajar Power BI con Claude', ancho: 660, cab: ['Forma', 'Cómo', 'Cuándo'], filas: [
      ['En el chat', 'Describes el modelo, Claude propone la medida y tú la pegas en «Nueva medida»', 'Para empezar; sin instalar nada ni pedir permisos'],
      ['Con el servidor MCP de Power BI', 'Un agente crea o cambia medidas en el modelo y ejecuta consultas DAX para probarlas', 'Muchos cambios o documentar un modelo entero, con aprobación de TI'],
    ] },
  },
  pasos: [
    ['Describe el modelo', 'Tablas, columnas clave y relaciones, y si alguna tabla es una foto mensual de la plantilla. Sin datos de personas.'],
    ['Da la definición del indicador', 'Numerador, denominador, periodo y qué ocurre al agregar meses (¿suma, media, último valor?).'],
    ['Pide la medida y su explicación', 'Que explique cómo se comporta en un mes, en un trimestre y en el total.'],
    ['Comprueba un periodo a mano', 'Calcula en Excel un trimestre con la misma definición y compáralo con la tarjeta de Power BI.'],
    ['Documéntala', 'Descripción de la medida con su definición: la próxima persona sabrá qué calcula.'],
  ],
  regla: 'una medida DAX no está terminada hasta que <strong>un periodo calculado a mano coincide</strong> con lo que muestra Power BI.',
  resuelto: {
    titulo: 'La tasa de movilidad interna del trimestre',
    situacion: 'Quieres añadir al informe de Power BI la tasa de movilidad interna: movimientos internos del periodo divididos entre la plantilla media. El modelo tiene una tabla Calendario, una tabla Plantilla con una foto a fin de cada mes (una fila por persona y mes) y una tabla Movimientos. Todo ficticio para practicar.',
    decisiones: [
      ['¿Qué le cuento a Claude?', 'El modelo (tablas, columnas, relaciones con Calendario) y, sobre todo, que Plantilla es una foto mensual: si no lo sabe, contará filas y sumará las fotos de tres meses.'],
      ['¿Cómo defino la plantilla media?', 'Media de la plantilla a fin de cada mes del periodo. En un trimestre: (1.180 + 1.200 + 1.220) / 3 = 1.200 personas.'],
      ['¿Cómo la compruebo?', 'En Excel, con la misma definición, el tercer trimestre: 18 movimientos internos / 1.200 = 1,5 %. La primera versión de la medida contaba filas de Plantilla y daba 18 / 3.600 = 0,5 %: correcta en un mes, falsa en un trimestre. La comprobación a mano lo destapa.'],
      ['¿Chat o servidor MCP?', 'Para una medida, el chat basta. Si tuviera que documentar o revisar todas las medidas del modelo, pediría a TI el servidor MCP oficial de Power BI.'],
    ],
    resultado: { donde: 'chat', nombre: 'Medidas DAX · tasa de movilidad interna (modelo ficticio)',
      texto: 'Plantilla media =\nAVERAGEX (\n    VALUES ( Calendario[FinDeMes] ),\n    CALCULATE ( DISTINCTCOUNT ( Plantilla[CodigoEmpleado] ) )\n)\n\nMovimientos internos =\nCALCULATE ( COUNTROWS ( Movimientos ), Movimientos[Tipo] = "Movilidad interna" )\n\nTasa de movilidad interna =\nDIVIDE ( [Movimientos internos], [Plantilla media] )\n\n-- Comprobación (T3, a mano en Excel): (1.180 + 1.200 + 1.220) / 3 = 1.200 · 18 / 1.200 = 1,5 % → la tarjeta de Power BI debe mostrar 1,5 %\n-- Descripción para el modelo: movimientos de tipo «Movilidad interna» del periodo / media de la plantilla a fin de cada mes del periodo' },
    clave: 'la medida errónea funcionaba en un mes, que es donde casi todo el mundo la prueba. Por eso se comprueba en un periodo de varios meses, a mano.',
  },
  antesDespues: [
    ['«Dame una medida DAX de tasa de movilidad».',
     '«Mi modelo: Calendario, Plantilla (foto a fin de mes, una fila por persona y mes) y Movimientos, relacionadas por fecha. Definición: movimientos internos / media de la plantilla a fin de mes del periodo. Dame la medida y explícame qué da en un mes y en un trimestre».',
     'El modelo y la definición, en el prompt'],
    ['Publicar la medida porque «el número de octubre tiene buena pinta».',
     'Calcular el trimestre a mano y compararlo con la tarjeta antes de publicar.',
     'Probar donde suele fallar'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Necesitas una o pocas medidas', 'Chat: describe el modelo, pega la medida y compruébala.'],
    ['Hay que revisar o documentar todo un modelo', 'Servidor MCP de Power BI, con aprobación de TI.'],
    ['La tabla es una foto periódica', 'Dilo en el prompt: cambia cómo se agrega.'],
    ['La medida va a un informe de dirección', 'Un periodo de varios meses comprobado a mano.'],
    ['Quieres cambiar páginas o gráficos del informe', 'A mano: el servidor MCP solo trabaja con el modelo.'],
  ] },
  alarma: 'para escribir DAX, Claude necesita la estructura del modelo, no los datos. No pegues filas con personas: nombres de tablas y columnas, relaciones y la definición bastan.',
  errores: [
    ['Pedir la medida sin describir el modelo.', 'Tablas, columnas, relaciones y tipo de tabla.'],
    ['Probar solo un mes.', 'Un periodo de varios meses, a mano.'],
    ['Medidas sin descripción.', 'Su definición, escrita en el modelo.'],
    ['Pegar datos de personas para «que lo entienda».', 'Solo la estructura.'],
  ],
  practica: [
    ['Describe tu modelo', 'Escribe en diez líneas las tablas, columnas clave y relaciones de un informe tuyo de Power BI, sin datos.', 10],
    ['Pide y comprueba una medida', 'Pide a Claude una medida que uses (absentismo, plantilla media, antigüedad media) y compárala con un trimestre calculado a mano.', 20],
    ['Documenta', 'Escribe la descripción de esa medida con su definición.', 5],
  ],
  esencial: {
    resumen: [
      'Medida = cálculo dinámico que cambia con el contexto: comprobar en más de un nivel.',
      'A Claude: estructura del modelo + definición; nunca datos de personas.',
      'Un periodo de varios meses comprobado a mano antes de publicar.',
      'Servidor MCP oficial de Power BI para trabajar sobre el modelo, con aprobación de TI.',
    ],
    tabla: { titulo: 'Servidor MCP de Power BI (Authoring)', cab: ['Aspecto', 'Según Microsoft Learn'], filas: [
      ['Qué hace', 'Crear, cambiar y borrar tablas, columnas, medidas y relaciones; renombrar en bloque; traducciones; refactorizar DAX'],
      ['Probar', 'Ejecuta consultas DAX (límite de 100.000 filas)'],
      ['Qué no hace', 'No cambia páginas de informe ni el diseño del diagrama'],
      ['Estado', 'Local: disponible de forma general · Alojado por Microsoft: en vista previa'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Pedir una medida DAX', uso: 'Para cualquier indicador en Power BI.',
        texto: 'Mi modelo de Power BI (sin datos):\n- [Tabla]: [columnas clave] · [si es una foto periódica, dilo]\n- Relaciones: [ ]\nDefinición de [indicador]: numerador = [ ] · denominador = [ ] · al agregar varios meses = [media / suma / último valor].\nDame la medida DAX y explícame qué devuelve en un mes, en un trimestre y en el total.\nDime también cómo la compruebo a mano en Excel para un trimestre.' },
    ],
  },
  repaso: [
    ['¿Qué es una medida en Power BI?', 'Un cálculo DAX dinámico cuyo resultado cambia según el contexto del informe.'],
    ['¿Por qué comprobar una medida en un trimestre y no solo en un mes?', 'Porque al agregar varios meses aparecen errores, como sumar fotos mensuales de la plantilla.'],
    ['¿Qué no puede hacer el servidor MCP de Power BI?', 'Cambiar páginas de informe o el diseño del diagrama: solo trabaja con el modelo.'],
  ],
  masAlla: [
    ['El servidor, por dentro', 'La documentación de Microsoft Learn describe el servidor Power BI Authoring MCP en dos versiones: binarios locales que se instalan en tu equipo (disponibles de forma general) y un punto de conexión alojado por Microsoft (en vista previa). Como cualquier servidor MCP, decide con TI qué permisos tiene y sobre qué modelos (lección 04.5).'],
    ['Medidas rápidas', 'Power BI Desktop también tiene medidas rápidas para cálculos habituales. Igual que con Claude: compruébalas en un periodo de varios meses.'],
  ],
  glosario: [
    ['DAX', 'Lenguaje de fórmulas de Power BI, Analysis Services y Power Pivot.'],
    ['Medida', 'Cálculo dinámico cuyo resultado depende del contexto del informe.'],
    ['Foto periódica', 'Tabla con el estado de la plantilla en una fecha (por ejemplo, a fin de cada mes).'],
  ],
  fuentes: [
    ['Microsoft Learn · DAX overview', 'https://learn.microsoft.com/en-us/dax/dax-overview'],
    ['Microsoft Learn · Measures in Power BI Desktop', 'https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures'],
    ['Microsoft Learn · Power BI Authoring MCP server', 'https://learn.microsoft.com/en-us/power-bi/developer/mcp/power-bi-authoring-mcp'],
  ],
};
