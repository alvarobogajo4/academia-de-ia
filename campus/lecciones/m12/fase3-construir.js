// Lección 12.3 · Fase 3 del proyecto final — formato v7 (docs/plan-v7.md; migrada el 2026-12-03).
// Hilo: el asistente de RR. HH. se construye por fases cortas dirigiendo agentes, con datos ficticios y evidencia en cada fase.
// Integra 05.1-05.5, 06.4, 06.11-06.12, 09.3 y 10.1-10.6.
window.LECCIONES_V5['12-03'] = {
  id: '12-03', modulo: '12', orden: 3, formato: 7,
  titulo: 'Fase 3 · Construir por fases con agentes',
  subtitulo: 'Esqueleto, datos ficticios, P1 y P2: cada fase con su evidencia, su commit y su entrada de bitácora',
  minutos: 27, minPractica: 240, dominios: ['D2', 'D5'],
  aprender: [
    ['Montar el esqueleto y planificar fases', 'CLAUDE.md, permisos, hook y git; fases cortas con su evidencia.'],
    ['Preparar datos ficticios realistas', 'Con la forma de la exportación del sistema de RR. HH., casos sembrados y nadie real.'],
    ['Dirigir y dejar rastro', 'Plan, evidencia, cuatro preguntas, commit y bitácora en cada fase.'],
  ],

  apertura: {
    encargo: [
      'El diseño del asistente de RR. HH. está revisado: dos partes, la IA en dos pasos, un control por riesgo y plan B. Toca construir, y tu papel no es escribir código: es <strong>dirigir y revisar</strong>.',
      'La tentación es abrir Claude Code y pedir «construye el asistente completo». Saldría algo en una tarde, y no sabrías qué hace ni podrías contarlo. En esta fase lo construyes en cinco fases cortas, cada una con su prueba.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué cierra cada fase de construcción?',
        o: [
          ['Que el agente diga «hecho»', false, '«Hecho» no es evidencia. Sesión 1.'],
          ['La evidencia, el commit y la entrada de bitácora', true, 'Una fase, una evidencia, un commit, y la bitácora al día. Sesiones 1 y 3.'],
          ['Terminar todo y probarlo al final', false, 'Un fallo al final es del tamaño de todo el proyecto.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Fases', minutos: 9,
      recuerda: { h: 'ciclo',
        p: 'Vas a pasar semanas construyendo con un agente. Según 10.1, ¿de qué tamaño es el error más grande que puedes cometer?',
        r: 'Del tamaño de un ciclo: pedir, plan, actuar, comprobar y guardar, un cambio cada vez. Por eso las fases son cortas y cada una se guarda.' },
      titulo: 'El esqueleto y las fases',
      pregunta: '¿En qué orden se construye y cuándo está terminada cada parte?',
      problema: 'Tienes SPEC.md y el diseño. No sabes por dónde empezar, y un encargo enorme al agente te asusta con razón.',
      idea: [
        'Primero el <strong>esqueleto</strong> (lección 05.1): carpetas, CLAUDE.md con las reglas del proyecto, permisos mínimos, un <strong>hook que protege los originales</strong> (06.11) y git. Antes de la primera línea de lógica, el proyecto ya impone lo que no puede fallar.',
        'Después, <strong>fases cortas</strong> de una o dos sesiones (05.5), cada una con un resultado y una <strong>evidencia</strong> que se pide en el encargo: el hook bloquea una edición, la prueba de cuadre pasa, seis casos del buzón dan lo esperado. Primero P1, que es más sencillo y te da confianza; después P2.',
      ],
      visual: { tipo: 'flujo', titulo: 'Las fases de construcción del asistente', items: [
        ['0 · Esqueleto', 'Carpetas, CLAUDE.md, permisos, hook y git. Evidencia: editar un original queda bloqueado'],
        ['1 · Datos ficticios', '300 empleados ficticios. Evidencia: columnas como el sistema de RR. HH. y nadie real'],
        ['2 · Cálculo (P1)', 'Rotación y absentismo por área con fórmulas. Evidencia: la prueba de cuadre pasa'],
        ['3 · Informe (P1)', 'Informe con comentario. Evidencia: generado y revisado por ti'],
        ['4 · Buzón (P2)', 'Clasificar, validar, aprobar y registrar. Evidencia: tres casos normales y tres raros'],
      ] },
      porDentro: [
        'Una fase corta tiene dos ventajas: si algo falla, sabes dónde, y si hay que deshacer, pierdes poco. Por eso cada fase acaba en un <strong>commit</strong> con un mensaje que diga qué se hizo; el historial de git se convierte en la historia del proyecto.',
        'En cada fase, el agente trabaja en <strong>modo plan</strong> primero (06.4): te enseña qué va a hacer, lo apruebas o lo corriges, y solo entonces actúa. Corregir un plan cuesta un minuto; corregir lo construido, una tarde.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Construye el asistente de RR. HH. completo».',
         '«Fase 2: calcula rotación y absentismo por área desde datos/originales con fórmulas. Plan primero. Terminado cuando la prueba de cuadre pase: total de empleados igual a la exportación y cada exclusión con motivo. No toques nada fuera de calculo/».',
         'una fase, su evidencia y sus límites en el encargo.'],
      ] },
      dilo: {
        termino: 'Entrega incremental', en: 'incremental delivery',
        define: 'Construir un sistema en partes pequeñas, cada una terminada, comprobada y guardada antes de empezar la siguiente.',
        equipo: 'Vamos por fases: cada una con su prueba antes de seguir.',
        tecnico: 'Iteraciones cortas con criterio de terminado, evidencia ejecutable y commit por fase.',
        direccion: 'Cada semana hay una parte terminada y comprobada, no un todo a medias.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena las fases de construcción.',
          pasos: [
            ['Esqueleto', 'CLAUDE.md, permisos, hook y git.'],
            ['Datos ficticios', 'la exportación con casos sembrados.'],
            ['Cálculo', 'indicadores con fórmulas y cuadre.'],
            ['Informe', 'con el comentario revisado.'],
            ['Buzón', 'clasificar, validar, aprobar y registrar.'],
          ] },
      ],
      llevate: 'Esqueleto primero; después fases cortas, cada una con su evidencia pedida en el encargo y su commit.',
    },
    {
      id: 's2', corto: 'Datos ficticios', minutos: 9,
      recuerda: { h: 'formato',
        p: 'La exportación ficticia la leerá tu código, no una persona. Según 02.5, ¿qué tiene que cumplir su formato?',
        r: 'Siempre la misma forma (columnas, orden, formato de fecha) y una regla para lo que falta, por ejemplo celda vacía si el empleado sigue activo.' },
      titulo: 'Datos ficticios que parecen reales',
      pregunta: '¿Cómo se prueba un sistema de RR. HH. sin usar a nadie real?',
      problema: 'Para calcular la rotación necesitas una exportación. La real tiene datos de personas y no puede salir de la empresa ni entrar en tu portafolio.',
      idea: [
        'Generas una <strong>exportación ficticia</strong> con la forma de la del sistema de RR. HH.: las mismas columnas, el mismo formato de fecha, una distribución creíble (cinco áreas, rotación anual entre el 8 % y el 15 %). Identificadores inventados (E-000001…), sin nombres ni documentos de identidad.',
        'Y le añades <strong>casos sembrados</strong>: errores puestos a propósito (una fecha mal formada, un área vacía, una baja anterior al alta) que tu sistema debe detectar. Son la evidencia del requisito R2 y una de las mejores historias para una entrevista: «sembré cinco errores y el sistema encontró los cinco».',
      ],
      porDentro: [
        'Antes de usarlos, <strong>revisa los datos ficticios</strong>: que no se haya colado un nombre, un documento o un dato real, aunque sea «de ejemplo». Un portafolio con datos de personas reales invalida todo el proyecto.',
        'El generador también se guarda (un script o el prompt con el que se hizo) y la lista de casos sembrados va en un archivo aparte. Así cualquiera puede regenerar los datos y comprobar que el sistema los detecta.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El encargo de la exportación ficticia',
        situacion: 'Fase 1, con el esqueleto ya montado y el hook protegiendo datos/originales salvo para esta fase.',
        decisiones: [
          ['¿Qué columnas?', 'Las mínimas para la rotación y el absentismo: código, área, puesto, alta, baja, tipo de baja, jornada y centro.'],
          ['¿Cómo de realista?', 'Cinco áreas y rotación anual entre el 8 % y el 15 %: lo bastante para que el informe tenga sentido.'],
          ['¿Qué errores siembro?', 'Cinco, distintos, listados en un archivo aparte para comprobar después que aparecen todos.'],
        ],
        resultado: { nombre: 'Generar una exportación ficticia',
          texto: 'Genera datos/originales/exportacion_ficticia.csv con 300 empleados FICTICIOS con la forma de una exportación de un HRIS:\nColumnas: id_empleado (E-000001…), area, puesto, fecha_alta (dd/mm/aaaa), fecha_baja (vacía si activo), tipo_baja (voluntaria/no voluntaria/vacía), jornada, centro.\nSin nombres ni documentos de identidad. Distribución realista: 5 áreas, rotación anual entre 8 % y 15 %.\nIncluye 5 casos raros a propósito (fecha mal formada, área vacía, baja anterior al alta…) y lístalos en datos/casos_raros.md.\nNo modifiques nada fuera de datos/.' },
        clave: 'columnas mínimas, sin identificar a nadie, errores sembrados y listados, y límites claros.' },
      dilo: {
        termino: 'Datos sintéticos', en: 'synthetic data',
        define: 'Datos inventados con la forma y la distribución de los reales, sin ninguna persona real, para construir y probar un sistema.',
        equipo: 'Probamos con una exportación inventada que se parece a la de verdad, con errores puestos a propósito.',
        tecnico: 'Dataset sintético con el esquema del HRIS, distribución plausible y casos de prueba sembrados.',
        direccion: 'Lo hemos construido y probado sin tocar un solo dato de la plantilla.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Puede ir en la exportación ficticia?',
          cajas: ['Sí', 'No'],
          items: [
            ['id_empleado E-000137, área Logística, alta 03/02/2021', 0, 'Inventado y con la forma correcta.'],
            ['El nombre de una compañera «para que parezca real»', 1, 'Una persona real: invalida el portafolio.'],
            ['Una baja con fecha anterior al alta, a propósito', 0, 'Caso sembrado: el sistema debe detectarlo.'],
            ['Un número de documento de identidad con formato válido', 1, 'No hace falta y podría coincidir con alguien real.'],
          ] },
      ],
      llevate: 'Exportación ficticia con la forma de la real, casos sembrados y listados, y revisada para que no haya nadie real.',
    },
    {
      id: 's3', corto: 'Dirigir', minutos: 9,
      titulo: 'Dirigir, revisar y dejar rastro',
      pregunta: '¿Qué haces tú mientras el agente construye?',
      problema: 'En la fase 2 el total del informe no cuadra con la exportación: faltan 12 empleados. El agente propone «ajustar el cálculo» y ya lleva dos intentos.',
      idea: [
        'Dirigir es <strong>intervenir a tiempo</strong>: Esc si se desvía, diagnóstico antes de corregir y, tras dos correcciones fallidas sobre lo mismo, <strong>/clear y una petición nueva</strong> con lo aprendido (10.4). Y revisar sin leer código: la evidencia y las <strong>cuatro preguntas</strong> de la lección 10.3 (qué ha cambiado, qué podría romperse, qué datos toca y qué no ha comprobado).',
        'Cada fase se cierra con tres cosas: <strong>evidencia</strong>, <strong>commit</strong> y una entrada de <strong>bitácora</strong>: qué se hizo, qué falló y cómo se resolvió, y qué decidiste con su alternativa descartada. La bitácora es la materia prima de tu caso de estudio: lo que no anotes ahora, no lo recordarás en la fase 5.',
      ],
      porDentro: [
        'Los 12 empleados que faltaban tenían la fecha de alta en otro formato (aaaa-mm-dd): el cálculo los descartaba sin avisar. El arreglo no fue «ajustar el cálculo», sino una regla en CLAUDE.md (formato de fecha único y aviso de filas descartadas) y una comprobación que lo impone. Lo corregido dos veces pasa a una regla o a un candado.',
        'Anotar los fallos no es confesar errores: es la parte más valiosa del caso. «La fase 2 falló en el cuadre por un formato de fecha; añadí una comprobación que ahora lo detecta» demuestra exactamente el criterio que buscan.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Bitácora: «Fase 2 hecha».',
         'Bitácora: «Fase 2 · Cálculo. Evidencia: prueba de cuadre, 300 de 300. Falló: 12 filas descartadas por formato de fecha; regla en CLAUDE.md y aviso de filas descartadas. Decisión: fórmulas en Python en lugar de Excel, porque se prueban solas. Commit: "Cálculo de rotación y absentismo con cuadre"».',
         'evidencia, fallo, decisión con alternativa y commit: material para el caso de estudio.'],
      ] },
      dilo: {
        termino: 'Registro de decisiones', en: 'decision log',
        define: 'Anotación breve de cada decisión del proyecto, con la alternativa descartada y el porqué, junto a lo que falló y cómo se resolvió.',
        equipo: 'En cada fase apuntamos qué decidimos, qué descartamos y qué falló.',
        tecnico: 'Decision log por iteración, con trade-offs, incidencias y su remedio, enlazado a cada commit.',
        direccion: 'Cada decisión está documentada: sabemos por qué se hizo así y qué se descartó.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Dos correcciones fallidas y el total sigue sin cuadrar. ¿Qué haces?',
          o: [
            ['Una tercera corrección, más enfadada', false, 'El contexto ya está lleno de intentos fallidos: la tercera suele ir peor.'],
            ['/clear y una petición nueva con el diagnóstico: qué filas faltan y por qué', true, 'Empezar limpio con lo aprendido (lecciones 10.4 y 02.2).'],
            ['Dar la fase por buena y seguir', false, 'Sin cuadre no hay evidencia: el error llegaría al informe.'],
          ] },
      ],
      llevate: 'Esc a tiempo, diagnóstico antes de corregir, /clear tras dos fallos; y cada fase cerrada con evidencia, commit y bitácora.',
    },
  ],

  taller: {
    intro: 'Primero, convierte un cierre de fase pobre en uno útil. Después, construye tus fases.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este cierre de fase.',
        original: 'Fase 4 terminada. El buzón funciona.',
        modelo: 'Fase 4 · Buzón (P2) · [fecha]\nEvidencia: 3 consultas normales bien clasificadas; 3 raras (sin categoría, con instrucciones escondidas, JSON inválido) → bandeja manual las 3.\nCuatro preguntas: archivos cambiados 2; podría romperse: categorías nuevas → lista cerrada; datos: ninguno real; no comprobado: volumen alto → pendiente para la fase 4 de medición.\nFalló: el JSON traía texto antes de la llave → validación más estricta.\nDecisión: lista cerrada de 6 categorías en lugar de texto libre, porque se valida.\nCommit: "Buzón: clasificación, validación, aprobación y registro".',
        mira: [
          'Evidencia con casos raros.',
          'Las cuatro preguntas.',
          'Qué falló y cómo se resolvió.',
          'Decisión con alternativa y commit.',
        ] },
    ],
  },

  practica: [
    ['Esqueleto y datos', 'Fases 0 y 1 con sus evidencias, su commit y su entrada de bitácora.', 60],
    ['P1', 'Fases 2 y 3 del informe, con la prueba de cuadre.', 90],
    ['P2', 'Fase 4 del buzón con tres casos normales y tres raros.', 90],
  ],
  entregable: {
    titulo: 'Tu caso insignia construido',
    enunciado: 'Construye tu caso por fases con la plantilla de esta lección: esqueleto, datos ficticios y las partes del diseño. Cierra cada fase con evidencia, commit y entrada de bitácora. Después, revisa el conjunto con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El repositorio con un commit por fase y mensajes claros.',
      'Los datos ficticios, la lista de casos sembrados y su generador.',
      'La bitácora: una entrada por fase con evidencia, fallo y decisión.',
    ],
    rubrica: [
      ['Fases', 'Todo en una o dos sesiones.', 'Fases cortas, cada una con evidencia y commit.', 'Y el encargo de cada fase dice cuándo está terminada.'],
      ['Datos', 'Datos reales o sin revisar.', 'Ficticios, revisados, con la forma de los reales.', 'Y casos sembrados que el sistema detecta.'],
      ['Dirección', 'Acepta «hecho».', 'Evidencia y cuatro preguntas en cada fase.', 'Y lo corregido dos veces convertido en regla o candado.'],
      ['Rastro', 'Bitácora al final o inexistente.', 'Una entrada por fase con lo que falló.', 'Y cada decisión con su alternativa descartada.'],
    ],
    revisar: 'Actúa como jefe técnico que revisa cómo se ha construido un proyecto con IA antes de que pase a medición. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<construccion>\n[pega aquí el historial de commits, la bitácora y la lista de casos sembrados]\n</construccion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué fase revisarías tú otra vez y por qué.',
  },

  errores: [
    ['Todo en una sesión.', 'Fases cortas con su evidencia.'],
    ['Datos reales «de ejemplo».', 'Ficticios y revisados.'],
    ['Una tercera corrección sobre lo mismo.', '/clear y petición nueva con el diagnóstico.'],
    ['Bitácora al final.', 'Al cerrar cada fase.'],
  ],
  esencial: {
    resumen: [
      'Esqueleto primero: CLAUDE.md, permisos, hook que protege los originales y git.',
      'Datos ficticios con la forma de los reales, casos sembrados y nadie real.',
      'Fases cortas: plan, evidencia, cuatro preguntas y commit.',
      'Lo corregido dos veces, a una regla o un candado; y la bitácora en cada fase.',
    ],
    tabla: { titulo: 'Si te pasa esto construyendo…', cab: ['Si…', 'Haz esto'], filas: [
      ['El agente se desvía', 'Esc y redirige.'],
      ['Dos correcciones fallidas', '/clear y petición nueva con lo aprendido.'],
      ['Una cifra no cuadra', 'Diagnostica antes de corregir (lección 10.6).'],
      ['El mismo fallo vuelve', 'Regla en CLAUDE.md o comprobación que lo imponga.'],
      ['Termina una fase', 'Evidencia, cuatro preguntas, commit y bitácora.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Generar una exportación ficticia', uso: 'Fase 1: datos para el proyecto sin personas reales.',
        texto: 'Genera datos/originales/exportacion_ficticia.csv con 300 empleados FICTICIOS con la forma de una exportación de un HRIS:\nColumnas: id_empleado (E-000001…), area, puesto, fecha_alta (dd/mm/aaaa), fecha_baja (vacía si activo), tipo_baja (voluntaria/no voluntaria/vacía), jornada, centro.\nSin nombres ni documentos de identidad. Distribución realista: 5 áreas, rotación anual entre 8 % y 15 %.\nIncluye 5 casos raros a propósito (fecha mal formada, área vacía, baja anterior al alta…) y lístalos en datos/casos_raros.md.\nNo modifiques nada fuera de datos/.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Entrada de bitácora por fase', uso: 'Al cerrar cada fase.',
        texto: 'Fase [n] · [fecha]\nObjetivo: [...]\nEvidencia: [prueba / captura / cifra]\nQué falló y cómo se resolvió: [...]\nDecisión tomada y alternativa descartada: [...]\nCommit: [mensaje]' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Encargo de una fase del proyecto final', uso: 'Al empezar cada fase.',
        texto: 'Fase [n] · [nombre]. Lee SPEC.md y progreso.md.\nObjetivo: [resultado de la fase].\nPrimero, el plan: qué archivos tocarás y cómo lo comprobarás. Espera mi visto bueno.\nTerminado cuando: [evidencia concreta].\nNo toques: [carpetas o archivos fuera de la fase].\nAl terminar: la evidencia, las respuestas a las cuatro preguntas (qué has cambiado, qué podría romperse, qué datos toca, qué no has comprobado) y la propuesta de mensaje de commit.' },
    ],
  },
  repaso: [
    ['¿Qué incluye el esqueleto del proyecto?', 'Carpetas, CLAUDE.md, permisos, hook que protege los originales y git.'],
    ['¿Qué tres cosas cierran cada fase?', 'La evidencia, el commit y la entrada de bitácora.'],
    ['¿Para qué sirven los casos sembrados?', 'Para comprobar que el sistema detecta errores conocidos: son la evidencia de un requisito.'],
    ['¿Qué haces tras dos correcciones fallidas sobre lo mismo?', '/clear y una petición nueva con el diagnóstico y lo aprendido.'],
  ],
  masAlla: [
    ['Los casos raros a propósito', 'Incluir datos mal formados en la exportación ficticia te permite demostrar que tu sistema los detecta: es una evidencia potente en una entrevista.'],
    ['Si tu caso no es de RR. HH.', 'El método es el mismo: datos ficticios con la forma de los reales de tu área (un mayor contable, un registro de incidencias), casos sembrados y fases con evidencia.'],
  ],
  glosario: [
    ['Datos ficticios', 'Datos inventados con la forma de los reales, sin ninguna persona real.'],
    ['Caso sembrado', 'Error puesto a propósito en los datos de prueba para comprobar que el sistema lo detecta.'],
    ['Registro de decisiones', 'Anotación de cada decisión con su alternativa descartada y su porqué.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · Hooks guide', 'https://code.claude.com/docs/en/hooks-guide'],
  ],
};
