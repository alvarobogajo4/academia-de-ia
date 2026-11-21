// Temario de "Curso Claude": solo datos, sin lógica.
// Cada lección tiene un `id` (su dirección: #pilar/leccion). Su contenido vive en modulos/<num>-<pilar>/<id>.js
// Las lecciones con `decision` son las "Decisiones de arquitecto".
// Fuentes de los datos técnicos: docs/fuentes.md

const PILARES = [
  {
    id: 'claude', num: '00', titulo: 'Claude a fondo', tema: 'El Claude de cada día: prompts, instrucciones, proyectos, conectores y skills', nivel: 'Principiante',
    caso: 'Dominar el Claude de cada día hasta poder enseñarlo a tu equipo sin que nada te sorprenda.',
    encargo: {
      cita: '¿Y por qué a mí me responde genérico y a ti no? ¿Dónde pongo esto para no repetirlo? ¿Esto es una skill o un proyecto?',
      quien: 'Las preguntas que te hará tu equipo en la formación.',
      texto: 'Antes de los agentes está el Claude que usa todo el mundo cada día: el chat, las instrucciones, la memoria, los proyectos, los conectores y las skills. Este pilar no te da respuestas para memorizar: te explica cómo funciona cada pieza por dentro, para que puedas razonar cualquier pregunta, también las que nadie ha previsto.',
    },
    proyecto: 'Tu Claude configurado como el de un experto (instrucciones, memoria revisada, un proyecto y una skill) y la capacidad de explicar el porqué de cada pieza en la formación.',
    lecciones: [
      { id: 'funciona', t: 'Cómo funciona Claude: lo que ve, lo que no y por qué se equivoca' },
      { id: 'prompt', t: 'El prompt a fondo: cómo lee Claude lo que le escribes' },
      { id: 'instrucciones', t: 'Instrucciones y memoria: qué sabe Claude de ti y dónde se guarda' },
      { id: 'proyectos', t: 'Proyectos: un espacio de trabajo con sus reglas y sus documentos' },
      { id: 'conectores', t: 'Conectores: Claude con tu correo, tu calendario y tus archivos' },
      { id: 'skills', t: 'Skills en Claude: cuándo crear una y cuáles hay ya hechas' },
      { id: 'documentos', t: 'Documentos y presentaciones con la marca de la empresa' },
      { id: 'datos', t: 'Datos de personas y uso responsable en RR. HH.' },
      { id: 'test', t: 'Test y proyecto del pilar', test: true },
    ],
  },
  {
    id: 'dia-cero', num: '01', titulo: 'Día Cero y Estructura', tema: 'Carpetas, rules y scaffolding', nivel: 'Principiante',
    caso: 'Montar el repositorio del Copiloto de People Analytics, listo para construir.',
    encargo: {
      cita: 'Quiero que el cierre mensual deje de depender de tu Excel y de tu memoria. Si un mes no estás, ¿alguien podría sacarlo?',
      quien: 'Tu responsable de RR. HH., en la reunión de seguimiento.',
      texto: 'La tentación es abrir Claude y pedir “hazme el informe del mes”. Funciona el primer día. Al tercero hay cinco versiones del Excel, nadie sabe cuál es la buena y Claude ya no recuerda cómo calculáis la rotación. El Día Cero existe para evitarlo: antes de la primera línea de código, el proyecto tiene sitio para cada cosa, reglas escritas y un esqueleto que cualquiera entiende.',
    },
    proyecto: 'Tu repositorio del Copiloto de People Analytics listo: estructura, datos ficticios, diccionario de datos, CLAUDE.md probado en una sesión nueva, esqueleto del pipeline, regla para datos/ y primer commit sin datos personales.',
    lecciones: [
      { id: 'carpetas', t: 'Carpetas: el repositorio de un proyecto de datos de HR' },
      { id: 'compartir', t: 'Compartir en la empresa: git en local, SharePoint y lo que permite IT' },
      { id: 'claude-md', t: 'CLAUDE.md y el prompt inicial: dónde va cada cosa' },
      { id: 'scaffolding', t: 'Scaffolding: el esqueleto del pipeline antes que la lógica' },
      { id: 'test', t: 'Test y proyecto del pilar', test: true },
    ],
  },
  {
    id: 'economia', num: '02', titulo: 'Economía de la IA', tema: 'Tokens y optimización de contexto', nivel: 'Principiante',
    caso: 'Analizar los 3.000 comentarios de la encuesta de clima sin disparar el coste.',
    encargo: {
      cita: 'Este año la encuesta de clima tiene 3.000 comentarios abiertos. Nadie los lee. ¿Puede la IA decirnos qué preocupa a la plantilla, y cuánto nos costaría?',
      quien: 'La directora de RR. HH., antes de presentar los resultados al comité.',
      texto: 'Es la pregunta que te harán siempre: “¿cuánto cuesta?”. Un arquitecto la responde antes de construir, con números: cuántos tokens, qué modelo, qué parte hace Python gratis y qué parte necesita IA. Este pilar te da esa respuesta, y con ella el presupuesto del Copiloto.',
    },
    proyecto: 'El presupuesto del Copiloto (docs/presupuesto.md): coste mensual estimado del análisis de comentarios, modelo elegido por etapa, qué se criba con Python y cuánto se ahorra frente a hacerlo todo con IA.',
    lecciones: [
      { id: 'tokens', t: 'Qué es un token y cuánto cuesta tu análisis' },
      { id: 'contexto', t: 'La ventana de contexto: la mesa de trabajo de Claude' },
      { id: 'modelos', t: 'Elegir modelo según la tarea' },
      { id: 'limpiar-contexto', t: 'Higiene de sesión: /clear, /compact y una tarea por sesión' },
      { id: 'cribar', t: 'Cribar con código, IA solo donde aporta' },
      { id: 'test', t: 'Test y proyecto del pilar', test: true },
    ],
  },
  {
    id: 'prompting', num: '03', titulo: 'Prompt Engineering Avanzado', tema: 'Estructuras complejas y razonamiento', nivel: 'Intermedio',
    caso: 'Los prompts del Copiloto: clasificar comentarios con fiabilidad medida y redactar para dirección sin generalidades.',
    encargo: {
      cita: 'El resumen que me dio la IA decía “conviene mejorar la comunicación interna”. Eso lo sabía sin IA. ¿Qué quiere decir mi plantilla de verdad?',
      quien: 'La directora de RR. HH., leyendo el primer borrador del análisis de la encuesta.',
      texto: 'La diferencia entre una respuesta genérica y una útil casi nunca es el modelo: es el prompt. Contexto, criterio de calidad, ejemplos bien elegidos y una salida que se pueda comprobar. Y una disciplina de arquitecto: los prompts se guardan como archivos, se versionan y se miden contra un conjunto de referencia.',
    },
    proyecto: 'La biblioteca de prompts del Copiloto (prompts/): clasificación de comentarios con ejemplos y salida estructurada, resumen para dirección con cifras citadas, y su resultado medido contra tu conjunto de referencia.',
    lecciones: [
      { id: 'anatomia', t: 'Anatomía de un buen prompt: contexto, tarea y criterio de calidad' },
      { id: 'xml', t: 'Etiquetas y plantillas: prompts como archivos del proyecto' },
      { id: 'ejemplos', t: 'Ejemplos que enseñan y un conjunto de referencia para medir' },
      { id: 'razonamiento', t: 'Razonamiento: cuándo hacer pensar al modelo y cómo anclarlo a las cifras' },
      { id: 'salidas', t: 'Salidas estructuradas que se pueden verificar' },
      { id: 'tecnologias-en-prompt', t: 'Pedir tecnologías con criterio: prompts para construir' },
      { id: 'test', t: 'Test y proyecto del pilar', test: true },
    ],
  },
  {
    id: 'conexiones', num: '04', titulo: 'Conexiones', tema: 'Comandos, Skills, MCP y Plugins', nivel: 'Intermedio',
    caso: 'Convertir el cierre mensual en un kit: un comando, tus definiciones de KPI, acceso a los datos sin ver a las personas y un paquete que tu equipo instala.',
    encargo: {
      cita: 'Lo que haces con Claude en el cierre está muy bien, pero solo funciona en tu ordenador y contigo delante. ¿Podría usarlo Marta, de Compensación, el mes que tú estés de vacaciones?',
      quien: 'Tu responsable, después de ver el cierre de octubre.',
      texto: 'Hasta ahora el Copiloto vive en tu cabeza y en tus mensajes. Este pilar lo convierte en piezas que se instalan: un comando que ejecuta el cierre siempre igual, una skill con vuestras definiciones de KPI que Claude carga sola, un servidor MCP que le da los datos agregados sin enseñarle a ninguna persona, y un plugin que lo empaqueta todo. Es el paso de “sé usar Claude” a “he montado una herramienta que usa el equipo”.',
    },
    proyecto: 'El kit del Copiloto: comando /cierre-mensual, skill kpi-hr con vuestras definiciones, servidor MCP que solo devuelve agregados, y todo empaquetado como plugin copiloto-hr que un compañero instala y prueba.',
    lecciones: [
      { id: 'mapa', t: 'Mapa: comando, skill, MCP, subagente y plugin' },
      {
        id: 'comandos', t: 'Comandos personalizados: cuándo y cómo', decision: 'comandos',
        pregunta: '¿Cuándo merece la pena convertir lo que pides a mano en un /comando?',
        regla: 'Si repites el mismo flujo de pasos tres veces, conviértelo en comando. Si el comando hace algo con consecuencias (enviar, publicar, borrar), que solo lo puedas lanzar tú.',
        como: [
          'Archivo <code>.claude/skills/&lt;nombre&gt;/SKILL.md</code> (el formato clásico <code>.claude/commands/&lt;nombre&gt;.md</code> sigue funcionando).',
          '<code>$ARGUMENTS</code> recoge lo que escribes después del comando.',
          '<code>disable-model-invocation: true</code> evita que Claude lo lance por su cuenta.',
        ],
        casoPractico: '<code>/cierre-mensual 2026-10</code>: ejecuta el pipeline, comprueba las cifras y deja el borrador del informe, siempre con los mismos pasos y sin olvidar ninguno.',
      },
      { id: 'primera-skill', t: 'Tu primera skill: las definiciones de KPI que Claude carga sola' },
      { id: 'acotar', t: 'Acotar y probar una skill: que se active cuando toca, y solo entonces' },
      {
        id: 'auditar', t: 'Skills de otros: instalar, adaptar o escribir la tuya', decision: 'auditar',
        pregunta: 'He encontrado una skill que parece útil: ¿la instalo tal cual, la adapto o escribo la mía?',
        regla: 'Instálala si viene de una fuente de confianza, hace <b>exactamente</b> tu tarea y has leído todos sus archivos. Adáptala si el método es bueno pero no encaja con tus datos o tu forma de trabajar. Escribe la tuya si toca datos sensibles o es tu ventaja competitiva.',
        como: [
          'Leer SKILL.md entero y cada script: ¿qué archivos toca?, ¿se conecta a internet?, ¿ejecuta comandos?',
          'Revisar la ficha en <code>/plugin</code>: qué instala (skills, agentes, hooks, MCP) y cuánto contexto gasta.',
          'Probarla primero en un proyecto de prueba, con datos ficticios, nunca con datos de empleados.',
        ],
        casoPractico: 'Una skill de la comunidad que “prepara informes de nómina” sube el archivo a un servicio externo para maquetarlo: con datos de empleados se descarta, y su método se reescribe en una skill propia.',
      },
      { id: 'mcp', t: 'MCP: Claude consulta tus datos sin ver a las personas' },
      { id: 'plugins', t: 'Plugin: el Copiloto que tu equipo instala con una línea' },
      { id: 'test', t: 'Test y proyecto del pilar', test: true },
    ],
  },
  {
    id: 'orquestacion', num: '05', titulo: 'Orquestación', tema: 'Agentes, subagentes y contexto aislado', nivel: 'Avanzado',
    caso: 'Un equipo de agentes que criba candidatos y redacta el informe final.',
    proyecto: 'Diseña el equipo de agentes de tu proyecto: quién hace qué y qué devuelve cada uno.',
    lecciones: [
      { id: 'agente', t: 'Qué es un agente: el bucle pensar → usar herramienta → mirar' },
      { id: 'subagentes', t: 'Subagentes y contexto aislado' },
      {
        id: 'decidir', t: 'Subagente, skill o MCP: cómo decidir', decision: 'decidir',
        pregunta: 'Tengo una tarea nueva: ¿la resuelvo con un subagente, una skill o un servidor MCP?',
        regla: '¿Necesitas <b>datos o acciones de un sistema externo</b>? → MCP. ¿Necesitas <b>un método o conocimiento</b> que se aplique en tu conversación? → Skill. ¿Necesitas <b>un trabajo pesado y aislado</b> del que solo quieres el resumen? → Subagente.',
        como: [
          'MCP = las manos: conecta con bolsa, Gmail, bases de datos.',
          'Skill = el manual: cómo valoramos una empresa, cómo redactamos un informe.',
          'Subagente = el becario con su propia mesa: lee 100 documentos y te trae una página.',
        ],
        casoPractico: 'Analizar 100 empresas: MCP para los precios, skill con el método de valoración y subagentes que criban en paralelo.',
      },
      {
        id: 'skills-agentes', t: 'Equipar a tus agentes con skills', decision: 'skills-agentes',
        pregunta: '¿Qué skills le doy a cada agente, y se las cargo desde el principio o dejo que las busque cuando las necesite?',
        regla: 'Precarga (campo <code>skills:</code>) solo lo que el agente usa <b>en todas</b> sus tareas: es su formación de base. Lo que usa a veces, déjalo bajo demanda. Y si un agente no debe usar skills, quítale la herramienta.',
        como: [
          '<code>skills:</code> en el subagente inyecta la skill <b>completa</b> al arrancar: coste fijo de contexto en cada uso.',
          'Sin <code>skills:</code>, el agente descubre y carga skills solo cuando encajan (carga por capas).',
          'Los subagentes no heredan las skills de tu conversación: cada agente lleva su propio equipaje.',
        ],
        casoPractico: 'Equipo que criba 300 currículums: el agente evaluador precarga “criterios-seleccion” (lo usa siempre); “redactar-informe” queda bajo demanda para el agente que escribe el resumen final.',
      },
      { id: 'patrones', t: 'Patrones: en cadena, en paralelo y con revisor' },
      { id: 'worktrees', t: 'Aislar trabajos arriesgados en copias del proyecto (worktrees)' },
      { id: 'test', t: 'Test y proyecto del pilar', test: true },
    ],
  },
  {
    id: 'infraestructura', num: '06', titulo: 'Infraestructura', tema: 'Memoria persistente y permisos', nivel: 'Experto',
    caso: 'Un asistente financiero que recuerda tu cartera y no toca lo que no debe.',
    proyecto: 'Escribe la política de memoria y permisos de tu proyecto antes de dárselo a un cliente.',
    lecciones: [
      {
        id: 'memoria', t: 'Memoria a corto y largo plazo, /rules y .cursorrules', decision: 'memoria',
        pregunta: '¿Qué debe recordar Claude solo en esta conversación y qué tiene que saber siempre?',
        regla: 'Lo que importa para la tarea de hoy se queda en la conversación. Lo que repetirías mañana va a un archivo de reglas. Lo que solo importa en una carpeta va a una regla de esa carpeta.',
        como: [
          '<b>Corto plazo</b>: la conversación. Se vacía con <code>/clear</code> y se resume con <code>/compact</code>.',
          '<b>Largo plazo</b>: <code>CLAUDE.md</code> (lo escribes tú) y la memoria automática <code>MEMORY.md</code> (la escribe Claude).',
          '<b>Por zonas</b>: <code>.claude/rules/*.md</code> con <code>paths:</code>. Equivalen a <code>.cursorrules</code> / <code>.cursor/rules/</code> en Cursor; <code>AGENTS.md</code> es el formato que comparten varias herramientas.',
        ],
        casoPractico: 'El asistente recuerda tu perfil de riesgo (largo plazo), las reglas de /datos-cartera (por zona) y olvida el borrador de hoy (corto plazo).',
      },
      {
        id: 'permisos', t: 'Permisos en proyectos complejos', decision: 'permisos',
        pregunta: '¿Qué puede hacer Claude sin preguntar, qué debe consultarme y qué no debe hacer nunca?',
        regla: 'Lo que no debe pasar nunca va a <b>deny</b>; lo arriesgado pero necesario, a <b>ask</b>; lo rutinario, a <b>allow</b>. Deny gana siempre, aunque otra regla diga allow.',
        como: [
          'Reglas en <code>.claude/settings.json</code> (equipo) o <code>.claude/settings.local.json</code> (solo tú).',
          'Ejemplos: <code>Read(./.env)</code>, <code>Bash(git push *)</code>, <code>Edit(datos/crudos/**)</code>.',
          'Modos: manual, aceptar ediciones, plan, auto… y hooks para lo que debe cumplirse sin excepción.',
        ],
        casoPractico: 'Proyecto de nóminas: Claude lee el código libremente, pregunta antes de hacer push y nunca abre los ficheros con DNI.',
      },
      { id: 'hooks', t: 'Hooks: reglas que se cumplen siempre' },
      { id: 'sandbox', t: 'Sandbox y datos sensibles' },
      { id: 'test', t: 'Test y proyecto del pilar', test: true },
    ],
  },
];

