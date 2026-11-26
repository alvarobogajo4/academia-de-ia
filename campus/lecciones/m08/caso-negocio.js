// Lección 08.3 · Caso de negocio (formato v5: solo datos)
// Lección de método: combina el cálculo de coste (lecciones 01.2 y 07.A2) con la evaluación (07.1). Precios: Claude Docs · Pricing (2026-11-25).
window.LECCIONES_V5['08-03'] = {
  id: '08-03', modulo: '08', orden: 3,
  titulo: 'Caso de negocio',
  subtitulo: 'Convertir una idea de IA en una propuesta que dirección pueda aprobar: valor, coste, riesgo y cómo se medirá',
  minutos: 25, minPractica: 35, dominios: ['D1'],
  aprender: [
    ['Calcular el valor', 'Horas ahorradas, errores evitados o decisiones mejores, con cifras defendibles.'],
    ['Calcular el coste real', 'Uso de IA, desarrollo, mantenimiento y supervisión humana.'],
    ['Presentar riesgo y medición', 'Qué puede salir mal y cómo se sabrá si funciona.'],
  ],
  idea: {
    texto: [
      'Una buena idea de IA no se aprueba por ser buena: se aprueba cuando alguien con presupuesto ve <strong>valor medible</strong>, <strong>coste completo</strong> y <strong>riesgo controlado</strong>. El error típico es presentar solo el coste de la IA (tokens) y olvidar lo que más pesa: el tiempo de desarrollo, el mantenimiento y las horas de supervisión humana.',
      'El caso de negocio de un arquitecto tiene además dos piezas que lo distinguen: un <strong>piloto pequeño con evaluación</strong> antes de la inversión grande (lección 07.1) y un <strong>análisis de riesgos</strong> que incluye datos personales y regulación (lecciones 08.1 y 08.2). Así dirección no tiene que creer: puede comprobar.',
    ],
    visual: { tipo: 'tabla', titulo: 'Ejemplo: informe mensual de rotación (cifras ficticias)', ancho: 640, cab: ['Concepto', 'Hoy', 'Con IA'], filas: [
      ['Horas al mes de preparación', '16 h', '3 h (revisión incluida)'],
      ['Errores detectados tarde al trimestre', '2', '0 en el piloto (cuadre automático)'],
      ['Coste de uso de IA al mes', '—', 'Unos pocos euros (calculado con tokens)'],
      ['Desarrollo inicial', '—', '20 h'],
      ['Mantenimiento', '—', '2 h al mes'],
    ] },
  },
  pasos: [
    ['Mide la situación actual', 'Horas, errores, plazos: con datos de las últimas semanas, no estimaciones al aire.'],
    ['Haz un piloto pequeño', 'Un mes, un informe, con evaluación y cifras antes/después.'],
    ['Suma todos los costes', 'Uso de IA, desarrollo, mantenimiento, supervisión y formación.'],
    ['Lista los riesgos', 'Datos personales, regulación, dependencia de un proveedor, errores; y cómo se controlan.'],
    ['Propón cómo se medirá', 'Indicadores, frecuencia y quién los revisa; y cuándo se para si no funciona.'],
  ],
  regla: 'un caso de negocio se aprueba con <strong>un piloto medido, el coste completo y los riesgos con su control</strong>, no con entusiasmo.',
  antesDespues: [
    ['«Con IA ahorraremos muchísimo tiempo en RR. HH.».',
     '«En el piloto de octubre, el informe de rotación pasó de 16 a 3 horas y el cuadre automático detectó 2 errores. Proponemos extenderlo a absentismo y clima: 30 h de desarrollo y unos 40 h/mes ahorradas».',
     'Cifras del piloto, no promesas'],
    ['Presupuesto: «solo cuesta unos euros de API».',
     'Coste completo: API, 20 h de desarrollo, 2 h/mes de mantenimiento y 1 h/mes de revisión humana.',
     'El coste real incluye personas'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['No tienes datos de la situación actual', 'Mídela dos semanas antes de proponer.'],
    ['La inversión es grande', 'Piloto pequeño primero.'],
    ['Hay datos personales', 'Riesgo y control en la propuesta, con el DPD.'],
    ['El valor no es tiempo (calidad, decisiones)', 'Defínelo con un indicador comprobable.'],
    ['No sabes cómo se medirá', 'No está listo para presentarse.'],
  ] },
  alarma: 'no infles las cifras. Un caso de negocio exagerado que luego no se cumple te quita credibilidad para el siguiente. Mejor prometer menos y entregar más.',
  errores: [
    ['Solo el coste de la IA.', 'Coste completo con personas.'],
    ['Ahorros estimados sin medir.', 'Piloto con antes/después.'],
    ['Sin riesgos.', 'Riesgos con su control.'],
    ['Sin plan de medición.', 'Indicadores y criterio de parada.'],
  ],
  practica: [
    ['Mide un proceso', 'Durante una semana, apunta el tiempo que dedicas a un informe recurrente.', 10],
    ['Escribe tu caso', 'Rellena la plantilla para ese informe con cifras de tu piloto (o previstas, marcadas como tal).', 20],
    ['Una página', 'Resume el caso en una página para tu responsable.', 5],
  ],
  esencial: {
    resumen: [
      'Valor medido + coste completo + riesgos controlados + plan de medición.',
      'Piloto pequeño con evaluación antes de la inversión grande.',
      'El coste incluye desarrollo, mantenimiento y supervisión humana.',
      'Prometer menos y entregar más.',
    ],
    tabla: { titulo: 'Partes del caso', cab: ['Parte', 'Pregunta'], filas: [
      ['Problema', '¿Qué cuesta hoy?'], ['Piloto', '¿Qué se midió?'], ['Coste', '¿Cuánto cuesta todo?'], ['Riesgo', '¿Qué puede salir mal?'], ['Medición', '¿Cómo sabremos que funciona?'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Caso de negocio en una página', uso: 'Para proponer un proyecto de IA a dirección.',
        texto: 'Problema: [proceso] cuesta hoy [horas/mes], con [errores/retrasos].\nPropuesta: [qué hace la IA y qué sigue haciendo una persona].\nPiloto: [periodo, alcance] → resultado: [antes] → [después].\nCoste: IA [€/mes] + desarrollo [h] + mantenimiento [h/mes] + supervisión [h/mes].\nValor: [horas ahorradas/mes, errores evitados, otro indicador].\nRiesgos y control: [datos personales → …] [regulación → …] [errores → cuadre automático].\nMedición: [indicadores], revisados [cada …] por [persona]. Se para si [criterio].\nPetición: [qué necesitas: aprobación, horas, acceso].' },
    ],
  },
  repaso: [
    ['¿Qué cuatro elementos tiene un caso de negocio sólido?', 'Valor medido, coste completo, riesgos con su control y plan de medición.'],
    ['¿Por qué un piloto antes?', 'Para presentar cifras comprobadas en lugar de promesas y reducir el riesgo de la inversión.'],
    ['¿Qué coste se olvida más a menudo?', 'Las horas de personas: desarrollo, mantenimiento y supervisión.'],
  ],
  masAlla: [
    ['Valor que no es tiempo', 'A veces el valor es una decisión mejor (detectar antes un área con rotación creciente) o un riesgo menor (cifras que cuadran siempre). Defínelo con un indicador comprobable igualmente.'],
    ['Versión cliente', 'Si algún día vendes un proyecto así, el caso de negocio es tu propuesta comercial: la misma estructura, con el precio de tu trabajo.'],
  ],
  glosario: [
    ['Caso de negocio', 'Argumento de valor, coste y riesgo para aprobar un proyecto.'],
    ['Piloto', 'Prueba pequeña y medida antes de la inversión completa.'],
    ['Criterio de parada', 'Condición que, si se cumple, detiene el proyecto.'],
  ],
  fuentes: [
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude Docs · Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'],
  ],
};
