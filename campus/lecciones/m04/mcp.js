// Lección 04.5 · MCP por dentro — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: conectar Claude a la réplica de la base de datos de RR. HH. con un servidor MCP.
// Fuentes verificadas el 2026-11-27: modelcontextprotocol.io · Introduction (analogía USB-C) y Architecture (anfitrión, un cliente
// por servidor; herramientas, recursos y prompts; elicitation; roots y sampling obsoletos desde la versión 2026-07-28;
// transportes stdio y Streamable HTTP; OAuth recomendado; JSON-RPC 2.0).
window.LECCIONES_V5['04-05'] = {
  id: '04-05', modulo: '04', orden: 5, formato: 7,
  titulo: 'MCP por dentro',
  subtitulo: 'El estándar que conecta Claude con otros sistemas: anfitrión, cliente, servidor y lo que cada servidor ofrece',
  minutos: 25, minPractica: 20, dominios: ['D4'],
  aprender: [
    ['Conocer las piezas', 'Anfitrión, cliente y servidor, y quién habla con quién.'],
    ['Distinguir lo que ofrece un servidor', 'Herramientas, recursos y plantillas de instrucciones.'],
    ['Evaluar un servidor antes de conectarlo', 'Origen, local o remoto, qué puede escribir y con qué credenciales.'],
  ],

  apertura: {
    encargo: [
      'TI ha creado una <strong>réplica de la base de datos de RR. HH.</strong> (una copia de lo que hay en el sistema de RR. HH., actualizada cada noche) para los análisis. Un compañero propone conectarla a Claude Code para preguntar en lenguaje natural: «¿cuál fue la rotación por área el último trimestre?».',
      'Ha encontrado en internet un <strong>servidor MCP</strong> para bases de datos con muchas estrellas en GitHub. Las instrucciones dicen: «instálalo y dale la cadena de conexión con tu usuario». Tu usuario de base de datos puede leer y escribir en todas las tablas.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Qué es lo más importante antes de conectarlo?',
        o: [
          ['Que el servidor sea popular y tenga buenas valoraciones', false, 'La popularidad no dice qué puede hacer con tus datos ni quién lo mantiene.'],
          ['Revisar qué herramientas ofrece y cuáles escriben, y conectarlo con un usuario de solo lectura sobre vistas sin datos personales', true, 'El límite se pone en el propio sistema, no solo en Claude. Sesión 3.'],
          ['Probarlo primero con tu usuario y ya se ajustará después', false, 'Tu usuario puede escribir en todo: probar así ya es el riesgo.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Las piezas', minutos: 8,
      recuerda: { h: 'permisos',
        p: "Un compañero propone «instalar el plugin de base de datos». Según 04.1, ¿qué tienes que saber de cada herramienta antes de conectarlo?",
        r: "Cuáles solo leen y cuáles escriben, envían o borran. Leer, permitido; escribir, con aprobación; lo que no hace falta, bloqueado." },
      titulo: 'Un estándar, tres papeles',
      pregunta: '¿Qué es MCP y quién habla con quién?',
      problema: 'Tu compañero dice «instalamos el plugin de base de datos para Claude». Para decidir con criterio, necesitas saber qué piezas intervienen y dónde está cada una.',
      idea: [
        '<strong>MCP</strong> (Model Context Protocol) es un estándar abierto para conectar aplicaciones de IA con sistemas externos. Su documentación lo compara con un <strong>puerto USB-C</strong>: una forma común de enchufar cualquier cosa. Los conectores de Claude (lección 04.1) y los servidores que añades a Claude Code son MCP.',
        'Hay tres papeles. El <strong>anfitrión</strong> es la aplicación de IA que usas (Claude Code, Claude Desktop). Por cada servidor, el anfitrión crea un <strong>cliente</strong>, con una conexión propia. Y el <strong>servidor</strong> es el programa que da acceso a un sistema: tu base de datos, tus archivos, una aplicación de la empresa.',
      ],
      visual: { tipo: 'flujo', titulo: 'Cómo se conectan las piezas', items: [
        ['Anfitrión', 'Claude Code o Claude Desktop: la aplicación que usas.'],
        ['Cliente', 'Uno por servidor, creado por el anfitrión.'],
        ['Servidor', 'El programa que da acceso a un sistema.'],
        ['Sistema', 'La réplica de la base de datos de RR. HH.'],
      ] },
      porDentro: [
        'Por dentro, cliente y servidor se intercambian mensajes con un formato estándar (<strong>JSON-RPC 2.0</strong>): «¿qué herramientas tienes?», «ejecuta esta con estos parámetros», «aquí está el resultado». Como el formato es común, el mismo servidor sirve para cualquier anfitrión compatible.',
        'Por eso no es «un plugin de Claude»: es un estándar. El mismo servidor de base de datos funcionaría con Claude Code, Claude Desktop u otras aplicaciones que hablen MCP. Y lo que decide qué puede hacer con tus datos no es Claude, sino el servidor y las credenciales que le des.',
      ],
      dilo: {
        termino: 'Protocolo estándar', en: 'open standard protocol',
        define: 'Conjunto público de reglas de comunicación que permite a sistemas de distintos fabricantes interoperar sin integraciones a medida; en este caso, entre aplicaciones de IA y sistemas externos.',
        equipo: 'MCP es como un enchufe común: el mismo servidor sirve para varias aplicaciones de IA.',
        tecnico: 'Arquitectura cliente-servidor sobre JSON-RPC 2.0; el anfitrión mantiene un cliente por servidor conectado.',
        direccion: 'Usamos un estándar abierto, así que no dependemos de un único proveedor para conectar nuestros sistemas.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'En tu caso, ¿qué papel tiene cada pieza?',
          cajas: ['Anfitrión', 'Servidor', 'Sistema'],
          items: [
            ['Claude Code en tu portátil', 0, 'La aplicación de IA que usas.'],
            ['El programa de GitHub que da acceso a bases de datos', 1, 'Traduce las peticiones a consultas.'],
            ['La réplica de la base de datos de RR. HH.', 2, 'Donde están los datos.'],
            ['Claude Desktop, si lo conectaras también', 0, 'Otro anfitrión: el mismo servidor le serviría.'],
          ] },
      ],
      llevate: 'MCP es un estándar: anfitrión (la app) → un cliente por servidor → servidor → sistema. Lo que puede hacer lo deciden el servidor y sus credenciales.',
    },
    {
      id: 's2', corto: 'Qué ofrece', minutos: 9,
      titulo: 'Herramientas, recursos y prompts; local o remoto',
      pregunta: '¿Qué me da un servidor y dónde se ejecuta?',
      problema: 'La documentación del servidor dice que ofrece «tools» (consultar, insertar, actualizar, borrar), «resources» (el esquema de las tablas) y un «prompt» de análisis. Y que se ejecuta «localmente vía stdio».',
      idea: [
        'Un servidor ofrece tres cosas. <strong>Herramientas</strong>: funciones que la IA puede llamar (consultar, insertar). <strong>Recursos</strong>: datos de contexto que puede leer (el esquema de las tablas). Y <strong>prompts</strong>: plantillas de instrucciones reutilizables. Las herramientas son las que <strong>actúan</strong>: ahí está el riesgo.',
        'Además, puede ser <strong>local</strong> o <strong>remoto</strong>. Uno local (transporte stdio) es un programa que se ejecuta en tu ordenador. Uno remoto (Streamable HTTP) es un servicio por internet; para estos, el estándar recomienda <strong>OAuth</strong> para la autenticación, en lugar de claves fijas.',
      ],
      porDentro: [
        'El cliente también puede ofrecer cosas al servidor. La que sigue vigente es <strong>elicitation</strong>: el servidor puede pedir información al usuario a través del cliente (por ejemplo, confirmar un dato). Otras dos, <strong>roots</strong> y <strong>sampling</strong>, quedaron obsoletas en la versión del protocolo de julio de 2026.',
        'Un servidor local es, a todos los efectos, <strong>un programa que instalas</strong> y que se ejecuta con tus permisos en tu ordenador. Puede leer tus archivos como cualquier otro programa. Por eso su origen importa tanto como el de cualquier software.',
      ],
      dilo: {
        termino: 'Superficie de herramientas', en: 'tool surface',
        define: 'Conjunto de acciones que un servidor pone a disposición de la IA; cuanto mayor y más capaz de escribir o borrar, mayor el riesgo y más importante limitarla.',
        equipo: 'De este servidor solo necesitamos «consultar»; insertar, actualizar y borrar sobran.',
        tecnico: 'Revisamos las tools expuestas y bloqueamos las de escritura; los resources (esquema) son de lectura.',
        direccion: 'La IA solo podrá consultar la base de datos, nunca modificarla.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Lo que ofrece el servidor de base de datos. ¿Qué es cada cosa?',
          cajas: ['Herramienta de lectura', 'Herramienta de escritura', 'Recurso'],
          items: [
            ['consultar(sql): ejecuta una consulta SELECT', 0, 'Lee datos.'],
            ['actualizar(tabla, valores): modifica filas', 1, 'Cambia datos: bloquear.'],
            ['El esquema de las tablas y sus columnas', 2, 'Contexto que Claude puede leer.'],
            ['borrar(tabla, condición)', 1, 'Borra datos: bloquear.'],
          ] },
      ],
      llevate: 'Herramientas (actúan), recursos (contexto) y prompts (plantillas). Local = un programa en tu ordenador; remoto = un servicio, idealmente con OAuth.',
    },
    {
      id: 's3', corto: 'Evaluar', minutos: 8,
      recuerda: { h: 'imponer',
        p: "Has bloqueado en Claude las herramientas de escritura, pero el usuario que conecta puede escribir en todo. Según 05.2, ¿dónde va el límite que no puede fallar?",
        r: "En el sistema: lo que aplica el sistema no se pasa por alto. Aquí, unas credenciales que solo puedan leer lo necesario." },
      titulo: 'El límite se pone en el sistema',
      pregunta: '¿Cómo decido si conecto un servidor y con qué credenciales?',
      problema: 'Bloqueas en Claude las herramientas de escritura del servidor. Tu compañero dice: «ya está, entonces puede usar mi usuario». Tu usuario puede escribir en todas las tablas y leer los salarios.',
      idea: [
        'Bloquear herramientas en Claude es una capa, pero no la única. El límite fuerte se pone en el <strong>propio sistema</strong>: un usuario de base de datos de <strong>solo lectura</strong>, con acceso solo a <strong>vistas agregadas</strong> sin columnas personales. Así, aunque el servidor tuviera un fallo o una herramienta no prevista, el sistema no le dejaría hacer más.',
        'Antes de conectar cualquier servidor, una revisión breve: quién lo mantiene y si es <strong>oficial</strong>; si es local o remoto; cómo se autentica; qué herramientas escriben; con qué credenciales se conecta; y qué datos personales alcanza. Si existe un conector oficial, úsalo antes que uno de terceros.',
      ],
      porDentro: [
        'Es la misma <strong>defensa en profundidad</strong> de la lección 05.1: permisos en Claude, credenciales mínimas en el sistema y vistas que no exponen lo que no hace falta. Cada capa cubre el fallo de otra.',
        'Hay un efecto secundario útil: con vistas agregadas, las consultas de Claude no pueden devolver filas de personas aunque se lo pidan. El riesgo de que un resultado acabe en un informe con datos identificables desaparece en origen.',
      ],
      dilo: {
        termino: 'Cuenta de servicio de solo lectura', en: 'read-only service account',
        define: 'Credencial creada específicamente para una integración, con permisos únicamente de consulta y limitados a los objetos imprescindibles, en lugar de reutilizar la cuenta de una persona.',
        equipo: 'Claude no se conecta con nuestro usuario: tiene uno propio que solo puede leer vistas agregadas.',
        tecnico: 'Credencial dedicada con SELECT sobre vistas agregadas, sin acceso a tablas base ni columnas personales; herramientas de escritura bloqueadas en el anfitrión.',
        direccion: 'La IA solo puede consultar datos agregados, con una cuenta propia y auditable.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tu plan para conectar el servidor. Un paso deja el riesgo abierto. ¿Cuál?',
          lineas: [
            'Comprobar quién mantiene el servidor y si hay uno oficial del proveedor de la base de datos.',
            'Bloquear en Claude las herramientas de insertar, actualizar y borrar.',
            'Conectarlo con mi usuario personal, que ya tiene acceso a todo.',
            'Dar acceso solo a las vistas agregadas de rotación y plantilla.',
          ],
          fallo: 2,
          porque: 'Tu usuario puede escribir y leer salarios: si algo falla en el servidor, el sistema no lo frena.',
          arreglo: 'Pedir a TI una cuenta de servicio de solo lectura sobre las vistas agregadas.' },
      ],
      llevate: 'Antes de conectar: origen, local o remoto, autenticación y herramientas de escritura. Y el límite fuerte, en el sistema: credenciales de solo lectura sobre vistas agregadas.',
    },
  ],

  taller: {
    intro: 'Primero, una petición a TI para mejorar. Después, la ficha de un servidor real.',
    comprueba: [
      { tipo: 'mejorar', p: 'Reescribe esta petición a TI para conectar Claude a la base de datos.',
        original: 'Hola, ¿me podéis dar acceso a la base de datos de RR. HH. para conectarla a Claude con un servidor MCP que he encontrado?',
        modelo: 'Hola. Queremos consultar indicadores de rotación y plantilla con Claude Code mediante MCP.\nPropuesta:\n- Servidor: [nombre], mantenido por [organización]; local (stdio).\n- Cuenta de servicio dedicada, de solo lectura, sobre las vistas agregadas v_rotacion_area y v_plantilla_mes (sin columnas personales).\n- En Claude, bloqueadas las herramientas de escritura del servidor.\n¿Podéis revisar el servidor y crear la cuenta? Si preferís un conector oficial, lo usamos.',
        mira: [
          'Explica para qué y con qué servidor, y quién lo mantiene.',
          'Pide una cuenta de servicio, no acceso para tu usuario.',
          'Solo lectura y solo vistas agregadas.',
          'Deja a TI la revisión y abre la puerta a la opción oficial.',
        ] },
    ],
  },

  practica: [
    ['Mapa MCP', 'Para un sistema de tu trabajo (el HRIS, SharePoint, una base de datos), dibuja anfitrión, cliente, servidor y sistema, y marca si sería local o remoto.', 10],
    ['Revisa un servidor', 'Abre la documentación de un conector y clasifica sus herramientas en lectura y escritura.', 10],
  ],
  entregable: {
    titulo: 'La ficha de revisión de un servidor MCP',
    enunciado: 'Elige un servidor MCP o un conector que podrías usar en tu trabajo (para una base de datos, SharePoint, tu gestor de tareas) y rellena su ficha de revisión, con la decisión final y sus condiciones.',
    entrega: [
      'La ficha: quién lo mantiene, local o remoto, autenticación y herramientas de lectura y escritura.',
      'Las credenciales con que se conectaría y qué datos personales alcanzaría.',
      'La decisión (conectar o no) y las condiciones.',
    ],
    rubrica: [
      ['Origen', 'No lo mira.', 'Sabe quién lo mantiene y si es oficial.', 'Y busca una alternativa oficial antes de decidir.'],
      ['Herramientas', 'No las revisa.', 'Separa lectura y escritura y bloquea esta última.', 'Y explica qué podría hacer cada herramienta de escritura.'],
      ['Credenciales', 'Usa su usuario personal.', 'Credencial de solo lectura.', 'Y limitada a vistas o carpetas sin datos personales.'],
    ],
    revisar: 'Actúa como arquitecto de seguridad de TI. Evalúa la ficha de revisión de este servidor MCP con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<ficha>\n[pega aquí la ficha y la decisión]\n</ficha>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué pregunta harías tú al equipo que lo propone.',
  },

  errores: [
    ['Instalar servidores sin revisar su origen.', 'Oficiales o revisados; un servidor local es un programa más.'],
    ['Dar acceso de escritura «por si acaso».', 'Solo lectura salvo necesidad.'],
    ['Limitar solo en Claude.', 'Limitar también en el sistema: cuenta de solo lectura.'],
    ['Conectar demasiados servidores.', 'Cada uno añade herramientas y contexto.'],
  ],
  esencial: {
    resumen: [
      'MCP = estándar abierto para conectar IA con sistemas: anfitrión → un cliente por servidor → servidor → sistema.',
      'Un servidor ofrece herramientas (actúan), recursos (contexto) y prompts (plantillas).',
      'Local (stdio): un programa en tu ordenador. Remoto (Streamable HTTP): un servicio, con OAuth recomendado.',
      'El límite fuerte, en el sistema: cuenta de servicio de solo lectura sobre vistas sin datos personales.',
    ],
    tabla: { titulo: 'Al conectar un servidor, si…', cab: ['Si…', 'Elige'], filas: [
      ['Los datos están en tu ordenador', 'Servidor local (stdio).'],
      ['Es un servicio en la nube', 'Servidor remoto (Streamable HTTP), idealmente con OAuth.'],
      ['Existe un conector oficial', 'Úsalo antes que uno de terceros.'],
      ['Necesitas solo consultar', 'Credenciales de solo lectura en el sistema.'],
      ['Hay datos personales', 'Vistas agregadas sin columnas identificativas.'],
      ['Necesitas tu propio servidor', 'Diseña sus herramientas con la lección 06.10.'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de revisión de un servidor MCP', uso: 'Antes de conectar cualquier servidor.',
        texto: 'Servidor: [nombre] · Mantenido por: [organización] · ¿Oficial?: [sí/no]\nTipo: [local (stdio) / remoto (Streamable HTTP)]\nAutenticación: [OAuth / clave / ninguna]\nHerramientas de lectura: [...]\nHerramientas de escritura: [...] → ajuste: [bloquear / pedir aprobación]\nCredenciales en el sistema: [cuenta de servicio de solo lectura / otra]\nDatos personales accesibles: [sí/no; cuáles]\nDecisión: [conectar / no conectar], porque [motivo]' },
    ],
  },
  repaso: [
    ['¿Qué papeles hay en MCP?', 'Anfitrión (la aplicación de IA), cliente (uno por servidor) y servidor (da acceso a un sistema).'],
    ['¿Qué tres cosas puede ofrecer un servidor?', 'Herramientas, recursos y plantillas de instrucciones (prompts).'],
    ['¿Qué diferencia un servidor local de uno remoto?', 'El local se ejecuta en tu ordenador (stdio); el remoto es un servicio por internet (Streamable HTTP).'],
    ['¿Dónde se pone el límite fuerte de acceso?', 'En el propio sistema: una cuenta de servicio de solo lectura sobre vistas sin datos personales.'],
  ],
  masAlla: [
    ['MCP en Claude Code: ámbitos', 'Un servidor se añade con uno de tres ámbitos: local (solo tú, en este proyecto), project (en el archivo .mcp.json del repositorio, para todo el equipo) o user (tú, en todos tus proyectos). También puedes darlo solo a subagentes concretos (lección 06.5).'],
    ['Claves fuera del repositorio', 'En .mcp.json puedes escribir ${NOMBRE_VARIABLE} en lugar de una clave: se sustituye al arrancar y la clave no queda en el repositorio.'],
    ['Muchos servidores sin llenar el contexto', 'Claude Code puede cargar las definiciones de las herramientas solo cuando hacen falta, en lugar de todas al inicio. Aun así, conecta solo los servidores que uses.'],
  ],
  glosario: [
    ['MCP', 'Model Context Protocol: estándar para conectar aplicaciones de IA con sistemas externos.'],
    ['Anfitrión', 'Aplicación de IA que se conecta a servidores MCP.'],
    ['Servidor MCP', 'Programa que ofrece herramientas, recursos y prompts de un sistema.'],
    ['Cuenta de servicio', 'Credencial propia de una integración, con permisos mínimos.'],
  ],
  fuentes: [
    ['MCP · Introduction', 'https://modelcontextprotocol.io/docs/getting-started/intro'],
    ['MCP · Architecture', 'https://modelcontextprotocol.io/docs/learn/architecture'],
  ],
};
