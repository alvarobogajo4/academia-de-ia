// Lección 01.2 · Tokens, contexto y coste (formato v5: solo datos)
// Fuentes: Claude Docs · Models overview, Pricing, Context windows y Token counting (verificadas el 2026-11-25).
window.LECCIONES_V5['01-02'] = {
  id: '01-02', modulo: '01', orden: 2,
  titulo: 'Tokens, contexto y coste',
  subtitulo: 'La unidad con la que Claude lee, escribe y cobra, y la memoria de trabajo donde todo tiene que caber',
  minutos: 20, minPractica: 20, dominios: ['D5'],
  aprender: [
    ['Entender qué es un token', 'El trozo de texto con el que trabaja el modelo, y su relación aproximada con las palabras.'],
    ['Saber qué ocupa la ventana de contexto', 'Instrucciones, mensajes, archivos, herramientas y también la respuesta.'],
    ['Estimar el coste de una tarea', 'Tokens de entrada y de salida, con el precio de cada modelo.'],
  ],
  idea: {
    texto: [
      'Claude no lee letras ni palabras: lee <strong>tokens</strong>, trozos de texto. La documentación da una referencia: <strong>1 millón de tokens son unas 555.000 palabras</strong>. El número exacto depende del idioma y del tipo de contenido, y los modelos más recientes usan un tokenizador que produce alrededor de un 30 % más de tokens para el mismo texto.',
      'La <strong>ventana de contexto</strong> es su memoria de trabajo: todo lo que puede tener en cuenta a la vez. Ahí cuenta <strong>todo</strong>: las instrucciones, cada mensaje de la conversación, los archivos, los resultados de herramientas y también la respuesta que está escribiendo. Los modelos actuales tienen una ventana de 1 millón de tokens. Y en la API se paga por tokens: los de <strong>salida</strong> cuestan bastante más que los de entrada.',
    ],
    visual: { tipo: 'tabla', titulo: 'Precio por millón de tokens (API, noviembre de 2026)', ancho: 600, cab: ['Modelo', 'Entrada', 'Salida'], filas: [
      ['Claude Fable 5.2', '8 $', '40 $'],
      ['Claude Opus 5.5', '4 $', '20 $'],
      ['Claude Sonnet 5.5', '2 $', '10 $'],
      ['Claude Haiku 5.5', 'desde 0,10 $', 'desde 0,50 $'],
    ] },
  },
  pasos: [
    ['Estima el tamaño de lo que envías', 'Palabras del documento ÷ 0,55 ≈ tokens. Una exportación grande en texto puede ocupar mucho más que un PDF de 20 páginas.'],
    ['Suma la salida', 'Una respuesta larga (o con razonamiento) también ocupa contexto y es la parte más cara.'],
    ['Calcula el coste en la API', 'Tokens de entrada × precio de entrada + tokens de salida × precio de salida.'],
    ['Reduce lo que no aporta', 'Envía las columnas necesarias, no la exportación entera; pide respuestas del tamaño justo.'],
    ['Cuenta antes en tareas grandes', 'La API tiene un contador de tokens gratuito para saber el tamaño antes de enviar.'],
  ],
  regla: 'todo lo que hay en la conversación <strong>ocupa contexto y cuesta</strong>: envía lo necesario y pide el tamaño de respuesta que necesitas.',
  antesDespues: [
    ['Pegar la exportación completa de People Connect (60 columnas, 4.000 filas) para preguntar por la rotación de un área.',
     'Filtrar antes el área y quedarse con 5 columnas (ID seudonimizado, área, fecha de alta, fecha de baja, tipo de baja). Una fracción de los tokens y una respuesta más precisa.',
     'Menos tokens, mejor resultado'],
    ['«Explícame todo sobre la encuesta de clima» y recibir 3 páginas.',
     '«Tres conclusiones de una frase cada una, con la cifra que las respalda».',
     'La salida es la parte más cara'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['El archivo es muy grande', 'Filtra filas y columnas antes de enviarlo.'],
    ['Solo necesitas una cifra', 'Pide la cifra y su cálculo, no un informe.'],
    ['Vas a repetir la misma tarea muchas veces en la API', 'Calcula el coste por ejecución y elige el modelo con eso.'],
    ['La conversación es muy larga', 'Empieza una nueva con un resumen (lección 01.3).'],
    ['No sabes cuánto ocupa algo', 'Cuenta tokens antes (API) o estima con las palabras.'],
  ] },
  alarma: 'la ventana de contexto de 1 millón de tokens no significa que convenga llenarla: la documentación avisa de que la precisión baja a medida que crece el contexto. Caber no es lo mismo que funcionar bien (lección 01.3).',
  errores: [
    ['Enviar la exportación completa por comodidad.', 'Filtrar filas y columnas antes.'],
    ['Olvidar que la respuesta también ocupa.', 'Pedir el tamaño de salida necesario.'],
    ['Calcular el coste solo con la entrada.', 'Sumar la salida, que es más cara.'],
    ['Usar siempre el modelo más caro.', 'Elegir por tarea (lección 01.4).'],
  ],
  practica: [
    ['Estima tokens', 'Toma un documento de tu trabajo, cuenta sus palabras y estima sus tokens. ¿Qué parte del contexto ocuparía?', 5],
    ['Recorta una exportación', 'Con una exportación ficticia, decide qué columnas necesita realmente una pregunta concreta y cuántas sobran.', 10],
    ['Calcula un coste', 'Si un informe usa 50.000 tokens de entrada y 3.000 de salida, calcula su coste con Sonnet 5.5 y con Haiku 5.5.', 5],
  ],
  esencial: {
    resumen: [
      'Token = trozo de texto; 1 millón de tokens ≈ 555.000 palabras (varía por idioma y contenido).',
      'La ventana de contexto incluye entrada y salida: instrucciones, mensajes, archivos, herramientas y respuesta.',
      'En la API se paga por token; la salida cuesta 5 veces la entrada en los modelos actuales.',
      'Enviar menos y pedir respuestas del tamaño justo ahorra y mejora el resultado.',
    ],
    tabla: { titulo: 'Qué ocupa el contexto', cab: ['Elemento', '¿Cuenta?'], filas: [
      ['Instrucciones del sistema y del proyecto', 'Sí'], ['Todos los mensajes', 'Sí'], ['Archivos y resultados de herramientas', 'Sí'], ['La respuesta (y el razonamiento)', 'Sí'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Cálculo de coste de una tarea en la API', uso: 'Antes de automatizar una tarea repetida.',
        texto: 'Tarea: [nombre]\nTokens de entrada por ejecución: [n]  (palabras ÷ 0,55, o contador de tokens)\nTokens de salida por ejecución: [n]\nModelo: [modelo] → [precio entrada] $/M y [precio salida] $/M\nCoste por ejecución = entrada × precio/1.000.000 + salida × precio/1.000.000 = [x] $\nEjecuciones al mes: [n] → coste mensual: [x] $' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Petición con salida acotada', uso: 'Cuando solo necesitas lo esencial.',
        texto: '[Tarea].\nResponde con [n] puntos de una frase como máximo, cada uno con la cifra que lo respalda.\nSin introducción ni conclusión.' },
    ],
  },
  repaso: [
    ['¿Qué cuenta dentro de la ventana de contexto?', 'Todo: instrucciones, mensajes, archivos, resultados de herramientas y la respuesta, incluido el razonamiento.'],
    ['¿Qué es más caro en la API, la entrada o la salida?', 'La salida: en los modelos actuales cuesta cinco veces más por token.'],
    ['¿Cuántas palabras son, más o menos, un millón de tokens?', 'Unas 555.000 palabras, según la documentación; varía con el idioma y el contenido.'],
  ],
  masAlla: [
    ['Formas de abaratar en la API', 'La documentación de precios recoge el procesamiento por lotes (50 % de descuento para tareas que no corren prisa) y la caché de instrucciones (lo repetido se cobra a una fracción del precio). Lo verás en la lección 07.A2.'],
    ['Qué pasa al llegar al límite', 'Si la entrada no cabe, la API devuelve un error; si la respuesta se queda sin espacio, se corta. Para conversaciones largas existe la compactación: resumir lo anterior para seguir.'],
    ['En el chat no pagas por token', 'En claude.ai pagas una suscripción con límites de uso; los tokens siguen importando porque las conversaciones largas consumen más y rinden peor.'],
  ],
  glosario: [
    ['Token', 'Unidad de texto con la que el modelo lee, escribe y cobra.'],
    ['Ventana de contexto', 'Cantidad máxima de tokens que el modelo puede tener en cuenta a la vez, entrada y salida incluidas.'],
    ['Tokenizador', 'Sistema que parte el texto en tokens; cambia entre generaciones de modelos.'],
  ],
  fuentes: [
    ['Claude Docs · Models overview', 'https://platform.claude.com/docs/en/about-claude/models/overview'],
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude Docs · Context windows', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'],
    ['Claude Docs · Token counting', 'https://platform.claude.com/docs/en/build-with-claude/token-counting'],
  ],
};
