// Lección 01.4 · Modelos y esfuerzo (formato v5: solo datos)
// Fuentes: Claude Docs · Models overview, Effort y Extended thinking (verificadas el 2026-11-25).
window.LECCIONES_V5['01-04'] = {
  id: '01-04', modulo: '01', orden: 4,
  titulo: 'Modelos y esfuerzo',
  subtitulo: 'Qué modelo usar para cada tarea y cuánto dejarle pensar',
  minutos: 15, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Conocer la familia actual', 'Fable, Opus, Sonnet y Haiku: para qué recomienda Anthropic cada uno.'],
    ['Entender el esfuerzo', 'Cuánto piensa y cuánto se extiende el modelo: más calidad a cambio de tiempo y coste.'],
    ['Elegir por tarea', 'El modelo más pequeño que hace bien la tarea, con el esfuerzo que la tarea pide.'],
  ],
  idea: {
    texto: [
      'Anthropic ofrece varios modelos a la vez porque no todas las tareas necesitan lo mismo. Los más capaces razonan mejor en problemas difíciles y largos; los más pequeños son mucho más rápidos y baratos para tareas sencillas y de mucho volumen. Todos los actuales tienen una ventana de 1 millón de tokens.',
      'Además del modelo, existe el <strong>esfuerzo</strong> (effort): una señal de cuánto debe pensar y extenderse. Con más esfuerzo, el modelo razona más y es más minucioso, pero tarda y cuesta más; con menos, responde rápido y escueto, con algo menos de capacidad. Los modelos actuales usan <strong>razonamiento adaptativo</strong>: deciden por sí mismos cuánto pensar, guiados por ese esfuerzo.',
    ],
    visual: { tipo: 'tabla', titulo: 'La familia actual (noviembre de 2026)', ancho: 640, cab: ['Modelo', 'Para qué lo recomienda Anthropic', 'Ejemplo en tu trabajo'], filas: [
      ['Fable 5.2', 'Razonamiento exigente y trabajo agéntico de largo recorrido', 'Diseñar el modelo de datos de un cuadro de mando completo'],
      ['Opus 5.5', 'Programación agéntica larga y trabajo de conocimiento', 'Un proyecto de varios días con Claude Code'],
      ['Sonnet 5.5', 'El mejor equilibrio entre velocidad e inteligencia', 'Análisis e informes del día a día'],
      ['Haiku 5.5', 'Mucho volumen y respuesta rápida: clasificar, extraer, enrutar', 'Clasificar 5.000 comentarios de una encuesta'],
    ] },
  },
  pasos: [
    ['Describe la tarea', '¿Es difícil (razonar, decidir, construir) o sencilla y repetida (clasificar, extraer)?'],
    ['Empieza por el equilibrado', 'Para el día a día, el modelo intermedio suele bastar.'],
    ['Sube si no llega', 'Si falla en razonamiento o en tareas largas, prueba un modelo más capaz o más esfuerzo.'],
    ['Baja si sobra', 'Si la tarea es simple y repetida, prueba uno más pequeño: compara resultados en 10 casos.'],
    ['Decide con datos', 'Calidad, tiempo y coste en una muestra, no impresiones.'],
  ],
  regla: 'el modelo <strong>más pequeño que hace bien la tarea</strong>, con el esfuerzo que la tarea necesita.',
  antesDespues: [
    ['Usar el modelo más potente para clasificar 5.000 comentarios de la encuesta de clima.',
     'Probar el modelo pequeño con 50 comentarios ya clasificados a mano: si acierta igual, se usa para los 5.000 a una fracción del coste y del tiempo.',
     'Elegir con una muestra'],
    ['Diseñar con el modelo rápido y esfuerzo bajo la arquitectura de un sistema de informes.',
     'Modelo más capaz y esfuerzo alto para el diseño; el rápido, después, para tareas repetidas del sistema.',
     'Cada fase, su modelo'],
  ],
  decision: { cab: ['Si la tarea…', 'Elige'], filas: [
    ['Es sencilla y de mucho volumen', 'Haiku, esfuerzo bajo o medio.'],
    ['Es trabajo diario de análisis y redacción', 'Sonnet.'],
    ['Es un proyecto largo con agentes', 'Opus (o Fable si es muy exigente).'],
    ['Requiere razonamiento difícil', 'Más esfuerzo antes que cambiar a ciegas de modelo.'],
    ['Necesita respuesta rápida', 'Esfuerzo bajo o modelo pequeño.'],
  ] },
  alarma: 'los nombres y versiones de modelos cambian varias veces al año. Lo que perdura es el criterio (capacidad frente a velocidad y coste, comprobado con una muestra), no la tabla de esta lección: consulta siempre la página oficial de modelos.',
  errores: [
    ['Usar siempre el modelo más potente.', 'Elegir por tarea y comprobar con una muestra.'],
    ['Cambiar de modelo sin medir.', 'Comparar en los mismos 10-50 casos.'],
    ['Esfuerzo máximo para todo.', 'Subirlo solo cuando la tarea lo pide.'],
    ['Aprender los nombres de memoria.', 'Consultar la página oficial de modelos.'],
  ],
  practica: [
    ['Clasifica tus tareas por modelo', 'Lista cinco tareas de tu semana y asigna a cada una un modelo y un esfuerzo. Justifícalo.', 10],
    ['Prueba con muestra', 'Con 10 comentarios ficticios ya clasificados, compara un modelo pequeño y uno intermedio. Cuenta aciertos.', 10],
  ],
  esencial: {
    resumen: [
      'Fable y Opus: lo más exigente y largo; Sonnet: equilibrio; Haiku: rápido y barato para volumen.',
      'Esfuerzo: más pensamiento y detalle a cambio de tiempo y coste.',
      'Razonamiento adaptativo: el modelo decide cuánto pensar, guiado por el esfuerzo.',
      'Elige el más pequeño que funciona, comprobándolo con una muestra.',
    ],
    tabla: { titulo: 'Niveles de esfuerzo', cab: ['Nivel', 'Cuándo'], filas: [
      ['low', 'Tareas simples y rápidas'], ['medium', 'Uso general'], ['high', 'Análisis y tareas complejas'], ['xhigh / max', 'Lo más difícil (no en todos los modelos)'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Comparar modelos con una muestra', uso: 'Antes de decidir el modelo de una tarea repetida.',
        texto: 'Tarea: [descripción]\nMuestra: [n] casos con la respuesta correcta conocida\nModelo A: [nombre, esfuerzo] → aciertos [x/n], tiempo medio [s], coste por caso [$]\nModelo B: [nombre, esfuerzo] → aciertos [x/n], tiempo medio [s], coste por caso [$]\nDecisión: [modelo], porque [motivo]\nRevisar si: [cambia la tarea / sale un modelo nuevo]' },
    ],
  },
  repaso: [
    ['¿Qué modelo recomienda Anthropic para clasificar y extraer con mucho volumen?', 'Haiku: rápido y barato para tareas sencillas y repetidas.'],
    ['¿Qué controla el esfuerzo?', 'Cuánto piensa y se extiende el modelo: más esfuerzo, más minucioso pero más lento y caro.'],
    ['¿Cómo decides entre dos modelos?', 'Comparándolos en una muestra de casos con respuesta conocida: aciertos, tiempo y coste.'],
  ],
  masAlla: [
    ['Esfuerzo en la API', 'En la API se fija con el parámetro effort (low, medium, high y, en algunos modelos, xhigh y max). No es un presupuesto fijo de tokens: es una señal de comportamiento que afecta al texto, a las llamadas a herramientas y al razonamiento.'],
    ['El razonamiento se paga', 'Los tokens que el modelo usa para pensar cuentan en el contexto y se cobran como salida. Más esfuerzo es más calidad, pero también más coste.'],
    ['En el chat', 'En claude.ai eliges el modelo en el selector; en Claude Code, con /model. El esfuerzo también se puede ajustar en Claude Code.'],
  ],
  glosario: [
    ['Esfuerzo (effort)', 'Señal de cuánto debe pensar y extenderse el modelo.'],
    ['Razonamiento adaptativo', 'El modelo decide si piensa antes de responder y cuánto, guiado por el esfuerzo.'],
    ['Muestra', 'Conjunto pequeño de casos con respuesta conocida para comparar opciones.'],
  ],
  fuentes: [
    ['Claude Docs · Models overview', 'https://platform.claude.com/docs/en/about-claude/models/overview'],
    ['Claude Docs · Effort', 'https://platform.claude.com/docs/en/build-with-claude/effort'],
    ['Claude Docs · Extended thinking', 'https://platform.claude.com/docs/en/build-with-claude/extended-thinking'],
  ],
};
