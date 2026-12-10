// Tema 01.1 · Qué es un modelo de lenguaje: predicción, entrenamiento y por qué alucina — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-10).
// Módulo 01 · Entiende la IA. Es el primer tema de contenido: el alumno llega de cero. Tres escalones: s1 «Desde cero» (autocompletado gigante,
// tokens, entrenar, fecha de corte, alucinación), s2 «Cómo se usa» (ORIGEN del hábito «fuente»: dale la fuente, no la describas; id de sesión s2
// intacto porque habitos.js apunta a '01-01:s2'), s3-s4 «Nivel profesional» (por qué inventa y cómo se reduce; explicar a dirección qué puede y qué no).
// Conserva lo útil de la versión anterior (el 14 % inventado, las tres fuentes, citas literales, anclaje) y lo reorganiza y amplía.
// Fuentes verificadas el 2026-12-10 (documentación oficial de Anthropic):
// - anthropic.com/research/tracing-thoughts-language-model («Tracing the thoughts of a large language model»): el modelo a veces planifica
//   por adelantado (p. ej. la rima de un verso); por defecto el circuito del «no sé» está activo y se inhibe cuando reconoce una entidad
//   conocida, lo que puede producir una respuesta plausible sin base; Anthropic reconoce que aún no entiende del todo cómo funcionan.
// - platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations: permitir «no lo sé»; citas literales
//   (en documentos largos, >20k tokens, extraer primero las citas); verificar con citas y retirar la afirmación sin cita; restringir al
//   material dado; mejor de N respuestas; refinado iterativo. Las técnicas «reducen mucho, no eliminan»: validar lo crítico.
// - platform.claude.com/docs/en/models/overview (consultada el 2026-12-10): Claude Sonnet 5.5, Haiku 5.5, Opus 5.5 y Fable 5.2 tienen
//   «reliable knowledge cutoff» y «training data cutoff» de junio de 2026, y ventana de contexto de 1M tokens. Estos datos cambian con cada modelo.
// NO afirmado por no estar verificado: de qué textos concretos se entrena cada modelo; cifras de tamaño del entrenamiento.
window.LECCIONES_V5['01-01'] = {
  id: '01-01', modulo: '01', orden: 1, formato: 7,
  titulo: 'Qué es un modelo de lenguaje: predicción, entrenamiento y por qué alucina',
  subtitulo: 'Un autocompletado gigante entrenado con muchísimo texto: por qué sabe tanto, por qué ignora lo de tu empresa y por qué a veces se inventa las cosas con total seguridad',
  minutos: 40, minPractica: 40, dominios: ['D3', 'D5'],
  aprender: [
    ['Explicar qué hace un modelo de lenguaje', 'Predice la siguiente palabra (token) una y otra vez, como un autocompletado gigante entrenado con muchísimo texto.'],
    ['Dar la fuente en vez de describirla', 'Lo de tu empresa solo lo sabe si se lo das: adjunta el archivo o pega el texto real; lo que no le das, lo supone.'],
    ['Explicar a dirección qué puede y qué no puede hacer', 'Dónde acierta, dónde alucina y qué controles lo reducen (permitir el «no lo sé», citas y verificación).'],
  ],

  apertura: {
    encargo: [
      'Martes, 11:30. En plena reunión, el director de Operaciones pregunta: «¿Cuánta rotación tenemos en Logística?». Abres Claude en el móvil y escribes la pregunta tal cual. La respuesta llega en segundos y suena impecable: <strong>«La rotación de Logística se sitúa en torno al 14 %, por encima de la media del sector»</strong>.',
      'Pero Claude no ha visto ningún dato de tu empresa. ¿De dónde ha salido ese 14 %? Y, sobre todo, ¿cómo evitas que mañana una cifra así llegue a un informe? En este tema entenderás qué hay dentro de un modelo de lenguaje, desde cero, para saber cuándo fiarte y cómo pedir.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué ha pasado con el 14 %?',
        o: [
          ['Claude ha consultado las bases de datos de la empresa', false, 'No tiene acceso a tus datos salvo que se los des o se conecte a ellos de forma explícita. Sesión 2.'],
          ['Ha generado una cifra plausible para ese tipo de pregunta, sin base en tus datos', true, 'Un modelo de lenguaje produce la continuación más probable. Sin tus datos, «plausible» es lo mejor que puede ofrecer. Sesiones 1 y 3.'],
          ['Ha buscado la cifra en internet', false, 'Solo busca si la búsqueda está activada, y aun así no encontraría la rotación interna de tu empresa.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Autocompletado gigante', minutos: 11,
      titulo: 'Un modelo de lenguaje predice la siguiente palabra, una y otra vez',
      pregunta: '¿Qué es exactamente Claude y qué hace cuando le escribo?',
      problema: 'Para entender de dónde sale el 14 % hay que entender qué hace Claude cuando le escribes. No busca la respuesta en ningún archivo: la escribe, palabra a palabra.',
      idea: [
        'Piensa en el <strong>autocompletado del móvil</strong>: escribes «Buenos» y te sugiere «días». Ahora imagina un autocompletado que ha leído una parte enorme de lo que se ha escrito (libros, artículos, páginas web, manuales, código) y que, en lugar de sugerir una palabra, puede seguir escribiendo párrafos enteros. Eso es, en esencia, un <strong>modelo de lenguaje</strong> (en inglés <em>large language model</em>, LLM): un programa que, dado un texto, <strong>predice cómo continúa</strong>. Claude es uno de ellos.',
        'No predice palabras enteras sino trozos llamados <strong>tokens</strong> (una palabra corta, o la parte de una larga; el tema 01.2 los explica con detalle). Escribe un token, lo añade al texto, y vuelve a predecir el siguiente teniendo en cuenta todo lo anterior: tu pregunta, la conversación y lo que ya lleva escrito. Así se forma una respuesta: <strong>un token detrás de otro</strong>. Y <strong>entrenar</strong> un modelo es, en una frase, enseñarle a acertar el siguiente token mostrándole muchísimo texto y corrigiendo sus fallos millones de veces, hasta que acierta con soltura (y después se le ajusta para que se comporte como un asistente útil; lo verás en 01.A2).',
      ],
      visual: { tipo: 'flujo', titulo: 'Cómo se forma una respuesta, token a token', items: [
        ['Tu mensaje y la conversación', 'Es el texto de partida: todo lo que el modelo tiene delante'],
        ['El modelo predice el siguiente token', 'Calcula qué trozo de texto es más probable que venga ahora'],
        ['Se añade al texto', 'El token elegido pasa a formar parte de lo ya escrito'],
        ['Se repite hasta terminar', 'Con el texto ampliado, vuelve a predecir, hasta cerrar la respuesta'],
      ] },
      porDentro: [
        'De esto salen tres ideas que lo explican casi todo. <strong>Primera: por qué «sabe» cosas.</strong> Para predecir bien el texto de millones de documentos tuvo que aprender gramática, hechos, estilos y hasta formas de razonar: lo que sabe es lo que le hizo falta para acertar. <strong>Segunda: por qué tiene una fecha de corte.</strong> Aprende de textos hasta una fecha (la <strong>fecha de corte</strong>); lo posterior no lo ha visto. La documentación de Anthropic indica hoy, para sus modelos actuales, junio de 2026 (consultado el 2026-12-10; cambia con cada modelo). <strong>Tercera: por qué a veces inventa.</strong> Si no sabe algo, sigue produciendo «lo que suena como una buena respuesta»; a eso se le llama <strong>alucinación</strong>: una respuesta plausible pero sin base real. Lo verás a fondo en la sesión 3.',
        'Ojo con quedarse corto: no es un simple autocompletado de palabra en palabra. La investigación de interpretabilidad de Anthropic muestra que a veces <strong>planifica por adelantado</strong>: al escribir un verso con rima, elige antes la palabra con la que rimará y construye la línea para llegar a ella. Y la propia Anthropic reconoce que todavía no entiende del todo cómo hacen los modelos la mayor parte de lo que hacen. Para ti, la conclusión práctica es la misma: <strong>genera texto, no consulta una tabla de datos</strong>.',
      ],
      dilo: {
        termino: 'Modelo de lenguaje', en: 'large language model, LLM',
        define: 'Sistema entrenado con grandes cantidades de texto que genera respuestas prediciendo, token a token, la continuación más probable según el contexto que recibe.',
        equipo: 'Claude no busca las respuestas en una base de datos: las escribe. Por eso sabe mucho en general, pero no nuestras cifras.',
        tecnico: 'Es un modelo generativo que predice el siguiente token condicionado al contexto; puede planificar a varios tokens vista, pero no recupera datos salvo que se los demos o use herramientas.',
        direccion: 'La IA redacta y razona muy bien, pero no sustituye a nuestras fuentes de datos: las cifras salen de nuestros sistemas, no de ella.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿A qué corresponde cada frase?',
          cajas: ['Predecir', 'Entrenar', 'Alucinar'],
          items: [
            ['Calcula qué token es el más probable que venga ahora y lo escribe', 0, 'Es lo que hace cada vez que genera.'],
            ['Se le muestra muchísimo texto y se corrige hasta que acierta el siguiente token', 1, 'Es cómo adquiere lenguaje y conocimiento general.'],
            ['Da una cifra con aplomo que no sale de ningún dato', 2, 'Respuesta plausible sin base real.'],
            ['Al contestar, elige antes la palabra con la que rimará un verso', 0, 'Predicción con cierta planificación por adelantado.'],
          ] },
        { tipo: 'elegir', p: '¿Cuál de estas frases describe mejor lo que hace Claude al responder?',
          o: [
            ['Genera la respuesta por tokens, eligiendo continuaciones probables según todo lo anterior, y a veces planifica por adelantado', true, 'Es la descripción precisa: generación condicionada al contexto, con cierta planificación.'],
            ['Busca la respuesta en una base de conocimiento y la copia', false, 'No hay una base de respuestas: genera el texto en cada ocasión.'],
            ['Autocompleta palabra a palabra sin ninguna planificación', false, 'La investigación de Anthropic muestra que a veces planifica, como al elegir antes la rima de un verso.'],
          ] },
      ],
      llevate: 'Un modelo de lenguaje es un autocompletado gigante: predice el siguiente token con lo que ha aprendido de muchísimo texto hasta su fecha de corte. Sabe mucho en general, no consulta tus datos y, si no sabe, puede inventar.',
    },
    {
      id: 's2', corto: 'Dale la fuente', minutos: 12,
      recuerda: { h: 'donde', p: 'Según 01.0, ¿a dónde va una pregunta que solo necesita una respuesta que vas a leer tú?', r: 'Al chat: una respuesta o un texto, al chat; archivos creados o cambiados, a un agente; algo que se repite solo, a un sistema.' },
      titulo: 'Lo de tu empresa solo lo sabe si se lo das: dale la fuente, no la describas',
      pregunta: '¿Qué sabe Claude de mi trabajo, qué no, y cómo le doy lo que le falta?',
      problema: 'Claude sabe qué es la rotación de personal, cómo se suele calcular y qué factores la explican. Pero no sabe cuántas bajas hubo en Logística en octubre ni cómo define la rotación tu comité. Hay que dárselo, y hay una forma buena y una mala de hacerlo.',
      idea: [
        'Lo que Claude puede usar para responder sale de <strong>tres fuentes</strong>. Del <strong>entrenamiento</strong>: lenguaje, conocimiento general y capacidad de razonar, hasta su fecha de corte. De la <strong>conversación</strong>: lo que le escribes o adjuntas. Y de sus <strong>herramientas</strong>, si están activadas: búsqueda web, lectura de archivos, cálculos con código o conectores con otros servicios (tema 03.7). <strong>Tu empresa casi nunca está en la primera.</strong> La exportación del sistema de RR. HH., la definición de rotación de tu comité o la política de teletrabajo vigente solo existen para Claude si están en la conversación.',
        'De ahí nace el primer hábito del máster, <strong>«Dale la fuente, no la describas»</strong>: cuando una respuesta depende de algo de tu empresa, <strong>adjunta el archivo o pega el texto real</strong>; no se lo cuentes de memoria. Si se lo describes («tenemos unas 600 personas y la rotación suele ir por el 10 %»), Claude trabaja con tu descripción, que puede estar incompleta o equivocada. Y <strong>lo que no le das, lo supone</strong>: rellena el hueco con lo más probable, sin avisar.',
      ],
      visual: { tipo: 'tabla', titulo: 'De dónde sale cada respuesta', ancho: 640, cab: ['Fuente', 'Qué aporta', 'Límite'], filas: [
        ['Entrenamiento', 'Lenguaje, conocimiento general, razonamiento', 'Hasta su fecha de corte; no conoce tu empresa'],
        ['Tu conversación', 'Tus datos, definiciones y ejemplos', 'Solo lo que le das y cabe (tema 01.2)'],
        ['Herramientas', 'Búsqueda, archivos, cálculos, conectores', 'Solo si están activadas'],
      ] },
      porDentro: [
        'Al conocimiento que el modelo trae del entrenamiento se le llama <strong>conocimiento paramétrico</strong>: está repartido en sus <strong>parámetros</strong> (los números ajustados durante el entrenamiento), mezclado y sin apuntar a ninguna fuente concreta. Al que le das en la conversación, <strong>contexto</strong> (tema 01.2). La diferencia práctica es enorme: <strong>lo que está en el contexto se puede citar y comprobar; lo paramétrico, no.</strong>',
        'Dar la fuente tiene dos formas, y una es mucho mejor. <strong>Describirla</strong>: tu resumen de memoria, con tus olvidos y tus errores. <strong>Darla</strong>: el archivo (o las filas relevantes) y la definición escrita. Claude puede entonces calcular sobre los datos y citar de dónde sale cada cosa. Mientras la respuesta no necesite nada de tu empresa («¿qué es la rotación voluntaria?»), no hace falta fuente; en cuanto necesite una cifra, una política o un nombre propio de tu mundo, sí.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['¿Cuál es la rotación de Logística este año? (sin datos)',
         'Con la exportación del sistema de RR. HH. adjunta (columnas: id_empleado, departamento, fecha_alta, fecha_baja, tipo_baja) y la definición rotación = bajas voluntarias / plantilla media, calcula la rotación de Logística de enero a octubre.\nSi falta algún dato, dime cuál; no lo supongas.',
         'le das los datos y la definición (la fuente, no una descripción) y le permites decir qué falta en lugar de rellenar.'],
        ['Tenemos unas 600 personas y la rotación suele ir por el 10 %. ¿Es alta la de Logística?',
         'Adjunto el informe de rotación del trimestre (documento). Compara la rotación de Logística con la del resto de departamentos y cita la fila de la tabla de la que sale cada cifra.',
         'sustituyes tu resumen de memoria por el documento real y pides la cita de cada cifra.'],
      ] },
      dilo: {
        termino: 'Conocimiento paramétrico frente a contexto', en: 'parametric knowledge vs. context',
        define: 'Lo que el modelo aprendió en el entrenamiento (en sus parámetros, sin fuente ni fecha posterior al corte) frente a lo que recibe en la conversación (citable y comprobable).',
        equipo: 'Lo general lo sabe; lo nuestro, solo si se lo damos. Siempre que sea importante, adjuntamos el archivo en vez de contárselo.',
        tecnico: 'Llevamos al contexto los datos y las definiciones de la empresa para que la respuesta se apoye en material citable y no en conocimiento paramétrico.',
        direccion: 'Para que la IA hable de nuestra empresa con rigor, hay que darle nuestros documentos y datos: si no, responde con generalidades.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿De dónde tendría que salir la respuesta a cada pregunta?',
          cajas: ['Entrenamiento', 'Tu conversación', 'Herramientas'],
          items: [
            ['¿Qué diferencia hay entre rotación voluntaria e involuntaria?', 0, 'Conocimiento general del oficio.'],
            ['¿Cuántas bajas hubo en Logística en octubre?', 1, 'Solo está en tu exportación: hay que dársela.'],
            ['¿Qué ha cambiado este mes en la normativa de registro horario?', 2, 'Es reciente: búsqueda web o la fuente oficial.'],
            ['¿Cumple nuestra política de teletrabajo el convenio?', 1, 'Hay que adjuntar los dos documentos.'],
          ] },
        { tipo: 'elegir', p: 'Quieres saber si el presupuesto de formación de este trimestre está por encima del anterior. ¿Qué haces?',
          o: [
            ['Le cuentas de memoria que «el trimestre pasado fueron unos 80.000 euros» y preguntas', false, 'Es describir la fuente: trabaja con tu recuerdo, que puede estar equivocado.'],
            ['Pegas la tabla real de los dos trimestres (ficticia en el ejercicio) y le pides que compare y cite las filas', true, 'Es dar la fuente: la respuesta se apoya en material que puedes comprobar.'],
            ['Le preguntas sin más, porque seguro que lo sabe', false, 'Tu presupuesto no está en su entrenamiento: respondería con algo plausible, no con tu dato.'],
          ] },
      ],
      llevate: 'Lo general lo trae del entrenamiento; lo de tu empresa, solo si se lo das; lo reciente, con búsqueda o con la fuente. Hábito: dale la fuente, no la describas; lo que no le das, lo supone.',
    },
    {
      id: 's3', corto: 'Por qué inventa', minutos: 13,
      titulo: 'Por qué a veces inventa y qué lo reduce de verdad',
      pregunta: '¿Cómo consigo que diga «no lo sé» en lugar de rellenar?',
      problema: 'El 14 % no era una mentira: era una alucinación. Claude produjo algo plausible donde no tenía información, con el mismo tono seguro con el que acierta. Para un informe, esa seguridad es el peligro.',
      idea: [
        'Una alucinación no es un fallo raro: es la consecuencia natural de un sistema que genera la continuación más probable. Cuando no sabe, lo más probable sigue siendo <strong>algo que suene bien</strong>. Y el tono seguro no distingue lo que sabe de lo que improvisa: <strong>una respuesta bien escrita no es una respuesta correcta</strong>.',
        'Según la guía oficial de Anthropic, tres técnicas básicas la reducen mucho. <strong>Permitir el «no lo sé»</strong>: darle permiso explícito para admitir que no tiene información. <strong>Pedir que se apoye en citas literales</strong> del material que le das (en documentos largos, sacar primero las citas y analizar después). Y <strong>verificar con citas</strong>: que cada afirmación lleve una cita que la respalde, y que retire la que no la tenga. Y una actitud: reducen, <strong>no eliminan</strong>; lo crítico se valida siempre.',
      ],
      porDentro: [
        'La investigación de Anthropic sobre cómo «piensa» Claude encontró algo revelador. Por defecto, el modelo tiende a <strong>no responder</strong> cuando no sabe algo (hay un mecanismo del tipo «no tengo información»). Pero si reconoce una entidad que le resulta familiar (un nombre que le «suena»), ese freno se inhibe aunque no tenga el dato concreto, y entonces aparece una respuesta plausible sin base. Por eso son terreno de riesgo los nombres poco conocidos, las cifras concretas y los datos internos.',
        'Pedir citas funciona porque <strong>cambia la tarea</strong>: en lugar de «responde», es «encuentra en el texto y copia». Si no hay cita que lo respalde, el punto se cae. Es <strong>anclar</strong> (en inglés <em>grounding</em>) la respuesta a una fuente que tú puedes revisar. Y combina con el hábito de la sesión anterior: sin fuente, no hay a qué anclarse. Cuánto verificar según el riesgo se trata en 01.5.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Resume la política de teletrabajo adjunta en cinco puntos.',
         'Resume la política adjunta en cinco puntos. Cada punto debe ir con la cita literal de la que sale. Si algo no aparece en la política, escribe «no consta»; no lo completes con lo habitual en otras empresas.',
         'pides cita por punto y permites el «no consta»: lo que no tenga base se cae en lugar de colarse.'],
      ] },
      dilo: {
        termino: 'Anclaje en fuentes', en: 'grounding',
        define: 'Hacer que cada afirmación del modelo se apoye en una fuente concreta que se le ha dado (con cita), y que diga explícitamente cuándo la fuente no lo cubre.',
        equipo: 'Si es importante, le pedimos que cite de dónde sale cada dato y que diga «no consta» si no lo encuentra.',
        tecnico: 'Reducimos las alucinaciones anclando la respuesta en citas literales del material, permitiendo la abstención y verificando contra la fuente.',
        direccion: 'Cada dato que da la IA en nuestros informes viene con su fuente; si no hay fuente, no hay dato.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Esta petición sobre la política de teletrabajo deja abierta la puerta a que Claude invente. ¿Qué línea lo provoca?',
          lineas: [
            'Resume la política de teletrabajo adjunta en cinco puntos.',
            'Cada punto debe ir con la cita literal en la que se basa.',
            'Si algún punto que te pido no aparece, complétalo con lo habitual en otras empresas.',
            'Escribe para mandos intermedios, en tono claro.',
          ],
          fallo: 2,
          porque: '«Lo habitual en otras empresas» pide expresamente contenido sin base en el documento: es invitar a la alucinación, y quedará mezclado con lo que sí está en la política.',
          arreglo: '«Si algo no aparece en la política, escribe "no consta"».' },
        { tipo: 'mejorar', p: 'Reescribe esta pregunta para que la respuesta se apoye en datos y no invente.',
          original: '¿Cuántos días de absentismo tuvimos en Producción el trimestre pasado?',
          modelo: 'Te adjunto la exportación de ausencias del sistema de RR. HH. del tercer trimestre de 2026, seudonimizada (id_empleado, departamento, tipo_ausencia, días).\nCalcula el total de días de ausencia de Producción, sin contar vacaciones ni permisos retribuidos.\nDime cuántas filas has leído y cuántas son de Producción.\nSi falta algún dato para responder, dime cuál; no lo supongas.',
          mira: [
            'Le da los datos (la fuente), no le pregunta por algo que no tiene.',
            'Define qué cuenta y qué no.',
            'Pide una comprobación (filas leídas).',
            'Le permite decir qué falta en lugar de suponer.',
          ] },
      ],
      llevate: 'Inventa porque genera lo más probable, y el «no lo sé» se inhibe con lo que le suena. Reducen mucho: permitir el «no lo sé», pedir citas literales y verificar. No eliminan: lo crítico se valida.',
    },
    {
      id: 's4', corto: 'Qué puede y qué no', minutos: 12,
      recuerda: { h: 'terminado', p: 'Según 01.0, ¿qué debe llevar un encargo cuando tú vas a estar menos en el bucle?', r: 'Cuanto menos estés, más debe llevar: terminado cuando…, qué no tocar, plan antes de actuar e informe final.' },
      titulo: 'Explicar a dirección qué puede y qué no puede hacer un modelo',
      pregunta: '¿Cómo le explico a quien decide dónde sí y dónde no fiarse de la IA?',
      problema: 'Tras el 14 %, el director de Operaciones te pide algo más: «Explícame en cinco minutos qué podemos esperar de esta herramienta en nuestros informes y qué no». Es una conversación de criterio, no de tecnología.',
      idea: [
        'Dirección no necesita saber qué es un token: necesita <strong>tres cosas</strong>. Qué puede esperar (redactar, resumir, clasificar, razonar sobre lo que se le da, proponer), qué <strong>no</strong> puede esperar (cifras de la empresa sin datos, hechos posteriores a su fecha de corte, garantía de que lo que dice es cierto) y qué <strong>controles</strong> hacen falta para usarlo con seguridad (fuente dada, citas, verificación según el riesgo, una persona que decide).',
        'El mensaje central cabe en una frase: <strong>«La IA es muy buena trabajando con lo que le damos, y poco fiable inventando lo que no le damos»</strong>. Todo lo demás son consecuencias: por eso las cifras salen de nuestros sistemas, por eso los informes importantes llevan la fuente de cada dato y por eso una persona revisa lo que se publica.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'La conversación con dirección, en tres bloques', items: [
        ['Qué puede esperar', 'Redactar, resumir, clasificar y razonar sobre el material que se le da; acelerar trabajo de análisis y de texto.'],
        ['Qué no puede esperar', 'Datos de la empresa que no ha visto, hechos posteriores a su fecha de corte, certeza: puede equivocarse con aplomo.'],
        ['Qué controles hacen falta', 'Fuente dada, cita por dato, permiso para decir «no consta», verificación según el riesgo y una persona que decide.'],
      ] },
      porDentro: [
        'Esta es la versión corta de un criterio de arquitecto: la IA generativa es una <strong>máquina de redactar y razonar sobre el contexto</strong>, no un sistema de registro. Los sistemas de registro (el sistema de RR. HH., el ERP, el almacén de datos) guardan la verdad; el modelo la trabaja cuando se la acercas. De ahí salen después las arquitecturas que verás: búsqueda de fragmentos (RAG, 01.7), conectores (03.7) y agentes que consultan fuentes y hacen cuentas con código.',
        'Y un matiz de honestidad que dirección valora: no se vende «cero errores», se vende <strong>riesgo medido</strong>. Se empieza por usos donde un error se detecta fácil o cuesta poco (borradores, resúmenes con cita), y se sube el nivel de control a medida que el dato lo lee quien decide.',
      ],
      recorrido: {
        titulo: 'El mismo encargo de finanzas, sin fuente y con fuente',
        situacion: 'Datos y empresa ficticios. Director financiero: «¿Cuánto gastamos en horas extra en Logística en el tercer trimestre y cómo evoluciona?». Se ve qué pasa sin dar la fuente, qué pasa dándola y qué decide una persona.',
        pasos: [
          ['Tú', 'Primer intento: sin fuente',
            '¿Cuánto gastamos en horas extra en Logística en el tercer trimestre y cómo evoluciona?',
            'Lo que se pregunta depende de datos internos que Claude no tiene.'],
          ['Claude', 'Lo que responde (ejemplo de salida)',
            'El gasto en horas extra de Logística en el tercer trimestre fue de unos 148.000 euros, un 6 % más que en el segundo, en línea con el aumento estacional habitual del sector.',
            'Suena perfecto y no tiene ni una base: cifra, porcentaje y «estacionalidad» son plausibles. Si va a un informe, es una alucinación publicada.'],
          ['Tú', 'Segundo intento: con fuente y con controles',
            'Eres analista de control de gestión. Te adjunto dos archivos de la exportación de nómina, ficticios y sin nombres: horas_extra_T2.csv y horas_extra_T3.csv (columnas: centro_coste, departamento, horas, importe_eur).\nTAREA: calcula el importe total de horas extra del departamento Logística en T2 y en T3 y la variación en euros y en %.\nREGLAS: usa solo los archivos adjuntos; no estimes con datos de otras empresas. Si falta algún dato (otro departamento con nombre parecido, importes vacíos), dime cuál y no lo supongas.\nVERIFICACIÓN: indica cuántas filas has leído en cada archivo, cuántas son de Logística y cuántas tienen importe vacío; escribe el cálculo paso a paso para que pueda cuadrarlo.\nSALIDA: tabla con T2, T3, variación y un párrafo de dos frases para dirección, con la advertencia de qué no se ha podido comprobar.',
            'Fuente dada (archivos), definición de lo que cuenta, permiso para decir qué falta, comprobación de filas y salida pensada para quien la lee.'],
          ['Claude', 'Lo que responde (ejemplo de salida)',
            'Filas leídas: T2 = 412 (Logística: 96, importe vacío: 2); T3 = 431 (Logística: 101, importe vacío: 5).\nT2 = 61.340 €; T3 = 72.915 € (suma de las 101 filas con importe).\nVariación: +11.575 € (+18,9 %).\nAviso: 7 filas de Logística sin importe no se han podido contar; la cifra de T3 podría ser mayor. ¿Las dejo fuera o tienes el importe?',
            'La cifra real es muy distinta de la inventada (72.915 € frente a 148.000 €), y la respuesta dice qué no sabe.'],
          ['Persona', 'Decisión humana',
            'Antes de enviar nada: (1) cuadro la suma con una tabla dinámica de Excel sobre el mismo archivo; (2) pregunto a nómina por las 7 filas sin importe; (3) si se resuelve, repito el cálculo; (4) el informe lleva la fuente («exportación de nómina, T2 y T3, fecha de extracción») y la nota de lo pendiente.',
            'La IA aceleró el cálculo; la verdad de la cifra la sostiene la fuente y la comprobación de una persona.'],
        ],
        clave: 'El mismo modelo da una cifra inventada sin fuente y un cálculo trazable con fuente. Lo que cambia no es la IA: es lo que se le da, lo que se le permite decir y lo que una persona comprueba.',
      },
      dilo: {
        termino: 'Sistema de registro frente a modelo', en: 'system of record vs. model',
        define: 'El sistema de registro es donde vive el dato oficial (sistema de RR. HH., contabilidad); el modelo de lenguaje trabaja sobre ese dato cuando se le da, pero no lo sustituye.',
        equipo: 'La cifra sale siempre de nuestro sistema; Claude nos ayuda a calcularla, explicarla y redactarla.',
        tecnico: 'El modelo actúa sobre contexto recuperado de los sistemas de registro; la trazabilidad se garantiza con citas, recuento de filas y cuadre independiente.',
        direccion: 'Usamos la IA para ganar tiempo de análisis y redacción, no para sustituir la fuente de verdad; cada cifra publicada lleva su origen y la firma de una persona.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Escenario 1 · Finanzas y mercados. Un analista pide a Claude, sin adjuntar nada: «¿Cuál fue el EBITDA del último trimestre de una empresa cotizada concreta?».',
          datos: [
            ['Dato', 'Cifra financiera reciente de una empresa concreta'],
            ['Fuente dada', 'Ninguna'],
            ['Riesgo', 'Va a una nota para el comité de inversión'],
            ['Condición', 'El resultado se publicó después de la fecha de corte del modelo'],
          ],
          o: [
            ['Usar la cifra: es una empresa conocida, seguro que la sabe', false, 'Una entidad conocida es justo donde el «no lo sé» se inhibe: aparece una cifra plausible sin base.'],
            ['Dar la fuente (el informe de resultados) o usar búsqueda, pedir cita de la cifra y cuadrarla con el documento original', true, 'Lo reciente y lo concreto necesita fuente; y si va a un comité, verificación contra el original.'],
            ['Preguntar tres veces y quedarse con la cifra que más se repite', false, 'Las coincidencias no prueban nada si las tres salen de lo plausible; hace falta la fuente.'],
          ],
          experto: 'Cifra reciente y concreta, sin fuente: es el caso de manual de alucinación. Fuente o búsqueda, cita y cuadre antes de que llegue al comité.' },
        { tipo: 'escenario', p: 'Escenario 2 · Educación. Una coordinadora pide a Claude un resumen de la normativa de evaluación del centro para enviarlo a las familias.',
          datos: [
            ['Material', 'El reglamento del centro (PDF de 25 páginas)'],
            ['Quién lo lee', 'Las familias; un error puede generar reclamaciones'],
            ['Plazo', 'Mañana'],
            ['Opciones', 'Pedirlo sin adjuntar, o adjuntarlo'],
          ],
          o: [
            ['Pedir el resumen de «la normativa habitual de evaluación» y revisarlo por encima', false, 'Sin el reglamento real resume lo habitual, no lo vuestro; y por encima no se detectan matices.'],
            ['Adjuntar el reglamento, pedir un resumen con cita literal por punto y «no consta» si no está, y revisar las citas', true, 'Fuente dada, anclaje y revisión proporcionada al riesgo (lo leen familias).'],
            ['Describirle de memoria lo que recuerda del reglamento', false, 'Describir en vez de dar: trabaja con tu recuerdo y puede propagar un error.'],
          ],
          experto: 'Lo que lee un público externo y puede dar lugar a reclamaciones se ancla en el documento original, con cita por punto y revisión humana.' },
        { tipo: 'auditar', p: 'Auditoría · Este es el mensaje de un compañero a Claude para un informe de RR. HH. Tiene cuatro fallos.',
          lineas: [
            'Eres un experto en RR. HH. Dime la rotación y el absentismo de la empresa este año.',
            'Tenemos unas 800 personas más o menos y la rotación es alta, creo.',
            'Compara con lo habitual del sector.',
            'Si no estás seguro, da tu mejor estimación.',
            'Escríbelo en un párrafo para el comité de dirección.',
          ],
          fallos: [
            [0, 'Pide cifras internas sin dar ninguna fuente: no hay de dónde calcularlas.', 'Adjuntar la exportación del sistema de RR. HH. con las definiciones de rotación y absentismo.'],
            [1, 'Describe de memoria («más o menos», «creo») en lugar de dar el dato: Claude trabajará con una descripción imprecisa.', 'Dar los datos reales y la plantilla media del periodo.'],
            [2, 'La comparación con «lo habitual del sector» invita a mezclar cifras genéricas sin fuente con las de la empresa.', 'Pedirlo solo si se aporta una referencia concreta y citable, indicando su origen.'],
            [3, '«Da tu mejor estimación» cierra la puerta al «no lo sé» y fomenta rellenar huecos.', '«Si falta un dato, dime cuál; no lo estimes».'],
          ] },
      ],
      llevate: 'A dirección: la IA es muy buena con lo que se le da y poco fiable inventando lo que no se le da. Esperar redacción, resumen, clasificación y razonamiento sobre material; no esperar cifras propias sin fuente. Controles: fuente, cita, «no consta», verificación según el riesgo y una persona que decide.',
    },
  ],

  taller: {
    intro: 'Un diagnóstico, una reescritura y una explicación para dirección.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para que se apoye en una fuente y no invente.',
        original: 'Haz un resumen de cómo ha evolucionado la satisfacción de los empleados este año.',
        modelo: 'Te adjunto los resultados de las dos últimas encuestas de clima (ficticias, sin comentarios individuales): encuesta_T1.csv y encuesta_T3.csv (columnas: pregunta, departamento, puntuacion_media).\nCalcula la variación de la puntuación media por pregunta entre T1 y T3, y señala las tres mayores subidas y bajadas.\nUsa solo los archivos adjuntos. Si una pregunta no está en los dos, dímelo.\nDime cuántas filas has leído de cada archivo y escribe el cálculo de una variación como ejemplo.\nTermina con un párrafo de tres frases para dirección y una nota de lo que no se ha podido comprobar.',
        mira: [
          'Da la fuente (archivos) en vez de describirla.',
          'Define qué calcular y con qué periodo.',
          'Permite decir qué falta y acota a lo adjunto.',
          'Pide una comprobación (filas y un cálculo de muestra).',
        ] },
      { tipo: 'elegir', p: 'Dirección te pregunta: «¿Podemos dejar que la IA nos dé directamente el dato de plantilla por departamento para el informe mensual?». ¿Qué respondes?',
        o: [
          ['Sí: es tan buena que no se equivoca con cifras sencillas', false, 'El tono seguro no es prueba; con cifras internas sin fuente, inventa.'],
          ['No: la cifra sale del sistema de RR. HH.; la IA puede ayudar a calcular, comparar y redactar si le damos la exportación, y una persona cuadra el total', true, 'Es el criterio: sistema de registro para el dato, IA para trabajarlo, persona para validarlo.'],
          ['No: la IA no sirve para nada relacionado con cifras', false, 'Con la fuente y un cuadre, calcula y redacta muy bien; el problema es darle libertad para inventar.'],
        ] },
    ],
  },

  practica: [
    ['Provoca una alucinación controlada', 'Pregunta a Claude por una cifra interna ficticia de tu área sin darle datos, y anota qué responde y con qué tono. Luego repítelo adjuntando datos ficticios y permitiendo el «no lo sé».', 10],
    ['Describir frente a dar', 'Elige un informe de tu trabajo. Pide un resumen primero describiéndolo de memoria y después adjuntando una versión ficticia o anonimizada. Compara qué cambia y qué cita comprobaste.', 15],
    ['Opcional: tu minuto para dirección', 'Escribe en cinco frases qué puede y qué no puede hacer un modelo en tu área, con un ejemplo y los controles.', 10],
  ],
  entregable: {
    titulo: 'Tres preguntas de tu trabajo, a prueba de invenciones, y tu explicación para dirección',
    enunciado: 'Elige tres preguntas reales que harías a Claude sobre tu trabajo (una cifra, un documento interno y algo reciente). Para cada una, identifica de qué fuente debe salir la respuesta y reescríbela para que se apoye en esa fuente (dándola, no describiéndola) con permiso para decir «no lo sé». Pruébalas con datos ficticios y comprueba dos citas. Termina con cinco frases para dirección: qué puede esperar, qué no y qué controles.',
    entrega: [
      'Las tres preguntas originales y la fuente de la que debe salir cada respuesta.',
      'Las tres preguntas reescritas (con la fuente dada, la definición, el permiso para decir «no lo sé» y una comprobación).',
      'El resultado de comprobar dos citas o una cifra contra la fuente.',
      'Cinco frases para dirección: qué puede esperar, qué no y qué controles.',
    ],
    rubrica: [
      ['Fuente', 'No distingue qué sabe Claude y qué no.', 'Identifica la fuente correcta de cada respuesta y la da (no la describe).', 'Y explica el riesgo concreto si se respondiera desde el entrenamiento.'],
      ['Abstención y citas', 'No permite el «no lo sé».', 'Permite decir qué falta, sin suponer.', 'Y pide citas literales para cada afirmación sobre documentos.'],
      ['Comprobación', 'Se fía del tono de la respuesta.', 'Comprueba dos citas o una cifra contra la fuente.', 'Y pide dentro de la petición el recuento de filas o el cálculo paso a paso.'],
      ['Explicación a dirección', 'Habla de tecnología sin criterio.', 'Dice qué esperar, qué no y qué controles.', 'Y propone empezar por usos de bajo riesgo con una persona que decide.'],
    ],
    revisar: 'Actúa como un revisor escéptico que busca dónde podría inventar un modelo de lenguaje. Evalúa mi trabajo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<trabajo>\n[pega aquí las preguntas originales, sus fuentes, las reescritas, tu comprobación y las cinco frases para dirección]\n</trabajo>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime cuál de mis preguntas sigue teniendo más riesgo de alucinación y por qué.',
  },

  errores: [
    ['Describir de memoria lo de tu empresa en lugar de darlo.', 'Adjuntar el archivo o pegar el texto real, con la definición escrita.'],
    ['Preguntar por hechos recientes o cifras concretas sin fuente.', 'Búsqueda activada o el documento adjunto, y pedir cita.'],
    ['Fiarse del tono seguro.', 'Comprobar cifras y datos concretos contra la fuente.'],
    ['No dejarle decir «no lo sé» (o pedir «tu mejor estimación»).', 'Escribirlo explícitamente: «si falta, dime cuál; no lo supongas».'],
  ],
  clave: {
    frases: [
      { cuando: 'Tu pregunta depende de algo de tu empresa', frase: 'Te adjunto [el archivo]; úsalo como única fuente.', evita: '«Tenemos unas 600 personas y más o menos…» de memoria.' },
      { cuando: 'Pides una cifra o un dato concreto', frase: 'Dime de qué fila o frase sale cada dato.', evita: 'Pedir la cifra y fiarte del tono.' },
      { cuando: 'Puede faltar información', frase: 'Si falta algún dato, dime cuál; no lo supongas.', evita: '«Dame tu mejor estimación».' },
      { cuando: 'Explicas la IA a dirección', frase: 'Es muy buena con lo que le damos y poco fiable inventando lo que no.', evita: '«La IA lo sabe todo» o «la IA se equivoca siempre».' },
    ],
    ejemplos: [
      ['«¿Cuánta rotación tenemos en Logística?»', '«Con la exportación adjunta y esta definición de rotación, calcula la de Logística de enero a octubre; si falta algo, dime qué.»', 'Pasa de un invento plausible a un cálculo con fuente y con límites.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Una respuesta de Claude suena muy segura. ¿Qué te dice eso sobre si es correcta?',
        o: [['Que seguramente es correcta', false, 'El tono no distingue lo que sabe de lo que improvisa.'], ['Nada: hay que comprobarla contra la fuente si importa', true, 'Una respuesta bien escrita no es una respuesta correcta.'], ['Que ha usado búsqueda web', false, 'La seguridad del tono no indica ninguna herramienta.']] },
      { tipo: 'detectar', p: '¿Qué línea de esta petición favorece que invente?',
        lineas: ['Usa solo el informe adjunto.', 'Cita la frase de la que sale cada dato.', 'Si no hay dato, dame tu mejor estimación.', 'Dime cuántas páginas has leído.'],
        fallo: 2, porque: 'Pedir una estimación cuando no hay dato cierra el «no lo sé» y fomenta rellenar.', arreglo: '«Si no hay dato, escribe "no consta".»' },
    ],
  },
  chuleta: {
    titulo: 'Qué es un modelo de lenguaje y cuándo fiarte',
    puntos: [
      'Predice el siguiente token con lo aprendido de mucho texto hasta su fecha de corte: sabe lo general, no tus datos, y si no sabe, puede inventar.',
      'Hábito: dale la fuente, no la describas; lo que no le das, lo supone.',
      'Reducen las invenciones: permitir el «no lo sé», citas literales y verificar. No las eliminan.',
    ],
    plantilla: 'Pregunta con fuente y permiso para no saber',
  },
  entrevista: [
    ['Explícame cómo funciona un modelo como Claude a alguien que no es técnico.',
     'Es como un autocompletado gigante que ha aprendido de muchísimo texto: en cada paso predice el siguiente trozo de texto (token) según todo lo anterior y así forma la respuesta. Por eso sabe mucho en general, hasta su fecha de corte, pero no conoce los datos de nuestra empresa y, cuando no sabe, puede producir algo plausible sin base: una alucinación.',
     'Que sepas explicarlo sin jerga, con una imagen, y que conectes la mecánica con la consecuencia práctica.'],
    ['¿Por qué alucinan los modelos de lenguaje y qué haces para reducirlo?',
     'Porque generan la continuación más probable, y cuando no tienen la información lo más probable sigue siendo algo que suene bien; además, según la investigación de Anthropic, el mecanismo del «no lo sé» puede inhibirse ante nombres que le suenan. Lo reduzco dando la fuente (no describiéndola), permitiendo explícitamente el «no lo sé», pidiendo citas literales y verificando lo crítico contra el original. Reduce mucho, no elimina.',
     'Que conozcas el mecanismo y las técnicas con criterio, sin prometer «cero errores».'],
    ['Un directivo te pregunta si puede fiarse de las cifras que da la IA en un informe. ¿Qué le dices?',
     'Que se puede fiar de lo que sale de nuestros datos cuando se le dan y se comprueban, no de lo que sale de su memoria. La cifra oficial sale del sistema de registro; la IA ayuda a calcular, comparar y redactar si recibe la exportación, cita la fila de cada dato, avisa de lo que falta y una persona cuadra el total antes de publicar.',
     'Criterio de gobierno: fuente de verdad, trazabilidad, persona que decide.'],
    ['¿Qué diferencia hay entre «darle la fuente» y «describírsela»?',
     'Darla es adjuntar el archivo o pegar el texto real: el modelo trabaja y cita sobre material comprobable. Describirla es contarla de memoria: trabaja con mi recuerdo, que puede ser incompleto o erróneo. Y lo que no le doy, lo supone. Por eso, cuando la respuesta depende de algo de la empresa, doy la fuente y una definición escrita.',
     'Que muestres el hábito clave y su porqué.'],
  ],
  esencial: {
    resumen: [
      'Un modelo de lenguaje predice el siguiente token, una y otra vez, con lo aprendido de muchísimo texto hasta su fecha de corte; a veces planifica por adelantado.',
      'Entrenarlo es mostrarle texto y corregirle hasta que acierta; de ahí salen su lenguaje y su conocimiento general, no el de tu empresa.',
      'Hábito «Dale la fuente, no la describas»: adjunta el archivo o pega el texto real; lo que no le das, lo supone.',
      'Alucina porque genera lo más probable y el freno del «no lo sé» puede inhibirse; reducen: permitir el «no lo sé», citas literales y verificar; no eliminan.',
      'A dirección: muy buena con lo que se le da, poco fiable inventando; fuente, cita, verificación según riesgo y una persona que decide.',
    ],
    tabla: { titulo: 'Si la pregunta…', cab: ['Si la pregunta…', 'Haz esto'], filas: [
      ['Es de conocimiento general', 'Pregunta directamente.'],
      ['Depende de datos o documentos de tu empresa', 'Dale la fuente (archivo o texto real) y las definiciones.'],
      ['Es sobre algo reciente', 'Activa la búsqueda web o dale la fuente oficial.'],
      ['Pide una cifra o un dato concreto', 'Pide la cita de la que sale y compruébala.'],
      ['Se basa en un documento largo', 'Pide citas literales y «no consta» si no está.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Pregunta con fuente y permiso para no saber', uso: 'Cualquier pregunta sobre datos de tu trabajo.',
        texto: 'Contexto: [qué te adjunto y de dónde sale; fecha de extracción].\nDefiniciones: [indicador] = [fórmula].\nPregunta: [qué quiero saber, periodo y perímetro].\nUsa solo lo adjunto; no lo completes con datos de otras empresas.\nSi algún dato no está, dime cuál falta; no lo supongas.\nVerificación: dime cuántas filas has leído y de qué fila sale cada cifra.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Resumen con citas', uso: 'Para documentos largos (políticas, convenios, actas, informes).',
        texto: 'Resume el documento entre <documento></documento> en [n] puntos.\nCada punto debe ir con la cita literal en la que se basa.\nSi no encuentras una cita que lo respalde, quita el punto.\nSi algo que pregunto no aparece, escribe «no consta».\n<documento>\n[texto]\n</documento>' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Explicar a dirección qué puede y qué no puede hacer la IA', uso: 'Para preparar tu conversación de cinco minutos con quien decide.',
        texto: 'Ayúdame a preparar una explicación de cinco minutos para [director/a de ...] sobre qué puede y qué no puede hacer un modelo de lenguaje en [área].\nIncluye: qué puede esperar (3 usos con ejemplo de mi área), qué no puede esperar (3 límites con un ejemplo de riesgo real), y qué controles propongo (fuente dada, cita, verificación según el riesgo, persona que decide).\nLenguaje sin jerga, un ejemplo ficticio de cifra inventada frente a cifra con fuente, y una pregunta final para que decida el siguiente paso.\nNo prometas «cero errores»: habla de riesgo medido.' },
    ],
  },
  repaso: [
    ['¿Qué hace un modelo de lenguaje al responder?', 'Predice el siguiente token una y otra vez según todo lo anterior (a veces planificando); no consulta una base de datos.'],
    ['¿Qué es entrenar un modelo, en una frase?', 'Mostrarle muchísimo texto y corregirle para que acierte el siguiente token, hasta que aprende lenguaje y conocimiento general.'],
    ['¿Qué significa «dale la fuente, no la describas»?', 'Adjuntar el archivo o pegar el texto real en vez de contarlo de memoria; lo que no le das, lo supone.'],
    ['¿Qué es una alucinación y por qué ocurre?', 'Una respuesta plausible sin base real; ocurre porque genera lo más probable y el freno del «no lo sé» puede inhibirse.'],
    ['¿Qué tres técnicas reducen las invenciones y qué límite tienen?', 'Permitir el «no lo sé», pedir citas literales y verificar; reducen mucho pero no eliminan, así que lo crítico se valida.'],
  ],
  masAlla: [
    ['Ni sus creadores lo entienden del todo', 'Anthropic reconoce que todavía no entiende cómo hacen los modelos la mayor parte de lo que hacen; por eso investiga su interpretabilidad. Para ti, la conclusión práctica es la misma: dar la fuente y verificar lo que importa.'],
    ['El transformer y el entrenamiento', 'Si quieres ver más a fondo la arquitectura (el transformer y la atención) y cómo se entrena un modelo, tienes las lecciones opcionales 01.A1 y 01.A2.'],
    ['Cuando los documentos no caben', 'Si el material es demasiado grande para la conversación, un sistema puede buscar los fragmentos relevantes y dárselos al modelo: es el RAG, en el tema 01.7.'],
    ['Datos que cambian', 'La fecha de corte, el tamaño del contexto, los precios y los modelos cambian con cada versión: comprueba siempre la tabla oficial del día y anota la fecha.'],
  ],
  glosario: [
    ['Modelo de lenguaje (LLM)', 'Sistema entrenado con mucho texto que genera texto prediciendo la continuación más probable.'],
    ['Token', 'Trozo de texto (palabra o parte de palabra) con el que trabaja el modelo.'],
    ['Entrenamiento', 'Proceso de mostrar mucho texto al modelo y corregirlo hasta que acierta el siguiente token.'],
    ['Fecha de corte', 'Límite temporal de lo que el modelo aprendió en su entrenamiento.'],
    ['Conocimiento paramétrico', 'Lo que el modelo aprendió en el entrenamiento, sin fuente citable.'],
    ['Alucinación', 'Respuesta plausible pero sin base real.'],
    ['Anclaje en fuentes (grounding)', 'Apoyar cada afirmación en una fuente dada, con cita, y abstenerse si no la hay.'],
    ['Sistema de registro', 'Sistema donde vive el dato oficial (sistema de RR. HH., contabilidad).'],
  ],
  fuentes: [
    ['Anthropic · Tracing the thoughts of a large language model', 'https://www.anthropic.com/research/tracing-thoughts-language-model'],
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
    ['Claude Docs · Models overview (fecha de corte y contexto; consultada el 2026-12-10)', 'https://platform.claude.com/docs/en/models/overview'],
  ],
};
