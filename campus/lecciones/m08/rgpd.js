// Lección 08.1 · RGPD y datos de personas — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: la cartera de propuestas de IA de RR. HH. que llega al referente de IA (datos ficticios).
// Fuentes: RGPD (BOE) y notas de prensa de la AEPD de 23-9-2026 (IA en currículums) y 21-7-2026 (exactitud y minimización). Verificadas el 2026-12-02.
// No es asesoramiento jurídico: la lección enseña a hacer las preguntas correctas y a llevarlas al DPD.
window.LECCIONES_V5['08-01'] = {
  id: '08-01', modulo: '08', orden: 1, formato: 7,
  titulo: 'RGPD y datos de personas',
  subtitulo: 'Lo que un referente de IA en RR. HH. tiene que saber antes de tocar datos de empleados y candidatos',
  minutos: 27, minPractica: 40, dominios: ['D5'],
  aprender: [
    ['Aplicar los principios del RGPD', 'Finalidad, minimización, exactitud, conservación y seguridad, con datos seudonimizados que siguen siendo personales.'],
    ['Reconocer las decisiones sobre personas', 'El artículo 22 y lo que la AEPD entiende por intervención humana efectiva.'],
    ['Llegar al DPD a tiempo', 'Cuándo hace falta una evaluación de impacto y qué llevar preparado.'],
  ],

  apertura: {
    encargo: [
      'Como referente de IA del área, este año te llegan varias propuestas: un estudio de absentismo con IA, un cribado de candidaturas, un asistente de consultas, el organigrama automático… Cada lección del módulo resuelve una. Empiezas por la primera: Personas quiere <strong>analizar con Claude el absentismo por área</strong> y te pasa la exportación del sistema de RR. HH. con nombre, DNI, salario, diagnóstico de cada baja y fecha de nacimiento.',
      'Antes de empezar, el delegado de protección de datos (DPD) te pide una <strong>ficha de protección de datos</strong> del proyecto. Esta lección no es asesoramiento jurídico: te enseña a hacer las preguntas correctas y a llegar al DPD con ellas preparadas.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Si sustituyes nombres y DNI por códigos y guardas la correspondencia aparte, ¿los datos dejan de ser personales?',
        o: [
          ['Sí: ya son anónimos', false, 'Con la tabla de correspondencia se puede volver a identificar a cada persona.'],
          ['No: son seudonimizados y siguen siendo datos personales', true, 'Seudonimizar reduce el riesgo, pero no saca los datos del RGPD. Sesión 1.'],
          ['Depende de la herramienta de IA', false, 'Depende de si se puede identificar a la persona, no de la herramienta.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Principios', minutos: 9,
      recuerda: { h: 'datos',
        p: "La exportación trae nombre, DNI, salario y diagnósticos. Según 02.6, ¿qué datos necesita la pregunta «dónde se concentra el absentismo»?",
        r: "Solo los que la pregunta necesita: área, tipo de ausencia y días, sobre una copia seudonimizada y agregada. Esta sesión pone nombre legal a ese hábito." },
      titulo: 'Los principios: para qué, con qué datos y cuánto tiempo',
      pregunta: '¿Qué reglas fija el RGPD para cualquier proyecto con datos de personas?',
      problema: 'La exportación trae columnas de sobra y nadie ha escrito para qué exactamente se van a usar ni cuánto tiempo se guardarán los resultados.',
      idea: [
        'Los datos de empleados y candidatos son datos personales, y el RGPD fija los <strong>principios</strong> para tratarlos: licitud, lealtad y transparencia; <strong>limitación de la finalidad</strong> (para qué, y nada más); <strong>minimización</strong> (solo los necesarios); exactitud; <strong>limitación del plazo de conservación</strong>; integridad y confidencialidad; y responsabilidad proactiva, que obliga a poder demostrar que se cumple.',
        'Una distinción que se confunde a menudo: los datos <strong>seudonimizados</strong> (identificadores sustituidos por códigos, con la correspondencia guardada aparte) <strong>siguen siendo datos personales</strong>. Solo los datos realmente anónimos quedan fuera del reglamento. Seudonimizar es una buena medida de seguridad, no una salida del RGPD.',
      ],
      visual: { tipo: 'tabla', titulo: 'Los principios en el estudio de absentismo', ancho: 640, cab: ['Principio', 'En este proyecto'], filas: [
        ['Finalidad', 'Ver dónde se concentra el absentismo por área, para decidir medidas de equipo'],
        ['Minimización', 'Código, área, antigüedad y días por tipo de ausencia; sin nombre, DNI, salario ni diagnóstico'],
        ['Conservación', 'La copia de trabajo se borra al cerrar el informe'],
        ['Seguridad', 'Herramienta aprobada, copia seudonimizada y resultados agregados'],
      ] },
      porDentro: [
        'Los datos de salud, como el diagnóstico de una baja, son una <strong>categoría especial</strong>: su tratamiento está prohibido salvo excepciones concretas. Si un proyecto los necesita, el DPD tiene que verlo antes de nada; en un estudio por áreas, simplemente sobran.',
        'Según una nota de la AEPD de julio de 2026, la <strong>exactitud</strong> se valora según la finalidad: no exige datos perfectos, sino adecuados para el objetivo, y pedir más de lo necesario puede chocar con la minimización. También dice que los resultados de la IA (inferencias, predicciones) no deben dar una imagen incorrecta o desproporcionada de las personas.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Enviar a Claude la exportación completa con nombre, DNI, salario y diagnósticos para estudiar el absentismo.',
         'Código seudonimizado, área, antigüedad y días de ausencia por tipo, sin diagnóstico, en una herramienta aprobada. El informe, agregado por área.',
         'la finalidad decide los datos, y lo seudonimizado se sigue tratando como dato personal.'],
      ] },
      dilo: {
        termino: 'Minimización de datos', en: 'data minimisation',
        define: 'Principio del RGPD por el que solo se tratan los datos personales adecuados, pertinentes y limitados a lo necesario para la finalidad.',
        equipo: 'Para ver el absentismo por área no hace falta saber quién es nadie.',
        tecnico: 'Dataset minimizado y seudonimizado por finalidad; categorías especiales excluidas; salida agregada.',
        direccion: 'El estudio responde a la pregunta sin exponer datos de salud ni identificar a ninguna persona.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué columnas necesita el estudio de absentismo por área?',
          cajas: ['Necesaria', 'Sobra'],
          items: [
            ['Área', 0, 'Es la pregunta.'],
            ['Días de ausencia por tipo', 0, 'Es lo que se mide.'],
            ['Diagnóstico de la baja', 1, 'Dato de salud: categoría especial y no aporta al análisis por área.'],
            ['DNI', 1, 'Identifica sin aportar nada.'],
            ['Código seudonimizado', 0, 'Permite contar personas sin identificarlas.'],
          ] },
      ],
      llevate: 'Finalidad escrita, datos mínimos y plazo de conservación. Seudonimizado sigue siendo dato personal; los de salud son categoría especial.',
    },
    {
      id: 's2', corto: 'Decisiones', minutos: 9,
      titulo: 'Cuando la IA decide, o casi, sobre personas',
      pregunta: '¿Qué cambia cuando el resultado afecta a una persona concreta?',
      problema: 'La segunda propuesta de la cartera es un cribado: una herramienta puntúa candidaturas y el reclutador entrevista a las diez primeras. «La decisión la toma una persona», dice quien la propone.',
      idea: [
        'El <strong>artículo 22</strong> del RGPD reconoce el derecho a no ser objeto de decisiones basadas <strong>únicamente</strong> en un tratamiento automatizado que produzcan efectos jurídicos o afecten de forma significativa a la persona. Quedarse fuera de una entrevista es un efecto significativo.',
        'La clave es qué significa «una persona decide». En septiembre de 2026 la AEPD lo recordó a una empresa que valoraba una IA para puntuar currículums: la <strong>intervención humana tiene que ser efectiva</strong>. Quien decide valora críticamente el resultado; no lo asume automáticamente. Si el reclutador solo mira a los diez primeros, en la práctica decide la máquina.',
      ],
      visual: { tipo: 'tabla', titulo: 'Garantías que recordó la AEPD (IA para analizar currículums, 2026)', ancho: 640, cab: ['Garantía', 'En la práctica'], filas: [
        ['Protección de datos desde el diseño', 'Medidas pensadas desde el inicio, según el riesgo'],
        ['Evaluación de impacto', 'Antes de tratar los datos, si puede haber alto riesgo'],
        ['Información clara', 'Las personas saben qué se hace y qué papel tiene la herramienta'],
        ['Intervención humana efectiva', 'Quien decide revisa con criterio, puede consultar a cualquiera y discrepar'],
      ] },
      porDentro: [
        'La nota de la AEPD era un <strong>apercibimiento</strong> previo, no una sanción: la herramienta aún no funcionaba. Es exactamente el momento en que conviene hacerse estas preguntas, antes de construir o de comprar.',
        'El artículo 22 tiene excepciones (necesidad para un contrato, autorización legal con garantías o consentimiento explícito), y decidir si aplican es una cuestión jurídica, no técnica. Tu papel es describir con precisión cómo funciona la herramienta y cuánto pesa la revisión humana.',
      ],
      dilo: {
        termino: 'Intervención humana efectiva', en: 'meaningful human review',
        define: 'Revisión en la que una persona con competencia y autoridad valora críticamente el resultado automático y puede apartarse de él, en lugar de limitarse a confirmarlo.',
        equipo: 'La puntuación es una ayuda: quien selecciona revisa con su criterio y puede mirar a cualquiera.',
        tecnico: 'Human-in-the-loop con capacidad real de override, registro de discrepancias y acceso a todas las candidaturas, no solo al top-N.',
        direccion: 'Ninguna persona queda fuera por una puntuación sin que alguien lo haya valorado de verdad.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'La herramienta puntúa candidaturas. ¿Cuál de estos diseños tiene intervención humana efectiva?',
          o: [
            ['El reclutador entrevista a las diez primeras y firma la lista', false, 'Solo confirma: en la práctica decide la máquina.'],
            ['El reclutador revisa los criterios, puede consultar cualquier candidatura y decide con su juicio; las discrepancias se registran', true, 'Valoración crítica real, con capacidad de apartarse del resultado.'],
            ['La herramienta descarta automáticamente por debajo de 50 puntos', false, 'Decisión solo automatizada con efecto significativo.'],
          ] },
      ],
      llevate: 'Si el resultado afecta de forma significativa a una persona, la intervención humana tiene que ser efectiva: valorar con criterio, no firmar.',
    },
    {
      id: 's3', corto: 'Impacto y DPD', minutos: 9,
      titulo: 'Evaluación de impacto, y el DPD antes de empezar',
      pregunta: '¿Cuándo hace falta una evaluación de impacto y qué llevo al DPD?',
      problema: 'Tienes la ficha del estudio de absentismo casi hecha. El cribado de candidaturas, en cambio, te genera dudas que no puedes resolver tú.',
      idea: [
        'El <strong>artículo 35</strong> pide una <strong>evaluación de impacto</strong> (EIPD) antes de empezar cuando un tratamiento puede suponer un alto riesgo para los derechos de las personas, sobre todo con tecnologías nuevas o con evaluación sistemática de personas. Un cribado con IA encaja de lleno; un informe agregado de absentismo, mucho menos.',
        'Tu papel no es decidir la base jurídica ni si hace falta la EIPD: es <strong>llegar al DPD antes de empezar</strong>, con una ficha que describa con precisión la finalidad, los datos, la herramienta, si decide sobre personas y cuánto tiempo se guarda todo. Con eso el DPD puede decidir en una reunión, no en tres.',
      ],
      porDentro: [
        'El RGPD permite normas específicas en el ámbito laboral (artículo 88), y la legislación española, los convenios y las normas internas pueden añadir reglas. Por eso cada proyecto con datos de personas pasa por el DPD: la ficha no sustituye su criterio, lo hace más rápido.',
        'Un mismo proyecto puede necesitar a la vez la EIPD del RGPD y cumplir el AI Act (lección 08.2). Se trabajan juntos, con el DPD y la asesoría jurídica.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'La ficha de protección de datos del estudio de absentismo',
        situacion: 'El DPD la pide antes de empezar. Una página, sin datos reales, con lo que necesita para decidir.',
        decisiones: [
          ['¿Para qué?', 'Ver dónde se concentra el absentismo por área para decidir medidas de equipo. No para valorar a nadie.'],
          ['¿Con qué datos?', 'Código seudonimizado, área, antigüedad y días por tipo de ausencia. Fuera: nombre, DNI, salario, diagnóstico y fecha de nacimiento.'],
          ['¿Decide sobre personas?', 'No: el resultado es agregado por área y ningún grupo baja de 5 personas.'],
          ['¿Qué no sé yo?', 'La base jurídica y si hace falta EIPD: van como preguntas, no como respuestas.'],
        ],
        resultado: { nombre: 'Ficha de protección de datos · estudio de absentismo por área (ficticio)',
          texto: 'Proyecto: estudio de absentismo por área con IA\nFinalidad: identificar áreas con más absentismo para decidir medidas de equipo; no se valora a personas\nDatos: código seudonimizado, área, antigüedad, días por tipo de ausencia · Categorías especiales: no (diagnóstico excluido)\nMinimización: fuera nombre, DNI, salario, diagnóstico y fecha de nacimiento · Seudonimización: códigos; la correspondencia la guarda RR. HH., no se comparte\n¿Decide o puntúa a personas?: no · Resultados agregados, grupos mínimos de 5\nHerramienta: [herramienta aprobada por la empresa], cuenta de empresa\nConservación: copia de trabajo borrada al cerrar el informe\nInformación a los afectados: [a decidir con el DPD]\nPreguntas para el DPD: base jurídica · ¿hace falta EIPD? · ¿cómo se informa a la plantilla?' },
        clave: 'la ficha dice con precisión qué se hace y deja como preguntas lo que decide el DPD. Llegar así convierte una revisión larga en una decisión.' },
      dilo: {
        termino: 'Evaluación de impacto', en: 'data protection impact assessment, DPIA',
        define: 'Análisis previo, exigido cuando un tratamiento puede suponer alto riesgo, de sus riesgos para los derechos de las personas y de las medidas para reducirlos.',
        equipo: 'Antes de empezar, el DPD revisa la ficha y dice si hace falta evaluación de impacto.',
        tecnico: 'EIPD (art. 35) previa al tratamiento cuando hay evaluación sistemática de personas o tecnología nueva; ficha de tratamiento como entrada.',
        direccion: 'Los proyectos con datos de personas pasan por protección de datos antes de empezar, no después.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Probablemente necesita evaluación de impacto o basta con minimizar y documentar?',
          cajas: ['Probable EIPD', 'Minimizar y documentar'],
          items: [
            ['Cribado con IA que puntúa candidaturas', 0, 'Evaluación sistemática de personas con tecnología nueva.'],
            ['Informe agregado de absentismo por área', 1, 'No decide sobre nadie; datos mínimos y agregados.'],
            ['Predicción de qué empleados pueden irse', 0, 'Perfila a personas concretas.'],
            ['Resumir una política interna de vacaciones', 1, 'Sin datos personales.'],
          ] },
      ],
      llevate: 'Si puede haber alto riesgo, evaluación de impacto antes de empezar. Y siempre, el DPD antes, con una ficha que describa y pregunte.',
    },
  ],

  taller: {
    intro: 'Primero, minimiza una petición. Después, la ficha de un proyecto tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para que respete la minimización.',
        original: 'Te adjunto la exportación completa de plantilla con nombres, DNI, salarios y bajas médicas. Dime qué áreas tienen más absentismo y quién falta más.',
        modelo: 'Te adjunto una copia seudonimizada: código, área, antigüedad y días de ausencia por tipo (sin diagnóstico).\nCalcula por área los días de ausencia por persona y el porcentaje sobre jornada teórica.\nNo muestres ningún grupo con menos de 5 personas.\nNo identifiques ni ordenes a personas concretas: el resultado es por área.',
        mira: [
          'Solo las columnas que pide la pregunta.',
          'Sin datos de salud.',
          'Resultado agregado, con grupo mínimo.',
          'Nada de señalar a personas.',
        ] },
    ],
  },

  practica: [
    ['Minimiza una exportación', 'Con una exportación ficticia, marca qué columnas sobran para un estudio de rotación por área.', 10],
    ['Ficha de un proyecto', 'Rellena la ficha de protección de datos para un proyecto con IA de tu área.', 20],
    ['Revisión humana', 'Describe cómo sería una intervención humana efectiva en un proceso que hoy se apoya en una puntuación.', 10],
  ],
  entregable: {
    titulo: 'La ficha de protección de datos de un proyecto tuyo',
    enunciado: 'Elige un proyecto con IA que trate datos de personas (real o previsto) y escribe su ficha de protección de datos, lista para el DPD. Sin datos reales. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Finalidad, datos (con lo que se excluye y por qué) y plazo de conservación.',
      'Si decide o puntúa a personas y cómo es la intervención humana.',
      'Las preguntas concretas para el DPD.',
    ],
    rubrica: [
      ['Finalidad y datos', 'Finalidad vaga o todas las columnas.', 'Finalidad en una frase y datos mínimos.', 'Y explica por qué se excluye cada dato sensible.'],
      ['Personas', 'No se plantea si decide sobre personas.', 'Lo identifica y describe la intervención humana.', 'Y la intervención es efectiva: criterio, acceso a todo y capacidad de apartarse.'],
      ['Riesgo', 'Sin valorar.', 'Valora si puede ser de alto riesgo.', 'Y lo lleva como pregunta de EIPD al DPD, no como respuesta propia.'],
      ['DPD', 'Se consultaría al final.', 'Antes de empezar, con preguntas concretas.', 'Y la ficha cabe en una página que el DPD decide en una reunión.'],
    ],
    revisar: 'Actúa como delegado de protección de datos de una empresa grande que revisa un proyecto de IA en RR. HH. Evalúa mi ficha con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí la ficha de protección de datos]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué me preguntarías tú antes de dar el visto bueno. No des asesoramiento jurídico: señala.',
  },

  errores: [
    ['Creer que seudonimizado es anónimo.', 'Sigue siendo dato personal.'],
    ['«Intervención humana» que solo firma.', 'Valoración crítica real.'],
    ['Empezar y consultar después.', 'DPD y, si hace falta, evaluación de impacto antes.'],
    ['Enviar todas las columnas.', 'Solo las que pide la finalidad.'],
  ],
  esencial: {
    resumen: [
      'Principios: finalidad, minimización, exactitud, conservación, seguridad y responsabilidad proactiva.',
      'Seudonimizado sigue siendo dato personal; los datos de salud son categoría especial.',
      'Art. 22: nada de decisiones solo automatizadas con efectos significativos; intervención humana efectiva.',
      'Art. 35: evaluación de impacto antes de tratamientos de alto riesgo; el DPD, siempre antes.',
    ],
    tabla: { titulo: 'Si el proyecto…', cab: ['Si el proyecto…', 'Haz esto'], filas: [
      ['Analiza datos agregados sin decidir sobre nadie', 'Minimiza, seudonimiza y documenta la finalidad.'],
      ['Puntúa, clasifica o perfila personas', 'Intervención humana efectiva, consulta del art. 22 y probable EIPD.'],
      ['Trata datos de salud u otras categorías especiales', 'DPD antes de nada.'],
      ['Usa una herramienta nueva de IA con datos de empleados', 'Herramienta aprobada y EIPD si hay alto riesgo.'],
      ['Va a usar los datos para otra cosa', 'Nueva finalidad: consulta antes.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de protección de datos de un proyecto con IA', uso: 'Antes de hablar con el DPD.',
        texto: 'Proyecto: [nombre]\nFinalidad: [para qué, en una frase; y para qué no]\nDatos: [columnas] · ¿Categorías especiales (salud…)?: [sí/no]\nMinimización: [qué se excluye y por qué] · Seudonimización: [cómo; quién guarda la correspondencia]\n¿Decide o puntúa a personas?: [sí/no] → intervención humana: [cómo, con qué autoridad]\nHerramienta de IA: [cuál, aprobada, dónde se procesan los datos]\nConservación: [plazo]\nInformación a los afectados: [cómo]\nPreguntas para el DPD: [base jurídica · ¿EIPD? · ...]' },
    ],
  },
  repaso: [
    ['¿Los datos seudonimizados están fuera del RGPD?', 'No: siguen siendo datos personales; solo los anónimos quedan fuera.'],
    ['¿Qué protege el artículo 22?', 'El derecho a no ser objeto de decisiones basadas únicamente en tratamiento automatizado con efectos significativos.'],
    ['¿Qué es una intervención humana efectiva?', 'Que quien decide valore críticamente el resultado y pueda apartarse de él, no que lo firme sin más.'],
    ['¿Cuándo se habla con el DPD?', 'Antes de empezar, con la ficha del proyecto.'],
  ],
  masAlla: [
    ['Excepciones del artículo 22', 'El artículo prevé excepciones (necesidad para un contrato, autorización legal con garantías o consentimiento explícito). Su aplicación es una decisión jurídica, no técnica.'],
    ['Exactitud y minimización', 'La nota técnica de la AEPD de julio de 2026 explica que la exactitud se valora según la finalidad, que exigencias excesivas pueden chocar con la minimización y que los resultados de la IA tampoco deben dar una imagen incorrecta o desproporcionada de las personas.'],
    ['No es asesoramiento jurídico', 'Esta lección te prepara para hacer las preguntas y describir bien el proyecto. Las normas internas, la legislación española y los convenios pueden añadir reglas: cada proyecto pasa por el DPD.'],
  ],
  glosario: [
    ['Seudonimización', 'Tratar datos de forma que no se atribuyan a una persona sin información adicional guardada aparte.'],
    ['Minimización', 'Tratar solo los datos necesarios para la finalidad.'],
    ['Evaluación de impacto (EIPD)', 'Análisis previo de riesgos de un tratamiento para los derechos de las personas.'],
    ['DPD', 'Delegado de protección de datos de la organización.'],
  ],
  fuentes: [
    ['RGPD · Reglamento (UE) 2016/679 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807'],
    ['AEPD · Garantías para utilizar IA en el análisis de currículums (23-9-2026)', 'https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/agencia-recuerda-garantias-para-utilizar-ia-en-analisis-curriculums'],
    ['AEPD · Calidad, exactitud y minimización en tratamientos con IA (21-7-2026)', 'https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/aepd-analiza-calidad-exactitud-y-minimizacion-de-datos-personales-en-tratamientos-con-ia'],
  ],
};
