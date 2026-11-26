// Lección 02.6 · Peticiones sobre datos de RR. HH. (formato v5: solo datos)
window.LECCIONES_V5['02-07'] = {
  id: '02-07', modulo: '02', orden: 6,
  titulo: 'Peticiones sobre datos de personas',
  subtitulo: 'Cifras que se pueden comprobar y personas que no quedan expuestas',
  minutos: 20, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Preparar los datos', 'Mínimos, seudonimizados y agregados antes de subirlos.'],
    ['Pedir cifras trazables', 'Fórmula acordada, perímetro y cálculo con código, no «de cabeza».'],
    ['Verificar antes de presentar', 'Tres comprobaciones rápidas que evitan el error que nadie ve.'],
  ],
  idea: {
    texto: [
      'Claude genera respuestas; no consulta una base de datos de verdades. Con datos, eso tiene dos riesgos: cifras plausibles pero incorrectas, y personas expuestas sin necesidad.',
      'Las dos defensas son sencillas. <strong>Datos mínimos</strong>: solo las columnas que la pregunta necesita, sin nombres (es el principio de minimización del RGPD). Y <strong>cifras trazables</strong>: cada número con su fórmula, su periodo, su perímetro y su fuente. Además, en empleo el AI Act considera de alto riesgo los sistemas que intervienen en decisiones sobre personas: Claude prepara y propone, y decide una persona.',
    ],
    visual: { tipo: 'flujo', titulo: 'De la exportación a la cifra que presentas', items: [
      ['Preparar', 'Quita columnas que no necesitas, cambia nombres por un ID y agrupa los colectivos pequeños.'],
      ['Describir', 'Qué es cada columna, el periodo y el perímetro (sede, país, colectivo).'],
      ['Acordar la fórmula', 'Que Claude la proponga y tú la confirmes antes de calcular.'],
      ['Calcular con código', 'Que use su herramienta de análisis, no la estimación mental.'],
      ['Verificar y presentar', 'Recuento, una cifra a mano y cada dato con su definición y fuente.'],
    ] },
  },
  pasos: [
    ['Reduce y seudonimiza', 'Trabaja con una copia. Quita las columnas que no responde la pregunta (salud, nómina, contacto) y sustituye nombres por un identificador.'],
    ['Describe los datos', 'Columnas, periodo y perímetro. «España, 1 de enero a 31 de diciembre de 2026, solo plantilla propia» evita la mitad de los descuadres.'],
    ['Pide antes el recuento y las incoherencias', '«Dime cuántas filas lees y si ves fechas imposibles o duplicados» antes de calcular nada.'],
    ['Acuerda la fórmula', 'Que la proponga y espere tu confirmación. Rotación, absentismo o antigüedad tienen varias definiciones; la de tu empresa es la que vale.'],
    ['Que calcule con código', 'Con la herramienta de análisis de datos activa, los cálculos se hacen con un programa y se pueden revisar. Pide ver la tabla de cálculo.'],
    ['Verifica y presenta con su ficha', 'Comprueba el total de filas y una cifra a mano. Presenta cada número con definición, fórmula, periodo, perímetro y fuente.'],
  ],
  regla: 'ninguna cifra sale de la conversación sin su <strong>fórmula, su periodo, su perímetro y su fuente</strong>.',
  antesDespues: [
    ['Aquí tienes el Excel de la plantilla. ¿Cuál es la rotación?',
     'Adjunto una exportación de People Connect seudonimizada (id_empleado, departamento, fecha_alta, fecha_baja, motivo_baja). Periodo: 1 de enero a 31 de diciembre de 2026. Perímetro: España, plantilla propia.\n1. Dime cuántas filas lees y si hay fechas incoherentes.\n2. Propón la fórmula de rotación y espera mi confirmación.\n3. Calcula con código por departamento y muéstrame la tabla de cálculo.',
     'Perímetro, fórmula acordada y cálculo con código'],
    ['Analiza el absentismo de María López y de su equipo.',
     'Analiza el absentismo por departamento y tipo de ausencia con los datos agregados adjuntos. No muestres resultados de grupos de menos de 5 personas: agrúpalos en «otros».',
     'Agregado y umbral mínimo de grupo'],
  ],
  decision: { filas: [
    ['Las cifras no cuadran con tu informe', 'Pide la fórmula y el perímetro usados; casi siempre la diferencia está ahí.'],
    ['Hay grupos muy pequeños', 'Agrega o fija un umbral mínimo (por ejemplo, 5 personas) para no identificar a nadie.'],
    ['Aparecen columnas sensibles', 'Quítalas si la pregunta no las necesita: salud, nómina, datos de contacto.'],
    ['Claude pide más datos de los necesarios', 'Valora si de verdad hacen falta; si no, responde con datos agregados.'],
    ['El resultado se va a usar para decidir sobre una persona', 'Uso de alto riesgo: Claude propone, decide y revisa una persona, y queda documentado.'],
    ['El cálculo se repite cada mes', 'Pide que lo convierta en un script o en una skill con la fórmula fija.'],
  ] },
  alarma: 'seudonimizar no es anonimizar. Si cambias los nombres por un ID pero el ID se puede volver a unir con la persona, para el RGPD siguen siendo datos personales y se aplican todas sus reglas.',
  errores: [
    ['Subir la exportación completa con nombres.', 'Copia reducida y seudonimizada.'],
    ['Aceptar una cifra sin fórmula.', 'Fórmula acordada antes de calcular.'],
    ['Cálculos «de cabeza» sobre muchas filas.', 'Que calcule con código y te enseñe la tabla.'],
    ['Mezclar periodos o perímetros.', 'Escríbelos en la petición y en la ficha de cada cifra.'],
    ['Presentar números sin fuente.', 'Cada cifra con definición, fórmula y fuente.'],
  ],
  practica: [
    ['Prepara una exportación', 'Haz una copia de una exportación real y aplícale la lista de anonimización: columnas mínimas, IDs y grupos pequeños agrupados.', 10],
    ['Fórmula primero', 'Pide un indicador que uses (rotación, absentismo) haciendo que Claude proponga la fórmula y espere tu confirmación.', 10],
    ['Comprueba una cifra a mano', 'Del resultado, elige una cifra y calcúlala tú en Excel. Si no coincide, encuentra por qué.', 5],
  ],
  esencial: {
    resumen: [
      'Datos mínimos y seudonimizados, en una copia; grupos pequeños agregados.',
      'Describe columnas, periodo y perímetro; acuerda la fórmula antes de calcular.',
      'Cálculo con código y verificación: recuento y una cifra a mano.',
      'Cada cifra con su ficha. En decisiones sobre personas, decide una persona.',
    ],
    tabla: { titulo: 'Ficha de una cifra', cab: ['Campo', 'Ejemplo'], filas: [
      ['Cifra', 'Rotación 2026: 11,4 %'], ['Definición', 'Bajas voluntarias sobre plantilla media'], ['Fórmula', 'bajas voluntarias / plantilla media × 100'],
      ['Periodo', '1 ene – 31 dic 2026'], ['Perímetro', 'España, plantilla propia'], ['Fuente', 'Exportación de People Connect del 05-01-2027'],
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
    ['Tu cifra de rotación no coincide con la del informe oficial. ¿Qué compruebas primero?', 'La fórmula y el perímetro (y el periodo): casi todos los descuadres vienen de definiciones distintas.'],
    ['¿Es lo mismo seudonimizar que anonimizar?', 'No. Si el ID se puede volver a unir con la persona, son datos personales para el RGPD.'],
    ['¿Por qué pedir que calcule con código?', 'Porque el cálculo queda hecho por un programa revisable, en lugar de una estimación que puede parecer correcta sin serlo.'],
  ],
  masAlla: [
    ['Prohibido inferir emociones en el trabajo', 'El AI Act prohíbe los sistemas que infieren emociones de las personas en el lugar de trabajo (con excepciones médicas o de seguridad). Analizar el tono de encuestas anónimas es distinto de inferir el estado emocional de un empleado concreto: ante la duda, consulta con Legal.'],
    ['Del análisis puntual a la skill', 'Cuando un análisis se repite, la fórmula, el perímetro y las comprobaciones deben fijarse en una skill o un script, para que salga igual cada mes. Es el puente entre este módulo y el 03.'],
  ],
  glosario: [
    ['Minimización', 'Principio del RGPD: tratar solo los datos personales necesarios para la finalidad.'],
    ['Seudonimización', 'Sustituir datos identificativos por un código que se puede revertir con información guardada aparte. Siguen siendo datos personales.'],
    ['Anonimización', 'Tratamiento tras el cual ya no es posible identificar a la persona; los datos dejan de ser personales.'],
    ['Perímetro', 'Qué población entra en una cifra: sede, país, colectivo, tipo de contrato.'],
  ],
  fuentes: [
    ['Reglamento General de Protección de Datos (RGPD)', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'],
    ['Reglamento de Inteligencia Artificial (AI Act)', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'],
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
  ],
};
