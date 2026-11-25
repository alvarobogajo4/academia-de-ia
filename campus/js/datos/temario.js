// Temario del máster (v5). Fuente: docs/temario-v5.md.
// Cada lección disponible se registra en window.LECCIONES_V5['mm-ll'] desde campus/lecciones/.
// Dominios de la certificación Claude Certified Architect – Foundations (según guías de preparación; contrastar con la oficial).
window.DOMINIOS = {
  D1: 'Arquitectura agéntica y orquestación',
  D2: 'Configuración y flujos de Claude Code',
  D3: 'Prompting y salidas estructuradas',
  D4: 'Diseño de herramientas y MCP',
  D5: 'Gestión del contexto y fiabilidad',
};

window.TEMARIO = [
  { id: '01', titulo: 'Entiende la IA', lema: 'Cómo funciona por dentro para saber cuándo fiarte',
    objetivos: [
      'Decidir si hablar con el chat, con un agente o con un sistema, y cómo pedir en cada momento.',
      'Explicar cómo genera texto un modelo y por qué a veces inventa.',
      'Estimar tokens, contexto y coste de una tarea.',
      'Dar el contexto justo y gestionar conversaciones largas.',
      'Elegir modelo y esfuerzo según la tarea, comprobándolo con una muestra.',
      'Verificar lo crítico con las técnicas oficiales y elegir la superficie adecuada.',
    ],
    lecciones: ['01-00', '01-01', '01-02', '01-03', '01-04', '01-05', '01-06'],
    archivos: ['m01/brujula.js', 'm01/como-funciona.js', 'm01/tokens.js', 'm01/mas-contexto.js', 'm01/modelos.js', 'm01/verificar.js', 'm01/mapa.js', 'm01/prueba.js'] },
  { id: '02', titulo: 'Cómo hablarle a Claude', lema: 'Pedir bien a la primera y corregir con precisión',
    objetivos: [
      'Escribir peticiones completas con las cinco piezas y elegir su extensión.',
      'Usar esquemas de prompt según la tarea: corto, medio, por secciones, con etiquetas y de proyecto.',
      'Guiar el resultado con ejemplos, rol y razonamiento, y pedir formatos fijos que se puedan reutilizar.',
      'Diagnosticar un resultado que no encaja y pedir el cambio con precisión.',
      'Ajustar la forma de pedir según hables con un chat, con Cowork o con un agente.',
      'Pedir análisis de datos de personas con cifras verificables y sin exponer a nadie.',
    ],
    lecciones: ['02-01', '02-02', '02-03', '02-04', '02-05', '02-06', '02-07'],
    // Archivos que se empaquetan en m02.js y se publican en el almacén privado (no se sirven en abierto)
    archivos: ['m02/piezas.js', 'm02/esquemas.js', 'm02/ejemplos.js', 'm02/estructuradas.js', 'm02/corregir.js', 'm02/chat-agente.js', 'm02/datos-rrhh.js', 'm02/prueba.js'] },
  { id: '03', titulo: 'Organiza tu trabajo', lema: 'Instrucciones, memoria, proyectos y skills: cada cosa en su sitio',
    objetivos: [
      'Colocar cada información en su sitio: perfil, proyecto, memoria, skill o mensaje.',
      'Revisar y controlar la memoria, y saber cuándo trabajar sin ella.',
      'Montar proyectos con instrucciones cortas y conocimiento útil.',
      'Crear skills para procedimientos repetidos y para la marca.',
      'Pedir archivos de Office que calculen y se puedan revisar.',
    ],
    lecciones: ['03-01', '03-02', '03-03', '03-04', '03-05', '03-06'],
    archivos: ['m03/donde-va.js', 'm03/memoria.js', 'm03/proyectos.js', 'm03/skills.js', 'm03/marca.js', 'm03/documentos.js', 'm03/prueba.js'] },
  { id: '04', titulo: 'Conecta y trabaja con archivos', lema: 'Que Claude trabaje donde están tus datos',
    objetivos: [
      'Conectar servicios con permisos mínimos y aprobación para escribir.',
      'Usar Microsoft 365 y los complementos de Office donde están los datos.',
      'Encargar trabajo de varios pasos a Cowork con acceso mínimo.',
      'Entender MCP para decidir qué servidores conectar.',
      'Sacar más trabajo de tu plan con hábitos de uso eficiente.',
    ],
    lecciones: ['04-01', '04-02', '04-03', '04-04', '04-05', '04-06'],
    archivos: ['m04/conectores.js', 'm04/microsoft-365.js', 'm04/office.js', 'm04/cowork.js', 'm04/mcp.js', 'm04/uso-eficiente.js', 'm04/prueba.js'] },
  { id: '05', titulo: 'Proyectos grandes', lema: 'Especificar, dividir y sostener el contexto en trabajos largos',
    objetivos: [
      'Escribir una especificación con requisitos comprobables antes de construir.',
      'Arrancar un proyecto grande con un primer mensaje que prepara, no construye.',
      'Repartir muchas reglas según su alcance, resolver contradicciones e imponer lo inaceptable.',
      'Dividir el trabajo en fases que se comprueban, se guardan y se anotan.',
      'Mantener el estado fuera de la conversación para retomar en minutos.',
    ],
    lecciones: ['05-01', '05-02', '05-03', '05-04', '05-05', '05-06', '05-07'],
    archivos: ['m05/arrancar.js', 'm05/caso-academia.js', 'm05/especificar.js', 'm05/mensaje-inicial.js', 'm05/reglas.js', 'm05/fases.js', 'm05/sesiones.js', 'm05/prueba.js'] },
  { id: '06', titulo: 'Agentes y Claude Code', lema: 'Delegar tareas completas con control',
    objetivos: [
      'Elegir entre una llamada, un flujo de trabajo y un agente según la tarea.',
      'Diseñar agentes con condición de parada, herramientas mínimas y revisión humana.',
      'Usar Claude Code, subagentes, skills y hooks para delegar con control.',
      'Diseñar herramientas que un agente use bien y limitar lo que puede hacer.',
    ],
    lecciones: ['06-01', '06-02', '06-03', '06-04', '06-05', '06-06', '06-07', '06-08', '06-09'],
    archivos: ['m06/que-es-agente.js', 'm06/patrones.js', 'm06/claude-code.js', 'm06/subagentes.js', 'm06/skills-agentes.js', 'm06/herramientas.js', 'm06/hooks.js', 'm06/permisos.js', 'm06/worktrees.js', 'm06/prueba.js'] },
  { id: '07', titulo: 'Arquitectura en producción', lema: 'Sistemas que funcionan, se miden y se pueden mantener',
    objetivos: [
      'Integrar Claude con la API: peticiones, salidas estructuradas y claves protegidas.',
      'Medir con evaluaciones antes y después de cada cambio.',
      'Gestionar errores, límites, coste y latencia en producción.',
      'Defender el sistema de la inyección de instrucciones con mínimo privilegio.',
      'Separar los datos de cada usuario en el servidor y desplegar de forma reproducible.',
    ],
    lecciones: ['07-01', '07-02', '07-03', '07-04', '07-05', '07-06', '07-07'],
    archivos: ['m07/api.js', 'm07/evaluaciones.js', 'm07/fiabilidad.js', 'm07/coste-latencia.js', 'm07/seguridad.js', 'm07/usuarios-datos.js', 'm07/desplegar.js', 'm07/prueba.js'] },
  { id: '08', titulo: 'Gobierno, negocio y carrera', lema: 'Hacerlo bien, venderlo y que se note en tu carrera',
    objetivos: [
      'Aplicar el RGPD a proyectos de IA con datos de empleados y candidatos.',
      'Clasificar casos de uso de RR. HH. según el AI Act y conocer sus fechas.',
      'Construir un caso de negocio con piloto, coste completo y riesgos.',
      'Liderar la adopción de la IA en tu equipo con método.',
      'Convertir tu trabajo en pruebas de criterio para tu carrera.',
    ],
    lecciones: ['08-01', '08-02', '08-03', '08-04', '08-05'],
    archivos: ['m08/rgpd.js', 'm08/ai-act.js', 'm08/caso-negocio.js', 'm08/liderar-adopcion.js', 'm08/carrera.js', 'm08/prueba.js'] },
  { id: '09', titulo: 'IA y automatización en la empresa', lema: 'Procesos automatizados con IA, seguros, legales y gobernados',
    objetivos: [
      'Mapear y medir un proceso y decidir qué automatizar con flujo, con IA o con una persona.',
      'Unir Power Automate con IA (prompts, Copilot Studio, Claude) en un proceso de extremo a extremo.',
      'Trabajar dentro de las reglas de ciberseguridad y publicar páginas HTML sin exponer nada.',
      'Saber qué está permitido al automatizar en RR. HH. y a quién preguntar.',
      'Gobernar tus automatizaciones y convertirlas en un caso para tu currículum.',
    ],
    lecciones: ['09-01', '09-02', '09-03', '09-04', '09-05', '09-06', '09-07'],
    archivos: ['m09/mapear-procesos.js', 'm09/power-automate-ia.js', 'm09/flujo-extremo.js', 'm09/ciberseguridad.js', 'm09/publicar-html.js', 'm09/legalidad.js', 'm09/gobierno-caso.js', 'm09/prueba.js'] },
];

window.LECCIONES_V5 = window.LECCIONES_V5 || {};
window.PRUEBAS_V5 = window.PRUEBAS_V5 || {};
