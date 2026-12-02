// Lección 08.5 · Tu carrera de arquitecto — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: lo que has hecho con la cartera de IA del área se convierte en pruebas de tu criterio (datos ficticios).
// Lección de método: portafolio, caso de estudio y plan. Sin cifras salariales ni datos de certificación no verificados.
// La guía personal de CV vive aparte (lecciones/m08/cv-roles.js, protegida); esta lección es general, para cualquier puesto.
window.LECCIONES_V5['08-05'] = {
  id: '08-05', modulo: '08', orden: 5, formato: 7,
  titulo: 'Tu carrera de arquitecto',
  subtitulo: 'Convertir lo que has construido en pruebas de tu criterio: portafolio, caso de estudio y siguiente paso',
  minutos: 25, minPractica: 45, dominios: ['D1', 'D2', 'D3', 'D4', 'D5'],
  aprender: [
    ['Demostrar criterio', 'Decisiones, alternativas descartadas y resultados medidos, no listas de herramientas.'],
    ['Escribir tu caso de estudio', 'Problema, decisiones, riesgos, resultados y lo aprendido.'],
    ['Hacerlo visible y planificar', 'Qué se enseña dentro y fuera de la empresa, y el plan de los próximos doce meses.'],
  ],

  apertura: {
    encargo: [
      'Llega la evaluación anual. Este año has llevado la cartera de IA del área: la ficha de protección de datos, la clasificación según el AI Act, el caso de negocio del organigrama y la adopción en administración de personal. Tu responsable te pregunta qué has aportado.',
      'Tu primer borrador dice: «He aprendido mucho de IA: Claude, prompts, agentes y Power Automate». Es verdad, y no convence a nadie.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué demuestra mejor lo que has aportado?',
        o: [
          ['La lista de herramientas que dominas', false, 'Mucha gente pone la misma lista. No dice qué has decidido ni qué ha cambiado.'],
          ['Un caso con el problema, tus decisiones, los riesgos que controlaste y los resultados medidos', true, 'Eso es una prueba de criterio. Sesiones 1 y 2.'],
          ['Las horas de formación que has hecho', false, 'Dice que has estudiado, no qué sabes hacer.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Criterio', minutos: 8,
      titulo: 'Lo que distingue a un arquitecto es su criterio',
      pregunta: '¿Qué se demuestra y con qué pruebas?',
      problema: 'Tu borrador enumera herramientas. Ninguna frase dice qué decidiste, qué descartaste ni qué cambió gracias a ti.',
      idea: [
        'Un arquitecto de IA no se distingue por cuántas herramientas conoce, sino por su <strong>criterio</strong>: qué nivel de autonomía usar, dónde poner cada información, cómo medir y dónde están los riesgos. Y el criterio se demuestra con <strong>pruebas</strong>: casos con decisiones, alternativas descartadas y resultados medidos.',
        'Ya tienes material: la <strong>bitácora</strong> de esta academia (cada paso, su porqué y lo aprendido), los entregables del máster y lo que hayas hecho en tu área. Esta lección lo convierte en un <strong>portafolio</strong> y en un <strong>caso de estudio</strong> que puedes contar en una evaluación, en una entrevista o a un cliente.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué demuestra cada prueba', ancho: 640, cab: ['Prueba', 'Demuestra', 'Ejemplo'], filas: [
        ['Caso de estudio', 'Que sabes diseñar de principio a fin', 'El organigrama: medición, piloto, riesgos y resultado'],
        ['Resultados medidos', 'Que generas valor', 'De 12 a 2,5 horas al mes, con comprobación'],
        ['Decisiones documentadas', 'Que razonas alternativas', 'Registro de decisiones y bitácora'],
        ['Adopción en el equipo', 'Que sabes liderar', 'Sesiones, guía de datos, uso a las 8 semanas'],
      ] },
      porDentro: [
        'Las decisiones con su <strong>alternativa descartada</strong> son lo que más criterio transmite: «elegí un flujo con revisión humana en lugar de un agente autónomo porque…». Quien lee entiende cómo piensas, no solo qué hiciste.',
        'Un resultado sin cómo se midió vale poco. «De 12 a 2,5 horas, medido tres meses antes y en el piloto» es una prueba; «mucho más rápido» es una impresión.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Conocimientos de Claude, prompts, agentes y Power Automate».',
         '«Diseñé y puse en marcha el organigrama mensual con IA: de 12 a 2,5 horas al mes, con comprobación automática de cada dependencia y validado con el DPD. Formé a 12 personas del equipo de administración de personal».',
         'resultados y decisiones, no herramientas.'],
      ] },
      dilo: {
        termino: 'Pruebas de criterio', en: 'evidence of judgement',
        define: 'Casos documentados con decisiones, alternativas descartadas, riesgos controlados y resultados medidos que muestran cómo decides, no qué herramientas conoces.',
        equipo: 'Lo que cuenta no es qué usé, sino qué decidí y qué cambió.',
        tecnico: 'Casos con decisiones de arquitectura, trade-offs explícitos y métricas de antes y después.',
        direccion: 'Os traigo resultados medidos y las decisiones que los hicieron posibles.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Prueba de criterio o lista de herramientas?',
          cajas: ['Prueba de criterio', 'Lista de herramientas'],
          items: [
            ['«Elegí un flujo con aprobación humana en lugar de un agente, porque el error llegaba a dirección»', 0, 'Decisión con alternativa y porqué.'],
            ['«Manejo Power Automate y Copilot»', 1, 'Lo pone medio sector.'],
            ['«Los certificados pasaron de 3 días a 4 horas, medido durante un mes»', 0, 'Resultado medido.'],
            ['«Experto en prompts»', 1, 'Afirmación sin prueba.'],
          ] },
      ],
      llevate: 'El criterio se demuestra con pruebas: decisiones con su alternativa descartada, riesgos controlados y resultados medidos.',
    },
    {
      id: 's2', corto: 'Caso de estudio', minutos: 10,
      titulo: 'El caso de estudio: problema, decisiones, riesgos y resultados',
      pregunta: '¿Cómo se cuenta un proyecto para que se entienda en dos minutos?',
      problema: 'Tienes mucho material del organigrama: el caso de negocio, el piloto, la ficha del DPD. Pero nadie va a leer veinte páginas.',
      idea: [
        'Un <strong>caso de estudio</strong> cuenta un proyecto en cinco partes: el <strong>problema</strong> (qué pasaba y cuánto costaba), las <strong>decisiones de arquitectura</strong> (cada una con su alternativa descartada), los <strong>riesgos</strong> y cómo se controlaron, los <strong>resultados</strong> medidos y <strong>lo que aprendiste</strong> o harías distinto.',
        'Dos páginas como mucho, con un título que diga el resultado, no la herramienta. La parte de lo aprendido es la más honesta y la que más confianza genera: demuestra que sabes ver tus propios errores.',
      ],
      porDentro: [
        'El mismo caso sirve en tres versiones: la <strong>interna</strong>, con cifras reales, para tu evaluación; la <strong>pública</strong>, sin nada de la empresa, para tu portafolio; y la <strong>de cliente</strong>, como propuesta, si algún día vendes el proyecto (lección 08.3).',
        'Cada entregable de este máster es un trozo de caso de estudio: la ficha de evaluación (07.1), el modelo de amenazas (07.3), el caso de negocio (08.3). Juntarlos es casi todo el trabajo.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El caso de estudio del organigrama (versión interna)',
        situacion: 'Para la evaluación anual. Cifras ficticias del módulo.',
        decisiones: [
          ['¿Título?', 'El resultado: «El organigrama de dirección, de 12 a 2,5 horas al mes y sin errores».'],
          ['¿Qué decisiones cuento?', 'Flujo con revisión humana en lugar de agente autónomo; comprobación automática contra la exportación en lugar de revisión a ojo; licencias existentes en lugar de la API.'],
          ['¿Qué aprendí?', 'Que medir tres meses antes cambió la conversación con el comité, y que el procedimiento escrito debí hacerlo antes del piloto.'],
        ],
        resultado: { nombre: 'Caso de estudio · organigrama mensual (versión interna, cifras ficticias)',
          texto: '# El organigrama de dirección, de 12 a 2,5 horas al mes y sin errores\n## Problema\n12 h/mes (media de 3 meses medidos) y 3 errores en el trimestre, que llegaban a dirección.\n## Decisiones de arquitectura\n- Flujo con revisión humana · descartado: agente autónomo · porque el error llega a dirección\n- Comprobación automática de cada dependencia · descartado: revisión a ojo · porque es repetible\n- Licencias existentes · descartado: API · porque el volumen no lo justificaba\n## Riesgos y cómo se controlaron\nDatos personales internos: mismos permisos que hoy; dependencia de una persona: procedimiento escrito.\n## Resultados\nPiloto: 2,5 h/mes y 0 errores; ahorro neto 8,5 h/mes; desarrollo recuperado en ~2 meses.\n## Qué aprendí\nMedir antes cambió la conversación. El procedimiento escrito, antes del piloto la próxima vez.' },
        clave: 'el título dice el resultado, cada decisión lleva su alternativa descartada y lo aprendido es honesto.' },
      dilo: {
        termino: 'Caso de estudio', en: 'case study',
        define: 'Relato breve y estructurado de un proyecto: problema, decisiones con sus alternativas, riesgos, resultados medidos y aprendizajes.',
        equipo: 'En dos páginas: qué pasaba, qué decidimos, qué controlamos y qué salió.',
        tecnico: 'Write-up con decisiones de arquitectura y trade-offs, controles de riesgo y métricas de antes y después.',
        direccion: 'Un proyecto contado en dos minutos, con cifras y lo que haríamos distinto.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena las partes del caso de estudio.',
          pasos: [
            ['Problema, con cifras', 'qué pasaba y cuánto costaba.'],
            ['Decisiones de arquitectura', 'cada una con su alternativa descartada.'],
            ['Riesgos y control', 'datos, seguridad, regulación, errores.'],
            ['Resultados medidos', 'antes y después, y cómo se midió.'],
            ['Qué aprendí', 'lo que haría distinto.'],
          ] },
      ],
      llevate: 'Problema, decisiones con alternativa, riesgos, resultados y aprendizajes. Dos páginas, con un título que diga el resultado.',
    },
    {
      id: 's3', corto: 'Visible y plan', minutos: 8,
      recuerda: { h: 'datos',
        p: "Quieres publicar tu caso en un portafolio abierto. Según 02.6, ¿qué datos de tu empresa pueden ir?",
        r: "Ninguno: solo lo necesario, y para un portafolio público nada de la empresa hace falta. Ni datos, ni capturas, ni nombres de sistemas internos, ni marca." },
      titulo: 'Hacerlo visible, sin exponer nada, y el plan del año',
      pregunta: '¿Qué se enseña dentro, qué fuera y qué viene después?',
      problema: 'Quieres que el trabajo se vea dentro de la empresa y también fuera, en tu perfil. Y no tienes claro qué toca el año que viene.',
      idea: [
        'Dentro de la empresa, el trabajo se hace visible <strong>presentándolo</strong>: un caso en una reunión de área, una sesión de formación para otro equipo. Fuera, con un <strong>portafolio público</strong> que no lleva nada de la empresa: ni datos, ni capturas, ni nombres de sistemas internos, ni marca. Para lo público, proyectos propios (como esta academia) y datos ficticios.',
        'Y un <strong>plan de doce meses</strong> con pruebas, no con deseos: tres proyectos, una presentación interna, una formación y, si te interesa, una certificación. Revisado cada trimestre. Lo que no está en un plan con fecha, se queda en intención.',
      ],
      porDentro: [
        'Este máster organiza el temario en cinco dominios de certificación (D1-D5) según guías de preparación. Antes de presentarte a cualquier certificación, contrasta temario, formato y requisitos con la guía oficial, porque pueden cambiar.',
        'Tu proyecto final (módulo 12) es tu caso insignia: diseñar, construir, medir y documentar un sistema completo para un problema real, con datos ficticios. Es la pieza principal del portafolio.',
      ],
      dilo: {
        termino: 'Portafolio', en: 'portfolio',
        define: 'Conjunto de pruebas de tu trabajo y tu criterio (casos, resultados, decisiones) que puedes enseñar según el público, sin exponer nada confidencial.',
        equipo: 'Dentro contamos los casos con cifras; fuera, solo proyectos propios y datos ficticios.',
        tecnico: 'Portafolio público con proyectos propios y datos sintéticos; casos internos solo en canales internos.',
        direccion: 'Hacemos visible el trabajo del área sin exponer ningún dato de la empresa.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Puede ir en un portafolio público?',
          cajas: ['Sí', 'No'],
          items: [
            ['El caso de estudio de esta academia, con datos ficticios', 0, 'Proyecto propio.'],
            ['Una captura del cuadro de mando de tu empresa', 1, 'Datos y marca de la empresa.'],
            ['El método del caso de negocio, con cifras inventadas', 0, 'Sin nada de la empresa.'],
            ['El nombre del sistema interno de RR. HH. y su configuración', 1, 'Detalle interno y de seguridad.'],
          ] },
      ],
      llevate: 'Dentro, presentar y formar; fuera, un portafolio sin nada de la empresa. Y un plan de doce meses con fechas, revisado cada trimestre.',
    },
  ],

  taller: {
    intro: 'Primero, convierte un párrafo de evaluación en pruebas. Después, tu caso de estudio.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este párrafo para tu evaluación anual.',
        original: 'Este año he aprendido mucho de IA y he ayudado al equipo con varias herramientas.',
        modelo: 'Este año he llevado la cartera de IA del área:\n- Organigrama de dirección: de 12 a 2,5 h/mes, 0 errores, validado con el DPD.\n- Adopción en administración de personal: 9 de 12 personas lo usan cada semana a las 8 semanas.\n- Clasificación de 5 propuestas según el AI Act; una descartada por prohibida.\nDecisión clave: flujo con revisión humana en lugar de agente autónomo, porque el error llegaba a dirección.\nPara el año que viene: [proyecto] y [formación a otro equipo].',
        mira: [
          'Resultados medidos.',
          'Decisiones con su porqué.',
          'Adopción, no solo construcción.',
          'Siguiente paso concreto.',
        ] },
    ],
  },

  practica: [
    ['Tu frase de evaluación', 'Reescribe tu experiencia con IA en una frase con resultado y criterio.', 10],
    ['Caso de estudio', 'Escribe el caso de estudio de esta academia o de un proyecto tuyo con la plantilla (dos páginas).', 25],
    ['Plan de 12 meses', 'Tres proyectos, una presentación interna y una formación, con fecha.', 10],
  ],
  entregable: {
    titulo: 'Tu caso de estudio insignia',
    enunciado: 'Elige tu proyecto más completo (esta academia, el proyecto del máster o uno de tu trabajo) y escribe su caso de estudio con la plantilla. Si es de tu empresa, haz también la versión pública sin nada de ella. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El caso de estudio en dos páginas como mucho.',
      'Al menos tres decisiones con su alternativa descartada.',
      'Si es de tu empresa, qué cambia en la versión pública.',
    ],
    rubrica: [
      ['Problema y resultado', 'Sin cifras.', 'Cifras de antes y después, con cómo se midieron.', 'Y el título dice el resultado, no la herramienta.'],
      ['Decisiones', 'Lista de lo que se hizo.', 'Decisiones con su alternativa descartada y su porqué.', 'Y al menos una es una renuncia (algo que decidiste no hacer).'],
      ['Riesgos', 'No aparecen.', 'Riesgos con su control.', 'Y quién los validó (DPD, TI, Legal).'],
      ['Confidencialidad', 'Datos o capturas de la empresa en lo público.', 'Versión pública sin nada de la empresa.', 'Y con datos ficticios que mantienen el realismo.'],
    ],
    revisar: 'Actúa como responsable de contratación de un equipo de IA que lee cien perfiles a la semana. Evalúa mi caso de estudio con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<caso>\n[pega aquí tu caso de estudio]\n</caso>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pregunta me harías en una entrevista a partir de este caso.',
  },

  errores: [
    ['Listar herramientas.', 'Contar decisiones y resultados.'],
    ['Datos de la empresa en lo público.', 'Proyectos propios y datos ficticios.'],
    ['Esperar a «saber suficiente».', 'Documentar desde ya con la bitácora.'],
    ['Trabajo invisible.', 'Presentarlo y formar a otros.'],
  ],
  esencial: {
    resumen: [
      'El criterio se demuestra con pruebas: decisiones, alternativas, riesgos y resultados.',
      'Caso de estudio: problema, decisiones, riesgos, resultados y aprendizajes, en dos páginas.',
      'La bitácora y los entregables del máster son tu material.',
      'Nada de la empresa en lo público; plan de doce meses con fechas.',
    ],
    tabla: { titulo: 'Si quieres…', cab: ['Si quieres…', 'Prepara'], filas: [
      ['Crecer en tu empresa actual', 'Caso de estudio interno con cifras y la adopción del equipo.'],
      ['Cambiar de empresa', 'Portafolio público sin datos de tu empresa (proyectos propios).'],
      ['Vender proyectos a clientes', 'Caso de negocio + caso de estudio como propuesta.'],
      ['Acreditar conocimientos', 'Certificación, contrastando el temario con la guía oficial.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Caso de estudio de arquitecto', uso: 'Para evaluaciones, entrevistas o clientes.',
        texto: '# [Título: el resultado, no la herramienta]\n## Problema\n[Qué pasaba, cuánto costaba, a quién afectaba]\n## Decisiones de arquitectura\n- [Decisión] · alternativa descartada: [cuál] · porque [motivo]\n- [Decisión] · …\n## Riesgos y cómo se controlaron\n[Datos personales, seguridad, regulación, errores · quién lo validó]\n## Resultados\n[Cifras antes/después, cómo se midieron]\n## Qué aprendí y qué haría distinto\n[2-3 puntos honestos]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Plan de 12 meses', uso: 'Revisar cada trimestre.',
        texto: 'Meta: [referente de IA en tu área / otro]\nT1: [proyecto] · [presentación interna]\nT2: [proyecto] · [formación a otro equipo]\nT3: [certificación, si te interesa] · [caso de estudio público]\nT4: [proyecto grande] · [conversación de carrera con tu responsable, con pruebas]' },
    ],
  },
  repaso: [
    ['¿Qué distingue a un arquitecto de IA?', 'Su criterio: decisiones fundadas, medición y control de riesgos.'],
    ['¿Qué partes tiene un caso de estudio?', 'Problema, decisiones con alternativas descartadas, riesgos, resultados y aprendizajes.'],
    ['¿Qué nunca va en un portafolio público?', 'Datos, capturas, sistemas o marca de tu empresa.'],
    ['¿Qué hace que un plan de carrera funcione?', 'Que tenga proyectos con fecha y se revise cada trimestre.'],
  ],
  masAlla: [
    ['La certificación', 'Este máster organiza el temario en cinco dominios de certificación (D1-D5) según guías de preparación. Antes de presentarte, contrasta temario, formato y requisitos con la guía oficial, porque pueden cambiar.'],
    ['Por familias de puesto', 'La sección «Mi rol objetivo» del campus te dice qué competencias pesan más en el rol que buscas: úsala para elegir qué caso de estudio pones primero.'],
  ],
  glosario: [
    ['Portafolio', 'Conjunto de pruebas de tu trabajo y tu criterio.'],
    ['Caso de estudio', 'Relato estructurado de un proyecto: problema, decisiones, riesgos y resultados.'],
    ['Prueba de criterio', 'Decisión documentada con su alternativa y su resultado.'],
  ],
  fuentes: [
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
  ],
};
