// Lección 07.A2 · Coste y latencia (formato v5: solo datos)
// Fuentes: Claude Docs · Prompt caching, Batch processing, Pricing y Models overview (verificadas el 2026-11-25).
window.LECCIONES_V5['07-04'] = {
  id: '07-04', modulo: '07', orden: 'A2',
  titulo: 'Coste y latencia',
  subtitulo: 'Caché, procesamiento por lotes y el modelo adecuado: pagar menos y esperar menos sin perder calidad',
  minutos: 25, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Usar la caché de instrucciones', 'Lo que repites en cada llamada se cobra a una fracción.'],
    ['Usar lotes para lo que no corre prisa', 'La mitad de precio a cambio de esperar.'],
    ['Elegir modelo y salida', 'El modelo más pequeño que cumple y respuestas del tamaño justo.'],
  ],
  idea: {
    texto: [
      'Tres palancas reducen el coste de una integración sin tocar la calidad. La <strong>caché de instrucciones</strong>: si cada llamada empieza con el mismo bloque largo (instrucciones, diccionario de campos, ejemplos), se guarda y las lecturas siguientes cuestan una pequeña fracción del precio de entrada (entre el 2,5 % y el 10 % según el modelo). Dura 5 minutos por defecto, se renueva con cada uso y puede ampliarse a 1 hora.',
      'El <strong>procesamiento por lotes</strong> (Message Batches) cobra el <strong>50 %</strong> a cambio de no responder al momento: la mayoría de lotes termina en una hora y como máximo en 24. Y la tercera palanca es la de siempre: <strong>el modelo más pequeño que cumple tu evaluación</strong> y salidas cortas, porque la salida es la parte más cara y la que más tarda.',
    ],
    visual: { tipo: 'tabla', titulo: 'Qué palanca para qué caso', ancho: 640, cab: ['Palanca', 'Ahorro', 'Encaja con'], filas: [
      ['Caché', 'Lecturas a una fracción del precio de entrada', 'Instrucciones largas que se repiten en cada llamada'],
      ['Lotes', '50 % de todo el uso', 'Clasificar 10.000 comentarios esta noche'],
      ['Modelo más pequeño', 'Varias veces menos por token', 'Tareas sencillas validadas con evaluación'],
      ['Salida corta', 'Menos tokens caros', 'Respuestas en JSON o categorías'],
    ] },
  },
  pasos: [
    ['Mide el coste actual', 'Tokens de entrada, de salida y llamadas al mes (lección 01.2).'],
    ['Pon lo fijo al principio y cachéalo', 'Instrucciones y documentos que se repiten, antes de lo que cambia en cada llamada.'],
    ['Mueve lo no urgente a lotes', 'Todo lo que puede esperar horas, a mitad de precio.'],
    ['Prueba un modelo más pequeño', 'Con tu evaluación (lección 07.1): si cumple, se cambia.'],
    ['Acorta la salida', 'Formatos cerrados y sin texto de relleno.'],
  ],
  regla: 'primero <strong>caché y lotes</strong>, que no cambian la calidad; después <strong>modelo y salida</strong>, siempre medidos con tu evaluación.',
  antesDespues: [
    ['Clasificar 20.000 comentarios al mes en tiempo real con 3.000 tokens de instrucciones en cada llamada.',
     'Lote nocturno (50 %) y las instrucciones fijas en caché. El coste baja a una fracción y la calidad es la misma.',
     'Mismo resultado, mucho menos coste'],
    ['Pedir una explicación de cada clasificación «por si acaso».',
     'Salida: solo la categoría en JSON. La explicación se pide solo para los casos dudosos.',
     'Salida justa'],
  ],
  decision: { cab: ['Si…', 'Usa'], filas: [
    ['Repites un bloque largo al principio de cada llamada', 'Caché.'],
    ['El resultado puede esperar horas', 'Lotes.'],
    ['La tarea es sencilla y de mucho volumen', 'Modelo pequeño validado.'],
    ['El usuario espera delante de la pantalla', 'Streaming y salida corta.'],
    ['El bloque fijo es muy corto', 'No compensa cachear (hay un mínimo de tokens).'],
  ] },
  alarma: 'ahorrar cambiando de modelo sin evaluación es la forma más rápida de empeorar un sistema sin enterarte. Caché y lotes no cambian la calidad; el modelo, sí.',
  errores: [
    ['Lo variable antes de lo fijo.', 'Lo fijo al principio, para que se pueda cachear.'],
    ['Tiempo real para todo.', 'Lotes para lo que puede esperar.'],
    ['Cambiar de modelo sin medir.', 'Evaluación antes y después.'],
    ['Salidas largas innecesarias.', 'Formatos cerrados.'],
  ],
  practica: [
    ['Calcula el ahorro', 'Para 20.000 llamadas al mes con 3.000 tokens fijos y 200 variables, estima cuánto baja la entrada con caché y cuánto todo con lotes.', 15],
    ['Reordena un prompt', 'Toma un prompt de integración y ordénalo: lo fijo arriba, lo variable abajo.', 10],
  ],
  esencial: {
    resumen: [
      'Caché: lecturas entre el 2,5 % y el 10 % del precio de entrada; 5 minutos (o 1 hora).',
      'Lotes: 50 % de descuento; la mayoría en 1 hora, máximo 24.',
      'Modelo más pequeño que cumple la evaluación y salidas cortas.',
      'Caché y lotes no cambian la calidad; el modelo sí: mide.',
    ],
    tabla: { titulo: 'Caché (datos de noviembre de 2026)', cab: ['Concepto', 'Precio relativo a la entrada'], filas: [
      ['Escritura (5 min)', '1,25×'], ['Escritura (1 h)', '2×'], ['Lectura', '0,025× a 0,1× según el modelo'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Estructura de prompt para cachear', uso: 'Integraciones con muchas llamadas.',
        texto: '[BLOQUE FIJO, se cachea]\nInstrucciones de sistema completas\nDiccionario de campos / definiciones\nEjemplos canónicos\n---- (punto de caché) ----\n[BLOQUE VARIABLE, cambia en cada llamada]\nEl caso concreto a procesar' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Revisión de coste', uso: 'Cada trimestre, para cada integración.',
        texto: 'Integración: [nombre]\nLlamadas/mes: [n] · Entrada media: [tokens] · Salida media: [tokens]\n¿Hay bloque fijo cacheable? [sí/no] → ahorro estimado [x]\n¿Puede ir en lotes? [sí/no] → ahorro estimado [x]\n¿Modelo más pequeño probado con evaluación? [resultado]\n¿Salida acotada? [sí/no]' },
    ],
  },
  repaso: [
    ['¿Cuánto descuento da el procesamiento por lotes?', 'El 50 % de todo el uso.'],
    ['¿Dónde colocas lo que quieres cachear?', 'Al principio de la petición, antes de lo que cambia en cada llamada.'],
    ['¿Qué palanca puede empeorar la calidad?', 'Cambiar a un modelo más pequeño; por eso se valida con evaluación.'],
  ],
  masAlla: [
    ['Mínimos de la caché', 'Por debajo de un mínimo de tokens (512 en los modelos más recientes), el bloque no se cachea y no da error: simplemente no ahorra.'],
    ['Resultados de lotes', 'Los resultados pueden llegar desordenados: se emparejan por un identificador propio (custom_id). Se conservan 29 días.'],
    ['Latencia percibida', 'Para quien espera delante de la pantalla, el streaming muestra la respuesta mientras se genera: no reduce el tiempo total, pero mejora mucho la experiencia.'],
  ],
  glosario: [
    ['Caché de instrucciones', 'Guardar un bloque de la petición para reutilizarlo a menor coste.'],
    ['Lote (batch)', 'Conjunto de peticiones que se procesan de forma asíncrona con descuento.'],
    ['Streaming', 'Recibir la respuesta por partes mientras se genera.'],
  ],
  fuentes: [
    ['Claude Docs · Prompt caching', 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching'],
    ['Claude Docs · Batch processing', 'https://platform.claude.com/docs/en/build-with-claude/batch-processing'],
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
  ],
};
