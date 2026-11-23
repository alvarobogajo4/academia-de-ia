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
    lecciones: ['Cómo funciona un modelo de lenguaje', 'Tokens, contexto y coste', 'Más contexto no es mejor', 'Modelos y esfuerzo', 'Qué hace bien y cómo verificar', 'El mapa de Claude'] },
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
    lecciones: ['Dónde va cada cosa', 'La memoria', 'Proyectos bien montados', 'Skills', 'La marca en un solo sitio', 'Documentos y archivos'] },
  { id: '04', titulo: 'Conecta y trabaja con archivos', lema: 'Que Claude trabaje donde están tus datos',
    lecciones: ['Conectores y permisos', 'Microsoft 365', 'Claude en Excel, Word y PowerPoint', 'Cowork', 'MCP por dentro', 'Uso eficiente'] },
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
    // Las lecciones aún sin escribir se quedan como título (no se muestran, pero cuentan en el total)
    lecciones: ['06-01', 'Patrones de agentes', 'Claude Code', 'Subagentes', 'Skills para agentes', 'Diseñar herramientas', 'Hooks', 'Permisos y sandbox', 'Worktrees'],
    archivos: ['m06/que-es-agente.js'] },
  { id: '07', titulo: 'Arquitectura en producción', lema: 'Sistemas que funcionan, se miden y se pueden mantener',
    lecciones: ['La API de Claude', 'Evaluaciones', 'Fiabilidad', 'Coste y latencia', 'Seguridad', 'Usuarios y datos', 'Desplegar y mantener'] },
  { id: '08', titulo: 'Gobierno, negocio y carrera', lema: 'Hacerlo bien, venderlo y que se note en tu carrera',
    lecciones: ['RGPD y datos de personas', 'AI Act', 'Caso de negocio', 'Liderar la adopción', 'Tu carrera de arquitecto'] },
];

window.LECCIONES_V5 = window.LECCIONES_V5 || {};
window.PRUEBAS_V5 = window.PRUEBAS_V5 || {};
