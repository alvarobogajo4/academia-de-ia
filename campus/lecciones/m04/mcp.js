// Lección 04.5 · MCP por dentro (formato v5: solo datos)
// Fuentes: modelcontextprotocol.io · Introduction y Architecture (verificadas el 2026-11-25).
window.LECCIONES_V5['04-05'] = {
  id: '04-05', modulo: '04', orden: 5,
  titulo: 'MCP por dentro',
  subtitulo: 'El estándar que conecta Claude con otros sistemas: anfitrión, cliente, servidor y lo que cada servidor ofrece',
  minutos: 20, minPractica: 20, dominios: ['D4'],
  aprender: [
    ['Conocer las piezas', 'Anfitrión, cliente y servidor, y quién habla con quién.'],
    ['Distinguir lo que ofrece un servidor', 'Herramientas, recursos y plantillas de instrucciones.'],
    ['Saber si es local o remoto', 'Un programa en tu ordenador o un servicio en internet.'],
  ],
  idea: {
    texto: [
      '<strong>MCP</strong> (Model Context Protocol) es un estándar abierto para conectar aplicaciones de IA con sistemas externos: datos, herramientas y flujos de trabajo. Su propia documentación lo compara con un puerto USB-C: una forma común de enchufar cualquier cosa. Los conectores de Claude y los servidores que añades a Claude Code son MCP.',
      'Hay tres papeles. El <strong>anfitrión</strong> es la aplicación de IA (Claude Desktop, Claude Code). Por cada servidor, el anfitrión crea un <strong>cliente</strong> con una conexión propia. El <strong>servidor</strong> es el programa que da acceso a un sistema y ofrece tres cosas: <strong>herramientas</strong> (funciones que la IA puede llamar), <strong>recursos</strong> (datos de contexto) y <strong>plantillas de instrucciones</strong> (prompts reutilizables). Puede ser <strong>local</strong> (un programa en tu ordenador) o <strong>remoto</strong> (un servicio por internet).',
    ],
    visual: { tipo: 'flujo', titulo: 'Cómo se conectan las piezas', items: [
      ['Anfitrión', 'Claude Code o Claude Desktop: la aplicación que usas'],
      ['Cliente', 'Uno por servidor, creado por el anfitrión'],
      ['Servidor', 'Programa que da acceso a un sistema (local o remoto)'],
      ['Sistema', 'Base de datos, archivos, una aplicación de la empresa'],
    ] },
  },
  pasos: [
    ['Identifica el sistema', '¿A qué datos o acciones necesita llegar Claude?'],
    ['Busca un servidor existente', 'Directorio de conectores o servidores oficiales del proveedor.'],
    ['Decide local o remoto', 'Local para archivos y herramientas de tu equipo; remoto para servicios en la nube.'],
    ['Revisa lo que ofrece', 'Qué herramientas tiene, cuáles escriben y qué permisos pide.'],
    ['Conéctalo con permisos mínimos', 'Solo las herramientas necesarias y aprobación para escribir.'],
  ],
  regla: 'antes de conectar un servidor MCP, <strong>lee qué herramientas ofrece y qué puede escribir</strong>, como leerías los permisos de una aplicación.',
  antesDespues: [
    ['«Conecta Claude a la base de datos de RR. HH.» con un servidor encontrado en internet y acceso de escritura.',
     'Servidor oficial o revisado, con un usuario de base de datos de solo lectura sobre vistas agregadas, sin columnas personales.',
     'El permiso se limita en el sistema, no solo en Claude'],
    ['Pensar que MCP es «un plugin de Claude».',
     'Entender que es un estándar: el mismo servidor sirve para Claude Code, Claude Desktop y otras aplicaciones compatibles.',
     'Un estándar, muchos anfitriones'],
  ],
  decision: { cab: ['Si…', 'Elige'], filas: [
    ['Los datos están en tu ordenador', 'Servidor local (stdio).'],
    ['Es un servicio en la nube', 'Servidor remoto (HTTP), idealmente con OAuth.'],
    ['Existe un conector oficial', 'Úsalo antes que uno de terceros.'],
    ['Necesitas solo consultar', 'Credenciales de solo lectura en el sistema.'],
    ['Necesitas tu propio servidor', 'Diseña sus herramientas con la lección 06.6.'],
  ] },
  alarma: 'un servidor MCP local es un programa que se ejecuta en tu ordenador con tus permisos. Instalar uno de origen dudoso es como instalar cualquier programa dudoso: puede leer tus archivos.',
  errores: [
    ['Instalar servidores sin revisar su origen.', 'Oficiales o revisados.'],
    ['Dar acceso de escritura «por si acaso».', 'Solo lectura salvo necesidad.'],
    ['Limitar solo en Claude.', 'Limitar también en el sistema (usuario de solo lectura).'],
    ['Conectar demasiados servidores.', 'Cada uno añade herramientas al contexto.'],
  ],
  practica: [
    ['Mapa MCP', 'Para un sistema de tu trabajo (el HRIS, SharePoint, una base de datos), dibuja anfitrión, cliente, servidor y sistema, y marca si sería local o remoto.', 10],
    ['Revisa un servidor', 'Abre la documentación de un conector y clasifica sus herramientas en lectura y escritura.', 10],
  ],
  esencial: {
    resumen: [
      'MCP = estándar abierto para conectar IA con sistemas externos.',
      'Anfitrión (la app) → un cliente por servidor → servidor → sistema.',
      'Un servidor ofrece herramientas, recursos y plantillas de instrucciones.',
      'Local (stdio) en tu equipo; remoto (HTTP) por internet, con OAuth recomendado.',
    ],
    tabla: { titulo: 'Lo que ofrece un servidor', cab: ['Primitiva', 'Qué es'], filas: [
      ['Herramientas', 'Funciones que la IA puede llamar'], ['Recursos', 'Datos de contexto'], ['Prompts', 'Plantillas de instrucciones reutilizables'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Ficha de revisión de un servidor MCP', uso: 'Antes de conectar cualquier servidor.',
        texto: 'Servidor: [nombre] · Mantenido por: [organización] · ¿Oficial?: [sí/no]\nTipo: [local (stdio) / remoto (HTTP)]\nAutenticación: [OAuth / clave / ninguna]\nHerramientas de lectura: [...]\nHerramientas de escritura: [...] → ajuste: [bloquear / pedir aprobación]\nCredenciales en el sistema: [solo lectura / escritura]\nDatos personales accesibles: [sí/no; cuáles]\nDecisión: [conectar / no conectar], porque [motivo]' },
    ],
  },
  repaso: [
    ['¿Qué papeles hay en MCP?', 'Anfitrión (la aplicación de IA), cliente (uno por servidor) y servidor (da acceso a un sistema).'],
    ['¿Qué tres cosas puede ofrecer un servidor?', 'Herramientas, recursos y plantillas de instrucciones (prompts).'],
    ['¿Qué diferencia un servidor local de uno remoto?', 'El local se ejecuta en tu ordenador (stdio); el remoto es un servicio por internet (HTTP).'],
  ],
  masAlla: [
    ['Capas del protocolo', 'MCP tiene una capa de datos (mensajes JSON-RPC 2.0 y primitivas) dentro de una capa de transporte (conexión, formato y autenticación).'],
    ['El cliente también ofrece cosas', 'Un servidor puede pedir información al usuario a través del cliente (elicitation). En la versión del protocolo de julio de 2026 algunas funciones del cliente, como sampling y roots, quedaron obsoletas.'],
    ['MCP en Claude Code: ámbitos', 'Un servidor se añade con uno de tres ámbitos: local (solo tú, en este proyecto), project (en el archivo .mcp.json del repositorio, para todo el equipo) o user (tú, en todos tus proyectos). También puedes darlo solo a subagentes concretos (lección 06.4).'],
    ['Transporte y claves', 'Para servidores remotos, el transporte recomendado es HTTP; SSE está obsoleto. En .mcp.json puedes escribir ${NOMBRE_VARIABLE} en lugar de una clave: se sustituye al arrancar y la clave no queda en el repositorio.'],
    ['Muchos servidores sin llenar el contexto', 'Claude Code trae activada por defecto la búsqueda de herramientas (Tool Search): en lugar de cargar al inicio las definiciones de todas las herramientas de tus servidores, las carga cuando hacen falta.'],
  ],
  glosario: [
    ['MCP', 'Model Context Protocol: estándar para conectar aplicaciones de IA con sistemas externos.'],
    ['Anfitrión', 'Aplicación de IA que se conecta a servidores MCP.'],
    ['Servidor MCP', 'Programa que ofrece herramientas, recursos y prompts de un sistema.'],
    ['stdio', 'Transporte local: comunicación con un programa en el mismo ordenador.'],
  ],
  fuentes: [
    ['MCP · Introduction', 'https://modelcontextprotocol.io/docs/getting-started/intro'],
    ['MCP · Architecture', 'https://modelcontextprotocol.io/docs/learn/architecture'],
  ],
};
