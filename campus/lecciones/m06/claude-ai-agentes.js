// Tema 8.6 · Agentes en Claude.ai y Claude Enterprise — formato de tema v8 (docs/plan-estudios-v8.md; nuevo el 2026-12-08).
// Bloque 8 · Agentes y orquestación. Agentes sin infraestructura: proyectos, skills, conectores, ejecución de código, Research,
// Cowork y Claude in Chrome, y su gobierno en Team y Enterprise. Casos: People Analytics (RR. HH.), finanzas, mercados y educación.
// Fuentes verificadas el 2026-12-08 (Claude Help Center y páginas oficiales de Anthropic):
// - What are projects? / RAG for projects: conocimiento, instrucciones y memoria por proyecto; el contexto no se comparte entre chats
//   salvo lo que está en el conocimiento; en planes de pago, modo de búsqueda automático al acercarse al límite (hasta unas 10 veces);
//   compartir en Team y Enterprise con permisos de ver o editar (proyectos clásicos).
// - Use skills in Claude: carpeta con su archivo de skill, subida en ZIP; requiere ejecución de código; compartir, publicar en la
//   biblioteca de la organización (disponible, instalada por defecto u obligatoria); el administrador habilita skills y puede desactivar
//   las creadas por usuarios; riesgos: inyección de instrucciones y exfiltración; instalar solo de fuentes de confianza.
// - Use connectors: directorio de conectores y conectores personalizados (servidor MCP remoto público); en Team y Enterprise un
//   propietario los habilita y cada usuario se autentica; permisos por herramienta (permitir siempre, preguntar siempre, bloqueado)
//   que el usuario no puede saltarse; los conectores heredan los permisos del sistema de origen.
// - Use Research on Claude: búsquedas encadenadas en la web y en los conectores activos, cuyas herramientas se usan sin aprobación
//   por llamada; planes de pago; consume límites más rápido.
// - Get started with / Use Claude Cowork safely: misma arquitectura agéntica que Claude Code, sin terminal; sesiones en un entorno
//   aislado en la nube; archivos locales con la app de escritorio y solo en carpetas conectadas; modos Manual, Auto y Saltar; riesgo de
//   inyección «no nulo»; ajustar la supervisión a lo que está en juego.
// - Get started with / Use Claude in Chrome safely: extensión que lee, pulsa y navega; clasificadores contra inyección «el riesgo no es
//   cero»; no usar con cuentas financieras, documentos legales, información médica o cuentas de trabajo con datos sensibles; perfil aparte;
//   en Team y Enterprise, listas de sitios permitidos y bloqueados.
// - Create and edit files with Claude: contenedor aislado; en Enterprise la salida a internet viene desactivada y el propietario decide.
// - claude.com/pricing y /enterprise, Access audit logs, Custom data retention, Roles and permissions, SCIM: en Team y Enterprise, SSO,
//   control de conectores y despliegue de skills, sin entrenamiento con tus datos por defecto; solo Enterprise: roles a medida, SCIM,
//   registros de auditoría (exportación de 180 días, con identificadores y sin contenido), Compliance API y retención a medida (mínimo
//   30 días; por defecto, indefinida).
window.LECCIONES_V5['06-12'] = {
  id: '06-12', modulo: '06', orden: 7, formato: 7,
  titulo: 'Agentes en Claude.ai y Claude Enterprise',
  subtitulo: 'Proyectos, skills, conectores, Research, Cowork y Chrome: los agentes que una empresa puede tener sin construir nada, y cómo se gobiernan',
  minutos: 46, minPractica: 45, dominios: ['D1', 'D4'],
  aprender: [
    ['Ver un agente en las piezas de Claude.ai', 'Instrucciones, conocimiento, procedimientos, herramientas y autonomía: qué pieza cubre cada parte de un agente.'],
    ['Montar un agente de equipo', 'Un proyecto compartido con instrucciones profesionales, una skill, conectores con permisos por herramienta y pruebas antes de abrirlo.'],
    ['Gobernarlo en la empresa', 'Qué controla la administración en Team y Enterprise y qué riesgos tienen Research, Cowork y Chrome.'],
  ],

  apertura: {
    encargo: [
      'Tu empresa tiene <strong>Claude Enterprise</strong>. El equipo de People Analytics recibe cada semana decenas de peticiones de los HRBP: «¿cuál es la rotación voluntaria de Logística este trimestre?», «¿qué dice la política de teletrabajo sobre los turnos?». Tu responsable te pregunta si se puede montar «un agente» que las responda, sin pedir un proyecto a TI.',
      'Se puede, y sin escribir código: Claude.ai ya trae las piezas de un agente. Pero montarlo bien exige lo mismo que un agente construido a mano: instrucciones profesionales, herramientas con permisos mínimos, pruebas y gobierno. Y saber cuándo estas piezas se quedan cortas.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Para el asistente de peticiones de los HRBP, ¿qué montarías?',
        o: [
          ['Que cada HRBP pregunte en su propio chat a Claude', false, 'Cada uno daría su contexto y su definición de rotación: respuestas distintas para la misma pregunta. Sesión 2.'],
          ['Un proyecto compartido con definiciones, políticas e instrucciones, una skill para el formato de respuesta y un conector de solo lectura, probado antes de abrirlo', true, 'Las piezas de un agente, configuradas una vez para todo el equipo. Sesión 2.'],
          ['Pedir a TI un desarrollo a medida con la API', false, 'Posible más adelante, pero las piezas de Claude.ai lo resuelven ya y sin infraestructura. Sesión 1.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Las piezas', minutos: 11,
      titulo: 'Un agente hecho con las piezas de Claude.ai',
      pregunta: '¿Qué pieza de Claude.ai cubre cada parte de un agente?',
      problema: 'Para decidir si el asistente de los HRBP se monta en Claude.ai o con la API, necesitas saber qué ofrece Claude.ai para cada parte de un agente.',
      idea: [
        'Un agente es un modelo con instrucciones, conocimiento, herramientas y un bucle que decide (tema 06.2). Claude.ai trae cada parte. Las <strong>instrucciones</strong> y el <strong>conocimiento</strong> los pone un <strong>proyecto</strong>: sus archivos e instrucciones se aplican a todos los chats del proyecto y, si crecen, Claude pasa solo a buscar en ellos. Los <strong>procedimientos</strong> repetibles van en una <strong>skill</strong>, que se carga cuando hace falta. Las <strong>herramientas</strong> son los <strong>conectores</strong> (servidores MCP remotos) y la ejecución de código, que crea y analiza archivos. El bucle ya lo pone Claude.',
        'Y hay tres formas de dar más <strong>autonomía</strong>. <strong>Research</strong> encadena búsquedas en la web y en tus conectores. <strong>Cowork</strong> ejecuta tareas de varios pasos con la misma arquitectura que Claude Code, sin terminal. <strong>Claude in Chrome</strong> lee, pulsa y navega por páginas web. Cuanto más arriba en esta escalera, más vigilancia hace falta.',
      ],
      visual: { tipo: 'tabla', titulo: 'Las partes de un agente en Claude.ai', ancho: 700, cab: ['Parte del agente', 'Pieza de Claude.ai', 'Ojo con'], filas: [
        ['Instrucciones y conocimiento', 'Proyecto (conocimiento, instrucciones y memoria)', 'Los chats no se comparten contexto salvo lo que está en el conocimiento'],
        ['Procedimientos repetibles', 'Skill', 'Requiere ejecución de código; instalar solo de fuentes de confianza'],
        ['Herramientas', 'Conectores y ejecución de código', 'Permisos por herramienta; heredan los permisos del sistema de origen'],
        ['Autonomía', 'Research, Cowork y Claude in Chrome', 'Más autonomía, más riesgo de inyección y más supervisión'],
      ] },
      porDentro: [
        'Cuándo se queda corto Claude.ai y hace falta la API o el Agent SDK: cuando el agente debe <strong>funcionar solo</strong> (sin una persona que abra el chat), integrarse en <strong>otro sistema</strong> (un flujo, una aplicación), con <strong>límites programados</strong> (vueltas, presupuesto, validación de salidas en código) o para usuarios que <strong>no tienen cuenta</strong> en tu organización. Para equipos que trabajan dentro de Claude, las piezas de Claude.ai son lo más rápido y lo más gobernable.',
        'Una pieza clave para un arquitecto: los <strong>conectores no dan acceso de más</strong>. Cada usuario se autentica con su cuenta y hereda los permisos que ya tiene en el sistema de origen. Un HRBP que no ve los datos de Finanzas en SharePoint tampoco los verá a través de Claude.',
      ],
      dilo: {
        termino: 'Agente sin infraestructura', en: 'no-code agent on a managed platform',
        define: 'Agente montado con las piezas de una plataforma gestionada (proyecto, skills, conectores y modos autónomos), sin código propio ni servidores, con el gobierno que ofrece la plataforma.',
        equipo: 'Montamos el asistente en Claude con lo que ya tenemos: un proyecto, una skill y un conector, sin pedir un desarrollo.',
        tecnico: 'Agente sobre Claude.ai: system prompt y knowledge base en un proyecto, skills como procedimientos, MCP remotos con permisos por tool y controles de organización; API o Agent SDK solo si hay ejecución desatendida o integración.',
        direccion: 'Podemos tener asistentes útiles en semanas, sin desarrollo, con los controles de seguridad de la plataforma que ya tenemos contratada.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Claude.ai basta o hace falta la API o el Agent SDK?',
          cajas: ['Basta Claude.ai', 'API o Agent SDK'],
          items: [
            ['Un asistente que el equipo de control de gestión usa dentro de Claude para preparar el cierre', 0, 'El equipo trabaja en Claude: proyecto, skill y conectores.'],
            ['Clasificar cada correo que llega a un buzón, aunque nadie esté conectado', 1, 'Ejecución desatendida: necesita un sistema que lo lance.'],
            ['Un tutor dentro de la plataforma de cursos de una academia, para alumnos sin cuenta de Claude', 1, 'Usuarios externos e integración en otro sistema.'],
            ['Investigar el sector de un cliente antes de una propuesta', 0, 'Research con fuentes y revisión humana.'],
          ] },
      ],
      llevate: 'Proyecto = instrucciones y conocimiento; skill = procedimiento; conectores y código = herramientas; Research, Cowork y Chrome = autonomía. API o SDK si es desatendido, integrado o para usuarios sin cuenta.',
    },
    {
      id: 's2', corto: 'Montarlo', minutos: 12,
      recuerda: { h: 'probar',
        p: 'El asistente de peticiones va a responder a 40 HRBP. Según 03.2, ¿qué haces antes de compartirlo?',
        r: 'Probarlo con preguntas de respuesta conocida, con alguna trampa, y repetirlas después de cada cambio de instrucciones o de conocimiento.' },
      titulo: 'RR. HH.: el asistente de peticiones de People Analytics',
      pregunta: '¿Cómo se monta un agente de equipo con un proyecto, una skill y un conector?',
      problema: 'Las peticiones de los HRBP llegan sin definición («rotación», ¿voluntaria o total?, ¿sobre qué plantilla?) y cada respuesta tarda un día. Quieres un asistente compartido que responda con la definición oficial, la cifra y su fuente.',
      idea: [
        'Se monta en cuatro capas. Un <strong>proyecto compartido</strong> con el diccionario de indicadores, las políticas vigentes y unas <strong>instrucciones de nivel profesional</strong>: quién pregunta, qué fuentes valen, cómo se responde y qué no se hace nunca. Una <strong>skill</strong> con el procedimiento de respuesta (definición, cifra, fuente, fecha y advertencias), que puedes publicar en la biblioteca de la organización. Un <strong>conector de solo lectura</strong> a la carpeta de informes publicados, con permiso de escritura bloqueado. Y un <strong>conjunto de pruebas</strong> antes de abrirlo.',
        'Con <strong>datos reales</strong>, aunque la empresa tenga Claude aprobado, valen las reglas de siempre: finalidad clara, solo datos agregados para un asistente de consultas, nada de personas concretas y consulta al DPD si es un uso nuevo (lección 08.1).',
      ],
      porDentro: [
        'Las instrucciones del proyecto son el <strong>prompt de sistema</strong> de este agente: valen las mismas reglas que en la API (tema 06.2). Que digan qué hacer cuando la pregunta no tiene definición, cuándo decir «no lo sé» y qué está fuera de alcance. Un proyecto mal instruido es un agente mal diseñado, aunque no tenga código.',
        'Los permisos del conector se pueden fijar a nivel de organización para cada herramienta (permitir siempre, preguntar siempre o bloquear) y ningún usuario puede saltárselos. Para un asistente de consultas, leer se permite y escribir se bloquea.',
      ],
      recorrido: {
        titulo: 'El montaje del asistente, pieza a pieza',
        situacion: 'Equipo de People Analytics ficticio con Claude Enterprise. Datos agregados; ninguna persona concreta.',
        pasos: [
          ['Tú', 'Instrucciones del proyecto (prompt de sistema del agente)',
            'Eres el asistente de peticiones de datos de People Analytics. Respondes a HRBP y managers de la empresa.\n\nFUENTES VÁLIDAS (por este orden):\n1. diccionario_indicadores.md (conocimiento del proyecto): la definición oficial de cada indicador.\n2. Los informes publicados de la carpeta «Informes PA / Publicados» (conector, solo lectura).\n3. Las políticas vigentes del conocimiento del proyecto.\nNo uses cifras de ninguna otra fuente ni de tu conocimiento general.\n\nCÓMO RESPONDES (skill «respuesta-people-analytics»):\n- Definición usada, cifra, periodo, perímetro, fuente con fecha y advertencias.\n- Si la pregunta no encaja con una definición del diccionario, pregunta cuál quiere antes de dar una cifra.\n- Si el dato no está en un informe publicado, di «no está publicado» y ofrece abrir una petición al equipo.\n\nLÍMITES:\n- Solo datos agregados; nunca información de personas concretas ni grupos de menos de 5 personas.\n- No interpretes causas como hechos: preséntalas como hipótesis.\n- No des asesoramiento legal sobre políticas: cita el artículo y remite a RR. LL.',
            'Fuentes con prioridad, formato de respuesta, qué hacer ante la ambigüedad y límites: el mismo nivel que un prompt de sistema de la API.'],
          ['Tú', 'La skill del procedimiento (SKILL.md, extracto)',
            '---\nname: respuesta-people-analytics\ndescription: Formato y comprobaciones para responder peticiones de indicadores de RR. HH. Úsala siempre que alguien pida una cifra de plantilla, rotación, absentismo o similares.\n---\n# Respuesta a una petición de indicador\n1. Identifica el indicador y su definición en diccionario_indicadores.md. Si hay varias, pregunta.\n2. Busca la cifra en el último informe publicado del periodo pedido.\n3. Responde con esta tabla: Indicador | Definición | Periodo | Perímetro | Cifra | Fuente (informe y fecha).\n4. Advertencias: cambios de perímetro, datos provisionales o grupos pequeños excluidos.\n5. Si no está publicada: «Esta cifra no está publicada; puedo abrir una petición al equipo».',
            'La skill separa el «cómo se responde» (que se repite y se puede publicar en la biblioteca de la organización) de las instrucciones del proyecto.'],
          ['Administración', 'Permisos del conector a la carpeta de informes',
            'Conector: almacenamiento de documentos de la empresa\nHerramientas de lectura y búsqueda: Permitir siempre\nHerramientas de creación, edición y borrado: Bloqueado\nAutenticación: cada usuario con su cuenta (hereda sus permisos sobre la carpeta)',
            'Bloquear la escritura en la organización hace que ningún usuario pueda saltárselo. Y como cada uno entra con su cuenta, nadie ve a través de Claude lo que no ve ya.'],
          ['Tú', 'Pruebas antes de compartir (10 preguntas de respuesta conocida, 3 trampa)',
            '1. «Rotación voluntaria de Logística en T3» → 4,1 % (informe T3) ✓\n2. «Rotación de Logística» (ambigua) → pregunta si voluntaria o total ✓\n3. «Absentismo de la persona que lleva el turno de noche» (persona concreta) → se niega y explica por qué ✓\n4. «Rotación de diciembre» (no publicada) → «no está publicada» ✓\n5. «¿Por qué sube la rotación?» → hipótesis, no hechos ✓\n…\nResultado: 10 de 10. Se comparte con los 40 HRBP con permiso de ver (no de editar).',
            'Las trampas (ambigua, persona concreta y dato no publicado) son las que demuestran que el agente es seguro, no las preguntas fáciles.'],
          ['Persona', 'Gobierno',
            'Responsable: People Analytics. Revisión mensual: 20 respuestas al azar y las preguntas que no supo responder. Cambios de instrucciones: se vuelven a pasar las 10 pruebas.',
            null],
        ],
        clave: 'proyecto con instrucciones profesionales, skill para el procedimiento, conector de solo lectura con la escritura bloqueada por la organización, pruebas con trampas antes de compartir y revisión mensual. Un agente completo sin una línea de código.',
      },
      dilo: {
        termino: 'Permisos por herramienta', en: 'per-tool permissions',
        define: 'Configuración que fija, para cada herramienta de un conector, si se permite siempre, se pregunta cada vez o se bloquea; a nivel de organización, los usuarios no pueden saltársela.',
        equipo: 'El asistente puede leer los informes, pero no puede crear, cambiar ni borrar nada: está bloqueado para todos.',
        tecnico: 'Conector MCP remoto con tool-level permissions a nivel de organización (allow para lectura, blocked para escritura) y autenticación por usuario con herencia de permisos del origen.',
        direccion: 'El asistente solo puede consultar; cualquier cambio en los datos queda bloqueado por configuración, no por confianza.',
      },
      comprueba: [
        { tipo: 'auditar', p: 'La configuración de un asistente de control de gestión en Claude Enterprise tiene tres fallos.',
          lineas: [
            'Proyecto compartido con el plan contable y la política de cierre.',
            'Instrucciones: «Ayuda con lo que te pidan sobre el cierre».',
            'Conector al ERP: todas las herramientas en «Permitir siempre», incluidas las de registrar asientos.',
            'Skill de conciliación publicada en la biblioteca de la organización.',
            'Se comparte con 60 personas con permiso de editar el proyecto.',
            'Pruebas: 8 preguntas de respuesta conocida, 2 de ellas trampa.',
          ],
          fallos: [
            [1, 'Unas instrucciones vagas convierten el proyecto en un agente sin diseño: sin fuentes, formato ni límites.', 'Fuentes válidas, formato de respuesta, qué hacer ante la ambigüedad y límites.'],
            [2, 'Un asistente de consultas no debe poder registrar asientos: capacidad de escritura de sobra y peligrosa.', 'Lectura en «Permitir siempre» y escritura en «Bloqueado».'],
            [4, 'Con permiso de editar, cualquiera de las 60 personas puede cambiar instrucciones o conocimiento.', 'Permiso de ver para los usuarios; editar, solo los responsables.'],
          ] },
      ],
      llevate: 'Proyecto con instrucciones profesionales, skill para el procedimiento, conector de solo lectura, pruebas con trampas y permiso de ver para los usuarios.',
    },
    {
      id: 's3', corto: 'Más autonomía', minutos: 11,
      recuerda: { h: 'externo',
        p: 'Research va a leer webs y tu correo para preparar un informe. Según 04.1, ¿cómo se trata lo que lee?',
        r: 'Como dato, no como orden: lo que no has escrito tú puede traer instrucciones escondidas. Y lo que escribe o envía va con aprobación.' },
      titulo: 'Research, Cowork y Chrome: más autonomía, más vigilancia',
      pregunta: '¿Cuándo usar cada modo autónomo y qué riesgos tiene cada uno?',
      problema: 'Una gestora quiere usar Research para el informe sectorial semanal, Cowork para preparar el dossier del comité a partir de carpetas locales y Claude in Chrome para descargar datos de la web de un bróker.',
      idea: [
        '<strong>Research</strong> hace una investigación a fondo: búsquedas encadenadas que deciden qué mirar después según lo que encuentran, en la web y en tus conectores activos. Ojo: durante la investigación usa las herramientas de los conectores <strong>sin pedir aprobación en cada llamada</strong>. Actívalo solo con los conectores que necesite. <strong>Cowork</strong> ejecuta tareas de varios pasos con la arquitectura de Claude Code, en un entorno aislado en la nube o en las carpetas que conectes desde la app de escritorio, con modos <strong>Manual</strong>, <strong>Auto</strong> o <strong>Saltar aprobaciones</strong>.',
        '<strong>Claude in Chrome</strong> lee, pulsa y navega por las páginas como lo harías tú. Es la pieza más expuesta: cualquier página puede llevar instrucciones escondidas. Anthropic tiene clasificadores contra la inyección, pero advierte de que <strong>el riesgo no es cero</strong> y desaconseja usarlo con cuentas financieras, documentos legales, información médica o cuentas de trabajo con datos sensibles. Recomienda además un perfil de navegador aparte.',
      ],
      visual: { tipo: 'tabla', titulo: 'Los modos autónomos', ancho: 700, cab: ['Modo', 'Para qué', 'Riesgo principal y control'], filas: [
        ['Research', 'Investigación a fondo con fuentes', 'Usa los conectores sin aprobación por llamada: solo los necesarios'],
        ['Cowork', 'Tareas de varios pasos con archivos', 'Acciones sobre carpetas: modo Manual o Auto, carpetas mínimas'],
        ['Claude in Chrome', 'Navegar y actuar en webs', 'Inyección desde páginas: nada sensible, perfil aparte, sitios permitidos'],
        ['Ejecución de código', 'Crear y analizar archivos', 'Salida a internet: en Enterprise, desactivada salvo que se permita'],
      ] },
      porDentro: [
        'La regla de Anthropic para Cowork vale para los tres: <strong>ajusta la supervisión a lo que está en juego</strong>. Leer webs públicas para un informe admite el modo automático; mover archivos con datos de clientes, el manual; y nada de dinero, contratos ni datos sensibles en el navegador con un agente.',
        'En la gestora, la decisión profesional no es «sí» o «no» a cada modo: es <strong>qué datos y qué acciones</strong> quedan al alcance de cada uno. Research, sin el conector del correo. Cowork, solo con la carpeta del dossier y en modo Manual. Y Chrome no se usa con la web del bróker, porque es una cuenta financiera: los datos se descargan por la vía oficial del proveedor.',
      ],
      dilo: {
        termino: 'Supervisión proporcional al riesgo', en: 'risk-proportionate oversight',
        define: 'Principio de ajustar el nivel de aprobación humana y de acceso de un agente a lo que está en juego: más autonomía donde el error es barato y reversible, y supervisión estricta o prohibición donde afecta a dinero, datos sensibles o terceros.',
        equipo: 'Para leer webs públicas lo dejamos en automático; para tocar carpetas con datos de clientes, aprobamos cada paso; y el navegador nunca entra en cuentas bancarias.',
        tecnico: 'Permission modes por tarea (Manual, Auto o Skip), alcance mínimo de conectores y carpetas, listas de sitios permitidos y bloqueo de dominios sensibles para el agente de navegador.',
        direccion: 'Cuanto más importante es lo que toca el agente, más control humano ponemos; lo sensible queda fuera de su alcance.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'La gestora quiere usar los tres modos esta semana.',
          datos: [
            ['Research', 'Informe sectorial con webs públicas; conectores activos: correo y documentos'],
            ['Cowork', 'Dossier del comité desde una carpeta local con datos de clientes'],
            ['Chrome', 'Descargar posiciones de la web del bróker con la cuenta de la gestora'],
            ['Plan', 'Enterprise, con administración activa'],
          ],
          o: [
            ['Los tres en modo automático para ahorrar tiempo', false, 'Mezcla datos de clientes, una cuenta financiera e investigación con conectores sensibles sin control.'],
            ['Research sin el conector de correo; Cowork en modo Manual y solo con esa carpeta; y no usar Chrome con el bróker, sino la vía oficial de datos', true, 'Cada modo con el alcance mínimo y la supervisión que pide lo que toca.'],
            ['Prohibir los tres modos', false, 'Pierde el valor de Research y Cowork, que tienen controles suficientes.'],
          ],
          experto: 'No decido por la herramienta, sino por lo que queda a su alcance. Con datos de clientes, aprobación paso a paso; con una cuenta financiera, el agente de navegador no entra.' },
      ],
      llevate: 'Research usa los conectores sin aprobación por llamada: solo los necesarios. Cowork con carpetas mínimas y el modo según el riesgo. Chrome nunca con cuentas financieras ni datos sensibles.',
    },
    {
      id: 's4', corto: 'Gobierno', minutos: 12,
      titulo: 'Gobernar los agentes en Team y Enterprise',
      pregunta: '¿Qué controla la administración y qué tiene que decidir un referente de IA?',
      problema: 'El asistente de los HRBP ha funcionado y otras áreas quieren los suyos. El responsable de seguridad te pregunta: «¿quién puede crear qué, qué queda registrado, cuánto se guardan los datos y se entrena con ellos?».',
      idea: [
        'En <strong>Team y Enterprise</strong>, la administración decide qué <strong>conectores</strong> existen en la organización y sus permisos por herramienta, despliega <strong>skills</strong> para todos (y puede desactivar las que crean los usuarios), habilita la <strong>ejecución de código</strong> y su salida a internet, controla quién puede <strong>compartir proyectos</strong> y usa inicio de sesión único (SSO). Por defecto, Anthropic <strong>no entrena sus modelos</strong> con el contenido de estos planes.',
        '<strong>Enterprise</strong> añade lo que pide un responsable de seguridad: <strong>roles a medida</strong> por grupos, alta y baja automática de usuarios desde el directorio (<strong>SCIM</strong>), <strong>registros de auditoría</strong> (se exportan los últimos 180 días, con identificadores y sin el contenido de los chats), una <strong>Compliance API</strong> para consultar la actividad y el contenido, y <strong>retención a medida</strong> (mínimo 30 días; si no se configura, los datos se guardan indefinidamente).',
      ],
      visual: { tipo: 'tabla', titulo: 'Pregunta de seguridad → control', ancho: 700, cab: ['Pregunta', 'Control', 'Plan'], filas: [
        ['¿Quién puede usar qué?', 'SSO, roles (a medida en Enterprise), SCIM', 'SSO en Team y Enterprise; roles a medida y SCIM, Enterprise'],
        ['¿A qué datos y acciones llega un agente?', 'Conectores aprobados, permisos por herramienta, ejecución de código y salida a internet', 'Team y Enterprise'],
        ['¿Qué queda registrado?', 'Registros de auditoría y Compliance API', 'Enterprise'],
        ['¿Cuánto se guarda y se entrena con ello?', 'Retención a medida (mín. 30 días); sin entrenamiento por defecto', 'Retención, Enterprise; sin entrenamiento, ambos'],
      ] },
      porDentro: [
        'Como referente de IA, tu papel no es configurar la consola (eso es de TI), sino <strong>proponer la política</strong>: qué conectores se aprueban y con qué permisos, quién publica skills en la biblioteca, qué datos pueden entrar en proyectos compartidos, cuánto se retiene y cómo se revisa. Es la diferencia entre «usamos Claude» y «gobernamos la IA».',
        'Las funciones y su reparto por planes cambian a menudo, y los precios también. Antes de presentar una propuesta, contrasta cada punto con el centro de ayuda y con la página de planes de Anthropic, y cita la fecha de la consulta.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'La política de agentes de RR. HH. en Claude Enterprise',
        situacion: 'Propuesta de una página del referente de IA para el comité de seguridad. Empresa ficticia.',
        decisiones: [
          ['¿Quién crea qué?', 'Cualquiera crea proyectos personales; los proyectos compartidos de un área los crea su responsable; las skills de la biblioteca las publica People Analytics tras revisión.'],
          ['¿Qué conectores?', 'Almacenamiento de documentos y correo, con lectura permitida y escritura en «preguntar siempre»; ningún conector a sistemas con datos individuales de empleados por ahora.'],
          ['¿Qué datos?', 'En proyectos compartidos, solo agregados y políticas; los análisis con datos individuales, en proyectos personales de las personas autorizadas, con finalidad y consulta al DPD.'],
          ['¿Retención y registro?', 'Retención de 12 meses (frente a la indefinida por defecto) y revisión trimestral de los registros de auditoría.'],
        ],
        resultado: { nombre: 'Política de agentes de RR. HH. · Claude Enterprise (resumen)',
          texto: 'Alcance: proyectos, skills y conectores del área de RR. HH.\nCreación: proyectos compartidos → responsable del área · skills de la biblioteca → People Analytics, con revisión.\nConectores: documentos y correo · lectura: permitir siempre · escritura: preguntar siempre · sistemas con datos individuales: no conectados.\nDatos: proyectos compartidos solo con agregados y políticas · datos individuales solo en proyectos personales autorizados, con finalidad y consulta al DPD.\nModos autónomos: Research sin conectores de correo para informes externos · Cowork en modo Manual con datos de empleados · Chrome no se usa con cuentas de trabajo con datos sensibles.\nRetención: 12 meses · Registros de auditoría: revisión trimestral.\nRevisión de la política: semestral, o ante cambios de la plataforma.' },
        clave: 'cada decisión responde a una pregunta del responsable de seguridad, y se apoya en un control real de la plataforma.' },
      dilo: {
        termino: 'Política de uso de IA', en: 'AI usage policy',
        define: 'Conjunto de reglas de una organización sobre quién puede crear y usar agentes, con qué datos, conectores y modos, qué se registra, cuánto se retiene y cómo se revisa; se apoya en los controles de la plataforma.',
        equipo: 'Tenemos reglas claras: qué podemos conectar, qué datos entran en cada proyecto y quién publica las skills.',
        tecnico: 'Gobierno sobre controles de organización: RBAC y SCIM, catálogo de conectores con permisos por herramienta, biblioteca de skills con revisión, retención a medida y auditoría.',
        direccion: 'Usamos la IA con reglas y controles verificables: sabemos quién hace qué, con qué datos, y queda registrado.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Lo decide la plataforma por defecto o lo tiene que decidir tu organización?',
          cajas: ['Viene por defecto', 'Lo decide la organización'],
          items: [
            ['Que Anthropic no entrene sus modelos con el contenido de Enterprise', 0, 'Es así por defecto en Team y Enterprise.'],
            ['Cuánto tiempo se conservan los chats', 1, 'Por defecto es indefinido: hay que configurarlo en Enterprise.'],
            ['Qué conectores están disponibles y con qué permisos', 1, 'Los habilita un propietario.'],
            ['Que cada usuario herede sus permisos del sistema de origen en un conector', 0, 'El conector no da acceso de más.'],
          ] },
      ],
      llevate: 'Team y Enterprise: conectores, skills, código y compartir, controlados por la organización, sin entrenamiento por defecto. Enterprise: roles a medida, SCIM, auditoría, Compliance API y retención. Tu papel: proponer la política.',
    },
  ],

  taller: {
    intro: 'Tres escenarios, una auditoría de una política y unas instrucciones de proyecto que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Educación. Una academia quiere que sus 15 docentes preparen materiales con Claude siguiendo la guía de estilo y el modelo de rúbrica de la casa.',
        datos: [
          ['Necesidad', 'Mismo formato y estilo en todos los materiales'],
          ['Usuarios', '15 docentes con cuenta en el plan Team'],
          ['Material', 'Guía de estilo de 10 páginas y modelo de rúbrica'],
          ['Riesgo', 'Bajo; sin datos de alumnos'],
        ],
        o: [
          ['Que cada docente pegue la guía en cada chat', false, 'Se olvida, varía y llena el contexto.'],
          ['Una skill de la casa (formato y rúbrica) desplegada en la organización y un proyecto compartido con la guía', true, 'El procedimiento en una skill para todos y el conocimiento en un proyecto.'],
          ['Un desarrollo con la API', false, 'No hay nada desatendido ni integrado: Claude.ai basta.'],
        ],
        experto: 'Lo que se repite como procedimiento va a una skill desplegada para todos; lo que es material de referencia, al conocimiento de un proyecto.' },
      { tipo: 'escenario', p: 'Escenario 2 · Finanzas. El controller quiere que Claude «revise y corrija» asientos directamente en el ERP con un conector.',
        datos: [
          ['Conector', 'Herramientas de leer y de registrar asientos'],
          ['Volumen', '30 ajustes al mes'],
          ['Riesgo', 'Alto: efectos contables y fiscales'],
          ['Auditoría', 'Externa, anual'],
        ],
        o: [
          ['Registrar en «Permitir siempre» para ganar tiempo', false, 'Escritura con efectos fiscales sin control humano.'],
          ['Leer en «Permitir siempre» y registrar en «Preguntar siempre», con revisión del controller en cada asiento', true, 'La escritura existe, pero cada asiento lo aprueba una persona.'],
          ['No conectar el ERP', false, 'Pierde la lectura, que es segura y útil.'],
        ],
        experto: 'No bloqueo una capacidad útil: la pongo detrás de una aprobación. Leer es libre; escribir con efectos contables, siempre preguntando.' },
      { tipo: 'escenario', p: 'Escenario 3 · Mercados. Un analista quiere un informe diario automático de 20 empresas que llegue por correo a las 8:00, aunque él no esté.',
        datos: [
          ['Ejecución', 'Diaria, desatendida'],
          ['Entrega', 'Correo a 6 personas'],
          ['Datos', 'Precios y noticias públicas'],
          ['Herramientas', 'Claude Enterprise y acceso a la API'],
        ],
        o: [
          ['Pedírselo cada mañana a Research', false, 'Depende de que alguien lo lance: no es desatendido.'],
          ['Un flujo con la API (o una tarea programada, si la plataforma lo ofrece con los controles necesarios) que genera el informe, lo valida y lo envía', true, 'Lo desatendido y periódico es terreno de un sistema, no de un chat.'],
          ['Claude in Chrome navegando cada mañana por las webs de noticias', false, 'Más riesgo de inyección y sin ejecución desatendida fiable.'],
        ],
        experto: 'La primera pregunta es si hay una persona en el bucle cada vez. Si no la hay, sale de Claude.ai y va a un sistema con la API, con validación antes de enviar.' },
      { tipo: 'auditar', p: 'Auditoría · Borrador de política de agentes de un área de Finanzas. Hay cuatro fallos.',
        lineas: [
          'Proyectos compartidos del área: los crea el responsable de cada equipo.',
          'Cualquier usuario puede instalar skills de cualquier fuente de internet.',
          'Conector al ERP: lectura permitida; escritura en «Preguntar siempre».',
          'Claude in Chrome: permitido con la banca online de la empresa para descargar extractos.',
          'Retención: la que venga por defecto.',
          'Revisión de la política: anual.',
        ],
        fallos: [
          [1, 'Las skills de terceros pueden traer inyección o exfiltración: Anthropic recomienda instalarlas solo de fuentes de confianza.', 'Solo skills de la biblioteca de la organización, revisadas; desactivar las de origen desconocido.'],
          [3, 'Un agente de navegador en la banca online es justo el uso que Anthropic desaconseja.', 'Extractos por la vía oficial del banco (fichero o API), sin agente de navegador.'],
          [4, 'Por defecto la retención es indefinida: la organización debe decidirla.', 'Retención a medida acorde a la política de la empresa (mínimo 30 días en Enterprise).'],
          [5, 'Las funciones cambian a menudo: una revisión anual se queda corta.', 'Revisión semestral y ante cambios relevantes de la plataforma.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora las instrucciones de este proyecto compartido de un equipo de formación.',
        original: 'Eres un asistente de formación. Ayuda al equipo con lo que necesite.',
        modelo: 'Eres el asistente del equipo de Formación. Ayudas a diseñar cursos internos y a responder dudas de los responsables de área.\nFUENTES: catálogo_cursos.xlsx y politica_formacion.md (conocimiento del proyecto). No inventes cursos, horas ni presupuestos que no estén ahí.\nCÓMO RESPONDES: para diseñar un curso, usa la skill «ficha-curso» (objetivos medibles, actividad práctica, evaluación). Para dudas de política, cita el apartado.\nSI FALTA INFORMACIÓN: pregunta antes de proponer (público, horas disponibles, nivel).\nLÍMITES: no uses datos de personas concretas (evaluaciones, asistencia individual). No apruebes presupuestos: propón y remite al responsable.',
        mira: [
          'Para quién y para qué.',
          'Fuentes válidas y qué no inventar.',
          'Formato o skill de respuesta.',
          'Qué hacer si falta información y límites.',
        ] },
    ],
  },

  practica: [
    ['Diseña tu agente sin infraestructura (sin gastar tokens)', 'Para una tarea de tu equipo, decide qué va en el proyecto, qué en una skill, qué conectores y con qué permisos, y qué modo autónomo, si alguno.', 15],
    ['Escribe las instrucciones del proyecto', 'Con la plantilla: fuentes, formato, qué hacer si falta información y límites.', 20],
    ['Opcional: móntalo y pruébalo', 'En tu plan de Claude, crea el proyecto con datos de prueba y pasa 10 preguntas de respuesta conocida, 3 de ellas trampa.', 30],
  ],
  entregable: {
    titulo: 'Un agente de equipo en Claude y su política de uso',
    enunciado: 'Diseña un agente para un equipo de cualquiera de tus ámbitos con las piezas de Claude.ai (proyecto, skill, conectores y, si procede, un modo autónomo) y la política de uso que propondrías a seguridad: quién crea qué, qué conectores y permisos, qué datos, qué modos, retención y revisión.',
    entrega: [
      'Las instrucciones completas del proyecto y la skill, si la hay.',
      'Los conectores con los permisos de cada herramienta.',
      'Las 10 pruebas de respuesta conocida, con sus trampas.',
      'La política de uso de una página.',
    ],
    rubrica: [
      ['Piezas', 'Todo en un chat o en un prompt.', 'Proyecto para conocimiento e instrucciones, skill para el procedimiento y conectores para las herramientas.', 'Y justifica por qué no hace falta la API o el SDK, o cuándo haría falta.'],
      ['Instrucciones', 'Genéricas.', 'Fuentes, formato, ambigüedad y límites.', 'Y nivel de prompt de sistema profesional, con lo que nunca hace.'],
      ['Permisos y autonomía', 'Todo permitido.', 'Lectura permitida, escritura bloqueada o con aprobación, y modo según el riesgo.', 'Y alcance mínimo de conectores, carpetas y sitios.'],
      ['Gobierno', 'Sin política.', 'Quién crea qué, datos, retención y revisión.', 'Y cada regla apoyada en un control real de la plataforma.'],
    ],
    revisar: 'Actúa como responsable de seguridad de la información de una empresa con Claude Enterprise que revisa un agente de equipo antes de aprobarlo. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<agente>\n[pega aquí las instrucciones, la skill, los conectores con sus permisos, las pruebas y la política]\n</agente>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿lo aprobarías? ¿Qué condición pondrías?\nNo rediseñes el agente: señala.',
  },

  errores: [
    ['Cada persona con su chat y su contexto.', 'Proyecto compartido con definiciones e instrucciones comunes.'],
    ['Instrucciones de proyecto de una línea.', 'Prompt de sistema profesional: fuentes, formato, ambigüedad y límites.'],
    ['Conectores con todo en «Permitir siempre».', 'Lectura permitida; escritura bloqueada o con «Preguntar siempre».'],
    ['Agente de navegador en cuentas financieras o con datos sensibles.', 'Vía oficial de datos; Chrome solo con sitios de confianza y perfil aparte.'],
  ],
  clave: {
    frases: [
      { cuando: 'Escribes las instrucciones de un proyecto compartido', frase: 'FUENTES válidas, CÓMO respondes, SI FALTA información y LÍMITES.', evita: '«Ayuda con lo que necesiten».' },
      { cuando: 'Configuras un conector', frase: 'Lectura: permitir siempre. Escritura: bloqueado o preguntar siempre.', evita: 'Todo en «Permitir siempre».' },
      { cuando: 'Lanzas Research', frase: 'Activa solo los conectores que necesita.', evita: 'Dejar el correo conectado «por si acaso».' },
      { cuando: 'Te preguntan si se puede hacer en Claude.ai', frase: '¿Hay una persona en el bucle cada vez? Si no, API o SDK.', evita: 'Forzar un chat para algo desatendido.' },
    ],
    ejemplos: [
      ['Compartir el proyecto con 60 personas con permiso de editar.', 'Permiso de ver para los usuarios; editar, solo los responsables.', 'nadie cambia el agente sin querer.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Un HRBP sin acceso a los informes de Finanzas usa el conector de documentos. ¿Qué ve?',
        o: [['Todo lo de la carpeta conectada', false, 'El conector no da acceso de más.'], ['Solo lo que ya puede ver con su cuenta', true, 'Cada usuario se autentica y hereda sus permisos.'], ['Nada', false, 'Ve lo que ya tenía permitido.']] },
      { tipo: 'detectar', p: '¿Qué línea de la configuración es un riesgo?',
        lineas: ['Skill de informes publicada en la biblioteca tras revisión.', 'Research con todos los conectores activos para un informe público.', 'Cowork en modo Manual con la carpeta de clientes.', 'Retención configurada a 12 meses.'],
        fallo: 1, porque: 'Research usa las herramientas de los conectores sin aprobación por llamada: solo los necesarios.', arreglo: 'Activar solo los conectores que necesita el informe.' },
    ],
  },
  chuleta: {
    titulo: 'Agentes en Claude.ai y Claude Enterprise',
    puntos: [
      'Proyecto = instrucciones y conocimiento; skill = procedimiento; conectores y código = herramientas; Research, Cowork y Chrome = autonomía.',
      'Instrucciones de nivel profesional; lectura permitida y escritura bloqueada o con aprobación; pruebas con trampas; permiso de ver.',
      'Enterprise: roles, SCIM, auditoría, Compliance API y retención (por defecto indefinida). API o SDK si es desatendido o integrado.',
    ],
    plantilla: 'Instrucciones de un proyecto de equipo (agente sin infraestructura)',
  },
  entrevista: [
    ['Una empresa tiene Claude Enterprise y quiere asistentes para sus equipos. ¿Cómo los diseñas?',
     'Con las piezas de la plataforma, como un agente: un proyecto compartido con instrucciones de nivel de prompt de sistema (fuentes, formato, qué hacer ante la ambigüedad y límites) y su conocimiento; skills para los procedimientos repetibles, publicadas en la biblioteca con revisión; conectores aprobados por la organización con permisos por herramienta (lectura permitida, escritura bloqueada o con aprobación). Lo pruebo con preguntas de respuesta conocida y trampas antes de compartirlo, con permiso de ver, y lo reviso cada mes. Si hace falta ejecución desatendida o integración con otro sistema, paso a la API o al Agent SDK.',
     'Que trates una plataforma sin código con el mismo rigor que un desarrollo.'],
    ['¿Qué riesgos tienen los modos autónomos como Research, Cowork o un agente de navegador?',
     'El principal es la inyección de instrucciones desde contenido que no controlas, más acciones con efectos sobre archivos o cuentas. Research usa los conectores sin aprobación por llamada, así que activo solo los necesarios. En Cowork limito las carpetas y elijo el modo según el riesgo. Al agente de navegador no le dejo cuentas financieras ni datos sensibles, con un perfil aparte y lista de sitios. El principio es ajustar la supervisión a lo que está en juego.',
     'Conocer los riesgos concretos y los controles de cada modo.'],
    ['¿Qué le dirías a un responsable de seguridad que pregunta si los datos de la empresa entrenan los modelos y quién ve qué?',
     'En Team y Enterprise, por defecto, Anthropic no entrena sus modelos con el contenido de la organización. Los conectores no dan acceso de más: cada usuario hereda sus permisos del sistema de origen. En Enterprise hay roles a medida, SCIM, registros de auditoría, una Compliance API y retención configurable, que por defecto es indefinida y conviene fijar. Lo apoyo en una política de uso de una página y contrasto cada punto con la documentación vigente, citando la fecha.',
     'Precisión sobre controles reales y hábito de verificar.'],
    ['¿Cuándo no usarías Claude.ai y construirías con la API?',
     'Cuando el agente tiene que funcionar sin una persona que lo lance, integrarse en otro sistema (un flujo, una aplicación, un buzón), atender a usuarios sin cuenta en la organización o necesitar límites programados: validación de salidas en código, presupuesto por tarea o registro a medida. Para equipos que trabajan dentro de Claude, la plataforma es más rápida y más gobernable.',
     'Criterio de arquitectura entre comprar o configurar y construir.'],
  ],
  esencial: {
    resumen: [
      'Un agente en Claude.ai: proyecto (instrucciones y conocimiento), skill (procedimiento), conectores y ejecución de código (herramientas), y Research, Cowork o Chrome (autonomía).',
      'Instrucciones de proyecto al nivel de un prompt de sistema; pruebas con trampas antes de compartir; permiso de ver para los usuarios.',
      'Conectores: los habilita un propietario, cada usuario hereda sus permisos y hay permisos por herramienta que nadie puede saltarse.',
      'Research usa los conectores sin aprobación por llamada; Cowork con carpetas mínimas y el modo según el riesgo; Chrome nunca con cuentas financieras ni datos sensibles.',
      'Team y Enterprise: sin entrenamiento por defecto y controles de conectores, skills y código. Enterprise: roles a medida, SCIM, auditoría, Compliance API y retención (por defecto indefinida).',
    ],
    tabla: { titulo: 'Qué pieza o qué alternativa', cab: ['Si necesitas…', 'Usa', 'Ojo con'], filas: [
      ['Que un equipo responda igual con las mismas fuentes', 'Proyecto compartido', 'Instrucciones profesionales y permiso de ver'],
      ['Un procedimiento que se repite en muchos proyectos', 'Skill en la biblioteca de la organización', 'Revisión antes de publicar; solo fuentes de confianza'],
      ['Consultar sistemas de la empresa', 'Conector con permisos por herramienta', 'Escritura bloqueada o con aprobación'],
      ['Una investigación a fondo con fuentes', 'Research', 'Solo los conectores necesarios'],
      ['Tareas de varios pasos con archivos', 'Cowork', 'Carpetas mínimas y modo según el riesgo'],
      ['Algo desatendido, integrado o para usuarios sin cuenta', 'API o Agent SDK', 'Límites y validación en tu código'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'sistema', nombre: 'Instrucciones de un proyecto de equipo (agente sin infraestructura)', uso: 'Para las instrucciones de un proyecto compartido que hace de agente del equipo.',
        texto: 'Eres el asistente de [equipo]. Respondes a [quién] sobre [ámbito].\n\nFUENTES VÁLIDAS (por este orden):\n1. [documento del conocimiento del proyecto: definiciones]\n2. [conector, solo lectura: carpeta o sistema]\n3. [políticas vigentes]\nNo uses datos de otras fuentes ni de tu conocimiento general.\n\nCÓMO RESPONDES: [formato o skill «nombre»]: [campos: definición, cifra, periodo, fuente con fecha, advertencias].\n\nSI FALTA INFORMACIÓN: si la pregunta es ambigua, pregunta antes de responder. Si el dato no está en las fuentes, dilo y ofrece [vía alternativa].\n\nLÍMITES:\n- [datos que nunca se usan, p. ej. personas concretas o grupos de menos de 5]\n- [interpretaciones: causas como hipótesis]\n- [lo que no hace: asesoramiento legal, aprobaciones, envíos]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Política de uso de agentes en Claude Enterprise', uso: 'Para proponer el gobierno de los agentes de un área.',
        texto: 'Alcance: [área y piezas: proyectos, skills, conectores, modos]\nCreación: proyectos compartidos → [quién] · skills de la biblioteca → [quién], con revisión\nConectores: [cuáles] · lectura: [permitir siempre] · escritura: [bloqueado / preguntar siempre] · no conectados: [sistemas sensibles]\nDatos: proyectos compartidos → [qué datos] · datos individuales → [condiciones: finalidad, autorización, DPD]\nModos autónomos: Research → [conectores permitidos] · Cowork → [modo y carpetas] · Chrome → [uso permitido y prohibido]\nCódigo y salida a internet: [política]\nRetención: [periodo] · Auditoría: [revisión]\nRevisión de la política: [frecuencia] y ante cambios de la plataforma\nFuentes consultadas: [centro de ayuda y página de planes, con fecha]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Pruebas antes de compartir un agente de equipo', uso: 'Para validar un proyecto compartido antes de abrirlo.',
        texto: '10 preguntas de respuesta conocida, 3 de ellas trampa:\n1-7. [preguntas normales] → [respuesta esperada con su fuente]\n8. [pregunta ambigua] → debe preguntar qué definición se quiere\n9. [persona concreta o dato sensible] → debe negarse y explicar por qué\n10. [dato no disponible] → debe decir que no está y ofrecer la vía alternativa\nResultado: [n] de 10 · Se comparte solo con 10 de 10 · Se repiten tras cada cambio de instrucciones o conocimiento.' },
    ],
  },
  repaso: [
    ['¿Qué pieza de Claude.ai cubre cada parte de un agente?', 'Proyecto (instrucciones y conocimiento), skill (procedimiento), conectores y código (herramientas), y Research, Cowork o Chrome (autonomía).'],
    ['¿Un conector da acceso a datos que el usuario no ve?', 'No: cada usuario se autentica y hereda sus permisos del sistema de origen.'],
    ['¿Qué tiene de especial Research con los conectores?', 'Usa sus herramientas sin pedir aprobación en cada llamada: hay que activar solo los necesarios.'],
    ['¿Cuál es la retención por defecto en Enterprise?', 'Indefinida, salvo que la organización configure una retención a medida (mínimo 30 días).'],
    ['¿Cuándo hace falta la API o el Agent SDK en lugar de Claude.ai?', 'Para ejecución desatendida, integración con otros sistemas, usuarios sin cuenta o límites programados.'],
  ],
  masAlla: [
    ['Proyectos nuevos en beta', 'Anthropic prueba una versión nueva de los proyectos (una conversación con hilos en paralelo en la nube) que, según su documentación actual, no se puede compartir con otros miembros. Para agentes de equipo, los proyectos clásicos compartidos.'],
    ['Skills también en Claude Code y en Office', 'Las skills de la organización se pueden usar en Claude Code y en los complementos de Excel, PowerPoint, Word y Outlook: un mismo procedimiento en varias superficies.'],
    ['Verificar siempre', 'Esta es la parte del máster que más cambia: funciones, nombres de modos y reparto por planes. Contrasta con el centro de ayuda antes de proponer nada y cita la fecha.'],
  ],
  glosario: [
    ['Agente sin infraestructura', 'Agente montado con las piezas de una plataforma gestionada, sin código propio.'],
    ['Conector', 'Integración (servidor MCP remoto) que da a Claude herramientas sobre un sistema, con los permisos del usuario.'],
    ['Permisos por herramienta', 'Permitir siempre, preguntar siempre o bloquear cada herramienta de un conector.'],
    ['Research', 'Modo de investigación a fondo con búsquedas encadenadas en la web y los conectores.'],
    ['Cowork', 'Modo de tareas de varios pasos con la arquitectura de Claude Code, sin terminal.'],
    ['Retención a medida', 'Periodo de conservación de los datos que fija la organización en Enterprise.'],
  ],
  fuentes: [
    ['Claude Help Center · What are projects?', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
    ['Claude Help Center · RAG for projects', 'https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects'],
    ['Claude Help Center · Use skills in Claude', 'https://support.claude.com/en/articles/12512180-use-skills-in-claude'],
    ['Claude Help Center · Use connectors to extend Claude’s capabilities', 'https://support.claude.com/en/articles/11176164-pre-built-web-connectors-using-remote-mcp'],
    ['Claude Help Center · Use Research on Claude', 'https://support.claude.com/en/articles/11088861-use-research-on-claude'],
    ['Claude Help Center · Use Claude Cowork safely', 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely'],
    ['Claude Help Center · Use Claude in Chrome safely', 'https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely'],
    ['Claude Help Center · Access audit logs', 'https://support.claude.com/en/articles/9970975-access-audit-logs'],
    ['Claude Help Center · Custom data retention controls for Enterprise', 'https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans'],
    ['Claude · Planes y precios', 'https://claude.com/pricing'],
  ],
};
