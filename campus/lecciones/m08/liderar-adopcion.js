// Lección 08.4 · Liderar la adopción (formato v6: ejemplo resuelto + entregable con rúbrica)
// Fuentes: Reglamento (UE) 2024/1689, art. 4 (alfabetización en IA) y centro de ayuda de Claude (skills de organización). Verificadas el 2026-11-25.
window.LECCIONES_V5['08-04'] = {
  id: '08-04', modulo: '08', orden: 4,
  titulo: 'Liderar la adopción',
  subtitulo: 'Que tu equipo use la IA bien, de forma segura y con resultados que se notan',
  minutos: 30, minPractica: 55, dominios: ['D2'],
  aprender: [
    ['Empezar por casos que se notan', 'Tareas frecuentes, medibles y de bajo riesgo.'],
    ['Formar con método', 'Formación práctica, guías cortas y material compartido.'],
    ['Escalar lo que funciona', 'Skills y proyectos de equipo, normas claras y medición.'],
  ],
  idea: {
    texto: [
      'Adoptar IA en un equipo no es dar acceso a una herramienta: es cambiar cómo se trabaja. Y ya no es opcional formarse: el AI Act exige a las organizaciones que usan IA procurar que su personal tenga <strong>alfabetización en IA</strong> suficiente, según su conocimiento, su experiencia y el contexto de uso. Un referente de IA en RR. HH. es quien hace que eso ocurra bien.',
      'El método que funciona es el de este máster aplicado al equipo: empezar por <strong>casos frecuentes, medibles y de bajo riesgo</strong>; <strong>formar con práctica</strong> sobre tareas reales; convertir lo que funciona en <strong>material compartido</strong> (proyectos, skills de organización, plantillas) y fijar <strong>normas claras</strong> sobre datos. Lo compartido hace que el equipo trabaje igual sin depender de ti.',
    ],
    visual: { tipo: 'tabla', titulo: 'Plan de adopción en cuatro fases', ancho: 640, cab: ['Fase', 'Qué haces', 'Resultado'], filas: [
      ['1 · Casos semilla', '2-3 tareas frecuentes y de bajo riesgo, medidas antes y después', 'Primeras cifras de ahorro'],
      ['2 · Formación práctica', 'Sesiones cortas sobre esas tareas, con plantillas', 'El equipo las hace solo'],
      ['3 · Material compartido', 'Proyecto de equipo, skills de organización, guía de datos', 'Todos trabajan igual'],
      ['4 · Escalar y medir', 'Nuevos casos, indicadores de uso y de resultados', 'Mejora continua'],
    ] },
  },
  pasos: [
    ['Escucha antes de proponer', 'Pregunta al equipo qué tareas les quitan más tiempo.'],
    ['Elige casos semilla', 'Frecuentes, medibles y sin datos personales sensibles.'],
    ['Forma con tareas reales', 'Sesiones de 45 minutos: el problema, la plantilla y práctica.'],
    ['Comparte el material', 'Proyecto del equipo, skills y una guía de una página sobre datos.'],
    ['Mide y cuenta los resultados', 'Horas ahorradas y errores evitados, a dirección y al equipo.'],
  ],
  regla: 'la adopción se lidera con <strong>casos que se notan, formación práctica y material compartido</strong>, no con una demostración espectacular.',
  resuelto: {
    titulo: 'El plan de adopción del equipo de administración de personal, con ADKAR y Kirkpatrick',
    situacion: 'Se va a activar el flujo de certificados (lección 09.2) y el proyecto de consultas de vacaciones y permisos (lección 03.3). El equipo de administración de personal son 12 personas. Tu responsable te pide «que lo usen y que se note». En una conversación previa oyes de todo: «esto va a sustituirnos», «yo no sé de informática» y «ya lo probé y se inventaba cosas».',
    decisiones: [
      ['¿Dónde está atascado cada uno?', 'Con ADKAR de Prosci, un modelo de cambio individual con cinco elementos: Awareness (entender por qué hace falta), Desire (querer participar), Knowledge (saber cómo), Ability (hacerlo en la práctica) y Reinforcement (mantenerlo). «Va a sustituirnos» es un bloqueo de Desire; «no sé de informática», de Knowledge y Ability; «se inventaba cosas», de Awareness: no saben cómo se controla.'],
      ['¿Qué hago con cada bloqueo?', 'Desire: dejar claro qué sigue decidiendo una persona (la aprobación de cada certificado) y en qué se usará el tiempo ahorrado. Knowledge y Ability: sesiones de 45 minutos con sus casos reales y práctica guiada. Awareness: enseñar la evaluación con 40 casos y el «falta: …» del prompt. Reinforcement: el proyecto compartido y un repaso a las 4 semanas.'],
      ['¿Cómo sé si la formación sirve?', 'Con los cuatro niveles de Kirkpatrick. Reacción: ¿les ha parecido útil y relevante? (encuesta de 3 preguntas). Aprendizaje: ¿saben hacerlo? (un caso práctico con rúbrica). Comportamiento: ¿lo hacen en su trabajo? (uso semanal a las 4 y a las 8 semanas). Resultados: ¿se nota en la organización? (horas y errores de certificados y consultas).'],
      ['¿Qué presento a dirección?', 'Los cuatro niveles, no solo la encuesta de satisfacción: que les gustara la sesión (nivel 1) no dice nada de las horas ahorradas (nivel 4). Y Kirkpatrick avisa de que el modelo no es lineal, sino cíclico: lo que salga en el nivel 3 cambia la siguiente sesión.'],
    ],
    resultado: { nombre: 'Plan de adopción · administración de personal (12 personas, cifras objetivo ficticias)',
      texto: 'CASOS: flujo de certificados (09.2) + proyecto de consultas de vacaciones y permisos (03.3)\n\nDIAGNÓSTICO ADKAR (conversación individual de 10 min con cada persona)\n- Awareness: por qué lo hacemos → cifras de hoy y qué controla la evaluación\n- Desire: «nos va a sustituir» → qué sigue decidiendo una persona y en qué usaremos las horas\n- Knowledge: 2 sesiones de 45 min con casos reales y la guía de datos\n- Ability: práctica guiada en la sesión + 2 semanas con un compañero de referencia\n- Reinforcement: proyecto compartido, repaso a las 4 semanas y cifras compartidas con el equipo\n\nMEDICIÓN KIRKPATRICK\n1 Reacción → encuesta de 3 preguntas al final de cada sesión (objetivo: ≥ 4 de 5 en utilidad)\n2 Aprendizaje → caso práctico con rúbrica (objetivo: 10 de 12 personas en «competente»)\n3 Comportamiento → personas que usan el proyecto o revisan el flujo cada semana, a las 4 y 8 semanas (objetivo: 9 de 12)\n4 Resultados → horas al mes en certificados y consultas, y errores detectados en la aprobación (comparado con la línea base)\n\nREVISIÓN: a las 8 semanas, con los 4 niveles; lo que falle en el nivel 3 cambia la siguiente sesión.' },
    clave: 'ADKAR te dice por qué alguien no se mueve y qué hacer con esa persona; Kirkpatrick te dice si la formación ha cambiado algo. Juntos convierten «que lo usen y que se note» en un plan con cifras.',
  },
  antesDespues: [
    ['Una demostración de 1 hora con ejemplos impresionantes; a las dos semanas nadie la usa.',
     'Tres sesiones de 45 minutos sobre el informe mensual, el resumen de encuestas y la redacción de comunicados, con plantillas en el proyecto del equipo. A las dos semanas, ocho personas lo usan cada semana.',
     'Tareas reales, no demostraciones'],
    ['Cada persona pega datos de empleados como le parece.',
     'Guía de una página: qué datos sí, cuáles nunca, cómo seudonimizar y a quién preguntar.',
     'Normas claras y cortas'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['El equipo no lo usa', 'Busca un caso que les ahorre tiempo esta semana.'],
    ['Cada uno lo usa distinto', 'Proyecto y skills de equipo.'],
    ['Hay miedo a los datos', 'Guía de una página y casos sin datos personales.'],
    ['Dirección pide resultados', 'Indicadores de los casos semilla.'],
    ['Alguien avanza mucho', 'Hazlo co-formador.'],
  ] },
  alarma: 'si lideras la adopción, eres responsable también de los límites. Un compañero que pega una exportación con datos personales en una herramienta no aprobada es un riesgo para él y para la empresa: las normas sobre datos van en la primera sesión, no en la última.',
  errores: [
    ['Demostraciones espectaculares sin seguimiento.', 'Formación práctica sobre tareas reales.'],
    ['Empezar por el caso más ambicioso.', 'Casos semilla de bajo riesgo.'],
    ['Cada uno con sus prompts.', 'Material compartido.'],
    ['No medir.', 'Indicadores antes y después.'],
  ],
  practica: [
    ['Encuesta de tareas', 'Pregunta a tres compañeros qué tarea les quita más tiempo y elige un caso semilla.', 10],
    ['Diseña una sesión', 'Prepara una sesión de 45 minutos para ese caso con la plantilla.', 15],
    ['Guía de datos', 'Escribe la guía de datos de una página para tu equipo.', 5],
    ['Clasifica las objeciones', 'Apunta tres frases que hayas oído sobre la IA en tu equipo y asigna a cada una su elemento ADKAR.', 5],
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
  esencial: {
    resumen: [
      'La alfabetización en IA del personal ya es una obligación del AI Act.',
      'Casos semilla: frecuentes, medibles y de bajo riesgo.',
      'Formación práctica + material compartido (proyectos, skills, plantillas).',
      'Normas de datos desde el primer día y resultados medidos.',
    ],
    tabla: { titulo: 'Indicadores de adopción', cab: ['Indicador', 'Ejemplo'], filas: [
      ['Uso', 'Personas que lo usan cada semana'], ['Resultado', 'Horas ahorradas al mes'], ['Calidad', 'Errores detectados por el cuadre'], ['Seguridad', 'Incidentes con datos: 0'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Sesión de formación de 45 minutos', uso: 'Formar al equipo en un caso semilla.',
        texto: '0-5 min · El problema: cuánto tiempo nos cuesta hoy [tarea].\n5-15 min · Demostración en vivo con datos ficticios y la plantilla.\n15-35 min · Práctica: cada persona lo hace con su caso (sin datos personales).\n35-40 min · Normas de datos: qué sí, qué nunca, a quién preguntar.\n40-45 min · Dónde está el material (proyecto/skill) y qué mediremos.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Guía de datos de una página', uso: 'Para todo el equipo.',
        texto: 'Herramientas aprobadas: [lista]\nSÍ: datos agregados, ficticios o seudonimizados; documentos públicos internos.\nNUNCA: nombres con datos de salud, nóminas individuales, DNI, evaluaciones individuales.\nAntes de usar datos de personas: [cómo seudonimizar] y [a quién preguntar].\nSi tienes dudas: [persona / DPD].' },
    ],
  },
  repaso: [
    ['¿Qué exige el AI Act sobre formación?', 'Que las organizaciones procuren que su personal tenga alfabetización en IA suficiente.'],
    ['¿Qué es un buen caso semilla?', 'Una tarea frecuente, medible y de bajo riesgo.'],
    ['¿Cómo consigues que todo el equipo trabaje igual?', 'Con material compartido: proyectos, skills de organización y plantillas.'],
  ],
  masAlla: [
    ['Skills de organización', 'En planes de equipo y empresa, los propietarios pueden repartir skills a toda la organización, activadas por defecto: es la forma más directa de convertir una buena práctica en la práctica de todos (lección 03.4).'],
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
