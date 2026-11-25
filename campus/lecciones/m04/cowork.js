// Lección 04.4 · Cowork (formato v5: solo datos)
// Fuentes: Claude Help Center · Get started with Claude Cowork y Use Claude Cowork safely (verificadas el 2026-11-25).
window.LECCIONES_V5['04-04'] = {
  id: '04-04', modulo: '04', orden: 4,
  titulo: 'Cowork',
  subtitulo: 'El agente de Claude sin terminal: describes el resultado y él planifica y ejecuta el trabajo',
  minutos: 20, minPractica: 30, dominios: ['D1', 'D5'],
  aprender: [
    ['Entender qué es Cowork', 'La arquitectura de agente de Claude Code, sin terminal, para trabajo de varios pasos.'],
    ['Darle acceso con cuidado', 'Carpetas concretas, modos de aprobación y web limitada.'],
    ['Encargar bien', 'Resultado, alcance, puntos de revisión y evidencia.'],
  ],
  idea: {
    texto: [
      '<strong>Cowork</strong> usa la misma arquitectura de agente que Claude Code, pero sin terminal. Describes el <strong>resultado</strong> que quieres y Claude planifica y ejecuta el trabajo de varios pasos. Las sesiones se ejecutan <strong>en la nube</strong>, en un entorno aislado, y siguen aunque cierres el portátil. Está en los planes de pago, en la app de escritorio y, según el plan, en web y móvil.',
      'Para trabajar con <strong>tus archivos</strong>, la app de escritorio tiene que estar abierta y Claude solo lee y escribe en las carpetas que conectas. Tiene tres modos: <strong>Manual</strong> (apruebas tú), <strong>Auto</strong> (una comprobación automática revisa las acciones) y <strong>Saltar</strong> (sin comprobaciones, salvo herramientas marcadas para preguntar siempre). Los borrados permanentes siempre requieren tu aprobación.',
    ],
    visual: { tipo: 'tabla', titulo: 'Recomendaciones de seguridad del centro de ayuda', ancho: 620, cab: ['Recomendación', 'Cómo aplicarla en RR. HH.'], filas: [
      ['No dar acceso a archivos sensibles', 'Una carpeta de trabajo con copias seudonimizadas, nunca la carpeta de nóminas'],
      ['Carpeta dedicada y con copia de seguridad', 'Cowork-RRHH/ con copia antes de cada tarea'],
      ['Web solo a sitios de confianza', 'Fuentes oficiales, no navegación libre'],
      ['Vigilar la inyección de instrucciones', 'No mezclar documentos de fuera con datos internos'],
      ['Plugins y MCP de confianza', 'Solo los aprobados por TI'],
    ] },
  },
  pasos: [
    ['Prepara una carpeta de trabajo', 'Copias de los archivos necesarios, sin datos personales innecesarios.'],
    ['Conecta solo esa carpeta', 'Nada de dar acceso al escritorio entero o a carpetas compartidas.'],
    ['Empieza en modo Manual', 'Hasta conocer cómo trabaja con tus tareas.'],
    ['Describe el resultado y los límites', 'Qué quieres, dónde dejarlo, qué no tocar y cuándo preguntarte.'],
    ['Revisa la evidencia', 'Archivos generados, comprobaciones y resumen de lo que hizo.'],
  ],
  regla: '<strong>una carpeta dedicada, con copias, y modo Manual al principio</strong>: la autonomía se gana tarea a tarea.',
  antesDespues: [
    ['Dar acceso a «Documentos» entero para que «ordene los informes».',
     'Carpeta Cowork-RRHH/ con copia de los 30 informes; encargo: «renómbralos como AAAA-MM_tipo.xlsx y crea un índice; no borres nada».',
     'Acceso mínimo'],
    ['Encargo vago: «prepara la reunión de clima».',
     '«A partir de resultados-clima.xlsx (en la carpeta), crea un Excel con las 5 preguntas con mayor caída por área y una presentación de 6 diapositivas con la skill de marca. Antes de crear la presentación, enséñame el Excel».',
     'Resultado concreto y punto de revisión'],
  ],
  decision: { cab: ['Si la tarea…', 'Haz esto'], filas: [
    ['Es de varios pasos con tus archivos', 'Cowork con carpeta dedicada.'],
    ['Es nueva o con datos delicados', 'Modo Manual.'],
    ['Ya la has hecho varias veces sin problemas', 'Modo Auto, si tu empresa lo permite.'],
    ['Necesita internet', 'Solo sitios de confianza.'],
    ['Es un proyecto de código', 'Claude Code (lección 06.3).'],
  ] },
  alarma: 'según el centro de ayuda, el uso del ordenador (computer use) no se limita a las carpetas conectadas. Si lo activas, Claude puede actuar fuera de ellas: úsalo solo cuando lo necesites y vigilando.',
  errores: [
    ['Conectar carpetas enteras con datos sensibles.', 'Carpeta dedicada con copias.'],
    ['Empezar en modo Saltar.', 'Manual hasta conocer la tarea.'],
    ['Encargos sin resultado concreto.', 'Qué, dónde, límites y revisión.'],
    ['Plugins o MCP de origen dudoso.', 'Solo los de confianza.'],
  ],
  practica: [
    ['Prepara tu carpeta', 'Crea Cowork-RRHH/ con copias ficticias de tres informes.', 5],
    ['Primer encargo', 'Con la plantilla, pide renombrar y crear un índice, en modo Manual. Revisa cada acción.', 15],
    ['Encargo con revisión', 'Pide un análisis y una presentación con un punto de revisión intermedio.', 10],
  ],
  esencial: {
    resumen: [
      'Cowork = agente de Claude Code sin terminal; sesiones en la nube, aisladas.',
      'Archivos locales: app de escritorio abierta y solo carpetas conectadas.',
      'Modos: Manual, Auto y Saltar; borrados permanentes siempre con aprobación.',
      'Seguridad: carpeta dedicada con copia, web limitada, cuidado con la inyección.',
    ],
    tabla: { titulo: 'Modos de Cowork', cab: ['Modo', 'Úsalo cuando'], filas: [
      ['Manual', 'Tareas nuevas o delicadas'], ['Auto', 'Tareas conocidas (si la empresa lo permite)'], ['Saltar', 'Casi nunca; solo con datos no sensibles'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Encargo a Cowork', uso: 'Tareas de varios pasos con tus archivos.',
        texto: 'Resultado: [qué quiero obtener, con formato].\nTrabaja solo en la carpeta [nombre]; deja los resultados en [subcarpeta].\nNo borres ni sobrescribas archivos originales.\nAntes de [paso importante], enséñame [lo intermedio] y espera mi visto bueno.\nAl terminar: lista de archivos creados y comprobaciones hechas.' },
    ],
  },
  repaso: [
    ['¿Dónde se ejecutan las sesiones de Cowork?', 'En la nube, en un entorno aislado; siguen aunque cierres el portátil.'],
    ['¿A qué archivos accede Cowork?', 'Solo a las carpetas que conectas, con la app de escritorio abierta.'],
    ['¿Qué modo usarías en una tarea nueva con datos de RR. HH.?', 'Manual.'],
  ],
  masAlla: [
    ['Mismo motor que Claude Code', 'Todo lo del módulo 06 aplica: encargos con resultado comprobable, puntos de revisión y límites. Cowork te lo da sin terminal.'],
    ['Agrupar el trabajo', 'El centro de ayuda recomienda agrupar el trabajo relacionado en una sola tarea de Cowork para usar mejor los límites de uso (lección 04.6).'],
    ['Control de la empresa', 'En planes de equipo y empresa, los administradores deciden si el modo Auto está disponible.'],
  ],
  glosario: [
    ['Cowork', 'Agente de Claude para tareas de varios pasos, sin terminal.'],
    ['Carpeta conectada', 'Carpeta de tu ordenador a la que das acceso a Cowork.'],
  ],
  fuentes: [
    ['Claude Help Center · Get started with Claude Cowork', 'https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork'],
    ['Claude Help Center · Use Claude Cowork safely', 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely'],
  ],
};
