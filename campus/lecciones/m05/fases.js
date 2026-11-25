// Lección 05.5 · Trabajar por fases (formato v5: solo datos)
window.LECCIONES_V5['05-05'] = {
  id: '05-05', modulo: '05', orden: 5,
  titulo: 'Trabajar por fases',
  subtitulo: 'Cuándo cortar, qué tamaño debe tener cada fase y cómo cerrarla antes de seguir',
  minutos: 20, minPractica: 25, dominios: ['D1', 'D2'],
  aprender: [
    ['Dividir en fases', 'Cada fase con un entregable que se puede comprobar por sí solo.'],
    ['Elegir el tamaño', 'Una pieza por sesión: si no se comprueba en una frase, es demasiado grande.'],
    ['Cerrar bien cada fase', 'Comprobar con evidencia, guardar (commit) y anotar el progreso.'],
  ],
  idea: {
    texto: [
      'En el artículo de Anthropic sobre agentes de larga duración, trabajar <strong>una funcionalidad por sesión</strong> resultó clave para que el agente no intentara hacer demasiado a la vez. Cada sesión deja el proyecto en «estado limpio»: algo que se podría entregar, sin errores graves, ordenado y documentado.',
      'Trabajar por fases tiene tres ventajas: los errores se detectan cuando todavía son pequeños, cada fase deja un punto al que volver (un commit) y tú revisas algo abarcable. ¿Cuándo cortar? Cuando una fase no se puede comprobar con una frase, o toca muchas partes que no tienen que ver entre sí.',
    ],
    visual: { tipo: 'flujo', titulo: 'El ciclo de cada fase', items: [
      ['Plan', 'Qué entrega la fase, cómo se comprueba y qué no incluye.'],
      ['Construir', 'Solo esa pieza; nada de extras.'],
      ['Comprobar', 'Con evidencia: el comando y su resultado, una captura o los pasos de usuario.'],
      ['Guardar', 'Commit con un mensaje claro: el punto al que volver si algo se rompe.'],
      ['Anotar', 'progreso.md: qué está hecho, qué sigue y qué queda abierto.'],
    ] },
  },
  pasos: [
    ['Pide un plan por fases', 'Cada fase con su entregable, su comprobación y lo que queda fuera. Revísalo antes de aprobarlo.'],
    ['Ordena por dependencias y por riesgo', 'Lo que otras fases necesitan, primero; lo más incierto (una integración externa, un dato dudoso), pronto: si falla, mejor saberlo al principio.'],
    ['Una fase por sesión o por mensaje', 'Pide solo esa fase y di qué no debe tocar.'],
    ['Antes de empezar, comprueba lo anterior', 'Que lo ya hecho siga funcionando. Si algo se ha roto, se arregla antes de avanzar.'],
    ['Cierra con evidencia', 'Pide la prueba, no la afirmación: el comando que ha ejecutado y su salida, o una captura. Después, commit y progreso.'],
    ['Si se tuerce, no insistas', 'La guía de Claude Code aconseja que, tras dos correcciones fallidas, limpies la conversación (/clear) y escribas una petición nueva que incluya lo aprendido.'],
  ],
  regla: 'una fase termina cuando se ha <strong>comprobado, guardado y anotado</strong>. Todo lo demás es «casi».',
  antesDespues: [
    ['Hazme toda la web: acceso, lecciones, progreso, pagos y diseño.',
     'Fase 1 de 5: solo el acceso.\nTerminado cuando: con un correo y una contraseña válidos entras; con unos falsos ves «Correo o contraseña incorrectos».\nNo toques las lecciones.\nAl acabar: enséñame la comprobación (pasos y resultado), haz commit y actualiza progreso.md.',
     'Una fase con entregable, comprobación y límites'],
    ['Ya está, ¿no?',
     'Antes de dar la fase por cerrada, enséñame la evidencia: el comando que has ejecutado y su salida, o una captura del resultado.',
     'Pide pruebas, no afirmaciones'],
  ],
  decision: { filas: [
    ['La fase toca muchas partes no relacionadas', 'Divídela.'],
    ['No sabes cómo comprobarla', 'Es demasiado grande o demasiado vaga: concreta el entregable.'],
    ['Algo de una fase anterior se ha roto', 'Arréglalo antes de seguir.'],
    ['Dos correcciones sin éxito', 'Conversación limpia y petición nueva con lo aprendido.'],
    ['Hay una parte muy incierta', 'Ponla al principio del plan.'],
    ['El mismo cambio mecánico en muchos archivos', 'Divídelo en lotes pequeños que se puedan revisar por separado.'],
  ] },
  alarma: 'si una fase lleva tres sesiones abierta, no es una fase: es un proyecto. Vuelve al plan y pártela.',
  errores: [
    ['Fases por capas: «todo el diseño, luego todo el código».', 'Fases por funcionalidad completa, que se pueda usar y probar.'],
    ['Seguir con fallos de la fase anterior.', 'Comprobar lo anterior al empezar cada fase.'],
    ['Cerrar sin commit.', 'Sin commit no hay punto al que volver.'],
    ['Aceptar «funciona» sin evidencia.', 'Comando y salida, o captura.'],
    ['Una tercera corrección en la misma conversación.', 'Limpia y empieza con una petición mejor.'],
  ],
  practica: [
    ['Divide un proyecto tuyo en fases', 'Cinco fases como máximo, cada una con entregable, comprobación y lo que queda fuera.', 15],
    ['Cierra una fase de verdad', 'En tu próxima tarea, aplica la lista de cierre de fase completa.', 5],
    ['Pide evidencia', 'La próxima vez que Claude diga que algo funciona, pide la prueba. Anota si la tenía.', 5],
  ],
  esencial: {
    resumen: [
      'Una funcionalidad por sesión: evita hacer demasiado a la vez y deja el proyecto en estado limpio.',
      'Ciclo: plan, construir, comprobar con evidencia, guardar (commit) y anotar (progreso).',
      'Corta cuando una fase no se comprueba en una frase o toca partes que no tienen que ver.',
      'Tras dos correcciones fallidas, conversación limpia y petición nueva.',
    ],
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Pedir un plan por fases', uso: 'Al arrancar un proyecto o una parte grande.',
        texto: 'Antes de construir, propón un plan por fases para [objetivo].\nPara cada fase: 1) qué entrega, 2) cómo se comprueba, 3) qué queda fuera, 4) de qué fase depende.\nPon al principio lo más incierto. Máximo [5] fases. Espera mi confirmación.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Encargo de una fase', uso: 'Para cada fase del plan aprobado.',
        texto: 'Fase [n] de [total]: [entregable].\nTerminado cuando: [comprobación].\nNo toques: [lo que queda fuera].\nAntes de empezar, comprueba que lo ya hecho sigue funcionando.\nAl acabar: enséñame la evidencia, haz commit y actualiza progreso.md.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Cierre de fase', uso: 'Lista para dar una fase por terminada.',
        texto: '[ ] La comprobación de la fase pasa, con evidencia (comando y salida, o captura).\n[ ] Lo hecho en fases anteriores sigue funcionando.\n[ ] Commit con un mensaje que explica qué y por qué.\n[ ] progreso.md actualizado: hecho, siguiente y problemas abiertos.\n[ ] Lo que he corregido dos veces está en CLAUDE.md.' },
    ],
  },
  repaso: [
    ['¿Cuándo está terminada una fase?', 'Cuando se ha comprobado con evidencia, se ha guardado con un commit y se ha anotado en el progreso.'],
    ['¿Qué fases van primero?', 'Las que necesitan las demás y las más inciertas: si fallan, mejor saberlo pronto.'],
    ['Has corregido dos veces lo mismo sin éxito. ¿Qué haces?', 'Limpiar la conversación y escribir una petición nueva que incluya lo aprendido.'],
  ],
  masAlla: [
    ['Fases verticales', 'Una buena fase entrega algo que se puede usar de principio a fin, aunque sea pequeño. En el artículo de Anthropic, las comprobaciones se hacían como lo haría un usuario (navegando por la aplicación), porque las pruebas parciales dejaban pasar funciones que no funcionaban completas.'],
    ['Parar, deshacer y volver', 'En Claude Code, la tecla Esc detiene a Claude conservando lo hecho, y /rewind permite volver atrás en el código o en la conversación. Ojo: esos puntos de control no cubren todo lo que se cambia con comandos; por eso los commits siguen siendo imprescindibles.'],
    ['Trabajo en paralelo', 'Cuando las fases no dependen entre sí, se pueden hacer en paralelo en copias separadas del proyecto (worktrees), y una segunda sesión puede revisar el trabajo de la primera. Lo verás en el módulo 06.'],
  ],
  glosario: [
    ['Fase', 'Parte del proyecto con un entregable propio que se puede comprobar por sí solo.'],
    ['Estado limpio', 'Proyecto que se podría entregar tras una sesión: sin errores graves, ordenado y documentado.'],
    ['Commit', 'Fotografía guardada del proyecto en git, con un mensaje; permite volver a ese punto.'],
  ],
  fuentes: [
    ['Anthropic · Effective harnesses for long-running agents', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
