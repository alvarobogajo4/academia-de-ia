// Lección 09.1 · Mapear un proceso y elegir qué automatizar (formato v5: solo datos)
// Fuentes: Microsoft Learn · Process mining en Power Automate y Power Automate cloud flows (verificadas el 2026-11-25).
window.LECCIONES_V5['09-01'] = {
  id: '09-01', modulo: '09', orden: 1,
  titulo: 'Mapear un proceso y elegir qué automatizar',
  subtitulo: 'Antes de automatizar, entender cómo se hace hoy, dónde se pierde el tiempo y qué no se debe tocar',
  minutos: 20, minPractica: 30, dominios: ['D1'],
  aprender: [
    ['Dibujar el proceso actual', 'Pasos, personas, sistemas, tiempos y puntos de decisión.'],
    ['Encontrar dónde ayuda la IA', 'Leer, clasificar, extraer y redactar; las reglas fijas, mejor con un flujo normal.'],
    ['Priorizar', 'Impacto frente a riesgo: empezar por lo frecuente, medible y seguro.'],
  ],
  idea: {
    texto: [
      'Automatizar un proceso mal entendido produce un proceso malo más rápido. El primer trabajo de quien automatiza es <strong>mapear</strong>: escribir paso a paso cómo se hace hoy (quién, con qué sistema, cuánto tarda y dónde se decide algo) y medirlo. Power Automate incluye minería de procesos, que descubre ineficiencias a partir de los registros de los sistemas, pero para empezar basta una tabla bien hecha.',
      'Después, cada paso se clasifica. Los pasos con <strong>reglas fijas</strong> (copiar datos, mover archivos, enviar un aviso) se automatizan con un flujo normal, sin IA. Los pasos que exigen <strong>entender texto</strong> (leer un correo, clasificar una consulta, extraer datos de un documento, redactar una respuesta) son donde entra la IA. Y los pasos que <strong>deciden sobre personas</strong> se quedan con una persona, ayudada por la IA.',
    ],
    visual: { tipo: 'tabla', titulo: 'Proceso actual: buzón de consultas de RR. HH. (ejemplo ficticio)', ancho: 680, cab: ['Paso', 'Quién / sistema', 'Tiempo', 'Tipo'], filas: [
      ['Leer el correo y entender la consulta', 'Técnico · Outlook', '3 min', 'IA: entender texto'],
      ['Clasificar (nómina, vacaciones, formación…)', 'Técnico', '1 min', 'IA: clasificar'],
      ['Buscar la respuesta en la política', 'Técnico · SharePoint', '5 min', 'IA: buscar y redactar'],
      ['Registrar la consulta en el Excel', 'Técnico · Excel', '2 min', 'Flujo sin IA'],
      ['Responder al empleado', 'Técnico · Outlook', '3 min', 'Persona aprueba el borrador'],
      ['Casos con datos personales o conflicto', 'Responsable', '—', 'Persona decide'],
    ] },
  },
  pasos: [
    ['Escribe los pasos actuales', 'Con quien hace el trabajo: cada paso, quién, sistema y tiempo.'],
    ['Mide una semana', 'Volumen, tiempo por caso y errores. Sin esto no habrá caso de negocio.'],
    ['Clasifica cada paso', 'Regla fija (flujo), entender texto (IA), decisión sobre personas (persona).'],
    ['Dibuja el proceso futuro', 'Qué hace el flujo, qué hace la IA y dónde aprueba una persona.'],
    ['Prioriza', 'Frecuente, medible y de bajo riesgo primero.'],
  ],
  regla: 'automatiza <strong>lo que entiendes y has medido</strong>: reglas fijas con flujo, texto con IA y decisiones sobre personas con una persona.',
  antesDespues: [
    ['«Vamos a automatizar RR. HH. con IA».',
     '«Buzón de consultas: 120 correos/semana, 14 min de media. Automatizamos lectura, clasificación, registro y borrador; el técnico aprueba la respuesta. Ahorro estimado: 9 min por consulta».',
     'Un proceso concreto y medido'],
    ['Poner IA para copiar datos de un formulario a un Excel.',
     'Flujo normal sin IA: es una regla fija, más barata y fiable.',
     'IA solo donde hace falta entender'],
  ],
  decision: { cab: ['Si el paso…', 'Automatízalo con'], filas: [
    ['Sigue una regla fija', 'Flujo normal (Power Automate).'],
    ['Requiere leer o entender texto', 'Flujo + IA (prompt o modelo).'],
    ['Requiere redactar', 'IA que prepara un borrador; una persona lo aprueba.'],
    ['Decide sobre una persona (contratar, sancionar, evaluar)', 'Persona, con la IA como apoyo.'],
    ['Ocurre pocas veces al año', 'Probablemente no compensa automatizarlo.'],
  ] },
  alarma: 'los procesos de RR. HH. tocan datos de personas y, a veces, decisiones sobre ellas. Si la automatización influye en condiciones de trabajo, acceso al empleo o evaluación, entra en juego la información al comité de empresa (lección 09.6) y el AI Act (lección 08.2).',
  errores: [
    ['Automatizar sin medir el proceso actual.', 'Una semana de medición antes.'],
    ['IA para reglas fijas.', 'Flujo normal.'],
    ['Automatizar decisiones sobre personas.', 'Persona decide, IA ayuda.'],
    ['Empezar por el proceso más complejo.', 'Frecuente, medible y de bajo riesgo.'],
  ],
  practica: [
    ['Mapea un proceso tuyo', 'Elige un proceso repetitivo de tu trabajo y rellena la tabla de pasos con tiempos.', 15],
    ['Clasifica los pasos', 'Marca cada paso como flujo, IA o persona.', 5],
    ['Prioriza tres procesos', 'Puntúa tres procesos en impacto y riesgo con la plantilla y elige el primero.', 10],
  ],
  esencial: {
    resumen: [
      'Mapear y medir antes de automatizar.',
      'Reglas fijas → flujo; entender o redactar texto → IA; decidir sobre personas → persona.',
      'Priorizar por impacto y riesgo: frecuente, medible y seguro primero.',
      'Lo que afecte a condiciones de trabajo, con comité y AI Act en mente.',
    ],
    tabla: { titulo: 'Qué automatiza cada pieza', cab: ['Tipo de paso', 'Pieza'], filas: [
      ['Regla fija', 'Flujo'], ['Entender texto', 'Flujo + IA'], ['Redactar', 'IA + aprobación'], ['Decidir sobre personas', 'Persona'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Mapa de proceso', uso: 'Primer documento de cualquier automatización.',
        texto: 'Proceso: [nombre] · Dueño: [persona] · Volumen: [n/semana]\nPaso | Quién | Sistema | Tiempo | Tipo (flujo / IA / persona) | Datos personales\n1. [...] | | | | |\n2. [...] | | | | |\nErrores frecuentes: [...]\nProceso futuro: [qué hace el flujo, qué la IA, dónde aprueba una persona]\nAhorro estimado: [min por caso × volumen]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Matriz de prioridad', uso: 'Para elegir el primer proceso.',
        texto: 'Proceso | Frecuencia (1-5) | Tiempo ahorrado (1-5) | Riesgo (1-5, 5 = alto) | Prioridad = frecuencia + ahorro − riesgo\n[...] | | | |\nEmpieza por la prioridad más alta con riesgo ≤ 2.' },
    ],
  },
  repaso: [
    ['¿Qué pasos merecen IA?', 'Los que requieren entender o redactar texto; las reglas fijas van con un flujo normal.'],
    ['¿Por qué medir antes de automatizar?', 'Para saber si compensa y poder demostrar el ahorro en el caso de negocio.'],
    ['¿Quién decide en los pasos que afectan a personas?', 'Una persona, con la IA como apoyo.'],
  ],
  masAlla: [
    ['Minería de procesos', 'Power Automate incluye minería de procesos (descubre ineficiencias a partir de registros de eventos de los sistemas) y minería de tareas (analiza tareas de escritorio grabadas). Requiere licencia Premium; para empezar, un mapa manual basta.'],
    ['Del mapa al caso de negocio', 'Con el tiempo por caso y el volumen tienes el ahorro; con la clasificación de pasos, el diseño. Es la mitad del caso de negocio de la lección 08.3.'],
  ],
  glosario: [
    ['Mapa de proceso', 'Descripción paso a paso de cómo se hace un trabajo hoy.'],
    ['Proceso futuro', 'Cómo quedará el proceso tras automatizarlo.'],
    ['Minería de procesos', 'Análisis automático de procesos a partir de los registros de los sistemas.'],
  ],
  fuentes: [
    ['Microsoft Learn · Process mining in Power Automate', 'https://learn.microsoft.com/en-us/power-automate/process-advisor-overview'],
    ['Microsoft Learn · Overview of cloud flows', 'https://learn.microsoft.com/en-us/power-automate/overview-cloud'],
  ],
};
