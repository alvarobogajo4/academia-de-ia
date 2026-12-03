// Lección 12.1 · Fase 1 del proyecto final — formato v7 (docs/plan-v7.md; migrada el 2026-12-03).
// Hilo del módulo: tu caso insignia de principio a fin. Caso por defecto: el asistente de RR. HH. (informe mensual + buzón de consultas),
// siempre con datos ficticios; vale cualquier caso propio que cumpla los mismos criterios. Integra 05.2, 08.1, 08.2, 09.1, 09.6, 10.5 y 11.5.
window.LECCIONES_V5['12-01'] = {
  id: '12-01', modulo: '12', orden: 1, formato: 7,
  titulo: 'Fase 1 · Elegir el caso y especificarlo',
  subtitulo: 'Un problema real, medido, con su especificación y sus criterios de aceptación',
  minutos: 26, minPractica: 90, dominios: ['D1', 'D5'],
  aprender: [
    ['Elegir un caso que demuestre criterio', 'Frecuente, medible, con IA donde aporta, riesgo controlable y demostrable sin datos reales.'],
    ['Medir antes de construir', 'La situación de partida, con su método, para poder comparar después.'],
    ['Especificarlo como un profesional', 'Requisitos con criterio de aceptación y los apartados que nunca faltan.'],
  ],

  apertura: {
    encargo: [
      'Empieza el proyecto final: tu <strong>caso insignia</strong>, el que contarás en una evaluación, en una entrevista o a un cliente. Durante cinco fases lo vas a elegir, diseñar, construir, medir y presentar, con todo lo que has aprendido en el máster.',
      'Tu primera idea cabe en una línea: «usar IA en RR. HH.». En esta fase no se construye nada: se elige bien el caso, se mide cómo está hoy y se escribe lo que tiene que hacer. El caso por defecto es el <strong>asistente de RR. HH.</strong> (datos ficticios): un informe mensual de rotación que hoy lleva 16 horas y un buzón de consultas que recibe unas 60 a la semana. Si tienes un caso propio, de tu puesto o personal, úsalo.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué caso demuestra mejor tu criterio como proyecto final?',
        o: [
          ['El más espectacular: un agente que decide solo a quién promocionar', false, 'Decide sobre personas sin una persona en medio: semáforo rojo, y lo primero que te preguntarán es por qué lo hiciste. Sesión 1.'],
          ['Uno frecuente, medible, con la IA solo donde aporta y que se pueda enseñar con datos ficticios', true, 'Esos son los criterios de un caso insignia. Sesión 1.'],
          ['El que use más herramientas distintas', false, 'Las herramientas no demuestran criterio; las decisiones y las cifras, sí.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'El caso', minutos: 9,
      recuerda: { h: 'regla',
        p: 'Tu caso tiene cinco pasos y en todos aparece la IA. Según 11.5, ¿qué te preguntas en cada paso antes de dejarla?',
        r: '¿Lo resuelve una regla fija? Si es así, sin IA. La IA solo donde hay que entender o redactar, y con revisión si lo lee quien decide.' },
      titulo: 'Un caso que demuestra criterio',
      pregunta: '¿Qué hace que un caso merezca ser tu proyecto insignia?',
      problema: '«Usar IA en RR. HH.» no es un caso: no dice qué proceso, para quién ni qué cambia. Y entre las ideas que se te ocurren hay de todo: un informe, un buzón, un agente que puntúa a candidatos.',
      idea: [
        'Un buen caso insignia cumple cinco criterios. Es <strong>frecuente</strong>, para que el ahorro se note. Es <strong>medible</strong>, para poder demostrarlo. Usa la <strong>IA solo donde aporta</strong>: entender y redactar, no calcular. Tiene un <strong>riesgo controlable</strong>: no decide sobre personas sin una persona en medio. Y es <strong>demostrable sin datos reales</strong>, porque tu portafolio no puede llevar nada de la empresa.',
        'El asistente de RR. HH. los cumple: el informe se repite cada mes y se mide en horas; el buzón recibe decenas de consultas a la semana; la IA clasifica y redacta borradores, y una persona aprueba lo que sale. Si tu puesto es otro, busca el equivalente: un cierre mensual en finanzas, un informe de seguimiento en operaciones, o un proyecto personal como esta academia.',
      ],
      visual: { tipo: 'tabla', titulo: 'Los cinco criterios, en el asistente de RR. HH.', ancho: 640, cab: ['Criterio', 'Cómo lo cumple'], filas: [
        ['Frecuente y medible', 'Informe mensual (16 h) y unas 60 consultas a la semana (14 min cada una)'],
        ['IA donde aporta', 'Clasificar y redactar; los indicadores, con fórmulas'],
        ['Riesgo controlable', 'Administrativo; lo que sale hacia personas lo aprueba una persona'],
        ['Demostrable sin datos reales', 'Exportación ficticia con la forma de la del sistema de RR. HH.'],
      ] },
      porDentro: [
        'El caso se elige con la <strong>matriz de prioridad</strong> de la lección 09.1 (frecuencia, tiempo, errores y riesgo) y el <strong>semáforo</strong> de la 09.6: verde si es administrativo con aprobación humana; ámbar si sugiere algo sobre personas y decide una persona; rojo si decide sobre personas o está prohibido (08.2). Para un portafolio, verde.',
        'Recorta el caso a lo que puedas terminar en <strong>seis a ocho semanas</strong>. Un caso pequeño terminado, medido y documentado vale mucho más que uno enorme a medias: en una entrevista te preguntarán por resultados, no por intenciones.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Mi proyecto final es usar IA en RR. HH.».',
         '«Asistente de RR. HH.: el informe mensual de rotación pasa de 16 h a menos de 3 h con cifras cuadradas, y el buzón de consultas de 14 a menos de 6 minutos por consulta, con aprobación humana. Datos ficticios».',
         'proceso, para quién, cifra de partida y resultado esperado en una frase.'],
      ] },
      dilo: {
        termino: 'Caso de uso', en: 'use case',
        define: 'Un proceso concreto, con sus usuarios y su resultado esperado, en el que se decide aplicar la IA y que se puede medir.',
        equipo: 'No es «IA en RR. HH.»: es el informe mensual y el buzón, y sabemos cuánto cuestan hoy.',
        tecnico: 'Caso acotado, de alta frecuencia, con IA en clasificación y redacción, cálculos deterministas y human-in-the-loop.',
        direccion: 'Un proceso concreto que hoy cuesta 16 horas al mes y que podemos demostrar en ocho semanas sin datos reales.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Sirve como caso insignia?',
          cajas: ['Sí', 'No, o no así'],
          items: [
            ['El informe mensual de rotación, con cifras cuadradas', 0, 'Frecuente, medible y con la IA solo en el comentario.'],
            ['Un agente que puntúa candidatos y descarta a los peores', 1, 'Decide sobre personas: semáforo rojo.'],
            ['Un asistente que responde consultas con borradores que aprueba una persona', 0, 'IA donde aporta y control humano.'],
            ['Un análisis con la exportación real del sistema de RR. HH. «solo para probar»', 1, 'No se puede enseñar: datos reales.'],
          ] },
      ],
      llevate: 'Frecuente, medible, IA donde aporta, riesgo controlable y demostrable sin datos reales. Y lo bastante pequeño para terminarlo.',
    },
    {
      id: 's2', corto: 'Partida', minutos: 8,
      titulo: 'Medir la situación de partida',
      pregunta: '¿Cómo sabrás después cuánto has mejorado?',
      problema: 'Sabes que el informe «lleva mucho» y que el buzón «no para». Si no lo mides ahora, al final solo podrás decir que «va más rápido».',
      idea: [
        'La <strong>situación de partida</strong> son las cifras de hoy: volumen, tiempo por unidad y errores. Se mide antes de construir, durante un periodo concreto (una semana de consultas, dos o tres ciclos del informe), y se anota <strong>cómo</strong> se midió. Al final medirás igual, y la comparación será justa.',
        'Si no puedes medir, <strong>estima con tu experiencia y márcalo como estimación</strong>. Una cifra estimada y marcada es honesta; una cifra inventada sin marcar te deja sin respuesta cuando te pregunten de dónde sale.',
      ],
      visual: { tipo: 'tabla', titulo: 'Situación de partida del asistente (cifras ficticias)', ancho: 640, cab: ['Proceso', 'Volumen', 'Tiempo y errores', 'Cómo'], filas: [
        ['Informe de rotación', '1 al mes', '16 h; 3 errores en el trimestre', 'Medido en 3 ciclos'],
        ['Buzón de consultas', 'Unas 60 a la semana', '14 min por consulta', 'Medido 1 semana, 40 consultas'],
        ['Respuestas corregidas', '—', '1 de cada 10, aprox.', 'Estimado'],
      ] },
      porDentro: [
        'En el oficio se llama <strong>línea base</strong>. Es la misma idea que el caso de negocio de la lección 08.3: sin medir antes, el ahorro es una opinión. Y es lo primero que pregunta un comité o un entrevistador: «¿cuánto costaba antes y cómo lo sabes?».',
        'Mide también <strong>los errores</strong>, no solo el tiempo. Un informe que llega antes pero con cifras sin cuadrar no es una mejora. Por eso la especificación tendrá requisitos de calidad, no solo de velocidad.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«El informe nos quita muchísimo tiempo».',
         '«16 h por informe (media de 3 ciclos cronometrados) y 3 errores en el trimestre que llegaron a dirección. Las consultas: 14 min de media en 40 medidas una semana».',
         'cifra, periodo y método: se podrá comparar.'],
      ] },
      dilo: {
        termino: 'Línea base', en: 'baseline',
        define: 'Las cifras de cómo funciona un proceso antes del cambio, medidas con un método que se repetirá después para comparar.',
        equipo: 'Antes de tocar nada, medimos cuánto nos lleva hoy, y lo anotamos.',
        tecnico: 'Baseline de tiempo por unidad, volumen y tasa de error, con método reproducible.',
        direccion: 'Sabemos cuánto cuesta hoy; al final os enseñaremos la misma cifra, medida igual.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'No tienes tiempo de cronometrar el informe este mes. ¿Qué haces?',
          o: [
            ['Pones «unas 20 horas», que suena mejor', false, 'Inflar la partida infla el ahorro. Te lo preguntarán.'],
            ['Estimas con tu experiencia, lo marcas como estimación y lo mides en el ciclo siguiente', true, 'Honesto y comparable: lo estimado se dice.'],
            ['Te saltas la medición y empiezas a construir', false, 'Sin partida no habrá resultado que contar.'],
          ] },
      ],
      llevate: 'Mide antes de construir: volumen, tiempo y errores, con su método. Lo que no puedas medir, estímalo y márcalo.',
    },
    {
      id: 's3', corto: 'SPEC.md', minutos: 9,
      recuerda: { h: 'terminado',
        p: 'Vas a dirigir un agente durante semanas con poca presencia tuya. Según 01.0, ¿qué tiene que llevar el encargo?',
        r: 'Cuándo está terminado, qué no tocar, plan antes de actuar e informe final. Cuanto menos estés en el bucle, más tiene que decir.' },
      titulo: 'La especificación: requisitos que se pueden comprobar',
      pregunta: '¿Qué tiene que decir SPEC.md para que el proyecto se pueda construir y aceptar?',
      problema: 'Tienes el caso y las cifras. Si se lo cuentas a un agente en un párrafo, cada sesión entenderá una cosa distinta, y al final no sabrás si está terminado.',
      idea: [
        'La especificación es el documento base del proyecto: <strong>SPEC.md</strong>. Lleva el problema con su partida, los usuarios, los <strong>requisitos numerados</strong> y, para cada uno, su <strong>criterio de aceptación</strong>: la evidencia concreta que demuestra que se cumple. «Que detecte errores» es un deseo; «los 5 casos sembrados en la exportación aparecen en la lista» es un requisito (lección 05.2).',
        'Y cuatro apartados que nunca faltan: <strong>datos</strong> (solo ficticios, con sus columnas), <strong>legal y riesgos</strong> (semáforo y a quién se consulta), <strong>dependencia de la IA</strong> (en qué pasos está, plan B y coste; lección 11.5) y <strong>fuera de alcance</strong>. Para escribirla, deja que Claude te entreviste con la plantilla de la lección 10.5.',
      ],
      porDentro: [
        'La especificación es también tu <strong>acta de aceptación</strong> futura: en la fase 4 cada requisito se marcará como cumplido o pendiente con su evidencia. Si un requisito no se puede comprobar, no se podrá aceptar.',
        'El apartado «fuera de alcance» protege el calendario. Lo que no está dentro (otros informes, respuestas automáticas sin aprobación, integración con el sistema real) se anota como siguiente paso, no se cuela a mitad del proyecto.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Los requisitos del asistente de RR. HH.',
        situacion: 'Tras la entrevista con Claude, partiendo de la tabla de partida. Datos ficticios.',
        decisiones: [
          ['¿Cómo se escribe «cifras correctas»?', 'Como una prueba: el total de empleados del informe coincide con la exportación y cada exclusión tiene su motivo.'],
          ['¿Qué hace la IA y qué no?', 'Clasifica consultas y redacta borradores y el comentario del informe; los indicadores, con fórmulas.'],
          ['¿Qué queda fuera?', 'Enviar sin aprobación y conectar con el sistema real de RR. HH.'],
        ],
        resultado: { nombre: 'SPEC.md · requisitos (extracto)',
          texto: 'R1. El informe calcula rotación y absentismo por área con fórmulas.\n  Aceptación: el total de empleados cuadra con la exportación; cada exclusión con motivo.\nR2. Los casos raros de la exportación se detectan.\n  Aceptación: los 5 casos sembrados aparecen en la lista de control.\nR3. Cada consulta recibe una categoría de una lista cerrada.\n  Aceptación: ≥ 90 % de acierto en 50 consultas ficticias etiquetadas.\nR4. Ninguna respuesta sale sin aprobación de una persona.\n  Aceptación: el registro muestra una aprobación por cada respuesta enviada.\n## Fuera de alcance\n- Envío automático sin aprobación · conexión con el sistema real de RR. HH.' },
        clave: 'cada requisito dice cómo se comprueba, y lo que no se va a hacer queda escrito.' },
      dilo: {
        termino: 'Criterio de aceptación', en: 'acceptance criteria',
        define: 'La evidencia concreta y comprobable que demuestra que un requisito se cumple.',
        equipo: 'Cada cosa que pedimos lleva cómo sabremos que está hecha.',
        tecnico: 'Requisitos con acceptance criteria verificables, casos sembrados y alcance cerrado.',
        direccion: 'Hemos acordado qué significa «terminado»: lo comprobaremos punto por punto.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de SPEC.md no se podría aceptar?',
          lineas: [
            'R1. El total de empleados del informe cuadra con la exportación.',
            'R2. El comentario del informe es claro y útil para dirección.',
            'R3. Los 5 casos sembrados aparecen en la lista de control.',
            'R4. El registro muestra una aprobación por cada respuesta enviada.',
          ],
          fallo: 1, porque: '«Claro y útil» no dice cómo se comprueba: cada persona lo juzgará distinto.', arreglo: 'Aceptación: lo revisa una persona con una rúbrica de tres criterios (cifra citada, causa probable, siguiente paso) y aprueba 2 de 2 informes.' },
      ],
      llevate: 'SPEC.md con requisitos numerados, cada uno con su evidencia; y siempre datos, legal, dependencia de la IA y fuera de alcance.',
    },
  ],

  taller: {
    intro: 'Primero, convierte una idea vaga en un caso. Después, tu partida y tu SPEC.md.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta idea como el caso del proyecto final, en una frase.',
        original: 'Quiero hacer algo con IA para el equipo de RR. HH. que ahorre tiempo.',
        modelo: 'Asistente de RR. HH. (datos ficticios): el informe mensual de rotación pasa de 16 h a menos de 3 h con cifras cuadradas, y el buzón de consultas de 14 a menos de 6 min por consulta, con aprobación humana antes de enviar.',
        mira: [
          'Proceso concreto.',
          'Cifra de partida y resultado esperado.',
          'Qué control tiene.',
          'Datos ficticios.',
        ] },
    ],
  },

  practica: [
    ['Tu caso en una frase', 'Escríbelo con proceso, usuarios, cifra de partida y resultado esperado.', 10],
    ['Mide o estima', 'Rellena la tabla de partida; marca lo estimado.', 20],
    ['SPEC.md', 'Deja que Claude te entreviste (plantilla de la lección 10.5) hasta tener la especificación completa.', 60],
  ],
  entregable: {
    titulo: 'La especificación de tu caso insignia',
    enunciado: 'Elige tu caso (el asistente de RR. HH. o uno propio que cumpla los cinco criterios), mide su situación de partida y escribe SPEC.md con la plantilla. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El caso en una frase.',
      'La tabla de partida, con lo medido y lo estimado marcado.',
      'SPEC.md con al menos cuatro requisitos, cada uno con su criterio de aceptación.',
    ],
    rubrica: [
      ['Caso', 'Idea vaga o semáforo rojo.', 'Cumple los cinco criterios y cabe en ocho semanas.', 'Y explica por qué descartaste otro caso.'],
      ['Partida', 'Sin cifras.', 'Volumen, tiempo y errores con su método.', 'Y lo estimado marcado, con plan para medirlo.'],
      ['Requisitos', 'Deseos sin comprobación.', 'Cada requisito con evidencia comprobable.', 'Y al menos uno con casos sembrados.'],
      ['Límites', 'Faltan datos, legal o dependencia de la IA.', 'Los cuatro apartados completos.', 'Y un fuera de alcance que protege el calendario.'],
    ],
    revisar: 'Actúa como jefe de proyecto exigente que va a aprobar el arranque de un proyecto con IA. Evalúa esta especificación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<especificacion>\n[pega aquí tu caso, la tabla de partida y SPEC.md]\n</especificacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué requisito no podrías aceptar tal como está escrito.',
  },

  errores: [
    ['Un caso enorme o que decide sobre personas.', 'Recortarlo a ocho semanas y en verde.'],
    ['Empezar sin cifras de partida.', 'Medir o estimar, y marcarlo.'],
    ['Requisitos sin forma de comprobarlos.', 'Una evidencia por requisito.'],
    ['Datos reales «solo para probar».', 'Ficticios siempre.'],
  ],
  esencial: {
    resumen: [
      'Caso insignia: frecuente, medible, IA donde aporta, riesgo controlable y demostrable sin datos reales.',
      'La fase 1 mide y especifica; no construye.',
      'Partida con su método; lo estimado, marcado.',
      'SPEC.md: requisitos con criterio de aceptación, y datos, legal, dependencia de la IA y fuera de alcance.',
    ],
    tabla: { titulo: 'Si te pasa esto en la fase 1…', cab: ['Si…', 'Haz esto'], filas: [
      ['Tu caso decide sobre personas', 'Cámbialo o déjalo en sugerencia con decisión humana (semáforo ámbar).'],
      ['No puedes medir la situación actual', 'Estima con tu experiencia y márcalo como estimación.'],
      ['Necesitas datos', 'Una exportación ficticia (fase 3); nunca datos reales.'],
      ['El caso es enorme', 'Recórtalo a lo que puedas terminar en 6-8 semanas.'],
      ['Tu puesto no es de RR. HH.', 'El equivalente en tu área, o un proyecto personal con los mismos criterios.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'SPEC.md del proyecto final', uso: 'Documento base del proyecto.',
        texto: '# [Nombre del proyecto]\n## Problema y situación de partida\n- [proceso]: [tiempo/volumen/errores hoy] (medido / estimado)\n## Usuarios\n- [perfil]: [qué hará]\n## Requisitos\nR1. [requisito] — Aceptación: [evidencia comprobable]\nR2. [...]\n## Datos\n- Solo datos ficticios con forma de exportación del sistema de RR. HH.: [columnas]\n## Legal y riesgos\n- Semáforo: [verde/ámbar] porque [...]; DPD / comité: [no aplica / previsto]\n## Dependencia de IA\n- IA dentro en: [pasos]; plan B: [...]; coste estimado: [...]\n## Fuera de alcance\n- [...]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Situación de partida', uso: 'Para medir antes de construir.',
        texto: 'Proceso | Volumen | Tiempo por unidad | Errores | Fuente (medido/estimado)\nInforme de rotación | 1/mes | [h] | [n/trimestre] | [...]\nBuzón de consultas | [n]/semana | [min] | [...] | [...]' },
    ],
  },
  repaso: [
    ['¿Qué cinco criterios debe cumplir el caso?', 'Frecuente, medible, IA donde aporta, riesgo controlable y demostrable sin datos reales.'],
    ['¿Qué se entrega en la fase 1?', 'El caso en una frase, la situación de partida y SPEC.md con criterios comprobables.'],
    ['¿Qué haces con una cifra de partida que no puedes medir?', 'Estimarla con tu experiencia, marcarla como estimación y medirla cuando puedas.'],
    ['¿Qué cuatro apartados no faltan en SPEC.md?', 'Datos, legal y riesgos, dependencia de la IA y fuera de alcance.'],
  ],
  masAlla: [
    ['Alternativas de caso', 'Otros casos que cumplen los criterios: el cuadro de mando de absentismo con comentarios revisados; un asistente de políticas internas que responde con citas; la clasificación de comentarios de la encuesta de clima con evaluación. En otros puestos: el cierre mensual con conciliación automática (finanzas) o el informe de incidencias semanal (operaciones).'],
    ['Un proyecto personal', 'Si prefieres no usar nada de tu trabajo, un proyecto propio también vale (esta academia es uno): lo importante es que tenga partida, requisitos comprobables y resultado medido.'],
  ],
  glosario: [
    ['Caso insignia', 'El proyecto principal de tu portafolio, que demuestra tu criterio de principio a fin.'],
    ['Línea base', 'Las cifras de partida de un proceso, medidas con un método repetible.'],
    ['Criterio de aceptación', 'La evidencia comprobable que demuestra que un requisito se cumple.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
