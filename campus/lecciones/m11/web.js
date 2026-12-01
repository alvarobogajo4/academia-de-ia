// Lección 11.1 · Cómo funciona una web o una app — formato v7 (docs/plan-v7.md; migrada el 2026-11-29).
// Encargo que recorre la lección: tu equipo quiere una app para pedir vacaciones y permisos (datos ficticios); antes de
// encargarla hay que nombrar sus piezas. Caso real: este campus.
// Fuentes verificadas el 2026-11-26: MDN «How the web works» y Cloudflare Pages docs.
window.LECCIONES_V5['11-01'] = {
  id: '11-01', modulo: '11', orden: 1, formato: 7,
  titulo: 'Cómo funciona una web o una app',
  subtitulo: 'Navegador, servidor, base de datos y servicios: las piezas que tienes que saber nombrar para decidir y encargar',
  minutos: 24, minPractica: 20, dominios: ['D1'],
  aprender: [
    ['Nombrar las piezas', 'Navegador (cliente), servidor, base de datos y servicios externos.'],
    ['Entender una petición', 'Qué pasa desde que escribes una dirección hasta que ves la página.'],
    ['Leer una arquitectura', 'Cómo está montada esta academia, pieza a pieza.'],
  ],

  apertura: {
    encargo: [
      'Tu equipo está harto de pedir las vacaciones por correo y de llevar el control en una hoja de cálculo que siempre está desactualizada. Tu responsable te pide <strong>«una app para pedir vacaciones y permisos»</strong>: la persona solicita, su responsable aprueba y RR. HH. lo ve todo.',
      'Vas a encargarla a un agente o a un proveedor, pero antes tienes que saber de qué está hecha. Tu primer impulso es pedir «una web de vacaciones» y dejar que decidan ellos.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué tienes que saber antes de encargarla?',
        o: [
          ['Nada técnico: eso lo decide quien la construya', false, 'Decidirá por ti dónde se guardan los datos de ausencias y quién entra. Son decisiones de negocio y de protección de datos.'],
          ['Sus piezas: qué se sirve, dónde se guardan los datos y quién entra', true, 'Con las piezas nombradas puedes decidir, encargar y revisar. Sesiones 1 a 3.'],
          ['El lenguaje de programación que usarán', false, 'Es una decisión técnica que no cambia lo que necesitas saber para encargarla.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Petición', minutos: 8,
      titulo: 'Qué pasa cuando abres una página',
      pregunta: '¿Cómo llega una web a tu pantalla?',
      problema: 'Para hablar con quien construya la app necesitas un vocabulario mínimo: qué es el navegador, qué es el servidor y qué viaja entre ellos.',
      idea: [
        'Toda web funciona igual: tu <strong>navegador</strong> (el cliente) pide algo a un <strong>servidor</strong>, y el servidor responde. Para encontrarlo, el nombre (vacaciones.ejemplo.com) se traduce a una dirección con el <strong>DNS</strong>, la «agenda» de internet. La conversación usa <strong>HTTP</strong>; con <strong>HTTPS</strong> va cifrada y nadie puede leerla por el camino.',
        'Lo importante para ti: <strong>todo lo que llega al navegador lo puede leer el usuario</strong>. Si una página «esconde» los datos de otros empleados, pero se los ha enviado, cualquiera con un poco de maña los ve. La protección de verdad está antes, en el servidor.',
      ],
      porDentro: [
        'El servidor responde con un código que te ayudará a entender lo que te cuente un agente: 200 (bien), 404 (no existe), 403 (prohibido), 503 (no disponible). Cuando algo falla, el código suele decir dónde mirar.',
        'Por eso esta academia no sirve las lecciones en abierto ni envía ninguna clave secreta a la web: lo que llega al navegador se considera público (lección 09.5).',
      ],
      dilo: {
        termino: 'Arquitectura cliente-servidor', en: 'client-server architecture',
        define: 'Modelo en el que un programa cliente (el navegador o la app) pide datos o acciones a un servidor, que decide qué responde; la seguridad se impone en el servidor, no en el cliente.',
        equipo: 'La pantalla solo muestra lo que el servidor le manda; lo importante se protege antes.',
        tecnico: 'Cliente en el navegador sobre HTTPS; autorización y validación en el servidor, nunca solo en el front.',
        direccion: 'Los datos se protegen donde se guardan, no en la pantalla.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'La app oculta en pantalla las solicitudes de otros equipos, pero las recibe todas. ¿Es seguro?',
          o: [
            ['Sí: el usuario no las ve', false, 'Las ha recibido el navegador; cualquiera puede leerlas con las herramientas del propio navegador.'],
            ['No: lo que llega al navegador es legible; el servidor solo debe enviar lo que esa persona puede ver', true, 'La protección va en el servidor.'],
            ['Sí, si la web usa HTTPS', false, 'HTTPS protege el camino, no decide qué datos se envían a quién.'],
          ] },
      ],
      llevate: 'El navegador pide y el servidor responde; HTTPS cifra el camino. Todo lo que llega al navegador es legible: se protege antes.',
    },
    {
      id: 's2', corto: 'Estática o no', minutos: 8,
      titulo: 'Lo igual para todos y lo que cambia',
      pregunta: '¿Necesita mi app una base de datos?',
      problema: 'La app de vacaciones tiene una parte que es igual para todos (la política de permisos) y otra que cambia cada día (las solicitudes de cada persona).',
      idea: [
        'Una web <strong>estática</strong> entrega archivos iguales para todos: una guía de bienvenida, la política de permisos. Se aloja barata y casi no se rompe. Una web <strong>dinámica</strong> necesita además una <strong>base de datos</strong> (lo que cambia: solicitudes, aprobaciones) y <strong>lógica</strong> que decide quién ve y hace qué.',
        'La primera pregunta para encargar cualquier app es esa: <strong>qué es igual para todos y qué cambia</strong>. Lo igual puede ser estático; lo que cambia, y sobre todo lo que es de cada persona, necesita base de datos, inicio de sesión y reglas.',
      ],
      porDentro: [
        'Esta academia combina las dos: la carcasa es estática (se publica en Cloudflare Pages) y los datos de cada alumno viven en un servicio con inicio de sesión (Supabase). Separarlo así hace que la parte pública sea barata y que la parte con datos tenga sus propias protecciones.',
        'Cada pieza dinámica añade algo que mantener: copias de seguridad, permisos, actualizaciones. Por eso conviene que la app sea tan estática como se pueda.',
      ],
      dilo: {
        termino: 'Web estática y web dinámica', en: 'static vs. dynamic site',
        define: 'Una web estática sirve los mismos archivos a todos; una dinámica genera el contenido según el usuario y los datos guardados, lo que exige base de datos y lógica en el servidor.',
        equipo: 'La política de permisos puede ser una página fija; las solicitudes necesitan base de datos.',
        tecnico: 'Front estático en CDN y back-end con base de datos y autenticación para los datos por usuario.',
        direccion: 'Solo pagamos y mantenemos infraestructura para la parte que la necesita.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué necesita cada parte de la app?',
          cajas: ['Estática', 'Base de datos e inicio de sesión'],
          items: [
            ['La política de vacaciones y permisos', 0, 'Igual para todos.'],
            ['Las solicitudes de cada persona', 1, 'Cambia y es de cada uno.'],
            ['Las preguntas frecuentes', 0, 'Igual para todos.'],
            ['Las aprobaciones del responsable', 1, 'Cambia y depende de quién eres.'],
          ] },
      ],
      llevate: 'Lo igual para todos puede ser estático; lo que cambia y es de cada persona necesita base de datos, inicio de sesión y reglas.',
    },
    {
      id: 's3', corto: 'Piezas', minutos: 8,
      recuerda: { h: 'piezas',
        p: "«Una app para pedir vacaciones» no dice casi nada. Según 02.1, ¿qué le falta a ese encargo?",
        r: "Sus piezas: para qué y para quién, qué debe hacer, con qué material y con qué límites. Esta sesión añade las piezas técnicas que hay que nombrar." },
      titulo: 'Nombrar las piezas antes de encargar',
      pregunta: '¿Cómo describo la app para que se pueda decidir dónde y cómo construirla?',
      problema: '«Una app para pedir vacaciones» no dice dónde se guardan las ausencias, quién entra ni qué datos de personas toca.',
      idea: [
        'Antes de encargar una app, <strong>nombra sus piezas</strong>: dónde se <strong>aloja</strong> (sirve los archivos), cómo se <strong>entra</strong> (inicio de sesión), dónde se <strong>guardan los datos</strong> (base de datos), qué <strong>servicios externos</strong> usa (correo, IA, pagos) y dónde vive el <strong>código</strong>.',
        'Con las piezas nombradas, la conversación con TI o con un proveedor cambia: ya no es «hazme una web», sino «entrada con la cuenta de la empresa, datos en una lista de SharePoint, cada responsable ve solo su equipo, sin datos de salud». Eso se puede decidir, presupuestar y revisar.',
      ],
      visual: { tipo: 'tabla', titulo: 'Las piezas de esta academia', ancho: 660, cab: ['Pieza', 'Qué hace', 'En esta academia'], filas: [
        ['Alojamiento', 'Sirve los archivos', 'Cloudflare Pages (la carcasa, sin lecciones)'],
        ['Inicio de sesión', 'Comprueba quién eres', 'Supabase Auth, solo por invitación'],
        ['Base de datos y almacén', 'Guarda lo que cambia y los archivos protegidos', 'Supabase: progreso y lecciones, solo con sesión'],
        ['Código fuente', 'Historia de todos los cambios', 'GitHub (repositorio privado)'],
      ] },
      porDentro: [
        'Nombrar las piezas también descubre preguntas que nadie había hecho: ¿qué pasa con el acceso cuando alguien deja la empresa?, ¿quién hace las copias de seguridad?, ¿dónde están físicamente los datos? Son las que hará TI.',
        'Para una app solo de la empresa, muchas piezas ya existen y están aprobadas (la cuenta de Microsoft, SharePoint, Power Apps). La lección 11.4 trata de elegir entre ellas y una web propia.',
      ],
      dilo: {
        termino: 'Diagrama de arquitectura', en: 'architecture diagram',
        define: 'Descripción de las piezas de un sistema (alojamiento, autenticación, datos, servicios externos) y de cómo se comunican, usada para decidir, presupuestar y revisar.',
        equipo: 'Antes de pedirla, apuntamos de qué piezas está hecha la app.',
        tecnico: 'Hosting estático, IdP corporativo, almacén de datos con autorización por fila y servicios externos inventariados.',
        direccion: 'Sabemos qué compone la herramienta, qué cuesta y quién responde de cada parte.',
      },
      comprueba: [
        { tipo: 'detectar', p: '¿Qué línea de esta descripción de la app falta concretar?',
          lineas: [
            'App de vacaciones y permisos para el equipo de 40 personas.',
            'Entrada con la cuenta de Microsoft de la empresa.',
            'Las solicitudes se guardan en algún sitio.',
            'Cada responsable ve solo las de su equipo; RR. HH. ve todas.',
            'Sin datos de salud: el motivo del permiso, solo para la persona y RR. HH.',
          ],
          fallo: 2, porque: '«En algún sitio» es la pieza que más importa: dónde viven los datos de ausencias, quién los protege y quién hace las copias.',
          arreglo: 'Las solicitudes se guardan en una lista de SharePoint del departamento, con permisos por equipo.' },
      ],
      llevate: 'Antes de encargar: alojamiento, inicio de sesión, base de datos, servicios externos y código. Cada pieza con su porqué.',
    },
  ],

  taller: {
    intro: 'Primero, una idea vaga para convertir en piezas. Después, el esquema de una app de tu equipo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta idea como una descripción con sus piezas.',
        original: 'Quiero una web para que mi equipo vea sus indicadores.',
        modelo: 'App interna para los 12 responsables de área del departamento.\nEntrada con la cuenta de Microsoft de la empresa.\nDatos: indicadores agregados por área (sin datos personales), en una lista de SharePoint que se actualiza cada mes.\nCada responsable ve solo su área; RR. HH. ve todas.\nSin servicios externos de IA por ahora.\nCódigo y cambios, en el repositorio del equipo.',
        mira: [
          'Para quién y cuántas personas.',
          'Cómo se entra.',
          'Dónde están los datos y que no son personales.',
          'Quién ve qué y qué servicios externos usa.',
        ] },
    ],
  },

  practica: [
    ['Dibuja una app que uses', 'Elige una herramienta de tu empresa y rellena la tabla de piezas: qué crees que hay detrás.', 10],
    ['Tu idea en piezas', 'Con la plantilla, pide a Claude el esquema de una app para tu equipo y revísalo.', 10],
  ],
  entregable: {
    titulo: 'La ficha de piezas de una app de tu equipo',
    enunciado: 'Elige una app que tu equipo necesite (vacaciones y permisos, un panel de indicadores, un seguimiento de onboarding) y describe sus piezas antes de encargarla, con datos ficticios. Después, revísala con el prompt de abajo y marca tu nivel en cada criterio.',
    entrega: [
      'Qué parte es igual para todos y qué parte cambia y es de cada persona.',
      'La tabla de piezas: alojamiento, inicio de sesión, datos, servicios externos y código, con su porqué.',
      'Tres preguntas que te haría TI y tu respuesta.',
    ],
    rubrica: [
      ['Piezas', '«Una web».', 'Las cinco piezas nombradas.', 'Y cada una con su porqué y su alternativa descartada.'],
      ['Datos', 'No dice dónde se guardan.', 'Dónde se guardan y si son personales.', 'Y separa los datos sensibles con su propio acceso.'],
      ['Seguridad', 'Protege en la pantalla.', 'Sabe que lo que llega al navegador es legible.', 'Y dice dónde se impone quién ve qué.'],
    ],
    revisar: 'Actúa como responsable de TI que recibe la propuesta de una app interna de RR. HH. Evalúa mi ficha de piezas con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí la ficha de piezas]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pieza me pedirías aclarar antes de aprobarla.',
  },

  errores: [
    ['Confundir alojamiento con base de datos.', 'Uno sirve archivos; la otra guarda datos.'],
    ['Pensar que «web» implica pública.', 'Puede requerir inicio de sesión de la empresa.'],
    ['Proteger datos ocultándolos en pantalla.', 'El servidor solo envía lo que cada uno puede ver.'],
    ['Encargar sin nombrar piezas.', 'Tabla de piezas antes.'],
  ],
  esencial: {
    resumen: [
      'Navegador pide, servidor responde; DNS traduce el nombre; HTTPS cifra el camino.',
      'Lo que llega al navegador es legible: la protección va en el servidor.',
      'Estática: igual para todos. Dinámica: además base de datos, inicio de sesión y lógica.',
      'Piezas: alojamiento, inicio de sesión, base de datos, servicios externos y código.',
    ],
    tabla: { titulo: 'Si la app…', cab: ['Si la app…', 'Necesita'], filas: [
      ['Muestra lo mismo a todos', 'Solo alojamiento (web estática).'],
      ['Guarda datos que cambian', 'Base de datos.'],
      ['Cada persona ve lo suyo', 'Inicio de sesión y reglas por usuario (lección 11.2).'],
      ['Cobra', 'Pasarela de pagos (lección 11.3).'],
      ['Es solo para la empresa', 'Mira primero las herramientas internas (lección 11.4).'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Esquema de arquitectura de una idea', uso: 'Para entender qué piezas necesita una app antes de encargarla.',
        texto: 'Quiero [idea en una frase] para [quién: yo / mi equipo / toda la empresa / clientes].\nGuardará [qué datos; ¿personales?].\nExplícamelo como a alguien que no programa:\n1. Qué piezas necesita (alojamiento, inicio de sesión, base de datos, pagos, IA) y por qué cada una.\n2. Dos opciones para montarlo (una con herramientas de Microsoft 365 y otra propia), con ventajas, riesgos y coste aproximado.\n3. Qué preguntaría TI o seguridad.' },
    ],
  },
  repaso: [
    ['¿Qué hace el DNS?', 'Traduce el nombre de una web a la dirección del servidor.'],
    ['¿Por qué no basta con ocultar datos en la pantalla?', 'Porque lo que llega al navegador lo puede leer el usuario; el servidor solo debe enviar lo que cada uno puede ver.'],
    ['¿Qué diferencia una web estática de una dinámica?', 'La estática sirve archivos iguales para todos; la dinámica guarda y muestra datos que cambian según quién eres.'],
    ['¿Qué cinco piezas nombras antes de encargar una app?', 'Alojamiento, inicio de sesión, base de datos, servicios externos y código.'],
  ],
  masAlla: [
    ['Cloudflare Pages', 'Publica webs en una red global y se conecta a GitHub: cada cambio subido se publica solo. Es lo que usa esta academia para su carcasa.'],
    ['Códigos de respuesta', '200, 404, 403 y 503 son los que más verás. Cuando un agente te diga «da un 403», ya sabes que es un problema de permisos, no de que no exista.'],
  ],
  glosario: [
    ['Cliente', 'El navegador o la app que pide información.'],
    ['Servidor', 'El ordenador que responde y decide qué información entrega.'],
    ['DNS', 'Sistema que traduce nombres de web en direcciones.'],
    ['HTTPS', 'Versión cifrada de HTTP.'],
    ['Web dinámica', 'Web que genera el contenido según el usuario y los datos guardados.'],
  ],
  fuentes: [
    ['MDN · How the web works', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works'],
    ['Cloudflare Pages', 'https://developers.cloudflare.com/pages/'],
  ],
};
