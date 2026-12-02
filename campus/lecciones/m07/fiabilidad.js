// Lección 07.2 · Fiabilidad — formato v7 (docs/plan-v7.md; migrada el 2026-12-02).
// Hilo del módulo: el extractor de cambios del dato maestro ya funciona cada noche y empieza a fallar (datos ficticios).
// Fuentes: Claude Docs · Errors, Rate limits, Handling stop reasons y Structured outputs (verificadas el 2026-12-02).
window.LECCIONES_V5['07-03'] = {
  id: '07-03', modulo: '07', orden: 2, formato: 7,
  titulo: 'Fiabilidad',
  subtitulo: 'Qué hacer cuando la API falla, se satura o devuelve algo que tu proceso no espera',
  minutos: 28, minPractica: 35, dominios: ['D5'],
  aprender: [
    ['Leer los errores', 'Qué significa cada código y cuáles se arreglan solos.'],
    ['Reintentar bien', 'Los reintentos del SDK, la espera que indica la API y un máximo siempre.'],
    ['Validar y tener plan B', 'Salida con esquema, motivo de parada comprobado y qué recibe el usuario si todo falla.'],
  ],

  apertura: {
    encargo: [
      'El extractor de la lección 07.1 ya pasó su evaluación y funciona en piloto: <strong>cada noche</strong> procesa los correos del día y deja un fichero que Administración de personal carga por la mañana.',
      'Primera semana. El martes no hay fichero: el proceso se detuvo con el primer error, a las 23:10, y nadie se enteró hasta las 9. El jueves, una respuesta cortada a la mitad rompió la carga. Tu responsable pregunta si «la IA es fiable». La pregunta correcta es otra: <strong>si el proceso sabe fallar</strong>.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'El proceso nocturno recibe un error de la API. ¿Qué debería hacer?',
        o: [
          ['Reintentar cada segundo hasta que funcione', false, 'Algunos errores no se arreglan solos, y un bucle sin límite convierte un fallo en una factura.'],
          ['Mirar qué error es: reintentar con espera los temporales, parar y avisar en los demás', true, 'El código del error dice si se arregla solo. Sesiones 1 y 2.'],
          ['Pararse: ya lo lanzará alguien por la mañana', false, 'Así fue el martes: sin fichero y sin aviso.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Errores', minutos: 9,
      recuerda: { h: 'corregir',
        p: "El proceso ha fallado. Según 02.2, ¿qué haces antes de cambiar nada?",
        r: "Diagnosticar: la causa decide el arreglo. En una integración, el primer diagnóstico lo da el propio error: su código dice si se arregla solo o hay que corregir algo." },
      titulo: 'Qué error es y si se arregla solo',
      pregunta: '¿Qué errores se reintentan y cuáles no?',
      problema: 'En los registros del martes hay un 529 a las 23:10. En otro proceso del equipo ves un 429 y un 401. Parecen lo mismo («falló la IA»), pero cada uno pide algo distinto.',
      idea: [
        'Los errores de la API se dividen en dos familias. Los <strong>temporales</strong> se arreglan solos si esperas: <strong>529</strong> (la API está saturada), <strong>500</strong> (error interno), <strong>504</strong> (tiempo agotado) y casi siempre el <strong>429</strong> (has superado un límite por minuto). Los <strong>permanentes</strong> no se arreglan reintentando: <strong>400</strong> (petición mal formada), <strong>401</strong> (clave no válida), <strong>403</strong> (sin permiso) o <strong>413</strong> (petición demasiado grande).',
        'Ojo con el 429: si se debe al <strong>tope de gasto mensual</strong> de tu nivel, el uso queda en pausa hasta el día 1 del mes siguiente y la respuesta no trae tiempo de espera. Esperar no sirve: hay que avisar a quien gestiona el gasto. Y si el tope lo has puesto tú, el error es un 400.',
      ],
      visual: { tipo: 'tabla', titulo: 'Errores frecuentes', ancho: 640, cab: ['Código', 'Qué significa', 'Qué hacer'], filas: [
        ['429', 'Límite por minuto, de rampa o tope de gasto', 'Esperar lo que indique la API; si es tope de gasto, parar y avisar'],
        ['529 · 500 · 504', 'Saturación, error interno o tiempo agotado', 'Reintentar con esperas crecientes'],
        ['400 · 413', 'Petición mal formada o demasiado grande', 'No reintentar: corregir la petición'],
        ['401 · 403', 'Clave no válida o sin permiso', 'No reintentar: revisar la clave'],
      ] },
      porDentro: [
        'Cada respuesta de la API trae una cabecera <strong>request-id</strong> con un identificador único, y los errores lo repiten en su cuerpo. Guárdalo en el registro: es lo que te pedirá soporte para investigar un fallo.',
        'El cuerpo del error trae además un tipo (rate_limit_error, overloaded_error, authentication_error…) y, en el 429, un código que distingue el límite por minuto, el de rampa y el tope de gasto. La documentación de errores los lista todos.',
      ],
      dilo: {
        termino: 'Error transitorio', en: 'transient error',
        define: 'Fallo temporal que desaparece si se repite la petición más tarde (saturación, error interno, límite por minuto), frente al permanente, que exige corregir algo.',
        equipo: 'Si la API está saturada, el proceso espera y reintenta; si la petición está mal, para y nos avisa.',
        tecnico: 'Reintentamos 429 (salvo tope de gasto), 5xx y 529 con backoff; los 4xx de cliente se registran con request-id y no se reintentan.',
        direccion: 'Los cortes puntuales del servicio se absorben solos; los errores que requieren acción llegan a una persona.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Reintentar o parar y avisar?',
          cajas: ['Reintentar con espera', 'Parar y avisar'],
          items: [
            ['529: la API está saturada', 0, 'Temporal.'],
            ['400: un campo de la petición está mal escrito', 1, 'Fallará igual cada vez.'],
            ['429 con tiempo de espera indicado', 0, 'Se espera lo que dice y se reintenta.'],
            ['429 por tope de gasto mensual', 1, 'Seguirá fallando hasta el mes siguiente.'],
            ['401: la clave ya no es válida', 1, 'Hay que revisarla.'],
          ] },
      ],
      llevate: 'Temporales (529, 500, 504, 429 por minuto): reintentar con espera. Permanentes (400, 401, 403, 413) y tope de gasto: parar, registrar el request-id y avisar.',
    },
    {
      id: 's2', corto: 'Reintentar', minutos: 9,
      titulo: 'Reintentar bien: esperas crecientes y un máximo',
      pregunta: '¿Cuántas veces y cuánto esperar?',
      problema: 'Alguien propone «envolver la llamada en un bucle que reintente hasta que funcione». Funcionaría el martes. ¿Y el día que el error sea un tope de gasto?',
      idea: [
        'No hace falta inventar los reintentos: los <strong>SDK oficiales</strong> ya reintentan <strong>hasta dos veces</strong> (tres intentos en total) los errores de conexión, los tiempos agotados, el 408, el 409, el 429 y los 500 o superiores. Esperan lo que indique la cabecera <strong>retry-after</strong> y, si no la hay, esperas crecientes de medio segundo a ocho. El número de reintentos se puede ajustar.',
        'Lo que sí te toca: <strong>un máximo siempre</strong>, un <strong>tope de gasto</strong> en la Consola y entender los límites. La API limita por minuto las <strong>peticiones</strong> (RPM), los <strong>tokens de entrada</strong> (ITPM) y los <strong>de salida</strong> (OTPM), y además limita lo deprisa que puede crecer tu uso (límite de rampa). Las lecturas de caché no cuentan para el límite de entrada.',
      ],
      porDentro: [
        'Una cabecera <strong>x-should-retry</strong> puede indicar explícitamente si reintentar o no, y el SDK la respeta. Los errores que llegan en mitad de una respuesta por streaming no se reintentan solos: hay que tratarlos.',
        'El límite de rampa existe para que un salto brusco de volumen no sature el servicio: si tu proceso pasa de 300 a 30.000 casos de golpe, puede recibir 429 aunque esté por debajo de sus límites por minuto. Se sube el volumen poco a poco, o se usa el procesamiento por lotes (lección 07.A2), que tiene sus propios límites.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Bucle «hasta que funcione», sin máximo ni registro.',
         'Los reintentos del SDK (máximo 2, con espera creciente), registro de cada fallo con request-id y, si persiste, el caso pasa a una cola para la noche siguiente y se avisa.',
         'reintentar solo lo que se arregla solo, con máximo, y dejar rastro.'],
      ] },
      dilo: {
        termino: 'Reintento con espera exponencial', en: 'exponential backoff',
        define: 'Estrategia que repite una petición fallida esperando cada vez más tiempo, con un máximo de intentos, para no saturar más un servicio que ya está saturado.',
        equipo: 'Si falla, espera un poco más cada vez y lo intenta como mucho dos veces.',
        tecnico: 'Retries del SDK con backoff y retry-after; max_retries acotado, tope de gasto en la Consola y cola para lo que agota los intentos.',
        direccion: 'Un fallo puntual se recupera solo y nunca puede disparar el gasto.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de esta política de errores es peligrosa?',
          lineas: [
            'Reintentos: los del SDK, máximo 2, con espera creciente.',
            '429 con retry-after: esperar y reintentar.',
            '429 por tope de gasto: reintentar cada minuto hasta que funcione.',
            'Registro: request-id, hora, error y caso afectado.',
          ],
          fallo: 2, porque: 'El tope de gasto no se libera esperando unos minutos: el proceso fallaría toda la noche y nadie se enteraría.', arreglo: 'Tope de gasto: detener el proceso y avisar a quien gestiona el gasto.' },
      ],
      llevate: 'Usa los reintentos del SDK (dos, con espera creciente y retry-after), pon siempre un máximo y un tope de gasto, y registra cada fallo con su request-id.',
    },
    {
      id: 's3', corto: 'Validar y plan B', minutos: 10,
      recuerda: { h: 'formato',
        p: "El fichero del extractor lo carga otro programa. Según 02.5, ¿qué forma tiene que tener lo que devuelve la IA?",
        r: "Si lo lee una máquina, siempre la misma forma, con una regla para lo que falta. En la API eso se impone con una salida estructurada." },
      titulo: 'Validar la salida y diseñar el fallo',
      pregunta: '¿Cómo sé que la respuesta está completa y qué pasa si nada funciona?',
      problema: 'El jueves, una respuesta se cortó a la mitad y el fichero quedó con un JSON roto. La carga falló entera, también los 40 casos que estaban bien.',
      idea: [
        'La otra mitad de la fiabilidad es la salida. Si otro programa la lee, exige una <strong>salida estructurada</strong>: con output_config.format y un esquema JSON, la respuesta queda obligada a cumplirlo. Y comprueba siempre el <strong>motivo de parada</strong> (stop_reason): si es max_tokens, la respuesta está cortada; si es refusal, el modelo no ha respondido y no hay nada que cargar.',
        'Y diseña el fallo antes de que ocurra: un <strong>plan B</strong>. Si un caso falla después de los reintentos, no se cae todo: ese caso va a una <strong>bandeja de pendientes</strong>, el fichero sale con los demás y la persona que carga por la mañana ve cuáles faltan y por qué.',
      ],
      visual: { tipo: 'tabla', titulo: 'Motivos de parada que hay que tratar', ancho: 620, cab: ['stop_reason', 'Qué significa', 'Qué hace el proceso'], filas: [
        ['end_turn', 'Respuesta completa', 'Validar y usar'],
        ['max_tokens', 'Cortada por el tope de tokens', 'Reintentar con más margen o marcar'],
        ['refusal', 'El modelo no ha respondido', 'Pendiente para una persona'],
        ['model_context_window_exceeded', 'Se llenó la ventana de contexto', 'Partir la entrada o marcar'],
      ] },
      porDentro: [
        'La documentación lista siete motivos de parada: además de los de la tabla, stop_sequence, tool_use (el modelo pide usar una herramienta) y pause_turn. Un proceso serio trata cada uno que pueda aparecer, en lugar de suponer que todo es end_turn.',
        'Para peticiones largas, la documentación recomienda <strong>streaming</strong> o <strong>procesamiento por lotes</strong>, sobre todo por encima de diez minutos. Un proceso nocturno sin prisa es justo el caso de los lotes.',
      ],
      dilo: {
        termino: 'Motivo de parada', en: 'stop reason',
        define: 'Campo de cada respuesta que indica por qué terminó (completa, cortada, rechazada…) y que el proceso debe comprobar antes de usar el resultado.',
        equipo: 'Antes de cargar una respuesta, comprobamos que está completa.',
        tecnico: 'Validación de stop_reason y del esquema por respuesta; los casos no válidos van a una cola de pendientes, no rompen el lote.',
        direccion: 'Si un caso falla, los demás salen igual y el que falta queda señalado.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Una respuesta llega con stop_reason = max_tokens. ¿Qué hace el proceso?',
          o: [
            ['La carga: el JSON tiene casi todo', false, 'Un JSON cortado no es válido, y lo que falta puede ser justo la fecha.'],
            ['La reintenta con más margen o la marca como pendiente', true, 'Está cortada: nunca se usa tal cual.'],
            ['Detiene todo el proceso', false, 'Un caso no debe tumbar los demás.'],
          ] },
        { tipo: 'ordenar', p: 'Ordena lo que hace el proceso con cada respuesta.',
          pasos: [
            ['Comprobar el motivo de parada', 'si no es end_turn, no se usa tal cual.'],
            ['Validar contra el esquema', 'campos, tipos y valores permitidos.'],
            ['Cargar el caso en el fichero', 'solo si pasa las dos comprobaciones.'],
            ['Si no pasa, a la bandeja de pendientes', 'con el motivo y el request-id.'],
          ] },
      ],
      llevate: 'Salida estructurada, stop_reason comprobado en cada respuesta y un plan B: el caso que falla va a pendientes y los demás siguen.',
    },
  ],

  taller: {
    intro: 'Primero, completa una política de errores. Después, la de un proceso tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Convierte esta nota en una política de errores para el extractor nocturno.',
        original: 'Si falla la IA, que lo vuelva a intentar.',
        modelo: 'Reintentos: los del SDK, máximo 2, con espera creciente y retry-after.\n529 / 500 / 504 / 429 por minuto: reintentar; si persiste, el caso pasa a pendientes.\n429 por tope de gasto: detener y avisar a [persona].\n400 / 401 / 403 / 413: detener y avisar; no reintentar.\nCada respuesta: stop_reason = end_turn y esquema válido; si no, a pendientes.\nRegistro: request-id, hora, error y caso.\nPlan B: el fichero sale con los casos válidos y una lista de pendientes con su motivo.',
        mira: [
          'Separa temporales de permanentes.',
          'Máximo de reintentos y tope de gasto.',
          'stop_reason y esquema antes de usar.',
          'Plan B: qué recibe la persona por la mañana.',
        ] },
    ],
  },

  practica: [
    ['Tabla de decisiones', 'Para un proceso tuyo, qué hace ante 429, 529, 500, 400 y una respuesta cortada.', 10],
    ['Lee tus límites', 'Si tienes acceso a la Consola, mira tu nivel y tus límites por minuto. Si no, búscalos en la documentación de límites.', 5],
    ['Diseña el plan B', 'Qué recibe el usuario de tu proceso si la API no responde durante una hora.', 10],
  ],
  entregable: {
    titulo: 'La política de errores de un proceso tuyo',
    enunciado: 'Elige un proceso con IA que funcione o vaya a funcionar sin ti delante (nocturno, programado o dentro de un flujo) y escribe su política de errores completa con la plantilla. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Qué hace ante cada familia de errores, con el máximo de reintentos.',
      'Cómo se valida cada respuesta antes de usarla.',
      'El plan B: qué recibe el usuario y quién se entera si algo falla.',
    ],
    rubrica: [
      ['Errores', 'Todo se reintenta, o nada.', 'Temporales con espera; permanentes y tope de gasto, parar y avisar.', 'Y distingue los tres tipos de 429 (minuto, rampa y gasto).'],
      ['Límites', 'Sin máximo ni tope de gasto.', 'Máximo de reintentos y tope de gasto en la Consola.', 'Y un plan para subir volumen sin chocar con el límite de rampa (gradual o por lotes).'],
      ['Salida', 'Se usa tal como llega.', 'Esquema y stop_reason comprobados antes de usar.', 'Y cada motivo de parada posible tiene su tratamiento.'],
      ['Plan B', 'Si falla, no hay resultado.', 'Pendientes separados y el resto sale igual.', 'Y una persona recibe el aviso con el request-id de cada fallo.'],
    ],
    revisar: 'Actúa como responsable de operaciones de una integración con IA en producción. Evalúa mi política de errores con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<politica>\n[pega aquí el proceso, la política de errores, la validación y el plan B]\n</politica>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, describe el fallo más probable que esta política aún no cubre.',
  },

  errores: [
    ['Reintentar todo, siempre.', 'Solo lo temporal, con máximo.'],
    ['Esperar a que se libere un tope de gasto.', 'Parar y avisar.'],
    ['Usar la salida sin validar.', 'Esquema y stop_reason en cada respuesta.'],
    ['Que un caso fallido tumbe todo el proceso.', 'Pendientes aparte; el resto sale.'],
  ],
  esencial: {
    resumen: [
      'Temporales (529, 500, 504, 429 por minuto) se reintentan; 400, 401, 403, 413 y el tope de gasto, no.',
      'El SDK reintenta dos veces con espera creciente y respeta retry-after; tú pones el máximo y el tope de gasto.',
      'Límites por minuto (RPM, ITPM, OTPM) y de rampa; las lecturas de caché no cuentan para la entrada.',
      'Salida estructurada, stop_reason comprobado, request-id registrado y plan B con pendientes.',
    ],
    tabla: { titulo: 'Si recibes…', cab: ['Si recibes…', 'Haz esto'], filas: [
      ['429 con retry-after', 'Esperar ese tiempo y reintentar.'],
      ['429 por tope de gasto', 'No reintentar: avisar a quien gestiona el gasto.'],
      ['529, 500 o 504', 'Reintentar con esperas crecientes.'],
      ['400, 401, 403 o 413', 'No reintentar: corregir la petición o la clave.'],
      ['stop_reason max_tokens', 'Respuesta cortada: más margen o pendiente.'],
      ['Peticiones de más de ~10 minutos', 'Streaming o procesamiento por lotes.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Política de errores de un proceso', uso: 'Documentación de cualquier integración.',
        texto: 'Proceso: [nombre]\nReintentos: los del SDK, máximo [n], esperas crecientes\n429 con retry-after → esperar y reintentar\n429 tope de gasto → detener y avisar a [persona]\n529 / 500 / 504 → reintentar; si persiste, [pendientes]\n400 / 401 / 403 / 413 → detener y avisar\nCada respuesta: stop_reason = end_turn y esquema válido; si no, [pendientes / reintento con más margen]\nRegistro: request-id, hora, error, caso afectado\nPlan B para el usuario: [qué recibe si falla]' },
    ],
  },
  repaso: [
    ['¿Qué errores se pueden reintentar?', 'Los temporales: 529, 500, 504 y el 429 por límite por minuto, esperando lo que indique la API.'],
    ['¿Por qué no sirve reintentar un 429 por tope de gasto?', 'Porque el uso queda en pausa hasta el mes siguiente: hay que avisar.'],
    ['¿Para qué guardas el request-id?', 'Para investigar el fallo y dárselo a soporte.'],
    ['¿Qué significa stop_reason = max_tokens?', 'Que la respuesta está cortada y no debe usarse tal cual.'],
  ],
  masAlla: [
    ['Límites de rampa', 'Un aumento brusco de uso puede dar 429 aunque no superes los límites por minuto. Sube el volumen poco a poco; los lotes no tienen este límite.'],
    ['Caché y límites', 'Las lecturas de caché no cuentan para el límite de tokens de entrada por minuto: otra razón para usar caché (lección 07.A2).'],
    ['Tiempo máximo', 'Los SDK avisan si una petición sin streaming podría pasar de diez minutos. Para respuestas largas, streaming; para volumen sin prisa, lotes.'],
  ],
  glosario: [
    ['Error transitorio', 'Fallo temporal que se arregla repitiendo la petición más tarde.'],
    ['Reintento con espera exponencial', 'Volver a intentar esperando cada vez más, con un máximo.'],
    ['retry-after', 'Cabecera que indica cuánto esperar antes de reintentar.'],
    ['request-id', 'Identificador único de cada petición, para investigar fallos.'],
    ['stop_reason', 'Motivo por el que terminó una respuesta.'],
  ],
  fuentes: [
    ['Claude Docs · Errors', 'https://platform.claude.com/docs/en/api/errors'],
    ['Claude Docs · Rate limits', 'https://platform.claude.com/docs/en/api/rate-limits'],
    ['Claude Docs · Handling stop reasons', 'https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons'],
    ['Claude Docs · Structured outputs', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'],
  ],
};
