// Lección 07.2 · Fiabilidad (formato v5: solo datos)
// Fuentes: Claude Docs · Errors, Rate limits y Structured outputs (verificadas el 2026-11-25).
window.LECCIONES_V5['07-03'] = {
  id: '07-03', modulo: '07', orden: 2,
  titulo: 'Fiabilidad',
  subtitulo: 'Qué hacer cuando la API falla, se satura o devuelve algo que tu programa no espera',
  minutos: 20, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Conocer los errores típicos', '429 (límite), 529 (saturación), 500 (error interno) y sus causas.'],
    ['Reintentar bien', 'Esperas crecientes, respetar retry-after y no reintentar lo que no se arregla solo.'],
    ['Validar la salida', 'Formatos garantizados y comprobación de stop_reason.'],
  ],
  idea: {
    texto: [
      'Un sistema en producción va a encontrarse errores; la pregunta es si los gestiona. Los más comunes: <strong>429</strong> (has superado un límite de uso o de gasto), <strong>529</strong> (la API está saturada) y <strong>500</strong> (error interno). Los SDK oficiales <strong>reintentan dos veces</strong> por defecto con esperas crecientes y respetan las cabeceras que indican si reintentar y cuánto esperar.',
      'Los límites se miden por minuto en <strong>peticiones</strong>, <strong>tokens de entrada</strong> y <strong>tokens de salida</strong>, y suben por niveles según el uso de tu organización. Ojo con un detalle: un 429 por <strong>tope de gasto mensual</strong> no tiene espera que valga, seguirá fallando hasta que se reanude el acceso. Y la otra mitad de la fiabilidad es la salida: si otro programa la lee, exige un formato con esquema y comprueba siempre cómo terminó.',
    ],
    visual: { tipo: 'tabla', titulo: 'Errores frecuentes', ancho: 640, cab: ['Código', 'Qué significa', 'Qué hacer'], filas: [
      ['429', 'Límite por minuto, de gasto o de rampa', 'Esperar lo que diga retry-after; si es tope de gasto, avisar'],
      ['529', 'API saturada temporalmente', 'Reintentar con esperas crecientes'],
      ['500', 'Error interno', 'Reintentar si la cabecera no dice lo contrario'],
      ['400', 'Petición mal formada', 'No reintentar: corregir la petición'],
      ['401', 'Clave no válida o caducada', 'No reintentar: revisar la clave'],
    ] },
  },
  pasos: [
    ['Usa el SDK oficial', 'Ya trae reintentos con esperas crecientes y respeta retry-after.'],
    ['Distingue lo reintentable', 'Saturación y límites temporales sí; peticiones mal formadas y claves inválidas, no.'],
    ['Registra el request-id', 'Cada respuesta lo trae; guárdalo en tus registros para investigar fallos.'],
    ['Valida la salida', 'Salidas estructuradas y comprobación de stop_reason (max_tokens = cortada).'],
    ['Ten un plan B', 'Qué hace el proceso si la API no responde: cola, aviso o resultado parcial marcado.'],
  ],
  regla: 'reintenta <strong>solo lo que puede arreglarse solo</strong>, registra cada fallo y nunca des por buena una salida sin validarla.',
  antesDespues: [
    ['El proceso nocturno de clasificación se detiene al primer 529 y por la mañana no hay informe.',
     'Reintentos con esperas crecientes (los del SDK), registro de fallos con request-id y, si aun así falla, el informe sale marcando qué casos quedaron pendientes.',
     'Fallar con elegancia'],
    ['Un JSON cortado a la mitad rompe el cuadro de mando.',
     'Salida estructurada con esquema y comprobación de stop_reason: si es max_tokens, se reintenta con más margen o se marca.',
     'Validar antes de usar'],
  ],
  decision: { cab: ['Si recibes…', 'Haz esto'], filas: [
    ['429 con retry-after', 'Esperar ese tiempo y reintentar.'],
    ['429 por tope de gasto', 'No reintentar: avisar a quien gestiona el gasto.'],
    ['529 o 500', 'Reintentar con esperas crecientes.'],
    ['400 o 401', 'No reintentar: corregir la petición o la clave.'],
    ['stop_reason max_tokens', 'Respuesta cortada: más tokens o pedir menos.'],
    ['Peticiones de más de ~10 minutos', 'Streaming o procesamiento por lotes.'],
  ] },
  alarma: 'un bucle de reintentos sin límite convierte un fallo puntual en una factura. Pon siempre un número máximo de reintentos y un tope de gasto en la Consola.',
  errores: [
    ['Reintentar todo, siempre.', 'Solo lo reintentable, con máximo.'],
    ['No guardar el request-id.', 'Registrarlo con cada fallo.'],
    ['Usar la salida sin validar.', 'Esquema y stop_reason.'],
    ['Sin plan B.', 'Cola, aviso o resultado parcial marcado.'],
  ],
  practica: [
    ['Tabla de decisiones', 'Para un proceso tuyo, escribe qué hace ante 429, 529, 500, 400 y una respuesta cortada.', 10],
    ['Lee tus límites', 'Si tienes acceso a la Consola, mira tu nivel y tus límites por minuto. Si no, busca en la documentación los del nivel inicial.', 5],
    ['Diseña el plan B', 'Escribe qué recibe el usuario del informe si la API no responde.', 10],
  ],
  esencial: {
    resumen: [
      '429 límite, 529 saturación, 500 interno: se reintentan; 400 y 401 no.',
      'El SDK reintenta dos veces con esperas crecientes y respeta retry-after.',
      'Un 429 por tope de gasto no se arregla esperando.',
      'Registra el request-id y valida la salida (esquema y stop_reason).',
    ],
    tabla: { titulo: 'Límites por minuto', cab: ['Límite', 'Mide'], filas: [
      ['RPM', 'Peticiones'], ['ITPM', 'Tokens de entrada'], ['OTPM', 'Tokens de salida'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Política de errores de un proceso', uso: 'Documentación de cualquier integración.',
        texto: 'Proceso: [nombre]\nReintentos: máximo [n], esperas crecientes (SDK)\n429 con retry-after → esperar y reintentar\n429 tope de gasto → detener y avisar a [persona]\n529 / 500 → reintentar; si persiste, [cola / resultado parcial]\n400 / 401 → detener y avisar\nstop_reason max_tokens → [reintentar con más tokens / marcar]\nRegistro: request-id, hora, error, caso afectado\nPlan B para el usuario: [qué recibe si falla]' },
    ],
  },
  repaso: [
    ['¿Qué errores se pueden reintentar?', 'Los temporales: 429 con espera, 529 y 500 (salvo que la cabecera diga que no).'],
    ['¿Por qué no sirve reintentar un 429 por tope de gasto?', 'Porque seguirá fallando hasta que se reanude el acceso.'],
    ['¿Para qué guardas el request-id?', 'Para investigar el fallo y dárselo a soporte.'],
  ],
  masAlla: [
    ['Límites de rampa', 'Además de los límites por minuto, la documentación describe límites de rampa: un aumento brusco de uso puede dar 429 aunque no superes los límites por minuto. Sube el volumen poco a poco.'],
    ['Caché y límites', 'Las lecturas de caché no cuentan para el límite de tokens de entrada por minuto: otra razón para usar caché (lección 07.A2).'],
    ['El lote tiene sus propios límites', 'El procesamiento por lotes tiene límites separados, útil para mover el trabajo no urgente fuera del tráfico en tiempo real.'],
  ],
  glosario: [
    ['Reintento con espera creciente', 'Volver a intentar esperando cada vez más tiempo.'],
    ['retry-after', 'Cabecera que indica cuánto esperar antes de reintentar.'],
    ['request-id', 'Identificador único de cada petición, para investigar fallos.'],
  ],
  fuentes: [
    ['Claude Docs · Errors', 'https://platform.claude.com/docs/en/api/errors'],
    ['Claude Docs · Rate limits', 'https://platform.claude.com/docs/en/api/rate-limits'],
    ['Claude Docs · Structured outputs', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
  ],
};
