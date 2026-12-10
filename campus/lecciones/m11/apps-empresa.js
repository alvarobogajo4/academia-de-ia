// Lección 11.5 · Apps para toda la empresa — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: dónde vive la app de vacaciones y permisos (datos ficticios).
// Fuentes verificadas el 2026-11-29: Claude Help Center · Share artifacts y What are artifacts (empiezan privados; en Team y
// Enterprise: solo personas invitadas, toda la organización o cualquiera con el enlace si el propietario activó la compartición
// externa; permisos de ver, comentar o editar; los artefactos que usan Claude cuentan en el plan de cada persona, sin claves;
// almacenamiento personal o compartido en planes de pago, hasta 100 MB y 25.000 documentos por defecto; quien solo tiene el
// enlace ve menos: lo que usa Claude o conexiones no funciona para él) y Microsoft Learn · Power Apps overview (2026-10-13).
window.LECCIONES_V5['11-04'] = {
  id: '11-04', modulo: '11', orden: 5, formato: 7,
  titulo: 'Apps para toda la empresa',
  subtitulo: 'Artefacto de Claude, Power Apps o una web propia: cuál elegir para una herramienta interna',
  minutos: 24, minPractica: 20, dominios: ['D1', 'D4'],
  aprender: [
    ['Conocer las tres opciones', 'Artefacto de Claude, Power Apps con SharePoint y una web propia.'],
    ['Saber cómo se comparte un artefacto', 'Privado por defecto; en la organización, con permisos de ver, comentar o editar.'],
    ['Elegir por criterios', 'Usuarios, datos, mantenimiento, coste y aprobación de TI.'],
  ],

  apertura: {
    encargo: [
      'Ya sabes de qué piezas está hecha la <strong>app de vacaciones y permisos</strong> (11.1) y quién ve qué (11.3). Falta decidir <strong>dónde vive</strong>. Un compañero dice que lo monta en una tarde con Claude; TI pregunta si no sería mejor en Power Apps; tu responsable, que si no conviene una web propia «como la de la academia».',
      'La usarán 40 personas, durante años, con datos de ausencias.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué harías primero?',
        o: [
          ['Encargar una web propia: es la que más control da', false, 'También la que más hay que mantener, proteger y pagar; para una herramienta interna casi nunca hace falta.'],
          ['Un prototipo rápido para validar la idea y, validada, llevarla a lo que TI ya aprueba', true, 'Prototipo para aprender, lo aprobado para quedarse. Sesiones 1 y 3.'],
          ['Que el compañero la monte esta tarde y la usen ya los 40', false, 'Un prototipo con datos de ausencias, sin pasar por TI, se convierte en definitivo sin control.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Las tres', minutos: 8,
      recuerda: { h: 'escalon',
        p: "Tres sitios posibles para la misma herramienta. Según 01.4, ¿con qué criterio empiezas?",
        r: "El nivel más pequeño que resuelve bien la tarea, con menos coste y riesgo. Se sube de nivel cuando hay una razón." },
      titulo: 'Tres sitios donde puede vivir una herramienta',
      pregunta: '¿Qué opciones tengo para una herramienta interna?',
      problema: 'Tres propuestas para la misma app. Cada una tiene sentido para algo distinto.',
      idea: [
        'Los <strong>artefactos de Claude</strong> son páginas que creas con Claude y puedes compartir; pueden usar IA sin claves y guardar datos. Son ideales para <strong>prototipos</strong> y herramientas de equipo. <strong>Power Apps</strong> crea apps de empresa con poco o ningún código, conectadas a SharePoint, Microsoft 365 o Dataverse, con el inicio de sesión de la empresa: lo habitual para <strong>procesos internos que duran</strong>.',
        'Y una <strong>web propia</strong> (como esta academia) da control total, pero exige mantenerla, protegerla y pagarla. Tiene sentido cuando la usarán clientes o la vas a vender. La regla práctica: artefacto para prototipar, Power Apps para lo que se queda en la empresa, web propia solo si hay una razón.',
      ],
      visual: { tipo: 'tabla', titulo: 'Qué opción elegir', ancho: 700, cab: ['', 'Artefacto de Claude', 'Power Apps', 'Web propia'], filas: [
        ['Quién la usa', 'Personas de tu organización con Claude', 'Empleados con Microsoft 365', 'Cualquiera, incluidos clientes'],
        ['Datos', 'Almacenamiento del artefacto', 'SharePoint, Dataverse y otros', 'Su propia base de datos'],
        ['Mantenimiento', 'Bajo', 'Medio, con TI', 'Alto: tuyo'],
        ['Mejor para', 'Prototipos y herramientas de equipo', 'Procesos internos duraderos', 'Productos para clientes o para vender'],
      ] },
      porDentro: [
        'La diferencia de fondo es quién se ocupa de lo que no se ve: copias, accesos, actualizaciones y quién responde si falla. En Power Apps, buena parte lo resuelve la plataforma de la empresa; en una web propia, todo es tuyo.',
        'Power Apps también permite que los desarrolladores añadan código y conectores propios cuando hace falta. No es solo «sin código»: es una plataforma que TI ya conoce y gobierna.',
      ],
      dilo: {
        termino: 'Plataforma de bajo código', en: 'low-code platform',
        define: 'Entorno para crear aplicaciones con componentes visuales y poco código, integrado con los datos y la seguridad de la organización.',
        equipo: 'Para algo que vamos a usar años, mejor en la plataforma que ya gestiona TI.',
        tecnico: 'Power Apps sobre Dataverse o SharePoint, con autenticación de Entra ID y gobierno del entorno por TI.',
        direccion: 'Construimos rápido sobre herramientas ya aprobadas, sin abrir sistemas nuevos que mantener.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Dónde vive cada herramienta?',
          cajas: ['Artefacto', 'Power Apps', 'Web propia'],
          items: [
            ['Probar esta semana la idea de la app de vacaciones con tres compañeros', 0, 'Prototipo.'],
            ['La app de vacaciones para 40 personas, durante años', 1, 'Proceso interno duradero.'],
            ['El pack de plantillas que vendes a particulares (lección 11.4)', 2, 'Clientes de fuera y cobro.'],
            ['Una calculadora de días de vacaciones para tu equipo', 0, 'Herramienta de equipo sencilla.'],
          ] },
      ],
      llevate: 'Artefacto para prototipos y herramientas de equipo; Power Apps para procesos internos que duran; web propia solo si la usarán clientes o hay una razón.',
    },
    {
      id: 's2', corto: 'Compartir', minutos: 8,
      recuerda: { h: 'datos',
        p: "Vas a compartir un prototipo. Según 02.6, ¿qué datos debería llevar?",
        r: "Solo los necesarios, y para un prototipo no hace falta ninguno real: datos ficticios." },
      titulo: 'Cómo se comparte un artefacto',
      pregunta: '¿Quién puede ver y usar lo que creo con Claude?',
      problema: 'El prototipo funciona y quieres que lo prueben tres compañeros. Ves la opción «Cualquiera con el enlace».',
      idea: [
        'Según el centro de ayuda, un artefacto <strong>empieza privado</strong>. En planes de equipo y empresa se comparte con <strong>personas invitadas</strong>, con <strong>toda la organización</strong> o con <strong>cualquiera con el enlace</strong> (solo si el propietario de la cuenta ha activado la compartición externa), y con permisos de <strong>ver, comentar o editar</strong>.',
        'Si el artefacto usa Claude, el uso cuenta en el <strong>plan de cada persona</strong> que lo utiliza, sin claves. Y en planes de pago puede <strong>guardar datos</strong>, de cada usuario o compartidos (por defecto, hasta 100 MB). Quien solo tiene el enlace desde fuera ve menos: lo que usa Claude o conexiones no le funciona.',
      ],
      porDentro: [
        'Compartir por enlace es cómodo y es justo lo que puede sacar algo de la organización: el enlace se reenvía. Con datos de la empresa, comparte solo con personas concretas o con la organización.',
        'Y nunca metas datos de personas dentro de la página del artefacto: un prototipo se hace con datos ficticios. Lo real llega cuando la herramienta está aprobada y en su sitio (lección 09.5).',
      ],
      dilo: {
        termino: 'Principio de mínimo privilegio', en: 'least privilege',
        define: 'Dar a cada persona o sistema solo el acceso imprescindible para su tarea, y no más.',
        equipo: 'Compartimos con quien lo va a probar y con permiso de ver; editar, solo quien lo mantiene.',
        tecnico: 'Compartición restringida a usuarios concretos de la organización, rol de visor por defecto y sin enlace externo.',
        direccion: 'Las herramientas en prueba solo las ven quienes deben verlas.',
      },
      comprueba: [
        { tipo: 'elegir', p: '¿Cómo compartes el prototipo con los tres compañeros?',
          o: [
            ['Con cualquiera con el enlace, que es más rápido', false, 'El enlace se puede reenviar y salir de la organización.'],
            ['Con esas tres personas invitadas, con permiso de ver, y con datos ficticios', true, 'Mínimo privilegio y nada real dentro.'],
            ['Con toda la organización, con permiso de editar', false, 'Más gente y más permisos de los necesarios.'],
          ] },
      ],
      llevate: 'Un artefacto empieza privado. Comparte con personas concretas o con la organización, nunca por enlace abierto con datos de la empresa, y prototipa con datos ficticios.',
    },
    {
      id: 's3', corto: 'Decidir', minutos: 8,
      titulo: 'Del prototipo a lo aprobado',
      pregunta: '¿Cómo paso de una idea que funciona a una herramienta que se queda?',
      problema: 'Los tres compañeros están encantados con el prototipo. Te piden que lo abras ya a todo el departamento.',
      idea: [
        'El camino habitual: <strong>prototipo</strong> en un artefacto para validar la idea con dos o tres personas y datos ficticios; después, <strong>decidir dónde vive</strong> con la tabla de la sesión 1; y antes de abrirlo a todos, <strong>pasar por TI</strong>: datos, permisos, conectores aprobados y protección de datos si hay datos personales.',
        'Y siempre, un <strong>responsable</strong>: alguien que lo mantiene, revisa sus permisos y decide cuándo se retira (lección 09.7). Un prototipo que se convierte en definitivo sin nadie detrás es el origen de muchas herramientas abandonadas con datos dentro.',
      ],
      porDentro: [
        'El prototipo no se tira: es la mejor especificación posible (lección 10.5). Las pantallas que ya funcionaron y las quejas de los tres compañeros dicen exactamente qué construir en Power Apps.',
        'Pasar por TI no es un trámite: TI sabe qué conectores están aprobados, dónde pueden vivir los datos de ausencias y cómo se dan de baja los accesos. Son las preguntas que tu prototipo no tuvo que responder.',
      ],
      dilo: {
        termino: 'Prueba de concepto', en: 'proof of concept',
        define: 'Versión mínima de una solución para comprobar que la idea funciona y es útil, antes de invertir en construirla de forma definitiva.',
        equipo: 'Primero lo probamos en pequeño; si funciona, lo hacemos bien y con TI.',
        tecnico: 'PoC en un artefacto con datos sintéticos; producción en Power Apps con revisión de seguridad y DPIA si aplica.',
        direccion: 'Validamos el valor con poco esfuerzo antes de comprometer recursos y datos reales.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el camino de la app de vacaciones.',
          pasos: [
            ['Prototipo en un artefacto con datos ficticios', 'validar la idea.'],
            ['Probarlo con dos o tres compañeros', 'compartido solo con ellos.'],
            ['Decidir dónde vive', 'con la tabla de opciones.'],
            ['Pasar por TI y protección de datos', 'antes de abrirlo a todos.'],
            ['Nombrar un responsable y abrirlo al departamento', 'gobierno desde el primer día.'],
          ] },
      ],
      llevate: 'Prototipo para aprender, lo aprobado para quedarse. Antes de abrirlo a todos: TI, protección de datos y un responsable.',
    },
  ],

  taller: {
    intro: 'Primero, una petición de prototipo para reescribir. Después, la decisión para tres herramientas de tu equipo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición de prototipo.',
        original: 'Hazme una app de vacaciones con los datos del equipo y la comparto con todos.',
        modelo: 'Crea un artefacto para que un equipo pida vacaciones y su responsable las apruebe.\nUsa datos ficticios de ejemplo (6 personas inventadas); nada de datos reales dentro de la página.\nPantallas: 1) pedir vacaciones; 2) solicitudes pendientes del responsable; 3) calendario del equipo.\nLo compartiré solo con tres compañeros, con permiso de ver.\nAl final, dime qué haría falta para convertirlo en una app de Power Apps aprobada por TI.',
        mira: [
          'Datos ficticios, nada real dentro.',
          'Pantallas concretas.',
          'Compartido con pocas personas y permiso de ver.',
          'Pregunta ya por el paso a lo aprobado.',
        ] },
    ],
  },

  practica: [
    ['Elige para tres ideas', 'Tres herramientas que necesita tu equipo: decide artefacto, Power Apps o web propia con la tabla.', 10],
    ['Tu primer artefacto', 'Con datos ficticios, pide un artefacto sencillo (por ejemplo, una calculadora de días de vacaciones) y compártelo solo contigo.', 10],
  ],
  entregable: {
    titulo: 'La decisión de dónde vive una herramienta de tu equipo',
    enunciado: 'Elige una herramienta interna que tu equipo necesite y documenta su camino: el prototipo (con datos ficticios), dónde vivirá y por qué, cómo se comparte y qué preguntas hay que resolver con TI. Después, revísalo con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'La herramienta, quién la usará y qué datos toca.',
      'La decisión (artefacto, Power Apps o web propia) con la alternativa descartada y por qué.',
      'Cómo se comparte el prototipo, las preguntas para TI y quién será el responsable.',
    ],
    rubrica: [
      ['Decisión', 'Web propia o artefacto para todo, sin razón.', 'Opción elegida por usuarios, datos y duración.', 'Y explica la alternativa descartada y su coste.'],
      ['Compartir', 'Enlace abierto o datos reales en el prototipo.', 'Personas concretas, permiso mínimo y datos ficticios.', 'Y dice cuándo y cómo se retira el prototipo.'],
      ['Gobierno', 'Sin TI ni responsable.', 'Paso por TI y un responsable con nombre.', 'Y las preguntas de protección de datos resueltas antes de abrirlo.'],
    ],
    revisar: 'Actúa como responsable de TI que decide dónde debe vivir una herramienta interna de RR. HH. Evalúa mi propuesta con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<propuesta>\n[pega aquí la herramienta, la decisión, cómo se comparte, las preguntas para TI y el responsable]\n</propuesta>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué riesgo ves en el paso del prototipo a la herramienta definitiva.',
  },

  errores: [
    ['Web propia para todo.', 'Primero lo aprobado.'],
    ['Compartir por enlace abierto.', 'Personas concretas u organización.'],
    ['Datos reales en un prototipo.', 'Datos ficticios hasta que esté aprobado.'],
    ['Prototipo convertido en definitivo sin TI.', 'Paso por TI y un responsable antes de extenderlo.'],
  ],
  esencial: {
    resumen: [
      'Artefacto: prototipos y herramientas de equipo; empieza privado; IA integrada sin claves.',
      'Power Apps: apps internas duraderas con datos de Microsoft 365, gobernadas por TI.',
      'Web propia: productos para clientes o para vender.',
      'Compartir con personas concretas y datos ficticios; antes de abrirlo a todos, TI y un responsable.',
    ],
    tabla: { titulo: 'Para una herramienta interna, si…', cab: ['Si…', 'Elige'], filas: [
      ['Quieres probar una idea esta semana', 'Artefacto de Claude.'],
      ['La usará todo el departamento años', 'Power Apps (con TI).'],
      ['La usarán clientes o la vas a vender', 'Web propia.'],
      ['Toca datos personales', 'La opción que TI apruebe, con protección de datos.'],
      ['Quieres compartir un prototipo', 'Personas concretas, permiso de ver y datos ficticios.'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Prototipo de herramienta interna', uso: 'Para validar una idea con un artefacto.',
        texto: 'Crea un artefacto para [qué hará] que usará [mi equipo de N personas].\nDatos: [qué guarda] (usa datos ficticios de ejemplo; nada personal).\nPantallas: 1) [...] 2) [...]\nNo incluyas datos reales dentro de la página.\nAl final, dime qué haría falta para convertirlo en una app de Power Apps aprobada por TI.' },
    ],
  },
  repaso: [
    ['¿Cómo empieza un artefacto al crearlo?', 'Privado; solo se comparte si tú lo decides.'],
    ['¿Quién paga el uso de IA de un artefacto compartido?', 'Cada persona que lo usa, con su propio plan.'],
    ['¿Cuándo tiene sentido una web propia?', 'Cuando la usarán clientes o la vas a vender, o hay una razón que las herramientas internas no cubren.'],
    ['¿Qué hace falta antes de abrir un prototipo a todo el departamento?', 'Decidir dónde vive, pasar por TI y protección de datos, y nombrar un responsable.'],
  ],
  masAlla: [
    ['Almacenamiento de artefactos', 'En planes de pago, un artefacto puede guardar datos de cada usuario o compartidos, con límites por defecto (100 MB y 25.000 documentos). En el plan gratuito no hay almacenamiento.'],
    ['Fuera de la organización', 'Quien abre un artefacto con solo el enlace ve menos: las partes que usan Claude o conexiones no funcionan para él.'],
  ],
  glosario: [
    ['Artefacto', 'Página creada con Claude que se puede compartir y usar.'],
    ['Power Apps', 'Herramienta de Microsoft para crear apps de empresa con poco código.'],
    ['Prueba de concepto', 'Versión mínima para comprobar que una idea funciona antes de construirla en serio.'],
    ['Mínimo privilegio', 'Dar solo el acceso imprescindible para la tarea.'],
  ],
  fuentes: [
    ['Claude Help Center · Share artifacts', 'https://support.claude.com/en/articles/9547008-share-artifacts'],
    ['Claude Help Center · What are artifacts and how do I use them?', 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them'],
    ['Microsoft Learn · Power Apps overview', 'https://learn.microsoft.com/en-us/power-apps/powerapps-overview'],
  ],
};
