// Tema 01.5 · Fiabilidad: alucinación, anclaje en fuentes y verificar según el riesgo — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-10 a partir de la lección v7 del 2026-11-27).
// Módulo 01. ORIGEN del hábito «verificar» (Verifica según el riesgo), enseñado en la sesión s3 (id de sesión conservado).
// Fuente verificada el 2026-12-10 (documentación oficial de Anthropic):
// - platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations: «hallucination» = texto factualmente incorrecto o
//   incoherente con el contexto dado. Estrategias básicas: (1) permitir que Claude diga «no sé» (puede reducir drásticamente la información falsa);
//   (2) citas literales como anclaje factual, extrayéndolas primero en documentos largos (>20k tokens); (3) verificar con citas: citar fuente por cada
//   afirmación o, tras responder, buscar una cita de apoyo y retirar la afirmación si no la hay. Técnicas avanzadas: verificación con cadena de
//   pensamiento (thinking con display «summarized», revisar los bloques thinking), mejor de N (repetir el prompt y comparar), refinado iterativo
//   (usar la salida como entrada de preguntas de seguimiento) y restricción de conocimiento externo (usar solo los documentos dados).
//   Aviso literal: reducen significativamente las alucinaciones pero no las eliminan; hay que validar la información crítica, sobre todo en decisiones
//   de alto riesgo. Las plantillas de abajo son adaptaciones propias de los ejemplos de esa guía (M&A, política de privacidad y nota de prensa).
window.LECCIONES_V5['01-05'] = {
  id: '01-05', modulo: '01', orden: 5, formato: 7,
  titulo: 'Fiabilidad: alucinación, anclaje en fuentes y verificar según el riesgo',
  subtitulo: 'Qué hace bien un modelo y dónde falla, cómo pedirle que invente menos y cómo comprobar lo que importa sin rehacer todo el trabajo',
  minutos: 42, minPractica: 40, dominios: ['D5'],
  aprender: [
    ['Entender por qué un modelo se equivoca con aplomo', 'Escribe lo más probable, no lo verificado: fuerte con lo que tiene delante; débil con cifras, citas y datos recientes de memoria.'],
    ['Aplicar las técnicas oficiales de Anthropic', 'Permitir «no lo sé», citas literales, verificar con citas, mejor de varias, refinar y limitarse a tus documentos, con prompts copiables.'],
    ['Verificar según el riesgo', 'Lo crítico, a fondo y contra la fuente; las cifras, con código y cuadradas; el resto, por encima. Y una matriz para decidirlo.'],
  ],

  apertura: {
    encargo: [
      'Mañana se envía a dirección el <strong>informe trimestral de rotación</strong> y, a toda la plantilla, el documento de <strong>preguntas frecuentes sobre permisos</strong> (matrimonio, mudanza, fallecimiento de un familiar…). Los ha preparado Claude y se leen muy bien. El informe dice, entre otras cosas, que «la rotación voluntaria bajó al 9,1 %» y que «el artículo 24 del convenio fija 15 días por matrimonio».',
      'Si un plazo de permiso está mal, cien personas lo pedirán mal; y la cifra de rotación la repetirá dirección en un comité. No tienes tiempo de revisarlo todo línea a línea ni puedes enviarlo sin mirar nada. ¿Qué compruebas y cómo?',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Por dónde empiezas a revisar?',
        o: [
          ['Releer todo el documento con atención', false, 'Cansa, lleva mucho tiempo y no garantiza nada: un error bien redactado pasa desapercibido.'],
          ['Los días de cada permiso contra el convenio y la cifra de rotación contra la exportación del sistema de RR. HH.', true, 'Es lo crítico: si fuera falso, tendría consecuencias. Lo demás (tono, orden) se revisa por encima. Sesión 3.'],
          ['Pedirle a Claude que confirme que todo está bien', false, 'Le pides que evalúe su propio trabajo sin fuente: tenderá a confirmarlo. Sesiones 1 y 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 10,
      titulo: 'Por qué un modelo se equivoca con total seguridad',
      pregunta: '¿Qué hace bien Claude, dónde falla y por qué?',
      problema: 'El informe mezcla dos cosas: redacción (clara, ordenada) y datos (un porcentaje, un artículo del convenio, una fecha). Las dos suenan igual de seguras. No son igual de fiables.',
      idea: [
        'Recuerda cómo funciona un modelo (01.1): escribe, palabra a palabra, <strong>lo que es más probable que venga a continuación</strong>. No consulta una base de datos de hechos: genera texto que encaja. Es como un compañero muy leído que contesta a todo con aplomo, incluso cuando no se acuerda: para no dejar un hueco, rellena con algo que suena bien. Eso es una <strong>alucinación</strong> (en inglés <em>hallucination</em>): un texto que parece correcto y no lo es, o que no concuerda con el documento que le diste.',
        'Por eso tiene dos caras. <strong>Fuerte</strong> con lo que tiene delante: resumir tu documento, reorganizarlo, redactar a partir de tus puntos, clasificar, explicar, calcular si ejecuta código. <strong>Débil</strong> cuando tiene que aportar de memoria: <strong>cifras exactas</strong>, <strong>citas y referencias</strong> (artículos, sentencias, estudios, enlaces que no existen) y <strong>datos recientes</strong>, posteriores a su fecha de corte (su conocimiento se detiene en un día concreto). Y lo peor: <strong>el tono es el mismo</strong> cuando acierta y cuando inventa.',
      ],
      visual: { tipo: 'tabla', titulo: 'Dónde fiarse y dónde no', ancho: 680, cab: ['Tarea', 'Confianza', 'Por qué'], filas: [
        ['Redactar o resumir a partir de lo que le das', 'Alta', 'Tiene la fuente delante, en el contexto'],
        ['Calcular ejecutando código sobre tus datos', 'Alta si ves el código', 'El cálculo lo hace el código, no el modelo «de cabeza»'],
        ['Dar una cifra, un artículo o una cita de memoria', 'Baja', 'Rellena con lo más probable, sin fuente'],
        ['Hablar de algo reciente o muy específico de tu empresa', 'Baja', 'No lo sabía: lo supone'],
      ] },
      porDentro: [
        'El mecanismo es siempre el mismo: cuando la información está en el <strong>contexto</strong> (lo que has pegado o adjuntado), cada afirmación puede apoyarse en un fragmento real. Cuando no está, el modelo recurre a lo aprendido en el entrenamiento, que es una versión comprimida, mezclada y con fecha de corte. Si le preguntas por un dato que apenas vio, no «sabe que no sabe»: completa el patrón. Por eso suelen inventarse con más frecuencia lo muy concreto (un número, un nombre de ley, una página).',
        'La definición oficial de Anthropic lo resume: texto factualmente incorrecto o incoherente con el contexto dado. Dos consecuencias prácticas. Primero: que una respuesta suene profesional no dice nada sobre si es verdad. Segundo: tu mejor defensa no es desconfiar de todo, sino saber <strong>de dónde sale cada dato</strong>: del documento que le diste, de un cálculo ejecutado o de su memoria.',
      ],
      dilo: {
        termino: 'Alucinación', en: 'hallucination',
        define: 'Texto generado por un modelo que parece correcto pero es falso o no concuerda con la fuente dada; aparece sobre todo cuando se le pide un dato concreto que no tiene en el contexto.',
        equipo: 'Claude a veces escribe con seguridad algo que se ha inventado, sobre todo cifras y citas; por eso lo que sale de memoria se comprueba.',
        tecnico: 'Generación plausible sin respaldo en el contexto ni en el entrenamiento; se mitiga anclando a fuentes, permitiendo abstención y verificando con citas, y no se elimina.',
        direccion: 'La IA es muy útil sobre nuestros propios documentos, pero puede dar datos falsos con aplomo; tenemos un procedimiento para comprobarlos antes de que salgan.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Partes del informe de rotación. ¿Cuánto te fías de cada una sin comprobar?',
          cajas: ['Alta: revisión ligera', 'Baja: verificar a fondo'],
          items: [
            ['La introducción y el orden de las secciones, escritas a partir de tus puntos.', 0, 'Redacción sobre tu material.'],
            ['«El artículo 24 del convenio fija 15 días por matrimonio.» (sin convenio adjunto)', 1, 'Normativa y cita de memoria: puede ser de otro convenio o inventada.'],
            ['El resumen de la política de teletrabajo que le adjuntaste.', 0, 'Trabajo sobre tu documento, comprobable.'],
            ['«La rotación voluntaria fue del 9,1 %.» (sin cálculo a la vista)', 1, 'Cifra sin cálculo visible: se cuadra siempre.'],
          ] },
        { tipo: 'elegir', p: 'Le preguntas a Claude, sin adjuntar nada, por el «Real Decreto 1234/2019 sobre permisos retribuidos». Te da un resumen detallado. ¿Qué es lo más probable?',
          o: [
            ['Que lo ha leído y es fiable porque da muchos detalles', false, 'El detalle no prueba nada: es justo lo que rellena un modelo cuando inventa.'],
            ['Que puede no existir o no decir eso; hay que comprobarlo en la fuente oficial', true, 'Una referencia legal exacta de memoria es el caso típico de invención.'],
            ['Que es fiable si le preguntas dos veces', false, 'Dos respuestas coincidentes pueden repetir el mismo error; ayuda, pero no sustituye la fuente.'],
          ],
        },
      ],
      llevate: 'Un modelo escribe lo probable, no lo verificado: es fuerte con lo que le das y débil con cifras, citas y datos recientes de memoria, y suena igual de seguro en ambos casos.',
    },
    {
      id: 's2', corto: 'Las técnicas', minutos: 11,
      recuerda: { h: 'fuente', p: 'Según 01.1, ¿cómo sabe Claude lo de tu empresa, por ejemplo qué dice tu convenio?', r: 'Solo lo que le das: adjuntas el documento o pegas el texto. Lo que no le das, lo supone.' },
      titulo: 'Las técnicas oficiales para que invente menos',
      pregunta: '¿Cómo pido las cosas para que alucine menos?',
      problema: 'Quieres rehacer el documento de preguntas frecuentes de forma que cada plazo salga del convenio y se pueda comprobar en segundos, en vez de salir de la memoria del modelo.',
      idea: [
        'La guía oficial de Anthropic («Reduce hallucinations») propone tres estrategias básicas. <strong>Dar permiso para decir «no lo sé»</strong>: se lo dices expresamente («si no lo encuentras, di que no lo sabes») y reduce mucho la información falsa. <strong>Anclar en citas literales</strong>: antes de analizar un documento largo (la guía habla de más de 20.000 tokens), pídele que extraiga las frases exactas y trabaje solo con ellas. <strong>Verificar con citas</strong>: cada afirmación lleva su cita; o, tras redactar, busca una cita de apoyo para cada una y <strong>retira</strong> la que no la tenga.',
        'Y cuatro técnicas avanzadas: <strong>revisar el razonamiento</strong> cuando algo no cuadra (activando el pensamiento extendido y leyendo su resumen), <strong>mejor de N</strong> (lanzar el mismo prompt varias veces y comparar: si no coinciden, hay duda), <strong>refinar</strong> (usar la respuesta como entrada de preguntas de seguimiento para que compruebe o amplíe lo dicho) y <strong>restringir el conocimiento externo</strong> (usar solo los documentos dados, no lo que «sabe» en general). La propia guía avisa: reducen mucho el problema, <strong>no lo eliminan</strong>; la información crítica se valida siempre.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las técnicas oficiales y la frase que las activa', items: [
        ['Permitir «no lo sé»', '«Si no estás seguro o el documento no lo dice, responde “no consta”.»'],
        ['Citas literales primero', '«Extrae primero las frases exactas relevantes y responde solo con ellas.»'],
        ['Verificar con citas', '«Para cada afirmación, busca su cita; si no la hay, retírala y marca el hueco con [ ].»'],
        ['Mejor de N, refinar y solo tus documentos', 'Varias respuestas y comparar · preguntas de seguimiento · «no uses conocimiento externo».'],
      ] },
      porDentro: [
        'Separar <strong>encontrar</strong> de <strong>responder</strong> es lo que hace eficaces las citas. «Copia los artículos del convenio que hablan de permisos» es una tarea de localizar y copiar, en la que inventar es difícil porque se puede comprobar al instante. «Redacta las respuestas usando solo esas citas» es una tarea acotada. Si una respuesta no tiene cita, el hueco se ve. Es el mismo patrón que la «verificación con citas» de la guía: redactar y, después, exigir una cita por afirmación y borrar las huérfanas.',
        'El permiso para el «no lo sé» importa porque, por defecto, el modelo tiende a contestar. Darle una salida honorable («no consta en el convenio») evita que rellene. Y el <strong>mejor de N</strong> es una prueba barata: si preguntas tres veces cuántos días da el permiso y salen 15, 10 y 15, ya sabes que no hay base firme y que hay que ir al convenio. Ojo: que las tres coincidan no demuestra que sea cierto, solo que es estable.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['¿Cuántos días de permiso por matrimonio da el convenio?',
         'Responde solo con el convenio que va al final; no uses conocimiento externo.\n1. Extrae primero las citas literales sobre el permiso por matrimonio.\n2. Responde basándote solo en esas citas, indicando el artículo.\n3. Si el convenio no lo dice, responde «no consta en el convenio».\n[texto del convenio]',
         'limita la respuesta al documento, separa encontrar de responder, exige el artículo y permite el «no consta».'],
        ['Redacta las preguntas frecuentes sobre permisos.',
         'Redacta las preguntas frecuentes sobre permisos usando solo el convenio adjunto. Después, revisa cada respuesta: busca la cita literal que la respalda; si no la encuentras, elimina la respuesta y marca el hueco con [ ] para que lo revise Relaciones Laborales.',
         'añade verificación con citas: lo que no tiene respaldo se retira en vez de inventarse.'],
      ] },
      dilo: {
        termino: 'Anclaje en fuentes', en: 'grounding',
        define: 'Obligar al modelo a basar cada afirmación en un documento o fragmento concreto que le has dado (idealmente con su cita literal), y permitirle decir que no consta si no está.',
        equipo: 'Cada dato que sale de un documento, con la frase exacta y el artículo de donde sale; si no está, Claude lo dice.',
        tecnico: 'Extraemos citas literales, generamos solo sobre ellas, restringimos al contexto aportado, permitimos abstención y descartamos afirmaciones sin respaldo textual.',
        direccion: 'Cada respuesta que damos sobre una norma se puede rastrear hasta el artículo que la respalda.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Esta petición para las preguntas frecuentes deja una puerta abierta a la invención. ¿Qué línea?',
          lineas: [
            'Redacta las preguntas frecuentes sobre permisos usando el convenio adjunto.',
            'Cada respuesta debe indicar el artículo del convenio en el que se basa.',
            'Si el convenio no regula algún permiso, indica lo que establece la ley con carácter general.',
            'Tono claro, para toda la plantilla.',
          ],
          fallo: 2,
          porque: '«Lo que establece la ley con carácter general» le pide normativa de memoria, sin fuente, mezclada con lo que sí sale del convenio.',
          arreglo: '«Si el convenio no regula algún permiso, escribe “no consta en el convenio” para que lo revise Relaciones Laborales».' },
        { tipo: 'elegir', p: 'Lanzas tres veces la misma pregunta sobre un plazo legal y las tres respuestas dicen «30 días». ¿Qué concluyes?',
          o: [
            ['Que es cierto: coinciden', false, 'Coincidir indica estabilidad, no verdad: puede repetir el mismo error tres veces.'],
            ['Que es una buena señal, pero hay que comprobarlo contra la fuente si es crítico', true, 'El mejor de N detecta dudas cuando difieren; no sustituye a la fuente en lo importante.'],
            ['Que Claude lo sabe porque lo ha entrenado con la ley', false, 'No hay forma de saber qué vio ni cómo lo recuerda; lo comprobable es la fuente oficial.'],
          ],
        },
      ],
      llevate: 'Permite el «no lo sé», pide citas literales, verifica con citas y limita la respuesta a tus documentos. Reducen el problema; no lo eliminan.',
    },
    {
      id: 's3', corto: 'Verificar', minutos: 11,
      recuerda: { h: 'escalon', p: 'Según 01.4, ¿qué nivel de modelo o de esfuerzo eliges para una tarea?', r: 'El más pequeño que resuelva bien la tarea, comprobado con una muestra: capacidad suficiente al menor coste y riesgo.' },
      titulo: 'Verifica según el riesgo: lo crítico a fondo, lo demás por encima',
      pregunta: '¿Cómo compruebo sin rehacer todo el trabajo?',
      problema: 'El informe tiene doce afirmaciones y el boletín, una cifra. Releerlo todo con lupa lleva una tarde; no comprobar nada es un riesgo inaceptable. Necesitas un método que dé seguridad sin duplicar el trabajo.',
      idea: [
        'Verificar bien no es releerlo todo: es <strong>comprobar a fondo lo que sería grave si estuviera mal</strong>. La regla tiene tres partes. <strong>Uno</strong>: permite el «no lo sé» y pide citas desde el principio (sesión 2), así lo dudoso sale marcado. <strong>Dos</strong>: marca lo crítico (cifras, plazos, nombres, normativa, cualquier cosa sobre personas o dinero) y compruébalo <strong>contra la fuente original</strong>: cada plazo contra el artículo citado, cada cifra contra la exportación. <strong>Tres</strong>: las cifras se calculan <strong>con código</strong> (Claude ejecuta el cálculo y puedes ver la fórmula), no «de cabeza», y se <strong>cuadran</strong>: comparas al menos un total con el de la fuente. Lo demás, por encima.',
        'Esto se llama <strong>verificación basada en el riesgo</strong>: el esfuerzo de comprobar es proporcional a la consecuencia de un error. Una errata en la introducción no cambia nada; un plazo de permiso equivocado genera reclamaciones; una cifra de rotación errónea ante dirección daña tu credibilidad. Y una trampa a evitar: <strong>pedirle a Claude que confirme su propio trabajo sin fuente</strong> («¿seguro que está bien?») casi siempre devuelve un «sí». La comprobación útil es contra algo externo: el convenio, la exportación o una segunda mirada independiente.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué verificar y cómo, según el riesgo', ancho: 700, cab: ['Si el resultado…', 'Verifica así'], filas: [
        ['Es redacción sobre tus puntos', 'Léelo por encima: que no añada afirmaciones nuevas'],
        ['Resume un documento que le diste', 'Pide citas y comprueba dos o tres al azar'],
        ['Contiene cifras que vas a presentar', 'Cálculo con código, a la vista, y cuadre contra la fuente'],
        ['Cita normativa, personas o dinero', 'A fondo, contra la fuente oficial, antes de enviarlo'],
      ] },
      porDentro: [
        'Por qué funciona: las alucinaciones se concentran en lo concreto (números, nombres, referencias), que es también lo más fácil de comprobar contra una fuente y lo más dañino si falla. Concentrar ahí el esfuerzo da la máxima protección por minuto. Y calcular con código desplaza el riesgo: el modelo ya no «recuerda» una suma, escribe un programa que la hace, y tú ves el programa.',
        '<strong>Cuadrar</strong> significa comparar un resultado con una cifra de control que viene de otro sitio: si el total de bajas voluntarias de tu cálculo coincide con el recuento de la exportación, el resto del cálculo descansa sobre los datos correctos. Si no coincide, ya tienes por dónde empezar. Para lo más importante, usa una segunda mirada: abre una conversación nueva, sin el texto original, con solo la fuente y las afirmaciones a comprobar; así la revisión no hereda los sesgos de quien lo escribió.',
      ],
      dilo: {
        termino: 'Verificación basada en el riesgo', en: 'risk-based verification',
        define: 'Concentrar la comprobación en las partes de un resultado cuyo error tendría consecuencias (cifras, plazos, normativa, nombres), contrastándolas con la fuente original, y revisar el resto por encima.',
        equipo: 'No lo releemos todo: comprobamos a fondo las cifras y los plazos contra su fuente y calculamos con código y cuadrando.',
        tecnico: 'Priorizamos la verificación por impacto: cálculos ejecutados y cuadrados contra el origen, normativa contra la fuente oficial, citas por afirmación y revisión ligera del resto.',
        direccion: 'Ninguna cifra ni plazo sale del equipo sin comprobar contra su fuente: ganamos velocidad sin perder rigor.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena la revisión del informe antes de enviarlo a dirección.',
          pasos: [
            ['Pedir con permiso de «no lo sé» y citas, y marcar lo crítico', 'cifras, plazos, nombres y normativa.'],
            ['Comprobar cada plazo contra el artículo citado', 'la cita hace que sea rápido.'],
            ['Cuadrar la cifra de rotación con la exportación', 'un total que coincide con la fuente.'],
            ['Revisión ligera del tono y del orden', 'lo que no es crítico, por encima.'],
          ] },
        { tipo: 'clasificar', p: 'Cada comprobación, ¿en qué nivel de esfuerzo cae?',
          cajas: ['A fondo y contra la fuente', 'Con código y cuadrada', 'Por encima'],
          items: [
            ['El plazo del permiso por mudanza que irá a toda la plantilla.', 0, 'Normativa con consecuencias: contra el convenio.'],
            ['La tasa de rotación del trimestre.', 1, 'Cifra: se calcula con código y se cuadra con la exportación.'],
            ['Si el saludo del documento es demasiado formal.', 2, 'Estilo sin consecuencias.'],
          ] },
      ],
      llevate: 'Verifica según el riesgo: permite el «no lo sé» y pide citas; lo crítico, a fondo y contra la fuente; las cifras, con código y cuadradas; el resto, por encima. Nunca pidas a Claude que confirme su trabajo sin una fuente delante.',
    },
    {
      id: 's4', corto: 'Profesional', minutos: 10,
      titulo: 'Matriz de riesgo y un informe verificado de principio a fin',
      pregunta: '¿Cuánto verifico según lo que está en juego, y cómo lo hago en un caso real?',
      problema: 'Tu responsable te pide que el informe trimestral de rotación esté verificado antes del comité. Quieres un método repetible, con evidencias, que puedas explicar si alguien pregunta «¿cómo sabes que el 9,1 % es correcto?».',
      idea: [
        'La verificación se dimensiona con una <strong>matriz riesgo × verificación</strong>. El riesgo mezcla dos preguntas: <strong>qué pasa si es falso</strong> (gravedad: ¿afecta a personas, a dinero, a una decisión o a una norma?) y <strong>a quién llega</strong> (alcance: ¿solo tú, tu equipo, dirección, toda la plantilla, un cliente?). A más gravedad y más alcance, más capas de comprobación: de una lectura rápida a fuente + cuadre + segunda persona.',
        'Funciona igual en todos los ámbitos. Un resumen de resultados financieros de una empresa cotizada que vas a enviar a un comité de inversión: cifras contra el informe oficial, ratios recalculados con código y revisor independiente. Una guía de estudio para tus alumnos con un dato histórico: fuente primaria y ya. Una nota interna con ideas para un taller: lectura rápida. El método no cambia: <strong>lo crítico, a fondo y contra la fuente</strong>; lo que cambia es cuánto es «crítico» según el contexto.',
      ],
      visual: { tipo: 'tabla', titulo: 'Matriz riesgo × verificación', ancho: 760, cab: ['Si es falso…', 'Llega a…', 'Verificación mínima'], filas: [
        ['Sin consecuencias', 'Solo a ti', 'Lectura rápida'],
        ['Corrección fácil', 'Tu equipo', 'Citas y muestreo de dos o tres afirmaciones'],
        ['Afecta a una decisión o a personas', 'Dirección o plantilla', 'Fuente + cifras con código y cuadradas'],
        ['Legal, financiero o reputacional', 'Cliente, regulador o comité', 'Todo lo anterior + segunda persona independiente y registro'],
      ] },
      porDentro: [
        'Dos matices de experto. Primero, <strong>deja rastro</strong>: una nota con qué se comprobó, contra qué fuente y quién, para poder responder meses después. Segundo, <strong>no te quedes sin salida</strong>: si algo no se puede verificar, no se afirma como hecho; se marca como «pendiente de confirmar» o se retira del informe.',
        'La verificación también se puede automatizar sin quitar al humano: un flujo que, tras generar el informe, extrae cada cifra y su fuente a una tabla de control. Si esto lo haces cada mes, conviértelo en un procedimiento fijo (una lista de comprobación o, más adelante, una skill; lo verás en 03.8). Lo que no se automatiza es la decisión final sobre lo crítico.',
      ],
      recorrido: {
        titulo: 'Verificar el informe trimestral de rotación antes de enviarlo a dirección',
        situacion: 'Datos ficticios de una empresa ficticia. Informe de 8 páginas redactado con Claude a partir de la exportación del sistema de RR. HH. y del convenio. Se muestran los prompts, el hallazgo y la decisión.',
        pasos: [
          ['Tú', 'Marcar lo crítico y su procedencia',
            'Eres analista de People Analytics. Te adjunto el borrador del informe de rotación del T3 entre <informe></informe>. Haz una tabla con TODAS las afirmaciones que contengan una cifra, un plazo, un nombre o una norma. Columnas: nº, afirmación literal, tipo (cifra / plazo / nombre / norma), de dónde crees que sale (exportación adjunta / convenio adjunto / memoria tuya / no sé) y gravedad si fuera falsa (alta, media, baja).\nNo corrijas nada. Si no puedes saber de dónde sale una afirmación, escribe «no sé».\n<informe>\n[texto del borrador]\n</informe>',
            'Es un mapa del riesgo antes de comprobar: separa lo que viene de tus datos de lo que viene de memoria y prioriza.'],
          ['Claude', 'Salida (resumida)',
            '12 afirmaciones críticas. 7 con cifra (rotación voluntaria 9,1 %, bajas totales 112, plantilla media 1.230…), 3 con norma (art. 24 del convenio: 15 días por matrimonio; preaviso mínimo; una cifra sectorial «del 12 % en el sector»), 2 con nombre.\nProcedencia: 8 salen de la exportación; 1 del convenio; 3 «de memoria / no sé»: la cifra sectorial del 12 %, el preaviso mínimo y una fecha de entrada en vigor.\nGravedad alta: la rotación voluntaria, la comparación con el sector, el art. 24.',
            'Las tres afirmaciones de memoria son las primeras sospechosas: sin fuente adjunta, pueden ser inventadas.'],
          ['Tú', 'Cuadrar la cifra con código',
            'Con la exportación adjunta, calcula con código la rotación voluntaria del T3: bajas voluntarias del periodo / plantilla media del periodo × 100. Plantilla media = (plantilla a 1 de julio + plantilla a 30 de septiembre) / 2. Muéstrame el código, la tabla de cálculo y estas cifras de control: nº de filas leídas, nº de bajas voluntarias, plantilla inicial y final.\nSi alguna fila tiene un tipo de baja que no reconoces, lístala en vez de clasificarla. No redondees hasta el final.',
            'Pide código visible, la definición de la métrica y cifras de control para cuadrar. Y que liste lo raro en vez de decidirlo.'],
          ['Código', 'Resultado del cálculo',
            'Filas leídas: 1.412 (la exportación tiene 1.412). Bajas voluntarias en T3: 105. Plantilla inicial 1.201, final 1.259 → media 1.230. Rotación voluntaria = 105 / 1.230 × 100 = 8,54 %.\nAviso: 7 filas con tipo de baja «Acuerdo mutuo» sin clasificar.',
            'El informe decía 9,1 %: no cuadra. 105 + 7 = 112 → 112 / 1.230 = 9,1 %. El borrador contó «acuerdo mutuo» como voluntaria sin decirlo.'],
          ['Persona', 'Decisión de criterio',
            'Se consulta con el responsable de la política: «acuerdo mutuo» cuenta como no voluntaria en la definición de la empresa. La cifra correcta es 8,5 %. Se corrige el informe y se añade la definición a pie de tabla.',
            'La verificación encontró un error de definición, no de aritmética: solo una persona con criterio de negocio podía resolverlo.'],
          ['Tú', 'Anclar la comparación con el sector y la norma',
            'Para estas dos afirmaciones, responde solo con los documentos adjuntos (convenio y estudio sectorial). Extrae primero la cita literal que respalda cada una. Si no hay cita, escribe «no consta» y propón cómo redactarla sin inventar.\nAfirmación 1: «la media del sector es del 12 %». Afirmación 2: «el art. 24 fija 15 días por matrimonio».\n<convenio>…</convenio> <estudio>…</estudio>',
            'Verificación con citas: lo que no tenga cita se retira o se reformula.'],
          ['Claude', 'Salida',
            'Afirmación 1: no consta en el estudio adjunto (el estudio da un 10,4 % para empresas de más de 1.000 personas y otro periodo). Redacción segura: «según el estudio sectorial de [año], 10,4 % en empresas de más de 1.000 personas».\nAfirmación 2: cita literal del art. 24: «…quince días naturales por matrimonio…». Respaldada.',
            'El «12 %» era una cifra inventada. El plazo estaba bien. Sin las citas, el primero habría llegado a dirección.'],
          ['Tú', 'Registro y segunda mirada',
            'Tabla de control guardada con el informe: afirmación · fuente · comprobado por · fecha. Una compañera de otra área revisa solo las tres afirmaciones de gravedad alta en una conversación nueva, con las fuentes y sin el borrador.',
            'Registro y segunda mirada independiente para lo que va a dirección.'],
        ],
        clave: 'Se marca lo crítico y su procedencia, se calcula con código y se cuadra, lo de memoria se ancla con citas o se retira, y se deja un registro. Se encontraron dos errores (una definición mal aplicada y una cifra inventada) con comprobaciones de minutos, sin releer las ocho páginas.',
      },
      dilo: {
        termino: 'Matriz de riesgo de verificación', en: 'risk-based review matrix',
        define: 'Tabla que decide cuánta comprobación necesita un resultado de IA según la gravedad de un error y a quién llegará, desde una lectura rápida hasta fuente, cuadre y revisor independiente.',
        equipo: 'Cuanto más grave y más lejos llega, más comprobamos: nada va a dirección sin fuente y cuadre.',
        tecnico: 'Dimensionamos controles por gravedad × alcance: citas y muestreo, cálculo ejecutado con cifras de control, verificación contra fuente primaria, revisor independiente y registro de evidencias.',
        direccion: 'Tenemos un criterio claro y auditable de cuánto verificamos según lo que está en juego.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Escenario 1 · Finanzas y mercados. Vas a enviar a un comité de inversión un resumen, redactado con Claude, de los resultados trimestrales de una empresa cotizada.',
          datos: [
            ['Alcance', 'Comité de inversión: se decide con el resumen'],
            ['Contenido', 'Ingresos, margen, deuda neta, previsiones y 2 citas del consejero delegado'],
            ['Fuentes', 'Informe oficial de resultados (PDF) y transcripción de la presentación'],
            ['Tiempo', 'Una hora antes del comité'],
          ],
          o: [
            ['Releerlo entero una vez, ya que está bien escrito', false, 'Sin método, un número bien redactado pasa desapercibido y aquí se decide dinero.'],
            ['Cifras contra el informe oficial con tabla de cálculo, ratios recalculados con código, citas del CEO contra la transcripción y una segunda persona sobre lo de gravedad alta', true, 'Gravedad alta y alcance alto: fuente + código + cuadre + revisor. Es proporcional y cabe en una hora.'],
            ['Pedir a Claude «¿seguro que es correcto?» y enviarlo', false, 'Confirmará: no hay fuente externa en la comprobación.'],
          ],
          experto: 'Lo crítico es cifras y citas: contra la fuente, con código y cuadradas, y con un revisor porque se decide dinero. El estilo se lee por encima.' },
        { tipo: 'escenario', p: 'Escenario 2 · Educación. Una profesora crea con Claude un resumen de un tema de historia económica para 80 alumnos, con fechas y nombres de autores.',
          datos: [
            ['Alcance', '80 alumnos que lo estudiarán de memoria'],
            ['Riesgo', 'Un dato falso se aprende como cierto'],
            ['Fuentes', 'Apuntes de la profesora y el manual de la asignatura'],
            ['Tiempo', 'Esa tarde'],
          ],
          o: [
            ['Confiar en el texto: son hechos muy conocidos', false, 'Lo conocido también se inventa con aplomo, y aquí habrá 80 personas aprendiendo el error.'],
            ['Generarlo desde los apuntes y el manual con citas, y comprobar fechas y autores contra ellos', true, 'Anclar en la fuente que ya tiene la profesora y verificar lo concreto: fechas, nombres, títulos.'],
            ['Pedir a Claude más ejemplos para completarlo de memoria', false, 'Más contenido de memoria es más superficie de invención.'],
          ],
          experto: 'En educación el daño es silencioso: se aprende un dato falso. Se ancla al material propio y se verifica lo concreto.' },
        { tipo: 'auditar', p: 'Auditoría · Petición para el informe de rotación y su «verificación». Hay cuatro fallos.',
          lineas: [
            'Redacta el informe de rotación del trimestre para dirección.',
            'Incluye la rotación del sector para que podamos compararnos.',
            'Calcula las tasas tú mismo; no hace falta que me enseñes cómo.',
            'Cuando termines, dime si está todo correcto.',
            'Tono claro y profesional, máximo dos páginas.',
          ],
          fallos: [
            [0, 'No le das la exportación ni la definición de rotación: calculará o inventará con su idea de rotación.', 'Adjuntar la exportación y fijar la definición y el periodo.'],
            [1, 'La cifra sectorial no está en ningún documento: la sacará de memoria, sin fuente.', 'Aportar el estudio sectorial o permitir «no consta».'],
            [2, 'Sin código visible ni cifras de control no puedes cuadrar nada.', 'Pedir cálculo con código y mostrarlo, con filas leídas y totales.'],
            [3, 'Pedirle que confirme su propio trabajo no verifica nada: tenderá a decir que sí.', 'Pedir una tabla afirmación-fuente-cita y comprobar contra la fuente (idealmente con una segunda conversación).'],
          ] },
      ],
      llevate: 'Dimensiona la verificación con una matriz de gravedad × alcance, deja registro de lo comprobado y no afirmes como hecho lo que no puedas verificar. En el caso del informe: dos errores hallados con comprobaciones de minutos.',
    },
  ],

  taller: {
    intro: 'Primero, una petición para anclar a su fuente. Después, tus documentos.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición para que la tasa de absentismo se pueda presentar con garantías.',
        original: '¿Cuál ha sido la tasa de absentismo este trimestre?',
        modelo: 'Te adjunto la exportación de ausencias del tercer trimestre de 2026 (seudonimizada) y la plantilla media del periodo.\nDefinición: tasa de absentismo = días de ausencia no planificada / días teóricos de trabajo × 100. No cuentan vacaciones ni permisos retribuidos.\nCalcula la tasa con código y enséñame la fórmula y la tabla de cálculo.\nDime el total de días de ausencia y las filas leídas para que lo cuadre con la exportación.\nSi falta algún dato o hay filas de un tipo que no reconoces, dímelo en vez de suponerlo.',
        mira: [
          'Le da los datos en lugar de preguntarle de memoria.',
          'Fija la definición y qué cuenta.',
          'Pide el cálculo con código y visible.',
          'Pide cifras de control y el permiso para decir «no sé».',
        ] },
      { tipo: 'mejorar', p: 'Reescribe esta petición para un resumen de resultados financieros que irá a un comité.',
        original: 'Resúmeme los resultados del trimestre de esta empresa y dime cómo se comparan con el mercado.',
        modelo: 'Te adjunto el informe oficial de resultados del T3 (al final). Resume ingresos, margen, deuda neta y previsiones usando solo ese documento.\nPara cada cifra, indica la página o tabla de la que sale y cita la frase exacta. No uses conocimiento externo ni compares con el mercado: si hace falta una comparación, di que no consta.\nTras redactar, revisa cada cifra: si no encuentras su cita, retírala y deja [ ].\nTe pido además una tabla de control (cifra · página · cita) para que la compruebe una segunda persona.\n[texto del informe]',
        mira: [
          'Documento adjunto y restricción a esa fuente.',
          'Cita por cada cifra y verificación con citas.',
          'Prohíbe la comparación de memoria y permite «no consta».',
          'Tabla de control para el revisor.',
        ] },
    ],
  },

  practica: [
    ['Clasifica un informe tuyo', 'En un informe reciente, marca cada afirmación como «trabajo sobre mis datos» o «aportado de memoria». ¿Cuántas de las segundas verificaste?', 10],
    ['Verifica con citas', 'Pide un resumen con citas de un documento ficticio y haz que Claude retire los puntos sin cita. Anota cuántos retira.', 15],
    ['Cuadra una cifra con código', 'Pide un indicador con código sobre una exportación ficticia y cuadra el total a mano con la cifra de control. Opcional: lanza el mismo cálculo tres veces y compara.', 15],
  ],
  entregable: {
    titulo: 'El plan de verificación de un documento que envías',
    enunciado: 'Elige un documento que prepares con Claude y que vaya a la plantilla, a dirección o a un comité (preguntas frecuentes, informe de rotación, resumen financiero, material de curso). Diseña su verificación: qué es crítico y de dónde sale cada dato, qué nivel de la matriz le corresponde, la petición reescrita con citas y «no consta», y el resultado de comprobar dos afirmaciones críticas. Datos ficticios.',
    entrega: [
      'La lista de afirmaciones críticas, con su procedencia (tus datos, un documento o memoria) y su gravedad.',
      'El nivel de la matriz riesgo × verificación que le corresponde, con una frase que lo justifique.',
      'La petición reescrita con citas literales, «no consta» y cálculo con código.',
      'El resultado de verificar dos afirmaciones críticas contra la fuente (qué comprobaste, qué salió).',
    ],
    rubrica: [
      ['Priorización', 'Lo revisa todo igual o no revisa nada.', 'Marca lo crítico: cifras, plazos, nombres y normativa.', 'Y justifica la consecuencia de que cada dato crítico fuera falso y le asigna nivel en la matriz.'],
      ['Técnicas', 'Pregunta sin fuente.', 'Citas literales, «no consta» y solo sus documentos.', 'Y separa extraer citas de responder, y retira lo que no tiene cita.'],
      ['Comprobación', 'Pide a Claude que confirme su trabajo.', 'Comprueba contra la fuente original.', 'Y cuadra al menos una cifra con su origen y deja registro de qué se comprobó.'],
    ],
    revisar: 'Actúa como auditor de calidad de la información de RR. HH. y finanzas. Evalúa mi plan de verificación con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<plan>\n[pega aquí la lista de afirmaciones, el nivel de la matriz, la petición reescrita y tus comprobaciones]\n</plan>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué afirmación crítica he dejado sin verificar. No me confirmes nada que no puedas comprobar con lo que te he pasado.',
  },

  errores: [
    ['Pedir normativa o cifras de memoria.', 'Dar la fuente y pedir la cita; permitir «no consta».'],
    ['Releerlo todo sin método.', 'Verificar lo crítico, a fondo, contra la fuente.'],
    ['Calcular «de cabeza» en el chat o pedir a Claude que se autoconfirme.', 'Cálculo con código ejecutado y cuadrado contra la fuente.'],
    ['Creer que las técnicas eliminan los errores.', 'Reducen; lo crítico se comprueba igual y se deja registro.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt»
  clave: {
    frases: [
      { cuando: 'Necesitas normativa, cifras o datos externos', frase: '«Usa solo el documento adjunto y cita la frase exacta de la que sale cada dato.»', evita: 'Datos de memoria que suenan bien y son falsos.' },
      { cuando: 'Puede que la información no esté', frase: '«Si no lo sabes o no aparece en el documento, responde “no consta”.»', evita: 'Que rellene el hueco con algo plausible.' },
      { cuando: 'El resultado tiene cifras que vas a presentar', frase: '«Calcula con código y enséñame la tabla, las filas leídas y el total.»', evita: 'Cálculos de cabeza sobre muchas filas.' },
      { cuando: 'Quieres que se revise a sí mismo', frase: '«Para cada afirmación busca su cita; si no la hay, retírala y marca el hueco con [ ].»', evita: 'Afirmaciones sin respaldo en el texto final.' },
      { cuando: 'Vas a revisar el resultado', frase: 'Primero marca lo crítico (cifras, plazos, nombres, normativa) y compruébalo contra la fuente.', evita: 'Releerlo todo sin método o confiar sin mirar.' },
    ],
    ejemplos: [
      ['¿Qué comisión cobra el contrato por cancelación anticipada?',
       '<contrato>\n[texto del contrato]\n</contrato>\nSegún este contrato, ¿qué comisión hay por cancelación anticipada? Cita la cláusula exacta. Si no aparece, responde «no consta».',
       'la respuesta sale de tu fuente, con cita y permiso para decir «no consta».'],
      ['Suma los importes de esta tabla de 3.000 filas y dame el total.',
       'Calcula el total con código, enséñame el código y dime cuántas filas has leído (deben ser 3.000).',
       'las cifras se calculan con código y se cuadran, no de cabeza.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Claude resume un informe que le has adjuntado. ¿Qué compruebas?',
        o: [
          ['Todo, línea a línea', false, 'Sin método cuesta mucho y no es mejor.'],
          ['Nada: lo ha leído', false, 'Fuerte no es infalible.'],
          ['Dos o tres citas al azar contra el documento y las cifras clave', true, 'Sobre tu material es fuerte: basta con muestrear sus citas y comprobar lo crítico.'],
        ] },
      { tipo: 'detectar', p: 'Una línea hace que la respuesta no sea fiable. ¿Cuál?',
        lineas: [
          'Usa solo el contrato adjunto.',
          'Cita la cláusula de la que sale cada dato.',
          'Si algo no aparece, complétalo con lo habitual en el sector.',
          'Al final, lista lo que no has encontrado.',
        ],
        fallo: 2,
        porque: 'Le pides que rellene con conocimiento general: justo lo que hay que evitar.',
        arreglo: '«Si algo no aparece, escribe “no consta”.»' },
    ],
  },
  chuleta: {
    titulo: 'Verificar según el riesgo',
    puntos: [
      'Fíate de lo que hace sobre tu material; verifica siempre lo que aporta de memoria.',
      'Permite el «no lo sé», pide citas literales y limita la respuesta a tus documentos.',
      'Lo crítico, a fondo y contra la fuente; las cifras, con código y cuadradas; el resto, por encima.',
    ],
    plantilla: 'Respuesta anclada a documentos',
  },
  entrevista: [
    ['¿Por qué alucina un modelo de lenguaje y qué haces para reducirlo en un informe de empresa?',
     'Porque genera el texto más probable, no consulta hechos: cuando no tiene el dato en el contexto, rellena con algo plausible. Lo reduzco anclándolo a los documentos (citas literales, solo la fuente aportada), dándole permiso para decir «no consta», verificando con citas y retirando lo que no las tenga. Aun así no lo elimino: lo crítico se comprueba contra la fuente.',
     'Que entiendas la causa y que conozcas mitigaciones concretas sin prometer que se eliminan.'],
    ['Un informe hecho con IA va a dirección en una hora. ¿Cómo lo verificas?',
     'No lo releo todo: marco lo crítico (cifras, plazos, normativa, nombres), compruebo cada afirmación contra su fuente, recalculo las cifras con código y las cuadro con una cifra de control, y dejo lo no verificable como «pendiente» o lo retiro. Para lo más grave, una segunda persona con las fuentes. Dejo un registro de qué comprobé y contra qué.',
     'Verificación proporcional al riesgo, con evidencias y sin falsa seguridad.'],
    ['¿Sirve pedirle a la propia IA que confirme que su respuesta es correcta?',
     'Muy poco: sin una fuente externa tenderá a confirmar. Sirve si la comprobación es contra algo independiente: el documento, una cita por afirmación, un cálculo ejecutado, varias respuestas que se comparan o una conversación nueva con solo la fuente y las afirmaciones.',
     'Que no delegues la verificación en el mismo sistema que puede equivocarse.'],
    ['¿Cómo decides cuánto verificar según el caso?',
     'Con una matriz de gravedad y alcance: qué pasa si es falso y a quién llega. Una nota interna, lectura rápida; algo para dirección con cifras, fuente, cálculo y cuadre; algo legal, financiero o para un cliente, además segunda persona y registro.',
     'Criterio de coste y riesgo: no verificar todo igual ni nada.'],
  ],
  esencial: {
    resumen: [
      'Un modelo escribe lo probable, no lo verificado: fuerte con lo que le das, débil con cifras, citas y datos recientes de memoria, y suena igual de seguro en ambos casos.',
      'Técnicas oficiales de Anthropic: permitir «no lo sé», citas literales, verificar con citas, mejor de N, refinar y limitarse a tus documentos.',
      'Reducen las alucinaciones, no las eliminan: la información crítica siempre se valida.',
      'Verifica según el riesgo: lo crítico, a fondo y contra la fuente; las cifras, con código y cuadradas; el resto, por encima.',
      'No pidas a Claude que confirme su propio trabajo sin fuente; dimensiona la verificación con gravedad × alcance y deja registro.',
    ],
    tabla: { titulo: 'Si el resultado…', cab: ['Si el resultado…', 'Verifica así'], filas: [
      ['Es un texto redactado con tus puntos', 'Léelo: que no añada afirmaciones nuevas.'],
      ['Es un resumen de un documento', 'Citas por punto, y comprueba algunas.'],
      ['Contiene cifras que vas a presentar', 'Cálculo con código y cuadre contra la fuente.'],
      ['Cita normativa o hechos externos', 'Contra la fuente oficial, todo.'],
      ['Es una decisión importante o va a dirección', 'Fuente, cuadre, segunda persona y registro.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Respuesta anclada a documentos', uso: 'Preguntas sobre convenios, políticas, contratos o informes.',
        texto: 'Responde solo con la información del documento entre <documento></documento>; no uses conocimiento externo.\n1. Extrae primero las citas literales relevantes para la pregunta.\n2. Responde basándote solo en esas citas, indicando cuál respalda cada afirmación.\n3. Si el documento no lo dice, responde «no consta en el documento».\n4. Revisa tu respuesta: si alguna afirmación no tiene cita, retírala y marca el hueco con [ ].\nPregunta: [pregunta]\n<documento>\n[texto]\n</documento>' },
      { tipo: 'Plantilla', secundaria: true, donde: 'chat', nombre: 'Tabla de control de afirmaciones', uso: 'Antes de enviar un informe: mapa de lo crítico y de dónde sale.',
        texto: 'Te adjunto un borrador entre <borrador></borrador>. Haz una tabla con todas las afirmaciones que contengan una cifra, un plazo, un nombre o una norma. Columnas: nº, afirmación literal, tipo, procedencia (documento adjunto / cálculo / memoria tuya / no sé) y gravedad si fuera falsa (alta, media, baja). No corrijas nada; si no sabes de dónde sale una afirmación, escribe «no sé».\n<borrador>\n[texto]\n</borrador>' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de verificación antes de presentar', uso: 'Antes de enviar un informe o una presentación.',
        texto: '[ ] Cada cifra tiene su fuente (archivo, periodo, perímetro).\n[ ] Los cálculos se hicieron con código y los he visto.\n[ ] He cuadrado al menos un total contra la exportación.\n[ ] La normativa citada está comprobada en la fuente oficial.\n[ ] Lo que no he podido verificar está retirado o marcado como pendiente.\n[ ] Para lo de gravedad alta, una segunda persona lo ha revisado.\n[ ] Queda anotado qué se comprobó, contra qué y cuándo.' },
    ],
  },
  repaso: [
    ['¿Por qué alucina un modelo y dónde es más fiable?', 'Genera lo más probable, no lo verificado; es más fiable sobre información que le das y menos con cifras, citas y datos recientes de memoria.'],
    ['Nombra las técnicas oficiales para reducir alucinaciones.', 'Permitir «no lo sé», citas literales, verificar con citas, mejor de N, refinar y restringir al conocimiento de los documentos (más revisar el razonamiento).'],
    ['¿Eliminan estas técnicas los errores?', 'No: los reducen. Lo crítico hay que comprobarlo.'],
    ['¿Qué es verificar según el riesgo?', 'Comprobar a fondo lo que sería grave si estuviera mal (cifras, plazos, normativa), contra la fuente, con cifras calculadas con código y cuadradas, y el resto por encima.'],
    ['¿Por qué no sirve pedirle a Claude que confirme su trabajo?', 'Porque sin fuente externa tenderá a confirmarlo; la comprobación debe ser contra algo independiente.'],
  ],
  masAlla: [
    ['Revisar el razonamiento', 'Con el pensamiento extendido activado (thinking con display «summarized» en la API) puedes leer el resumen del razonamiento cuando una respuesta parece errónea: a veces revela una suposición falsa.'],
    ['Una segunda mirada independiente', 'Para lo más importante, pide la revisión en una conversación nueva, sin el texto original, solo con la fuente y las afirmaciones a comprobar.'],
    ['Del hábito al procedimiento', 'Si verificas siempre igual, conviértelo en una lista fija o en una skill de verificación de cifras (03.8): se repetirá igual cada vez.'],
  ],
  glosario: [
    ['Alucinación', 'Texto que parece correcto pero es falso o no concuerda con la fuente dada.'],
    ['Anclaje en fuentes (grounding)', 'Basar cada afirmación del modelo en un documento o cita concreta que le das.'],
    ['Verificación con citas', 'Exigir que cada afirmación se respalde con un fragmento literal y retirar lo que no lo tenga.'],
    ['Verificación basada en el riesgo', 'Comprobar a fondo lo que sería grave si fuera falso, y el resto por encima.'],
    ['Cuadrar', 'Comprobar que una cifra coincide con una cifra de control de su fuente original.'],
    ['Mejor de N', 'Lanzar el mismo prompt varias veces y comparar: si difieren, hay duda.'],
  ],
  fuentes: [
    ['Claude Docs · Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'],
  ],
};
