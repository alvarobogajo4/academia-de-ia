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
      'Explicar cuándo usar RAG y cuándo basta con el contexto (el transformer y el entrenamiento, en las lecciones opcionales).',
    ],
    lecciones: ['01-00', '01-01', '01-02', '01-03', '01-04', '01-05', '01-06', '01-09'],
    opcionales: ['01-07', '01-08'],
    archivos: ['m01/guia.js', 'm01/brujula.js', 'm01/como-funciona.js', 'm01/tokens.js', 'm01/mas-contexto.js', 'm01/modelos.js', 'm01/verificar.js', 'm01/mapa.js', 'm01/transformer.js', 'm01/entrenamiento.js', 'm01/rag.js', 'm01/prueba.js', 'm01/casos.js', 'm01/diagnostico.js'] },
  { id: '02', titulo: 'Cómo hablarle a Claude', lema: 'Pedir bien a la primera y corregir con precisión',
    objetivos: [
      'Escribir peticiones completas con las cinco piezas y elegir su extensión.',
      'Usar esquemas de prompt según la tarea: corto, medio, por secciones, con etiquetas y de proyecto.',
      'Guiar el resultado con ejemplos, rol y razonamiento, y pedir formatos fijos que se puedan reutilizar.',
      'Diagnosticar un resultado que no encaja y pedir el cambio con precisión.',
      'Pedir análisis de datos de personas con cifras verificables y sin exponer a nadie.',
    ],
    lecciones: ['02-01', '02-03', '02-04', '02-08', '02-09', '02-05'],   // orden de estudio (los id no cambian para conservar el progreso)
    // Archivos que se empaquetan en m02.js y se publican en el almacén privado (no se sirven en abierto)
    archivos: ['m02/guia.js', 'm02/piezas.js', 'm02/ejemplos.js', 'm02/estructuradas.js', 'm02/contexto.js', 'm02/produccion.js', 'm02/corregir.js', 'm02/prueba.js', 'm02/casos.js'] },
  { id: '03', titulo: 'Claude a fondo', lema: 'Cada pieza de Claude, de cero a experto: proyectos, memoria, archivos, artefactos, Research, conectores, skills y Claude en la empresa',
    objetivos: [
      'Elegir la pieza de Claude adecuada para cada trabajo: chat, proyecto, artefacto, Research, conector, skill o modo autónomo.',
      'Montar proyectos con instrucciones y conocimiento útil, y controlar la memoria.',
      'Trabajar con archivos y documentos, y crear artefactos que se puedan compartir.',
      'Investigar con fuentes y conectar Claude a tus herramientas con permisos mínimos.',
      'Instalar, revisar y crear skills, también desde GitHub o con un prompt.',
      'Usar Cowork, Claude in Chrome y Claude en Office con supervisión, y saber qué controla la empresa.',
    ],
    lecciones: ['03-01', '03-03', '03-02', '03-06', '03-07', '03-08', '03-09', '03-04', '03-10', '03-11'],
    archivos: ['m03/guia.js', 'm03/capturas.js', 'm03/donde-va.js', 'm03/proyectos.js', 'm03/memoria.js', 'm03/documentos.js', 'm03/artefactos.js', 'm03/research.js', 'm03/conectores.js', 'm03/skills.js', 'm03/autonomia.js', 'm03/empresa.js', 'm03/prueba.js', 'm03/casos.js'] },
  { id: '04', titulo: 'Conecta y trabaja con archivos', lema: 'Que Claude trabaje donde están tus datos',
    objetivos: [
      'Conectar servicios con permisos mínimos y aprobación para escribir.',
      'Usar Microsoft 365 y los complementos de Office donde están los datos.',
      'Encargar a Claude trabajo de varios pasos con archivos, con acceso mínimo.',
      'Entender MCP para decidir qué servidores conectar.',
      'Sacar más trabajo de tu plan con hábitos de uso eficiente.',
    ],
    lecciones: ['04-01', '04-02', '04-03', '04-04', '04-05', '04-06'],
    opcionales: ['04-07', '04-08'],
    archivos: ['m04/guia.js', 'm04/conectores.js', 'm04/microsoft-365.js', 'm04/office.js', 'm04/cowork.js', 'm04/mcp.js', 'm04/uso-eficiente.js', 'm04/analisis-cifras.js', 'm04/power-bi.js', 'm04/prueba.js', 'm04/casos.js'] },
  { id: '05', titulo: 'Claude Code y proyectos grandes', lema: 'De instalar Claude Code a sostener un proyecto enorme: CLAUDE.md, ciclos, permisos, skills, plugins, especificación y fases',
    objetivos: [
      'Instalar Claude Code, arrancar un proyecto y saber cuándo usarlo en lugar de Claude.ai.',
      'Trabajar en ciclos con plan, cambio, prueba y commit, con permisos y modos seguros desde el primer día.',
      'Crear comandos y skills, e instalar y revisar plugins (también desde GitHub).',
      'Escribir una especificación con requisitos comprobables antes de construir.',
      'Arrancar un proyecto grande con un primer mensaje que prepara, no construye.',
      'Repartir muchas reglas según su alcance, resolver contradicciones e imponer lo inaceptable.',
      'Dividir el trabajo en fases que se comprueban, se guardan y se anotan.',
    ],
    lecciones: ['05-01', '05-04', '05-09', '05-10', '05-11', '05-12', '05-02', '05-03', '05-05'],
    opcionales: ['05-07'],
    archivos: ['m05/guia.js', 'm05/arrancar.js', 'm05/reglas.js', 'm05/ciclos.js', 'm05/permisos-basicos.js', 'm05/comandos-skills.js', 'm05/plugins.js', 'm05/especificar.js', 'm05/mensaje-inicial.js', 'm05/fases.js', 'm05/caso-academia.js', 'm05/prueba.js', 'm05/casos.js'] },
  { id: '06', titulo: 'Agentes y Claude Code', lema: 'Delegar tareas completas con control',
    objetivos: [
      'Elegir entre una llamada, un flujo de trabajo y un agente según la tarea.',
      'Diseñar agentes con condición de parada, herramientas mínimas y revisión humana.',
      'Usar Claude Code, subagentes, skills y hooks para delegar con control.',
      'Diseñar herramientas que un agente use bien y limitar lo que puede hacer.',
    ],
    lecciones: ['06-10', '06-01', '06-02', '10-01', '10-04', '06-14', '06-04', '06-15', '06-16', '06-09', '06-05', '06-17', '06-11', '06-12', '06-13', '06-06', '06-08'],
    archivos: ['m06/guia.js', 'm06/que-es-agente.js', 'm06/por-dentro.js', 'm06/patrones.js', 'm10/ciclo.js', 'm10/sesiones-dia.js', 'm06/ordenar.js', 'm06/subagentes.js', 'm06/ver-subagentes.js', 'm06/ahorrar-tokens.js', 'm06/agent-sdk.js', 'm06/contexto-memoria.js', 'm06/claude-ai-agentes.js', 'm06/sin-codigo.js', 'm06/skills-agentes.js', 'm06/herramientas.js', 'm06/permisos.js', 'm06/worktrees.js', 'm06/prueba.js', 'm06/casos.js'] },
  { id: '07', titulo: 'Arquitectura en producción', lema: 'Sistemas que funcionan, se miden y se pueden mantener',
    objetivos: [
      'Medir con evaluaciones antes y después de cada cambio.',
      'Gestionar errores y límites en producción (coste y latencia de la API, en las opcionales).',
      'Defender el sistema de la inyección de instrucciones con mínimo privilegio.',
      'Desplegar de forma reproducible y mantener el sistema cuando cambian los modelos.',
    ],
    lecciones: ['07-02', '07-03', '07-05', '07-07'],
    opcionales: ['07-01', '07-04'],
    archivos: ['m07/guia.js', 'm07/api.js', 'm07/evaluaciones.js', 'm07/fiabilidad.js', 'm07/coste-latencia.js', 'm07/seguridad.js', 'm07/desplegar.js', 'm07/prueba.js'] },
  { id: '08', titulo: 'Gobierno, negocio y carrera', lema: 'Hacerlo bien, venderlo y que se note en tu carrera',
    objetivos: [
      'Aplicar el RGPD a proyectos de IA con datos de empleados y candidatos.',
      'Clasificar casos de uso de RR. HH. según el AI Act y conocer sus fechas.',
      'Construir un caso de negocio con piloto, coste completo y riesgos.',
      'Liderar la adopción de la IA en tu equipo con método.',
      'Convertir tu trabajo en pruebas de criterio para tu carrera.',
      'Preparar con IA las cifras de la transparencia retributiva sin exponer a nadie.',
      'Evaluar y recomendar la compra de una herramienta de IA con tus casos y tus reglas.',
    ],
    lecciones: ['08-01', '08-02', '08-03', '08-04', '08-05', '08-06', '08-07'],
    archivos: ['m08/guia.js', 'm08/rgpd.js', 'm08/ai-act.js', 'm08/caso-negocio.js', 'm08/liderar-adopcion.js', 'm08/carrera.js', 'm08/transparencia.js', 'm08/comprar-ia.js', 'm08/prueba.js', 'm08/entrevista.js'] },
  { id: '09', titulo: 'IA y automatización en la empresa', lema: 'Procesos automatizados con IA, seguros, legales y gobernados',
    objetivos: [
      'Mapear y medir un proceso y decidir qué automatizar con flujo, con IA o con una persona.',
      'Unir Power Automate con IA (prompts, Copilot Studio, Claude) en un proceso de extremo a extremo.',
      'Trabajar dentro de las reglas de ciberseguridad y publicar páginas HTML sin exponer nada.',
      'Saber qué está permitido al automatizar en RR. HH. y a quién preguntar.',
      'Gobernar tus automatizaciones y convertirlas en un caso para tu currículum.',
    ],
    lecciones: ['09-01', '09-02', '09-03', '09-04', '09-05', '09-06', '09-07'],
    archivos: ['m09/guia.js', 'm09/mapear-procesos.js', 'm09/power-automate-ia.js', 'm09/flujo-extremo.js', 'm09/ciberseguridad.js', 'm09/publicar-html.js', 'm09/legalidad.js', 'm09/gobierno-caso.js', 'm09/prueba.js'] },
  { id: '10', titulo: 'Dirigir agentes sin programar', lema: 'Pedir, revisar y aceptar trabajo de agentes como un jefe de proyecto exigente',
    objetivos: [
      'Trabajar con un agente en ciclos: pedir, plan, actuar, comprobar y guardar; y frenar o deshacer a tiempo.',
      'Pedir mejoras precisas sobre algo que ya existe sin romper lo que funciona.',
      'Revisar el trabajo de un agente sin leer código: evidencia, cuatro preguntas y segunda mirada.',
      'Decidir cuándo seguir, retomar o empezar de cero una conversación.',
      'Encargar y aceptar un proyecto completo con especificación y criterios de aceptación.',
    ],
    lecciones: ['10-03'],
    archivos: ['m10/guia.js', 'm10/revisar.js', 'm10/prueba.js'] },
  { id: '11', titulo: 'Entender la tecnología sin programar', lema: 'Webs, usuarios, pagos, apps de empresa y seguridad: saber decidir, encargar y revisar',
    objetivos: [
      'Nombrar las piezas de una web o app y leer su arquitectura.',
      'Entender cómo una app separa los datos de cada usuario y dónde está la protección.',
      'Saber cómo se cobra de forma segura con una pasarela de pagos.',
      'Elegir entre un artefacto de Claude, Power Apps o una web propia para la empresa.',
      'Decidir cuándo poner IA dentro de un producto y auditar seguridad y costes con evidencia.',
    ],
    lecciones: ['11-01', '11-07', '11-02', '11-03', '11-04', '11-05', '11-06'],
    archivos: ['m11/guia.js', 'm11/web.js', 'm11/html-css-js.js', 'm11/usuarios.js', 'm11/pagos.js', 'm11/apps-empresa.js', 'm11/depende-ia.js', 'm11/seguridad-costes.js', 'm11/prueba.js'] },
  { id: '12', titulo: 'Proyecto final', lema: 'Tu caso insignia: un asistente de RR. HH. de extremo a extremo, seguro, medido y presentado',
    objetivos: [
      'Elegir un caso con criterio, medir la situación de partida y especificarlo.',
      'Diseñar la arquitectura con un control para cada riesgo.',
      'Construir por fases dirigiendo agentes, con datos ficticios y evidencia en cada fase.',
      'Medir resultados, evaluar la IA y aceptar criterio a criterio.',
      'Dejarlo gobernado y contarlo en 5 minutos, en LinkedIn y en una entrevista.',
    ],
    lecciones: ['12-01', '12-02', '12-03', '12-04', '12-05'],
    archivos: ['m12/guia.js', 'm12/fase1-especificar.js', 'm12/fase2-disenar.js', 'm12/fase3-construir.js', 'm12/fase4-medir.js', 'm12/fase5-presentar.js', 'm12/prueba.js'] },
  { id: '13', titulo: 'El vocabulario técnico, desde cero', lema: 'Web, formatos, APIs, SDK, Git y dónde se ejecuta cada cosa, sin dar nada por sabido',
    objetivos: [
      'Explicar con tus palabras qué pasa al abrir una página web y leer un código de error.',
      'Reconocer y elegir formatos de datos (Markdown, CSV, JSON, YAML) según quién los lea.',
      'Entender qué es una API, leer una llamada a la API de Anthropic y estimar su coste y sus riesgos.',
      'Distinguir programa, script, librería, paquete y SDK, y saber cuándo usar el Client SDK o el Agent SDK.',
      'Usar lo básico de Git y GitHub y revisar un repositorio antes de instalar algo de él.',
      'Saber dónde se ejecuta cada pieza (tu equipo, el navegador, un servidor o la nube) y dónde quedan los datos.',
    ],
    lecciones: ['13-01', '13-02', '13-03', '13-04', '13-05', '13-06', '13-07'],
    archivos: ['m13/guia.js', 'm13/capturas.js', 'm13/web.js', 'm13/formatos.js', 'm13/api.js', 'm13/sdk.js', 'm13/git.js', 'm13/donde-se-ejecuta.js', 'm13/anatomia-proyecto.js', 'm13/prueba.js'] },
  { id: '14', titulo: 'Taller de webs', lema: 'De una carpeta vacía a una web publicada, entendiendo cada pieza que hay detrás',
    objetivos: [
      'Construir una web con Claude Code entendiendo el bucle del agente: leer, planificar, actuar, comprobar y corregir.',
      'Escribir encargos con objetivo, contenido, límites y criterios que se puedan comprobar.',
      'Dejar cada proyecto listo para seguir: versiones con git y reglas en CLAUDE.md.',
    ],
    lecciones: ['14-05'],
    archivos: ['m14/construye-web.js'] },
  { id: '15', titulo: 'Skills, plugins y MCP en la práctica', lema: 'Las piezas con las que Claude Code se convierte en un sistema: qué hace cada una y cuándo se elige',
    objetivos: [
      'Elegir la pieza adecuada (CLAUDE.md, skill, subagente, hook, MCP o plugin) para cada necesidad.',
      'Distinguir una petición de una garantía y proteger lo importante con permisos y hooks.',
      'Revisar, crear, probar y compartir piezas con criterio de seguridad.',
    ],
    lecciones: ['15-01', '15-02', '15-03'],
    archivos: ['m15/mapa-piezas.js', 'm15/skills-populares.js', 'm15/instalar-con-cabeza.js'] },
];

