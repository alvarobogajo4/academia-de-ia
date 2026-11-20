// Ruta del arquitecto: qué sabe hacer un arquitecto de IA, cómo se demuestra y el plan de 12 meses en la empresa.
// Solo datos. La sección #ruta (js/secciones.js) los pinta y cruza con el progreso de cada pilar.
// pilar: id de PILARES donde se aprende; null = aún no está en la academia (se indica "fuera").

const RUTA_COMPETENCIAS = [
  {
    id: 'modelo', t: 'Entender el modelo y su economía', pilar: 'economia',
    sabe: 'Explica qué es un token, por qué Claude olvida en una sesión larga y cuánto cuesta una tarea antes de lanzarla. Elige modelo y esfuerzo por tarea, no por costumbre.',
    demuestra: 'El presupuesto del Copiloto: coste por cierre mensual, con lo que se criba en código y lo que hace la IA.',
  },
  {
    id: 'estructura', t: 'Arrancar proyectos con estructura', pilar: 'dia-cero',
    sabe: 'Monta un proyecto que otra persona entiende sin preguntar: carpetas con regla, CLAUDE.md corto y probado, esqueleto con contratos y datos que no salen de su sitio.',
    demuestra: 'docs/arranque.md firmado en un proyecto real, y un compañero que lo usa sin tu ayuda.',
  },
  {
    id: 'especificar', t: 'Especificar: prompts como contratos', pilar: 'prompting',
    sabe: 'Escribe prompts con contexto, criterio de calidad y formato verificable. Usa ejemplos que enseñan y un conjunto de referencia para medir si un cambio mejora o empeora.',
    demuestra: 'La biblioteca de prompts del Copiloto, versionada, con su conjunto de referencia.',
  },
  {
    id: 'conectar', t: 'Conectar: herramientas, skills, MCP y plugins', pilar: 'conexiones',
    sabe: 'Decide si algo es un comando, una skill, un servidor MCP o un plugin. Da a la IA acceso a datos sin exponer a las personas (solo agregados) y empaqueta el kit para su equipo.',
    demuestra: 'El plugin del Copiloto instalado por otra persona del equipo con una línea.',
  },
  {
    id: 'orquestar', t: 'Orquestar: flujos y agentes', pilar: 'orquestacion',
    sabe: 'Distingue un flujo fijo (pasos que decides tú) de un agente (pasos que decide el modelo) y elige el más simple que funcione. Diseña equipos con encargos autosuficientes, contexto aislado y un revisor.',
    demuestra: 'El equipo de agentes del cierre: limpiador, analista y redactor, con un revisor que comprueba las cifras.',
  },
  {
    id: 'proteger', t: 'Proteger: memoria, permisos y barreras', pilar: 'infraestructura',
    sabe: 'Decide qué recuerda el sistema y dónde, qué puede hacer sin preguntar y qué no hará nunca. Lo crítico lo garantiza una barrera técnica (permiso, hook, sandbox), no una instrucción.',
    demuestra: 'La política de memoria y permisos del Copiloto, con un hook que bloquea datos personales.',
  },
  {
    id: 'medir', t: 'Medir: evaluaciones de calidad', pilar: null,
    sabe: 'Antes de cambiar un prompt o un modelo, tiene casos de prueba con la respuesta esperada y una forma de puntuarlos. Sabe decir “acierta en 47 de 50 casos” en lugar de “parece que va bien”.',
    demuestra: 'Un conjunto de 30-50 casos del Copiloto y una tabla de resultados antes y después de cada cambio.',
    fuera: 'Empieza con la lección de ejemplos y conjunto de referencia (pilar 03). Lección propia de evaluaciones: pendiente en la academia.',
  },
  {
    id: 'producir', t: 'Llevar a producción: API, Agent SDK y agentes gestionados', pilar: null,
    sabe: 'Sabe cuándo basta con Claude Code o Claude.ai y cuándo hace falta un programa que llame a la API (un proceso nocturno, una herramienta para cien personas). Nivel “saber elegir”: el desarrollo lo hace IT o un proveedor.',
    demuestra: 'Una página de arquitectura para IT: qué corre dónde, quién lo mantiene, cuánto cuesta y qué datos ve.',
    fuera: 'Documentación oficial de la API de Claude (platform.claude.com/docs). Lección propia: pendiente en la academia.',
  },
  {
    id: 'gobernar', t: 'Gobernar: RGPD y Reglamento europeo de IA', pilar: null,
    sabe: 'Sabe que los sistemas de IA usados en empleo (selección, evaluación, promoción, despido) son de alto riesgo según el Reglamento de IA, que hay obligación de alfabetización en IA y cuándo hace falta una evaluación de impacto con protección de datos.',
    demuestra: 'Cada proyecto con su ficha para IT y protección de datos (recámara de la lección Compartir), revisada por ellos.',
    fuera: 'Texto oficial del Reglamento (UE) 2024/1689 en EUR-Lex y la persona de protección de datos de tu empresa. Lección propia: pendiente.',
  },
  {
    id: 'liderar', t: 'Liderar: caso de negocio, priorizar y formar', pilar: null,
    sabe: 'Convierte horas ahorradas y errores evitados en un caso de negocio, prioriza casos de uso por valor y riesgo, y forma al equipo para que la IA no dependa de una sola persona.',
    demuestra: 'Un catálogo de casos de uso de RR. HH. priorizado y aprobado, y dos compañeros que ya montan sus propias piezas.',
    fuera: 'Se practica en la empresa con el plan de abajo. Lección propia: pendiente en la academia.',
  },
];

