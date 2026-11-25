// Lección 10.3 · Revisar el trabajo de un agente sin saber programar (formato v5: solo datos)
// Fuentes: Claude Code · Best practices («Give Claude a check to run», /code-review) y Checkpointing (verificadas el 2026-11-26).
window.LECCIONES_V5['10-03'] = {
  id: '10-03', modulo: '10', orden: 3,
  titulo: 'Revisar sin saber programar',
  subtitulo: 'No necesitas leer el código para saber si un trabajo está bien: necesitas evidencia y las preguntas correctas',
  minutos: 25, minPractica: 30, dominios: ['D5'],
  aprender: [
    ['Revisar por resultados', 'Pruebas que pasan, capturas, cifras que cuadran y comportamiento real.'],
    ['Hacer las preguntas clave', 'Qué ha cambiado, qué podría romperse, qué datos toca y qué no ha comprobado.'],
    ['Usar una segunda mirada', 'Un revisor independiente: otra sesión, un subagente o /code-review.'],
  ],
  idea: {
    texto: [
      'Tu papel como experto que no programa es el de un <strong>jefe de proyecto exigente</strong>: no revisas línea a línea, revisas <strong>resultados y riesgos</strong>. La guía de buenas prácticas de Claude Code lo plantea así: dale al agente una comprobación que pueda ejecutar (una prueba, una captura del navegador, el resultado esperado) y pídele la <strong>evidencia</strong>: el comando y su salida. Si no hay forma de comprobarlo, no está terminado.',
      'Además hay cuatro preguntas que cualquier persona puede hacer y que destapan la mayoría de problemas: <strong>¿qué archivos has cambiado y por qué?</strong>, <strong>¿qué podría romperse con este cambio?</strong>, <strong>¿toca datos de usuarios, accesos o claves?</strong> y <strong>¿qué no has comprobado?</strong>. Y una regla de oro: quien hizo el trabajo no es el mejor revisor. Una segunda sesión, un subagente revisor o la orden /code-review miran con ojos nuevos.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué revisar según el trabajo', ancho: 680, cab: ['Trabajo', 'Evidencia que pides'], filas: [
      ['Cambio visual en una web', 'Capturas a 1280 y 390 px, antes y después'],
      ['Cálculo o informe', 'Una cifra cuadrada a mano contra la fuente'],
      ['Función con usuarios', 'Prueba con dos usuarios simulados y sin sesión'],
      ['Flujo automatizado', 'Tres casos raros y qué hizo con cada uno'],
      ['Cualquier cambio', 'Lista de archivos tocados explicada en lenguaje llano'],
    ] },
  },
  pasos: [
    ['Pide la lista de cambios en lenguaje llano', 'Qué archivos y por qué, sin jerga.'],
    ['Pide la evidencia adecuada', 'Según la tabla: capturas, cifras, pruebas, casos raros.'],
    ['Haz las cuatro preguntas', 'Qué ha cambiado, qué podría romperse, qué datos toca y qué no ha comprobado.'],
    ['Pide una segunda mirada', 'Otra sesión o un subagente revisor con solo lectura.'],
    ['Pruébalo tú', 'Úsalo como lo usaría un usuario durante cinco minutos.'],
  ],
  regla: 'no revises el código: <strong>revisa la evidencia, haz las cuatro preguntas y pide una segunda mirada</strong>.',
  antesDespues: [
    ['«¿Está bien?» «Sí, todo funciona correctamente».',
     '«Enséñame la prueba ejecutada y su salida, capturas a dos anchos y la lista de archivos cambiados. ¿Qué no has comprobado?» → «No probé el modo sin sesión». Se prueba y aparece un fallo.',
     'La pregunta «¿qué no has comprobado?» encuentra lo que falta'],
    ['El mismo agente escribe y revisa su trabajo.',
     'Una sesión nueva: «Revisa los cambios del último commit buscando fallos; no cambies nada, solo informa».',
     'Ojos nuevos'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Dice «funciona» sin pruebas', 'Pide el comando y su salida.'],
    ['Toca accesos, datos o claves', 'Prueba específica y segunda mirada siempre.'],
    ['No entiendes la explicación', 'Pide que lo explique como a alguien sin conocimientos técnicos.'],
    ['Es un cambio grande', 'Revisión en otra sesión o con /code-review.'],
    ['Todo parece bien', 'Úsalo tú cinco minutos antes de guardar.'],
  ] },
  alarma: '«Todo funciona correctamente» no es una evidencia. La guía de Claude Code señala como fallo típico que el agente diga que ha terminado sin comprobarlo. Si no ves la prueba, no ha pasado.',
  errores: [
    ['Aceptar «funciona» sin pruebas.', 'Comando y salida.'],
    ['Intentar entender el código línea a línea.', 'Revisar resultados y riesgos.'],
    ['Revisor = autor.', 'Segunda mirada independiente.'],
    ['No probarlo tú.', 'Cinco minutos como usuario.'],
  ],
  practica: [
    ['Las cuatro preguntas', 'Tras el próximo cambio de un agente, hazle las cuatro preguntas y anota qué descubres.', 10],
    ['Segunda mirada', 'Abre una sesión nueva y pide revisar el último commit sin cambiar nada.', 10],
    ['Prueba de usuario', 'Usa la función cambiada cinco minutos y apunta lo raro.', 10],
  ],
  esencial: {
    resumen: [
      'Revisa resultados y riesgos, no código.',
      'Evidencia según el trabajo: capturas, cifras, pruebas, casos raros.',
      'Cuatro preguntas: qué ha cambiado, qué podría romperse, qué datos toca, qué no ha comprobado.',
      'Segunda mirada independiente y prueba de usuario.',
    ],
    tabla: { titulo: 'Las cuatro preguntas', cab: ['Pregunta', 'Destapa'], filas: [
      ['¿Qué has cambiado y por qué?', 'Cambios de más'], ['¿Qué podría romperse?', 'Efectos secundarios'], ['¿Qué datos o accesos toca?', 'Riesgos de seguridad'], ['¿Qué no has comprobado?', 'Huecos en las pruebas'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Revisión para quien no programa', uso: 'Antes de aceptar cualquier cambio.',
        texto: 'Antes de aceptar este cambio, respóndeme como a alguien sin conocimientos técnicos:\n1. ¿Qué archivos has cambiado y por qué?\n2. ¿Qué podría romperse con este cambio?\n3. ¿Toca datos de usuarios, accesos o claves?\n4. ¿Qué NO has comprobado?\nDespués enséñame la evidencia: [prueba / capturas / cifra].' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Segunda mirada en sesión nueva', uso: 'Revisión independiente.',
        texto: 'Revisa los cambios del último commit (o de [archivos]) buscando fallos, riesgos de seguridad y cosas que se hayan roto.\nNo cambies nada: solo informa.\nPara cada hallazgo: qué es, dónde, gravedad (alta/media/baja) y cómo comprobarlo.' },
    ],
  },
  repaso: [
    ['¿Qué revisas si no sabes programar?', 'Los resultados (evidencia) y los riesgos, con las cuatro preguntas.'],
    ['¿Qué pregunta destapa los huecos en las pruebas?', '«¿Qué no has comprobado?».'],
    ['¿Por qué una segunda mirada?', 'Porque quien hizo el trabajo tiende a no ver sus propios fallos.'],
  ],
  masAlla: [
    ['/code-review y /verify', 'La guía de buenas prácticas menciona órdenes de Claude Code para revisar cambios y verificarlos. Úsalas como segunda mirada, no como sustituto de tu prueba de usuario.'],
    ['Comprobaciones automáticas', 'Para que la evidencia no dependa de acordarte, un hook al terminar puede exigir que pasen las pruebas (lección 06.7). Es como esta academia comprueba la sintaxis de cada archivo.'],
  ],
  glosario: [
    ['Evidencia', 'Prueba concreta de que algo funciona: salida de un comando, captura o cifra.'],
    ['Segunda mirada', 'Revisión independiente por otra sesión, otro agente o una persona.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
