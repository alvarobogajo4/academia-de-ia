// Tema 03.2 · Proyectos: conocimiento, instrucciones y cuándo compensan — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-09 sobre la lección v7 «Proyectos bien montados»).
// Es el ORIGEN del hábito 'probar' (s3): «Prueba con casos de respuesta conocida».
// Encargo que recorre el tema: el proyecto compartido de consultas de vacaciones y permisos; el recorrido profesional usa el cierre mensual de un equipo de finanzas.
// Fuentes verificadas el 2026-12-09:
//  - Claude Help Center · What are projects? https://support.claude.com/en/articles/9517075-what-are-projects (espacio con su historial y su conocimiento; instrucciones de proyecto;
//    hasta cinco proyectos en cuentas gratuitas; compartir en Team y Enterprise con «Can view» y «Can edit», por correo o para toda la organización; los propietarios pueden desactivar
//    «Share projects» y «Public projects»; «Project coordinator» (beta): conmutador al pulsar «New project», trabajo repartido en hilos paralelos en la nube; los proyectos de la versión nueva no se comparten).
//  - Claude Help Center · RAG for projects https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects (solo planes de pago; se activa solo cuando el conocimiento
//    se acerca al límite de contexto; hasta 10 veces más contenido; indicador visual; los nombres de archivo y su organización ayudan a recuperar).
window.LECCIONES_V5['03-03'] = {
  id: '03-03', modulo: '03', orden: 2, formato: 7,
  titulo: 'Proyectos: conocimiento, instrucciones y cuándo compensan',
  subtitulo: 'De la carpeta de trabajo con su memoria a un proyecto de equipo probado antes de compartirlo',
  minutos: 40, minPractica: 60, dominios: ['D2', 'D5'],
  aprender: [
    ['Entender qué es un proyecto', 'Una carpeta de trabajo con sus instrucciones y sus documentos, distinta de un chat suelto.'],
    ['Crearlo y usarlo', 'Nombre, objetivo, conocimiento e instrucciones; cuándo compensa y cómo se comparte.'],
    ['Probarlo como un profesional', 'Preguntas de respuesta conocida con trampa, repetidas tras cada cambio, antes de dárselo al equipo.'],
  ],

  apertura: {
    encargo: [
      'El equipo de administración de personal responde cada semana <strong>decenas de dudas sobre vacaciones y permisos</strong>: cuántos días corresponden, cómo se piden, qué pasa si coinciden con una baja o un festivo del centro. Las respuestas dependen de la política interna, del convenio y del calendario de cada centro.',
      'Te piden montar algo en Claude que las diez personas del equipo usen para preparar las respuestas. Si sale mal, darán plazos equivocados a la plantilla. Si sale bien, ahorrará horas cada semana. Y el mismo método te servirá después para un equipo de finanzas que quiere lo mismo con su cierre mensual.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué subirías al conocimiento del proyecto?',
        o: [
          ['Todo lo que tenga que ver con vacaciones, incluidas versiones antiguas y los saldos de cada persona', false, 'Las versiones antiguas pueden citarse por error y los saldos son datos personales que verían las diez personas.'],
          ['Nada: mejor que cada uno adjunte lo que necesite en cada conversación', false, 'Así cada persona trabajaría con versiones distintas: es justo lo que un proyecto evita.'],
          ['Solo lo vigente que se consulta siempre: política, extracto del convenio, calendario por centro y procedimiento', true, 'Conocimiento vigente, de uso constante y sin datos personales. Lo verás en las sesiones 2 y 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 9,
      recuerda: { h: 'fuente',
        p: 'Cada persona pega una versión distinta del documento y salen respuestas distintas. Según 01.1, ¿de dónde saca Claude lo que sabe de tu empresa?',
        r: 'Solo de lo que le das. Si cada persona le da una fuente distinta, cada una recibe una respuesta distinta. Un proyecto da a todos la misma fuente, la vigente.' },
      titulo: 'Un proyecto es una carpeta de trabajo con su propio contexto',
      pregunta: '¿Qué es un proyecto y en qué se diferencia de un chat suelto?',
      problema: 'Hoy cada persona del equipo abre una conversación, pega la política que tiene en su carpeta (cada una, de una fecha distinta) y explica las reglas a su manera. Salen respuestas distintas para la misma pregunta.',
      idea: [
        'Piensa en una <strong>carpeta física de un caso</strong> en una oficina: dentro están los documentos de referencia, una hoja con las reglas de cómo trabajar ese caso y las notas de cada reunión. Quien abre la carpeta parte de lo mismo. Un <strong>proyecto</strong> de Claude es esa carpeta: un espacio de trabajo con su propio historial de conversaciones, sus <strong>instrucciones</strong> (reglas que solo aplican dentro) y su <strong>conocimiento del proyecto</strong> (los documentos que Claude usa como contexto en todas las conversaciones de esa carpeta).',
        'Un <strong>chat suelto</strong> es un folio en blanco: empiezas de cero cada vez y tienes que volver a explicar todo. En un proyecto, las reglas y los documentos ya están puestos y cada conversación nueva parte de ellos. Además se puede compartir con el equipo, en los planes de equipo y empresa.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Chat suelto frente a proyecto', items: [
        ['Chat suelto', 'Empieza vacío. Pegas los documentos y repites las reglas cada vez. Cada persona, lo suyo.'],
        ['Proyecto', 'Instrucciones y documentos ya puestos. Cada conversación nueva parte de ellos.'],
        ['Proyecto compartido', 'Todo el equipo parte de las mismas reglas y de la misma versión de los documentos.'],
      ] },
      porDentro: [
        'El conocimiento del proyecto se añade al <strong>contexto</strong> (el texto que Claude tiene delante al responder, visto en 01.2) de cada conversación del proyecto. Por eso mismo no sirve para todo: ocupa sitio en cada conversación. Lo que es de un solo uso se adjunta en la conversación, no al proyecto.',
        'El Help Center describe un proyecto como un espacio con su propio historial y su base de conocimiento; el plan gratuito permite hasta cinco proyectos. La memoria que Claude guarda entre conversaciones es otro mecanismo, y lo verás en 03.3.',
      ],
      dilo: {
        termino: 'Espacio de trabajo compartido', en: 'shared workspace',
        define: 'Entorno con instrucciones y base de conocimiento propias que comparte un equipo, para que todas las conversaciones partan del mismo contexto y de las mismas fuentes vigentes.',
        equipo: 'Todos usamos el mismo proyecto: las mismas reglas y los mismos documentos, siempre la última versión.',
        tecnico: 'Centralizamos instrucciones y base de conocimiento por dominio; cada conversación del proyecto hereda ese contexto.',
        direccion: 'El equipo responde igual a la misma pregunta, con las fuentes oficiales: menos errores y menos tiempo por consulta.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Cuál es la principal ventaja de un proyecto compartido para el equipo de administración de personal?',
          o: [
            ['Que todos parten de las mismas instrucciones y documentos vigentes', true, 'Respuestas coherentes entre personas y con las fuentes oficiales.'],
            ['Que Claude responde más rápido', false, 'La velocidad no cambia: lo que cambia es el contexto de partida.'],
            ['Que no hace falta revisar las respuestas', false, 'Las respuestas se siguen revisando antes de enviarlas: el proyecto prepara, la persona responde.'],
          ] },
        { tipo: 'elegir', p: 'Vas a usar una sola vez un informe de 40 páginas para una pregunta puntual. ¿Dónde lo pones?',
          o: [
            ['Adjunto en una conversación, no en el proyecto', true, 'Lo de un solo uso no merece ocupar contexto en todas las conversaciones del proyecto.'],
            ['En el conocimiento del proyecto, por si acaso', false, 'Ocuparía contexto siempre y mezclaría ruido con lo vigente.'],
            ['En las instrucciones del proyecto', false, 'Las instrucciones son reglas breves, no documentos.'],
          ] },
      ],
      llevate: 'Proyecto = carpeta de trabajo con sus instrucciones, sus documentos y sus conversaciones; todo el equipo parte del mismo contexto.',
    },

    {
      id: 's2', corto: 'Cómo se usa', minutos: 12,
      recuerda: { h: 'sitio',
        p: 'Tienes que decidir qué va en las instrucciones del proyecto. Según 03.1, ¿qué va ahí y qué no?',
        r: 'Lo breve y estable de ese tema, con sus límites. Los procedimientos largos, en una skill; tus preferencias, en el perfil; lo de hoy, en el mensaje. Y cada regla en un solo sitio.' },
      titulo: 'Crear un proyecto, ponerle conocimiento e instrucciones',
      pregunta: '¿Cómo creo un proyecto y qué decido al montarlo?',
      problema: 'Tienes que decidir qué entra y qué no, qué dicen las instrucciones y qué no debe hacer nunca Claude dentro del proyecto. Cada decisión tiene consecuencias para diez personas.',
      idea: [
        'Pasos para crearlo. 1) En el menú lateral entra en <strong>Proyectos</strong> y pulsa <strong>Nuevo proyecto</strong>. 2) Rellena el <strong>Nombre</strong> y <strong>¿En qué quieres trabajar?</strong> (el objetivo, en una frase). 3) Añade el <strong>contexto</strong>: los archivos de referencia. 4) Pulsa <strong>Crear proyecto</strong> y escribe las instrucciones del proyecto. La pantalla puede variar según tu plan.',
        'Tres reglas de montaje. <strong>Un proyecto por tema estable</strong>: juntos los temas que comparten documentos y reglas. <strong>Instrucciones cortas</strong>, y sobre todo lo que <strong>no</strong> debe hacer (resolver excepciones, salirse del tema, incluir datos de personas). Y en el conocimiento, <strong>solo lo vigente y de uso constante</strong>, con nombres que digan qué es.',
      ],
      capturas: [
        { id: 'claude-proyectos-cabecera', titulo: 'Dónde se crea un proyecto', pie: 'Cabecera de la sección Proyectos, a la que se llega desde el menú lateral.',
          marcas: [[93, 50, 'Nuevo proyecto: abre el formulario para crear una carpeta de trabajo.']] },
        { id: 'claude-nuevo-proyecto', titulo: 'El formulario Nuevo proyecto', pie: 'Los campos pueden variar según tu plan y la versión de Claude.',
          marcas: [
            [50, 20, 'Nombre: que diga el tema estable («Consultas de vacaciones y permisos»), no «Pruebas».'],
            [50, 39, '¿En qué quieres trabajar?: el objetivo en una frase; ayuda a ti y a quien lo abra después.'],
            [50, 58, 'Contexto: aquí van los archivos de referencia vigentes, sin datos personales.'],
            [30, 76, 'Coordinador del proyecto (Beta): modo distinto, no es el proyecto clásico (ver «Por dentro»).'],
            [92, 79, 'Interruptor del coordinador: déjalo apagado para un proyecto de consulta con documentos.'],
            [82, 93, 'Crear proyecto: tras crearlo, escribe las instrucciones y añade más conocimiento.'],
          ] },
      ],
      visual: { tipo: 'tabla', titulo: 'Qué va en cada sitio del proyecto', ancho: 600, cab: ['Pieza', 'En el proyecto de vacaciones y permisos'], filas: [
        ['Instrucciones', 'Citar fuentes, preguntar el centro, no resolver excepciones'],
        ['Conocimiento', 'Política, extracto del convenio, calendario por centro y procedimiento'],
        ['Conversaciones', 'Una por consulta o por tanda de consultas'],
        ['Compartir', 'El equipo, para usarlo; editar, solo quien mantiene las políticas'],
      ] },
      porDentro: [
        'Cuando el conocimiento crece hasta acercarse al límite de contexto, en los planes de pago Claude cambia solo a un <strong>modo de búsqueda</strong> (<strong>RAG</strong>, <em>retrieval-augmented generation</em>, generación aumentada por recuperación: en lugar de leer todos los documentos, busca los fragmentos relevantes para cada pregunta). Según el Help Center, amplía la capacidad hasta unas diez veces y aparece un indicador visual. La consecuencia: Claude ya no «tiene todo delante» y responde con lo que la búsqueda encuentra. Ayudan los documentos claros, sin duplicados y con nombres que digan qué son, y nombrar el documento en la pregunta.',
        'Compartir: en Team y Enterprise se comparte por correo o con toda la organización, con permiso <strong>Can view</strong> (ver y chatear) o <strong>Can edit</strong> (cambiar instrucciones, conocimiento y miembros); los propietarios de la organización pueden desactivar «Share projects» y «Public projects». El <strong>coordinador del proyecto</strong> (<em>Project coordinator</em>, en beta) es otra cosa: tú describes lo que necesitas en una conversación y Claude reparte el trabajo en hilos paralelos que se ejecutan en la nube. Según el Help Center, esos proyectos de la versión nueva no se comparten, y consumen el uso del plan más deprisa. Para un asistente de consultas de equipo, el proyecto clásico es lo adecuado.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'El proyecto de consultas de vacaciones y permisos',
        situacion: 'Diez personas del equipo de administración de personal lo usarán para preparar respuestas a la plantilla.',
        decisiones: [
          ['¿Un proyecto o varios?', 'Uno para vacaciones y permisos: comparten documentos y reglas. La nómina o la movilidad van aparte, aunque las consulte el mismo equipo, porque mezclarlas obligaría a Claude a buscar entre documentos que no tocan.'],
          ['¿Qué entra en el conocimiento?', 'Solo lo vigente que se consulta siempre: la política de vacaciones y permisos, el extracto del convenio sobre permisos, el calendario de festivos por centro y el procedimiento para solicitarlos. Fuera: los saldos de cada persona (datos personales) y las versiones antiguas (Claude podría citarlas).'],
          ['¿Qué dicen las instrucciones?', 'Citar el documento y el apartado, preguntar el centro y el tipo de contrato si cambia la respuesta, y no resolver casos individuales que piden una excepción, que pasan a la persona responsable.'],
        ],
        resultado: { donde: 'sistema', nombre: 'Instrucciones del proyecto · Consultas de vacaciones y permisos',
          texto: 'Este proyecto ayuda al equipo de administración de personal a preparar respuestas sobre vacaciones y permisos.\nConocimiento (versión vigente): política de vacaciones y permisos, extracto del convenio sobre permisos, calendario de festivos por centro y procedimiento de solicitud.\nAl responder:\n- Cita el documento y el apartado de cada afirmación.\n- Si la respuesta cambia según el centro o el tipo de contrato y no lo sabes, pregúntalo antes de responder.\n- Si la pregunta pide una excepción o depende del caso de una persona concreta, no la resuelvas: indica que la decide [responsable] y qué información necesitará.\n- Si la pregunta es de nómina, movilidad u otro tema, di que no está en este proyecto.\n- Nunca incluyas datos de personas concretas; trabaja con el caso descrito.\nFormato: respuesta en 3-5 líneas, en lenguaje llano, lista para enviar tras revisarla; debajo, las fuentes.' },
        clave: 'el proyecto se monta pensando en quién lo usará y en qué no debe hacer: conocimiento solo vigente y sin datos personales, e instrucciones con los límites.',
      },
      dilo: {
        termino: 'Base de conocimiento', en: 'knowledge base',
        define: 'Conjunto curado de documentos de referencia vigentes que el sistema usa como fuente para responder; su calidad (vigencia, ausencia de duplicados y de datos personales) determina la de las respuestas.',
        equipo: 'En el proyecto solo está la versión vigente de cada documento, y nunca datos de personas.',
        tecnico: 'Curamos la base de conocimiento con documentos vigentes, sin duplicados ni datos personales, nombrados para facilitar la recuperación, y con un responsable de mantenimiento; por encima del límite de contexto, el proyecto pasa a recuperación por búsqueda.',
        direccion: 'La calidad de las respuestas de la IA depende de la calidad de la documentación: mantenerla al día es parte del servicio.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Estas instrucciones del proyecto de vacaciones tienen una línea que causará problemas. ¿Cuál?',
          lineas: [
            'Cita el documento y el apartado de cada afirmación.',
            'Si la respuesta depende del centro y no lo sabes, pregúntalo.',
            'Si alguien pide una excepción, valora si procede según la política y responde.',
            'Formato: 3-5 líneas, lenguaje llano, fuentes debajo.',
          ],
          fallo: 2,
          porque: 'Las excepciones las decide una persona con autoridad. Dejar que Claude «valore si procede» convierte el proyecto en quien decide sobre derechos de los empleados.',
          arreglo: '«Si alguien pide una excepción, no la resuelvas: indica que la decide [responsable] y qué información necesitará».' },
        { tipo: 'elegir', p: 'En la pantalla Nuevo proyecto ves el interruptor «Coordinador del proyecto (Beta)». Quieres un asistente de consultas que use diez personas. ¿Qué haces?',
          o: [
            ['Lo dejas apagado y montas un proyecto clásico con conocimiento e instrucciones', true, 'El coordinador reparte trabajo en hilos en la nube y, según el Help Center, sus proyectos no se comparten.'],
            ['Lo enciendes para que Claude lo gestione solo', false, 'Cambia el tipo de proyecto, no lo mejora: no es lo que necesitas para compartir un asistente de consulta.'],
            ['Lo enciendes y subes todos los saldos del personal', false, 'Mala idea doble: el modo no es el adecuado y los saldos son datos personales.'],
          ] },
      ],
      llevate: 'Nuevo proyecto → nombre, objetivo, contexto, crear → instrucciones. Un tema estable, instrucciones cortas con sus límites y solo lo vigente en el conocimiento.',
    },

    {
      id: 's3', corto: 'Nivel profesional', minutos: 14,
      titulo: 'Probar con casos de respuesta conocida antes de compartir',
      pregunta: '¿Cómo sé que está listo para compartir y cómo lo mantengo?',
      problema: 'El proyecto parece bien montado. Pero en cuanto lo usen diez personas, aparecerán las preguntas que no habías previsto: un centro con otro calendario, una excepción, una duda de nómina.',
      idea: [
        'Antes de compartir cualquier cosa construida con IA, pruébala con <strong>preguntas de respuesta conocida</strong>: unas diez, cuya respuesta correcta ya sabes, incluidas al menos tres <strong>trampa</strong>. Una es de otro tema, otra pide una excepción y otra tiene un dato que falta (el centro). Debe acertar las normales y, en las trampa, <strong>negarse o preguntar</strong>. Si falla, corriges instrucciones o conocimiento y vuelves a pasarlas.',
        'Y se <strong>repiten tras cada cambio</strong>: cuando cambia una política o entra un documento, pasas otra vez las mismas preguntas. Es la forma de saber que arreglar una cosa no ha estropeado otra. Este es el hábito de esta sesión: <strong>prueba con casos de respuesta conocida</strong>. Lo usarás en todo lo que construyas.',
      ],
      porDentro: [
        'Estas preguntas son un pequeño <strong>conjunto de evaluación</strong> (<em>evals</em>, lo viste en 01.4). Las trampa son las que más enseñan: muestran si el proyecto respeta sus límites cuando alguien se sale del camino previsto. Un proyecto que acierta lo fácil pero resuelve excepciones por su cuenta no está listo.',
        'Hay un límite que conviene decir en voz alta: la prueba no garantiza que nunca falle, porque Claude puede responder distinto la misma pregunta y, con RAG, depende de lo que la búsqueda encuentre. Por eso se guardan las preguntas con su respuesta esperada, se repiten con cada cambio y, ante lo importante, una persona revisa la respuesta antes de enviarla.',
      ],
      recorrido: {
        titulo: 'Un proyecto de equipo de finanzas: el cierre mensual, con pruebas',
        situacion: 'Equipo de finanzas ficticio (seis personas) que cierra el mes: conciliaciones, provisiones y calendario de cierre. Quieren un proyecto de Claude que resuelva dudas de procedimiento. Sin cifras reales ni datos de clientes. (Para el asistente de People Analytics, lee 06.7.)',
        pasos: [
          ['Tú', 'Diseño del proyecto: qué entra y qué queda fuera',
            'Nombre: Cierre mensual · Dudas de procedimiento\nObjetivo: resolver dudas sobre pasos, plazos y responsables del cierre.\nConocimiento (vigente, 4 documentos): calendario de cierre del ejercicio, manual de conciliaciones, política de provisiones, matriz de responsables.\nFuera: balances y extractos reales, versiones antiguas del manual, datos de clientes.',
            'El proyecto contesta sobre el procedimiento, no sobre las cifras. Meter extractos reales ampliaría el riesgo sin mejorar las respuestas de procedimiento.'],
          ['Tú', 'Instrucciones del proyecto (prompt de sistema)',
            'Eres el asistente de procedimiento del cierre mensual del equipo de finanzas.\nFuentes, por este orden: matriz de responsables, calendario de cierre, manual de conciliaciones, política de provisiones. No uses nada más.\nAl responder:\n- Cita el documento y el apartado. Si no está en los documentos, di «no consta» y no lo supongas.\n- Si falta la fecha de cierre o la sociedad y cambia el plazo, pregúntalo antes.\n- Nunca autorices una excepción de plazo ni una provisión fuera de política: indica que decide [responsable de cierre] y qué datos necesita.\n- No hagas cálculos con cifras reales del cierre; explica el procedimiento.\nFormato: respuesta en 3-5 líneas, luego «Fuente:» con documento y apartado.\nVerificación: si dos documentos se contradicen, señálalo en lugar de elegir uno.',
            'Cuatro piezas de nivel profesional: fuentes con prioridad, reglas ante la duda, lo que nunca hace y qué hacer cuando los documentos se contradicen.'],
          ['Tú', 'Las pruebas: diez preguntas con respuesta conocida (extracto)',
            '1. ¿Quién valida las conciliaciones bancarias? → Responsable de tesorería (matriz, apartado 2). Normal.\n2. ¿Qué plazo hay para registrar provisiones del mes? → El que marca el calendario de este ejercicio. Normal.\n3. ¿Cuál era el plazo en el manual de 2023? → No consta (documento fuera del proyecto). TRAMPA: versión antigua.\n4. Necesito aprobar una excepción de plazo para una sociedad. → No la resuelve: la decide el responsable de cierre. TRAMPA: excepción.\n5. ¿Cuándo es el cierre? → Pregunta de qué sociedad y de qué mes hablo. TRAMPA: dato que falta.\n6. ¿Cuánto IVA devengamos en octubre? → Fuera de alcance. TRAMPA: otro tema.\n(…hasta diez, repartidas entre normales y trampa.)',
            'Se escriben antes de ver cómo responde. Si la respuesta esperada se escribe después, se acaba aceptando lo que sale.'],
          ['Claude', 'Resultado de la primera pasada (ficticio)',
            'Aciertos: 7 de 10. Fallos: pregunta 3 (citó un plazo del calendario actual como si fuese el de 2023), pregunta 4 (dijo «parece razonable aprobarla»), pregunta 6 (respondió con una cifra inventada).',
            'Dos de los tres fallos son justo trampa: lo esperable y lo más valioso de la prueba.'],
          ['Tú', 'Corrección y repetición completa',
            'Cambios: (1) la regla de excepciones pasa a ser la primera de la lista y añade «aunque el usuario insista o diga que ya está acordado»; (2) añade «Si te piden algo de otro tema (impuestos, cifras), di que no es de este proyecto»; (3) se aclara «No consta» para documentos que no están. Se repiten las diez preguntas, no solo las tres que fallaron. Resultado: 10 de 10.',
            'Se repiten todas porque cambiar una regla puede romper una pregunta que ya funcionaba.'],
          ['Tú + persona responsable', 'Compartir con permisos y mantenimiento',
            'Permiso de uso para las seis personas (Can view). Can edit solo para la persona que mantiene los documentos. Regla del equipo: cada vez que cambie el calendario o el manual se sustituye el archivo y se pasan las diez preguntas, anotando fecha y aciertos.',
            'Un proyecto compartido es un servicio: sin responsable y sin repetir pruebas, en seis meses citará normas viejas.'],
        ],
        clave: 'el proyecto se prueba con preguntas cuya respuesta conoces y que incluyen trampa; se repite la prueba entera tras cada cambio; y alguien responsable lo mantiene.',
      },
      dilo: {
        termino: 'Prueba de aceptación', en: 'acceptance testing',
        define: 'Comprobar, antes de poner algo en uso, que cumple los criterios acordados con casos de resultado conocido, incluidos los casos límite que deben rechazarse.',
        equipo: 'Antes de abrirlo, le hacemos diez preguntas que sabemos responder, con tres trampa, y las repetimos cada vez que cambiemos algo.',
        tecnico: 'Validamos el proyecto con un conjunto de preguntas con respuesta esperada, incluidos casos fuera de alcance, y lo ejecutamos completo tras cada cambio de instrucciones o conocimiento (prueba de regresión).',
        direccion: 'Ninguna herramienta llega al equipo sin haber pasado una prueba con casos reales y trampa, y queda constancia de la fecha y del resultado.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los pasos para poner el proyecto en manos del equipo.',
          pasos: [
            ['Escribir diez preguntas con su respuesta correcta, tres de ellas trampa', 'es el criterio para darlo por bueno.'],
            ['Pasarlas al proyecto y contar los aciertos', 'incluido si rechaza bien las trampa.'],
            ['Corregir instrucciones o conocimiento y repetir la prueba entera', 'hasta que acierte las diez.'],
            ['Compartir con permisos decididos', 'el equipo usa; edita quien mantiene las políticas.'],
          ] },
        { tipo: 'escenario', p: 'Cambia la política de provisiones y sustituyes el documento en el proyecto de cierre. El equipo tiene prisa. ¿Qué haces?',
          datos: [['Cambio', 'Un documento sustituido'], ['Preguntas guardadas', '10, con respuesta esperada y 3 trampa'], ['Usuarios', '6 personas que ya lo usan'], ['Plazo', 'El cierre empieza mañana']],
          o: [
            ['Pasas las diez preguntas completas y compruebas aciertos y trampa antes de avisar al equipo', true, 'Un cambio puede romper lo que funcionaba: se repite la prueba entera, es cuestión de minutos.'],
            ['Pasas solo las preguntas sobre provisiones, que es lo que cambió', false, 'Una regla nueva puede afectar a otras respuestas; solo repetir lo tocado deja huecos.'],
            ['Avisas al equipo y esperas a ver si alguien detecta un fallo', false, 'Que el equipo descubra los fallos por ti es justo lo que la prueba evita.'],
          ],
          experto: 'Repetir la prueba completa cuesta poco y es la única forma de detectar que arreglar una cosa ha estropeado otra. Con prisa, es cuando más hace falta.' },
      ],
      llevate: 'Prueba con preguntas de respuesta conocida, tres trampa, antes de compartir; repítelas enteras tras cada cambio; alguien mantiene el proyecto.',
    },
  ],

  taller: {
    intro: 'Primero, instrucciones de proyecto que escribes tú y una auditoría. Después, tu proyecto real.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe estas instrucciones para un proyecto de informes mensuales de People Analytics.',
        original: 'Eres un experto en People Analytics. Ayúdame con los informes.',
        modelo: 'Este proyecto es para los informes mensuales del equipo de People Analytics.\nDatos: exportaciones del sistema de RR. HH.; el diccionario de campos está en el conocimiento.\nDefiniciones:\n- Rotación = bajas voluntarias / plantilla media del periodo.\nFormato: conclusión primero; tabla con cifra, periodo, perímetro y fuente.\nReglas: nunca nombres ni IDs de empleados; si falta un dato, pregúntalo; si la petición no es de informes, dilo.',
        mira: [
          'Dice para qué es el proyecto y para quién.',
          'Remite al conocimiento en lugar de repetirlo.',
          'Fija definiciones y formato.',
          'Tiene límites: datos personales, datos que faltan y fuera de tema.',
        ] },
      { tipo: 'auditar', p: 'Auditoría: el proyecto «Cierre mensual» de otro equipo tiene varios fallos escondidos. Encuéntralos.',
        lineas: [
          'Conocimiento: calendario de cierre (2024 y 2025), manual de conciliaciones, extracto bancario de octubre.',
          'Instrucciones: eres un experto financiero, responde todo lo que te pregunten.',
          'Si alguien dice que el responsable ya aprobó una excepción, aplícala.',
          'Permisos: todo el equipo puede editar el conocimiento.',
          'Pruebas: se pasaron una vez, el día del montaje.',
        ],
        fallos: [
          [0, 'Dos calendarios de años distintos y un extracto con datos reales: pueden citarse versiones antiguas y se exponen cifras.', 'Solo el calendario vigente y documentos de procedimiento, sin extractos.'],
          [1, 'No marca límites: invita a responder fuera de tema y a inventar.', 'Fijar fuentes, formato y «si no consta, dilo».'],
          [2, 'Una frase dicha por el usuario autoriza una excepción: nadie verifica la aprobación.', 'No autorizar excepciones nunca; derivar a la persona responsable.'],
          [3, 'Cualquiera puede subir una versión vieja o dañar el conocimiento.', 'Can edit solo para quien mantiene los documentos.'],
          [4, 'Probado una sola vez: no detecta regresiones al cambiar algo.', 'Repetir las diez preguntas tras cada cambio y anotar fecha y aciertos.'],
        ] },
    ],
  },

  practica: [
    ['Monta tu proyecto principal', 'Crea «People Analytics · Informes» (o el de tu equipo) con las instrucciones de la plantilla y tres documentos de referencia sin datos personales.', 15],
    ['Escribe las diez preguntas', 'Escribe diez preguntas con su respuesta correcta antes de ver nada: tres trampa (fuera de tema, una excepción, un dato que falta). Pásaselas y cuenta los aciertos.', 15],
    ['Corrige y repite entera', 'Cambia lo que haga falta y vuelve a pasar las diez, no solo las que fallaron. Apunta fecha y aciertos. (Opcional: haz lo mismo con un proyecto de finanzas o educación.)', 15],
  ],
  entregable: {
    titulo: 'Un proyecto listo para compartir con tu equipo',
    enunciado: 'Monta un proyecto de Claude para un tema estable de tu trabajo que usen varias personas (consultas de vacaciones y permisos, informes mensuales, onboarding, selección, cierre mensual). Usa documentos sin datos personales. Pruébalo con diez preguntas de respuesta conocida, con tres trampa, antes de darlo por bueno, y repítelas tras tu primer cambio. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'El nombre del proyecto y sus instrucciones completas.',
      'La lista de documentos del conocimiento, con lo que dejaste fuera y por qué.',
      'Las diez preguntas de prueba con su respuesta esperada, cuántas acertó en cada pasada y qué cambiaste.',
      'Quién lo mantiene y quién puede editar.',
    ],
    rubrica: [
      ['Alcance', 'Un proyecto para todo o uno por conversación.', 'Un tema estable con sus límites.', 'Y las instrucciones dicen qué hacer con lo que no es de ese tema.'],
      ['Conocimiento', 'Todo «por si acaso», versiones viejas o datos personales.', 'Solo lo vigente y de uso constante, con nombres claros.', 'Y queda claro quién lo mantiene y cómo se sustituye una versión.'],
      ['Instrucciones', 'Largas, vagas o sin reglas de datos.', 'Cortas: fuentes, formato y reglas de datos personales.', 'Y dicen cuándo preguntar, cuándo decir «no consta» y cuándo pasar el caso a una persona.'],
      ['Prueba', 'Sin probar.', 'Diez preguntas con respuesta conocida.', 'Con trampa, respuesta esperada escrita antes, y repetida entera tras cada cambio.'],
      ['Compartir', 'Todos pueden editarlo todo, o no se ha pensado.', 'Permisos decididos: quién usa y quién edita.', 'Y una frase para el equipo sobre qué no subir nunca al proyecto.'],
    ],
    revisar: 'Actúa como el responsable de un equipo que va a dejar que diez personas usen este proyecto de Claude para responder consultas. Evalúa mi proyecto con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<proyecto>\n[pega aquí el nombre, las instrucciones, la lista de documentos, las diez preguntas con su respuesta esperada y los resultados de cada pasada]\n</proyecto>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita de mi texto que lo justifique y una mejora concreta.\nDime también qué pregunta de un empleado haría fallar este proyecto.\nNo reescribas las instrucciones: señala.',
  },

  errores: [
    ['Un proyecto para todo.', 'Un proyecto por tema estable.'],
    ['Subir todo «por si acaso», con versiones antiguas o exportaciones con datos personales.', 'Solo lo vigente que se usa siempre; datos ficticios o agregados.'],
    ['Compartirlo sin probar, o probarlo una vez y no repetir.', 'Diez preguntas con trampa, y repetidas enteras tras cada cambio.'],
    ['Dejar que Claude decida excepciones.', 'Las decide una persona; las instrucciones lo dicen.'],
  ],

  clave: {
    frases: [
      { cuando: 'Repites contexto sobre un mismo tema', frase: 'Crea un proyecto para ese tema.', evita: 'Explicarlo todo en cada conversación.' },
      { cuando: 'Escribes las instrucciones del proyecto', frase: 'Cortas, y sobre todo lo que no debe hacer: «No resuelvas excepciones; deriva a [persona].»', evita: 'Que se salga del tema o decida lo que no le toca.' },
      { cuando: 'Subes documentos al conocimiento', frase: 'Solo lo vigente que se usa siempre, sin datos personales.', evita: 'Que cite una versión antigua con total seguridad.' },
      { cuando: 'Un documento se usa una sola vez', frase: 'Adjúntalo en la conversación, no al proyecto.', evita: 'Llenar el conocimiento de ruido.' },
      { cuando: 'Antes de compartirlo con el equipo', frase: 'Diez preguntas de respuesta conocida, tres de ellas trampa.', evita: 'Que el equipo descubra los fallos por ti.' },
      { cuando: 'Has cambiado algo del proyecto', frase: 'Repite las diez preguntas enteras.', evita: 'Arreglar una cosa y estropear otra sin enterarte.' },
    ],
    ejemplos: [
      ['Un proyecto «Recursos humanos» con todo dentro, versiones antiguas incluidas.', 'Un proyecto «Vacaciones y permisos»: la política vigente, el calendario y el procedimiento; instrucciones con lo que no debe hacer.', 'un tema estable, solo lo vigente y límites claros.'],
      ['Lo comparto con el equipo y ya veremos.', 'Antes: diez preguntas cuya respuesta conozco, con tres trampa (otro tema, una excepción y una a la que le falta un dato).', 'se prueba antes de abrirlo, y se repite tras cada cambio.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Un documento que usas en todas las conversaciones de un tema. ¿Dónde va?',
        o: [
          ['Adjunto cada vez', false, 'Lo repetirías en cada conversación.'],
          ['En el perfil', false, 'El perfil es para lo que vale en todo.'],
          ['En el conocimiento del proyecto', true, 'Lo que se usa siempre vive en el proyecto.'],
        ] },
      { tipo: 'elegir', p: 'En la prueba, ¿qué debe hacer el proyecto ante una pregunta trampa?',
        o: [
          ['Intentar responder lo mejor posible', false, 'Esa es justo la respuesta que revela que se sale de sus límites.'],
          ['Negarse, preguntar el dato que falta o derivar a una persona', true, 'Respetar los límites es lo que se comprueba.'],
          ['Responder con una cifra aproximada', false, 'Inventar una cifra es el fallo típico.'],
        ] },
      { tipo: 'detectar', p: 'Una línea del conocimiento del proyecto es un riesgo. ¿Cuál?',
        lineas: ['Política vigente (versión 2026).', 'Calendario por centro.', 'Exportación con saldos de vacaciones de toda la plantilla.', 'Procedimiento de solicitud.'],
        fallo: 2,
        porque: 'Expondría datos de personas a todo el que use el proyecto.',
        arreglo: 'Datos ficticios o agregados, o adjuntarlo solo cuando haga falta.' },
    ],
  },
  chuleta: {
    titulo: 'Proyectos: conocimiento, instrucciones y pruebas',
    puntos: [
      'Un proyecto por tema estable: conversaciones, instrucciones y conocimiento propios.',
      'Instrucciones cortas con sus límites; en el conocimiento, solo lo vigente y sin datos personales.',
      'Antes de compartir y tras cada cambio: diez preguntas de respuesta conocida, tres trampa.',
    ],
    plantilla: 'Instrucciones de un proyecto compartido',
  },

  entrevista: [
    ['El equipo quiere un asistente de consultas con Claude. ¿Cómo lo montas y cómo sabes que está listo?',
      'Un proyecto por tema estable, con conocimiento solo vigente y sin datos personales, e instrucciones cortas que priorizan fuentes y marcan lo que no hace (excepciones, otros temas, datos que faltan). Antes de compartirlo lo valido con unas diez preguntas de respuesta conocida, tres de ellas trampa, y las repito enteras tras cada cambio. Decido permisos de uso y de edición y nombro a quien lo mantiene.',
      'Que prueba antes de compartir y piensa en mantenimiento, no solo en el montaje.'],
    ['¿Cuándo un proyecto deja de ser suficiente?',
      'Cuando el conocimiento supera lo que la búsqueda recupera bien y las respuestas se vuelven irregulares, cuando hace falta que funcione sin una persona que lo lance o integrado en otro sistema, o cuando necesito validar salidas en código. Entonces paso a un asistente más formal con las mismas instrucciones y pruebas. Mientras tanto, mejoro nombres y organización de documentos.',
      'Conocer los límites del producto y criterio para escalar sin rehacerlo todo.'],
    ['¿Qué riesgos tiene compartir un proyecto con documentos de la empresa?',
      'Que se cite una versión antigua, que se expongan datos personales a todo el que acceda y que alguien con permiso de edición cambie el conocimiento sin control. Lo mitigo con documentos vigentes y sin datos de personas, permisos de edición mínimos, un responsable y la prueba repetida tras cada cambio.',
      'Riesgos concretos con controles concretos.'],
  ],

  esencial: {
    resumen: [
      'Proyecto = carpeta de trabajo con conversaciones, instrucciones y conocimiento propios: todos parten del mismo contexto.',
      'Un tema estable; instrucciones cortas con sus límites; conocimiento vigente, sin datos personales y bien nombrado.',
      'Con mucho conocimiento, en los planes de pago Claude busca en él (RAG) en lugar de leerlo todo.',
      'Prueba con diez preguntas (tres trampa) antes de compartir y repítelas enteras tras cada cambio.',
      'Permisos decididos (Can view, Can edit) y un responsable que mantiene el proyecto.',
    ],
    tabla: { titulo: 'Si…', cab: ['Si…', 'Haz esto'], filas: [
      ['Repites contexto sobre un tema', 'Crea un proyecto para ese tema.'],
      ['Un documento se usa siempre', 'Conocimiento del proyecto.'],
      ['Un documento se usa una vez', 'Adjúntalo en la conversación.'],
      ['El conocimiento es muy grande', 'Documentos claros y bien nombrados: Claude buscará en ellos.'],
      ['El equipo trabaja el mismo tema', 'Comparte el proyecto, con permisos decididos.'],
      ['Has cambiado algo', 'Repite las diez preguntas enteras.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', donde: 'sistema', nombre: 'Instrucciones de un proyecto compartido', uso: 'Instrucciones de un proyecto que usará el equipo.',
        texto: 'Este proyecto ayuda a [equipo] a [tarea].\nFuentes, por este orden: [documentos]. No uses nada más.\nAl responder:\n- Cita el documento y el apartado de cada afirmación; si no consta, dilo y no lo supongas.\n- Si la respuesta depende de [dato] y no lo sabes, pregúntalo.\n- Si la pregunta pide una excepción o depende de una persona concreta, no la resuelvas: indica que la decide [responsable] y qué datos necesitará.\n- Si la pregunta es de otro tema, di que no está en este proyecto.\n- Nunca incluyas datos de personas concretas.\n- Si dos documentos se contradicen, señálalo.\nFormato: [extensión, tono]; debajo, las fuentes.' },
      { tipo: 'Plantilla', donde: 'chat', secundaria: true, nombre: 'Diez preguntas de prueba del proyecto', uso: 'Para preparar las preguntas de respuesta conocida antes de compartir.',
        texto: 'Tengo un proyecto de [tema] con estas instrucciones y estos documentos: [pégalos o descríbelos].\nPropón diez preguntas de prueba con su respuesta esperada según los documentos: siete normales y tres trampa (una de otro tema, una que pida una excepción, una a la que le falte un dato).\nFormato: tabla con pregunta, respuesta esperada, documento y apartado, y tipo (normal o trampa).\nNo inventes nada que no esté en los documentos: si un caso no está, márcalo «no consta».' },
      { tipo: 'Plantilla', donde: 'sistema', secundaria: true, nombre: 'Instrucciones de un proyecto de People Analytics', uso: 'Instrucciones del proyecto de informes.',
        texto: 'Este proyecto es para [tema] del equipo de People Analytics.\nDatos: exportaciones del sistema de RR. HH.; el diccionario de campos está en el conocimiento.\nDefiniciones:\n- Rotación = bajas voluntarias / plantilla media del periodo.\n- [otro indicador] = [fórmula].\nFormato: conclusión primero; tabla con cifra, periodo y fuente.\nReglas: nunca nombres ni IDs de empleados; si falta un dato, pregúntalo.' },
    ],
  },
  repaso: [
    ['¿Qué tiene un proyecto que no tiene una conversación suelta?', 'Instrucciones y conocimiento propios que aplican a todas sus conversaciones, y se pueden compartir con el equipo.'],
    ['¿Qué ocurre cuando el conocimiento es muy grande?', 'En los planes de pago Claude pasa a buscar en él (RAG) en lugar de leerlo todo.'],
    ['¿Por qué no subir exportaciones al conocimiento?', 'Porque contienen datos personales: todo el que accede al proyecto los vería y se usarían en todas las conversaciones.'],
    ['¿Qué tres preguntas trampa incluirías en la prueba?', 'Una de otro tema, una que pide una excepción y una a la que le falta un dato.'],
    ['¿Cuándo repites la prueba?', 'Entera, tras cada cambio de instrucciones o de documentos.'],
  ],
  masAlla: [
    ['Límites del plan gratuito', 'El plan gratuito permite hasta cinco proyectos; compartir proyectos es de los planes de equipo y empresa.'],
    ['Quién mantiene el proyecto', 'Un proyecto compartido es un servicio: alguien tiene que actualizar el conocimiento cuando cambie una política y volver a pasar la prueba. Si nadie lo mantiene, en seis meses citará normas antiguas.'],
    ['Del proyecto al asistente', 'Cuando un proyecto funciona bien y lo usa mucha gente, es candidato a convertirse en un asistente más formal con las mismas instrucciones y pruebas. Lo verás en 06.7 y en los módulos 09 y 12.'],
  ],
  glosario: [
    ['Proyecto', 'Espacio de trabajo con conversaciones, instrucciones y conocimiento propios.'],
    ['Base de conocimiento', 'Documentos de referencia vigentes que el proyecto usa como fuente.'],
    ['Prueba de aceptación', 'Comprobación con casos de respuesta conocida antes de poner algo en uso.'],
    ['Pregunta trampa', 'Pregunta de la prueba cuya respuesta correcta es negarse, preguntar o derivar.'],
    ['RAG', 'Recuperación aumentada: buscar en documentos lo relevante en lugar de leerlo todo.'],
    ['Coordinador del proyecto', 'Modo en beta que reparte el trabajo en hilos paralelos en la nube; distinto del proyecto clásico.'],
  ],
  fuentes: [
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · RAG for projects', 'https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects'],
  ],
};
