// Chuleta de Claude Code: comandos, atajos y archivos clave.
// `pilar` enlaza con el pilar donde se explica a fondo. Fuentes: docs/fuentes.md y code.claude.com/docs

const CHULETA = [
  { grupo: 'Comandos de sesión', items: [
    { c: '/init', d: 'Analiza el proyecto y crea un primer CLAUDE.md.', pilar: 'dia-cero' },
    { c: '/memory', d: 'Ver y editar los archivos de memoria (CLAUDE.md y memoria automática).', pilar: 'infraestructura' },
    { c: '/clear', d: 'Vacía la conversación para empezar una tarea nueva sin arrastrar contexto.', pilar: 'economia' },
    { c: '/compact', d: 'Resume la conversación para liberar espacio sin perder lo importante.', pilar: 'economia' },
    { c: '/context', d: 'Muestra cuánto contexto estás usando y en qué.', pilar: 'economia' },
    { c: '/model', d: 'Cambia de modelo (más rápido y barato, o más potente).', pilar: 'economia' },
    { c: '/resume', d: 'Retoma una conversación anterior.' },
    { c: '/rewind', d: 'Vuelve a un punto anterior de la conversación y del código.' },
  ]},
  { grupo: 'Configuración y conexiones', items: [
    { c: '/permissions', d: 'Ver y editar qué puede hacer Claude sin preguntar.', pilar: 'infraestructura' },
    { c: '/agents', d: 'En versiones recientes solo recuerda cómo se crean los subagentes: pidiéndoselo a Claude o editando .claude/agents/.', pilar: 'orquestacion' },
    { c: '/reload-plugins', d: 'Aplica en la sesión abierta los plugins que acabas de instalar, activar o desactivar.', pilar: 'conexiones' },
    { c: '/mcp', d: 'Ver, conectar y autorizar servidores MCP.', pilar: 'conexiones' },
    { c: '/plugin', d: 'Instalar y gestionar plugins.', pilar: 'conexiones' },
    { c: '/hooks', d: 'Ver (solo lectura) los hooks configurados. Se crean editando settings.json.', pilar: 'infraestructura' },
    { c: '/config', d: 'Ajustes generales (tema, modelo por defecto…).' },
    { c: '/doctor', d: 'Diagnostica problemas de instalación y configuración.' },
  ]},
  { grupo: 'Atajos de teclado', items: [
    { c: 'Shift + Tab', d: 'Cambia el modo de permisos (manual, aceptar ediciones, plan…).', pilar: 'infraestructura' },
    { c: 'Esc', d: 'Detiene a Claude en mitad de una tarea.' },
    { c: 'Esc Esc', d: 'Abre el menú para volver a un mensaje anterior.' },
    { c: '@archivo', d: 'Menciona un archivo para que Claude lo tenga en cuenta.' },
    { c: '!comando', d: 'Ejecuta un comando de terminal directamente.' },
  ]},
  { grupo: 'Archivos clave', items: [
    { c: 'CLAUDE.md', d: 'Reglas del proyecto, compartidas con el equipo.', pilar: 'dia-cero' },
    { c: 'CLAUDE.local.md', d: 'Reglas personales de este proyecto; no se suben a git.', pilar: 'dia-cero' },
    { c: '~/.claude/CLAUDE.md', d: 'Tus reglas para todos tus proyectos.', pilar: 'dia-cero' },
    { c: '.claude/rules/*.md', d: 'Reglas por tema; con paths: solo se cargan para ciertos archivos.', pilar: 'infraestructura' },
    { c: '.claude/settings.json', d: 'Permisos y ajustes del proyecto (equipo).', pilar: 'infraestructura' },
    { c: '.claude/settings.local.json', d: 'Permisos y ajustes solo tuyos.', pilar: 'infraestructura' },
    { c: '.claude/skills/<nombre>/SKILL.md', d: 'Una skill o comando propio: se lanza con /nombre.', pilar: 'conexiones' },
    { c: '.claude/agents/<nombre>.md', d: 'Un subagente con su propio contexto y herramientas.', pilar: 'orquestacion' },
    { c: '.mcp.json', d: 'Servidores MCP compartidos del proyecto.', pilar: 'conexiones' },
  ]},
];
