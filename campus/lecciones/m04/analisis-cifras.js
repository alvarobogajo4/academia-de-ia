// Lección 04.A1 · Cifras que se pueden defender (opcional, competencia C6; formato v6: ejemplo resuelto)
// Fuente: Claude Docs · Reduce hallucinations (verificada el 2026-11-26). Cifras del ejemplo: ficticias.
window.LECCIONES_V5['04-07'] = {
  id: '04-07', modulo: '04', orden: 'A1',
  titulo: 'Cifras que se pueden defender',
  subtitulo: 'Analizar una exportación de personas con Claude de forma que cada cifra tenga definición, origen y comprobación',
  minutos: 20, minPractica: 35, dominios: ['D5'],
  aprender: [
    ['Perfilar antes de calcular', 'Filas, columnas, vacíos, duplicados y valores raros, antes de la primera cifra.'],
    ['Calcular con una definición escrita', 'El indicador definido antes, y el cálculo hecho con código o fórmula, no «a ojo».'],
    ['Cuadrar y citar', 'Totales que cuadran con la exportación y cada conclusión con su cifra y su origen.'],
  ],
  idea: {
    texto: [
      'En People Analytics, una cifra mal calculada que llega a dirección cuesta más que un informe que llega tarde. Con Claude puedes analizar una exportación en minutos, pero el método es lo que hace que la cifra se pueda defender: <strong>perfilar</strong> los datos antes de calcular, <strong>definir</strong> el indicador por escrito, <strong>calcular con código o fórmula</strong> y <strong>cuadrar</strong> el resultado con la fuente.',
      'La guía de Anthropic para reducir las alucinaciones propone, entre otras cosas, <strong>permitir que Claude diga «no lo sé»</strong>, apoyarse en <strong>citas literales</strong> del material y <strong>verificar cada afirmación con su fuente</strong>, retirando la que no la tenga. En datos, eso se traduce en: si un dato no está en el archivo, «falta»; y cada conclusión, con la cifra y la columna de la que sale.',
    ],
    visual: { tipo: 'flujo', titulo: 'El método en cinco pasos', items: [
      ['Perfilar', 'Qué hay: filas, columnas, vacíos, duplicados, rangos. Sin calcular.'],
      ['Definir', 'El indicador por escrito: numerador, denominador, periodo y perímetro.'],
      ['Calcular', 'Con código o fórmula, nunca de memoria.'],
      ['Cuadrar', 'Los totales coinciden con la exportación; una cifra comprobada a mano.'],
      ['Presentar', 'Cada cifra con definición, periodo, perímetro y fuente.'],
    ] },
  },
  pasos: [
    ['Pide un perfil sin cálculos', 'Número de filas y columnas, vacíos por columna, duplicados por código de empleado y valores fuera de rango.'],
    ['Escribe la definición', 'Antes de calcular: qué cuenta en el numerador y en el denominador, el periodo y quién queda fuera.'],
    ['Haz que calcule con código o fórmula', 'En Claude Code con un script, o pidiendo la fórmula de Excel que tú ejecutas. Que te enseñe el cálculo.'],
    ['Cuadra', 'El total de filas usado coincide con la exportación (menos lo excluido, con su motivo) y compruebas una cifra a mano.'],
    ['Presenta con trazabilidad', 'Cifra, definición, periodo, perímetro, fuente y lo que no se pudo comprobar.'],
  ],
  regla: 'una cifra solo sale de tu mesa con <strong>su definición, su origen y una comprobación</strong>.',
  resuelto: {
    titulo: 'El abandono voluntario en el primer año de las altas de 2025',
    situacion: 'Dirección pregunta qué porcentaje de las personas que entraron en 2025 se fue voluntariamente antes de cumplir un año, porque sospecha que el onboarding falla. Tienes la exportación de altas y bajas de People Connect (para practicar, una ficticia con la misma forma). Un primer cálculo rápido da 31 bajas de 240 altas: 12,9 %.',
    decisiones: [
      ['¿Me fío del 12,9 %?', 'Todavía no: es una cifra sin perfilar. Pido el perfil antes: aparecen 6 códigos de empleado repetidos (recontrataciones y cambios de sociedad que figuran como alta dos veces).'],
      ['¿Qué dice la definición?', 'La escribo antes de recalcular: numerador = bajas voluntarias antes de 12 meses de antigüedad; denominador = personas distintas dadas de alta en 2025; fuera = traslados entre sociedades del grupo, que no son bajas. Con ella, 3 de las 31 «bajas» son traslados.'],
      ['¿Cómo calculo?', 'Con código que cuenta personas distintas, no filas, y aplica la definición tal cual. Resultado: 28 bajas de 234 personas = 12,0 %.'],
      ['¿Cómo lo cuadro?', '240 filas de altas − 6 duplicados = 234 personas: cuadra con la exportación. Compruebo a mano 5 de las 28 bajas en People Connect: las 5 son voluntarias y antes de 12 meses.'],
      ['¿Qué presento?', 'El 12,0 %, con la definición, el periodo, el perímetro, la fuente y la diferencia con el cálculo rápido explicada. Si dirección ya vio el 12,9 %, sabrá por qué cambia.'],
    ],
    resultado: { nombre: 'Ficha de la cifra · abandono voluntario en el primer año (cifras ficticias)',
      texto: 'Cifra: 12,0 % de las personas dadas de alta en 2025 causó baja voluntaria antes de cumplir 12 meses\nCálculo: 28 bajas voluntarias / 234 personas dadas de alta\nDefinición: numerador = bajas voluntarias con antigüedad < 12 meses · denominador = personas distintas con alta en 2025\nPerímetro: todas las sociedades del grupo en España; excluidos los traslados entre sociedades (3), que no son bajas\nFuente: exportación de altas y bajas de People Connect a 15/01/2026\nComprobación: 240 filas − 6 altas duplicadas = 234 personas (cuadra) · 5 bajas revisadas a mano en People Connect (correctas)\nDiferencia con el cálculo rápido (12,9 %): duplicados en el denominador y traslados contados como bajas\nNo comprobado: el motivo de baja declarado, que depende de cómo se registró' },
    clave: 'la cifra cambió de 12,9 % a 12,0 % sin cambiar los datos: solo aplicando el método. Y la ficha deja escrito por qué, para que nadie tenga que fiarse.',
  },
  antesDespues: [
    ['«Analiza esta exportación y dime la tasa de abandono».',
     '«Primero, el perfil: filas, columnas, vacíos y códigos repetidos; no calcules. Después calcula con esta definición […], contando personas distintas, enséñame el código y cuadra el total con la exportación».',
     'Perfilar y definir antes de calcular'],
    ['Un informe con «12,9 %» y ninguna explicación.',
     'Una ficha con la cifra, el cálculo, la definición, el perímetro, la fuente y la comprobación.',
     'Cifra defendible'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Es la primera vez que ves esa exportación', 'Perfil completo antes de calcular nada.'],
    ['El indicador admite varias definiciones', 'Escribe la tuya y que figure junto a la cifra.'],
    ['El cálculo tiene más de un paso', 'Código o fórmula que puedas volver a ejecutar.'],
    ['La cifra va a dirección', 'Cuadre con la exportación y al menos una comprobación a mano.'],
    ['Un dato no está en el archivo', 'Que lo diga («falta»), no que lo suponga.'],
  ] },
  alarma: 'para analizar, Claude no necesita nombres ni DNI: trabaja con códigos seudonimizados y solo las columnas que pide el indicador. Y ninguna cifra agregada debe permitir reconocer a una persona (grupos de menos de 5).',
  errores: [
    ['Calcular sin perfilar.', 'Perfil primero: duplicados y vacíos cambian la cifra.'],
    ['Contar filas en vez de personas.', 'Personas distintas por código.'],
    ['Definición implícita.', 'Escrita y junto a la cifra.'],
    ['Aceptar la cifra sin cuadrar.', 'Total contra la exportación y una comprobación a mano.'],
  ],
  practica: [
    ['Perfila una exportación', 'Con una exportación ficticia de altas y bajas, pide el perfil completo sin cálculos y anota qué te habría cambiado la cifra.', 10],
    ['Define dos indicadores', 'Escribe la definición completa (numerador, denominador, periodo, perímetro) de dos indicadores que reportes a menudo.', 10],
    ['Haz una ficha de cifra', 'Calcula uno de ellos con el método y rellena la ficha de la plantilla.', 15],
  ],
  esencial: {
    resumen: [
      'Perfilar → definir → calcular con código o fórmula → cuadrar → presentar.',
      'Cada cifra con definición, periodo, perímetro, fuente y comprobación.',
      'Permitir «falta» y exigir el origen de cada conclusión reduce las invenciones.',
      'A la IA, solo códigos seudonimizados y las columnas necesarias.',
    ],
    tabla: { titulo: 'Lo que más cambia una cifra', cab: ['Problema', 'Cómo se detecta'], filas: [
      ['Duplicados', 'Perfil: códigos repetidos'], ['Definición distinta', 'Definición escrita'], ['Perímetro mal', 'Cuadre con la exportación'], ['Filas en vez de personas', 'Contar códigos distintos'],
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
    ['¿Qué tres técnicas de la guía de Anthropic reducen las invenciones?', 'Permitir «no lo sé», apoyarse en citas literales y verificar cada afirmación con su fuente.'],
  ],
  masAlla: [
    ['Técnicas avanzadas de la guía', 'La misma guía añade verificar el razonamiento paso a paso, comparar varias respuestas a la misma pregunta y limitar a Claude al material que le das. Y advierte que estas técnicas reducen las alucinaciones, pero no las eliminan: por eso el cuadre y la comprobación a mano no se saltan.'],
    ['Las skills de tus cifras', 'Si repites este método a menudo, conviértelo en una skill (lección 03.4) con tus definiciones: el análisis y la verificación salen iguales cada vez.'],
  ],
  glosario: [
    ['Perfilar', 'Describir un conjunto de datos (tamaño, vacíos, duplicados, rangos) antes de analizarlo.'],
    ['Perímetro', 'Qué personas, sociedades y periodos entran en una cifra y cuáles no.'],
    ['Cuadrar', 'Comprobar que los totales usados coinciden con la fuente.'],
  ],
  fuentes: [
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
  ],
};
