// Tema 01.2 · Tokens, ventana de contexto y coste — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-10 sobre la lección v7 anterior).
// Encargo que recorre el tema: estimar si cabe y cuánto cuesta clasificar con la API los 2.000 comentarios de la encuesta de clima y, en el nivel
// profesional, resumir 500 informes financieros con caché de prompts y lotes.
// Fuentes verificadas el 2026-12-10 (documentación oficial de Anthropic):
// - platform.claude.com/docs/en/about-claude/pricing (precios por millón de tokens, MTok): Claude Fable 5.2 = 8 USD entrada / 40 salida; Opus 5.5 = 4 / 20;
//   Sonnet 5.5 = 2 / 10; Haiku 5.5 = 0,10 / 0,50 (prompts de hasta 100.000 tokens) y 0,50 / 2,50 (prompts de más de 100.000). Caché de prompts: escritura de
//   5 minutos = 1,25x el precio de entrada; escritura de 1 hora = 2x; lectura (acierto) = 0,1x en la mayoría de modelos, pero 0,05x en Opus 5.5 y Sonnet 5.5
//   (0,10 USD/MTok en Sonnet 5.5); «ahorra tras una lectura» con la de 5 minutos. Batch API = 50 % de descuento en entrada y salida (Sonnet 5.5 = 1 / 5);
//   los descuentos de lote y de caché «se pueden combinar» y los multiplicadores se acumulan. Los modelos 4.7 y posteriores usan un tokenizador que da
//   alrededor de un 30 % más de tokens para el mismo texto. Sin nivel gratuito ni créditos de prueba (compra mínima de 5 USD).
// - platform.claude.com/docs/en/models/overview: ids claude-fable-5-2, claude-opus-5-5, claude-sonnet-5-5, claude-haiku-5-5; ventana de 1M de tokens y salida
//   máxima de 128K en los cuatro; «1M tokens es aproximadamente 555k palabras o 2,5M de caracteres Unicode con el tokenizador actual» (los modelos anteriores
//   a Opus 4.7: unas 750k palabras); Haiku 5.5 «para tareas de alto volumen y baja latencia como clasificación, extracción y enrutado».
// - platform.claude.com/docs/en/build-with-claude/context-windows: la ventana es la «memoria de trabajo» y cuenta todo, también la respuesta y el
//   razonamiento; en la API cada turno reenvía todo el historial («el input y el output del turno 1 pasan a ser parte del input del turno 2»); «más contexto no
//   es automáticamente mejor: al crecer los tokens, la precisión y el recuerdo se degradan (context rot)»; compactación en el servidor (beta) y edición de contexto;
//   si la entrada ya supera la ventana, error 400 «prompt is too long».
// - platform.claude.com/docs/en/build-with-claude/token-counting: endpoint POST /v1/messages/count_tokens, gratuito, con límite de peticiones por minuto
//   (Start 5.000, Build 10.000, Scale 20.000), independiente del de crear mensajes; el recuento es una estimación; se cuenta con el id del modelo que se va
//   a usar porque el tokenizador cambia; no usa caché.
// - support.claude.com (artículo «How do usage and length limits work»): en Claude.ai los planes de pago tienen un límite por sesión de cinco horas (empieza al
//   enviar el primer mensaje y se restablece por completo cinco horas después) y límites semanales; afectan la longitud y complejidad de las conversaciones,
//   el modelo, el nivel de esfuerzo y las herramientas y conectores («son intensivos en tokens»); las conversaciones largas con gestión automática del contexto
//   consumen más; si te acercas al límite, empieza una conversación nueva.
// NO confirmado en fuente oficial: cuántos tokens da un texto en español frente a uno en inglés (la lección lo dice y remite al contador) y cómo se
// garantiza la caché dentro de un lote (se remite a la documentación de lotes).
window.LECCIONES_V5['01-02'] = {
  id: '01-02', modulo: '01', orden: 2, formato: 7,
  titulo: 'Tokens, ventana de contexto y coste',
  subtitulo: 'Cómo cuenta Claude el texto, cuánto cabe en su mesa de trabajo y cómo calcular lo que cuesta una tarea antes de lanzarla',
  minutos: 45, minPractica: 40, dominios: ['D5'],
  aprender: [
    ['Entender el token y la ventana de contexto', 'Qué es un token (un trozo de palabra), qué es la ventana de contexto (la mesa de trabajo de Claude) y qué cuentan entrada y salida.'],
    ['Estimar y medir', 'Pasar de palabras a tokens con una regla, medirlo con el contador oficial y entender por qué una conversación larga gasta más y rinde peor.'],
    ['Calcular el coste y ahorrar', 'Entrada por su precio más salida por el suyo, comparar modelos y aplicar caché de prompts y lotes sin engañarte.'],
  ],

  apertura: {
    encargo: [
      'La encuesta de clima anual ha recogido <strong>2.000 comentarios abiertos</strong>. Quieres clasificarlos por tema y tono con Claude, a través de la API (la vía para que un programa use Claude; la verás a fondo en 13.3), para cargarlos en Power BI. Antes de dar el visto bueno, Informática te pregunta dos cosas: <strong>¿cabe?</strong> y <strong>¿cuánto va a costar?</strong>',
      'Para responder con criterio necesitas tres ideas: el <strong>token</strong>, la <strong>ventana de contexto</strong> y el <strong>precio por token</strong>. Las construirás desde cero, las medirás con un documento tuyo y al final harás el presupuesto completo, incluidos dos ahorros que usan los profesionales.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'A ojo, ¿cuánto crees que costaría clasificar los 2.000 comentarios con un modelo intermedio?',
        o: [
          ['Miles de dólares', false, 'Muy por encima: el volumen de tokens de esta tarea es pequeño. Sesión 3.'],
          ['Unos pocos dólares', true, 'Con comentarios cortos y respuestas cortas son en torno a un millón de tokens: con Sonnet 5.5, menos de 3 $. Lo calcularás en la sesión 3.'],
          ['Unos cientos de dólares', false, 'Es un error de intuición habitual: se piensa en «documentos» y no en tokens. Lo comprobarás con el cálculo en la sesión 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 11,
      titulo: 'Claude no lee palabras: lee trozos, y todo cabe en una mesa',
      pregunta: '¿Qué es un token y qué es la ventana de contexto?',
      problema: 'Para saber si los 2.000 comentarios caben y cuánto cuestan, no sirve contar páginas ni archivos. Hay que contar en la unidad con la que Claude trabaja, y saber cuánto cabe a la vez.',
      idea: [
        'Cuando tú lees «rotación», ves una palabra. Claude no: antes de leer, un programa corta el texto en <strong>trozos</strong>, como si cortaras una frase con unas tijeras en piezas de Lego. Cada pieza se llama <strong>token</strong> (en inglés, <em>token</em>). Una palabra corta y frecuente suele ser un solo token; una palabra larga o rara se parte en varios («desvinculación» podría ser dos o tres); y los signos, los espacios y los números largos también cuentan. Todo lo que Claude lee y escribe se mide en tokens. Y también todo lo que se cobra en la API.',
        'La segunda idea es la <strong>ventana de contexto</strong> (en inglés, <em>context window</em>). Imagina una <strong>mesa de trabajo</strong>: Claude solo puede trabajar con lo que hay encima de la mesa en este momento. Si tienes la mesa llena de papeles, no cabe nada más; y lo que no está en la mesa, no existe para él. En la mesa entran las instrucciones, tus mensajes, los archivos que adjuntas y, ojo, <strong>también la respuesta que Claude va escribiendo</strong>. Lo que tú le mandas se llama <strong>entrada</strong> (<em>input</em>); lo que él escribe, <strong>salida</strong> (<em>output</em>). Entrada más salida tienen que caber en la mesa.',
      ],
      visual: { tipo: 'flujo', titulo: 'Del texto a la mesa de trabajo', items: [
        ['Tu texto', 'Un comentario, un informe, una pregunta: lo que tú escribes o adjuntas (entrada)'],
        ['El tokenizador', 'Un programa lo corta en trozos (tokens); el modelo solo ve esos trozos'],
        ['La ventana de contexto', 'La mesa de trabajo: aquí entran las instrucciones, la conversación, los archivos y la respuesta'],
        ['La respuesta (salida)', 'Claude la escribe también en trozos, que ocupan la misma mesa y se cobran aparte'],
      ] },
      porDentro: [
        'El programa que corta el texto se llama <strong>tokenizador</strong> (<em>tokenizer</em>). Tiene un vocabulario fijo de piezas y parte cada texto con las que mejor encajan. Por eso las palabras comunes salen enteras y las raras, los nombres propios, el código y las tablas salen en más trozos. La documentación de Anthropic da una referencia: con el tokenizador actual, <strong>1 millón de tokens son aproximadamente 555.000 palabras</strong>. Es una media: el idioma y el tipo de contenido la cambian.',
        'La mesa tiene un tamaño máximo. Los cuatro modelos actuales de la documentación tienen una ventana de <strong>1 millón de tokens</strong> y pueden escribir hasta 128.000 tokens de una sola vez. Si lo que envías ya no cabe, la API devuelve un error («prompt is too long»). Y cuidado: que algo <strong>quepa</strong> no significa que Claude lo use <strong>bien</strong>: la propia documentación advierte de que, al crecer el contexto, la precisión y el recuerdo empeoran (lo llama <em>context rot</em>, «podredumbre de contexto»). Lo verás en 01.3.',
      ],
      dilo: {
        termino: 'Token', en: 'token',
        define: 'Trozo de texto (una palabra, parte de una palabra o un signo) en el que el tokenizador divide todo lo que el modelo lee y escribe; es la unidad de la ventana de contexto y del precio.',
        equipo: 'Claude no cuenta páginas ni palabras: cuenta trozos de palabra, y de eso depende lo que cabe y lo que cuesta.',
        tecnico: 'El texto se tokeniza con un vocabulario fijo; entrada y salida consumen la misma ventana y se facturan por token.',
        direccion: 'La IA se mide y se cobra en una unidad llamada token; antes de lanzar un proyecto, la estimamos con datos reales.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'En la analogía de la mesa de trabajo, ¿qué es cada cosa?',
          cajas: ['Cuenta como entrada', 'Cuenta como salida', 'La mesa'],
          items: [
            ['Las instrucciones y el comentario que le envías', 0, 'Es lo que tú pones sobre la mesa.'],
            ['La clasificación que Claude escribe', 1, 'Es lo que Claude genera; ocupa mesa y se cobra aparte.'],
            ['La ventana de contexto (1 millón de tokens en los modelos actuales)', 2, 'Es el espacio total: entrada y salida caben en él.'],
            ['Un documento adjunto', 0, 'Todo lo que envías es entrada.'],
          ] },
        { tipo: 'elegir', p: '¿Cuál de estos elementos NO ocupa la ventana de contexto?',
          o: [
            ['Ninguno: todo lo anterior ocupa contexto', true, 'Instrucciones, mensajes, archivos, herramientas y respuesta: todo cuenta.'],
            ['Las instrucciones del proyecto', false, 'Sí ocupan: se envían en cada petición.'],
            ['La respuesta que está escribiendo Claude', false, 'Sí ocupa, y con razonamiento extendido aún más.'],
          ] },
      ],
      llevate: 'Token = trozo de texto; ventana de contexto = la mesa de trabajo donde cabe todo, también la respuesta. Entrada es lo que envías; salida, lo que Claude escribe.',
    },
    {
      id: 's2', corto: 'Estimar y medir', minutos: 12,
      recuerda: { h: 'fuente', p: 'Según 01.1, ¿de dónde saca Claude lo que sabe de tu empresa, por ejemplo los 2.000 comentarios?', r: 'Solo de lo que tú le das (lo adjuntas o lo pegas). Lo que no le das, lo supone. Y todo lo que le das ocupa la mesa y se cuenta en tokens.' },
      titulo: 'Cómo se usa: estimar los tokens de un documento y entender por qué una conversación larga gasta más',
      pregunta: '¿Cuánto ocupa un documento mío y por qué se encarece una conversación larga?',
      problema: 'Antes de pedirle nada a Informática necesitas dos cifras reales: cuántos tokens ocupan los comentarios y qué pasa si los pegas en una sola conversación larga en lugar de en llamadas independientes.',
      idea: [
        '<strong>Estimar con una regla.</strong> Con la referencia de la documentación (555.000 palabras por millón de tokens), la regla rápida es <strong>palabras ÷ 0,55 ≈ tokens</strong>. Un informe de 5.000 palabras son unos 9.000 tokens. Cada comentario de unas 40 palabras, unos 70. Sirve para decidir rápido, no para presupuestar: el español, las tablas y el código pueden dar más tokens por palabra que la media, y el tokenizador cambia entre generaciones de modelos (los modelos desde Opus 4.7 dan alrededor de un 30 % más de tokens para el mismo texto que los anteriores).',
        '<strong>Medir con el contador.</strong> La API tiene un <strong>contador de tokens</strong> (<em>token counting</em>): le envías el mismo mensaje que enviarías al modelo y te devuelve cuántos tokens de entrada ocupa, sin gastar nada. Es gratuito, tiene su propio límite de peticiones por minuto, y es una <strong>estimación</strong> muy cercana al número real. Se cuenta con el <strong>id del modelo que vas a usar</strong>, porque no todos cuentan igual. En el chat de Claude.ai no ves los tokens, pero están ahí: úsalos para razonar.',
      ],
      visual: { tipo: 'tabla', titulo: 'Del documento a los tokens (regla: palabras ÷ 0,55)', ancho: 640, cab: ['Texto', 'Palabras', 'Tokens, a ojo'], filas: [
        ['Un comentario de la encuesta', '40', 'unos 70'],
        ['Los 2.000 comentarios', '80.000', 'unos 145.000'],
        ['Un informe trimestral breve', '5.000', 'unos 9.000'],
        ['Un contrato largo', '40.000', 'unos 73.000'],
      ] },
      porDentro: [
        '<strong>Por qué una conversación larga gasta más.</strong> Claude no recuerda lo que dijisteis ayer ni hace tres mensajes: en la API, en cada turno el programa le <strong>vuelve a enviar toda la conversación anterior</strong> y añade tu mensaje nuevo. La documentación lo explica con su diagrama de turnos: la entrada y la salida del turno 1 pasan a ser parte de la entrada del turno 2. Con un cálculo simple: si cada turno añade unos 1.000 tokens (tu mensaje más la respuesta), en 10 turnos se envían 300 + 1.300 + 2.300 + … = unos <strong>48.000 tokens de entrada</strong> en total, no 10.000. El coste crece como una escalera, y además, cuanto más llena la mesa, peor trabaja (01.3). En el chat de Claude.ai pasa algo parecido con tus límites de uso: la ayuda oficial indica que las conversaciones largas consumen más y que, si te acercas al límite, conviene empezar una conversación nueva.',
        '<strong>Límites de uso frente a pago por token.</strong> En <strong>Claude.ai</strong> (y Claude Enterprise) pagas una <strong>suscripción</strong> y lo que tienes es un <strong>límite de uso</strong>: en los planes de pago hay un límite por sesión de cinco horas (empieza cuando envías el primer mensaje y se restablece por completo cinco horas después) y límites semanales. Lo que más lo gasta, según la ayuda oficial, es la longitud y complejidad de las conversaciones, el modelo, el nivel de esfuerzo (lo verás en 01.4) y las herramientas y conectores, que son intensivos en tokens. En la <strong>API</strong> no hay suscripción: <strong>pagas por token</strong>, sin límite de uso mensual propio más allá del que tú o TI pongáis (lo verás a fondo en 13.3). Misma unidad, dos formas de cobrarla.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Estimar un informe de tu trabajo en un minuto',
        situacion: 'Un informe trimestral de 6.200 palabras (según el contador de palabras de Word) que quieres resumir con Claude. Datos ficticios.',
        decisiones: [
          ['¿Cómo lo estimo rápido?', '6.200 ÷ 0,55 ≈ 11.300 tokens. Cabe de sobra en 1 millón, y eso es solo la entrada.'],
          ['¿Y la salida?', 'Un resumen de una página son unas 500 palabras, unos 900 tokens. Se anota aparte: la salida se cobra distinto.'],
          ['¿Cómo lo confirmo?', 'Con el contador de tokens de la API y el id del modelo que usaré. Para un uso puntual en el chat, la estimación basta.'],
          ['¿Qué hago si lo voy a repetir 100 veces?', 'Entonces no me quedo con la estimación: mido con el contador una muestra de documentos y calculo el coste (sesión 3).'],
        ],
        resultado: { nombre: 'Ficha de estimación de un documento',
          texto: 'Documento: informe trimestral (ficticio)\nPalabras: 6.200\nTokens de entrada estimados: 6.200 ÷ 0,55 ≈ 11.300\nTokens de salida esperados (resumen de una página): ≈ 900\nVentana de contexto: 1 millón de tokens → ocupa el 1 % de la entrada\nPara confirmar: contador de tokens de la API (POST /v1/messages/count_tokens) con el id del modelo a usar' },
        clave: 'Estima con palabras ÷ 0,55 para decidir; mide con el contador, con el modelo que vas a usar, para presupuestar.' },
      dilo: {
        termino: 'Conteo de tokens', en: 'token counting',
        define: 'Servicio gratuito de la API que dice cuántos tokens de entrada ocupa un mensaje para un modelo concreto, sin generar respuesta ni cobrar.',
        equipo: 'Antes de lanzar una tarea grande medimos cuánto ocupa; no lo calculamos a ojo.',
        tecnico: 'Usamos el endpoint count_tokens con el id del modelo objetivo, porque el tokenizador cambia entre generaciones, y lo tratamos como una estimación.',
        direccion: 'Podemos decir cuánto va a costar una tarea antes de ejecutarla, con datos reales de nuestros documentos.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Cada comentario de la encuesta tiene unas 40 palabras. ¿Cuántos tokens ocupan, a ojo, los 2.000 comentarios?',
          o: [
            ['Unos 80.000', false, 'Son las palabras (2.000 × 40), no los tokens.'],
            ['Unos 2 millones', false, 'Muy por encima: serían más de un millón de palabras.'],
            ['Unos 145.000', true, '80.000 palabras ÷ 0,55 ≈ 145.000 tokens.'],
          ] },
        { tipo: 'elegir', p: 'Una conversación de 10 turnos, de unos 1.000 tokens cada uno. ¿Por qué se envían unos 48.000 tokens de entrada en total y no 10.000?',
          o: [
            ['Porque en cada turno se vuelve a enviar toda la conversación anterior', true, 'El historial viaja en cada petición: la entrada crece como una escalera.'],
            ['Porque Claude cobra más por los mensajes largos', false, 'El precio por token es el mismo; lo que cambia es cuántos tokens se envían.'],
            ['Porque el contador de tokens se equivoca', false, 'El contador es una estimación cercana; la diferencia viene del reenvío del historial.'],
          ] },
      ],
      llevate: 'Palabras ÷ 0,55 ≈ tokens para decidir; el contador de tokens, con el modelo a usar, para presupuestar. Una conversación larga reenvía todo cada vez: cuesta más y rinde peor. Claude.ai se cobra con límites de uso; la API, por token.',
    },
    {
      id: 's3', corto: 'El coste', minutos: 11,
      titulo: 'Nivel profesional: calcular lo que cuesta una tarea y elegir modelo por cifras',
      pregunta: '¿Cómo calculo el coste de una tarea y qué modelo me conviene?',
      problema: 'Informática necesita una cifra: ¿cuánto cuesta clasificar los 2.000 comentarios? ¿Y si se repite cada trimestre? ¿Qué modelo usamos?',
      idea: [
        'En la API se paga por token, con <strong>dos precios</strong>: el de <strong>entrada</strong> (lo que envías) y el de <strong>salida</strong> (lo que Claude escribe). Los precios se dan <strong>por millón de tokens</strong> (<strong>MTok</strong>, «megatoken»). En todos los modelos actuales, la salida cuesta <strong>cinco veces más</strong> que la entrada. La fórmula: <strong>coste = tokens de entrada × precio de entrada + tokens de salida × precio de salida</strong>, con los precios por millón. Se calcula primero por ejecución y luego se multiplica por las veces que se repite.',
        'Para los comentarios, con las instrucciones y un comentario por llamada: unos 400 tokens de entrada y 60 de salida por comentario. En total, 800.000 de entrada y 120.000 de salida. La elección del modelo es una <strong>decisión de ingeniería</strong>: Haiku 5.5 es el modelo pensado para tareas de alto volumen como clasificar o extraer; Sonnet 5.5, el equilibrio para la mayoría de trabajos; Opus 5.5 y Fable 5.2, para razonamiento difícil y agentes. No se elige por prestigio: se prueba con una muestra y se mira si el modelo barato basta.',
      ],
      visual: { tipo: 'tabla', titulo: 'Precio por millón de tokens, API (consultado el 2026-12-10)', ancho: 620, cab: ['Modelo', 'Entrada', 'Salida'], filas: [
        ['Claude Fable 5.2', '8 $', '40 $'],
        ['Claude Opus 5.5', '4 $', '20 $'],
        ['Claude Sonnet 5.5', '2 $', '10 $'],
        ['Claude Haiku 5.5', '0,10 $ (0,50 $ si el prompt pasa de 100.000 tokens)', '0,50 $ (2,50 $ si pasa de 100.000)'],
      ] },
      porDentro: [
        'La palanca más fuerte es la <strong>salida</strong>: pedir «tema y tono» en vez de «una explicación de por qué» recorta los tokens caros. La segunda, el <strong>modelo</strong>: entre Haiku 5.5 y Sonnet 5.5 hay un factor de 20 en precio. La tercera, enviar <strong>solo lo necesario</strong> (menos columnas, menos filas). Y recuerda las dos letras pequeñas: los precios <strong>cambian</strong> y se consultan siempre en la página oficial el día del cálculo, y los modelos desde Opus 4.7 usan un tokenizador que da un 30 % más de tokens para el mismo texto, así que no reutilices recuentos hechos con un modelo antiguo.',
        'Hay otra trampa: <strong>Haiku 5.5 cuesta más si el prompt supera los 100.000 tokens</strong> (0,50 $ de entrada y 2,50 $ de salida por millón, según la página de precios). Para clasificar comentarios sueltos no importa; para meterle libros enteros, sí. Y en Claude.ai la cuenta es otra: no pagas por token, sino que gastas un límite de uso. Misma pregunta, distinto contador.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El presupuesto de los 2.000 comentarios, con tres modelos',
        situacion: 'Datos ficticios: 2.000 comentarios, una llamada por comentario, 400 tokens de entrada y 60 de salida por llamada (medidos con una muestra de 30). Precios del 2026-12-10.',
        decisiones: [
          ['¿Cuántos tokens en total?', 'Entrada: 2.000 × 400 = 800.000 (0,8 MTok). Salida: 2.000 × 60 = 120.000 (0,12 MTok).'],
          ['¿Cuánto con Haiku 5.5?', '0,8 × 0,10 + 0,12 × 0,50 = 0,08 + 0,06 = 0,14 $.'],
          ['¿Y con Sonnet 5.5?', '0,8 × 2 + 0,12 × 10 = 1,60 + 1,20 = 2,80 $.'],
          ['¿Y con Opus 5.5?', '0,8 × 4 + 0,12 × 20 = 3,20 + 2,40 = 5,60 $. Con Fable 5.2: 6,40 + 4,80 = 11,20 $.'],
          ['¿Qué recomiendo?', 'Probar Haiku 5.5 con 100 comentarios clasificados a mano; si acierta lo suficiente, se queda. El coste (0,14 $ frente a 2,80 $) importa menos que la calidad: la diferencia es de céntimos al trimestre.'],
        ],
        resultado: { nombre: 'Cálculo de coste de los 2.000 comentarios',
          texto: 'Tarea: clasificar 2.000 comentarios (tema + tono)\nEntrada por llamada: 400 tokens · Salida: 60 tokens\nTotal: 0,8 MTok de entrada y 0,12 MTok de salida\nHaiku 5.5 (0,10 / 0,50 $/MTok): 0,14 $\nSonnet 5.5 (2 / 10 $/MTok): 2,80 $\nOpus 5.5 (4 / 20 $/MTok): 5,60 $\nTrimestral (4 veces al año) con Sonnet: ≈ 11,20 $ al año\nPrecios de la página oficial de Anthropic consultada el 2026-12-10; medir con una muestra antes de lanzar.' },
        clave: 'Entrada y salida con su precio, por ejecución y por volumen; el modelo se elige por la calidad medida en una muestra y el coste se comprueba al final.' },
      dilo: {
        termino: 'Coste unitario', en: 'unit cost',
        define: 'Coste de una ejecución de la tarea (tokens de entrada y de salida por su precio), que multiplicado por el volumen da el coste mensual o anual.',
        equipo: 'Antes de automatizar, calculamos cuánto cuesta cada vez y cuántas veces al mes se hará.',
        tecnico: 'Modelamos el coste por ejecución con entrada, salida y precio por millón, y optimizamos primero la salida, que cuesta cinco veces más.',
        direccion: 'Clasificar 2.000 textos cortos cuesta del orden de unos pocos dólares por tanda; el coste relevante es el tiempo de diseño y de revisión.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Un informe usa 50.000 tokens de entrada y 3.000 de salida. ¿Cuánto cuesta cada ejecución con Sonnet 5.5?',
          o: [
            ['1,30 $', false, 'Revisa los millones: 50.000 tokens son 0,05 millones.'],
            ['0,10 $', false, 'Has contado solo la entrada; la salida también se paga, y más cara.'],
            ['0,13 $', true, '0,05 M × 2 $ = 0,10 $ y 0,003 M × 10 $ = 0,03 $; total, 0,13 $.'],
          ] },
        { tipo: 'detectar', p: 'En esta petición a Informática hay un fallo de cálculo. ¿Cuál?',
          lineas: [
            'Tarea: clasificar 2.000 comentarios, una llamada por comentario.',
            'Cada llamada: unos 400 tokens de entrada y 60 de salida.',
            'Coste = 2.000 × 400 × precio de entrada = 800.000 tokens × 2 $ = 1.600.000 $.',
            'Modelo previsto: Sonnet 5.5.',
          ],
          fallo: 2, porque: 'Los precios son por millón de tokens, no por token (800.000 tokens son 0,8 millones), y además falta la salida.', arreglo: '0,8 × 2 $ + 0,12 × 10 $ = 2,80 $.' },
      ],
      llevate: 'Coste = entrada × su precio + salida × su precio, por ejecución y por volumen. La salida es la parte cara y el modelo, la palanca mayor. Precio siempre con fecha.',
    },
    {
      id: 's4', corto: 'Ahorrar', minutos: 11,
      recuerda: { h: 'donde', p: 'Según 01.0, antes de pegar un prompt, ¿qué decides primero?', r: 'Dónde va: en el chat, en un agente o como instrucción de sistema; el mismo texto no sirve igual en los tres sitios.' },
      titulo: 'Nivel profesional: la caché de prompts y los lotes, con el cálculo completo',
      pregunta: '¿Cómo abarato una tarea grande sin empeorar el resultado?',
      problema: 'Un analista de finanzas quiere resumir 500 informes trimestrales con una guía de criterios de 20.000 tokens que se repite en todos. Sin trucos cuesta 31 $; con dos técnicas, bastante menos.',
      idea: [
        'Dos ahorros distintos. <strong>La caché de prompts</strong> (<em>prompt caching</em>): cuando una parte del mensaje se repite igual en muchas llamadas (la guía de criterios, los ejemplos, las instrucciones largas), Anthropic puede guardarla y, en las siguientes llamadas, <strong>leerla de la caché</strong> a una fracción del precio. Según la página de precios: <strong>escribir</strong> en la caché de 5 minutos cuesta 1,25 veces el precio de entrada; <strong>leer</strong> cuesta 0,1 veces en la mayoría de modelos y 0,05 veces en Opus 5.5 y Sonnet 5.5 (en Sonnet 5.5, 0,10 $ por millón). La de 5 minutos compensa ya a partir de la primera lectura. <strong>Condición:</strong> la parte repetida debe ir al <strong>principio</strong> del mensaje y ser idéntica; lo que cambia (el informe) va después.',
        'El segundo ahorro son los <strong>lotes</strong> (<em>Batch API</em>): envías muchas peticiones a la vez y las respuestas llegan de forma asíncrona (no inmediata). A cambio, <strong>50 % de descuento</strong> en entrada y salida. Sirve cuando nadie espera la respuesta en el momento: informes nocturnos, clasificaciones masivas, evaluaciones. Según la página de precios, los descuentos de lote y de caché se pueden combinar. Pero no es automático ni gratis en esfuerzo: antes de contar con la combinación en un proyecto, lee en la documentación de lotes cómo se comporta la caché dentro de un lote.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Dos ahorros, dos condiciones', items: [
        ['Caché de prompts', 'Ahorra en la parte que se repite igual. Condición: va al principio y no cambia entre llamadas; las llamadas deben llegar dentro de la vida de la caché (5 minutos o 1 hora).'],
        ['Lotes (Batch API)', 'Ahorra el 50 % en todo. Condición: puedes esperar la respuesta; no vale para chat en directo.'],
      ] },
      porDentro: [
        'La caché tiene dos duraciones: la de <strong>5 minutos</strong> (escribir cuesta 1,25 veces la entrada) y la de <strong>1 hora</strong> (escribir cuesta 2 veces la entrada; compensa tras dos lecturas). Cada lectura refresca la caché. Antes de planificar con instrucciones muy cortas (como los 400 tokens de los comentarios), consulta en la documentación de caché si existe un tamaño mínimo para cachear (no lo he verificado aquí). Por eso la caché brilla con <strong>guías largas, ejemplos, documentos de referencia</strong> y no con prompts pequeños.',
        'Dos avisos de experto. Uno: <strong>no decidas por el precio unitario sin medir</strong>: el uso real de caché aparece en el campo <code>usage</code> de cada respuesta (tokens de entrada, de lectura y de escritura de caché), y es ahí donde compruebas que ahorras. Dos: no mezcles ahorros con calidad. Un modelo más barato o un lote nocturno son decisiones de producto: hay que probarlas con la misma muestra con la que probaste el modelo caro.',
      ],
      recorrido: {
        titulo: '500 informes financieros: del precio de lista al precio optimizado',
        situacion: 'Caso ficticio de finanzas. Cada informe son unos 8.000 tokens; la guía de criterios y 3 ejemplos suman 20.000 tokens y es idéntica en las 500 llamadas; cada resumen son unos 600 tokens. Precios de la página oficial de Anthropic consultada el 2026-12-10.',
        pasos: [
          ['Tú', 'El encargo y los datos medidos',
            'Eres analista de finanzas. Quiero resumir 500 informes trimestrales de empresas con una guía de criterios común (20.000 tokens, igual en todas las llamadas). Cada informe son unos 8.000 tokens y cada resumen, unos 600.\nCalcula el coste con Sonnet 5.5 (2 $ entrada / 10 $ salida por MTok):\n1) sin ahorros;\n2) con caché de prompts de 5 minutos (escritura 1,25x; lectura 0,05x en este modelo);\n3) con lotes (50 %).\nMuestra cada cuenta paso a paso y señala qué supuestos hay que verificar antes de fiarse.',
            'Se dan los datos medidos y los precios con fecha, y se pide la cuenta paso a paso, no solo el total.'],
          ['Claude', 'Cálculo sin ahorros',
            'Entrada: 500 × (20.000 + 8.000) = 14 millones de tokens → 14 × 2 = 28,00 $.\nSalida: 500 × 600 = 0,3 millones → 0,3 × 10 = 3,00 $.\nTotal: 31,00 $.',
            'La guía de 20.000 tokens se paga 500 veces: es el 71 % de la entrada.'],
          ['Claude', 'Cálculo con caché de 5 minutos',
            'Escritura de la guía (1 vez): 20.000 tokens × 2 $ × 1,25 = 0,05 $.\nLecturas (499 veces): 9,98 millones × 0,10 $ = 1,00 $.\nParte variable (los informes): 4 millones × 2 $ = 8,00 $.\nSalida: 3,00 $.\nTotal: ≈ 12,05 $. Ahorro: 61 %.\nSupuestos: las llamadas se hacen seguidas (cada lectura refresca la caché) y la guía es el prefijo idéntico.',
            'El ahorro viene de la parte repetida; lo que cambia (el informe) se paga a precio normal.'],
          ['Claude', 'Cálculo con lotes y con ambos',
            'Solo lotes: 31,00 × 0,5 = 15,50 $.\nLotes y caché, si se combinan: ≈ 6,03 $ (la mitad de 12,05 $).\nAdvertencia: confirmar en la documentación de lotes cómo se garantiza la caché dentro de un lote antes de presupuestar los 6 $.',
            'La cifra más baja es una hipótesis hasta que se mide; la cifra defendible es la que se ha probado.'],
          ['Persona', 'Decisión y verificación',
            'Decisión: caché de 5 minutos, llamadas seguidas y, si no hay urgencia, en lote.\nVerificación: 10 informes en modo real; leer el campo usage de cada respuesta (entrada, lectura y escritura de caché); comparar el coste real con 12,05 / 500 = 0,024 $ por informe.\nCalidad: los 10 resúmenes se revisan contra los informes antes de lanzar los 500 (01.5).',
            'Se fija qué se mide antes de lanzar y se separa el ahorro de la calidad.'],
        ],
        clave: 'Primero el coste de lista, después cada ahorro con su condición, y se verifica con usage en una muestra antes de comprometer la cifra.',
      },
      dilo: {
        termino: 'Caché de prompts', en: 'prompt caching',
        define: 'Mecanismo por el que la parte repetida e idéntica al principio de un prompt se guarda y se lee en llamadas siguientes a una fracción del precio de entrada.',
        equipo: 'Si siempre enviamos la misma guía larga, la guardamos una vez y las demás veces la leemos casi gratis.',
        tecnico: 'cache_control sobre el prefijo estable; escritura a 1,25x o 2x y lectura a 0,1x (0,05x en Sonnet 5.5 y Opus 5.5); se verifica con usage.',
        direccion: 'Con tareas repetidas y guías largas, el mismo trabajo cuesta una cuarta parte; lo medimos antes de comprometer el presupuesto.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Escenario 1 · Educación. Una universidad corrige 3.000 trabajos con una rúbrica de 6.000 tokens y cada trabajo de 2.500 tokens. Nadie espera la nota hasta mañana.',
          datos: [
            ['Repetido', 'Rúbrica igual en las 3.000 llamadas'],
            ['Urgencia', 'Ninguna: las notas salen a la mañana siguiente'],
            ['Modelo', 'Sonnet 5.5'],
            ['Pregunta', '¿Qué ahorros planteas?'],
          ],
          o: [
            ['Ninguno: es un coste pequeño', false, 'Con 3.000 llamadas que repiten la rúbrica, hay un ahorro claro; y plantearlo es parte del criterio.'],
            ['Caché para la rúbrica (prefijo idéntico) y lotes porque no hay urgencia, midiendo antes con una muestra', true, 'Hay una parte repetida grande (caché) y nadie espera (lotes). Se comprueba con usage.'],
            ['Cambiar a un modelo más barato sin probarlo', false, 'El ahorro por modelo es una decisión de calidad: se prueba con la misma muestra primero.'],
          ],
          experto: 'Cada ahorro tiene su condición: la caché pide un prefijo repetido; los lotes, que se pueda esperar. Y se mide en usage antes de comprometer la cifra.' },
        { tipo: 'escenario', p: 'Escenario 2 · RR. HH. Una persona de tu equipo pega cada día en la misma conversación del chat 30 comentarios más y pregunta «¿y ahora cuántos hay negativos?». Tras tres semanas, las respuestas son confusas y se agota el límite de uso.',
          datos: [
            ['Dónde', 'Chat de Claude.ai, una conversación de tres semanas'],
            ['Síntoma 1', 'Las respuestas empiezan a contradecirse'],
            ['Síntoma 2', 'Se alcanza el límite de uso de la sesión muy pronto'],
            ['Causa probable', '¿?'],
          ],
          o: [
            ['Una conversación enorme: reenvía todo cada vez, gasta más límite y rinde peor', true, 'Es el efecto escalera más el deterioro por contexto lleno. Se resuelve con una conversación nueva con un resumen.'],
            ['Los comentarios negativos gastan más tokens que los positivos', false, 'El tono no cambia el coste: cuenta el tamaño.'],
            ['El modelo se ha cansado de la tarea', false, 'No hay cansancio: hay una mesa saturada.'],
          ],
          experto: 'Una conversación larga reenvía todo en cada turno: cuesta más y empeora. Mejor una conversación por tarea y un resumen para continuar.' },
        { tipo: 'escenario', p: 'Escenario 3 · Mercados. Un equipo de mercados quiere pasar cada mañana a las 8:00 un resumen de 40 noticias con un prompt de 800 tokens y noticias de 600. Necesitan el resultado en el momento.',
          datos: [
            ['Repetido', '800 tokens de instrucciones, iguales, una vez al día'],
            ['Urgencia', 'Inmediata: el resultado se usa a las 8:05'],
            ['Volumen', '40 llamadas diarias de 1.400 tokens y 200 de salida'],
            ['Propuesta', 'Usar lotes para ahorrar el 50 %'],
          ],
          o: [
            ['Sí: lotes, ahorra la mitad siempre', false, 'Las respuestas de un lote son asíncronas; no encajan en algo que se necesita en el momento.'],
            ['No lotes; el coste ya es de céntimos al día, y lo importante es la puntualidad y la calidad', true, '40 × 1.400 = 56.000 tokens de entrada y 8.000 de salida: con Sonnet 5.5, 0,19 $ al día. Ahorrar el 50 % no compensa el riesgo de retraso.'],
            ['Caché de 1 hora, porque el prompt es largo', false, '800 tokens es poco para cachear y la escritura de 1 hora cuesta el doble.'],
          ],
          experto: 'Un ahorro del 50 % de céntimos no justifica añadir complejidad o retrasar un proceso que necesita inmediatez. Ahorra donde hay volumen.' },
        { tipo: 'auditar', p: 'Auditoría · Presupuesto de un proyecto de clasificación. Hay cuatro fallos.',
          lineas: [
            'Tarea: clasificar 10.000 correos, a una llamada por correo.',
            'Estimamos 300 palabras por correo = 300 tokens.',
            'Coste = 10.000 × 300 tokens de entrada × 3 $ por millón = 9 $.',
            'Los precios los copiamos de un artículo de hace un año.',
            'El modelo elegido es el más potente «por si acaso».',
            'No hemos probado con ninguna muestra.',
          ],
          fallos: [
            [1, 'Confunde palabras con tokens: 300 palabras no son 300 tokens (unos 550 con la regla ÷ 0,55).', 'Estimar con palabras ÷ 0,55 y medir con el contador de tokens.'],
            [2, 'Falta la salida (más cara) y el precio de entrada está sin verificar.', 'Sumar la salida por su precio y usar los precios actuales con su fecha.'],
            [3, 'Los precios y los modelos cambian con frecuencia; uno desfasado da una cifra falsa.', 'Consultar la página oficial de precios el día del cálculo y anotar la fecha.'],
            [4, 'Elegir el modelo más caro sin criterio multiplica el coste sin demostrar que hace falta.', 'Probar un modelo pequeño con una muestra y subir solo si no basta.'],
          ] },
        { tipo: 'mejorar', p: 'Reescribe esta petición para que ocupe menos contexto y su respuesta sea más corta, sin perder lo que necesitas.',
          original: 'Te pego la exportación completa del sistema de RR. HH. (60 columnas, 4.000 filas). Explícame todo lo que veas sobre la rotación.',
          modelo: 'Te adjunto una exportación seudonimizada con 5 columnas (id_empleado, área, fecha_alta, fecha_baja, tipo_baja), filtrada al área de Logística.\nCalcula la rotación voluntaria de 2026 por trimestre.\nResponde con una tabla de cuatro filas y tres conclusiones de una frase, cada una con su cifra.\nSin introducción.',
          mira: [
            'Envía solo las columnas y filas que necesita la pregunta.',
            'Pide una tarea concreta, no «todo lo que veas».',
            'Acota el tamaño y la forma de la respuesta.',
            'Protege los datos (seudonimizados).',
          ] },
      ],
      llevate: 'Caché de prompts: lo que se repite igual al principio se lee a una fracción del precio. Lotes: 50 % si puedes esperar. Cada ahorro tiene su condición, se mide en usage con una muestra y no sustituye a la calidad.',
    },
  ],

  taller: {
    intro: 'Tres escenarios de decisión sobre tokens y coste, una auditoría de un presupuesto, y una petición que recortar. Con papel y calculadora: todas las cuentas se hacen con la fórmula del tema.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · RR. HH. Quieres que cada mes se clasifiquen solas las respuestas abiertas de la encuesta de pulso: 800 comentarios.',
        datos: [
          ['Volumen', '800 comentarios al mes, 400 tokens de entrada y 60 de salida cada uno'],
          ['Modelo candidato', 'Haiku 5.5 (0,10 $ / 0,50 $ por MTok)'],
          ['Cuenta', '¿Cuánto cuesta al mes?'],
          ['Condición', 'Se valida con una muestra de 100 clasificada a mano'],
        ],
        o: [
          ['Unos 0,05 $ al mes: 0,32 M tokens de entrada × 0,10 + 0,048 M de salida × 0,50', true, '0,032 + 0,024 = 0,056 $: cinco o seis céntimos. El coste es irrelevante; lo importante es la calidad medida.'],
          ['Unos 5 $ al mes', false, 'Revisa los millones: 800 × 400 son 320.000 tokens, no 3,2 millones.'],
          ['Unos 50 $ al mes', false, 'Muy por encima: son del orden de céntimos con Haiku 5.5.'],
        ],
        experto: 'Con tareas pequeñas el coste en tokens es casi cero; lo que se decide es la calidad (muestra revisada) y la revisión humana del resultado.' },
      { tipo: 'escenario', p: 'Escenario 2 · Finanzas. Un analista quiere resumir 120 informes de 60.000 tokens con Sonnet 5.5 y duda entre Haiku 5.5 y Sonnet 5.5. Cada resumen son unos 1.000 tokens.',
        datos: [
          ['Entrada total', '120 × 60.000 = 7,2 millones de tokens'],
          ['Salida total', '120 × 1.000 = 0,12 millones'],
          ['Haiku 5.5', 'Cada prompt (60.000) está por debajo de 100.000 tokens: 0,10 $ / 0,50 $'],
          ['Pregunta', '¿Cuánto cuesta con cada uno y cuál usa primero?'],
        ],
        o: [
          ['Haiku ≈ 0,78 $ y Sonnet ≈ 15,60 $; empezar por Haiku con una muestra y subir a Sonnet si no basta', true, 'Haiku: 7,2 × 0,10 + 0,12 × 0,50 = 0,72 + 0,06 = 0,78 $. Sonnet: 14,40 + 1,20 = 15,60 $. Se decide midiendo calidad.'],
          ['Haiku ≈ 7,8 $ y Sonnet ≈ 156 $', false, 'Falta un factor 10: revisa la coma de los millones.'],
          ['Los dos cuestan lo mismo porque son del mismo tamaño de ventana', false, 'La ventana no fija el precio; cada modelo tiene su tarifa.'],
        ],
        experto: 'El presupuesto se calcula por modelo y la elección se hace con una muestra: si el pequeño basta, el ahorro es de 20 veces; si no, se sube.' },
      { tipo: 'escenario', p: 'Escenario 3 · Educación. Un docente pega en el chat de Claude.ai un libro entero (300.000 palabras) para preguntar por un capítulo y se queda sin límite de uso en una hora.',
        datos: [
          ['Material', '300.000 palabras ≈ 545.000 tokens'],
          ['Pregunta', 'Sobre el capítulo 7 (unas 6.000 palabras)'],
          ['Síntoma', 'El límite de uso se acaba y las respuestas son vagas'],
          ['Duda', '¿Qué haría un profesional?'],
        ],
        o: [
          ['Pegar el libro en otra conversación por si acaso', false, 'Repetir el error: contexto enorme, más gasto y menos precisión.'],
          ['Adjuntar solo el capítulo 7 y, si hacen falta más, otros capítulos concretos; una conversación por pregunta', true, 'Menos entrada, más foco y menos límite gastado. Que quepa no es que funcione.'],
          ['Cambiar de plan de Claude por uno más caro', false, 'Antes de pagar más, se elimina lo que sobra: el problema es el diseño de la petición.'],
        ],
        experto: 'Se envía lo que la pregunta necesita. Un libro entero rara vez lo necesita, y la propia documentación avisa del deterioro con contextos grandes.' },
      { tipo: 'auditar', p: 'Auditoría · Ficha de coste de un proyecto de resúmenes. Hay cuatro fallos.',
        lineas: [
          'Tarea: resumir 1.000 informes de 10.000 palabras cada uno.',
          'Estimamos 10.000 tokens por informe, porque «un token es una palabra».',
          'Modelo: Fable 5.2, el más potente, a 8 $ por millón de tokens de entrada.',
          'Coste = 1.000 × 10.000 × 8 $ = 80.000.000 $.',
          'No contamos la salida porque «es solo un resumen».',
        ],
        fallos: [
          [1, 'Un token no es una palabra: 10.000 palabras son unos 18.000 tokens.', 'Palabras ÷ 0,55 y medir con el contador de tokens.'],
          [2, 'El modelo más potente se elige sin probar si hace falta.', 'Probar un modelo más pequeño con una muestra.'],
          [3, 'El precio es por millón de tokens, no por token: la cuenta está mal por un factor de un millón.', '1.000 × 18.000 = 18 millones de tokens; 18 × 8 $ = 144 $ de entrada.'],
          [4, 'La salida también se cobra, y a un precio mayor (40 $ por millón con Fable 5.2).', 'Sumar la salida: tokens del resumen × 40 $ ÷ 1.000.000.'],
        ] },
    ],
  },

  practica: [
    ['Estima los tokens de un documento tuyo', 'Cuenta las palabras de un informe de tu trabajo, estima sus tokens (÷ 0,55) y decide qué parte de la ventana ocuparía. Si tienes acceso a la API, comprueba con el contador de tokens y compara.', 10],
    ['Recorta una exportación', 'Con una exportación ficticia, decide qué columnas necesita realmente una pregunta concreta y cuántas sobran. Reescribe la petición para que envíe solo lo necesario y acote la salida.', 10],
    ['Calcula un coste y compara dos modelos', 'Si un informe usa 50.000 tokens de entrada y 3.000 de salida, calcula su coste con Sonnet 5.5 y con Haiku 5.5, y por 200 informes. Anota la fecha de los precios.', 10],
    ['Opcional: prueba con la caché y los lotes', 'Con una tarea tuya que repita una guía larga, calcula cuánto bajaría con caché de 5 minutos y con lotes. Escribe qué comprobarías en usage antes de fiarte.', 10],
  ],
  entregable: {
    titulo: 'La ficha de coste de una tarea que automatizarías',
    enunciado: 'Elige una tarea repetida de cualquiera de tus ámbitos (clasificar el buzón de RR. HH., resumir informes financieros, extraer datos de CV, corregir trabajos) que podría hacerse con la API. Haz su ficha de coste con datos ficticios realistas, compara dos modelos, valora si ayudarían la caché de prompts o los lotes y añade tu recomendación con la fecha de los precios.',
    entrega: [
      'La tarea, su volumen mensual y qué entra y qué sale en cada ejecución.',
      'La estimación de tokens de entrada y de salida por ejecución, con el método usado (regla, contador o muestra).',
      'El coste por ejecución y mensual con dos modelos, con la fecha de los precios.',
      'Si caché o lotes ayudarían y con qué condiciones, y qué mirarías en usage para comprobarlo.',
    ],
    rubrica: [
      ['Estimación', 'Sin método o contando páginas o palabras como tokens.', 'Tokens estimados con palabras ÷ 0,55 o con el contador.', 'Y separa instrucciones, material y respuesta, y la valida con una muestra.'],
      ['Cálculo', 'Solo la entrada, o errores de millones.', 'Entrada y salida con su precio, por ejecución y al mes, con fecha.', 'Y compara dos modelos con el mismo volumen y razona la elección por calidad medida.'],
      ['Ahorros', 'No propone reducir nada.', 'Recorta entrada o acota la salida.', 'Y evalúa caché y lotes con sus condiciones y calcula el ahorro.'],
      ['Riesgos', 'Supone que cabe y funciona.', 'Menciona que los precios cambian y que caber no es funcionar bien.', 'Y define qué medir antes de lanzar (muestra, usage, revisión de calidad).'],
    ],
    revisar: 'Actúa como responsable de finanzas que revisa un presupuesto de IA. Evalúa mi ficha de coste con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí la tarea, el volumen, la estimación de tokens, los cálculos, la comparación de modelos y tu recomendación]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, revisa mis cálculos paso a paso y dime si alguno está mal. No uses precios que no estén en mi ficha.',
  },

  errores: [
    ['Enviar la exportación completa por comodidad.', 'Filtrar filas y columnas antes.'],
    ['Calcular el coste solo con la entrada, o con palabras en vez de tokens.', 'Sumar la salida (cinco veces más cara) y estimar con palabras ÷ 0,55 o con el contador.'],
    ['Confundir «cabe» con «funciona bien», y arrastrar una conversación interminable.', 'Menos material, por lotes o una conversación nueva con un resumen (01.3).'],
    ['Fiarse de un precio sin fecha o de un recuento hecho con otro modelo.', 'Consultar la página oficial el día del cálculo y contar con el modelo que vas a usar.'],
  ],
  clave: {
    frases: [
      { cuando: 'Vas a enviar un archivo grande', frase: '«Te adjunto solo las columnas [lista] del periodo [fechas].»', evita: 'Pagar y llenar el contexto con datos que la tarea no usa.' },
      { cuando: 'Solo necesitas un dato', frase: '«Dame solo la cifra y cómo la has calculado, en tres líneas.»', evita: 'Respuestas largas: la salida es la parte cara.' },
      { cuando: 'La conversación se ha hecho muy larga', frase: '«Resume lo acordado en diez líneas para empezar una conversación nueva.»', evita: 'Gastar más límite y peores respuestas por exceso de contexto.' },
      { cuando: 'Vas a repetir una tarea muchas veces en la API', frase: 'Coste = entrada × su precio + salida × su precio, por ejecución y por volumen, con fecha.', evita: 'Sorpresas en la factura.' },
      { cuando: 'Quieres estimar el tamaño de un texto', frase: 'Palabras ÷ 0,55 ≈ tokens; para presupuestar, el contador de tokens con el modelo a usar.', evita: 'Calcular a ojo con el modelo equivocado.' },
    ],
    ejemplos: [
      [
        'Te paso el archivo completo de ventas (60 columnas, 40.000 filas). ¿Cuánto se vendió en marzo?',
        'Te paso solo las columnas fecha e importe de 2026. Dime el total de marzo y cómo lo calculas, en tres líneas.',
        'menos entrada y una salida corta: más barato y con menos ruido.',
      ],
      [
        'Coste = 1.000 llamadas × tokens de entrada × precio de entrada.',
        'Coste por llamada = entrada × su precio + salida × su precio; después, × 1.000 llamadas, con el precio y su fecha.',
        'la respuesta también se paga, y es la parte cara.',
      ],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Calculas el coste de una tarea en la API contando solo los tokens que envías. ¿Qué te falta?',
        o: [
          ['Nada: es lo que se paga', false, 'También se paga la respuesta.'],
          ['El número de palabras', false, 'Las palabras solo sirven para estimar los tokens.'],
          ['Los tokens de la respuesta, que cuestan más', true, 'En los modelos actuales, la salida cuesta cinco veces la entrada.'],
        ] },
      { tipo: 'elegir', p: 'El archivo cabe en la ventana de contexto. ¿Lo analizará bien?',
        o: [
          ['No necesariamente: mejor filtrar o ir por lotes', true, 'Cuando la precisión importa, menos material y por lotes.'],
          ['Sí: si cabe, funciona', false, 'Caber no es lo mismo que funcionar bien.'],
          ['Solo si es un PDF', false, 'El formato no cambia el problema.'],
        ] },
      { tipo: 'detectar', p: 'Una línea gasta más de lo necesario. ¿Cuál?',
        lineas: [
          'Te adjunto las columnas fecha e importe de 2026.',
          'Dime el total de ventas de marzo.',
          'Explícalo con todo detalle en un informe de varias páginas.',
          'Indica cómo lo has calculado.',
        ],
        fallo: 2, porque: 'Para una cifra, un informe largo multiplica la salida, que es la parte cara.', arreglo: '«Respóndeme en tres líneas: la cifra y su cálculo.»' },
    ],
  },
  chuleta: {
    titulo: 'Tokens y coste',
    puntos: [
      'Envía solo lo que la tarea usa: filtra filas y columnas antes.',
      'La respuesta también ocupa y se paga, y es la parte cara: pide el tamaño justo.',
      'Coste = entrada × su precio + salida × su precio, por ejecución y por volumen, con la fecha del precio.',
    ],
    plantilla: 'Cálculo de coste de una tarea en la API',
  },

  entrevista: [
    ['Un cliente quiere clasificar 50.000 textos cortos al mes con IA. ¿Cómo estimas el coste antes de comprometerte?',
      'Mido una muestra con el contador de tokens y el id del modelo que usaría, saco tokens medios de entrada y salida, y calculo entrada × precio + salida × precio, por MTok y con fecha. Lo comparo con un modelo pequeño y otro mayor, pruebo la calidad en una muestra revisada a mano y lo multiplico por el volumen. Después valoro caché y lotes según si hay prefijo repetido y si se puede esperar.',
      'Que no estima por palabras ni por intuición, que sabe que la salida es más cara, que mide con muestra y que no confunde ahorro con calidad.'],
    ['¿Por qué una conversación larga con Claude gasta más y suele dar peores respuestas?',
      'Porque en cada turno se vuelve a enviar todo el historial (la entrada crece como una escalera) y porque con la mesa llena la precisión y el recuerdo empeoran, algo que la propia documentación reconoce como degradación del contexto. Lo mejor es una conversación por tarea y, si hay que continuar, un resumen para empezar de nuevo.',
      'Que entiende el mecanismo (el reenvío) y no solo la regla práctica, y que lo conecta con el coste y con la calidad.'],
    ['¿Cuándo usarías la caché de prompts y cuándo los lotes?',
      'Caché cuando una parte grande del prompt se repite idéntica al principio de muchas llamadas (guía, ejemplos, documentos), porque leerla cuesta una fracción de la entrada. Lotes cuando nadie espera la respuesta inmediata, porque dan un 50 % de descuento. No los usaría en un proceso que necesita respuesta en el momento ni con prompts muy cortos. Y verifico el ahorro real en el campo usage.',
      'Que enuncia la condición de cada ahorro, sabe cuándo no aplican y propone medir en vez de suponer.'],
    ['¿En qué se parece y en qué se diferencia pagar por token en la API y usar un plan de suscripción de Claude?',
      'Se parece en la unidad: todo se mide en tokens. Se diferencia en cómo se cobra: en la API pagas por token y tú o TI controláis el gasto; en la suscripción pagas una cuota y tienes límites de uso por sesión y por semana. En ambos influye la longitud de la conversación, el modelo y las herramientas.',
      'Que no confunde los dos productos y sabe explicar a dirección por qué el coste de una tarea grande se estima con la API y no con la cuota.'],
  ],

  esencial: {
    resumen: [
      'Token = trozo de texto; con el tokenizador actual, 1 millón de tokens ≈ 555.000 palabras (palabras ÷ 0,55 ≈ tokens). Para presupuestar, el contador de tokens con el modelo que vas a usar.',
      'La ventana de contexto es la mesa de trabajo: incluye entrada y salida (instrucciones, mensajes, archivos, herramientas y respuesta). Los modelos actuales tienen 1 millón de tokens, pero caber no es funcionar bien.',
      'Una conversación larga reenvía todo en cada turno: gasta más límite de uso y rinde peor. Mejor una conversación por tarea.',
      'En la API se paga por token; la salida cuesta cinco veces la entrada. En Claude.ai pagas una suscripción con límites por sesión de cinco horas y semanales.',
      'Caché de prompts (lectura a 0,1x o 0,05x) y lotes (50 %) abaratan las tareas repetidas o no urgentes; cada uno tiene su condición y se verifica con usage.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['El archivo es muy grande', 'Filtra filas y columnas antes de enviarlo.'],
      ['Solo necesitas una cifra', 'Pide la cifra y su cálculo, no un informe.'],
      ['Vas a repetir la misma tarea muchas veces en la API', 'Calcula el coste por ejecución con una muestra y compara dos modelos.'],
      ['Hay un prefijo largo e idéntico en todas las llamadas', 'Caché de prompts, con el prefijo al principio; verifica en usage.'],
      ['Nadie espera la respuesta en el momento', 'Lotes: 50 % de descuento; comprueba la caché dentro del lote.'],
      ['La conversación es muy larga', 'Empieza una nueva con un resumen (01.3).'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Cálculo de coste de una tarea en la API', uso: 'Antes de automatizar una tarea repetida.',
        texto: 'Tarea: [nombre]\nTokens de entrada por ejecución: [n]  (palabras ÷ 0,55, o contador de tokens con el modelo a usar)\nTokens de salida por ejecución: [n]\nModelo: [modelo] → [precio entrada] $/MTok y [precio salida] $/MTok (fecha de los precios: [AAAA-MM-DD])\nCoste por ejecución = entrada × precio/1.000.000 + salida × precio/1.000.000 = [x] $\nEjecuciones al mes: [n] → coste mensual: [x] $\nAhorros posibles: caché (prefijo repetido: sí/no) · lotes (se puede esperar: sí/no)\nVerificación: muestra de [n] medida en usage; calidad revisada en [n] casos.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Petición con salida acotada', uso: 'Cuando solo necesitas lo esencial.',
        texto: '[Tarea].\nResponde con [n] puntos de una frase como máximo, cada uno con la cifra que lo respalda.\nSin introducción ni conclusión.' },
      { tipo: 'Prompt', donde: 'chat', secundaria: true, nombre: 'Revisión de un presupuesto de tokens', uso: 'Para que Claude audite tu cálculo de coste antes de presentarlo.',
        texto: 'Actúa como analista de costes de IA. Revisa mi presupuesto y no lo reescribas.\n<presupuesto>\n[pega tarea, volumen, tokens de entrada y salida, modelo, precios y fecha, y el total]\n</presupuesto>\nComprueba, uno por uno: 1) que tokens y palabras no se confunden; 2) que los precios son por millón de tokens y la cuenta cuadra; 3) que está la salida; 4) que los precios tienen fecha y un modelo concreto; 5) que si propongo caché o lotes aparecen sus condiciones.\nDevuelve una tabla con cada comprobación, bien/mal y la corrección. No uses precios que no estén en mi texto: si falta alguno, dímelo.' },
    ],
  },
  repaso: [
    ['¿Cuántas palabras son, más o menos, un millón de tokens?', 'Unas 555.000 palabras con el tokenizador actual, según la documentación; varía con el idioma y el contenido.'],
    ['¿Qué cuenta dentro de la ventana de contexto?', 'Todo: instrucciones, mensajes, archivos, herramientas y la respuesta, incluido el razonamiento.'],
    ['¿Por qué una conversación larga cuesta más y rinde peor?', 'Porque en cada turno se reenvía todo el historial y porque, al crecer el contexto, la precisión y el recuerdo se degradan.'],
    ['¿Qué es más caro en la API, la entrada o la salida?', 'La salida: en los modelos actuales cuesta cinco veces más por token.'],
    ['¿Qué ahorros ofrecen la caché de prompts y los lotes y cuál es su condición?', 'Caché: leer el prefijo repetido a una fracción del precio, si va al principio y es idéntico. Lotes: 50 %, si puedes esperar la respuesta. Ambos se verifican en usage.'],
  ],
  masAlla: [
    ['Qué pasa al llegar al límite', 'Si la entrada no cabe, la API devuelve un error («prompt is too long»); si la entrada más la salida se pasa de la ventana, la generación se detiene con el motivo model_context_window_exceeded. Para conversaciones largas existe la compactación en el servidor (en beta): resumir lo anterior para seguir.'],
    ['El razonamiento también gasta', 'Con razonamiento adaptativo, los tokens de pensamiento cuentan como salida y se cobran. El nivel de esfuerzo (01.4) cambia cuánto piensa el modelo, y por tanto el coste.'],
    ['Los precios cambian', 'Los precios, los modelos y los límites cambian con frecuencia. Antes de presupuestar, consulta siempre la página oficial de precios y anota la fecha: la tabla de esta lección es del 2026-12-10.'],
    ['Otros costes de la API', 'Las herramientas añaden tokens (definiciones y resultados), la búsqueda web se cobra aparte por búsqueda y la residencia de datos en EE. UU. aplica un multiplicador de 1,1 en los modelos 4.6 y posteriores. Lo verás en 06.x y en 13.3.'],
  ],
  glosario: [
    ['Token', 'Trozo de texto (palabra, parte de palabra o signo) con el que el modelo lee, escribe y cobra.'],
    ['Tokenizador', 'Programa que parte el texto en tokens; cambia entre generaciones de modelos.'],
    ['Ventana de contexto', 'Cantidad máxima de tokens que el modelo puede tener en cuenta a la vez, entrada y salida incluidas.'],
    ['Entrada y salida', 'Entrada (input) es lo que envías; salida (output) es lo que el modelo escribe. Se cobran a precios distintos.'],
    ['MTok', 'Millón de tokens: la unidad en la que se dan los precios.'],
    ['Contador de tokens', 'Servicio gratuito de la API que dice cuántos tokens de entrada ocupa un mensaje para un modelo concreto.'],
    ['Coste unitario', 'Coste de una ejecución de la tarea; multiplicado por el volumen da el coste total.'],
    ['Caché de prompts', 'Mecanismo que guarda la parte repetida de un prompt para leerla después a una fracción del precio.'],
    ['Lotes (Batch API)', 'Envío masivo de peticiones con respuesta asíncrona y un 50 % de descuento.'],
  ],
  fuentes: [
    ['Claude Docs · Pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
    ['Claude Docs · Models overview', 'https://platform.claude.com/docs/en/about-claude/models/overview'],
    ['Claude Docs · Context windows', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'],
    ['Claude Docs · Token counting', 'https://platform.claude.com/docs/en/build-with-claude/token-counting'],
    ['Centro de ayuda · Límites de uso y de longitud en Claude.ai', 'https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work'],
  ],
};
