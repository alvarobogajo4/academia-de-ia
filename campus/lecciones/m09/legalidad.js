// Lección 09.6 · Qué está permitido al automatizar en RR. HH. — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: tras el éxito de los certificados, llegan cuatro ideas nuevas de automatización (ficticias).
// Fuentes: Estatuto de los Trabajadores (arts. 20.3, 20 bis y 64.4.d), LOPDGDD (arts. 87-91) y RGPD (art. 32), en el BOE y
// EUR-Lex (verificadas el 2026-11-25). No es asesoramiento jurídico.
window.LECCIONES_V5['09-06'] = {
  id: '09-06', modulo: '09', orden: 6, formato: 7,
  titulo: 'Qué está permitido al automatizar en RR. HH.',
  subtitulo: 'Algoritmos y comité de empresa, control de la actividad, derechos digitales y seguridad: las preguntas antes de activar',
  minutos: 26, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Conocer el deber de información sobre algoritmos', 'El comité de empresa tiene derecho a conocer cómo funcionan los que afectan al trabajo.'],
    ['Distinguir automatizar de vigilar', 'Control de la actividad con dignidad y derechos digitales de los trabajadores.'],
    ['Saber a quién preguntar', 'TI, DPD, asesoría jurídica y representación de los trabajadores.'],
  ],

  apertura: {
    encargo: [
      'El flujo de los <strong>certificados</strong> funciona y dirección quiere más. Te llegan cuatro ideas: clasificar las consultas del buzón de RR. HH.; un flujo que <strong>puntúe a los candidatos</strong> y descarte a los de menor nota; un informe de <strong>«productividad» por empleado</strong> a partir de su actividad en el correo; y una herramienta que detecte el <strong>estado de ánimo</strong> de la plantilla en las reuniones.',
      'Técnicamente, las cuatro se pueden hacer con lo que ya sabes. La pregunta es otra.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cuál se puede empezar a construir mañana sin más consultas?',
        o: [
          ['Las cuatro: son técnicamente sencillas', false, 'Tres de ellas observan o deciden sobre personas: exigen información, garantías o directamente no se pueden hacer.'],
          ['Solo la clasificación del buzón, con datos mínimos y aprobación humana', true, 'Es administrativa. Las demás piden consulta previa o están prohibidas. Sesiones 1 a 3.'],
          ['La de candidatos, porque ahorra mucho tiempo', false, 'Afecta al acceso al empleo: comité de empresa, AI Act y protección de datos antes.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Algoritmos', minutos: 9,
      titulo: 'Algoritmos que afectan al trabajo',
      pregunta: '¿Cuándo una automatización deja de ser solo un proyecto técnico?',
      problema: 'El flujo que puntúa candidatos «solo ayuda a ordenar». Pero quien queda abajo no pasa a la entrevista.',
      idea: [
        'En España, el <strong>artículo 64.4.d del Estatuto de los Trabajadores</strong> reconoce al comité de empresa el derecho a ser informado de los <strong>parámetros, reglas e instrucciones</strong> en que se basan los algoritmos o sistemas de IA que afectan a decisiones sobre condiciones de trabajo, acceso y mantenimiento del empleo, incluida la elaboración de perfiles.',
        'Si tu automatización influye en algo de eso (priorizar candidatos, asignar turnos, evaluar), no es solo un proyecto técnico: hay que <strong>documentar los parámetros</strong>, informar a la representación de los trabajadores, coordinarse con el DPD y revisar el AI Act (lección 08.2). Y una persona decide; el sistema sugiere.',
      ],
      porDentro: [
        'Documentar los parámetros no es un trámite: es describir qué criterios aplica el sistema y con qué peso. Si no sabes explicarlo, tampoco sabrás defenderlo ante el comité, ante un candidato o ante una inspección.',
        'Los convenios colectivos pueden añadir garantías propias. Por eso, además de la ley, se mira el convenio y la política interna de tu empresa.',
      ],
      dilo: {
        termino: 'Transparencia algorítmica', en: 'algorithmic transparency',
        define: 'Obligación o práctica de explicar qué datos, reglas y criterios usa un sistema automatizado que influye en decisiones sobre personas, a quien tiene derecho a conocerlos.',
        equipo: 'Si el sistema influye en decisiones sobre personas, documentamos sus criterios e informamos al comité.',
        tecnico: 'Ficha de parámetros del modelo (entradas, reglas, pesos, papel humano) para el art. 64.4.d ET y la DPIA.',
        direccion: 'Cualquier algoritmo que afecte a la plantilla se puede explicar y está comunicado a su representación.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Exige informar al comité por el art. 64.4.d?',
          cajas: ['Sí', 'No'],
          items: [
            ['Puntuar candidatos para decidir quién pasa a entrevista', 0, 'Acceso al empleo.'],
            ['Clasificar las consultas del buzón por tema', 1, 'Administrativo: no decide sobre personas.'],
            ['Sugerir la asignación de turnos', 0, 'Condiciones de trabajo.'],
            ['Rellenar certificados con aprobación humana', 1, 'Trámite administrativo.'],
          ] },
      ],
      llevate: 'Si influye en condiciones de trabajo o en el acceso al empleo: parámetros documentados, comité informado, DPD y AI Act. La persona decide.',
    },
    {
      id: 's2', corto: 'Vigilar', minutos: 8,
      recuerda: { h: 'datos',
        p: "Te piden un informe de «productividad» por persona a partir de su correo. Según 02.6, ¿qué límite recuerdas?",
        r: "La pregunta decide los datos y, sobre personas concretas, decide una persona. Inferir emociones en el trabajo está prohibido; aquí verás qué más pide consulta previa." },
      titulo: 'Automatizar no es vigilar',
      pregunta: '¿Dónde está el límite entre medir y vigilar?',
      problema: 'El informe de «productividad» por empleado a partir del correo parece un simple informe más.',
      idea: [
        'El empresario puede controlar el cumplimiento laboral <strong>respetando la dignidad</strong> (art. 20.3 del Estatuto). Y los trabajadores tienen derechos digitales: <strong>intimidad</strong> en los dispositivos que les da la empresa, <strong>desconexión digital</strong>, y límites a la <strong>videovigilancia</strong> y la <strong>geolocalización</strong> (LOPDGDD, arts. 87 a 91, y art. 20 bis del Estatuto).',
        'Un informe por persona a partir de su actividad en el correo es <strong>observar a personas</strong>: antes, asesoría jurídica y DPD, información previa y límites. Si lo que se quiere saber es la carga de trabajo, se mide de forma <strong>agregada por equipo</strong>, no persona a persona.',
      ],
      visual: { tipo: 'tabla', titulo: 'Semáforo orientativo (no es asesoramiento jurídico)', ancho: 660, cab: ['Automatización', 'Color', 'Por qué'], filas: [
        ['Clasificar consultas del buzón con aprobación', 'Verde', 'Administrativa, datos mínimos y aprobación humana'],
        ['Priorizar candidatos o sugerir turnos', 'Ámbar', 'Acceso al empleo o condiciones: comité, AI Act y DPD'],
        ['Medir la actividad de cada empleado con su correo', 'Rojo', 'Control con límites de dignidad e intimidad: asesoría jurídica antes'],
        ['Inferir emociones de empleados', 'Prohibido', 'Práctica prohibida por el AI Act (lección 08.2)'],
      ] },
      porDentro: [
        'La diferencia entre medir procesos y vigilar personas es también práctica: los indicadores agregados por equipo responden casi siempre a la pregunta de negocio (¿hay sobrecarga?) sin entrar en la intimidad de nadie.',
        'Una automatización que envía avisos fuera de horario tiene que respetar la política de desconexión digital de la empresa, que se elabora con audiencia de la representación de los trabajadores.',
      ],
      dilo: {
        termino: 'Proporcionalidad', en: 'proportionality',
        define: 'Principio por el que una medida que afecta a derechos (como la intimidad) solo es aceptable si es necesaria para un fin legítimo y no hay una forma menos invasiva de conseguirlo.',
        equipo: 'Medimos la carga del equipo, no lo que hace cada persona con su correo.',
        tecnico: 'Indicadores agregados por equipo en lugar de monitorización individual; evaluación de necesidad y proporcionalidad con el DPD.',
        direccion: 'Obtenemos la información de negocio sin vigilar a nadie.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Dirección quiere saber si un equipo está sobrecargado. ¿Qué propones?',
          o: [
            ['Un informe por empleado de su actividad en el correo', false, 'Es observar a personas: exige asesoría y límites, y hay alternativas menos invasivas.'],
            ['Indicadores agregados del equipo (volumen de trabajo, plazos, horas extra registradas)', true, 'Responde a la pregunta sin vigilar a nadie.'],
            ['Analizar el tono de los correos de cada persona', false, 'Inferir estados de las personas en el trabajo choca con el AI Act y con su intimidad.'],
          ] },
      ],
      llevate: 'Tramitar es verde; observar o decidir sobre personas pide consulta previa; inferir emociones, prohibido. Mide equipos, no vigiles personas.',
    },
    {
      id: 's3', corto: 'A quién', minutos: 9,
      titulo: 'A quién preguntar y qué llevar',
      pregunta: '¿Qué hago antes de activar una automatización que no es verde?',
      problema: 'Dirección insiste en la de candidatos. No te toca decir que no, pero sí saber qué hay que hacer antes y a quién llevarlo.',
      idea: [
        'Cada tema tiene su interlocutor: <strong>TI</strong> para herramientas y conectores, el <strong>DPD</strong> para los datos personales (y la evaluación de impacto si hace falta), la <strong>representación de los trabajadores</strong> para los algoritmos que afectan al trabajo y la <strong>asesoría jurídica</strong> para las dudas legales. Y el RGPD exige además <strong>seguridad adecuada al riesgo</strong> (art. 32).',
        'Tu papel como experto en automatización no es ser abogado: es <strong>detectar a tiempo</strong> cuándo hay que preguntar y llegar con los deberes hechos. Para eso, una <strong>ficha de parámetros</strong>: qué decide, qué datos usa, qué reglas aplica, qué hace la IA y qué la persona.',
      ],
      porDentro: [
        'Llegar con la ficha hecha acelera todo: el DPD, el comité y la asesoría pueden opinar sobre algo concreto en lugar de sobre una idea. Y te protege: queda escrito qué se diseñó y por qué.',
        'Esta lección no es asesoramiento jurídico: los convenios pueden añadir garantías (art. 91 de la LOPDGDD) y cada empresa tiene sus políticas. Ante la duda, se pregunta.',
      ],
      dilo: {
        termino: 'Evaluación de impacto en protección de datos', en: 'data protection impact assessment (DPIA)',
        define: 'Análisis previo, exigido por el RGPD cuando un tratamiento puede suponer un alto riesgo para las personas, de sus riesgos y de las medidas para reducirlos.',
        equipo: 'Si la automatización trata datos de personas con riesgo, el DPD lo evalúa antes de activarla.',
        tecnico: 'DPIA con el DPD, ficha de parámetros y medidas de seguridad del art. 32 RGPD antes de producción.',
        direccion: 'Antes de activar algo que afecta a la plantilla, evaluamos sus riesgos con quien corresponde.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿A quién llevas cada pregunta?',
          cajas: ['TI', 'DPD', 'Representación de los trabajadores', 'Asesoría jurídica'],
          items: [
            ['¿Puedo usar este conector en el flujo?', 0, 'Herramientas y conectores.'],
            ['¿Necesita evaluación de impacto el flujo de candidatos?', 1, 'Datos personales con riesgo.'],
            ['¿Qué parámetros del sistema de candidatos hay que comunicar?', 2, 'Algoritmos que afectan al empleo (art. 64.4.d).'],
            ['¿Es legal el informe de actividad por empleado?', 3, 'Duda legal sobre control de la actividad.'],
          ] },
      ],
      llevate: 'TI, DPD, representación de los trabajadores y asesoría jurídica, cada uno con lo suyo. Tú llegas a tiempo y con la ficha de parámetros hecha.',
    },
  ],

  taller: {
    intro: 'Primero, una propuesta arriesgada para reconducir. Después, el semáforo de tus ideas.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta propuesta a dirección.',
        original: 'Montamos un flujo que puntúe a los candidatos con IA y descarte automáticamente al 50 % con peor nota.',
        modelo: 'Propuesta: la IA ordena las candidaturas según criterios del puesto como sugerencia; ningún descarte es automático: el reclutador revisa y decide.\nAntes de activarlo: ficha de parámetros (datos de entrada, criterios y pesos, papel de la IA y de la persona); información a la representación de los trabajadores (art. 64.4.d ET); evaluación de impacto con el DPD; revisión del AI Act (selección de personal).\nPrueba previa con candidaturas ficticias para comprobar sesgos.\nMientras tanto, empezamos por la clasificación del buzón (verde).',
        mira: [
          'Sin descartes automáticos: la persona decide.',
          'Ficha de parámetros y comité informado.',
          'DPD y AI Act antes de activar.',
          'Una alternativa verde para no parar.',
        ] },
    ],
  },

  practica: [
    ['Semáforo de tus ideas', 'Clasifica cinco automatizaciones que te gustaría hacer en verde, ámbar, rojo o prohibido.', 10],
    ['Ficha de parámetros', 'Para una automatización ámbar, rellena la ficha de parámetros con la plantilla.', 10],
  ],
  entregable: {
    titulo: 'El semáforo y la ficha de parámetros de tus ideas',
    enunciado: 'Clasifica cinco automatizaciones que se podrían hacer en tu trabajo con el semáforo de la lección y, para una ámbar, prepara la ficha de parámetros y la lista de a quién consultar. Datos ficticios. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio. Recuerda: no es asesoramiento jurídico.',
    entrega: [
      'Las cinco ideas con su color y el porqué.',
      'La ficha de parámetros de la ámbar: decisión, datos, reglas, papel de la IA y de la persona.',
      'A quién consultarías y qué le llevarías.',
    ],
    rubrica: [
      ['Semáforo', 'Todo verde por defecto.', 'Distingue tramitar, decidir, observar y lo prohibido.', 'Y propone una alternativa menos invasiva para cada roja.'],
      ['Parámetros', 'Sin documentar.', 'Ficha con datos, reglas y papel de la persona.', 'Y explicable a alguien ajeno al proyecto en cinco minutos.'],
      ['Consulta', 'Nadie o «lo vemos después».', 'TI, DPD, comité y asesoría según el tema.', 'Y en el orden adecuado, antes de construir.'],
    ],
    revisar: 'Actúa como responsable de relaciones laborales y protección de datos de una empresa española que revisa propuestas de automatización en RR. HH. (sin dar asesoramiento jurídico). Evalúa mi trabajo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<propuestas>\n[pega aquí el semáforo, la ficha de parámetros y las consultas]\n</propuestas>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué idea habría clasificado de otro color y por qué.',
  },

  errores: [
    ['Tratar como técnica una automatización que decide sobre personas.', 'Información y consulta previas.'],
    ['Medir personas en lugar de procesos.', 'Indicadores agregados por equipo.'],
    ['No documentar los parámetros.', 'Ficha de parámetros del algoritmo.'],
    ['Ignorar la política interna y el convenio.', 'Leerlos antes de diseñar.'],
  ],
  esencial: {
    resumen: [
      'Art. 64.4.d ET: el comité tiene derecho a conocer los parámetros de algoritmos que afectan al trabajo.',
      'Art. 20.3 ET: control con respeto a la dignidad; derechos digitales en la LOPDGDD (arts. 87-91) y art. 20 bis ET.',
      'Art. 32 RGPD: seguridad adecuada al riesgo.',
      'Tramitar: verde. Decidir u observar personas: consulta previa. Inferir emociones: prohibido.',
    ],
    tabla: { titulo: 'Si la automatización…', cab: ['Si la automatización…', 'Antes de activarla'], filas: [
      ['Solo tramita (registrar, avisar, redactar)', 'Datos mínimos, aprobación y política interna.'],
      ['Influye en selección, turnos, evaluación o despidos', 'Comité (art. 64.4.d), DPD, AI Act y asesoría jurídica.'],
      ['Observa la actividad de empleados', 'Asesoría jurídica y DPD; información previa y límites.'],
      ['Usa datos de salud u otros especialmente protegidos', 'DPD antes de nada.'],
      ['Infiere emociones', 'No: práctica prohibida.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de parámetros de un algoritmo', uso: 'Para automatizaciones que influyen en decisiones sobre personas.',
        texto: 'Sistema: [nombre] · Responsable: [persona]\nDecisión en la que influye: [selección / turnos / evaluación / otra]\nDatos de entrada: [campos]\nReglas e instrucciones: [qué criterios aplica y con qué peso]\nPapel de la IA: [sugiere / prioriza / redacta]\nPapel de la persona: [quién decide y cómo puede corregir]\nInformación a la representación de los trabajadores: [fecha y forma]\nDPD / evaluación de impacto: [estado]' },
    ],
  },
  repaso: [
    ['¿Qué reconoce el artículo 64.4.d del Estatuto de los Trabajadores?', 'El derecho del comité de empresa a ser informado de los parámetros, reglas e instrucciones de los algoritmos o IA que afectan a decisiones sobre condiciones de trabajo y empleo, incluida la elaboración de perfiles.'],
    ['¿Qué automatizaciones suelen ser «verdes»?', 'Las administrativas: registrar, avisar o redactar borradores con datos mínimos y aprobación humana.'],
    ['¿Cómo respondes a «queremos saber si un equipo está sobrecargado»?', 'Con indicadores agregados del equipo, sin vigilar a cada persona.'],
    ['¿Qué exige el artículo 32 del RGPD?', 'Medidas técnicas y organizativas de seguridad adecuadas al riesgo.'],
  ],
  masAlla: [
    ['Videovigilancia y geolocalización', 'La LOPDGDD permite usarlas para el control laboral con información previa y expresa, y prohíbe grabar en zonas de descanso (vestuarios, aseos, comedores).'],
    ['Desconexión digital', 'La empresa debe tener una política interna de desconexión, previa audiencia de la representación de los trabajadores. Una automatización que envía avisos fuera de horario debe respetarla.'],
  ],
  glosario: [
    ['Comité de empresa', 'Órgano de representación de los trabajadores en la empresa.'],
    ['Elaboración de perfiles', 'Evaluar aspectos de una persona mediante tratamiento automatizado.'],
    ['Desconexión digital', 'Derecho a no atender comunicaciones de trabajo fuera de la jornada.'],
    ['Proporcionalidad', 'Usar la medida menos invasiva que cumpla el fin legítimo.'],
  ],
  fuentes: [
    ['Estatuto de los Trabajadores (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430'],
    ['LOPDGDD · Ley Orgánica 3/2018 (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673'],
    ['RGPD · Reglamento (UE) 2016/679', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'],
  ],
};
