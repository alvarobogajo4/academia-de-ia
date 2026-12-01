// Lección 09.1 · Mapear un proceso y elegir qué automatizar — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre el módulo: «automatiza algo de RR. HH. con IA este trimestre»; sale el proceso de certificados de empresa
// (cifras ficticias). Fuentes: Microsoft Learn · Process mining in Power Automate (2026-09-01: minería de procesos y de tareas,
// incluidas en la licencia Premium de Power Automate) y Overview of cloud flows; OMG · BPMN 2.0. SIPOC es una herramienta
// clásica de mejora de procesos (Six Sigma).
window.LECCIONES_V5['09-01'] = {
  id: '09-01', modulo: '09', orden: 1, formato: 7,
  titulo: 'Mapear un proceso y elegir qué automatizar',
  subtitulo: 'Antes de automatizar, entender cómo se hace hoy, dónde se pierde el tiempo y qué no se debe tocar',
  minutos: 26, minPractica: 60, dominios: ['D1'],
  aprender: [
    ['Dibujar el proceso actual', 'Primero la SIPOC en cinco líneas; después los pasos, personas, sistemas, tiempos y decisiones.'],
    ['Encontrar dónde ayuda la IA', 'Leer, clasificar, extraer y redactar; las reglas fijas, mejor con un flujo normal.'],
    ['Priorizar', 'Impacto frente a riesgo: empezar por lo frecuente, medible y seguro.'],
  ],

  apertura: {
    encargo: [
      'Tu responsable te pide <strong>«automatizar algo de RR. HH. con IA este trimestre»</strong>. Tienes tres candidatos: el <strong>onboarding</strong> de las nuevas incorporaciones, los <strong>certificados de empresa</strong> que piden los empleados por correo y la <strong>calibración del desempeño</strong>.',
      'La calibración es la que más llama la atención en dirección. Tu primer impulso es empezar por ahí, «que es donde la IA luce».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Por cuál empezarías?',
        o: [
          ['Por la calibración: es la que más valor visible tiene', false, 'Ocurre una vez al año y decide sobre personas: mucho riesgo y poco ahorro medible. Sesión 3.'],
          ['Por el que salga mejor tras medir volumen, ahorro y riesgo de los tres', true, 'La decisión sale de cifras y del riesgo para las personas. Sesiones 1 a 3.'],
          ['Por los tres a la vez, para aprovechar el trimestre', false, 'Tres procesos a medias no demuestran nada; uno terminado y medido, sí.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Mapear', minutos: 9,
      titulo: 'Primero, cómo se hace hoy',
      pregunta: '¿Qué tengo que saber de un proceso antes de automatizarlo?',
      problema: 'Nadie ha escrito cómo se hacen los certificados: cada persona de Administración de personal lo hace a su manera, y nadie sabe cuántos llegan.',
      idea: [
        'Automatizar un proceso mal entendido produce un proceso malo más rápido. El primer trabajo es <strong>mapear</strong>: escribir paso a paso cómo se hace hoy (quién, con qué sistema, cuánto tarda y dónde se decide algo) y <strong>medirlo</strong> una semana: volumen, tiempo por caso y errores.',
        'Antes del mapa, la <strong>SIPOC</strong>: cinco líneas que fijan los límites. Proveedores (quién aporta), Entradas (qué llega), Proceso (5 a 7 pasos grandes), Salidas (qué sale) y Clientes (quién lo recibe). Si no sabes rellenarla, todavía no conoces el proceso.',
      ],
      visual: { tipo: 'tabla', titulo: 'Proceso actual: certificados de empresa (cifras ficticias)', ancho: 660, cab: ['Paso', 'Quién / sistema', 'Tiempo'], filas: [
        ['Leer la solicitud y ver qué certificado piden', 'Técnico · correo', '3 min'],
        ['Buscar los datos del empleado', 'Técnico · sistema de RR. HH.', '4 min'],
        ['Rellenar la plantilla del tipo e idioma', 'Técnico · Word', '6 min'],
        ['Revisar, firmar y enviar', 'Técnico · correo', '2 min'],
      ] },
      porDentro: [
        'Medir una semana no es burocracia: sin volumen y tiempo por caso no hay caso de negocio (lección 08.3), y sin errores medidos no verás el ahorro oculto, que suele ser el retrabajo.',
        'Power Automate incluye minería de procesos, que descubre ineficiencias a partir de los registros de los sistemas, y minería de tareas. Para empezar basta la tabla; la minería tiene sentido cuando el proceso es grande y deja rastro en los sistemas.',
      ],
      dilo: {
        termino: 'Mapa de proceso actual', en: 'as-is process map',
        define: 'Descripción paso a paso de cómo se hace hoy un trabajo, con responsables, sistemas, tiempos y puntos de decisión, como base para mejorarlo.',
        equipo: 'Antes de automatizar, escribimos cómo lo hacemos hoy y lo medimos una semana.',
        tecnico: 'SIPOC para el alcance y mapa as-is con volumen, tiempo de ciclo y tasa de error como línea base.',
        direccion: 'Partimos de cifras medidas del proceso actual: así podremos demostrar la mejora.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'La SIPOC de los certificados. ¿A qué línea va cada cosa?',
          cajas: ['Proveedores o entradas', 'Proceso', 'Salidas o clientes'],
          items: [
            ['El empleado envía la solicitud por correo', 0, 'Quién aporta y qué llega.'],
            ['Rellenar la plantilla del tipo e idioma', 1, 'Un paso grande del proceso.'],
            ['El certificado firmado que recibe el empleado', 2, 'Lo que sale y para quién.'],
            ['Los datos del sistema de RR. HH.', 0, 'Una entrada del proceso.'],
          ] },
      ],
      llevate: 'SIPOC para los límites; mapa con quién, sistema y tiempo; y una semana de medición. Sin eso, no se automatiza.',
    },
    {
      id: 's2', corto: 'Clasificar', minutos: 8,
      recuerda: { h: 'regla',
        p: "Apetece «ponerle IA a todo el proceso». Según 11.5, ¿qué preguntas en cada paso?",
        r: "¿Lo resuelve una regla fija? Entonces, flujo sin IA. IA solo para entender o redactar, y las decisiones sobre personas, para una persona." },
      titulo: 'Flujo, IA o persona en cada paso',
      pregunta: '¿Qué pasos merecen IA y cuáles no?',
      problema: 'Con el mapa delante, la tentación es «ponerle IA a todo el proceso».',
      idea: [
        'Cada paso se clasifica. Los de <strong>regla fija</strong> (copiar datos, mover archivos, enviar un aviso) se automatizan con un <strong>flujo normal</strong>, sin IA: más barato y fiable. Los que exigen <strong>entender texto</strong> (leer un correo, clasificar una consulta, extraer datos, redactar) son donde entra la <strong>IA</strong>. Y los que <strong>deciden sobre personas</strong> se quedan con una <strong>persona</strong>, ayudada por la IA.',
        'En los certificados: leer qué certificado piden y en qué idioma es entender texto (IA); buscar datos y rellenar la plantilla, reglas fijas (flujo); y como es un documento oficial, una persona aprueba antes de enviarlo.',
      ],
      porDentro: [
        'Es la misma decisión de la lección 11.5 aplicada paso a paso: si una regla lo resuelve, no pongas IA. La IA en un paso de regla fija añade coste por uso, variabilidad y un proveedor más sin ninguna ventaja.',
        'Los pasos que deciden sobre personas (contratar, evaluar, sancionar) no se automatizan aunque se pueda: además del riesgo, entran en juego el comité de empresa y el AI Act (lecciones 09.6 y 08.2).',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['IA para leer la solicitud, buscar los datos, rellenar la plantilla y enviarla.',
         'IA solo para leer la solicitud (tipo, idioma, código de empleado); flujo para buscar datos y rellenar la plantilla; persona que aprueba antes de enviar, porque es un documento oficial.',
         'cada paso con la pieza que mejor lo hace.'],
      ] },
      dilo: {
        termino: 'Automatización inteligente', en: 'intelligent automation',
        define: 'Combinación de flujos con reglas, IA para los pasos que requieren entender o redactar y personas para las decisiones con criterio, en un mismo proceso.',
        equipo: 'El flujo hace lo repetitivo, la IA lee las solicitudes y una persona aprueba lo que sale.',
        tecnico: 'Orquestación con flujo determinista, extracción con LLM a JSON y human-in-the-loop en la salida.',
        direccion: 'Automatizamos lo repetitivo y mantenemos a una persona en lo que importa.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Los pasos del onboarding. ¿Flujo, IA o persona?',
          cajas: ['Flujo', 'IA (con aprobación)', 'Persona'],
          items: [
            ['Pedir equipo y accesos a TI cuando hay un alta nueva', 0, 'Regla fija.'],
            ['Redactar la bienvenida con la agenda de la primera semana', 1, 'Redactar: borrador de IA y aprobación.'],
            ['Asignar la formación obligatoria según el puesto', 0, 'Tabla de puestos y cursos.'],
            ['Valorar el periodo de prueba', 2, 'Decide sobre una persona.'],
          ] },
      ],
      llevate: 'Regla fija → flujo; entender o redactar → IA con aprobación; decidir sobre personas → persona.',
    },
    {
      id: 's3', corto: 'Priorizar', minutos: 9,
      recuerda: { h: 'datos',
        p: "Uno de los candidatos a automatizar decide sobre personas. Según 02.6, ¿quién decide en ese caso?",
        r: "Una persona. Por eso ese proceso no va primero, y cuando llegue será con garantías." },
      titulo: 'Elegir el primero con cifras y riesgo',
      pregunta: '¿Qué proceso automatizo primero?',
      problema: 'Has medido los tres candidatos durante una semana. Ahora hay que elegir uno y justificarlo ante tu responsable.',
      idea: [
        'La regla: <strong>frecuente, medible y de bajo riesgo primero</strong>. Una <strong>matriz de prioridad</strong> lo hace visible: frecuencia y ahorro de 1 a 5, riesgo de 1 a 5 (5 = afecta a decisiones sobre personas), y prioridad = frecuencia + ahorro − riesgo.',
        'Con las cifras de la semana: certificados, 60 al mes × 15 min (8 puntos); onboarding, 12 altas × 80 min (5 puntos); calibración, una vez al año × 40 h, pero decide sobre personas (−1). Empiezas por los certificados: alto volumen, regla casi fija, bajo riesgo y resultado medible en un mes.',
      ],
      porDentro: [
        'El primer proyecto no tiene que ser el más vistoso: tiene que salir bien y poder medirse. Un éxito pequeño y demostrado abre la puerta al siguiente; un proyecto grande a medias la cierra.',
        'Lo que no se elige no se descarta para siempre. La calibración puede usar IA solo para preparar los datos de apoyo, con una persona decidiendo, más adelante y con las garantías de la lección 09.6.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Elegir el primer proceso entre tres candidatos',
        situacion: 'Mides una semana los tres candidatos (cifras ficticias) y los puntúas.',
        decisiones: [
          ['¿Qué mido de cada uno?', 'Volumen y tiempo por caso: onboarding, 12 altas al mes × 80 min; certificados, 60 al mes × 15 min; calibración, una vez al año × 40 h.'],
          ['¿Cómo puntúo?', 'Frecuencia y ahorro de 1 a 5, y riesgo de 1 a 5 (5 = afecta a decisiones sobre personas). Prioridad = frecuencia + ahorro − riesgo.'],
          ['¿Qué sale?', 'Certificados: 5 + 4 − 1 = 8. Onboarding: 3 + 4 − 2 = 5. Calibración: 1 + 3 − 5 = −1.'],
          ['¿Y la decisión?', 'Certificados primero; el onboarding, segundo; la calibración, solo con análisis de apoyo y una persona decidiendo.'],
        ],
        resultado: { donde: 'chat', nombre: 'Matriz de prioridad · tres candidatos (cifras ficticias)',
          texto: 'Proceso | Frecuencia | Ahorro | Riesgo | Prioridad\nCertificados de empresa | 5 | 4 | 1 | 8\nOnboarding | 3 | 4 | 2 | 5\nCalibración del desempeño | 1 | 3 | 5 | -1\n\nDecisión: certificados primero (riesgo ≤ 2 y ahorro medible: 60 × 15 min = 15 h/mes).\nPendiente: confirmar con el dueño del proceso y revisar si afecta a datos sensibles.' },
        clave: 'la decisión sale de cifras medidas y del riesgo para las personas, no de qué proceso parece más vistoso con IA.' },
      dilo: {
        termino: 'Matriz de priorización', en: 'prioritization matrix',
        define: 'Tabla que puntúa las opciones según criterios acordados (frecuencia, ahorro, riesgo) para elegir de forma razonada y explicable.',
        equipo: 'Elegimos el primer proceso con cifras: frecuente, medible y de bajo riesgo.',
        tecnico: 'Scoring de candidatos por volumen, ahorro estimado y riesgo; umbral de riesgo ≤ 2 para el piloto.',
        direccion: 'Empezamos por donde el retorno es claro y el riesgo bajo; lo demás, después.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Por qué la calibración sale en negativo?',
          o: [
            ['Porque la IA no sabe calibrar', false, 'Podría ayudar a preparar datos; el problema es otro.'],
            ['Porque ocurre una vez al año y decide sobre personas: poco ahorro y mucho riesgo', true, 'Frecuencia baja y riesgo máximo.'],
            ['Porque es el proceso más largo', false, 'Que dure mucho no es el motivo; lo es la frecuencia y el riesgo.'],
          ] },
      ],
      llevate: 'Frecuente, medible y de bajo riesgo primero, con una matriz que lo justifique. Lo que decide sobre personas, al final y con garantías.',
    },
  ],

  taller: {
    intro: 'Primero, un encargo vago para convertir en una ficha de proceso. Después, tu propio proceso.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta propuesta para tu responsable.',
        original: 'Propongo automatizar RR. HH. con IA para ahorrar tiempo.',
        modelo: 'Proceso: certificados de empresa · Dueño: Administración de personal\nVolumen medido: 60 solicitudes al mes × 15 min = 15 h/mes.\nDiseño: la IA lee la solicitud (tipo, idioma, código de empleado); el flujo busca los datos y rellena la plantilla; una persona aprueba antes de enviar.\nPor qué este primero: prioridad 8 frente a 5 (onboarding) y −1 (calibración): alto volumen y bajo riesgo.\nResultado medible en un mes: horas ahorradas y errores detectados en la aprobación.',
        mira: [
          'Un proceso concreto, con dueño.',
          'Volumen y tiempo medidos.',
          'Qué hace el flujo, la IA y la persona.',
          'Por qué este primero y cómo se medirá.',
        ] },
    ],
  },

  practica: [
    ['Haz la SIPOC de un proceso tuyo', 'Elige un proceso repetitivo de tu trabajo y escribe sus cinco líneas.', 5],
    ['Mapea ese proceso', 'Rellena la tabla de pasos con quién, sistema y tiempo.', 15],
    ['Clasifica los pasos', 'Marca cada paso como flujo, IA o persona.', 5],
    ['Prioriza tres procesos', 'Puntúa tres procesos con la matriz y elige el primero.', 10],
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

  errores: [
    ['Automatizar sin medir el proceso actual.', 'Una semana de medición antes.'],
    ['IA para reglas fijas.', 'Flujo normal.'],
    ['Automatizar decisiones sobre personas.', 'Persona decide, IA ayuda.'],
    ['Empezar por el proceso más vistoso.', 'Frecuente, medible y de bajo riesgo.'],
  ],
  esencial: {
    resumen: [
      'Primero la SIPOC; después mapear y medir una semana antes de automatizar.',
      'Reglas fijas → flujo; entender o redactar texto → IA; decidir sobre personas → persona.',
      'Priorizar con una matriz: frecuente, medible y de bajo riesgo primero.',
      'Lo que afecte a condiciones de trabajo, con comité y AI Act en mente.',
    ],
    tabla: { titulo: 'Si el paso…', cab: ['Si el paso…', 'Automatízalo con'], filas: [
      ['Sigue una regla fija', 'Flujo normal (Power Automate).'],
      ['Requiere leer o entender texto', 'Flujo + IA (prompt o modelo).'],
      ['Requiere redactar', 'IA que prepara un borrador; una persona lo aprueba.'],
      ['Decide sobre una persona (contratar, sancionar, evaluar)', 'Persona, con la IA como apoyo.'],
      ['Ocurre pocas veces al año', 'Probablemente no compensa automatizarlo.'],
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
    ['¿Cómo se calcula la prioridad en la matriz?', 'Frecuencia + ahorro − riesgo, empezando por el más alto con riesgo bajo.'],
  ],
  masAlla: [
    ['Minería de procesos', 'Power Automate incluye minería de procesos (descubre ineficiencias a partir de los registros de los sistemas) y de tareas (analiza tareas de escritorio grabadas), dentro de su licencia Premium. Para empezar, un mapa manual basta.'],
    ['BPMN: el estándar para dibujar procesos', 'Cuando un proceso se comparte con TI o con una consultora, se dibuja en BPMN 2.0, el estándar de la organización OMG: tareas, decisiones (rombos), eventos de inicio y fin y carriles por responsable. Pide a Claude que convierta tu tabla en un diagrama BPMN y revísalo con el dueño del proceso.'],
    ['Del mapa al caso de negocio', 'Con el tiempo por caso y el volumen tienes el ahorro; con la clasificación de pasos, el diseño. Es la mitad del caso de negocio de la lección 08.3.'],
  ],
  glosario: [
    ['Mapa de proceso', 'Descripción paso a paso de cómo se hace un trabajo hoy.'],
    ['Proceso futuro', 'Cómo quedará el proceso tras automatizarlo.'],
    ['SIPOC', 'Resumen de un proceso en cinco líneas: proveedores, entradas, proceso, salidas y clientes.'],
    ['Minería de procesos', 'Análisis automático de procesos a partir de los registros de los sistemas.'],
    ['BPMN', 'Notación estándar para dibujar procesos de negocio (versión 2.0, de la organización OMG).'],
  ],
  fuentes: [
    ['Microsoft Learn · Process mining in Power Automate', 'https://learn.microsoft.com/en-us/power-automate/process-advisor-overview'],
    ['Microsoft Learn · Overview of cloud flows', 'https://learn.microsoft.com/en-us/power-automate/overview-cloud'],
    ['OMG · Business Process Model and Notation (BPMN) 2.0', 'https://www.omg.org/spec/BPMN/'],
  ],
};
