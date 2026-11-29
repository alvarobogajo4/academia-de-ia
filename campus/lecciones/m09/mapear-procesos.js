// Lección 09.1 · Mapear un proceso y elegir qué automatizar (formato v6: ejemplo resuelto + entregable con rúbrica, 2026-11-26)
// Fuentes: Microsoft Learn · Process mining en Power Automate y cloud flows (verificadas el 2026-11-25); OMG · BPMN 2.0.
// SIPOC es una herramienta clásica de mejora de procesos (Six Sigma); aquí se usa como resumen de una línea antes del mapa.
window.LECCIONES_V5['09-01'] = {
  id: '09-01', modulo: '09', orden: 1,
  titulo: 'Mapear un proceso y elegir qué automatizar',
  subtitulo: 'Antes de automatizar, entender cómo se hace hoy, dónde se pierde el tiempo y qué no se debe tocar',
  minutos: 25, minPractica: 60, dominios: ['D1'],
  aprender: [
    ['Dibujar el proceso actual', 'Primero la SIPOC en cinco líneas; después los pasos, personas, sistemas, tiempos y decisiones.'],
    ['Encontrar dónde ayuda la IA', 'Leer, clasificar, extraer y redactar; las reglas fijas, mejor con un flujo normal.'],
    ['Priorizar', 'Impacto frente a riesgo: empezar por lo frecuente, medible y seguro.'],
  ],
  idea: {
    texto: [
      'Automatizar un proceso mal entendido produce un proceso malo más rápido. El primer trabajo de quien automatiza es <strong>mapear</strong>: escribir paso a paso cómo se hace hoy (quién, con qué sistema, cuánto tarda y dónde se decide algo) y medirlo. Power Automate incluye minería de procesos, que descubre ineficiencias a partir de los registros de los sistemas, pero para empezar basta una tabla bien hecha.',
      'Después, cada paso se clasifica. Los pasos con <strong>reglas fijas</strong> (copiar datos, mover archivos, enviar un aviso) se automatizan con un flujo normal, sin IA. Los pasos que exigen <strong>entender texto</strong> (leer un correo, clasificar una consulta, extraer datos de un documento, redactar una respuesta) son donde entra la IA. Y los pasos que <strong>deciden sobre personas</strong> se quedan con una persona, ayudada por la IA.',
    ],
    visual: { tipo: 'tabla', titulo: 'Proceso actual: onboarding de una nueva incorporación (ejemplo ficticio)', ancho: 700, cab: ['Paso', 'Quién / sistema', 'Tiempo', 'Tipo'], filas: [
      ['Detectar el alta nueva en el sistema de RR. HH.', 'Técnico · sistema de RR. HH.', '5 min', 'Flujo sin IA'],
      ['Pedir equipo, accesos y puesto a TI e instalaciones', 'Técnico · correo', '15 min', 'Flujo sin IA'],
      ['Redactar la bienvenida con la agenda de la primera semana', 'Técnico · Outlook', '20 min', 'IA: borrador; persona aprueba'],
      ['Resolver dudas de la primera semana', 'Técnico · Teams', '30 min', 'IA con la política; persona en lo sensible'],
      ['Asignar la formación obligatoria', 'Técnico · plataforma de formación', '10 min', 'Flujo sin IA'],
      ['Valorar el periodo de prueba', 'Responsable', '—', 'Persona decide'],
    ] },
    nota: ['Antes del mapa, la SIPOC', 'cinco líneas que fijan los límites: Proveedores (quién aporta), Entradas (qué llega), Proceso (5-7 pasos grandes), Salidas (qué sale) y Clientes (quién lo recibe). Si no sabes rellenarla, todavía no conoces el proceso.'],
  },
  pasos: [
    ['Haz la SIPOC', 'Proveedores, entradas, 5-7 pasos grandes, salidas y clientes: los límites del proceso.'],
    ['Escribe los pasos actuales', 'Con quien hace el trabajo: cada paso, quién, sistema y tiempo.'],
    ['Mide una semana', 'Volumen, tiempo por caso y errores. Sin esto no habrá caso de negocio.'],
    ['Clasifica cada paso', 'Regla fija (flujo), entender texto (IA), decisión sobre personas (persona).'],
    ['Dibuja el proceso futuro', 'Qué hace el flujo, qué hace la IA y dónde aprueba una persona.'],
    ['Prioriza', 'Frecuente, medible y de bajo riesgo primero (matriz de prioridad).'],
  ],
  regla: 'automatiza <strong>lo que entiendes y has medido</strong>: reglas fijas con flujo, texto con IA y decisiones sobre personas con una persona.',
  resuelto: {
    titulo: 'Elegir el primer proceso entre tres candidatos',
    situacion: 'Tu responsable te pide «automatizar algo de RR. HH. con IA este trimestre». Tienes tres candidatos: onboarding, certificados de empresa que piden los empleados y calibración del desempeño. Mides una semana (cifras ficticias) y los puntúas.',
    decisiones: [
      ['¿Qué mido de cada uno?', 'Volumen y tiempo por caso: onboarding, 12 altas al mes × 80 min; certificados, 60 al mes × 15 min; calibración, una vez al año × 40 h.'],
      ['¿Cómo puntúo?', 'Frecuencia y ahorro de 1 a 5, y riesgo de 1 a 5 (5 = afecta a decisiones sobre personas). Prioridad = frecuencia + ahorro − riesgo.'],
      ['¿Qué sale?', 'Certificados: 5 + 4 − 1 = 8. Onboarding: 3 + 4 − 2 = 5. Calibración: 1 + 3 − 5 = −1: decide sobre personas, así que la IA solo ayudaría a preparar datos.'],
      ['¿Y la decisión?', 'Empiezo por los certificados: alto volumen, regla casi fija y bajo riesgo; resultado medible en un mes. El onboarding, segundo. La calibración, solo con análisis de apoyo y una persona decidiendo.'],
    ],
    resultado: { donde: 'chat', nombre: 'Matriz de prioridad · tres candidatos (cifras ficticias)',
      texto: 'Proceso | Frecuencia | Ahorro | Riesgo | Prioridad\nCertificados de empresa | 5 | 4 | 1 | 8\nOnboarding | 3 | 4 | 2 | 5\nCalibración del desempeño | 1 | 3 | 5 | -1\n\nDecisión: certificados primero (riesgo ≤ 2 y ahorro medible: 60 × 15 min = 15 h/mes).\nPendiente: confirmar con el dueño del proceso y revisar si afecta a datos sensibles.' },
    clave: 'la decisión sale de cifras medidas y del riesgo para las personas, no de qué proceso parece más vistoso con IA.',
  },
  antesDespues: [
    ['«Vamos a automatizar RR. HH. con IA».',
     '«Onboarding: 12 altas al mes, 80 min de trabajo administrativo por alta. Automatizamos avisos, peticiones a TI y formación obligatoria con un flujo; la IA redacta la bienvenida y una persona la aprueba. Ahorro estimado: 45 min por alta».',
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
    ['Haz la SIPOC de un proceso tuyo', 'Elige un proceso repetitivo de tu trabajo y escribe sus cinco líneas.', 5],
    ['Mapea ese proceso', 'Rellena la tabla de pasos con quién, sistema y tiempo.', 15],
    ['Clasifica los pasos', 'Marca cada paso como flujo, IA o persona.', 5],
    ['Prioriza tres procesos', 'Puntúa tres procesos en impacto y riesgo con la plantilla y elige el primero.', 10],
  ],
  entregable: {
    titulo: 'Ficha de proceso lista para automatizar',
    enunciado: 'Elige un proceso real de tu trabajo (con datos ficticios en la ficha) y prepara la ficha que llevarías a tu responsable: límites, cómo se hace hoy medido, qué haría el flujo, la IA y las personas, y por qué es el primero que conviene automatizar.',
    entrega: [
      'SIPOC en cinco líneas.',
      'Mapa actual: pasos con quién, sistema y tiempo, y el volumen medido durante una semana.',
      'Clasificación de cada paso (flujo, IA o persona) y el proceso futuro con sus puntos de aprobación.',
      'Matriz de prioridad con al menos dos alternativas y la decisión razonada.',
    ],
    rubrica: [
      ['Límites (SIPOC)', 'No hay o mezcla procesos.', 'Las cinco líneas, con 5-7 pasos grandes.', 'Y deja claro dónde empieza y acaba el proceso.'],
      ['Medición', 'Tiempos inventados o ninguno.', 'Volumen y tiempo por caso medidos.', 'Y errores o retrabajo, que suelen ser el ahorro oculto.'],
      ['Clasificación de pasos', 'IA en todo, o sin clasificar.', 'Cada paso como flujo, IA o persona.', 'Y justifica por qué cada paso con IA no puede ser una regla.'],
      ['Proceso futuro', 'Sin aprobación humana en lo que sale hacia personas.', 'Aprobación humana donde toca y registro de lo que pasa.', 'Y qué pasa si la IA falla (plan B).'],
      ['Priorización y riesgo', 'Elige por intuición.', 'Matriz con alternativas y decisión.', 'Y menciona comité de empresa o AI Act cuando afecta a condiciones de trabajo.'],
    ],
    revisar: 'Actúa como responsable de un centro de automatización. Evalúa mi ficha de proceso con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí la SIPOC, el mapa, la clasificación, el proceso futuro y la matriz]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pregunta me haría un director antes de aprobarlo.',
  },
  esencial: {
    resumen: [
      'Primero la SIPOC; después mapear y medir antes de automatizar.',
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
    ['BPMN: el estándar para dibujar procesos', 'Cuando un proceso se comparte con TI o con una consultora, se dibuja en BPMN 2.0, el estándar de la organización OMG: tareas, decisiones (rombos), eventos de inicio y fin y carriles por responsable. Para estudiar basta la tabla; para un proyecto grande, pide a Claude que la convierta en un diagrama BPMN y revísalo con el dueño del proceso.'],
    ['Del mapa al caso de negocio', 'Con el tiempo por caso y el volumen tienes el ahorro; con la clasificación de pasos, el diseño. Es la mitad del caso de negocio de la lección 08.3.'],
  ],
  glosario: [
    ['Mapa de proceso', 'Descripción paso a paso de cómo se hace un trabajo hoy.'],
    ['Proceso futuro', 'Cómo quedará el proceso tras automatizarlo.'],
    ['Minería de procesos', 'Análisis automático de procesos a partir de los registros de los sistemas.'],
    ['SIPOC', 'Resumen de un proceso en cinco líneas: proveedores, entradas, proceso, salidas y clientes.'],
    ['BPMN', 'Notación estándar para dibujar procesos de negocio (versión 2.0, de la organización OMG).'],
  ],
  fuentes: [
    ['Microsoft Learn · Process mining in Power Automate', 'https://learn.microsoft.com/en-us/power-automate/process-advisor-overview'],
    ['Microsoft Learn · Overview of cloud flows', 'https://learn.microsoft.com/en-us/power-automate/overview-cloud'],
    ['OMG · Business Process Model and Notation (BPMN) 2.0', 'https://www.omg.org/spec/BPMN/'],
  ],
};
