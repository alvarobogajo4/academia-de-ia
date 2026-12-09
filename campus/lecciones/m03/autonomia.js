// Tema 03.10 · Más autonomía: Cowork, Claude in Chrome y Claude en Office — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Nivel de USO (el diseño de agentes está en 06.7). Casos: People Analytics (RR. HH.), finanzas, mercados y educación.
// Fuentes verificadas el 2026-12-09 (Claude Help Center y claude.com):
// - Use Claude Cowork safely: modo agéntico que trabaja con tus archivos, navegador y apps; las sesiones se ejecutan en la nube y llegan a
//   tu ordenador solo mediante la app de escritorio, solo a las carpetas conectadas y solo con la app abierta; escritorio en Pro, Max, Ultra,
//   Team y Enterprise (Enterprise web y móvil: lo activa un propietario); modos «Manually approve», «Automatically approve» (revisa cada acción
//   y bloquea las inseguras) y «Skip all approvals» (nada vigila); riesgos: inyección de instrucciones, herramientas de escritura, uso del
//   ordenador sin sandbox; entornos temporales que caducan a los 30 días; carpeta de trabajo dedicada y copias de seguridad.
// - Use Claude in Chrome safely: Claude actúa en webs por ti, con capturas de pantalla de las pestañas; clasificadores contra inyección; no
//   ve contraseñas ni tarjetas detectadas (la detección no es completa); extensión en beta en todos los planes de pago; panel lateral
//   «Automatically approve» por defecto o «Manually approve»; no usar para cuentas financieras, documentos legales, información médica,
//   cuentas de trabajo con datos sensibles ni páginas con datos personales de terceros; perfil de navegador aparte; pide permiso antes de
//   entrar en sitios financieros; prohibido operar en bolsa; en Team y Enterprise, listas de sitios permitidos y bloqueados. La
//   responsabilidad de lo que hace es tuya.
// - Schedule recurring tasks in Claude Cowork: menú «Scheduled» (Programadas) > New task; «Create with Claude» o «Set up manually» (nombre,
//   prompt, modo de aprobación, frecuencia por horas, diaria, semanal, laborables o manual, modelo y carpeta); cada ejecución es una sesión de
//   Cowork; por defecto en la nube (sigue con el ordenador dormido); con carpeta local exige ordenador despierto y la app abierta; si una
//   herramienta está en «Always ask» la tarea puede esperar o terminar sin ella; todos los planes de pago.
// - Collaborate with Claude across Excel, PowerPoint, Word and Outlook (claude.com): Excel, PowerPoint y Word disponibles en Mac y
//   Windows con plan de pago; Outlook en beta pública con plan de pago; instalación desde Microsoft AppSource y despliegue por el
//   administrador desde el centro de administración de Microsoft; «nothing goes out until you click send»; Claude mantiene el contexto entre
//   apps con los archivos abiertos.
window.LECCIONES_V5['03-10'] = {
  id: '03-10', modulo: '03', orden: 10, formato: 7,
  titulo: 'Más autonomía: Cowork, Claude in Chrome y Claude en Office',
  subtitulo: 'Cuando Claude deja de contestar y empieza a hacer: tareas de varios pasos, navegar por webs y trabajar dentro de Excel, Word, PowerPoint y Outlook, con la vigilancia que pide cada uno',
  minutos: 42, minPractica: 45, dominios: ['D1', 'D4'],
  aprender: [
    ['La escalera de la autonomía', 'Cuatro peldaños, de contestar a actuar por ti, y por qué cada peldaño pide más vigilancia.'],
    ['Usar Cowork, Chrome y Office', 'Qué es cada uno, dónde se activa y qué hacer en el primer día, incluidas las tareas programadas.'],
    ['Delegar con supervisión', 'Las reglas de Anthropic y un caso de principio a fin: el dossier mensual de un comité.'],
  ],

  apertura: {
    encargo: [
      'Cada mes, el comité de personas de tu empresa recibe un dossier: cifras de plantilla y rotación, tres gráficos, un resumen de una página y los puntos para decidir. Te lleva una mañana entera: abrir exportaciones del sistema de RR. HH., limpiar, calcular, montar el Excel, escribir el resumen y pasarlo a una presentación.',
      'Hasta ahora usabas Claude para <em>contestar</em>. Tu responsable pregunta si puede hacer el dossier él solo: abrir las carpetas, crear los archivos y dejarlo listo. Se puede, con herramientas que existen. Pero un Claude que <em>hace</em> cosas necesita reglas distintas de uno que solo responde: qué carpetas ve, qué aprueba una persona y qué no se le deja tocar nunca.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Para el dossier mensual con cifras agregadas de RR. HH., ¿qué nivel de autonomía eliges para empezar?',
        o: [
          ['Que un agente navegue con tu cuenta del sistema de RR. HH., descargue todo y envíe el dossier a los miembros del comité', false, 'Mezcla navegador con datos sensibles y envío sin revisión: el peldaño más alto sin ninguna supervisión. Sesión 3.'],
          ['Una tarea de varios pasos sobre una carpeta de trabajo con las exportaciones ya descargadas, con aprobación manual y revisión tuya antes de enviar nada', true, 'Autonomía suficiente para ahorrar la mañana, con carpeta mínima y una persona al final. Sesión 3.'],
          ['Seguir en el chat, pegando datos y copiando las respuestas a mano', false, 'Es seguro, pero no ahorra el trabajo de montar archivos. El peldaño más pequeño que resuelve la tarea es otro. Sesión 1.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 10,
      recuerda: { h: 'escalon',
        p: 'Para una tarea sencilla tienes un modelo pequeño y otro muy potente. Según 01.4, ¿cuál eliges?',
        r: 'El más pequeño que la resuelva bien, comprobado con una muestra: menos coste y menos riesgo. Lo mismo vale para la autonomía.' },
      titulo: 'La escalera de la autonomía',
      pregunta: '¿Qué significa que Claude «haga cosas» y por qué pide más vigilancia?',
      problema: 'Antes de dejar a Claude montar el dossier del comité, necesitas entender en qué se diferencia de lo que hacías hasta ahora y qué cambia en el riesgo.',
      idea: [
        'Piensa en un becario. Al principio le preguntas cosas y te contesta (nada que vigilar, solo lo que dice). Luego le pides que te prepare un documento (tienes que revisar el resultado). Después le encargas una tarea con varios pasos y entra solo en carpetas y programas. Por último, le das tu portátil para que entre en webs y haga clics en tu nombre. Cada paso le da más margen; y en cada paso, un error o un engaño cuesta más. Eso es la <strong>autonomía</strong> de un agente: cuánto hace por su cuenta, sin que tú apruebes cada paso.',
        'En Claude hay cuatro peldaños. <strong>1. Contestar</strong>: el chat de siempre. <strong>2. Crear archivos</strong>: Claude produce un Excel, un Word o una presentación que tú descargas (tema 03.4). <strong>3. Tareas de varios pasos</strong>: <strong>Cowork</strong> planifica, trabaja con archivos de tus carpetas y encadena acciones. <strong>4. Navegar y actuar</strong>: <strong>Claude in Chrome</strong> entra en páginas web, lee y pulsa. A un lado de la escalera, <strong>Claude en Office</strong> trabaja dentro de Excel, Word, PowerPoint y Outlook, con tus archivos delante. Y el riesgo clave es la <strong>inyección de instrucciones</strong> (<em>prompt injection</em>): un texto escondido en una web, un correo o un documento que intenta darle órdenes a Claude. Lo viste en 04.1: lo que no has escrito tú es dato, no orden.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'La escalera de la autonomía en Claude', items: [
        ['1 · Contestar', 'Chat. Tú lees y decides. Riesgo: una respuesta equivocada.'],
        ['2 · Crear archivos', 'Claude genera el documento; tú lo revisas y lo usas. Riesgo: un archivo con errores.'],
        ['3 · Varios pasos', 'Cowork trabaja en carpetas que le conectas. Riesgo: cambiar o borrar archivos, y órdenes escondidas en documentos.'],
        ['4 · Navegar y actuar', 'Chrome lee y pulsa en webs. Riesgo: órdenes escondidas en páginas y acciones en tus cuentas.'],
      ] },
      porDentro: [
        'La regla de Anthropic para todo este tema es una sola idea: <strong>ajusta la supervisión a lo que está en juego</strong>. Si el error es barato y reversible (resumir una web pública), puedes dejar a Claude trabajar solo. Si afecta a dinero, datos de personas o a terceros, una persona aprueba cada paso, o directamente no se usa.',
        'La inyección de instrucciones es peor cuando Claude puede a la vez <strong>leer contenido que no controlas</strong> y <strong>actuar</strong> (escribir, enviar, borrar). Por eso la autonomía no es solo comodidad: es una decisión de seguridad. Anthropic añade clasificadores y entrenamiento para resistir estos ataques, pero lo reconoce: el riesgo no es cero, y lo que haga Claude en tu nombre sigue siendo responsabilidad tuya.',
      ],
      dilo: {
        termino: 'Autonomía del agente', en: 'agent autonomy',
        define: 'Grado en que un agente encadena acciones por su cuenta, sin aprobación humana en cada paso; a más autonomía, más acceso, más alcance de un error y más supervisión necesaria.',
        equipo: 'Claude ya no solo contesta: puede preparar archivos y trabajar en carpetas. Cuanto más hace solo, más revisamos nosotros.',
        tecnico: 'Escalera de autonomía: chat, generación de archivos, agente con herramientas locales (Cowork), agente de navegador (Chrome); riesgo creciente de inyección y de efectos laterales.',
        direccion: 'Podemos automatizar tareas completas, pero elegimos el nivel de autonomía según el riesgo y dejamos a una persona decidiendo lo importante.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿En qué peldaño de la escalera está cada tarea?',
          cajas: ['Contestar o crear archivo', 'Varios pasos o navegar'],
          items: [
            ['Explicar qué es la rotación voluntaria con un ejemplo', 0, 'Una respuesta en el chat: peldaño 1.'],
            ['Abrir tres exportaciones de una carpeta, cruzarlas y dejar un Excel y un resumen', 1, 'Varios pasos sobre archivos: Cowork.'],
            ['Redactar el borrador de un correo para un candidato', 0, 'Texto que tú revisas: peldaño 1 o 2.'],
            ['Entrar en la web de un proveedor, rellenar un formulario y descargar un informe', 1, 'Navegar y actuar: Chrome.'],
          ] },
        { tipo: 'elegir', p: '¿Por qué un texto escondido en una página web puede ser peligroso para un agente que navega?',
          o: [
            ['Porque puede darle órdenes que el agente confunda con las tuyas', true, 'Es la inyección de instrucciones: el agente lee la página y podría obedecerla.'],
            ['Porque la página puede estropear el navegador', false, 'No es ese el riesgo: es de instrucciones, no de virus del navegador.'],
            ['Porque ralentiza la tarea', false, 'No es un tema de velocidad.'],
          ] },
      ],
      llevate: 'Cuatro peldaños: contestar, crear archivos, varios pasos (Cowork) y navegar y actuar (Chrome). Más autonomía, más vigilancia: el riesgo es la inyección de instrucciones y los efectos de lo que hace.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 12,
      titulo: 'Cowork, Chrome y Office: qué son y dónde se activan',
      pregunta: '¿Cómo se empieza con cada uno y qué se programa?',
      problema: 'Quieres probar el dossier del comité con herramientas reales: Cowork para montarlo desde una carpeta, el complemento de Excel para ajustarlo y, si procede, una tarea programada que lo deje preparado cada mes.',
      idea: [
        '<strong>Cowork</strong> es el modo agéntico de Claude: le describes un resultado («prepara el dossier de este mes con los archivos de la carpeta») y trabaja en varios pasos, con tus archivos, el navegador y las aplicaciones. Para que llegue a archivos de tu ordenador necesita la <strong>app de escritorio de Claude</strong> abierta y que le conectes una <strong>carpeta</strong>: solo ve las que conectes. Cada tarea elige un <strong>modo de aprobación</strong>: <strong>«Manually approve»</strong> (apruebas cada paso), <strong>«Automatically approve»</strong> (Claude revisa cada acción y bloquea las inseguras) y <strong>«Skip all approvals»</strong> (nadie vigila). Lo sensible, lo nuevo y lo difícil de deshacer va en manual. Las <strong>tareas programadas</strong> (menú lateral, «Programadas») guardan un prompt y lo ejecutan en la frecuencia que elijas: por horas, a diario, por semana, en laborables o a mano. Cada ejecución es su propia sesión de Cowork.',
        '<strong>Claude in Chrome</strong> es una extensión del navegador Chrome: Claude lee la página, pulsa y rellena formularios como lo harías tú. Se activa con la extensión y, desde Claude, en los conectores y herramientas (ver la captura). <strong>Claude en Office</strong> son los complementos de Microsoft 365 (<em>add-ins</em>: programas pequeños que se instalan dentro de otro programa). En Excel construye y actualiza modelos y análisis; en PowerPoint convierte el análisis en una presentación; en Word redacta documentos con la plantilla de tu equipo; y en Outlook (en beta) ordena la bandeja, prepara borradores y mira disponibilidad. Se instalan desde Microsoft AppSource y, en una empresa, los despliega el administrador. Nada se envía hasta que pulsas enviar.',
      ],
      capturas: [
        { id: 'claude-conectores', titulo: 'Conectores y Claude in Chrome', pie: 'Submenú de conectores en Claude.ai. La pantalla puede variar según tu plan.', marcas: [
          [86, 9, 'Interruptor de un conector: lo activas solo para la tarea que lo necesita.'],
          [5, 76, 'Claude in Chrome: aquí se activa la extensión que navega por ti. Úsala con perfil aparte y sin cuentas sensibles.'],
          [5, 93, 'Acceso a herramientas: decide qué herramientas de cada conector se permiten, se preguntan o se bloquean.'],
        ] },
        { id: 'claude-menu-lateral', titulo: 'Menú lateral: tareas programadas', pie: 'Menú lateral de Claude.ai. La pantalla puede variar según tu plan.', marcas: [
          [5, 77, 'Programadas: tareas que Claude ejecuta solo con la frecuencia que elijas. Revisa de vez en cuando sus resultados.'],
          [5, 43, 'Proyectos: las instrucciones y el conocimiento que una tarea puede reutilizar (tema 03.2).'],
        ] },
      ],
      visual: { tipo: 'tabla', titulo: 'Qué hace cada uno y cuándo', ancho: 700, cab: ['Pieza', 'Qué hace', 'Dónde / planes'], filas: [
        ['Cowork', 'Tareas de varios pasos con tus archivos y apps', 'App de escritorio; planes de pago (Enterprise: lo activa un propietario en web y móvil)'],
        ['Claude in Chrome', 'Lee, pulsa y rellena en webs', 'Extensión de Chrome en beta; planes de pago'],
        ['Excel, PowerPoint, Word', 'Modelos, presentaciones y documentos dentro de cada programa', 'Mac y Windows; plan de pago; desde AppSource'],
        ['Outlook', 'Ordena la bandeja y prepara borradores', 'Beta pública; plan de pago'],
      ] },
      porDentro: [
        'Dos matices que un profesional debe conocer. Primero, las sesiones de Cowork se ejecutan en la nube, en entornos temporales, y llegan a tu ordenador solo a través de la app de escritorio y de las carpetas conectadas. Pero cuando usa el ordenador directamente (<em>computer use</em>: Claude mueve el ratón y teclea) no está limitado a esas carpetas y no hay un entorno aislado. Segundo, las tareas programadas van por defecto a la nube y siguen aunque el ordenador esté dormido; si les pones una carpeta local, necesitan el ordenador encendido y la app abierta. Y si una herramienta está en «Always ask», la tarea puede quedarse esperando tu respuesta o terminar sin ella.',
        'Los nombres y los planes cambian a menudo. Esta lección refleja lo que dice el Centro de ayuda de Claude el 2026-12-09; contrástalo antes de proponer nada. En tu empresa, además, es el administrador quien decide si Cowork, la extensión de Chrome y los complementos están disponibles.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Tu primer día con Cowork: el dossier del comité con datos agregados',
        situacion: 'Carpeta «Dossier_comite» con tres exportaciones agregadas (ficticias) del sistema de RR. HH.: plantilla, altas y bajas, y absentismo. Plan con Cowork activado.',
        decisiones: [
          ['¿Qué carpeta conecto?', 'Solo una carpeta de trabajo nueva con copias de los datos, nunca la carpeta personal ni la del sistema original. Así, si algo sale mal, el original sigue intacto.'],
          ['¿Qué modo de aprobación?', '«Manually approve»: es tu primera vez con esta tarea y hay datos de empresa. Cuando conozcas el patrón, valorarás «Automatically approve» solo para pasos repetidos y seguros.'],
          ['¿Qué datos entran?', 'Solo agregados por unidad, sin nombres ni identificadores de personas. Si la tarea pide datos individuales, no se hace en Cowork sin autorización y consulta al DPD.'],
          ['¿Qué pides primero?', 'Un plan, no la ejecución: que Claude diga qué va a hacer paso a paso. Lo revisas y solo entonces le dejas empezar.'],
        ],
        resultado: { donde: 'Cowork · tarea nueva', nombre: 'Encargo del dossier mensual (primera vez)',
          texto: 'Eres mi asistente de People Analytics. Prepara el dossier mensual del comité con los archivos de la carpeta conectada (solo esa).\n\nTERMINADO CUANDO existan: (1) dossier.xlsx con una hoja por indicador y las fórmulas visibles, (2) resumen.docx de una página, (3) tres gráficos en la hoja «Gráficos».\n\nNO TOQUES: nada fuera de esta carpeta, y no borres ni sobrescribas ningún archivo original; guarda siempre con un nombre nuevo.\nNO ENVÍES nada a nadie.\n\nANTES DE EMPEZAR, dime tu plan en pasos y espera mi OK.\nAL FINAL, dime: qué cifras calculaste, con qué fórmula, qué dudas tuviste y qué comprobaciones hiciste.' },
        clave: 'carpeta mínima con copias, modo manual la primera vez, datos agregados, plan antes de actuar y un «terminado cuando» con lo que no se toca.' },
      dilo: {
        termino: 'Modo de aprobación', en: 'approval mode',
        define: 'Ajuste de una tarea de Cowork que decide si cada acción la aprueba una persona (manual), la revisa Claude y bloquea las inseguras (automático) o nadie la comprueba (saltar aprobaciones).',
        equipo: 'La primera vez lo dejamos en manual, para ver qué hace Claude paso a paso, y solo después valoramos automatizar.',
        tecnico: 'Permission modes por tarea («Manually approve», «Automatically approve», «Skip all approvals») con alcance de carpeta conectada y permisos por herramienta de conector.',
        direccion: 'Decidimos tarea a tarea cuánto control humano exigimos; lo sensible va con aprobación paso a paso.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Vas a programar el dossier para que se prepare solo cada primer lunes de mes. ¿Qué compruebas antes?',
          o: [
            ['Que el modo de aprobación, la carpeta y las herramientas permitidas son los que quieres, y que revisarás sus resultados', true, 'Una tarea programada actúa sin que mires: el ajuste y la revisión periódica son lo que la hace segura.'],
            ['Nada: una tarea programada es siempre segura porque la creaste tú', false, 'Si una herramienta pide aprobación, puede quedarse esperando o terminar sin ella, y los errores pasan desapercibidos.'],
            ['Que el ordenador esté apagado para que no interfiera', false, 'Por defecto se ejecuta en la nube; con carpeta local necesita el ordenador encendido y la app abierta.'],
          ] },
        { tipo: 'detectar', p: '¿Qué línea de esta primera tarea de Cowork es un riesgo?',
          lineas: [
            'Carpeta conectada: «Dossier_comite» con copias de las exportaciones agregadas.',
            'Modo: «Skip all approvals» porque es la primera vez y no quieres interrupciones.',
            'Instrucción: guardar siempre con un nombre nuevo, sin tocar los originales.',
            'Al final, un resumen de qué hizo y qué comprobó.',
          ],
          fallo: 1, porque: 'Con «Skip all approvals» nada comprueba lo que Claude hace, y es justo la primera vez, cuando no sabes cómo se comporta.', arreglo: '«Manually approve» la primera vez; automático solo más adelante, para pasos repetidos y seguros.' },
      ],
      llevate: 'Cowork: app de escritorio, carpetas conectadas y modo de aprobación. Chrome: extensión, perfil aparte. Office: complementos desde AppSource. Programadas: ejecutan solas; revísalas.',
    },
    {
      id: 's3', corto: 'Profesional', minutos: 14,
      recuerda: { h: 'terminado',
        p: 'Vas a delegar una tarea larga a Claude. Según 01.0, ¿qué debe llevar el encargo?',
        r: 'Terminado cuando…, qué no tocar, un plan antes de actuar y un informe final: cuanto menos estés en el bucle, más debe llevar el encargo.' },
      titulo: 'Delegar una tarea de varios pasos con supervisión',
      pregunta: '¿Qué reglas aplica un profesional y cómo se delega bien?',
      problema: 'Ya sabes qué hace cada herramienta. Ahora toca decidir en serio: qué se delega del dossier, qué se queda en tus manos y cómo supervisas lo que Claude hace.',
      idea: [
        'Anthropic da reglas claras. En <strong>Claude in Chrome</strong>: no lo uses para gestionar cuentas financieras o inversiones, documentos legales o contratos, información médica, cuentas de trabajo con datos sensibles ni páginas con datos personales de terceros; usa un <strong>perfil de navegador aparte</strong>, sin acceso a banca, sanidad ni administración; empieza con sitios de confianza y tareas sencillas; y recuerda que lo que haga en tu nombre (mensajes, compras, cambios) es responsabilidad tuya. En <strong>Cowork</strong>: carpeta de trabajo dedicada y copias de seguridad, «Manually approve» para lo sensible, nuevo o irreversible, y vigila que no acceda a archivos o webs inesperados. En ambos: <strong>ajusta la supervisión a lo que está en juego</strong>.',
        'Una buena delegación tiene siempre las mismas partes: el resultado que quieres y cuándo está terminado, el alcance (qué carpetas, qué herramientas), los límites (qué no toca ni envía), un plan que apruebas antes, y un informe final con lo que hizo y dudó. Tu papel es el del <strong>responsable de la decisión</strong>: Claude prepara, tú revisas las cifras y decides. En el dossier, Claude monta el Excel y el borrador; tú compruebas las cifras clave contra la fuente y envías al comité.',
      ],
      recorrido: {
        titulo: 'El dossier mensual del comité, de principio a fin',
        situacion: 'People Analytics ficticio con Claude Enterprise y Cowork activado por el administrador. Tres exportaciones agregadas (plantilla, altas y bajas, absentismo) sin datos individuales.',
        pasos: [
          ['Tú', 'Preparas el terreno',
            'Carpeta nueva «Dossier_2026-12» con copias de los tres archivos agregados. La conectas a Cowork. Modo: «Manually approve». Sin conectores ni acceso al navegador para esta tarea.',
            'Alcance mínimo: una carpeta nueva, con copias y sin datos individuales.'],
          ['Tú', 'Encargo profesional (prompt)',
            'ROL: eres analista de People Analytics.\nCONTEXTO: preparo el dossier mensual del comité de personas. Lo leen directores no técnicos. Los datos de la carpeta son agregados por unidad y mes (ficticios).\nTAREA: construye dossier.xlsx con una hoja por indicador (plantilla media, rotación voluntaria, absentismo) con las fórmulas visibles; una hoja «Gráficos» con tres gráficos; y resumen.docx de una página con lo que cambió respecto al mes anterior y tres puntos para decidir.\nTERMINADO CUANDO: los tres archivos existen, cada cifra del resumen está en el Excel y las fórmulas son comprobables.\nNO TOQUES: nada fuera de la carpeta; no sobrescribas los originales; no envíes nada a nadie; no hagas búsquedas en internet.\nANTES DE EMPEZAR: dime el plan en pasos y espera mi OK.\nAL FINAL: lista de cifras calculadas con su fórmula, dudas y comprobaciones; si un dato no cuadra, dilo en lugar de estimarlo.',
            'Rol, contexto, tarea, terminado cuando, límites, plan previo e informe final: las piezas de 02.1 más el criterio de terminado de 01.0.'],
          ['Claude', 'Propone el plan',
            '1. Leer los tres archivos y comprobar columnas y periodos.\n2. Calcular plantilla media, rotación voluntaria (bajas voluntarias del mes / plantilla media) y absentismo por unidad.\n3. Crear dossier.xlsx con fórmulas.\n4. Añadir gráficos.\n5. Redactar resumen.docx con cambios vs. mes anterior.\n6. Informe final con cifras y dudas.\nNota: en el archivo de bajas, «Logística» aparece como «Logistica» en dos filas; propongo unificarlas.',
            'Antes de actuar ya ha encontrado una inconsistencia en los datos: el plan sirve para eso.'],
          ['Tú', 'Revisas el plan y apruebas',
            'OK. Unifica «Logistica» y anótalo en el informe final. Pide aprobación antes de crear cada archivo.',
            'En modo manual, cada creación de archivo te la pide Claude y la ves antes de que ocurra.'],
          ['Claude', 'Ejecuta y entrega',
            'Creados dossier.xlsx (3 hojas + Gráficos) y resumen.docx. Informe: rotación voluntaria global 4,1 % (fórmula en Hoja2!E14); absentismo 3,2 % (+0,3 pp vs. noviembre). Duda: no hay periodo de noviembre para «Operaciones»; el cambio de esa unidad no se calcula.',
            'Un buen informe final dice lo que no se pudo hacer, no solo lo que salió.'],
          ['Tú', 'Compruebas lo que importa y decides',
            'Compruebas a mano 3 cifras del resumen contra la fuente (rotación global, absentismo y la unidad con mayor cambio), reabres una fórmula, corriges una frase y envías tú el dossier al comité desde tu correo.',
            'Delegas el montaje, no la responsabilidad: las cifras que van a una decisión las comprueba una persona.'],
        ],
        clave: 'carpeta mínima con copias, datos agregados, modo manual la primera vez, encargo con «terminado cuando» y límites, plan antes de actuar, informe final y verificación humana de las cifras clave antes de enviar.' },
      dilo: {
        termino: 'Delegación supervisada', en: 'supervised delegation',
        define: 'Encargar a un agente una tarea de varios pasos con un resultado definido, un alcance mínimo, un plan aprobado antes y una revisión humana del resultado antes de usarlo.',
        equipo: 'Claude monta el dossier y yo reviso las cifras clave y lo envío: él prepara, yo decido.',
        tecnico: 'Tarea de agente con alcance de carpeta mínimo, modo manual, criterio de terminado, plan previo, informe de ejecución y validación humana de salidas críticas.',
        direccion: 'Ahorramos una mañana al mes, y la responsabilidad del contenido sigue siendo de una persona identificada.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Una gestora quiere ahorrar tiempo con tres encargos a un agente.',
          datos: [
            ['Encargo 1', 'Resumir cada mañana 20 webs públicas de noticias de mercados'],
            ['Encargo 2', 'Entrar en la plataforma del bróker con la cuenta de la gestora y descargar las posiciones'],
            ['Encargo 3', 'Preparar el dossier del comité con datos de clientes de una carpeta local'],
            ['Plan', 'Enterprise, con Cowork y Claude in Chrome disponibles'],
          ],
          o: [
            ['Los tres en Chrome con la cuenta de la gestora, en modo automático', false, 'Mezcla navegador, una cuenta financiera y datos de clientes: justo lo que Anthropic desaconseja.'],
            ['Encargo 1 con Chrome (perfil aparte, sitios de confianza); encargo 2 por la vía oficial de datos del bróker, sin agente de navegador; encargo 3 en Cowork con carpeta mínima y modo manual', true, 'Cada encargo con el peldaño y la supervisión que pide lo que toca.'],
            ['No automatizar nada', false, 'Se pierde valor: los tres encargos se pueden hacer bien con los controles adecuados.'],
          ],
          experto: 'Decido por lo que queda a su alcance: webs públicas, autonomía; cuenta financiera, el agente no entra; datos de clientes, aprobación paso a paso.' },
        { tipo: 'auditar', p: 'Este encargo a Cowork tiene cuatro fallos.',
          lineas: [
            'Prepara el dossier del comité con lo que encuentres.',
            'Tienes acceso a toda mi carpeta Documentos.',
            'Modo: «Skip all approvals», para que no me interrumpa.',
            'Si te falta un dato, estímalo.',
            'Cuando acabes, envía el dossier al comité.',
          ],
          fallos: [
            [0, 'Sin resultado ni «terminado cuando»: no se puede comprobar si está bien hecho.', 'Definir los archivos esperados y qué debe cumplir cada cifra.'],
            [1, 'Alcance enorme: Claude puede ver o tocar mucho más de lo necesario.', 'Una carpeta de trabajo dedicada con copias de los datos.'],
            [3, 'Estimar datos que faltan produce cifras inventadas en un dossier para decidir.', 'Si falta un dato, decirlo en el informe y no estimarlo.'],
            [4, 'Enviar sin revisión humana: el efecto sobre terceros es irreversible.', 'No enviar nada; lo revisa y envía una persona.'],
          ] },
      ],
      llevate: 'Chrome nunca con cuentas financieras ni datos sensibles, y con perfil aparte. Cowork con carpeta mínima y modo manual si es sensible, nuevo o irreversible. El encargo lleva terminado cuando, límites y plan previo; las cifras clave las comprueba una persona.',
    },
  ],

  taller: {
    intro: 'Tres escenarios de distintos ámbitos, una auditoría de una configuración y un encargo que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Educación. Una profesora quiere que Claude revise 30 trabajos de alumnos (PDF) de una carpeta y deje una tabla con la nota orientativa de cada uno.',
        datos: [
          ['Datos', 'Trabajos con nombre y nota de alumnos (personales)'],
          ['Herramienta', 'Cowork con carpeta local'],
          ['Riesgo', 'Medio: datos de menores y una decisión sobre notas'],
          ['Plan', 'Educación, con política de datos del centro'],
        ],
        o: [
          ['Conectar la carpeta de Documentos entera y en modo «Skip all approvals»', false, 'Carpeta demasiado amplia, sin vigilancia y con datos personales.'],
          ['Carpeta de trabajo con copias, trabajos sin nombre (códigos), modo manual y revisión de cada nota por la profesora, que decide', true, 'Alcance mínimo, datos minimizados y decisión humana sobre las notas.'],
          ['No usarlo: con datos de alumnos nunca se puede', false, 'Con las condiciones del centro y datos minimizados sí puede ser útil, siempre que lo permita su política.'],
        ],
        experto: 'Minimizo los datos y dejo la decisión sobre la nota en la profesora: Claude orienta, no califica.' },
      { tipo: 'escenario', p: 'Escenario 2 · Finanzas. El controller quiere que el complemento de Excel actualice el modelo de previsión con los datos de cierre y cree la presentación para el consejo.',
        datos: [
          ['Herramienta', 'Claude en Excel y PowerPoint, con trabajo entre archivos activado'],
          ['Datos', 'Cifras de cierre confidenciales, aún no publicadas'],
          ['Revisión', 'El controller revisa antes del consejo'],
          ['Administración', 'Complementos desplegados por TI desde AppSource'],
        ],
        o: [
          ['Hacerlo, comprobando las fórmulas cambiadas y las cifras de la presentación contra el modelo antes del consejo', true, 'El uso encaja: archivos propios, desplegados por TI y con revisión humana de lo que va al consejo.'],
          ['No usarlo: en Excel Claude inventa fórmulas', false, 'Puede equivocarse, y por eso se revisa; no es motivo para descartar la herramienta.'],
          ['Pegar las cifras en Claude in Chrome para que genere la presentación en una web', false, 'Saca datos confidenciales a un navegador sin necesidad.'],
        ],
        experto: 'Para archivos propios, el complemento va dentro del programa: el control está en revisar los cambios antes de que el consejo vea nada.' },
      { tipo: 'escenario', p: 'Escenario 3 · Mercados. Un analista quiere una tarea programada que, cada mañana laborable, resuma las noticias de 15 empresas y deje el resumen en una carpeta.',
        datos: [
          ['Frecuencia', 'Laborables a las 7:30'],
          ['Fuentes', 'Webs públicas de noticias'],
          ['Salida', 'Un documento en una carpeta; no envía nada'],
          ['Riesgo', 'Bajo, con revisión antes de usarlo'],
        ],
        o: [
          ['Una tarea programada con prompt claro, sitios nombrados, sin datos sensibles ni envíos y con revisión periódica de sus resultados', true, 'Encaja con la guía de Anthropic: empezar simple, nombrar los sitios y revisar los resultados.'],
          ['Programarlo con acceso a su correo y a la cuenta del bróker para que lo envíe todo', false, 'Añade acciones con efectos y cuentas financieras sin necesidad.'],
          ['Lanzarlo a mano cada mañana porque lo programado es inseguro', false, 'Lo programado es válido con controles; lo inseguro es no revisarlo.'],
        ],
        experto: 'Programar un resumen de fuentes públicas que nadie envía es de riesgo bajo; lo que no programo es nada con efectos sobre dinero o terceros.' },
      { tipo: 'auditar', p: 'Auditoría · Plan de uso de Claude in Chrome para el área de RR. HH. Hay tres fallos.',
        lineas: [
          'Se usa en el navegador habitual de cada persona, con su sesión del sistema de RR. HH. abierta.',
          'Se permite descargar datos de empleados desde el sistema de RR. HH. con el agente.',
          'Se permite buscar tendencias del mercado laboral en webs públicas.',
          'Se aprueban las acciones nuevas una a una durante la primera semana.',
          'No se revisa qué sitios visita.',
        ],
        fallos: [
          [0, 'Un navegador con sesiones de trabajo abiertas expone cuentas con datos sensibles.', 'Perfil de navegador aparte, sin esas sesiones.'],
          [1, 'Datos personales de empleados en manos de un agente de navegador: es lo que Anthropic desaconseja.', 'Descargar los datos por la vía oficial del sistema, sin agente de navegador.'],
          [4, 'Sin revisar los sitios no se detecta un comportamiento raro ni una inyección.', 'Vigilar sitios y acciones y, en Team o Enterprise, listas de sitios permitidos y bloqueados.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora este encargo a Cowork.',
        original: 'Haz el informe mensual de absentismo con los datos que veas y mándalo a los jefes de equipo.',
        modelo: 'Eres analista de People Analytics. Prepara el informe mensual de absentismo con las exportaciones agregadas de la carpeta conectada (solo esa).\nTERMINADO CUANDO: existe informe.xlsx con una hoja por unidad y fórmulas visibles, y resumen.docx de una página con lo que cambió respecto al mes anterior.\nNO TOQUES: nada fuera de la carpeta; no sobrescribas los originales. NO ENVÍES nada a nadie.\nANTES DE EMPEZAR: dime el plan en pasos y espera mi OK.\nAL FINAL: cifras, fórmulas, dudas y comprobaciones; si un dato falta, dilo, no lo estimes.',
        mira: [
          'Resultado y cuándo está terminado.',
          'Alcance: qué carpeta y qué no se toca.',
          'Plan antes de actuar e informe final.',
          'Quién envía: una persona, no Claude.',
        ] },
    ],
  },

  practica: [
    ['Decide el peldaño de tres tareas de tu trabajo (sin gastar tokens)', 'Elige tres tareas repetidas de tu equipo y coloca cada una en la escalera: chat, archivo, varios pasos o navegar. Justifica por qué ese y no el más pequeño.', 15],
    ['Escribe el encargo de una tarea de varios pasos', 'Con la plantilla: resultado, terminado cuando, alcance, límites, plan previo e informe final. Elige carpeta, modo de aprobación y qué datos entran.', 20],
    ['Opcional: pruébalo con datos ficticios', 'Si tu plan lo permite, crea una carpeta con tres archivos ficticios, conéctala a Cowork en «Manually approve» y observa cada petición de aprobación.', 30],
  ],
  entregable: {
    titulo: 'Delegar una tarea de tu trabajo a un agente con supervisión',
    enunciado: 'Elige una tarea mensual o semanal de tu área (cualquier ámbito) y diseña cómo se la delegarías a Cowork, a un complemento de Office o a una tarea programada, con las reglas de seguridad que la hacen aceptable.',
    entrega: [
      'La tarea, el peldaño de autonomía elegido y por qué no uno más alto ni más bajo.',
      'El encargo completo (resultado, terminado cuando, alcance, límites, plan previo e informe final).',
      'Los controles: carpeta o datos que entran, modo de aprobación y qué se prohíbe.',
      'Cómo verificas el resultado antes de usarlo y qué decides tú.',
    ],
    rubrica: [
      ['Nivel de autonomía', 'El más alto «por comodidad».', 'El peldaño justificado según la tarea.', 'Y compara con la alternativa más pequeña y dice cuándo subiría.'],
      ['Encargo', 'Una frase sin criterio de terminado.', 'Resultado, terminado cuando, límites y plan previo.', 'Y informe final con dudas, y qué hacer si falta un dato.'],
      ['Controles', 'Todo permitido.', 'Carpeta mínima, modo de aprobación y datos acotados.', 'Y qué nunca se hace (cuentas financieras, envíos, datos sensibles) con su razón.'],
      ['Verificación', 'Se confía en el resultado.', 'Se comprueban las cifras clave contra la fuente.', 'Y define quién decide y quién envía.'],
    ],
    revisar: 'Actúa como responsable de seguridad de una empresa que revisa una delegación de tareas a un agente (Cowork, complemento de Office o tarea programada). Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<delegacion>\n[pega aquí la tarea, el peldaño, el encargo, los controles y la verificación]\n</delegacion>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿lo aprobarías para una primera prueba? ¿Con qué condiciones?\nNo rediseñes la delegación: señala.',
  },

  errores: [
    ['Conectar la carpeta personal entera a Cowork.', 'Una carpeta de trabajo dedicada con copias de los datos.'],
    ['«Skip all approvals» la primera vez para no tener interrupciones.', '«Manually approve» al principio; automático solo para pasos repetidos y seguros.'],
    ['Usar Claude in Chrome con cuentas financieras o de trabajo con datos sensibles.', 'Perfil de navegador aparte y la vía oficial de datos para lo sensible.'],
    ['Programar una tarea y no mirar nunca sus resultados.', 'Revisar de vez en cuando lo que hace y pausar o borrar lo que ya no uses.'],
  ],
  clave: {
    frases: [
      { cuando: 'Delegas una tarea larga a Cowork', frase: 'Terminado cuando…, no toques…, dime el plan y espera mi OK.', evita: '«Hazlo con lo que encuentres».' },
      { cuando: 'Conectas una carpeta', frase: 'Una carpeta de trabajo nueva, con copias.', evita: 'Conectar Documentos entera.' },
      { cuando: 'Piensas en el navegador con agente', frase: 'Perfil aparte y nada sensible.', evita: 'Usar tu navegador con la banca abierta.' },
      { cuando: 'Algo va a salir a otras personas', frase: 'Lo reviso y lo envío yo.', evita: 'Dejar que el agente envíe.' },
    ],
    ejemplos: [
      ['Haz el informe y mándalo a los jefes.', 'Prepara el informe con la carpeta conectada, dime el plan antes, no envíes nada y dame las dudas al final.', 'resultado definido, alcance acotado y una persona decide el envío.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Vas a usar Cowork con datos de empresa por primera vez. ¿Qué modo eliges?',
        o: [['Skip all approvals', false, 'Nadie comprueba las acciones: no para una primera vez.'], ['Automatically approve, siempre', false, 'Mejor empezar viendo qué hace.'], ['Manually approve', true, 'Es lo recomendado para lo sensible, nuevo o difícil de deshacer.']] },
      { tipo: 'detectar', p: '¿Qué línea es un riesgo en este uso de Claude in Chrome?',
        lineas: ['Perfil de navegador aparte, sin sesiones de trabajo.', 'Tarea: buscar precios de un servicio en webs públicas.', 'Tarea: descargar extractos de la banca online de la empresa.', 'Revisar las acciones nuevas antes de aprobarlas.'],
        fallo: 2, porque: 'Anthropic desaconseja usarlo con cuentas financieras: la inyección en una página puede acabar en acciones sobre dinero.', arreglo: 'Descargar los extractos por la vía oficial del banco, sin agente de navegador.' },
    ],
  },
  chuleta: {
    titulo: 'Más autonomía: Cowork, Chrome y Office',
    puntos: [
      'Escalera: contestar, crear archivos, varios pasos (Cowork), navegar y actuar (Chrome). Más autonomía, más vigilancia.',
      'Cowork: carpeta dedicada con copias y «Manually approve» si es sensible, nuevo o irreversible. Chrome: perfil aparte y nada financiero ni sensible.',
      'El encargo lleva terminado cuando, no toques, plan previo e informe final; lo importante lo comprueba y lo envía una persona.',
    ],
    plantilla: 'Encargo supervisado para una tarea de varios pasos',
  },
  entrevista: [
    ['Tu responsable quiere que un agente prepare el informe mensual y lo envíe. ¿Qué propones?',
     'Delegaría el montaje, no la decisión. Una carpeta de trabajo con copias y datos agregados, Cowork en modo manual la primera vez, un encargo con terminado cuando, límites y plan previo, y un informe final con dudas. Yo compruebo las cifras clave contra la fuente y yo envío el informe. Cuando el patrón sea estable, valoraría automatizar pasos repetidos y seguros.',
     'Que separes preparar de decidir y apliques la supervisión según el riesgo.'],
    ['¿Qué riesgos tiene un agente que navega por webs?',
     'La inyección de instrucciones desde contenido que no controlo y las acciones en mis cuentas. Anthropic lo desaconseja con cuentas financieras, documentos legales, información médica y cuentas de trabajo con datos sensibles. Uso un perfil aparte, sitios de confianza y tareas sencillas, reviso las acciones nuevas y descargo datos sensibles por la vía oficial.',
     'Que conozcas los riesgos concretos y los controles, no solo que «es peligroso».'],
    ['¿Cuándo usarías una tarea programada y cuándo no?',
     'Cuando es repetida, de riesgo bajo y con salida revisable: un resumen de fuentes públicas que queda en una carpeta. No con acciones sobre dinero, envíos a terceros o herramientas que piden aprobación, porque pueden quedarse esperando o terminar sin ellas. Reviso sus resultados y pauso o borro las que ya no uso.',
     'Criterio para separar lo automatizable de lo que necesita una persona.'],
  ],
  esencial: {
    resumen: [
      'La autonomía tiene cuatro peldaños: contestar, crear archivos, varios pasos (Cowork) y navegar y actuar (Chrome). A más autonomía, más supervisión.',
      'Cowork trabaja en carpetas que conectas desde la app de escritorio, con tres modos: manual, automático y saltar aprobaciones. La primera vez, manual.',
      'Claude in Chrome: extensión en beta; perfil aparte y nunca con cuentas financieras, legales, médicas ni de trabajo con datos sensibles.',
      'Claude en Excel, PowerPoint y Word (y Outlook en beta) trabaja dentro de tus archivos y nada se envía hasta que lo pulsas tú.',
      'Las tareas programadas ejecutan solas: acota el alcance, nombra los sitios y revisa sus resultados.',
    ],
    tabla: { titulo: 'Qué usar según la tarea', cab: ['Si necesitas…', 'Usa', 'Ojo con'], filas: [
      ['Preguntar o redactar', 'Chat', 'Verificar lo que importa'],
      ['Un Excel o un Word de una vez', 'Crear archivos en el chat', 'Revisar cifras y fórmulas'],
      ['Una tarea larga con archivos de una carpeta', 'Cowork', 'Carpeta mínima y modo manual si es sensible'],
      ['Trabajar dentro de tu Excel, Word, PowerPoint o Outlook', 'Complementos de Claude', 'Instalación y despliegue los decide TI'],
      ['Navegar y rellenar en webs públicas', 'Claude in Chrome', 'Perfil aparte; nunca cuentas financieras'],
      ['Una tarea repetida sin ti', 'Tarea programada', 'Revisar resultados; herramientas con aprobación'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Encargo supervisado para una tarea de varios pasos', uso: 'Para delegar a Cowork una tarea larga con resultado definido, límites, plan previo e informe final.',
        texto: 'ROL: eres [rol, p. ej. analista de People Analytics].\nCONTEXTO: [para qué se usa el resultado y quién lo lee]. Los datos de la carpeta son [agregados / ficticios / ...].\nTAREA: [qué debe producir, con nombres de archivo y formato].\nTERMINADO CUANDO: [qué debe existir y cumplir, p. ej. cada cifra del resumen está en el Excel].\nNO TOQUES: nada fuera de la carpeta conectada; no sobrescribas los originales (guarda con nombre nuevo); [otros límites].\nNO ENVÍES nada a nadie ni uses internet salvo [sitios permitidos].\nANTES DE EMPEZAR: dime el plan en pasos y espera mi OK.\nAL FINAL: cifras y fórmulas, dudas, comprobaciones; si un dato falta, dilo y no lo estimes.' },
      { tipo: 'Lista', secundaria: true, nombre: 'Antes de lanzar una tarea de Cowork o programada', uso: 'Para comprobar el alcance y la supervisión antes de dar a Claude autonomía.',
        texto: 'Carpeta: [una carpeta de trabajo con copias, no la personal]\nDatos: [agregados / sin datos de personas / autorizados]\nModo de aprobación: [manual si es sensible, nuevo o irreversible]\nConectores y herramientas: [solo los necesarios; escritura bloqueada o con aprobación]\nInternet: [sitios nombrados o ninguno]\nSalida: [archivos nuevos; nada se envía sin mí]\nProgramada: [frecuencia, quién revisa los resultados y cuándo]\nQuién verifica las cifras y quién decide: [persona]' },
      { tipo: 'Lista', secundaria: true, nombre: 'Reglas de uso de Claude in Chrome', uso: 'Para acordar en el equipo cuándo se usa el agente de navegador.',
        texto: 'Perfil de navegador aparte, sin sesiones de trabajo ni de banca.\nSolo sitios de confianza y tareas sencillas (búsqueda, formularios públicos).\nNunca: cuentas financieras, documentos legales, información médica, cuentas de trabajo con datos sensibles o datos personales de terceros.\nRevisar cada acción nueva antes de aprobarla; parar si aparece un tema o un sitio inesperado.\nLo sensible, por la vía oficial de datos del proveedor.\nLo que haga en mi nombre es responsabilidad mía.' },
    ],
  },
  repaso: [
    ['¿Cuáles son los cuatro peldaños de la autonomía en Claude?', 'Contestar, crear archivos, tareas de varios pasos (Cowork) y navegar y actuar (Chrome).'],
    ['¿Qué tres modos de aprobación tiene Cowork?', '«Manually approve», «Automatically approve» y «Skip all approvals»; la primera vez con datos de empresa, el manual.'],
    ['¿Cuándo no usar Claude in Chrome?', 'Con cuentas financieras, documentos legales, información médica, cuentas de trabajo con datos sensibles o datos personales de terceros.'],
    ['¿Qué pasa con una tarea programada con una herramienta en «Always ask»?', 'Puede quedarse esperando tu respuesta o terminar sin esa herramienta.'],
    ['¿Quién es responsable de lo que hace Claude en tu nombre?', 'Tú: Anthropic lo dice expresamente, y por eso revisas lo importante antes de usarlo o enviarlo.'],
  ],
  masAlla: [
    ['Computer use', 'Cowork también puede usar tu ordenador directamente (ratón y teclado). En ese caso no se limita a las carpetas conectadas y no hay un entorno aislado: bloquea apps sensibles y vigila más.'],
    ['Skills en Office', 'Las skills de la organización pueden usarse también en los complementos de Office: el mismo procedimiento en varias superficies (tema 03.8).'],
    ['Diseñarlo con rigor', 'Para montar agentes completos con instrucciones, conectores con permisos y pruebas, mira 06.7; aquí el foco es usarlos con criterio.'],
  ],
  glosario: [
    ['Autonomía', 'Grado en que un agente encadena acciones sin aprobación humana en cada paso.'],
    ['Cowork', 'Modo agéntico de Claude para tareas de varios pasos con tus archivos, navegador y apps.'],
    ['Carpeta conectada', 'Carpeta de tu ordenador a la que concedes acceso a Cowork mediante la app de escritorio.'],
    ['Modo de aprobación', 'Ajuste que decide si las acciones las aprueba una persona, las revisa Claude o nadie.'],
    ['Claude in Chrome', 'Extensión del navegador con la que Claude lee, pulsa y rellena en páginas web.'],
    ['Inyección de instrucciones', 'Texto escondido en una web, correo o documento que intenta darle órdenes a Claude.'],
    ['Complemento (add-in)', 'Programa pequeño que se instala dentro de otro, como Claude en Excel.'],
  ],
  fuentes: [
    ['Claude Help Center · Use Claude Cowork safely', 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely'],
    ['Claude Help Center · Use Claude in Chrome safely', 'https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely'],
    ['Claude Help Center · Schedule recurring tasks in Claude Cowork', 'https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork'],
    ['Claude · Collaborate with Claude across Excel, PowerPoint, Word and Outlook', 'https://claude.com/resources/articles/collaborate-with-claude-across-excel-powerpoint-word-and-outlook'],
  ],
};
