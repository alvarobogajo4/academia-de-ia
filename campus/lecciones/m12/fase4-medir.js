// Lección 12.4 · Fase 4 del proyecto final — formato v7 (docs/plan-v7.md; migrada el 2026-12-03).
// Hilo: el asistente de RR. HH. ya funciona; ahora se mide igual que al principio, se evalúa la IA y se acepta criterio a criterio.
// Integra 04.A1, 07.1, 07.A2, 08.3 y 10.3-10.5. Todas las cifras son ficticias.
window.LECCIONES_V5['12-04'] = {
  id: '12-04', modulo: '12', orden: 4, formato: 7,
  titulo: 'Fase 4 · Evaluar y medir',
  subtitulo: 'Cifras de antes y después, calidad de la IA, coste y aceptación criterio a criterio',
  minutos: 26, minPractica: 90, dominios: ['D5'],
  aprender: [
    ['Medir el resultado', 'Antes y después con el mismo método, y cada cifra con cómo se midió.'],
    ['Evaluar la parte de IA', 'Un conjunto de casos con respuesta conocida, incluidos los raros.'],
    ['Sumar el coste y aceptar', 'Coste completo y acta de aceptación criterio a criterio, con los pendientes a la vista.'],
  ],

  apertura: {
    encargo: [
      'El asistente de RR. HH. funciona: el informe se genera y cuadra, y el buzón clasifica, valida y pide aprobación. Tu responsable pregunta: «¿y qué tal va?». Tu primera respuesta es «muy bien, ahorra mucho tiempo».',
      'Un proyecto sin cifras es una anécdota. En esta fase mides igual que en la fase 1, evalúas la IA con casos de respuesta conocida, sumas lo que cuesta y repasas SPEC.md requisito a requisito.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'La IA acierta la categoría en 46 de 50 consultas de prueba. ¿Cómo lo cuentas?',
        o: [
          ['«Funciona perfectamente»', false, 'No es verdad y no dice cómo lo sabes. Sesión 2.'],
          ['«92 % en 50 consultas etiquetadas; los 4 fallos son de este tipo y así los mejoraría»', true, 'Cifra con método y fallos con honestidad. Sesión 2.'],
          ['«Casi siempre acierta»', false, 'Una impresión no se puede comparar ni defender.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Resultado', minutos: 9,
      recuerda: { h: 'verificar',
        p: 'Vas a presentar «de 16 a 2,5 horas» a tu responsable. Según 01.5, ¿cómo se verifica una cifra antes de presentarla?',
        r: 'Según el riesgo: las cifras, con su cálculo y cuadradas contra la fuente. Y diciendo de dónde salen y cómo se midieron.' },
      titulo: 'Antes y después, con el mismo método',
      pregunta: '¿Cómo demuestras cuánto ha mejorado?',
      problema: 'Tienes las cifras de partida de la fase 1. Ahora el informe «va mucho más rápido» y las consultas «se responden antes», pero nadie lo ha medido.',
      idea: [
        'El resultado se mide <strong>con el mismo método y en condiciones comparables</strong> que la situación de partida: si cronometraste tres ciclos del informe, cronometras dos o tres ahora; si mediste una semana de consultas, mides otra semana parecida. Si cambias el método, la comparación ya no vale.',
        'Y cada cifra lleva <strong>cómo se midió</strong>. «De 16 a 2,5 h por informe (cronometrado en 2 ciclos)» se puede defender; «ahorra un 85 %» sin método, no. Una cifra modesta bien medida vale más que una espectacular sin método.',
      ],
      visual: { tipo: 'tabla', titulo: 'Resultados del asistente (cifras ficticias)', ancho: 660, cab: ['Indicador', 'Antes', 'Después', 'Cómo se midió'], filas: [
        ['Horas por informe', '16 h', '2,5 h', 'Cronometrado en 2 ciclos'],
        ['Errores que llegan a dirección', '3 en el trimestre', '0 en 2 ciclos', 'Cuadre automático y revisión'],
        ['Minutos por consulta', '14', '5', '40 consultas de una semana'],
        ['Casos sembrados detectados', '—', '5 de 5', 'Lista de casos raros'],
      ] },
      porDentro: [
        'Dos ciclos son pocos para afirmar nada definitivo, y hay que decirlo: «resultado de 2 ciclos; seguimos midiendo». Decir el tamaño de la muestra no debilita el caso, lo hace creíble (lección 08.3).',
        'Cuidado con medir solo lo que mejora. Si el tiempo de revisión humana del buzón ha subido, va en la tabla: es parte del coste real y alguien lo preguntará.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Ahorra mucho tiempo y funciona muy bien».',
         '«De 16 a 2,5 h por informe (2 ciclos cronometrados) y de 14 a 5 min por consulta (40 consultas). Resultado de dos meses; seguimos midiendo».',
         'misma medida, método y tamaño de la muestra.'],
      ] },
      dilo: {
        termino: 'Comparación con la línea base', en: 'before-and-after against baseline',
        define: 'Medir el resultado con el mismo método que la situación de partida para que la diferencia se deba al cambio y no a la forma de medir.',
        equipo: 'Lo hemos medido igual que al principio: así la comparación es justa.',
        tecnico: 'Medición pre/post con el mismo protocolo, muestra declarada y limitaciones explícitas.',
        direccion: 'Mismo proceso, misma forma de medir: de 16 a 2,5 horas, y os decimos con cuántos ciclos.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'La partida del buzón se midió en una semana normal. ¿Cuándo mides el después?',
          o: [
            ['En la semana de vacaciones, que hay pocas consultas y sale mejor', false, 'Condiciones distintas: la comparación no vale.'],
            ['En una semana parecida, con el mismo método, y diciendo cuántas consultas', true, 'Comparable y honesto.'],
            ['No hace falta: se nota que va más rápido', false, 'Lo que se nota no se puede presentar.'],
          ] },
      ],
      llevate: 'Después se mide como antes: mismo método, condiciones parecidas y cada cifra con cómo se midió.',
    },
    {
      id: 's2', corto: 'Evaluar la IA', minutos: 9,
      recuerda: { h: 'probar',
        p: 'Vas a cambiar el prompt de clasificación. Según 03.2, ¿qué haces antes de darlo por bueno?',
        r: 'Probarlo con casos de respuesta conocida, con alguna trampa, y repetir esas mismas pruebas tras cada cambio.' },
      titulo: 'Evaluar la IA con casos de respuesta conocida',
      pregunta: '¿Cómo sabes si la parte de IA acierta, y en qué falla?',
      problema: 'Has probado el buzón con seis consultas y ha ido bien. Pero en producción llegarán cientos, escritas de mil formas.',
      idea: [
        'La parte de IA se mide con un <strong>conjunto etiquetado</strong>: por ejemplo, 50 consultas ficticias con su categoría correcta, variadas e incluyendo las raras (sin categoría clara, con dos temas, con instrucciones escondidas). Ejecutas el mismo prompt sobre todas y cuentas aciertos.',
        'Lo valioso no es solo el porcentaje, sino <strong>el patrón de los fallos</strong>: si los 4 errores son consultas con dos temas, ya sabes qué mejorar. Y el mismo conjunto se repite tras cada cambio del prompt: así sabes si mejora o si arreglas una cosa y rompes otra (lección 07.1).',
      ],
      porDentro: [
        'Seis pruebas dicen que puede funcionar; cincuenta empiezan a decir cuánto. Un conjunto pequeño y bien elegido, con los casos difíciles, rinde más que muchos casos fáciles repetidos.',
        'Para el borrador de respuesta, que no tiene una sola respuesta correcta, la evaluación usa una <strong>rúbrica</strong> (cita la política correcta, no inventa plazos, tono adecuado) y la puntúa una persona o un modelo corrector distinto del que redactó, revisado por una persona (lección 07.1).',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'La evaluación de la clasificación del buzón',
        situacion: '50 consultas ficticias etiquetadas a mano, de ellas 10 raras. Mismo prompt que el flujo.',
        decisiones: [
          ['¿Qué mido?', 'Aciertos de categoría sobre 50, y qué pasa con las raras: ¿van a la bandeja manual?'],
          ['¿Qué miro en los fallos?', 'El patrón: 3 de 4 fallos son consultas con dos temas a la vez.'],
          ['¿Qué hago con eso?', 'Una categoría «varios temas» que va a una persona, y volver a medir con los mismos 50 casos.'],
        ],
        resultado: { nombre: 'Evaluación del buzón · resultado (ficticio)',
          texto: 'Conjunto: 50 consultas etiquetadas (10 raras) · mismo prompt que el flujo\nAciertos: 46/50 (92 %) · requisito R3: ≥ 90 % → cumple\nRaras: 10/10 a la bandeja manual (incluida la que traía instrucciones escondidas)\nFallos: 3 consultas con dos temas · 1 categoría confundida (permisos / vacaciones)\nMejora propuesta: categoría «varios temas» → persona. Se volverá a medir con los mismos 50.' },
        clave: 'cifra con su conjunto, qué pasó con los raros y un patrón de fallos que lleva a una mejora medible.' },
      dilo: {
        termino: 'Evaluación', en: 'eval',
        define: 'Medición de la calidad de un sistema con IA sobre un conjunto de casos con respuesta conocida, repetible tras cada cambio.',
        equipo: 'Tenemos 50 consultas de prueba con su respuesta correcta; las pasamos cada vez que cambiamos algo.',
        tecnico: 'Eval set etiquetado con casos límite, métrica de exactitud y análisis de errores, ejecutado como regresión.',
        direccion: 'Sabemos cuánto acierta, en qué falla y si cada cambio lo mejora.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Ayuda a evaluar bien la clasificación?',
          cajas: ['Sí', 'No'],
          items: [
            ['50 consultas variadas con su categoría correcta', 0, 'Conjunto etiquetado.'],
            ['Incluir consultas con dos temas y una con instrucciones escondidas', 0, 'Los casos difíciles son los que enseñan.'],
            ['Probar con las tres consultas que ya sabes que salen bien', 1, 'Confirma lo que ya sabías.'],
            ['Cambiar el prompt a mitad de la evaluación', 1, 'Ya no mides lo mismo.'],
          ] },
      ],
      llevate: 'Un conjunto etiquetado con casos raros, el porcentaje y el patrón de fallos; y el mismo conjunto tras cada cambio.',
    },
    {
      id: 's3', corto: 'Aceptar', minutos: 8,
      titulo: 'El coste completo y el acta de aceptación',
      pregunta: '¿Cuánto cuesta de verdad y está terminado?',
      problema: 'Tienes cifras buenas. Pero no has sumado lo que cuesta mantenerlo, y un requisito de SPEC.md no se cumple del todo.',
      idea: [
        'El <strong>coste completo</strong> suma el uso de la IA (API o licencias), las horas de revisión humana, el mantenimiento mensual y lo que costó construirlo. Con eso, el ahorro neto y cuándo se recupera la inversión (lección 08.3). Un ahorro sin coste es medio caso.',
        'Y se cierra con el <strong>acta de aceptación</strong> (lección 10.5): cada requisito de SPEC.md, su evidencia y si pasa. Lo que no pasa queda como <strong>pendiente con plan</strong>, a la vista. Esconderlo es lo peor que puedes hacer: en una entrevista, un pendiente bien explicado demuestra criterio.',
      ],
      porDentro: [
        'El acta no la firma quien construyó solo: si puedes, que la revise alguien que vaya a usarlo (la persona que aprueba las respuestas del buzón, quien recibe el informe). Su visto bueno vale más que el tuyo.',
        'Si el coste de la IA es una parte relevante, revisa las palancas de la lección 07.A2: modelo más pequeño donde baste, caché del prompt fijo y lotes para lo que no corre prisa. Y anota qué harías si el volumen se multiplica por diez.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['«Todo funciona; ahorra 13 horas al mes».',
         '«Ahorro bruto 13,5 h/mes; revisión humana 2 h y mantenimiento 1 h → neto 10,5 h/mes. Acta: 13 de 14 requisitos cumplidos; R9 (respuesta en menos de 1 h) pendiente: hoy 1 h 20 min; plan: aviso al aprobador».',
         'coste completo, ahorro neto y el pendiente con plan.'],
      ] },
      dilo: {
        termino: 'Acta de aceptación', en: 'acceptance sign-off',
        define: 'Documento que repasa cada requisito con su evidencia y deja constancia de qué se acepta y qué queda pendiente, con plan.',
        equipo: 'Hemos repasado cada punto de lo que pedimos: esto pasa, esto queda pendiente y así lo resolvemos.',
        tecnico: 'Sign-off requisito a requisito con evidencia trazable y backlog de pendientes priorizado.',
        direccion: 'De catorce compromisos, trece cumplidos y uno con plan y fecha.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'El requisito R3 pedía ≥ 90 % de acierto y la evaluación da 88 %. ¿Qué pones en el acta?',
          o: [
            ['Pasa: 88 está muy cerca de 90', false, 'El criterio dice 90: lo cerca no es cumplir.'],
            ['Pendiente: 88 % en 50 casos; fallos con dos temas; plan: categoría «varios temas» y volver a medir', true, 'Honesto y con plan: eso es criterio.'],
            ['Cambias el requisito a 85 % para que pase', false, 'Mover la meta después de medir invalida la aceptación.'],
          ] },
      ],
      llevate: 'Coste completo y ahorro neto; acta requisito a requisito, y lo que no pasa, pendiente con plan.',
    },
  ],

  taller: {
    intro: 'Primero, convierte un resultado vago en uno defendible. Después, mide el tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este resultado para presentarlo a dirección.',
        original: 'El asistente ha sido un éxito: ahorra muchísimo tiempo y la IA casi nunca se equivoca.',
        modelo: 'Informe: de 16 a 2,5 h (2 ciclos cronometrados), 0 errores a dirección y 5 de 5 casos sembrados detectados.\nBuzón: de 14 a 5 min por consulta (40 consultas); 92 % de acierto en 50 consultas etiquetadas; las 10 raras, a revisión manual.\nCoste: neto 10,5 h/mes tras revisión y mantenimiento.\nActa: 13 de 14 requisitos; R9 pendiente con plan.',
        mira: [
          'Cada cifra con su método.',
          'La evaluación de la IA con su conjunto.',
          'Ahorro neto, no bruto.',
          'El pendiente a la vista.',
        ] },
    ],
  },

  practica: [
    ['Mide', 'Mide el después con el mismo método que la partida.', 40],
    ['Evalúa', 'Etiqueta 50 casos ficticios (10 raros) y cuenta aciertos y patrón de fallos.', 30],
    ['Acta', 'Coste completo y acta de aceptación con la plantilla de la lección 10.5.', 20],
  ],
  entregable: {
    titulo: 'Los resultados de tu caso insignia',
    enunciado: 'Mide el después de tu caso con el mismo método que la partida, evalúa la parte de IA con un conjunto etiquetado, suma el coste completo y rellena el acta de aceptación de SPEC.md. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La tabla antes y después, con el método de cada cifra.',
      'La evaluación de la IA: conjunto, aciertos y patrón de fallos.',
      'El coste completo y el acta de aceptación con los pendientes.',
    ],
    rubrica: [
      ['Medición', 'Cifras sin método.', 'Mismo método que la partida y muestra declarada.', 'Y también lo que empeoró o costó más.'],
      ['Evaluación de la IA', 'Unos pocos ejemplos que salen bien.', 'Conjunto etiquetado con casos raros y su porcentaje.', 'Y patrón de fallos con una mejora medida con el mismo conjunto.'],
      ['Coste', 'Solo el ahorro.', 'Coste completo y ahorro neto.', 'Y qué pasaría con diez veces más volumen.'],
      ['Aceptación', 'Sin acta o todo «cumple».', 'Requisito a requisito con evidencia.', 'Y pendientes con plan, revisada por quien lo usa.'],
    ],
    revisar: 'Actúa como comité que decide si un sistema con IA pasa a uso real. Evalúa estos resultados con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<resultados>\n[pega aquí la tabla antes y después, la evaluación de la IA, el coste y el acta de aceptación]\n</resultados>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué cifra pondrías en duda y qué pregunta harías sobre ella.',
  },

  errores: [
    ['Cifras sin método o medidas de otra forma.', 'Mismo método que la partida, y dicho.'],
    ['Evaluar con tres ejemplos que salen bien.', 'Conjunto etiquetado con casos raros.'],
    ['Solo el ahorro bruto.', 'Coste completo y ahorro neto.'],
    ['Esconder lo que no pasa.', 'Pendiente con plan en el acta.'],
  ],
  esencial: {
    resumen: [
      'Medir después con el mismo método que la partida, y decir la muestra.',
      'Evaluar la IA con un conjunto etiquetado con casos raros; mirar el patrón de fallos.',
      'Coste completo: uso, revisión, mantenimiento y construcción; ahorro neto.',
      'Acta de aceptación requisito a requisito; lo que no pasa, pendiente con plan.',
    ],
    tabla: { titulo: 'Si te pasa esto midiendo…', cab: ['Si…', 'Haz esto'], filas: [
      ['Una cifra es estimada', 'Márcala como estimación.'],
      ['La muestra es pequeña', 'Dilo y sigue midiendo.'],
      ['La IA falla en un tipo de caso', 'Documenta el patrón, mejora y vuelve a medir con el mismo conjunto.'],
      ['Un requisito no pasa', 'Pendiente con plan; no muevas la meta.'],
      ['El coste de la IA pesa', 'Modelo más pequeño, caché o lotes (lección 07.A2).'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Evaluar la clasificación del buzón', uso: 'Para medir la parte de IA del proyecto.',
        texto: 'En pruebas/consultas_etiquetadas.csv hay 50 consultas ficticias con su categoría correcta.\nEjecuta el mismo prompt del flujo sobre cada una y compara con la etiqueta.\nDevuélveme: aciertos sobre 50, tabla de fallos (consulta, esperada, obtenida) y qué patrón ves en los fallos.\nNo cambies el prompt: solo mide.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Resultados y coste del proyecto', uso: 'Para la tabla de la fase 4.',
        texto: 'Indicador | Antes | Después | Cómo se midió\n[...] | [...] | [...] | [método y muestra]\n\nEvaluación de la IA: [aciertos]/[n] · raros: [qué pasó] · patrón de fallos: [...]\nCoste mensual: uso IA [...] · revisión [h] · mantenimiento [h] · construcción [h, una vez]\nAhorro neto: [h/mes] · recuperación: [meses]\nActa: [n] de [m] requisitos · pendientes: [requisito, estado, plan]' },
    ],
  },
  repaso: [
    ['¿Cómo deben medirse las cifras de después?', 'Con el mismo método y en condiciones parecidas a la situación de partida.'],
    ['¿Qué incluye un buen conjunto de evaluación?', 'Casos con su respuesta correcta, variados y con los raros; y se repite tras cada cambio.'],
    ['¿Qué suma el coste completo?', 'Uso de la IA, revisión humana, mantenimiento y construcción.'],
    ['¿Qué haces con un requisito que no pasa?', 'Dejarlo como pendiente con plan, sin esconderlo ni mover la meta.'],
  ],
  masAlla: [
    ['De la evaluación a la mejora', 'Con los fallos clasificados puedes mejorar el prompt y volver a medir con los mismos 50 casos: el ciclo de la lección 07.1, que también es una buena historia para la entrevista.'],
    ['Cifras que se pueden defender', 'Para las cifras del informe, la ficha de una cifra de la lección 04.A1 (definición, fuente, cálculo y cuadre) es la mejor forma de que nadie las ponga en duda.'],
  ],
  glosario: [
    ['Conjunto etiquetado', 'Casos con su respuesta correcta conocida, para evaluar.'],
    ['Ahorro neto', 'El ahorro bruto menos el tiempo de revisión y mantenimiento que añade el sistema.'],
    ['Acta de aceptación', 'Repaso de cada requisito con su evidencia, lo aceptado y lo pendiente.'],
  ],
  fuentes: [
    ['Claude Docs · Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'],
  ],
};
