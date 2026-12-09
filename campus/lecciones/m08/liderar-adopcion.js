// Lección 08.4 · Liderar la adopción — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: de la cartera, dos herramientas aprobadas que ahora el equipo tiene que usar de verdad (datos ficticios).
// Fuentes: Reglamento (UE) 2024/1689, art. 4 (alfabetización en IA); centro de ayuda de Claude (skills de organización); Prosci (ADKAR); Kirkpatrick Partners.
window.LECCIONES_V5['08-04'] = {
  id: '08-04', modulo: '08', orden: 4, formato: 7,
  titulo: 'Liderar la adopción',
  subtitulo: 'Que tu equipo use la IA bien, de forma segura y con resultados que se notan',
  minutos: 28, minPractica: 55, dominios: ['D2'],
  aprender: [
    ['Empezar por casos que se notan', 'Tareas frecuentes, medibles y de bajo riesgo, con las normas de datos desde el primer día.'],
    ['Diagnosticar los bloqueos', 'Por qué cada persona no se mueve, con ADKAR, y qué hacer con cada bloqueo.'],
    ['Formar, compartir y medir', 'Formación práctica, material compartido y los cuatro niveles de Kirkpatrick.'],
  ],

  apertura: {
    encargo: [
      'De la cartera de propuestas, dos ya están aprobadas: el <strong>flujo de certificados</strong> (lección 09.3) y el <strong>proyecto de consultas de vacaciones y permisos</strong> (lección 03.2). El equipo de administración de personal son 12 personas. Tu responsable te pide «que lo usen y que se note».',
      'En una conversación previa oyes de todo: «esto va a sustituirnos», «yo no sé de informática» y «ya lo probé y se inventaba cosas».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué haces primero?',
        o: [
          ['Una demostración de una hora con los mejores ejemplos', false, 'Impresiona ese día; a las dos semanas nadie la usa.'],
          ['Escuchar qué frena a cada uno y empezar por un caso que les ahorre tiempo esta semana', true, 'Cada frase es un bloqueo distinto, con su propia solución. Sesiones 1 y 2.'],
          ['Hacer obligatorio su uso', false, 'Obligar no resuelve el miedo ni la falta de práctica.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Casos semilla', minutos: 8,
      titulo: 'Empezar por lo que se nota esta semana',
      pregunta: '¿Por dónde se empieza a adoptar la IA en un equipo?',
      problema: 'Tienes dos herramientas aprobadas y doce personas con niveles muy distintos. La tentación es empezar por lo más vistoso.',
      idea: [
        'Adoptar IA en un equipo no es dar acceso a una herramienta: es cambiar cómo se trabaja. Y ya no es opcional formarse: el AI Act exige a las organizaciones que usan IA procurar que su personal tenga <strong>alfabetización en IA</strong> suficiente según su papel, desde febrero de 2025 (lección 08.2).',
        'El método empieza por <strong>casos semilla</strong>: tareas <strong>frecuentes, medibles y de bajo riesgo</strong>, que ahorren tiempo esta misma semana. Y con las <strong>normas de datos en la primera sesión</strong>, no en la última: qué datos sí, cuáles nunca, con qué herramientas y a quién preguntar.',
      ],
      visual: { tipo: 'tabla', titulo: 'Plan de adopción en cuatro fases', ancho: 640, cab: ['Fase', 'Qué haces', 'Resultado'], filas: [
        ['1 · Casos semilla', '2-3 tareas frecuentes y de bajo riesgo, medidas antes y después', 'Primeras cifras de ahorro'],
        ['2 · Formación práctica', 'Sesiones cortas sobre esas tareas, con plantillas', 'El equipo las hace solo'],
        ['3 · Material compartido', 'Proyecto de equipo, skills de organización, guía de datos', 'Todos trabajan igual'],
        ['4 · Escalar y medir', 'Nuevos casos e indicadores de uso y de resultados', 'Mejora continua'],
      ] },
      porDentro: [
        'Si lideras la adopción, también eres responsable de los límites. Un compañero que pega una exportación con datos personales en una herramienta no aprobada es un riesgo para él y para la empresa. Por eso la guía de datos de una página va en la primera sesión.',
        'Escuchar antes de proponer no es cortesía: es diagnóstico. Preguntar qué tareas les quitan más tiempo te da los casos semilla, y lo que dicen sobre la IA te da los bloqueos (sesión 2).',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Una demostración de una hora con ejemplos impresionantes; a las dos semanas nadie la usa.',
         'Tres sesiones de 45 minutos sobre los certificados y las consultas de vacaciones, con la guía de datos el primer día y las plantillas en el proyecto del equipo. A las dos semanas, ocho personas lo usan cada semana.',
         'tareas reales y normas claras desde el principio, no demostraciones.'],
      ] },
      dilo: {
        termino: 'Caso semilla', en: 'seed use case',
        define: 'Primera aplicación de IA en un equipo, elegida por ser frecuente, medible y de bajo riesgo, que demuestra valor rápido y abre el camino a las siguientes.',
        equipo: 'Empezamos por lo que más tiempo nos quita y no tiene riesgo.',
        tecnico: 'Use cases de alta frecuencia y bajo riesgo con baseline medida; guardrails de datos desde la primera sesión.',
        direccion: 'Empezamos por casos pequeños con cifras en semanas, no por el proyecto más ambicioso.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Buen caso semilla o mejor más adelante?',
          cajas: ['Caso semilla', 'Más adelante'],
          items: [
            ['Redactar el borrador de respuesta a consultas frecuentes de vacaciones', 0, 'Frecuente, medible y de bajo riesgo.'],
            ['Predecir qué empleados se van a ir', 1, 'Alto impacto sobre personas: necesita gobierno antes.'],
            ['Resumir la política de permisos para nuevas incorporaciones', 0, 'Sin datos personales y útil ya.'],
            ['Automatizar decisiones de promoción', 1, 'Alto riesgo (08.2).'],
          ] },
      ],
      llevate: 'Casos frecuentes, medibles y de bajo riesgo, y las normas de datos en la primera sesión. La alfabetización en IA ya es obligatoria.',
    },
    {
      id: 's2', corto: 'Bloqueos', minutos: 10,
      recuerda: { h: 'corregir',
        p: "Una compañera no usa la herramienta. Según 02.2, antes de «corregir» un resultado que no te gusta, ¿qué haces?",
        r: "Diagnosticar qué faltaba. Con personas pasa lo mismo: antes de insistir, entender qué frena a cada una, porque cada bloqueo tiene su propia solución." },
      titulo: 'Por qué cada persona no se mueve: ADKAR',
      pregunta: '¿Cómo se diagnostican los bloqueos de un equipo ante la IA?',
      problema: '«Esto va a sustituirnos», «yo no sé de informática» y «se inventaba cosas» suenan a resistencia. Pero son tres problemas distintos.',
      idea: [
        'El modelo <strong>ADKAR</strong> de Prosci describe el cambio individual en cinco elementos: <strong>Awareness</strong> (entender por qué hace falta), <strong>Desire</strong> (querer participar), <strong>Knowledge</strong> (saber cómo), <strong>Ability</strong> (hacerlo en la práctica) y <strong>Reinforcement</strong> (mantenerlo). Una persona se atasca en el primer elemento que falla.',
        '«Va a sustituirnos» es un bloqueo de <strong>Desire</strong>: se trabaja dejando claro qué sigue decidiendo una persona y en qué se usará el tiempo ahorrado. «No sé de informática» es de <strong>Knowledge y Ability</strong>: práctica guiada con sus casos. «Se inventaba cosas» es de <strong>Awareness</strong>: no saben cómo se controla; se les enseña la evaluación y el «falta: …».',
      ],
      porDentro: [
        'Formar a quien está bloqueado en Desire no sirve: sabe hacerlo, pero no quiere. Por eso ADKAR se usa para diagnosticar antes de actuar: la misma acción para todos falla con la mitad del equipo.',
        'El diagnóstico se hace con una conversación corta con cada persona o una encuesta, y se escribe por bloqueo, no por nombre: el plan describe qué frena al equipo, no quién.',
      ],
      dilo: {
        termino: 'Gestión del cambio', en: 'change management',
        define: 'Método para que las personas adopten una nueva forma de trabajar, diagnosticando qué frena a cada una y actuando sobre ese bloqueo concreto.',
        equipo: 'Cada uno tiene su motivo para no usarlo, y cada motivo tiene su solución.',
        tecnico: 'Diagnóstico ADKAR por persona; intervenciones por elemento bloqueado; reinforcement con material compartido.',
        direccion: 'No basta con formar: sabemos qué frena al equipo y actuamos sobre cada bloqueo.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué elemento de ADKAR está bloqueado?',
          cajas: ['Awareness', 'Desire', 'Knowledge o Ability', 'Reinforcement'],
          items: [
            ['«Esto nos va a sustituir»', 1, 'No quiere participar.'],
            ['«No sé ni por dónde empezar»', 2, 'Falta saber cómo.'],
            ['«No entiendo para qué lo necesitamos»', 0, 'Falta el porqué.'],
            ['«Lo usé dos semanas y lo dejé»', 3, 'Falta mantenerlo.'],
          ] },
      ],
      llevate: 'Diagnostica antes de formar: Awareness, Desire, Knowledge, Ability o Reinforcement. Cada bloqueo, su acción.',
    },
    {
      id: 's3', corto: 'Formar y medir', minutos: 10,
      recuerda: { h: 'sitio',
        p: "Cada persona tiene sus propios prompts y los guarda donde puede. Según 03.1, ¿dónde debería estar lo que usa todo el equipo?",
        r: "En un solo sitio, el más estrecho que no obligue a repetir: aquí, un proyecto de equipo y skills de organización, no cada uno con su copia." },
      titulo: 'Formar con práctica, compartir el material y medir lo que cambia',
      pregunta: '¿Cómo sé si la adopción funciona?',
      problema: 'Haces las sesiones y la encuesta dice que han gustado mucho. Tu responsable pregunta: «¿Y se nota en algo?».',
      idea: [
        'Lo que funciona se convierte en <strong>material compartido</strong>: un proyecto de equipo, skills de organización y plantillas. Así todos trabajan igual y la adopción no depende de ti. En los planes de equipo y empresa, los propietarios pueden repartir skills a toda la organización (lección 03.8).',
        'Y se mide con los cuatro niveles de <strong>Kirkpatrick</strong>: <strong>reacción</strong> (¿les ha parecido útil?), <strong>aprendizaje</strong> (¿saben hacerlo?), <strong>comportamiento</strong> (¿lo hacen en su trabajo?) y <strong>resultados</strong> (¿se nota en la organización?). Que la sesión gustara (nivel 1) no dice nada de las horas ahorradas (nivel 4).',
      ],
      porDentro: [
        'Kirkpatrick avisa de que el modelo no es una escalera que se sube una vez: lo que salga en el nivel 3 (no lo usan) cambia la siguiente sesión. Por eso se mide a las cuatro y a las ocho semanas.',
        'Lo que documentes de la adopción (casos, cifras, sesiones) es la mejor prueba de tu papel de referente (lección 08.5).',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El plan de adopción de administración de personal',
        situacion: '12 personas, el flujo de certificados y el proyecto de consultas. Cifras objetivo ficticias.',
        decisiones: [
          ['¿Qué hago con cada bloqueo?', 'Desire: qué sigue decidiendo una persona y en qué se usarán las horas. Knowledge y Ability: dos sesiones de 45 minutos con casos reales y un compañero de referencia. Awareness: enseñar la evaluación. Reinforcement: proyecto compartido y repaso a las 4 semanas.'],
          ['¿Cómo mido?', 'Los cuatro niveles de Kirkpatrick, con un objetivo cada uno.'],
          ['¿Qué presento a dirección?', 'Los cuatro niveles, no solo la encuesta: el nivel 4 es el que responde a «¿se nota?».'],
        ],
        resultado: { nombre: 'Plan de adopción · administración de personal (12 personas, objetivos ficticios)',
          texto: 'CASOS: flujo de certificados + proyecto de consultas de vacaciones y permisos\nNORMAS: guía de datos de una página en la primera sesión\n\nADKAR (conversación de 10 min con cada persona; el plan describe bloqueos, no nombres)\n- Awareness → cifras de hoy y qué controla la evaluación\n- Desire → qué sigue decidiendo una persona y en qué usaremos las horas\n- Knowledge y Ability → 2 sesiones de 45 min con casos reales + 2 semanas con un compañero de referencia\n- Reinforcement → proyecto compartido y repaso a las 4 semanas\n\nKIRKPATRICK\n1 Reacción → encuesta de 3 preguntas (objetivo: ≥ 4 de 5 en utilidad)\n2 Aprendizaje → caso práctico con rúbrica (objetivo: 10 de 12 en «competente»)\n3 Comportamiento → uso semanal a las 4 y 8 semanas (objetivo: 9 de 12)\n4 Resultados → horas al mes en certificados y consultas frente a la línea base\n\nREVISIÓN a las 8 semanas: lo que falle en el nivel 3 cambia la siguiente sesión.' },
        clave: 'ADKAR te dice por qué alguien no se mueve; Kirkpatrick, si la formación ha cambiado algo. Juntos convierten «que lo usen y que se note» en un plan con cifras.' },
      dilo: {
        termino: 'Evaluación de la formación', en: 'training evaluation',
        define: 'Medir el efecto de una formación en cuatro niveles: reacción, aprendizaje, comportamiento en el trabajo y resultados para la organización.',
        equipo: 'No nos quedamos en si gustó: miramos si lo usáis y si se nota.',
        tecnico: 'Kirkpatrick 1-4 con indicador y objetivo por nivel; medición a 4 y 8 semanas.',
        direccion: 'Os traemos el nivel 4: horas y errores, comparados con la línea base.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué nivel de Kirkpatrick mide cada indicador?',
          cajas: ['1 · Reacción', '2 · Aprendizaje', '3 · Comportamiento', '4 · Resultados'],
          items: [
            ['Nota media de utilidad de la sesión', 0, 'Si les gustó.'],
            ['Caso práctico resuelto con rúbrica', 1, 'Si saben hacerlo.'],
            ['Personas que lo usan cada semana a las 8 semanas', 2, 'Si lo hacen en su trabajo.'],
            ['Horas al mes en certificados frente a la línea base', 3, 'Si se nota en la organización.'],
          ] },
      ],
      llevate: 'Material compartido para que todos trabajen igual sin depender de ti. Y los cuatro niveles de Kirkpatrick: el que importa a dirección es el de resultados.',
    },
  ],

  taller: {
    intro: 'Primero, convierte una petición vaga en un plan. Después, el de tu equipo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este plan de adopción.',
        original: 'Haremos una formación de IA para todo el departamento y enviaremos una encuesta de satisfacción.',
        modelo: 'Casos semilla: borradores de respuesta a consultas de vacaciones y certificados (frecuentes, bajo riesgo, línea base medida).\nPrimera sesión: guía de datos de una página.\nDiagnóstico ADKAR: conversación de 10 min con cada persona; acción por bloqueo.\nFormación: 2 sesiones de 45 min con casos reales; compañero de referencia 2 semanas.\nMaterial: proyecto de equipo y skills de organización.\nMedición Kirkpatrick: reacción, aprendizaje, uso a 4 y 8 semanas, horas frente a la línea base.',
        mira: [
          'Casos semilla con línea base.',
          'Normas de datos el primer día.',
          'Acción por bloqueo, no igual para todos.',
          'Los cuatro niveles de medición.',
        ] },
    ],
  },

  practica: [
    ['Encuesta de tareas', 'Pregunta a tres compañeros qué tarea les quita más tiempo y elige un caso semilla.', 10],
    ['Clasifica las objeciones', 'Apunta tres frases que hayas oído sobre la IA en tu equipo y asigna a cada una su elemento ADKAR.', 10],
    ['Diseña una sesión', 'Prepara una sesión de 45 minutos para tu caso semilla con la plantilla.', 15],
    ['Guía de datos', 'Escribe la guía de datos de una página para tu equipo.', 10],
  ],
  entregable: {
    titulo: 'El plan de adopción de tu equipo',
    enunciado: 'Elige un caso semilla real de tu equipo y escribe su plan de adopción como en el ejemplo: diagnóstico con ADKAR, acciones para cada bloqueo y medición con los cuatro niveles de Kirkpatrick. Sin nombres de personas: describe los bloqueos, no a quién tiene cada uno. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El caso semilla y por qué es frecuente, medible y de bajo riesgo.',
      'El diagnóstico ADKAR: los bloqueos que esperas y qué harás con cada uno.',
      'La medición con los cuatro niveles de Kirkpatrick, con objetivos y fechas.',
    ],
    rubrica: [
      ['Caso semilla', 'Ambicioso o sin medir.', 'Frecuente, medible y de bajo riesgo, con línea base.', 'Y con resultados que el equipo notará en su semana.'],
      ['Diagnóstico ADKAR', 'Una acción igual para todos.', 'Cada bloqueo con su elemento ADKAR y su acción.', 'Y empieza por escuchar (conversación o encuesta) antes de decidir.'],
      ['Medición', 'Solo la encuesta de satisfacción.', 'Los cuatro niveles de Kirkpatrick con su indicador.', 'Con objetivos, fechas y qué cambiará si un nivel falla.'],
      ['Normas de datos', 'No aparecen.', 'Guía de datos en la primera sesión.', 'Y un indicador de seguridad (incidentes con datos).'],
      ['Sostenibilidad', 'Depende de ti.', 'Material compartido y repaso programado.', 'Y personas del equipo como referentes o co-formadores.'],
    ],
    revisar: 'Actúa como una directora de RR. HH. experta en gestión del cambio y en formación corporativa. Evalúa mi plan de adopción con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<plan>\n[pega aquí tu plan de adopción]\n</plan>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi plan que lo justifique y una mejora concreta.\nDime también qué bloqueo del equipo no he previsto.\nNo reescribas el plan: señala.',
  },

  errores: [
    ['Demostraciones espectaculares sin seguimiento.', 'Formación práctica sobre tareas reales.'],
    ['La misma acción para todo el equipo.', 'Diagnóstico ADKAR y acción por bloqueo.'],
    ['Cada uno con sus prompts.', 'Material compartido.'],
    ['Medir solo si gustó.', 'Los cuatro niveles, con el de resultados.'],
  ],
  esencial: {
    resumen: [
      'La alfabetización en IA del personal ya es una obligación del AI Act.',
      'Casos semilla frecuentes, medibles y de bajo riesgo; normas de datos el primer día.',
      'ADKAR para diagnosticar qué frena a cada persona; una acción por bloqueo.',
      'Material compartido y medición con los cuatro niveles de Kirkpatrick.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['El equipo no lo usa', 'Busca un caso que les ahorre tiempo esta semana.'],
      ['Alguien teme que le sustituya', 'Bloqueo de Desire: qué sigue decidiendo una persona.'],
      ['Cada uno lo usa distinto', 'Proyecto y skills de equipo.'],
      ['Hay miedo a los datos', 'Guía de una página y casos sin datos personales.'],
      ['Dirección pide resultados', 'Nivel 4 de Kirkpatrick frente a la línea base.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Sesión de formación de 45 minutos', uso: 'Formar al equipo en un caso semilla.',
        texto: '0-5 min · El problema: cuánto tiempo nos cuesta hoy [tarea].\n5-15 min · Demostración en vivo con datos ficticios y la plantilla.\n15-35 min · Práctica: cada persona lo hace con su caso (sin datos personales).\n35-40 min · Normas de datos: qué sí, qué nunca, a quién preguntar.\n40-45 min · Dónde está el material (proyecto/skill) y qué mediremos.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Guía de datos de una página', uso: 'Para todo el equipo.',
        texto: 'Herramientas aprobadas: [lista]\nSÍ: datos agregados, ficticios o seudonimizados; documentos internos públicos.\nNUNCA: nombres con datos de salud, nóminas individuales, DNI, evaluaciones individuales.\nAntes de usar datos de personas: [cómo seudonimizar] y [a quién preguntar].\nSi tienes dudas: [persona / DPD].' },
    ],
  },
  repaso: [
    ['¿Qué exige el AI Act sobre formación?', 'Que las organizaciones procuren que su personal tenga alfabetización en IA suficiente.'],
    ['¿Qué es un buen caso semilla?', 'Una tarea frecuente, medible y de bajo riesgo.'],
    ['«Esto nos va a sustituir»: ¿qué elemento de ADKAR está bloqueado?', 'Desire: se trabaja aclarando qué sigue decidiendo una persona y en qué se usará el tiempo.'],
    ['¿Qué nivel de Kirkpatrick responde a «se nota en la organización»?', 'El nivel 4, resultados.'],
  ],
  masAlla: [
    ['Skills de organización', 'En planes de equipo y empresa, los propietarios pueden repartir skills a toda la organización, activadas por defecto: es la forma más directa de convertir una buena práctica en la práctica de todos (lección 03.8).'],
    ['Tu bitácora como prueba', 'Lo que documentes de la adopción (casos, cifras, sesiones) es la mejor prueba de tu papel de referente (lección 08.5).'],
  ],
  glosario: [
    ['Caso semilla', 'Primera aplicación de bajo riesgo que demuestra valor rápido.'],
    ['Alfabetización en IA', 'Conocimientos suficientes de IA del personal, exigidos por el AI Act.'],
    ['ADKAR', 'Modelo de Prosci para el cambio individual: Awareness, Desire, Knowledge, Ability y Reinforcement.'],
    ['Kirkpatrick', 'Modelo de cuatro niveles para evaluar una formación: reacción, aprendizaje, comportamiento y resultados.'],
  ],
  fuentes: [
    ['Reglamento (UE) 2024/1689 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-81079'],
    ['Claude Help Center · Provision and manage skills for your organization', 'https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization'],
    ['Prosci · The ADKAR Model', 'https://www.prosci.com/methodology/adkar'],
    ['Kirkpatrick Partners · The Kirkpatrick Model', 'https://www.kirkpatrickpartners.com/the-kirkpatrick-model/'],
  ],
};
