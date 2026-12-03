// Lección 12.5 · Fase 5 del proyecto final — formato v7 (docs/plan-v7.md; migrada el 2026-12-03).
// Hilo: el asistente de RR. HH. medido se deja gobernado y se cuenta: caso de estudio, demo de 5 minutos, LinkedIn y entrevista.
// Integra 08.3, 08.5, 09.5, 09.7 y el modo entrevista. Nada de la empresa en lo público.
window.LECCIONES_V5['12-05'] = {
  id: '12-05', modulo: '12', orden: 5, formato: 7,
  titulo: 'Fase 5 · Gobierno, caso de estudio y presentación',
  subtitulo: 'Dejarlo listo para que otra persona lo mantenga y contarlo en 5 minutos, en LinkedIn y en una entrevista',
  minutos: 26, minPractica: 120, dominios: ['D1', 'D5'],
  aprender: [
    ['Dejarlo gobernado', 'Fichas, responsable, suplente, avisos y revisión: que funcione sin ti.'],
    ['Contarlo en cinco minutos', 'Caso de estudio y demo adaptados a quien escucha.'],
    ['Hacerlo visible sin exponer nada', 'Publicación con cifras y criterio, y las preguntas difíciles ensayadas.'],
  ],

  apertura: {
    encargo: [
      'El asistente de RR. HH. está medido y aceptado: 13 de 14 requisitos, un pendiente con plan. Queda la última pregunta de cualquier proyecto serio: si mañana cambias de puesto o te vas de vacaciones un mes, <strong>¿sigue funcionando?</strong>',
      'Y después, contarlo: a tu responsable en una reunión, a dirección en cinco minutos, en LinkedIn y en una entrevista donde te preguntarán por qué lo hiciste así. Esta fase cierra el proyecto y el máster.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'En una entrevista te preguntan: «¿Por qué no entrenaste un modelo propio para clasificar las consultas?». ¿Mejor respuesta?',
        o: [
          ['«No sabía cómo hacerlo»', false, 'Honesto, pero no demuestra criterio.'],
          ['«Con un prompt y una lista cerrada acerté el 92 % en 50 casos; entrenar exigía muchos más ejemplos y mantenimiento, y no compensaba»', true, 'Decisión con alternativa descartada y evidencia medida. Sesión 3.'],
          ['«Es más moderno usar prompts»', false, 'Una moda no es un motivo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Gobierno', minutos: 9,
      titulo: 'Que funcione sin ti',
      pregunta: '¿Qué necesita otra persona para mantenerlo?',
      problema: 'Todo lo que sabe el asistente está en tu cabeza y en tu cuenta: los flujos se conectan con tu usuario, los errores te llegan a ti y nadie más sabe cómo se regenera el informe.',
      idea: [
        'Un proyecto terminado <strong>funciona sin ti</strong>. Cada parte tiene una <strong>ficha de una página</strong> (qué hace, qué datos toca, dónde está la IA, qué hacer si falla), un <strong>responsable y un suplente</strong>, conexiones con <strong>cuentas de servicio</strong> en lugar de tu usuario, <strong>avisos de error</strong> a un buzón del equipo y una <strong>revisión mensual</strong> con fecha (lección 09.7).',
        'Esa documentación no es burocracia: es lo que permite que el sistema sobreviva a tu siguiente proyecto. Y es una prueba de profesionalidad que pocas personas enseñan en una entrevista.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las piezas del gobierno del asistente', items: [
        ['Ficha por parte', 'Qué hace, datos, IA, plan B y a quién avisar.', 'Que se entienda sin ti'],
        ['Responsable y suplente', 'Dos personas que saben mantenerlo.', 'Que no dependa de una'],
        ['Cuentas de servicio y avisos', 'Conexiones que no son de una persona; errores al buzón del equipo.', 'Que no caiga si te vas'],
        ['Revisión mensual', 'Cifras, fallos, coste y la evaluación de la IA otra vez.', 'Que no se degrade sin que nadie lo vea'],
      ] },
      porDentro: [
        'La revisión mensual incluye volver a pasar el <strong>conjunto de evaluación</strong> de la fase 4: un cambio en el modelo o en las consultas puede bajar el acierto sin que nadie lo note. También revisa los avisos de obsolescencia del modelo que uses (lección 07.4).',
        'El inventario de sistemas con IA del área (lección 09.7) recoge este proyecto con su responsable y su fecha de revisión. Es lo que pedirá cualquier auditoría o comité de IA.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Si falla algo, me escriben».',
         'Ficha del buzón: qué hace, datos que toca, dónde está la IA, plan B (bandeja manual) · responsable y suplente · conexión con cuenta de servicio · avisos al buzón del equipo · revisión el primer lunes de cada mes con la evaluación de 50 casos.',
         'cualquiera del equipo sabe qué hacer.'],
      ] },
      dilo: {
        termino: 'Gobierno de un sistema con IA', en: 'AI system governance',
        define: 'Las reglas y responsables que mantienen un sistema con IA documentado, vigilado y revisado, aunque cambie quien lo construyó.',
        equipo: 'Tiene ficha, responsable y suplente, y se revisa cada mes: no depende de una persona.',
        tecnico: 'Ownership con backup, service accounts, alertas a buzón compartido, runbook y eval de regresión mensual.',
        direccion: 'Está inventariado, con responsable y revisión mensual: sobrevive a cambios de equipo.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Ayuda a que funcione sin ti?',
          cajas: ['Sí', 'No'],
          items: [
            ['El flujo conectado con una cuenta de servicio', 0, 'No cae si tu usuario se desactiva.'],
            ['Los avisos de error a tu correo personal', 1, 'Si no estás, nadie se entera.'],
            ['Una ficha con el plan B y a quién avisar', 0, 'Cualquiera sabe actuar.'],
            ['Las instrucciones para regenerar el informe solo en tu cabeza', 1, 'Dependencia de una persona.'],
          ] },
      ],
      llevate: 'Ficha por parte, responsable y suplente, cuentas de servicio, avisos al equipo y revisión mensual con la evaluación.',
    },
    {
      id: 's2', corto: 'Caso y demo', minutos: 9,
      recuerda: { h: 'piezas',
        p: 'Vas a contar el proyecto a dirección y, otro día, a un perfil técnico. Según 02.1, ¿qué pieza del contexto decide cómo lo cuentas?',
        r: 'Para qué se usará y quién lo lee: lo que rinde más. Dirección quiere decisión y cifras; un perfil técnico, arquitectura y controles.' },
      titulo: 'El caso de estudio y la demo de cinco minutos',
      pregunta: '¿Cómo se cuenta todo el proyecto en cinco minutos?',
      problema: 'Tienes SPEC.md, el diseño, la bitácora, la evaluación y el acta. Es material para una hora, y tu responsable te ofrece cinco minutos en la reunión de dirección.',
      idea: [
        'Primero, el <strong>caso de estudio</strong> de dos páginas con la plantilla de la lección 08.5: problema con cifras, decisiones con su alternativa descartada, riesgos y cómo se controlaron, resultados medidos y lo aprendido. Casi todo sale de tus entregables: la partida y SPEC.md (fase 1), el diseño (fase 2), la bitácora (fase 3) y los resultados (fase 4).',
        'Después, la <strong>demo de cinco minutos</strong>: problema y cifra de partida, la arquitectura en una imagen, una demostración en vivo, y los controles y resultados con el pendiente. Se adapta a quien escucha: a dirección, decisiones y cifras; a un perfil técnico, arquitectura y controles. Y se ensaya dos veces con reloj.',
      ],
      visual: { tipo: 'tabla', titulo: 'La demo de 5 minutos', ancho: 620, cab: ['Minuto', 'Qué cuentas'], filas: [
        ['0-1', 'El problema y la cifra de partida'],
        ['1-2', 'La arquitectura en una imagen: qué hace la IA y qué no'],
        ['2-3', 'En vivo: un informe y una consulta con su aprobación'],
        ['3-5', 'Controles clave, resultados medidos, el pendiente y qué harías distinto'],
      ] },
      porDentro: [
        'La demo en vivo puede fallar. Ten preparada una grabación corta o capturas del mismo recorrido: si algo se cae, lo enseñas y dices qué hace el plan B. Bien contado, hasta un fallo en vivo demuestra que el diseño funciona.',
        'Empieza por el problema, no por la tecnología. «El informe costaba 16 horas al mes y llegaba con errores a dirección» engancha más que «he montado un flujo con Power Automate y Claude».',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Minuto 1: «He usado Claude Code, Python, Power Automate y un prompt con JSON…».',
         'Minuto 1: «El informe de rotación costaba 16 horas al mes y en un trimestre llegó tres veces con errores a dirección. Hoy cuesta 2,5 horas y cuadra solo. Os enseño cómo, y qué no hace la IA».',
         'el problema y el resultado primero; la herramienta, después y solo si importa.'],
      ] },
      dilo: {
        termino: 'Demo de cinco minutos', en: 'five-minute demo',
        define: 'Presentación breve de un proyecto que va del problema al resultado medido, con una demostración en vivo y los controles, adaptada a quien escucha.',
        equipo: 'Cinco minutos: qué pasaba, cómo lo resolvimos, cómo funciona y qué hemos ganado.',
        tecnico: 'Walkthrough de la arquitectura, controles deterministas, evaluación y limitaciones.',
        direccion: 'Problema, decisión, resultado medido y riesgo controlado, en cinco minutos.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena la demo de cinco minutos.',
          pasos: [
            ['El problema y la cifra de partida', 'qué pasaba y cuánto costaba.'],
            ['La arquitectura', 'en una imagen: qué hace la IA y qué no.'],
            ['La demostración', 'un informe y una consulta con su aprobación.'],
            ['Controles y resultados', 'lo medido, el pendiente y qué harías distinto.'],
          ] },
      ],
      llevate: 'Caso de estudio de dos páginas y demo de cinco minutos: del problema al resultado, adaptada a quien escucha y ensayada.',
    },
    {
      id: 's3', corto: 'Contarlo', minutos: 8,
      recuerda: { h: 'datos',
        p: 'Vas a publicar el proyecto en LinkedIn. Según 02.6, ¿qué datos de tu empresa necesita la publicación?',
        r: 'Ninguno: la pregunta decide los datos, y para contarlo basta lo ficticio. Ni datos, ni capturas de sistemas internos, ni nombres de la empresa.' },
      titulo: 'LinkedIn y la entrevista: criterio, no entusiasmo',
      pregunta: '¿Cómo se cuenta fuera sin exponer nada y cómo se responden las preguntas difíciles?',
      problema: 'Tu primer borrador para LinkedIn empieza con «¡He creado un asistente con IA increíble!» y lleva una captura del flujo con el nombre del buzón de la empresa.',
      idea: [
        'La <strong>publicación</strong> cuenta lo mismo que la demo, en corto: el problema, la <strong>decisión clave con su alternativa</strong>, el control que más importa, el resultado medido (con datos ficticios) y una lección honesta. Antes de publicar, la lista de la lección 09.5: ni datos, ni capturas de sistemas internos, ni nombres de la empresa.',
        'En la <strong>entrevista</strong> te preguntarán por qué no hiciste otra cosa, cómo mediste y qué harías distinto. Las respuestas ya están en tu bitácora: cada decisión con su alternativa descartada. Ensáyalas en el modo entrevista del campus y con la plantilla de preguntas difíciles. Si no sabes algo: «eso no lo medí, pero lo haría así…».',
      ],
      porDentro: [
        'Lo que aplicaste en tu trabajo real se cuenta como <strong>resultado, sin detalles</strong>: «apliqué el mismo método a un proceso de mi área y redujo el tiempo a la mitad». El proyecto con datos ficticios es el que se enseña entero.',
        'Las preguntas difíciles más frecuentes son cinco: por qué no X, cómo mediste, qué riesgos había, qué harías distinto y cuánto cuesta mantenerlo. Las cinco tienen respuesta en tus entregables de las fases 2 a 5.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«¡He creado un asistente con IA increíble que lo hace todo solo!» + captura del flujo de la empresa.',
         '«Proyecto final: un asistente de RR. HH. con datos ficticios. Decisión clave: un prompt con lista cerrada en lugar de entrenar un modelo, porque acertaba el 92 % en 50 casos. Control: ninguna respuesta sale sin aprobación. Resultado: de 14 a 5 min por consulta. Lo que aprendí: medir antes cambió la conversación».',
         'decisión, control y cifra; nada de la empresa.'],
      ] },
      dilo: {
        termino: 'Decisión con su alternativa', en: 'trade-off',
        define: 'Una elección explicada junto a la opción descartada y el motivo: lo que ganaste y lo que aceptaste perder.',
        equipo: 'Elegimos esto en lugar de aquello, por este motivo.',
        tecnico: 'Trade-off explícito: prompting con salida estructurada frente a fine-tuning, por coste, datos y mantenimiento.',
        direccion: 'Descartamos la opción más cara porque la sencilla daba el resultado, y lo medimos.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea del borrador de LinkedIn hay que quitar?',
          lineas: [
            'Problema: un informe mensual que costaba 16 horas.',
            'Decisión: fórmulas para calcular y la IA solo para redactar el comentario.',
            'Así se ve en nuestro sistema de RR. HH. [captura con la pantalla de la empresa]',
            'Resultado (datos ficticios): de 16 a 2,5 horas, medido en 2 ciclos.',
          ],
          fallo: 2, porque: 'Una captura de un sistema interno expone a la empresa y su configuración.', arreglo: 'Una imagen de la arquitectura dibujada por ti o una captura del proyecto con datos ficticios.' },
      ],
      llevate: 'Fuera, decisión, control y cifra con datos ficticios; en la entrevista, cada respuesta sale de tu bitácora.',
    },
  ],

  taller: {
    intro: 'Primero, convierte una publicación de entusiasmo en una de criterio. Después, la tuya.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta publicación de LinkedIn.',
        original: '¡He terminado mi proyecto final! Un asistente con IA increíble que lo automatiza todo en RR. HH. ¡El futuro ya está aquí! 🚀',
        modelo: 'He terminado mi proyecto final: un asistente de RR. HH. con datos ficticios.\n\nEl problema: el informe mensual costaba 16 horas y llegaba con errores.\nLa decisión clave: fórmulas para calcular y la IA solo para clasificar y redactar, porque los cálculos no pueden variar.\nEl control que más importa: ninguna respuesta sale sin aprobación de una persona.\nEl resultado (medido en 2 ciclos): de 16 a 2,5 horas y 0 errores.\nLo que aprendí: medir antes de construir cambió la conversación con dirección.',
        mira: [
          'Problema con cifra.',
          'Decisión con su porqué.',
          'Un control.',
          'Resultado con método y una lección honesta.',
        ] },
    ],
  },

  practica: [
    ['Fichas y caso de estudio', 'Escribe las fichas de gobierno y el caso de estudio de dos páginas.', 60],
    ['Demo', 'Prepara y ensaya dos veces, con reloj, la demo de cinco minutos.', 30],
    ['LinkedIn y entrevista', 'Borrador de publicación revisado con la lista de la 09.5 y 20 preguntas en el modo entrevista.', 30],
  ],
  entregable: {
    titulo: 'Tu caso insignia, gobernado y contado',
    enunciado: 'Cierra tu proyecto: fichas de gobierno de cada parte, caso de estudio de dos páginas, guion de la demo de cinco minutos y publicación de LinkedIn sin nada de la empresa. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Las fichas de gobierno: responsable, suplente, plan B, avisos y revisión.',
      'El caso de estudio de dos páginas y el guion de la demo.',
      'La publicación de LinkedIn y tus respuestas a cinco preguntas difíciles.',
    ],
    rubrica: [
      ['Gobierno', 'Depende de ti.', 'Ficha, responsable y suplente, avisos al equipo y revisión.', 'Y la revisión mensual repite la evaluación de la IA.'],
      ['Caso de estudio', 'Lista de lo que se hizo.', 'Problema, decisiones con alternativa, riesgos y resultados.', 'Y lo aprendido, honesto, con el pendiente.'],
      ['Demo', 'Larga y sobre herramientas.', 'Cinco minutos del problema al resultado.', 'Y adaptada a quien escucha, con plan B si falla en vivo.'],
      ['Visibilidad', 'Entusiasmo o datos de la empresa.', 'Decisión, control y cifra con datos ficticios.', 'Y las preguntas difíciles respondidas con evidencia.'],
    ],
    revisar: 'Actúa como tribunal de un máster profesional de IA formado por una directora de RR. HH., un arquitecto de IA y una responsable de seguridad. Evalúa el cierre de este proyecto con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<proyecto>\n[pega aquí las fichas de gobierno, el caso de estudio, el guion de la demo y la publicación]\n</proyecto>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, cada miembro del tribunal hace una pregunta difícil.',
  },

  errores: [
    ['El sistema depende de ti.', 'Fichas, suplente, cuentas de servicio y avisos al equipo.'],
    ['Demo larga y sobre herramientas.', 'Cinco minutos: problema, decisiones y cifras.'],
    ['Publicación sin cifras o con algo de la empresa.', 'Decisión, control y resultado con datos ficticios.'],
    ['Improvisar las preguntas difíciles.', 'Ensayarlas con la bitácora delante.'],
  ],
  esencial: {
    resumen: [
      'Gobernado: ficha por parte, responsable y suplente, cuentas de servicio, avisos y revisión mensual.',
      'Caso de estudio de dos páginas con lo que ya tienes de las fases 1 a 4.',
      'Demo de cinco minutos: problema, arquitectura, en vivo, controles y resultados; adaptada y ensayada.',
      'Fuera, criterio y cifras con datos ficticios; en la entrevista, respuestas de tu bitácora.',
    ],
    tabla: { titulo: 'Si te pasa esto al cerrar…', cab: ['Si…', 'Haz esto'], filas: [
      ['Hay algo de la empresa en el material', 'Quítalo: solo datos ficticios y resultados sin detalles.'],
      ['La demo pasa de cinco minutos', 'Recorta detalles técnicos; quédate con decisiones y cifras.'],
      ['La demo en vivo puede fallar', 'Grabación o capturas del mismo recorrido como plan B.'],
      ['Te preguntan algo que no sabes', '«Eso no lo medí, pero lo haría así…».'],
      ['Te cambias de puesto', 'Traspasa la responsabilidad con la ficha y una sesión con el suplente.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Publicación de LinkedIn del proyecto', uso: 'Para contar tu caso insignia.',
        texto: 'He terminado mi proyecto final de [máster/formación]: [nombre en una frase].\n\nEl problema: [proceso] costaba [cifra] cada [periodo].\nLa decisión clave: [decisión] en lugar de [alternativa], porque [motivo].\nEl control que más importa: [aprobación humana / datos ficticios / permisos mínimos].\nEl resultado (datos ficticios, medido con [método]): [antes] → [después].\nLo que aprendí: [una lección honesta].\n\n#IA #Automatización #PeopleAnalytics' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Ensayo de preguntas difíciles', uso: 'Para preparar la entrevista sobre tu proyecto.',
        texto: 'Te paso el caso de estudio de mi proyecto. Hazme, de una en una, las 8 preguntas más difíciles que haría un entrevistador técnico y uno de negocio (por qué no X, cómo mediste, qué riesgos, qué harías distinto, cuánto cuesta mantenerlo).\nTras cada respuesta mía: puntúa de 1 a 5 y dime qué faltó.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Guion de la demo de 5 minutos', uso: 'Para presentar el proyecto.',
        texto: 'Público: [dirección / técnico / equipo] · qué decide o qué quiere saber: [...]\n0-1 · Problema: [proceso] costaba [cifra]; [consecuencia]\n1-2 · Arquitectura: [imagen] · la IA hace [...] y no hace [...]\n2-3 · En vivo: [recorrido] · plan B si falla: [grabación / capturas]\n3-5 · Controles: [...] · Resultados: [antes → después, método] · Pendiente: [...] · Qué haría distinto: [...]' },
    ],
  },
  repaso: [
    ['¿Cuándo está terminado el proyecto?', 'Cuando otra persona puede mantenerlo con su documentación y tú puedes contarlo en cinco minutos con cifras.'],
    ['¿Qué estructura tiene la demo de cinco minutos?', 'Problema, arquitectura, demostración, y controles y resultados con el pendiente.'],
    ['¿Qué nunca va en la publicación?', 'Datos, capturas de sistemas internos o nombres de la empresa.'],
    ['¿De dónde salen las respuestas a las preguntas difíciles?', 'De tu bitácora: cada decisión con su alternativa descartada y su evidencia.'],
  ],
  masAlla: [
    ['Tu siguiente proyecto', 'Con este caso terminado, el siguiente puede ser el mismo método aplicado a otro proceso de tu área: cada uno suma una línea con resultado a tu CV.'],
    ['Venderlo a un cliente', 'El mismo caso de estudio, con el caso de negocio de la lección 08.3, es una propuesta: problema del cliente, piloto medido, coste completo y riesgos con su control.'],
  ],
  glosario: [
    ['Caso de estudio', 'Relato estructurado de un proyecto: problema, decisiones, riesgos, resultados y aprendizajes.'],
    ['Cuenta de servicio', 'Cuenta que no pertenece a una persona, para que una conexión no dependa de nadie en concreto.'],
    ['Decisión con su alternativa', 'Elección explicada junto a la opción descartada y el motivo.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Docs · Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'],
  ],
};
