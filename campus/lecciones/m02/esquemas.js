// Lección 02.3 · Esquemas de prompt — PILOTO DEL FORMATO v7 (docs/plan-v7.md, 2026-11-27).
// Apertura con un encargo que recorre toda la lección → 3 sesiones de una idea → taller → cierre.
// Fuentes: Anthropic «Prompting best practices» (etiquetas XML, documento arriba y pregunta al final, motivo de cada regla),
// «Building effective agents» (prompt chaining: cambiar latencia por precisión, comprobaciones intermedias o «gates»),
// «Effective context engineering for AI agents» (contexto como recurso finito, «context rot», el conjunto más pequeño
// de tokens de alta señal) y Claude Code · Best practices (definición de terminado por escrito antes de construir; dar a Claude cómo comprobar).
// Comprobado el 2026-11-27 contra las páginas: la guía de Claude Code NO describe «explorar → planificar → ejecutar»; no atribuírselo.
// Las señales del test de tamaño son reglas prácticas de trabajo, no una norma de Anthropic.
window.LECCIONES_V5['02-02'] = {
  id: '02-02', modulo: '02', orden: 3, formato: 7,
  titulo: 'Esquemas de prompt',
  subtitulo: 'Cómo dar forma a una petición según el encargo, cuándo un solo prompt ya no basta y cómo encadenar varios sin perder el control',
  minutos: 30, minPractica: 45, dominios: ['D3', 'D5'],
  aprender: [
    ['Elegir la arquitectura de una petición', 'Separar instrucción, material y contrato de salida, con el esquema más corto que no deje huecos.'],
    ['Diagnosticar una tarea demasiado grande', 'Aplicar el test de tamaño y saber cuándo descomponer.'],
    ['Diseñar una cadena de prompts con puntos de control', 'Explorar, planificar, validar y ejecutar, con un criterio de aceptación en cada paso.'],
  ],

  apertura: {
    encargo: [
      'Lunes, 9:10. La responsable de Talento te escribe: <strong>«Para el comité del jueves necesito un análisis de la calibración del desempeño, con conclusiones y recomendaciones»</strong>.',
      'Tienes la exportación de evaluaciones del sistema de RR. HH. (aquí, una ficticia con la misma forma: <em>evaluaciones_2026_ficticio.xlsx</em>, 412 personas en 9 áreas y 3 países) y tres días. En esta lección vas a convertir ese encargo en peticiones que Claude pueda resolver bien y que tú puedas comprobar.',
    ],
    preguntas: [
      { tipo: 'elegir', p: '¿Cómo se lo pedirías a Claude?',
        o: [
          ['Un único prompt muy detallado, con todo lo que debe tener el análisis', false, 'Cuanto más metes en una sola petición, más compiten las instrucciones por la atención del modelo, y no hay ningún punto intermedio en el que puedas corregir. Si falla, lo rehaces todo.'],
          ['Varios prompts cortos en secuencia, revisando el resultado de cada uno antes de seguir', true, 'Es un encadenamiento de prompts: cada paso tiene un objetivo único y deja algo que revisas en minutos. Lo verás en las sesiones 2 y 3.'],
          ['Pegar la exportación con el mensaje tal cual y corregir sobre la marcha', false, 'Claude rellenará los huecos con suposiciones razonables, pero no tienen por qué ser las tuyas (qué es «calibración», qué escala, qué áreas). Corregir después cuesta más que preguntar antes.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'La forma de la petición', minutos: 10,
      recuerda: { h: 'fuente',
        p: "Claude ha dado por hecho algo que tu petición no decía y que no puedes comprobar. ¿Qué hábito de 01.1 explica ese fallo?",
        r: "Lo que no le das, lo supone. Si una definición, una escala o un criterio importan, se le da el documento o el dato real, no se espera que lo adivine." },
      titulo: 'Un esquema es la arquitectura de tu petición',
      pregunta: '¿Qué estructura le doy a lo que pido?',
      problema: 'Tu primer impulso: adjuntar la exportación y pegar el mensaje de la responsable de Talento. Claude devuelve un informe correcto en apariencia, pero mezcla tus instrucciones con el texto del correo, asume una escala de 1 a 5 que no es la vuestra y no sabes en qué se ha basado.',
      idea: [
        'Toda petición tiene tres capas, las escribas o no: la <strong>instrucción</strong> (qué quieres que haga), el <strong>material</strong> (sobre qué trabaja: unos datos, un documento, un correo) y el <strong>contrato de salida</strong> (qué forma tiene un buen resultado y cómo lo vas a comprobar). Cuando las tres van mezcladas en un párrafo, Claude tiene que adivinar dónde acaba una y empieza otra.',
        'Un <strong>esquema de prompt</strong> es la estructura que hace visibles esas capas. No hay un esquema bueno para todo: el criterio profesional es <strong>el más corto que no deje huecos</strong>. Un esquema largo para una consulta sencilla también es un error, porque añade ruido y te hace perder tiempo.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Cuatro esquemas para cuatro tipos de encargo', items: [
        ['Corto', 'Una o dos frases: verbo, qué, para quién y formato.', 'Úsalo para consultas y tareas sin reglas ni material'],
        ['Por secciones', 'Objetivo, contexto, material, reglas con su porqué y formato de salida.', 'Úsalo con muchas reglas o varios archivos'],
        ['Con etiquetas', 'Cada pieza dentro de su etiqueta: &lt;politica&gt;, &lt;borrador&gt;, &lt;instrucciones&gt;.', 'Úsalo cuando mezclas varios documentos en un mensaje'],
        ['Encargo a un agente', 'Objetivo, criterio de terminado, qué no tocar e informe final.', 'Úsalo cuando Claude trabajará sin que estés delante'],
      ] },
      porDentro: [
        'Claude no lee tu mensaje como lo leería una persona que te conoce: recibe una secuencia de tokens y tiene que inferir qué papel cumple cada fragmento. La estructura es una señal explícita de ese papel. Por eso la guía de Anthropic recomienda <strong>etiquetas XML</strong> para separar documentos, ejemplos e instrucciones: delimitan sin ambigüedad y te permiten referirte a cada parte por su nombre («revisa el &lt;borrador&gt; contra la &lt;politica&gt;»).',
        'Hay un segundo motivo, menos evidente: el contexto es un <strong>recurso finito</strong>. Anthropic describe cómo, a medida que crece, al modelo le cuesta más recuperar lo relevante (lo llaman <em>context rot</em>). Su recomendación es buscar el conjunto más pequeño de información que tenga mucha señal. Un buen esquema no sirve para escribir más, sino para que cada línea tenga una función y lo que sobra se quede fuera.',
        'Y un detalle práctico de la misma guía: con documentos largos, pon el material arriba y la pregunta al final. En las pruebas de Anthropic, esto mejora la calidad de la respuesta hasta en un 30 %.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['Revisa esto con las normas de siempre y dime qué está mal: [política de evaluación pegada] [borrador del correo al comité pegado]',
         '<politica>\n[texto de la política de evaluación del desempeño]\n</politica>\n<borrador>\n[correo de convocatoria al comité de calibración]\n</borrador>\nRevisa el borrador contra la política. Para cada contradicción, cita la frase del borrador y el apartado de la política.\nSi no hay contradicciones, dilo.',
         'cada documento tiene su etiqueta, la instrucción va al final y el contrato de salida dice qué es una respuesta buena (cita y apartado) y qué hacer si no hay nada. Claude ya no puede confundir la política con el borrador.'],
      ] },
      dilo: {
        termino: 'Ingeniería de contexto', en: 'context engineering',
        define: 'Diseñar qué información recibe el modelo, en qué orden y con qué estructura, para que tenga la máxima señal con el mínimo ruido. El esquema de prompt es su herramienta más básica.',
        equipo: 'No se trata de escribirle más a Claude, sino de darle lo justo y bien ordenado: qué hacer, con qué y cómo debe quedar.',
        tecnico: 'Separamos instrucción, material y contrato de salida con etiquetas, y dejamos fuera lo que no aporta señal: el contexto es finito y el ruido degrada la recuperación.',
        direccion: 'Estandarizar cómo pedimos reduce las idas y vueltas: menos correcciones por informe y resultados que cualquiera del equipo puede revisar.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Cinco encargos de tu semana. ¿Qué esquema pide cada uno?',
          cajas: ['Corto', 'Por secciones', 'Con etiquetas', 'Encargo a un agente'],
          items: [
            ['Reformula en tono cercano este aviso de cambio de horario de la cafetería.', 0, 'Una tarea, sin reglas ni material que separar.'],
            ['Compara el convenio con el borrador de la nueva política de teletrabajo y señala contradicciones.', 2, 'Dos documentos en el mismo mensaje: cada uno en su etiqueta para que no se confundan.'],
            ['Prepara la presentación de resultados de la encuesta de onboarding: 12 diapositivas, plantilla de marca y lenguaje para mandos intermedios.', 1, 'Muchas reglas de formato y de público: secciones, con el porqué de cada regla.'],
            ['En Claude Code, revisa la carpeta de exportaciones mensuales y genera el informe de altas y bajas de cada mes que falte.', 3, 'Lo hará sin que estés delante: necesita criterio de terminado, qué no tocar e informe final.'],
            ['¿Qué diferencia hay entre una baja voluntaria y una no deseada?', 0, 'Una consulta. Cualquier estructura añadida es ruido.'],
          ] },
      ],
      llevate: 'Toda petición tiene instrucción, material y contrato de salida. Elige el esquema más corto que deje claras las tres.',
    },
    {
      id: 's2', corto: 'Cuándo no basta uno', minutos: 8,
      titulo: 'El test de tamaño: cuándo un prompt ya no basta',
      pregunta: '¿Cabe mi encargo en una sola petición?',
      problema: 'Con lo aprendido, escribes un prompt por secciones impecable para «el análisis de la calibración, con conclusiones y recomendaciones». Ocupa una página. Claude entrega diez páginas razonables, pero no puedes saber si las cifras por área son correctas, y la recomendación sobre Logística parte de una suposición sobre la escala de Portugal que nunca validaste.',
      idea: [
        'Un esquema mejor no arregla una tarea que es demasiado grande para una sola petición. En ese caso hay que <strong>descomponer</strong>: dividir el encargo en subtareas, cada una con un objetivo único.',
        'Para saber cuándo, usa el <strong>test de tamaño</strong>. Son cuatro señales y basta con que falle dos para que convenga partir la tarea.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'El test de tamaño: cuatro señales', items: [
        ['El resultado no cabe en una frase', '«Un análisis con conclusiones y recomendaciones» no es un resultado: son tres.', ''],
        ['No sabrías comprobarlo', 'Si no puedes decir qué cifra o qué evidencia lo daría por bueno, no puedes revisarlo.', ''],
        ['Mezcla trabajos de naturaleza distinta', 'Entender datos, calcular y redactar para un comité son tres oficios distintos.', ''],
        ['Si falla, deshaces lo que estaba bien', 'Un error en la escala obliga a rehacer también la redacción, que era correcta.', ''],
      ] },
      porDentro: [
        'Anthropic llama a esta técnica <strong>encadenamiento de prompts</strong> (<em>prompt chaining</em>) y la describe en «Building effective agents»: la tarea se divide en pasos fijos, cada llamada trabaja sobre la salida de la anterior y entre medias puede haber <strong>comprobaciones</strong> («gates») que paran la cadena si algo no cuadra.',
        'La lógica es un intercambio explícito: <strong>se cambia latencia por precisión</strong>. Tardas algo más porque hay varias vueltas, pero en cada una el modelo dedica toda su atención a una subtarea más fácil, y tú tienes un punto en el que corregir antes de que el error se propague. Para un informe de comité, en el que una cifra mal dada cuesta credibilidad, el intercambio sale a cuenta. Para reformular un aviso, no.',
      ],
      dilo: {
        termino: 'Descomposición de tareas', en: 'task decomposition',
        define: 'Dividir un encargo complejo en subtareas con un objetivo único cada una, de modo que cada salida se pueda verificar antes de pasar a la siguiente.',
        equipo: 'Lo partimos en pasos pequeños y revisamos cada uno antes de seguir: así, si algo falla, se arregla ese paso y no todo.',
        tecnico: 'Descomponemos en subtareas encadenadas con puntos de control; aceptamos más latencia a cambio de precisión y de errores que no se propagan.',
        direccion: 'Cada paso deja una evidencia revisable, así que el resultado final es auditable y los errores se detectan pronto, cuando corregirlos es barato.',
      },
      comprueba: [
        { tipo: 'elegir', p: '«Revisa todas las políticas de RR. HH. y actualízalas a la nueva normativa.» ¿Qué dice el test de tamaño?',
          o: [
            ['Cabe en un prompt si está bien escrito por secciones', false, 'La forma no cambia el tamaño: el resultado no cabe en una frase, no sabrías comprobarlo y mezcla leer normativa, comparar y redactar.'],
            ['Falla al menos tres señales: hay que descomponerla', true, 'Falla el resultado en una frase, la comprobación y la mezcla de trabajos. Primero, qué políticas hay y qué cambia en cada una; después, una a una.'],
            ['Es una tarea para un agente, así que no hace falta partirla', false, 'Un agente también necesita pasos comprobables. Delegar una tarea gigante sin puntos de control es la forma más rápida de obtener algo que no puedes revisar.'],
          ] },
        { tipo: 'elegir', p: '¿Cuál de estas NO es una señal de que una tarea es demasiado grande?',
          o: [
            ['La petición incluye una regla con su porqué', true, 'Una regla con su motivo es una buena petición, no un síntoma de tamaño.'],
            ['Dice «revísalo todo»', false, '«Todo» suele significar que el resultado no cabe en una frase.'],
            ['No sabrías qué cifra la daría por buena', false, 'Sin criterio de comprobación no hay manera de revisar el resultado.'],
          ] },
      ],
      llevate: 'Si el encargo falla dos o más señales del test de tamaño, no escribas un prompt más largo: descompón la tarea.',
    },
    {
      id: 's3', corto: 'Encadenar con control', minutos: 12,
      recuerda: { h: 'verificar',
        p: "Cada paso de la cadena lleva un criterio que compruebas tú. Según 01.5, ¿cómo decides cuánto comprobar en cada paso?",
        r: "Según el riesgo: lo que llega a quien decide, a fondo y contra la fuente; las cifras, recalculadas con código; lo intermedio de poco riesgo, por encima." },
      titulo: 'Encadenar: explorar, planificar, validar y ejecutar',
      pregunta: '¿En qué orden pido cada parte y cómo sé que puedo seguir?',
      problema: 'Ya sabes que la calibración pide varios prompts. Pero ¿cuáles, y en qué orden? Si empiezas por «calcula la distribución por área», Claude calculará sobre lo que supone que significan las columnas.',
      idea: [
        'Una cadena profesional casi siempre sigue cuatro pasos. <strong>Explorar</strong>: que Claude describa el material sin sacar conclusiones. <strong>Planificar</strong>: que proponga opciones y tú elijas. <strong>Validar</strong>: que diga qué puede salir mal con la opción elegida. <strong>Ejecutar</strong>: que la haga, con una condición clara de terminado.',
        'Cada paso termina en algo que revisas en pocos minutos, y no pasas al siguiente hasta que lo das por bueno. Esa condición es el <strong>criterio de aceptación</strong>: qué tiene que enseñarte Claude para que el paso cuente como terminado.',
      ],
      visual: { tipo: 'flujo', items: [
        ['Explorar', 'Qué columnas, escalas y datos raros hay. Sin calcular nada.'],
        ['Planificar', 'Tres opciones de análisis con su esfuerzo. Decides tú.'],
        ['Validar', 'Riesgos de la opción elegida y cómo evitarlos.'],
        ['Ejecutar', 'El análisis, con un criterio de terminado verificable.'],
      ] },
      porDentro: [
        'El orden no es arbitrario. <strong>Explorar primero</strong> evita que todo lo demás se apoye en una suposición. Si Claude da por hecho qué significa una columna o una escala, cada cifra posterior arrastra ese error. La guía de buenas prácticas de Claude Code va en la misma dirección: antes de construir, dejar por escrito una definición de terminado y empezar la construcción con el contexto limpio.',
        '<strong>Planificar con opciones</strong> te deja la decisión a ti, que es donde debe estar: Claude conoce los datos, pero no sabe cuánto tiempo tienes ni qué le importa al comité. <strong>Validar</strong> es un ejercicio de <em>premortem</em>: imaginar el fallo antes de que ocurra (grupos demasiado pequeños, escalas o unidades distintas, datos sensibles). Y <strong>ejecutar con criterio de aceptación</strong> convierte «¿está bien?» en una comprobación: los totales cuadran con los datos de origen.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'La cadena del encargo de calibración',
        situacion: 'El encargo de la responsable de Talento, convertido en cuatro prompts. Cada decisión, con su porqué.',
        decisiones: [
          ['¿Por dónde empiezo?', 'Por explorar sin calcular. Si Claude no entiende antes las columnas y las escalas por país, todo lo demás se apoya en suposiciones.'],
          ['¿Qué esquema lleva cada paso?', 'Explorar y planificar, peticiones cortas. Validar, una pregunta directa sobre riesgos. Ejecutar, un encargo con criterio de terminado, porque es el paso que produce cifras.'],
          ['¿Cuándo paso al siguiente?', 'Cuando el paso deja algo que reviso en minutos: la lista de columnas, tres opciones con su esfuerzo, los riesgos y unos totales que cuadran con la exportación.'],
        ],
        resultado: { donde: 'ambos', nombre: 'Cadena de cuatro prompts · calibración del desempeño',
          texto: '— 1 · EXPLORAR\nTe adjunto evaluaciones_2026_ficticio.xlsx (exportación de evaluaciones del desempeño del sistema de RR. HH.).\nDime qué columnas tiene, qué escala usa cada valoración y si cambia por país, cuántas personas hay por área y qué datos faltan o parecen raros.\nNo calcules nada todavía.\n\n— 2 · PLANIFICAR\nCon lo que has visto, propón tres análisis de la calibración para el comité: básico, intermedio y completo.\nPara cada uno: qué pregunta responde, qué cálculos necesita y cuánto esfuerzo supone.\nNo ejecutes nada.\n\n— 3 · VALIDAR\nMe quedo con el intermedio. ¿Qué podría salir mal? Piensa en áreas con menos de cinco personas, escalas distintas entre países y datos que permitan identificar a alguien.\nDime cómo lo evitarías.\n\n— 4 · EJECUTAR\nHaz el análisis intermedio aplicando lo acordado en el paso 3.\nTerminado cuando: el número de evaluaciones por área coincide con la exportación y ningún grupo mostrado tiene menos de cinco personas.\nAl terminar: tabla de resultados, tres conclusiones con su cifra y lo que no has podido comprobar.' },
        clave: 'cada prompt es corto y termina en algo que revisas en minutos. Si el paso 2 sale mal, repites el paso 2, no todo.',
      },
      dilo: {
        termino: 'Criterio de aceptación', en: 'acceptance criteria',
        define: 'Condición verificable, fijada antes de empezar, que indica cuándo un paso o un entregable está terminado y es correcto.',
        equipo: 'Antes de empezar decimos cómo sabremos que está bien: por ejemplo, que los totales cuadren con la exportación.',
        tecnico: 'Cada paso de la cadena tiene una condición de terminado verificable y exigimos la evidencia, no la afirmación de que está hecho.',
        direccion: 'Definimos por adelantado qué significa «terminado», así el resultado se puede auditar y nadie depende de la palabra de la IA.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Pon en orden la cadena para analizar la encuesta de clima y proponer acciones por área.',
          pasos: [
            ['Explorar: qué preguntas, escalas y comentarios hay, sin calcular', 'sin entender el material, todo lo demás es una suposición.'],
            ['Planificar: tres formas de analizarla, con su esfuerzo', 'tú eliges con lo que Claude ha visto en el paso 1.'],
            ['Validar: riesgos (áreas pequeñas, comentarios que identifican a alguien)', 'solo se pueden evaluar los riesgos de una opción ya elegida.'],
            ['Ejecutar: el análisis elegido, con totales que cuadran', 'se hace al final, con todo lo acordado.'],
          ] },
        { tipo: 'detectar', p: 'Este es el paso 4 de una cadena. Una línea hace que no puedas aceptarlo con garantías. ¿Cuál?',
          lineas: [
            'Haz el análisis intermedio de rotación por área aplicando lo acordado en el paso 3.',
            'Usa solo las columnas área, país, antigüedad y motivo de baja.',
            'Terminado cuando: el análisis esté completo y bien hecho.',
            'Al terminar: tabla de resultados, tres conclusiones con su cifra y lo que no has podido comprobar.',
          ],
          fallo: 2,
          porque: '«Completo y bien hecho» no se puede verificar: es la opinión de Claude sobre su propio trabajo, y siempre dirá que sí.',
          arreglo: '«Terminado cuando: el total de bajas por área coincide con la exportación y ningún grupo mostrado tiene menos de cinco personas».' },
      ],
      llevate: 'Explorar, planificar, validar y ejecutar, y cada paso con un criterio de aceptación que puedas comprobar tú.',
    },
  ],

  taller: {
    intro: 'Ahora sin red. Primero, un encargo para reescribir; después, tu propia cadena con una tarea real.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe este encargo a un agente para que puedas aceptarlo sin revisar línea a línea.',
        original: 'Arregla el checklist de onboarding.',
        modelo: 'OBJETIVO\nQue el checklist de onboarding de enero incluya todas las altas del mes.\n\nTERMINADO CUANDO\nCada alta de la exportación del sistema de RR. HH. tiene su fila en el checklist y el total coincide.\n\nNO HAGAS\nNo toques datos/originales/ ni cambies las tareas del checklist, porque las define el equipo de Onboarding.\n\nAL TERMINAR\nDime cuántas altas faltaban, cuáles eran y cómo lo has comprobado.',
        mira: [
          'Dice el objetivo en una frase, con alcance (qué mes, qué documento).',
          'Tiene un criterio de terminado verificable (un total que coincide, no «que esté bien»).',
          'Dice qué no debe tocar y por qué.',
          'Pide un informe final con lo hecho y cómo se ha comprobado.',
        ] },
    ],
  },

  practica: [
    ['Clasifica cinco tareas reales', 'Apunta cinco encargos de tu semana y asigna a cada uno su esquema. ¿Cuántos eran cortos de verdad?', 5],
    ['Pasa el test de tamaño', 'Elige la tarea más grande de tu semana y pásale las cuatro señales. Si falla dos o más, ya tienes la tarea del entregable.', 5],
    ['Prueba las etiquetas', 'Revisa un documento contra una norma o política con el esquema con etiquetas y pide que cite cada contradicción con su apartado.', 10],
  ],
  entregable: {
    titulo: 'Tu cadena de prompts para una tarea real',
    enunciado: 'Elige una tarea de tu trabajo que no quepa en un solo prompt (por ejemplo, revisar el onboarding de las altas del trimestre, analizar una encuesta de clima o preparar un informe para dirección) y escribe su cadena de prompts. Usa datos ficticios o seudonimizados. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La tarea en una frase y las señales del test de tamaño que falla.',
      'La cadena: de tres a cinco prompts, cada uno con el esquema que le corresponde.',
      'Para cada prompt, su criterio de aceptación: qué comprobarás antes de pasar al siguiente.',
    ],
    rubrica: [
      ['Elección del esquema', 'Todos los prompts usan el mismo esquema, largo.', 'Cada prompt usa el esquema que pide su paso.', 'Y justifica en una línea por qué no basta uno más corto.'],
      ['Descomposición', 'Algún paso sigue fallando dos o más señales del test de tamaño.', 'Cada paso tiene un objetivo único y se revisa en pocos minutos.', 'Y cada paso deja algo que el siguiente reutiliza (lista, plan, decisión).'],
      ['Criterio de aceptación', 'No dice cómo se sabe que un paso está bien.', 'Cada paso dice qué debe enseñar para darlo por bueno.', 'Con cifras o evidencias concretas («los totales cuadran con la exportación»).'],
      ['Contexto', 'Reglas sin porqué o material mezclado con las instrucciones.', 'Reglas con su porqué y material separado (secciones o etiquetas).', 'Y no sobra nada: sin secciones vacías ni repeticiones.'],
      ['Datos', 'Usa datos reales de personas.', 'Datos ficticios o seudonimizados.', 'Y solo las columnas necesarias para cada paso.'],
    ],
    revisar: 'Actúa como un revisor exigente de prompts. Evalúa mi cadena de prompts con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<cadena>\n[pega aquí la tarea, las señales que falla y tu cadena]\n</cadena>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi texto que lo justifique y una mejora concreta.\nNo reescribas la cadena entera: señala.\nAl final, dime el cambio que más subiría el nivel.',
  },

  errores: [
    ['Usar el esquema largo para todo.', 'El más corto que no deje huecos: la estructura de más también es ruido.'],
    ['Responder a una tarea grande con un prompt enorme.', 'Descomponer: una cadena de prompts cortos, cada uno con su criterio de aceptación.'],
    ['Mezclar instrucciones y documentos sin separarlos.', 'Etiquetas como &lt;documento&gt; e &lt;instrucciones&gt;, y la pregunta al final.'],
    ['Aceptar «terminado» porque Claude lo dice.', 'Pedir la evidencia: la cifra que cuadra, la lista, la captura.'],
  ],
  // Piloto «lo clave en 2 minutos» (2026-11-29; sustituye a «Hazlo de memoria», que pedía escribir prompts enteros).
  // frases: lo que hay que poner sí o sí; ejemplos: así no / así sí; rapidos: ejercicios de 30 segundos para elegir.
  // Las frases y los ejercicios rápidos son de cualquier ámbito: valen para todas las familias de puesto.
  clave: {
    frases: [
      { cuando: 'Mezclas documentos e instrucciones en el mismo mensaje', frase: 'Cada documento en su etiqueta (&lt;documento&gt;…&lt;/documento&gt;) y la pregunta al final.', evita: 'Que confunda tus instrucciones con el material.' },
      { cuando: 'Claude va a trabajar con datos que aún no ha visto', frase: '«No calcules nada todavía: dime qué columnas hay y qué datos faltan o parecen raros.»', evita: 'Que todo lo demás se apoye en una suposición sobre los datos.' },
      { cuando: 'Hay varias formas de hacerlo y la decisión es tuya', frase: '«Propón tres opciones, con su esfuerzo, y espera mi elección.»', evita: 'Que decida por ti.' },
      { cuando: 'Vas a pedir algo importante', frase: '«¿Qué podría salir mal? Dime cómo lo evitarías.»', evita: 'Errores que solo descubres al final.' },
      { cuando: 'Necesitas saber cuándo está terminado', frase: '«Terminado cuando: [algo que puedas comprobar, como un total que cuadra].»', evita: 'Aceptar «hecho» sin pruebas.' },
      { cuando: 'Recibes el resultado', frase: '«Al terminar, dime lo que no has podido comprobar.»', evita: 'Creer que todo está verificado.' },
    ],
    ejemplos: [
      ['Revisa esto con las normas de siempre y dime qué está mal: [norma pegada] [borrador pegado]',
       '<norma>\n[texto de la norma]\n</norma>\n<borrador>\n[texto del borrador]\n</borrador>\nRevisa el borrador contra la norma. Para cada contradicción, cita la frase y el apartado.\nSi no hay ninguna, dilo.',
       'cada documento en su etiqueta, la pregunta al final y qué es una buena respuesta.'],
      ['Analiza los datos del año y dame conclusiones y recomendaciones.',
       '1 · Explora los datos: columnas, periodos y datos raros. No calcules nada.\n2 · Propón tres análisis, de menos a más completo, y espera.\n3 · ¿Qué podría salir mal con el que elijo?\n4 · Hazlo. Terminado cuando el total coincida con el del archivo.',
       'una tarea grande se parte en una cadena corta, con una comprobación al final.'],
      ['Terminado cuando esté completo y bien hecho.',
       'Terminado cuando la suma por grupo coincide con el total del archivo y ningún grupo mostrado tiene menos de cinco personas.',
       'un criterio que compruebas tú, no la opinión de Claude sobre su propio trabajo.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: '«Compara el contrato con la propuesta y dime las diferencias.» Los dos textos van pegados uno detrás de otro. ¿Qué le falta?',
        o: [
          ['Pedir que sea más detallado', false, 'Más detalle no evita que mezcle los dos textos.'],
          ['Cada documento en su etiqueta y la pregunta al final', true, 'Así sabe qué es cada texto y qué hacer con ellos.'],
          ['Darle un rol de experto', false, 'El rol mejora el enfoque, pero no separa los documentos.'],
        ] },
      { tipo: 'elegir', p: '«Prepara el informe trimestral para dirección, con análisis, conclusiones y recomendaciones.» ¿Qué pides primero?',
        o: [
          ['Todo en un prompt largo por secciones', false, 'Falla el test de tamaño: no cabe en una frase y no sabrías comprobarlo.'],
          ['Que explore los datos sin calcular nada', true, 'Es el primer paso de la cadena: entender el material antes de sacar cifras.'],
          ['Las recomendaciones directamente', false, 'Se apoyarían en cifras que nadie ha comprobado.'],
        ] },
      { tipo: 'detectar', p: 'Una línea impide aceptar el resultado con garantías. ¿Cuál?',
        lineas: [
          'Analiza los gastos del trimestre por departamento.',
          'Usa solo las columnas departamento, concepto e importe.',
          'Terminado cuando el informe esté claro y completo.',
          'Al terminar, dime lo que no has podido comprobar.',
        ],
        fallo: 2,
        porque: '«Claro y completo» es una opinión: Claude siempre dirá que sí.',
        arreglo: '«Terminado cuando la suma por departamento coincide con el total del archivo.»' },
    ],
  },
  // Chuleta del botón «Antes de un prompt»: la estructura en pocas líneas; las frases salen de clave.frases.
  chuleta: {
    titulo: 'Dar forma a una petición',
    puntos: [
      'Tres capas: qué hacer (instrucción), con qué (material) y cómo es un buen resultado (contrato de salida).',
      'El esquema más corto que no deje huecos: corto, por secciones, con etiquetas o encargo a un agente.',
      'Si no cabe en una frase o no sabrías comprobarlo, no lo alargues: haz una cadena (explorar, planificar, validar, ejecutar).',
    ],
    plantilla: 'Cadena: explorar, planificar, validar y ejecutar',
  },
  esencial: {
    resumen: [
      'Toda petición tiene instrucción, material y contrato de salida; el esquema las hace visibles.',
      'El criterio es el esquema más corto que no deje huecos: el contexto es finito y el ruido resta.',
      'Si la tarea falla dos o más señales del test de tamaño, se descompone en una cadena.',
      'Cadena: explorar, planificar, validar y ejecutar, cada paso con un criterio de aceptación verificable.',
    ],
    tabla: { titulo: 'Elegir esquema en diez segundos', cab: ['Si el encargo…', 'Usa'], filas: [
      ['Cabe en una frase y no tiene reglas', 'Corto'],
      ['Tiene muchas reglas o varios archivos', 'Por secciones, con el porqué de cada regla'],
      ['Mezcla documentos, ejemplos e instrucciones', 'Con etiquetas, y la pregunta al final'],
      ['Lo hará un agente sin que estés delante', 'Encargo a un agente'],
      ['Falla dos o más señales del test de tamaño', 'Cadena: explorar, planificar, validar y ejecutar'],
      ['Durará varias sesiones', 'Mensaje inicial de proyecto (módulo 05)'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'ambos', nombre: 'Cadena: explorar, planificar, validar y ejecutar', uso: 'Tareas que no caben en un solo prompt. Envía cada bloque por separado y revisa antes del siguiente.',
        texto: '— 1 · EXPLORAR\nAnaliza [material]: [qué contiene, cómo está organizado, qué falta o parece raro].\nNo [calcules / cambies] nada todavía.\n\n— 2 · PLANIFICAR\nCon lo que has visto, propón [tres opciones] para [objetivo], de menos a más completa.\nPara cada una: qué resuelve, qué necesita y cuánto esfuerzo supone. No ejecutes nada.\n\n— 3 · VALIDAR\nMe quedo con [opción]. ¿Qué podría salir mal? Piensa en [riesgos típicos: datos, casos raros, personas identificables].\nDime cómo lo evitarías.\n\n— 4 · EJECUTAR\nHaz [opción] aplicando lo acordado en el paso 3.\nTerminado cuando: [criterio de aceptación verificable].\nAl terminar: [resultado], lo que has comprobado y lo que no.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Esquema por secciones', uso: 'Encargos con muchas reglas, varios archivos o un resultado elaborado.',
        texto: 'OBJETIVO\n[qué quieres conseguir y qué decisión apoya]\n\nCONTEXTO\n- Público: [quién lo va a usar]\n- Situación: [qué hay detrás]\n\nMATERIAL\n- [archivo]: [qué contiene y para qué sirve]\n\nREGLAS\n- [regla], porque [motivo]\n- [regla], porque [motivo]\n\nFORMATO DE SALIDA\n[estructura, extensión, tipo de archivo]\n\nCÓMO TRABAJAMOS\n1. Revisa el material y hazme las preguntas que necesites.\n2. Propón [el índice / el plan] y espera mi confirmación.\n3. Después, [produce el resultado].' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Esquema con etiquetas', uso: 'Cuando en un mismo mensaje hay instrucciones, documentos y ejemplos.',
        texto: '<contexto>\n[situación y objetivo]\n</contexto>\n\n<documento nombre="[nombre]">\n[texto del documento]\n</documento>\n\n<ejemplo>\n[un ejemplo del resultado que quieres]\n</ejemplo>\n\n<instrucciones>\n[qué hacer con el documento]\nResponde dentro de <respuesta></respuesta>.\n</instrucciones>' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Encargo a un agente', uso: 'Tareas de varios pasos que Claude hará sin ti delante (Claude con archivos, Claude Code).',
        texto: 'OBJETIVO\n[resultado final, en una frase]\n\nTERMINADO CUANDO\n- [comprobación verificable 1]\n- [comprobación verificable 2]\n\nCONTEXTO Y ARCHIVOS\n- Lee primero: [archivos o carpetas]\n- [restricciones del entorno]\n\nNO HAGAS\n- [lo que no debe tocar], porque [motivo]\n\nCÓMO TRABAJAR\n1. Propón un plan antes de cambiar nada.\n2. Avanza por pasos y comprueba cada uno.\n3. Si algo bloquea o no se puede deshacer, para y pregunta.\n\nAL TERMINAR\nResume qué has hecho, cómo lo has comprobado y qué queda pendiente.' },
      { tipo: 'Esquema de prompt', donde: 'chat', secundaria: true, nombre: 'Esquema corto', uso: 'Consultas y tareas sencillas.',
        texto: '[Verbo] [qué] para [quién o para qué]. [Formato: extensión y tono].' },
      { tipo: 'Esquema de prompt', donde: 'ambos', secundaria: true, nombre: 'Pide justificación', uso: 'Después de que Claude entregue algo importante: para entender sus decisiones antes de aceptarlas.',
        texto: 'Sobre lo que acabas de hacer:\n1. ¿Qué alternativas consideraste y por qué elegiste esta?\n2. ¿Qué inconvenientes tiene tu decisión?\n3. ¿Qué podría fallar y cómo lo notaría yo?\n4. ¿Qué harías distinto con más tiempo o a mayor escala?' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Mensaje inicial de un proyecto grande', uso: 'Primer mensaje de algo que durará varias sesiones. Las reglas viven en un archivo de especificación.',
        texto: 'QUÉ QUEREMOS CONSEGUIR\n[objetivo y para quién]\n\nCÓMO SABREMOS QUE ESTÁ TERMINADO\n[criterios de éxito]\n\nLO QUE YA ESTÁ DECIDIDO\n[tecnología, estilo, límites]. El detalle está en [especificacion.md].\n\nLO QUE NO SÉ TODAVÍA\n[dudas abiertas]\n\nPRIMER PASO\nPropón un plan por fases (cada fase con su entregable y cómo se comprueba) y hazme las preguntas que necesites. No construyas nada todavía.' },
    ],
  },
  repaso: [
    ['¿Cuáles son las tres capas de cualquier petición?', 'Instrucción (qué hacer), material (sobre qué trabaja) y contrato de salida (cómo es un buen resultado y cómo se comprueba).'],
    ['¿Por qué «más largo» no es «mejor» en un prompt?', 'Porque el contexto es un recurso finito: la información que no aporta señal compite por la atención del modelo y degrada el resultado.'],
    ['Di tres señales del test de tamaño.', 'El resultado no cabe en una frase; no sabrías comprobarlo; mezcla trabajos de naturaleza distinta; si falla, deshaces lo que estaba bien.'],
    ['¿Qué se gana y qué se pierde al encadenar prompts?', 'Se gana precisión y puntos de control donde corregir; se pierde algo de latencia (más vueltas).'],
    ['¿Qué es un criterio de aceptación y cómo NO debe sonar?', 'Una condición verificable de terminado fijada antes de empezar. No debe ser una opinión, como «que esté completo y bien hecho».'],
  ],
  masAlla: [
    ['De la cadena al flujo automático', 'Cuando una cadena se repite igual cada mes (el informe mensual de altas y bajas), es candidata a convertirse en un flujo con sus comprobaciones programadas: es el paso del prompt al sistema (módulo 09).'],
    ['Encadenar o paralelizar', 'En «Building effective agents», Anthropic distingue el encadenamiento (pasos en secuencia, cada uno depende del anterior) de la paralelización (subtareas independientes a la vez, por ejemplo analizar cada país por separado y después unir). Si los pasos no dependen entre sí, paralelizar ahorra tiempo.'],
    ['Dale a Claude cómo comprobar', 'La guía de buenas prácticas de Claude Code insiste en dar a Claude algo con lo que verificar su trabajo y en pedirle la evidencia: el comando y su salida, o la captura. Es el criterio de aceptación llevado al agente.'],
    ['Las etiquetas no tienen nombres mágicos', 'No hay etiquetas «oficiales»: usa nombres claros y siempre los mismos (&lt;documento&gt;, &lt;ejemplo&gt;, &lt;instrucciones&gt;) y refiérete a ellas por su nombre en la instrucción.'],
  ],
  glosario: [
    ['Esquema de prompt', 'Estructura que ordena una petición en instrucción, material y contrato de salida.'],
    ['Contrato de salida', 'La parte de la petición que define cómo es un buen resultado: formato, extensión y cómo se comprueba.'],
    ['Ingeniería de contexto', 'Diseñar qué información recibe el modelo, en qué orden y con qué estructura, para maximizar la señal con el mínimo ruido.'],
    ['Etiquetas', 'Marcas tipo &lt;documento&gt;…&lt;/documento&gt; que separan las partes de una petición sin ambigüedad.'],
    ['Descomposición de tareas', 'Dividir un encargo complejo en subtareas con un objetivo único y verificables por separado.'],
    ['Cadena de prompts', 'Varios prompts en secuencia; cada uno trabaja sobre la salida del anterior, con puntos de control entre medias.'],
    ['Test de tamaño', 'Cuatro señales para saber si una tarea cabe en un solo prompt o pide descomponerse.'],
    ['Criterio de aceptación', 'Condición verificable, fijada antes de empezar, que indica que un paso o un entregable está terminado y es correcto.'],
  ],
  fuentes: [
    ['Anthropic · Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['Anthropic · Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'],
    ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
