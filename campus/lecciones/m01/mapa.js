// Lección 01.6 · El mapa de Claude (formato v5: solo datos)
// Fuentes: centro de ayuda de Claude (colecciones de producto), Claude Code overview y Claude Docs (verificadas el 2026-11-25).
window.LECCIONES_V5['01-06'] = {
  id: '01-06', modulo: '01', orden: 6,
  titulo: 'El mapa de Claude',
  subtitulo: 'Dónde está Claude y qué superficie usar para cada trabajo',
  minutos: 15, minPractica: 15, dominios: ['D2'],
  aprender: [
    ['Conocer las superficies', 'Chat (web, escritorio y móvil), Cowork, Claude en Chrome, Claude Code y la API.'],
    ['Elegir dónde trabajar', 'Según la tarea: conversar, trabajar con tus archivos, automatizar o construir.'],
    ['Situar el resto del máster', 'Qué módulo profundiza en cada superficie.'],
  ],
  idea: {
    texto: [
      'Claude no es solo una ventana de chat. Es el mismo modelo disponible en varias <strong>superficies</strong>, cada una pensada para un tipo de trabajo. Saber cuál usar ahorra horas: muchas frustraciones vienen de intentar en el chat lo que pedía un agente, o de montar algo complejo cuando bastaba una conversación.',
      'Piensa en ellas como una escalera de autonomía: en el <strong>chat</strong> conversas y te devuelve resultados; en <strong>Cowork</strong> y <strong>Claude en Chrome</strong> trabaja con tus archivos o en el navegador; en <strong>Claude Code</strong> es un agente que trabaja en tus proyectos; y con la <strong>API</strong> lo integras en tus propios sistemas.',
    ],
    visual: { tipo: 'tabla', titulo: 'Superficies de Claude', ancho: 660, cab: ['Superficie', 'Qué es', 'Úsala para', 'Módulo'], filas: [
      ['Chat (claude.ai, escritorio, móvil)', 'Conversaciones, proyectos y archivos', 'Pensar, redactar, analizar lo que adjuntas', '02 y 03'],
      ['Cowork', 'El agente de Claude Code sin terminal: describes el resultado y lo planifica y ejecuta; sesiones en la nube', 'Tareas de varios pasos con tus archivos', '04'],
      ['Claude en Chrome', 'Claude en tu navegador, junto a cualquier página', 'Tareas en aplicaciones web', '04'],
      ['Claude Code', 'Agente en terminal, editor, escritorio y web', 'Proyectos, código, automatizaciones', '05 y 06'],
      ['API (Claude Developer Platform)', 'Claude dentro de tus sistemas', 'Productos y procesos automatizados', '07'],
    ] },
  },
  pasos: [
    ['Describe el resultado', '¿Una respuesta, un archivo trabajado, una tarea en una web, un proyecto o un sistema?'],
    ['Mira dónde están los datos', 'Adjuntos al chat, en tu ordenador, en una web o en un sistema de la empresa.'],
    ['Elige el escalón más bajo que funciona', 'Chat si basta; agente si hay muchos pasos sobre archivos; API si debe funcionar sin ti.'],
    ['Comprueba qué está aprobado', 'En tu empresa, usa solo las superficies y conectores autorizados.'],
  ],
  regla: 'elige la superficie por <strong>el resultado que necesitas y dónde están los datos</strong>, empezando por la más sencilla.',
  antesDespues: [
    ['Pegar en el chat 12 Excel, uno por uno, para unificar formatos.',
     'Claude Code (o Cowork) sobre la carpeta con copias de los 12 archivos: lee, unifica, comprueba y deja el resultado en salidas/.',
     'Muchos archivos y pasos → agente'],
    ['Montar un proyecto en Claude Code para redactar un correo.',
     'Chat: una conversación con los puntos clave.',
     'Una respuesta → chat'],
  ],
  decision: { cab: ['Si necesitas…', 'Usa'], filas: [
    ['Pensar, redactar o analizar algo que adjuntas', 'Chat.'],
    ['Que trabaje con archivos de tu ordenador en varios pasos', 'Cowork o Claude Code.'],
    ['Que haga algo en una aplicación web', 'Claude en Chrome.'],
    ['Construir o mantener un proyecto', 'Claude Code.'],
    ['Que funcione sin ti, integrado en un proceso', 'API.'],
  ] },
  alarma: 'cada superficie tiene permisos distintos sobre tus datos. En el portátil de empresa, usa solo lo que está aprobado y con las barreras del módulo 06; nunca conectes sistemas de la empresa a una cuenta personal.',
  errores: [
    ['Hacer en el chat trabajos de muchos pasos sobre archivos.', 'Cowork o Claude Code.'],
    ['Montar un agente para una respuesta.', 'Chat.'],
    ['Usar superficies no aprobadas con datos de la empresa.', 'Solo las autorizadas.'],
  ],
  practica: [
    ['Tu mapa', 'Lista diez tareas de tu mes y asigna a cada una la superficie adecuada. ¿Cuántas haces hoy en la superficie equivocada?', 10],
    ['Comprueba lo aprobado', 'Averigua qué superficies y conectores tiene aprobados tu empresa y anótalo en tu CLAUDE.md personal.', 5],
  ],
  esencial: {
    resumen: [
      'Mismo modelo, varias superficies: chat, Cowork, Chrome, Claude Code y API.',
      'Escalera de autonomía: conversar → trabajar con archivos → agente en proyectos → integrar en sistemas.',
      'Elige por resultado y por dónde están los datos, empezando por lo más sencillo.',
      'Con datos de la empresa, solo superficies aprobadas.',
    ],
    tabla: { titulo: 'Superficie según la tarea', cab: ['Tarea', 'Superficie'], filas: [
      ['Una respuesta o un texto', 'Chat'], ['Varios archivos, varios pasos', 'Cowork o Claude Code'], ['Una web', 'Claude en Chrome'], ['Proceso automático', 'API'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Mapa de tareas y superficies', uso: 'Para ordenar tu forma de trabajar con Claude.',
        texto: 'Tarea | Frecuencia | Dónde están los datos | Superficie | ¿Aprobada en mi empresa?\n[informe mensual] | mensual | exportación People Connect | Claude Code | [sí/no]\n[comunicado] | semanal | mis notas | Chat | sí\n[...] | | | |' },
    ],
  },
  repaso: [
    ['¿Qué superficie usarías para unificar 12 Excel de tu ordenador?', 'Un agente sobre la carpeta: Cowork o Claude Code.'],
    ['¿Cuándo tiene sentido la API?', 'Cuando Claude debe funcionar integrado en un proceso o producto, sin ti delante.'],
    ['¿Qué regla manda con datos de la empresa?', 'Usar solo las superficies y conectores aprobados.'],
  ],
  masAlla: [
    ['Claude Code en todas partes', 'La documentación de Claude Code recoge que funciona en la terminal, en VS Code y JetBrains, en la app de escritorio (macOS y Windows) y en la web, además de integraciones con GitHub Actions o Slack.'],
    ['Conectores', 'Las superficies se amplían con conectores (MCP) que dan acceso a otras aplicaciones. Lo verás en el módulo 04.'],
    ['Las superficies cambian', 'Aparecen superficies nuevas con frecuencia. Consulta el centro de ayuda oficial para la lista actual y su disponibilidad en tu plan.'],
  ],
  glosario: [
    ['Superficie', 'Lugar o aplicación desde donde se usa Claude.'],
    ['API', 'Interfaz para usar Claude desde tus propios programas.'],
    ['Cowork', 'Agente de Claude para tareas de varios pasos, sin terminal, en el escritorio, la web o el móvil.'],
  ],
  fuentes: [
    ['Centro de ayuda de Claude', 'https://support.claude.com'],
    ['Claude Help Center · Get started with Claude Cowork', 'https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork'],
    ['Claude Code · Overview', 'https://code.claude.com/docs/en/overview'],
    ['Claude Developer Platform · Docs', 'https://platform.claude.com/docs/en/'],
  ],
};