// Proyecto insignia: el hilo conductor del máster. Cada pilar construye una pieza.
const INSIGNIA = {
  titulo: 'Copiloto de People Analytics',
  frase: 'Un sistema de IA que prepara el cierre mensual de RR. HH.: limpia la exportación del HRIS, calcula los KPI, analiza los comentarios de las encuestas y redacta el informe para dirección, con los datos personales protegidos.',
  porque: 'Es el tipo de proyecto que da continuidad y visibilidad: ahorra horas cada mes, lo usa dirección y te convierte en la persona que sabe montar IA en RR. HH.',
  cliente: 'Versión cliente: “cierre mensual de RR. HH. como servicio” para pymes sin equipo de People Analytics.',
  piezas: {
    'dia-cero': 'El repositorio del proyecto: carpetas, datos ficticios con la forma de tu HRIS, CLAUDE.md con tus definiciones de KPI y primer commit.',
    'economia': 'El presupuesto: cuánto cuesta analizar 3.000 comentarios, qué se criba con Python y qué modelo usar en cada paso.',
    'prompting': 'Los prompts del analista: el informe mensual con formato verificable y la clasificación de comentarios con ejemplos.',
    'conexiones': 'El kit del cierre: comando /cierre-mensual, skill con vuestras definiciones de KPI, un servidor MCP que solo devuelve agregados y el plugin para que tu equipo lo use igual.',
    'orquestacion': 'El equipo de agentes: el código carga, limpia y calcula; un clasificador analiza los comentarios en paralelo, un redactor escribe y un revisor independiente comprueba cada cifra. Tú apruebas lo irreversible.',
    'infraestructura': 'Listo para producción: memoria del proyecto, permisos, hook de protección de datos personales y entorno aislado.',
  },
};

const LAB = { id: 'laboratorio', num: 'LAB', titulo: 'Construyendo desde 0', tema: 'Describe tu proyecto y obtén su arquitectura IA', nivel: 'Simulador', lecciones: [] };

// Lista plana de las decisiones de arquitecto, con su pilar
const DECISIONES = PILARES.flatMap(p => p.lecciones.filter(l => l.decision).map(l => ({ ...l, pilar: p })));
