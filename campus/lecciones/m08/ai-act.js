// Lección 08.2 · AI Act — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: la cartera de propuestas de IA de RR. HH.; aquí se clasifica cada una (datos ficticios).
// Fuentes: Comisión Europea · AI Act (página actualizada el 27-11-2026) y Reglamento (UE) 2024/1689 en el BOE. Verificadas el 2026-12-02.
// No es asesoramiento jurídico.
window.LECCIONES_V5['08-02'] = {
  id: '08-02', modulo: '08', orden: 2, formato: 7,
  titulo: 'AI Act',
  subtitulo: 'El reglamento europeo de IA aplicado a RR. HH.: qué está prohibido, qué es alto riesgo y desde cuándo',
  minutos: 27, minPractica: 35, dominios: ['D5'],
  aprender: [
    ['Clasificar por riesgo', 'Prohibido, alto riesgo, transparencia y mínimo, con los casos de RR. HH.'],
    ['Saber qué se exige', 'Supervisión humana con autoridad, información a la representación y alfabetización en IA.'],
    ['Tener las fechas claras', 'Incluido el aplazamiento del alto riesgo y que pueden volver a cambiar.'],
  ],

  apertura: {
    encargo: [
      'La cartera de propuestas de IA del área ya tiene cinco: el <strong>cribado de candidaturas</strong>, un <strong>asistente de consultas</strong> para empleados, <strong>resumir los comentarios</strong> de la encuesta de clima, una <strong>predicción de bajas voluntarias</strong> y, la última, de un directivo: <strong>medir con IA el ánimo del equipo</strong> en las videollamadas.',
      'Dirección te pide clasificarlas según el Reglamento europeo de IA (AI Act) antes de decidir nada. Como en la lección anterior, no es asesoramiento jurídico: es saber qué preguntar y a quién llevarlo.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué hace el AI Act con «medir el ánimo del equipo en videollamadas»?',
        o: [
          ['Lo considera alto riesgo, con obligaciones', false, 'Es peor: está en la lista de prácticas prohibidas.'],
          ['Lo prohíbe: es reconocimiento de emociones en el trabajo', true, 'Prohibido desde febrero de 2025, salvo motivos médicos o de seguridad. Sesión 1.'],
          ['No lo regula si los datos se anonimizan', false, 'La prohibición es sobre la práctica, no sobre cómo se guardan los datos.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Niveles de riesgo', minutos: 9,
      recuerda: { h: 'datos',
        p: "Un directivo propone medir con IA el ánimo de cada persona del equipo. Según 02.6, ¿qué límite ya conoces?",
        r: "Sobre personas concretas decide una persona, e inferir emociones en el trabajo está prohibido. Esta sesión muestra de dónde sale esa prohibición." },
      titulo: 'Cuatro niveles de riesgo, y dónde cae RR. HH.',
      pregunta: '¿Qué está prohibido y qué es alto riesgo en RR. HH.?',
      problema: 'Las cinco propuestas parecen «IA para RR. HH.». Pero no tienen nada que ver entre sí en lo que exige la ley.',
      idea: [
        'El AI Act clasifica los sistemas por <strong>riesgo</strong>: inaceptable (<strong>prohibidos</strong>), <strong>alto riesgo</strong>, de <strong>transparencia</strong> y <strong>mínimo</strong>. RR. HH. aparece en los dos primeros. Entre las prácticas prohibidas está el <strong>reconocimiento de emociones en el lugar de trabajo</strong> (el reglamento exceptúa los motivos médicos o de seguridad). Y las herramientas de IA para <strong>empleo y gestión de trabajadores</strong>, como las que ordenan currículums, son de <strong>alto riesgo</strong>.',
        'El resto es más sencillo. Un <strong>asistente</strong> con el que hablan los empleados tiene obligaciones de transparencia: que sepan que hablan con una IA. <strong>Resumir comentarios</strong> agregados para que decidan personas es riesgo mínimo, con las buenas prácticas del máster. La <strong>predicción de bajas</strong> depende del uso: si influye en decisiones sobre personas concretas, se trata como alto riesgo.',
      ],
      visual: { tipo: 'tabla', titulo: 'La cartera, clasificada (orientativo)', ancho: 640, cab: ['Propuesta', 'Nivel', 'Por qué'], filas: [
        ['Medir el ánimo en videollamadas', 'Prohibido', 'Reconocimiento de emociones en el trabajo'],
        ['Cribado de candidaturas', 'Alto riesgo', 'Empleo: ordena candidaturas'],
        ['Asistente de consultas', 'Transparencia', 'Las personas deben saber que hablan con una IA'],
        ['Resumir comentarios de clima', 'Mínimo', 'Agregado; deciden personas'],
      ] },
      porDentro: [
        'La página de la Comisión enumera nueve prácticas prohibidas. Ocho se aplican desde febrero de 2025; la novena (sistemas que generan contenido sexual no consentido, como las aplicaciones de «desnudar») la añadió el paquete AI Omnibus y se aplica desde el 2 de diciembre de 2026.',
        'La clasificación de alto riesgo en empleo está en el anexo III del reglamento: selección, decisiones sobre condiciones de trabajo, promoción, despido, asignación de tareas y seguimiento del rendimiento. Si una herramienta toca alguna de esas decisiones, la pregunta ya no es si es alto riesgo, sino cómo se cumple.',
      ],
      dilo: {
        termino: 'Sistema de alto riesgo', en: 'high-risk AI system',
        define: 'Categoría del AI Act con obligaciones reforzadas que incluye, entre otros, los sistemas de IA usados en el empleo y la gestión de trabajadores.',
        equipo: 'Lo que ayuda a decidir sobre personas lleva reglas propias; lo que resume para que decidamos nosotros, no tanto.',
        tecnico: 'Uso del anexo III (empleo): supervisión humana, información a la representación, registros y obligaciones del responsable del despliegue.',
        direccion: 'Antes de aprobar una herramienta, sabremos si es prohibida, de alto riesgo o de riesgo bajo, y qué exige cada caso.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Clasifica cada uso de IA en RR. HH. (orientativo).',
          cajas: ['Prohibido', 'Alto riesgo', 'Transparencia o mínimo'],
          items: [
            ['Analizar la voz de los empleados para detectar estrés', 0, 'Reconocimiento de emociones en el trabajo.'],
            ['Ordenar candidaturas por encaje con la oferta', 1, 'Empleo: selección.'],
            ['Un chatbot que responde dudas sobre vacaciones', 2, 'Transparencia: avisar de que es una IA.'],
            ['Proponer qué personas promocionar', 1, 'Decisiones sobre promoción.'],
            ['Resumir una política interna', 2, 'Riesgo mínimo.'],
          ] },
      ],
      llevate: 'Prohibido: emociones en el trabajo. Alto riesgo: la IA que interviene en decisiones de empleo. Transparencia: avisar de que es una IA.',
    },
    {
      id: 's2', corto: 'Obligaciones', minutos: 9,
      titulo: 'Qué se exige a quien usa un sistema de alto riesgo',
      pregunta: '¿Qué tiene que hacer la empresa si decide usar el cribado?',
      problema: 'Dirección pregunta si el cribado «se puede usar». Se puede, pero no basta con activarlo: el reglamento pide cosas concretas a quien lo usa.',
      idea: [
        'La empresa que usa un sistema de alto riesgo es el <strong>responsable del despliegue</strong>. Entre sus obligaciones: <strong>supervisión humana</strong> por personas con la competencia, la formación y la autoridad necesarias; usarlo según las instrucciones del proveedor; conservar los registros; y, antes de usarlo en el trabajo, <strong>informar a los representantes de los trabajadores y a las personas afectadas</strong>.',
        'Y una obligación que ya rige para cualquier organización que use IA, sea del nivel que sea: la <strong>alfabetización en IA</strong>. Desde febrero de 2025, las organizaciones deben procurar que su personal tenga conocimientos suficientes de IA según su papel. Formar al equipo (lección 08.4) no es un extra.',
      ],
      porDentro: [
        'La supervisión humana del AI Act y la intervención humana efectiva del RGPD (08.1) apuntan a lo mismo desde dos normas: una persona que entiende el sistema, puede apartarse de su resultado y tiene autoridad para hacerlo. Diseñarla una vez sirve para las dos.',
        'Los proveedores tienen sus propias obligaciones (documentación, gestión de riesgos, calidad de los datos). Pedirles esa documentación por escrito es parte de la compra (lección 08.7).',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Comprar el cribado de currículums y activarlo el lunes.',
         'Clasificarlo como alto riesgo, definir quién supervisa y con qué autoridad, informar a la representación de los trabajadores, coordinar con el DPD la evaluación de impacto y preparar las obligaciones antes de diciembre de 2027.',
         'el alto riesgo no prohíbe: obliga a preparar el uso.'],
      ] },
      dilo: {
        termino: 'Responsable del despliegue', en: 'deployer',
        define: 'Organización que usa un sistema de IA bajo su autoridad y responde de las obligaciones de uso que fija el AI Act.',
        equipo: 'Si usamos el cribado, somos responsables de cómo se usa: quién lo supervisa y a quién informamos.',
        tecnico: 'Obligaciones de deployer para anexo III: human oversight, uso conforme a instrucciones, conservación de logs e información a trabajadores.',
        direccion: 'Comprar la herramienta no traslada la responsabilidad: el uso es nuestro.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena lo que hace la empresa antes de usar el cribado.',
          pasos: [
            ['Clasificar el uso como alto riesgo', 'fija qué se exige.'],
            ['Definir la supervisión humana', 'quién, con qué formación y autoridad.'],
            ['Coordinar con el DPD la evaluación de impacto', 'RGPD y AI Act juntos.'],
            ['Informar a la representación y a las personas afectadas', 'antes de usarlo.'],
            ['Formar a quien lo usa', 'alfabetización en IA.'],
          ] },
      ],
      llevate: 'Alto riesgo: supervisión humana con autoridad, información previa a la representación y a los afectados, registros. Y alfabetización en IA para todos, desde 2025.',
    },
    {
      id: 's3', corto: 'Fechas', minutos: 8,
      recuerda: { h: 'verificar',
        p: "Un compañero te dice que el alto riesgo en empleo ya se aplica desde agosto de 2026; lo leyó en un artículo del año pasado. Según 01.5, ¿qué haces?",
        r: "Lo crítico se comprueba contra la fuente. Aquí la fuente es la página oficial de la Comisión, vigente, y la asesoría jurídica; un artículo antiguo no basta." },
      titulo: 'Desde cuándo, y por qué las fechas se comprueban',
      pregunta: '¿Qué se aplica ya y qué llega después?',
      problema: 'Dirección quiere un calendario. Las fechas que circulan en presentaciones y artículos no coinciden.',
      idea: [
        'El AI Act entró en vigor en agosto de 2024 y se aplica <strong>por fases</strong>. Ya se aplican las prácticas prohibidas y la alfabetización en IA (desde febrero de 2025), las reglas de los modelos de uso general (agosto de 2025) y la aplicación general con excepciones (agosto de 2026).',
        'Las reglas de <strong>alto riesgo del anexo III</strong>, donde está el empleo, se <strong>aplazaron al 2 de diciembre de 2027</strong> con el paquete AI Omnibus, en vigor desde el 27 de julio de 2026. Por eso circulan fechas distintas: las anteriores al aplazamiento ya no valen. Y pueden volver a cambiar.',
      ],
      visual: { tipo: 'tabla', titulo: 'Fechas clave (Comisión Europea, página actualizada el 27-11-2026)', ancho: 640, cab: ['Fecha', 'Qué se aplica'], filas: [
        ['2 de febrero de 2025', 'Prácticas prohibidas y alfabetización en IA'],
        ['2 de agosto de 2026', 'Aplicación general (con excepciones) y transparencia'],
        ['2 de diciembre de 2027', 'Alto riesgo del anexo III, incluido el empleo'],
        ['2 de agosto de 2028', 'Alto riesgo en productos (anexo I)'],
      ] },
      porDentro: [
        'La misma página de la Comisión recoge la historia del AI Omnibus: propuesta en noviembre de 2025, acuerdo político en mayo de 2026 y entrada en vigor el 27 de julio de 2026. Además del aplazamiento, añadió la novena práctica prohibida y otras simplificaciones.',
        'Que el alto riesgo se aplique en 2027 no significa esperar: preparar la supervisión, la información y la evaluación de impacto lleva meses, y el RGPD ya se aplica hoy al mismo proyecto (08.1).',
      ],
      dilo: {
        termino: 'Aplicación escalonada', en: 'phased application',
        define: 'Entrada en aplicación de una norma por partes y en fechas distintas, que obliga a comprobar qué se aplica en cada momento.',
        equipo: 'Lo prohibido y la formación ya se aplican; el alto riesgo en empleo, desde diciembre de 2027.',
        tecnico: 'Arts. 5 y 4 aplicables desde 2-2-2025; anexo III aplazado al 2-12-2027 por el AI Omnibus; seguimiento de la página oficial.',
        direccion: 'Tenemos calendario oficial y lo revisamos: las fechas ya cambiaron una vez.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Según la Comisión (noviembre de 2026), ¿desde cuándo se aplican las reglas de alto riesgo en empleo?',
          o: [
            ['Desde el 2 de agosto de 2026', false, 'Era la fecha anterior al aplazamiento.'],
            ['Desde el 2 de diciembre de 2027', true, 'Aplazadas por el AI Omnibus.'],
            ['Desde febrero de 2025', false, 'Esa es la de las prácticas prohibidas y la alfabetización.'],
          ] },
      ],
      llevate: 'Prohibiciones y alfabetización, desde 2025; alto riesgo en empleo, desde el 2 de diciembre de 2027. Las fechas, siempre de la página oficial vigente.',
    },
  ],

  taller: {
    intro: 'Primero, clasifica una propuesta con la plantilla. Después, la cartera de tu área.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta valoración de la predicción de bajas para presentarla a dirección.',
        original: 'La predicción de bajas es una herramienta de análisis, así que no le afecta el AI Act.',
        modelo: 'Caso de uso: predecir qué personas tienen más probabilidad de irse.\n¿Infiere emociones? No.\n¿Influye en decisiones sobre personas concretas (retención, promoción, asignación)? Si se usa para actuar sobre personas, sí → tratarlo como probable alto riesgo del anexo III.\nAlternativa de menor riesgo: indicadores agregados por área, sin puntuar a nadie.\nSi se mantiene el uso individual: supervisión humana con autoridad, información a la representación, evaluación de impacto con el DPD.\nConsulta jurídica: [fecha]. No es asesoramiento jurídico.',
        mira: [
          'Depende del uso, no del nombre de la herramienta.',
          'Si actúa sobre personas, probable alto riesgo.',
          'Una alternativa de menor riesgo.',
          'Las obligaciones y a quién se consulta.',
        ] },
    ],
  },

  practica: [
    ['Clasifica tu cartera', 'Lista tres usos de IA que se hayan propuesto en tu área y clasifícalos con la plantilla.', 15],
    ['Plan de supervisión', 'Para un uso de alto riesgo, escribe quién supervisa, qué revisa y cómo puede apartarse del resultado.', 10],
    ['Comprueba una fecha', 'Busca en la página oficial de la Comisión una fecha que hayas visto en una presentación y anota si sigue vigente.', 10],
  ],
  entregable: {
    titulo: 'La clasificación de la cartera de IA de tu área',
    enunciado: 'Toma tres o más usos de IA propuestos o posibles en tu área y clasifícalos según el AI Act: nivel, por qué, qué exige y desde cuándo. Para los de alto riesgo, el plan de supervisión e información. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Cada uso con su nivel orientativo y su porqué.',
      'Para los de alto riesgo: supervisión humana, información y evaluación de impacto.',
      'Las fechas que aplican, con la fuente oficial y la fecha de consulta.',
    ],
    rubrica: [
      ['Clasificación', 'Por el nombre de la herramienta.', 'Por el uso, con su porqué.', 'Y con una alternativa de menor riesgo cuando la hay.'],
      ['Obligaciones', 'No aparecen.', 'Supervisión, información y alfabetización donde tocan.', 'Y coordinadas con el RGPD (evaluación de impacto con el DPD).'],
      ['Fechas', 'De memoria o de una presentación.', 'De la página oficial, con fecha de consulta.', 'Y un aviso de que pueden cambiar y quién las revisará.'],
    ],
    revisar: 'Actúa como responsable de cumplimiento de IA de una empresa europea. Evalúa mi clasificación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<clasificacion>\n[pega aquí los usos, su nivel, las obligaciones y las fechas]\n</clasificacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué uso habría que llevar primero a la asesoría jurídica. No des asesoramiento jurídico: señala.',
  },

  errores: [
    ['Pensar que el AI Act no afecta a RR. HH.', 'El empleo es un ámbito de alto riesgo.'],
    ['Medir emociones de empleados.', 'Práctica prohibida.'],
    ['Supervisión humana sin autoridad.', 'Personas con competencia, formación y autoridad.'],
    ['Usar fechas antiguas.', 'La página oficial vigente.'],
  ],
  esencial: {
    resumen: [
      'Niveles: prohibido, alto riesgo, transparencia y mínimo; se clasifica por el uso.',
      'Prohibido: reconocimiento de emociones en el trabajo (salvo motivos médicos o de seguridad).',
      'Alto riesgo: IA en empleo; supervisión humana con autoridad e información previa; desde el 2-12-2027.',
      'Ya obligatorio: alfabetización en IA (desde febrero de 2025).',
    ],
    tabla: { titulo: 'Si el sistema…', cab: ['Si el sistema…', 'Probablemente…'], filas: [
      ['Infiere emociones de empleados', 'Está prohibido (salvo motivos médicos o de seguridad).'],
      ['Criba, ordena o puntúa candidaturas', 'Es alto riesgo.'],
      ['Influye en decisiones sobre trabajadores', 'Es alto riesgo: anexo III, con la asesoría jurídica.'],
      ['Es un asistente para empleados', 'Transparencia: que sepan que hablan con una IA.'],
      ['Resume o ayuda a redactar para que decidan personas', 'Riesgo mínimo, con las buenas prácticas del máster.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Clasificación de un caso de uso (AI Act)', uso: 'Antes de proponer un proyecto de IA en RR. HH.',
        texto: 'Caso de uso: [descripción]\n¿Infiere emociones de personas en el trabajo?: [sí → prohibido salvo médico/seguridad]\n¿Influye en selección, evaluación, promoción, despido o asignación de tareas?: [sí → probable alto riesgo]\n¿Interactúa con personas?: [sí → informar de que es IA]\nAlternativa de menor riesgo: [...]\nSupervisión humana: [quién, formación, autoridad]\nInformación a representantes y afectados: [cómo y cuándo]\nFechas aplicables: [según la página oficial, consultada el ...]\nConsulta jurídica / DPD: [fecha]' },
    ],
  },
  repaso: [
    ['¿Qué práctica relacionada con RR. HH. está prohibida?', 'El reconocimiento de emociones en el lugar de trabajo, salvo por motivos médicos o de seguridad.'],
    ['¿Qué exige el alto riesgo a la empresa que usa el sistema?', 'Supervisión humana con competencia y autoridad, uso conforme a instrucciones, registros e información previa a la representación y a los afectados.'],
    ['¿Desde cuándo se aplican las reglas de alto riesgo en empleo?', 'Desde el 2 de diciembre de 2027, tras el aplazamiento del AI Omnibus.'],
    ['¿Qué obligación rige ya para todas las organizaciones que usan IA?', 'La alfabetización en IA de su personal.'],
  ],
  masAlla: [
    ['El AI Omnibus', 'Según la Comisión, entró en vigor el 27 de julio de 2026, aplazó el alto riesgo y añadió una novena práctica prohibida (contenido sexual no consentido, como las aplicaciones de «desnudar»), aplicable desde el 2 de diciembre de 2026.'],
    ['RGPD y AI Act a la vez', 'Un mismo proyecto puede necesitar evaluación de impacto del RGPD y cumplir el AI Act. Se trabajan juntos, con el DPD y la asesoría jurídica.'],
    ['No es asesoramiento jurídico', 'Las fechas ya cambiaron una vez y pueden volver a hacerlo. Antes de planificar, la página oficial de la Comisión y tu asesoría jurídica.'],
  ],
  glosario: [
    ['Alto riesgo', 'Categoría del AI Act con obligaciones reforzadas, que incluye la IA en el empleo.'],
    ['Responsable del despliegue', 'Organización que usa un sistema de IA bajo su autoridad.'],
    ['Alfabetización en IA', 'Conocimientos suficientes de IA del personal, exigidos por el AI Act.'],
    ['AI Omnibus', 'Paquete de 2026 que modificó el AI Act y aplazó el alto riesgo.'],
  ],
  fuentes: [
    ['Comisión Europea · AI Act (actualizada el 27-11-2026)', 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai'],
    ['Reglamento (UE) 2024/1689 (BOE)', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-81079'],
  ],
};