// Plan de 12 meses en la empresa: cada trimestre, un objetivo visible y sus entregables
const RUTA_PLAN = [
  {
    t: 'Meses 1-3 · Una victoria medible', foco: 'Pilares 01-03',
    objetivo: 'Que el cierre mensual tarde menos y lo sepas demostrar con cifras.',
    hacer: [
      'Mide hoy el cierre: pasos, horas y errores (docs/proceso-actual.md, lección Scaffolding).',
      'Monta el Copiloto con datos ficticios y, con el visto bueno de IT, pásalo a la exportación real de People Connect, leída desde SharePoint.',
      'Prompts del informe con formato verificable y cifras citadas; tú revisas antes de enviar.',
      'Habla con IT y protección de datos antes de usar datos reales, con la ficha de la lección Compartir.',
    ],
    entregable: 'Un cierre real hecho con el Copiloto y una línea para tu jefe: “antes X horas, ahora Y, con estas comprobaciones”.',
  },
  {
    t: 'Meses 4-6 · De tu herramienta a la del equipo', foco: 'Pilar 04',
    objetivo: 'Que otra persona del equipo use el Copiloto igual que tú, sin depender de ti.',
    hacer: [
      'Comando /cierre-mensual y skill con las definiciones de KPI del equipo.',
      'Servidor MCP que solo devuelve agregados: la IA consulta sin ver a las personas.',
      'Plugin en un marketplace interno (carpeta de SharePoint) y una sesión de 30 minutos para enseñarlo.',
      'Segundo caso: análisis de comentarios de la encuesta de clima, agregado y anónimo.',
    ],
    entregable: 'Dos personas usando el kit y una página de “cómo lo instalas y qué no hace”.',
  },
  {
    t: 'Meses 7-9 · Sistemas que se revisan solos', foco: 'Pilares 05-06',
    objetivo: 'Pasar de un asistente a un sistema: varias piezas, comprobaciones entre ellas y barreras.',
    hacer: [
      'Equipo de agentes del cierre con un revisor que comprueba cada cifra contra los datos.',
      'Conjunto de 30-50 casos de prueba: ningún cambio de prompt o modelo entra sin medirlo.',
      'Permisos, hook de datos personales y entorno aislado: listo para que lo use alguien que no lo construyó.',
      'Caso de negocio presentado a dirección: horas, riesgo reducido y siguiente proyecto propuesto.',
    ],
    entregable: 'Un proyecto transversal aprobado (por ejemplo, el registro retributivo y la brecha salarial asistidos).',
  },
  {
    t: 'Meses 10-12 · El referente', foco: 'Laboratorio y liderazgo',
    objetivo: 'Que RR. HH. tenga un método para hacer IA, no solo tus proyectos.',
    hacer: [
      'Catálogo de casos de uso de RR. HH. priorizado por valor, riesgo y datos necesarios.',
      'Estándar de arquitectura del equipo: tu checklist de arranque, la recámara de prompts y la política de permisos.',
      'Formación para el equipo (cumple la alfabetización en IA del Reglamento) y una comunidad interna para compartir piezas.',
      'Cada proyecto nuevo pasa por el Laboratorio: descripción → arquitectura → revisión contigo.',
    ],
    entregable: 'Una hoja de ruta de IA de RR. HH. para el año siguiente, con tu nombre en ella.',
  },
];

// Diez reglas para montar un buen agente (resumen de la práctica de la academia y de la guía de Anthropic)
const RUTA_REGLAS_AGENTE = [
  ['Empieza por lo más simple', 'Una llamada bien hecha antes que un flujo; un flujo fijo antes que un agente. Añade complejidad solo cuando lo simple se quede corto.'],
  ['Un objetivo y un “terminado”', 'Qué debe conseguir y cómo sabe que ha acabado. Sin criterio de fin, un agente da vueltas o se para a medias.'],
  ['Encargos autosuficientes', 'Cada agente empieza sin tu conversación: objetivo, dónde trabajar, qué devolver y qué no tocar, por escrito.'],
  ['Las herramientas justas', 'Solo las que necesita su papel, bien descritas. Un revisor no necesita poder escribir.'],
  ['Contratos entre piezas', 'Qué entra y qué sale de cada agente, en un formato que se pueda comprobar con código.'],
  ['Un revisor independiente', 'Quien comprueba no es quien hizo el trabajo, y tiene criterios claros para aprobar o devolver.'],
  ['Una persona en lo irreversible', 'Enviar, borrar, publicar o decidir sobre personas: siempre con aprobación humana.'],
  ['Barreras, no solo instrucciones', 'Lo que no puede pasar nunca lo impide un permiso, un hook o un entorno aislado.'],
  ['Medir antes de cambiar', 'Casos de prueba con respuesta esperada. Un cambio que no se mide es una opinión.'],
  ['Coste por tarea terminada', 'Varios agentes gastan bastante más que una sola conversación. Que el valor de la tarea lo pague.'],
];

// Señales de que ya piensas como arquitecto: preguntas que deberías poder responder en voz alta
const RUTA_SENALES = [
  '¿Por qué esto no necesita un agente? (y cuándo sí lo necesitaría)',
  '¿Cuánto cuesta ejecutarlo una vez y al año, y qué parte se hace con código?',
  '¿Qué datos ve la IA, dónde viven y quién puede acceder?',
  '¿Cómo sabes que la cifra del informe es correcta?',
  '¿Qué pasa si se equivoca, y qué lo impide técnicamente?',
  '¿Cómo lo usaría otra persona mañana sin preguntarte nada?',
];