// Bloques del máster: agrupan los módulos en el orden de estudio. Los pinta la barra lateral, el panel «Temario» y la portada.
// Numeración v11 visible (docs/plan-estudios-v11.md, aprobada el 2026-12-13): de abajo arriba, entender → construir → automatizar → dirigir.
// id del bloque = número v11 (o 'PF', proyecto final). rehacer: el módulo aún no sigue el índice v11.
// Los id de módulo y de lección NO cambian: el progreso se guarda por id. Los bloques v11 sin módulo todavía
// (8 Ciberseguridad · 10 API y datos · 16 Vender · 17 Carrera) se añaden al crear su primer tema.
window.NIVELES = [
  { id: 'I', titulo: 'Entender y usar la IA' },
  { id: 'II', titulo: 'Construir con Claude' },
  { id: 'III', titulo: 'Automatizar y orquestar' },
  { id: 'IV', titulo: 'Dirigir y liderar' },
];
window.BLOQUES = [
  { id: '1', nivel: 'I', titulo: 'Cómo funciona la IA, por dentro', lema: 'Cómo funciona por dentro para saber cuándo fiarte', modulos: ['01'] },
  { id: '2', nivel: 'I', titulo: 'El vocabulario técnico, desde cero', lema: 'Lo que el resto del máster da por sabido, desde cero', modulos: ['13'] },
  { id: '3', nivel: 'I', titulo: 'Claude a fondo', lema: 'Cada pieza de Claude y cuándo usarla', modulos: ['03'] },
  { id: '4', nivel: 'I', titulo: 'Prompts y contexto', lema: 'Pedir bien a la primera y corregir con precisión', modulos: ['02'] },
  { id: '5', nivel: 'II', titulo: 'Claude Code', lema: 'De instalarlo a sostener un proyecto grande', modulos: ['05'] },
  { id: '6', nivel: 'II', titulo: 'Skills, plugins y MCP en la práctica', lema: 'Las piezas que convierten Claude Code en un sistema', modulos: ['15'] },
  { id: '7', nivel: 'II', titulo: 'Taller de webs', lema: 'Construir webs entendiendo todo lo que hay detrás', modulos: ['14'] },
  { id: '9', nivel: 'II', titulo: 'Tecnología para consultores', lema: 'Entender todo lo que hay detrás de lo que encargas', modulos: ['11'], rehacer: true },
  { id: '11', nivel: 'II', titulo: 'Herramientas, integración y apps de IA', lema: 'Claude conectado a tus datos y herramientas', modulos: ['04'], rehacer: true },
  { id: '12', nivel: 'III', titulo: 'Agentes y orquestación', lema: 'Delegar con control', modulos: ['06', '10'], rehacer: true },
  { id: '13', nivel: 'III', titulo: 'Automatizar procesos de empresa', lema: 'Procesos de extremo a extremo en la empresa', modulos: ['09'], rehacer: true },
  { id: '14', nivel: 'III', titulo: 'Evaluación y producción', lema: 'Medir, vigilar y mantener', modulos: ['07'], rehacer: true },
  { id: '15', nivel: 'IV', titulo: 'Proyectos, gobierno y negocio', lema: 'Cartera, regulación, adopción y carrera', modulos: ['08'], rehacer: true },
  { id: 'PF', nivel: 'IV', titulo: 'Proyecto final', lema: 'Tu caso insignia de principio a fin', modulos: ['12'] },
];

window.LECCIONES_V5 = window.LECCIONES_V5 || {};
window.PRUEBAS_V5 = window.PRUEBAS_V5 || {};
// Guía de cada módulo (v7): apertura (por qué, caso, requisitos, diagnóstico) y cierre (síntesis y proyecto). Protegida como las lecciones.
window.GUIAS_MODULO = window.GUIAS_MODULO || {};
