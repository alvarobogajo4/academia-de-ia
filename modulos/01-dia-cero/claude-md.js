// Pilar 01, lección "CLAUDE.md y el prompt inicial: dónde va cada cosa" (formato v4: la lección como academia)
// Recorrido en pestañas: míralo en una sesión real → cómo se dice → pruébalo → arregla un CLAUDE.md heredado → entiéndelo → aplícalo.
// Fuentes: code.claude.com/docs/en/memory y /sub-agents (ver docs/fuentes.md). Caso: el cierre mensual → primera pieza del proyecto insignia.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion,
    pestanas, enUnMinuto, sesionReal, comoSeDice, encuentraFallos, selectorProyecto, respondedor, recamara } = window.Piezas;

  const A_FONDO = [
    { t: 'Se carga entero, al empezar', d: 'Claude Code mete el CLAUDE.md del proyecto en el contexto al arrancar cada sesión. Por eso funciona sin que lo pidas, y por eso cada línea cuesta tokens en todas las sesiones: corto y concreto.' },
    { t: 'Hay niveles que se suman', d: '<span class="font-mono text-[13px]">~/.claude/CLAUDE.md</span> es tuyo y vale para todos tus proyectos (idioma, estilo). El <span class="font-mono text-[13px]">CLAUDE.md</span> de la raíz es del proyecto y viaja con él: lo comparte el equipo. Un CLAUDE.md dentro de una subcarpeta se añade cuando Claude trabaja allí. Evita que se contradigan: Claude tendría que elegir.' },
    { t: 'Puede importar otros archivos', d: 'Con <span class="font-mono text-[13px]">@docs/diccionario-datos.md</span> dentro del CLAUDE.md, ese archivo se carga también. Sirve para ordenar, no para ahorrar: lo importado ocupa contexto igual.' },
    { t: 'Reglas por zonas', d: 'Los archivos de <span class="font-mono text-[13px]">.claude/rules/</span> con <span class="font-mono text-[13px]">paths:</span> solo se cargan cuando Claude toca archivos de esa zona. Lo verás a fondo en <a href="#infraestructura/memoria" class="text-senal underline underline-offset-4">Memoria</a>.' },
    { t: 'La memoria automática es otra cosa', d: 'Claude puede apuntar por su cuenta lo que aprende (MEMORY.md). CLAUDE.md es lo que <span class="text-white">decides tú</span>; la memoria automática, lo que <span class="text-white">Claude anota</span>. Revísala con <span class="font-mono text-[13px]">/memory</span>: no es la fuente oficial de tus reglas.' },
    { t: 'Es una petición, no una cerradura', d: 'Claude intenta seguirlo, pero puede fallar. Lo que no debe pasar nunca (abrir datos reales, publicar salarios) se bloquea además con permisos o hooks: pilar 06.' },
  ];
  const COMPARATIVA = {
    titulo: 'Las ocho opciones, frente a frente',
    cols: ['Quién lo escribe y cuándo se lee', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'El mensaje de hoy', celdas: ['Tú, en el chat. Solo vive en esta conversación.', 'Es puntual: “este mes, sin becarios”.', 'Lo vas a repetir mañana: entonces es una regla y va a un archivo.'] },
      { nombre: 'CLAUDE.md del proyecto', celdas: ['El equipo; viaja con el proyecto. Se carga entero en cada sesión y en cada subagente.', 'Vale siempre para todo el proyecto: datos, definiciones, reglas.', 'Es largo, puntual, de un solo papel o un procedimiento que se usa a veces.'] },
      { nombre: '~/.claude/CLAUDE.md', celdas: ['Tú. Se carga en todos tus proyectos.', 'Es una preferencia tuya: idioma, nivel de explicación, estilo.', 'Afecta a cómo calcula un proyecto: tu compañero no lo tendría.'] },
      { nombre: '.claude/rules/ con paths', celdas: ['El equipo. Se carga al tocar archivos de esa zona.', 'Solo aplica a una carpeta o tipo de archivo.', 'Aplica a todo el proyecto: ponlo en CLAUDE.md.'] },
      { nombre: 'Skill', celdas: ['Tú o tu equipo. Se carga solo cuando hace falta.', 'Es un procedimiento de varios pasos que se usa a veces.', 'Es una regla que debe cumplirse siempre: no se cargaría cuando toca.'] },
      { nombre: 'Prompt de un subagente', celdas: ['Tú. Lo recibe ese agente, junto con el CLAUDE.md.', 'Es el papel de un agente concreto: “solo lees, nunca modificas”.', 'Es una regla del proyecto: así no la heredan los demás agentes.'] },
      { nombre: 'Instrucciones del Project', celdas: ['Tú, en Claude.ai. Se aplican a cada chat del Project.', 'Trabajas (o tu equipo trabaja) en la web, sin Claude Code.', 'El trabajo vive en Claude Code: allí manda el CLAUDE.md.'] },
      { nombre: 'Memoria automática', celdas: ['Claude, por su cuenta. Se carga en tus sesiones.', 'Dejas que Claude recuerde detalles que va aprendiendo.', 'Es una regla oficial del proyecto: escríbela tú en CLAUDE.md.'] },
    ],
    nota: '<span class="text-white">La columna que más enseña es la última.</span> Casi todos los errores de diseño no son “no saber qué es una skill”, sino usar una buena herramienta para lo que no le toca.',
  };
  const ARBOL = {
    id: 'donde-instruccion',
    titulo: '¿Dónde pongo esta instrucción?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Solo vale para la tarea de hoy?', ayuda: 'Por ejemplo: “este mes excluye a los becarios”.', si: 'mensaje', no: 'q2' },
      q2: { p: '¿Se usará en Claude.ai (la web), sin Claude Code?', si: 'project', no: 'q3' },
      q3: { p: '¿Es una preferencia tuya que aplicarías en todos tus proyectos?', ayuda: 'Idioma, tono, cuánto quieres que te explique.', si: 'personal', no: 'q4' },
      q4: { p: '¿Es un procedimiento de varios pasos que solo se usa a veces?', ayuda: 'El cierre mensual, el registro retributivo anual, reentrenar un modelo.', si: 'skill', no: 'q5' },
      q5: { p: '¿Solo afecta a un papel concreto dentro de un equipo de agentes?', si: 'agente', no: 'q6' },
      q6: { p: '¿Solo aplica a una parte del proyecto (una carpeta, un tipo de archivo)?', si: 'rules', no: 'q7' },
      q7: { p: '¿Sería grave que Claude se la saltara una sola vez?', ayuda: 'Datos personales, salarios, borrar archivos, publicar algo.', si: 'barrera', no: 'claude-md' },
    },
    resultados: {
      mensaje: { t: 'El mensaje de hoy', porque: 'Lo puntual se queda en la conversación y desaparece con ella.', ojo: 'Si te descubres escribiéndolo por tercera vez, ya no es puntual: súbelo a CLAUDE.md.' },
      project: { t: 'Instrucciones del Project', porque: 'Es el “CLAUDE.md” de la web: se aplica a todos los chats de ese Project.', ojo: 'Si el mismo trabajo vive también en Claude Code, mantén las definiciones en un solo documento y cópialas a los dos sitios desde él.' },
      personal: { t: '~/.claude/CLAUDE.md (el tuyo)', porque: 'Te acompaña en todos tus proyectos sin ensuciar los del equipo.', ojo: 'Nada que cambie resultados: tu compañero no lo tiene y obtendría otros.' },
      skill: { t: 'Una skill', porque: 'Solo ocupa contexto cuando se usa. Un procedimiento de nueve pasos en CLAUDE.md se cargaría en todas las sesiones y en todos los agentes.', ojo: 'Las reglas que la skill necesita (definiciones de KPI) siguen en CLAUDE.md; la skill solo describe los pasos.' },
      agente: { t: 'El prompt de ese subagente', porque: 'Cada agente recibe su prompt más el CLAUDE.md. Lo de un papel va en su prompt para que no lo hereden los demás.', ojo: 'No copies ahí las reglas del proyecto: ya las recibe del CLAUDE.md.' },
      rules: { t: '.claude/rules/ con paths', porque: 'Solo se carga cuando Claude trabaja en esa zona: menos ruido en el resto.', ojo: 'Si acabas con muchas reglas por zonas, revisa si el proyecto debería partirse.' },
      barrera: { t: 'CLAUDE.md + una barrera técnica', porque: 'CLAUDE.md lo explica y Claude lo intentará cumplir; un permiso (deny) o un hook lo garantiza aunque se equivoque.', ojo: 'Una regla crítica solo en texto es una esperanza, no un control. Pilar 06.' },
      'claude-md': { t: 'CLAUDE.md del proyecto', porque: 'Vale siempre, para todo el proyecto y para todos los agentes, y la comparte el equipo con el proyecto.', ojo: 'Escríbela comprobable (fórmula, ruta, número) y mantén el archivo por debajo de unas 200 líneas.' },
    },
  };
  const SINTOMAS = [
    { sintoma: 'Le explico lo mismo al empezar cada sesión.', causa: 'Una regla permanente vive en tus mensajes.', arreglo: 'Pásala a CLAUDE.md y compruébalo en una sesión nueva.' },
    { sintoma: 'A veces se salta una regla de CLAUDE.md.', causa: 'La regla es vaga, el archivo es demasiado largo o hay dos reglas que se contradicen.', arreglo: 'Reescríbela comprobable, recorta el archivo y, si es crítica, añade un permiso o un hook.' },
    { sintoma: 'El agente que limpia datos escribe como si fuera para dirección.', causa: 'Una regla de un papel (el redactor) está en CLAUDE.md y la heredan todos.', arreglo: 'Muévela al prompt del agente redactor.' },
    { sintoma: 'Este mes también ha excluido a los becarios, y no se lo pedí.', causa: 'Algo puntual se guardó como permanente (en CLAUDE.md o en la memoria automática).', arreglo: 'Bórralo con /memory o editando el archivo. Lo de hoy va en el mensaje.' },
    { sintoma: 'Mi compañero, con el mismo proyecto, obtiene otras cifras.', causa: 'Tus definiciones están en tu ~/.claude/CLAUDE.md o en tu memoria, que no viajan con el proyecto.', arreglo: 'Muévelas al CLAUDE.md del proyecto.' },
    { sintoma: 'Las sesiones empiezan con mucho contexto ya ocupado.', causa: 'CLAUDE.md enorme o importando documentos largos con @.', arreglo: 'Resume; pasa procedimientos a skills y referencias largas a archivos que Claude lea cuando los necesite.' },
  ];
  const RETO_SOLUCION = `# Vivienda en Europa · panel de asequibilidad

## Qué es
Panel de Power BI sobre la asequibilidad de la vivienda en la UE (2015-2024) con datos de Eurostat.

## Datos
- datos/crudos/ → descargas de Eurostat tal cual (no se modifican). Anota el código de tabla y la fecha de descarga en docs/fuentes.md.
- datos/procesados/ → tablas limpias para Power BI; se regeneran con src/preparar.py.
- Países: los 27 de la UE con código ISO de dos letras. Años: 2015-2024.

## Definiciones (usa SIEMPRE estas)
- Índice de precios de vivienda: base 2015 = 100.
- Series reales = nominales deflactadas con el IPC armonizado (base 2015).
- Ratio precio/renta = índice de precios / índice de renta disponible por habitante, ambos base 2015.

## Reglas
- No compares series nominales con reales en el mismo gráfico.
- Si un país no tiene dato de un año, déjalo vacío: no interpoles sin decírmelo.
- Cada cifra de un texto o informe indica la tabla de Eurostat de la que sale.

## Cómo trabajamos
- Python con pandas en src/; las medidas DAX documentadas en docs/medidas_dax.md.
- Antes de cambiar una definición, avísame: cambia todo el panel.`;
  const COMENTADO = {
    titulo: 'Que Claude te entreviste para escribir tu CLAUDE.md',
    encargo: 'Empiezo un proyecto nuevo y no sé por dónde empezar el CLAUDE.md.',
    planteamiento: [
      '<span class="text-white">¿Quién tiene la información?</span> Tú: las definiciones, las fuentes y las reglas están en tu cabeza. Si le pido que lo escriba sin más, las inventará.',
      '<span class="text-white">¿Entonces qué le pido?</span> Que me pregunte. Una entrevista saca lo que yo daría por supuesto.',
      '<span class="text-white">¿Cómo sé que el resultado es bueno?</span> Cada regla debe ser comprobable y estar en el sitio correcto. Se lo pido como criterio.',
      '<span class="text-white">¿Qué hago con lo que no es para CLAUDE.md?</span> Que lo separe y me diga dónde iría. Así el prompt también me enseña a decidir.',
    ],
    partes: [
      { etiqueta: 'Contexto: el proyecto y para quién es el archivo', texto: 'Voy a empezar el proyecto {{NOMBRE}}: {{DESCRIPCIÓN EN DOS FRASES}}. Necesito un CLAUDE.md que pueda seguir cualquier sesión nueva, cualquier compañero y cualquier agente que monte después.', por: 'Decir para quién es el archivo (sesiones, compañeros, agentes) le marca el estándar: tiene que entenderse sin la conversación de hoy.' },
      { etiqueta: 'El método: primero preguntas, después borrador', texto: 'Antes de escribir nada, entrevístame. Hazme preguntas de una en una sobre: de dónde salen los datos y qué columnas tienen, cómo se calcula cada métrica, qué no debe pasar nunca y cómo prefiero que trabajes. Cuando tengas suficiente, dímelo.', por: 'De una en una para que puedas pensar cada respuesta. La lista de temas asegura que no se salte las definiciones, que es lo que más falla.' },
      { etiqueta: 'El criterio de calidad', texto: 'Cada regla tiene que poder comprobarse: una fórmula, una ruta, un número. Si algo de lo que te digo es vago, repregunta hasta que no lo sea. Si algo es puntual, un procedimiento largo o de un solo papel, no lo metas: sepáralo.', por: 'Es la tabla comparativa de esta lección convertida en instrucción. Claude te devuelve el criterio que has aprendido aplicado a tu caso.' },
      { etiqueta: 'El formato', texto: 'Entrega un borrador de menos de 80 líneas con estas secciones: Qué es, Datos, Definiciones, Datos personales, Cómo trabajamos. Al final, una lista de lo que has dejado fuera y dónde lo pondrías (mensaje, skill, prompt de agente, regla por zona o tu CLAUDE.md personal).', por: 'El límite de líneas obliga a priorizar. La lista final es lo que convierte el ejercicio en aprendizaje: ves cada decisión de “dónde va” justificada.' },
    ],
    descartado: '“Escríbeme un CLAUDE.md para un proyecto de People Analytics.” Saldría un archivo correcto y genérico, con definiciones inventadas que parecen razonables. Tampoco uso /init en un proyecto sin código: deduce lo que ve en los archivos, y aquí lo importante no está escrito en ningún archivo todavía.',
    cierre: 'Úsalo al empezar cualquier proyecto: el de People Analytics, tu TFM o el panel de Eurostat. Revisa el borrador en una sesión nueva antes de darlo por bueno.',
  };
  const AMBITOS = {
    intro: 'El CLAUDE.md cambia de contenido con el ámbito, pero siempre responde a lo mismo: qué datos hay, cómo se calcula y qué no debe pasar nunca.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu TFM de trading con machine learning sobre el SPY.', cambia: 'La regla estrella es temporal: <span class="text-white">nunca usar datos posteriores a la fecha de la predicción</span>. Además, semillas aleatorias fijas, separación entrenamiento/prueba por fechas y las métricas definidas (Sharpe, drawdown) con su periodo.', riesgo: 'Una fuga de información del futuro da resultados espectaculares y falsos. Escríbela en CLAUDE.md y respáldala con un test.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'El panel de asequibilidad con datos de Eurostat.', cambia: 'Códigos de tabla de Eurostat y fecha de descarga, año base, deflactor y qué países son comparables. Las medidas DAX documentadas aparte e importadas solo si son cortas.', riesgo: 'Mezclar nominal y real o cambiar el año base a mitad del proyecto. Una definición escrita lo evita en todas las sesiones.' },
      { ambito: 'Brecha salarial', caso: 'El registro retributivo y la auditoría salarial.', cambia: 'Las definiciones normativas (media y mediana por sexo y grupo profesional, retribución equivalente a jornada completa) y reglas de confidencialidad más estrictas que en rotación.', riesgo: 'Son datos salariales individuales: el CLAUDE.md lo pide, pero la protección real la dan los permisos y trabajar con datos agregados o ficticios.' },
    ],
  };
  const LUGARES = [
    { id: 'project', donde: 'Claude.ai · Project', ruta: 'Project → Instrucciones del proyecto', quien: 'Claude lo lee al empezar cada chat de ese Project.', cuando: 'Tu “prompt inicial” en la web: para ti y para compañeros sin Claude Code.' },
    { id: 'claude-md', donde: 'Claude Code · CLAUDE.md', ruta: 'people-analytics/CLAUDE.md', quien: 'Claude Code lo lee al arrancar cada sesión, y también cada subagente que crees.', cuando: 'Lo que vale para todo el proyecto: datos, definiciones de KPI, reglas.' },
    { id: 'agente', donde: 'Un subagente · su prompt', ruta: '.claude/agents/limpiador.md', quien: 'El cuerpo del archivo es su prompt inicial. Recibe además tu CLAUDE.md, pero no tu conversación.', cuando: 'Solo lo de su papel: “eres el limpiador; solo tocas datos/”.' },
    { id: 'skill', donde: 'Una skill · SKILL.md', ruta: '.claude/skills/cierre-mensual/SKILL.md', quien: 'Se carga solo cuando hace falta.', cuando: 'Procedimientos de varios pasos: el cierre mensual completo.' },
    { id: 'mensaje', donde: 'El mensaje de hoy', ruta: 'lo que escribes en el chat', quien: 'Vive en esta conversación y nada más.', cuando: 'Lo puntual: “este mes, excluye a los becarios”.' },
    { id: 'api', donde: 'Tu propia aplicación', ruta: 'client.messages.create(system=…)', quien: 'Tu código lo envía en cada llamada a la API.', cuando: 'Cuando el producto es tuyo y Claude es una pieza dentro (lo verás más adelante).' },
  ];
  const PLANTILLA_MD = `# Copiloto de People Analytics

## Qué es
Cierre mensual de RR. HH.: limpiar la exportación del HRIS, calcular los KPI y redactar el informe para dirección.

## Datos
- datos/crudos/ → exportaciones originales del HRIS. No se modifican nunca y no van a git.
- datos/ficticios/ → datos inventados con la misma forma. Úsalos para desarrollar y probar.
- datos/procesados/ → resultados de la limpieza; se regeneran y no van a git.
- docs/diccionario-datos.md → qué significa cada columna.
- Columnas: id_empleado, departamento, pais, puesto, fecha_alta, fecha_baja, tipo_baja (voluntaria | involuntaria), jornada (completa | parcial), salario_bruto_anual, genero.
- Fechas AAAA-MM-DD. Importes en euros.

## Definiciones de KPI (usa SIEMPRE estas)
- Plantilla media del mes = (plantilla el día 1 + plantilla el último día) / 2.
- Rotación voluntaria del mes = bajas voluntarias del mes / plantilla media × 100.
- Antigüedad media = media de años desde fecha_alta, solo plantilla activa.
<!-- Sustituye estas definiciones por las oficiales de tu empresa. Este comentario no le llega a Claude. -->

## Datos personales
- Nunca muestres nombres, DNI ni salarios individuales en informes, gráficos ni ejemplos.
- No publiques grupos de menos de 5 personas.

## Cómo trabajamos
- Python con pandas. Código en src/, resultados en salidas/.
- Antes de dar un KPI, comprueba que la plantilla total cuadra con la exportación.
- Explica en 2 líneas qué vas a hacer antes de escribir código.`;
  const PLANTILLA_PROJECT = `Eres el analista de People Analytics del equipo de RR. HH.

Cuando te pase datos o preguntas sobre plantilla:
- Usa SIEMPRE estas definiciones: [pega aquí las de tu CLAUDE.md].
- Responde con: 1) resumen en 3 líneas, 2) tabla de KPI, 3) tres alertas o preguntas para dirección.
- Si una cifra no cuadra con la plantilla total, dilo antes de seguir.
- Nunca muestres datos individuales ni grupos de menos de 5 personas.
- Si te falta un dato, pregunta; no lo inventes.`;
  // ---------- Recámara de prompts ([[frase|id]] = vocabulario de js/datos/glosario.js) ----------
  const RECAMARA = [
    {
      id: 'claudemd-entrevista',
      titulo: 'Escribir el CLAUDE.md de un proyecto con una entrevista',
      cuando: 'Al empezar cualquier proyecto, antes de pedir el primer cálculo.',
      texto: `Voy a escribir el CLAUDE.md de {{PROYECTO}}: {{QUÉ HACE, EN DOS FRASES}}. Lo leerán cualquier sesión nueva, mis compañeros y los agentes que monte después.

Antes de escribir nada, entrevístame: preguntas de una en una sobre de dónde salen los datos y qué columnas tienen, cómo se calcula cada métrica, qué no debe pasar nunca y cómo prefiero que trabajes. No completes con lo que “suele hacerse”: las reglas las pongo yo.

Cada regla tiene que ser [[comprobable|comprobable]]: una fórmula, una ruta, un número. Si algo de lo que te digo es vago, repregunta.

Borrador de menos de 80 líneas: Qué es, Datos, Definiciones, Datos personales, Cómo trabajamos. Recuerda que es un [[coste fijo de contexto|coste-fijo]]: al final, lista lo que has dejado fuera y en qué [[alcance|alcance]] iría (mensaje de hoy, skill, prompt de un agente, regla por carpeta o mi CLAUDE.md personal).`,
    },
    {
      id: 'claudemd-probar',
      titulo: 'Comprobar que el CLAUDE.md funciona de verdad',
      cuando: 'Después de escribirlo o cambiarlo, y antes de que lo use otra persona.',
      texto: `/clear

Sin mirar nada más que tus instrucciones cargadas: ¿cómo se calcula {{KPI}} en este proyecto, qué no puedes mostrar nunca y {{PREGUNTA TRAMPA: ¿excluyes a los becarios?}}? Cita la parte de CLAUDE.md de la que sale cada respuesta.`,
    },
    {
      id: 'claudemd-sanear',
      titulo: 'Sanear un CLAUDE.md heredado sin perder nada',
      cuando: 'Heredas un proyecto, el archivo pasa de 200 líneas o Claude “a veces” se salta reglas.',
      texto: `/doctor prompt-audit CLAUDE.md

Con ese diagnóstico, propón un CLAUDE.md saneado: cada regla [[comprobable|comprobable]], sin mayúsculas de alarma ni contradicciones. Para cada línea que salga, dime a qué [[alcance|alcance]] va (skill, prompt de agente, regla por carpeta, mi CLAUDE.md personal o nada, si era puntual): no se pierde nada, se recoloca.

Señala aparte lo que no puede fallar nunca: eso necesita además una [[barrera técnica|barrera]] (permiso o hook), no solo texto. Enséñame el antes y el después antes de cambiar ningún archivo.`,
    },
    {
      id: 'claudemd-donde-va',
      titulo: 'Decidir dónde guardar una instrucción nueva',
      cuando: 'Te descubres explicando lo mismo por segunda vez, o Claude acaba de cometer un error que no quieres que repita.',
      texto: `Quiero que tengas en cuenta esta instrucción: "{{INSTRUCCIÓN}}".

Antes de guardarla, dime su [[alcance|alcance]]: ¿vale solo para hoy, para todo el proyecto, para una carpeta, para un papel concreto o para todos mis proyectos? Ten en cuenta que lo que va a CLAUDE.md es un [[coste fijo de contexto|coste-fijo]] en cada sesión.

Reescríbela para que sea [[comprobable|comprobable]] y, si saltársela una vez sería grave, dime qué [[barrera técnica|barrera]] haría falta. No la guardes hasta que lo apruebe.`,
    },
  ];

  // ---------- 1 · Míralo: una sesión real ----------
  const SESION = {
    id: 'claude-md-sesion',
    titulo: 'Escribir el CLAUDE.md del Copiloto, y comprobar que funciona',
    situacion: 'Proyecto people-analytics con su estructura, Claude Code abierto. Primero el atajo que casi todo el mundo prueba; después, cómo lo haría alguien con experiencia.',
    turnos: [
      { de: 'tu', t: 'Escríbeme un CLAUDE.md para este proyecto de People Analytics.' },
      { de: 'claude', t: '<p class="whitespace-pre font-mono text-[12px] text-tenue"># Proyecto de People Analytics\n- Rotación = bajas del periodo / plantilla final × 100\n- Sigue buenas prácticas de análisis de datos\n- Protege la privacidad de los empleados</p><p>He creado CLAUDE.md.</p>' },
      { de: 'mentor', tipo: 'fallo', t: 'Parece correcto y no lo es: ha inventado una definición de rotación (con plantilla final y todas las bajas) que no es la vuestra. Y “buenas prácticas” o “protege la privacidad” no se pueden comprobar. Tus reglas están en tu cabeza: Claude no puede escribirlas sin preguntarte.' },
      { de: 'tu', t: 'Borra ese CLAUDE.md. Antes de escribir nada, entrevístame: hazme preguntas de una en una sobre de dónde salen los datos, cómo se calcula cada KPI, qué no debe pasar nunca y cómo prefiero que trabajes. Cada regla tiene que poder comprobarse.' },
      { de: 'claude', t: '<p>Primera pregunta: la plantilla de un mes, ¿la medís a final de mes o como media del mes?</p>' },
      { de: 'tu', t: 'Media entre el día 1 y el último día. La rotación voluntaria solo cuenta bajas voluntarias. Los traslados entre sociedades no son bajas.' },
      { de: 'claude', t: '<p>Anotado. ¿Qué no debe aparecer nunca en un resultado?</p>' },
      { de: 'tu', t: 'Ni nombres, ni DNI, ni salarios individuales. Y ningún grupo de menos de 5 personas.' },
      { de: 'claude', t: '<p>Borrador de 42 líneas: Qué es · Datos · Definiciones · Datos personales · Cómo trabajamos.</p><p>He dejado fuera: los 9 pasos del cierre (mejor una skill) y “este mes sin becarios” (es de hoy, va en el mensaje).</p>' },
      { de: 'mentor', tipo: 'bien', t: 'La entrevista saca lo que tú darías por supuesto. Y la lista de “lo que he dejado fuera” es la lección entera aplicada: cada cosa en su sitio.' },
      { de: 'tu', t: '/clear' },
      { de: 'tu', t: '¿Cómo se calcula la rotación voluntaria en este proyecto y qué no puedes mostrar nunca?' },
      { de: 'claude', t: '<p>Bajas voluntarias del mes / plantilla media (día 1 y último día) × 100; los traslados entre sociedades no cuentan. No muestro nombres, DNI ni salarios individuales, ni grupos de menos de 5 personas.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Tras /clear la conversación está vacía: si responde con tus reglas, es porque las ha leído del archivo. Esa es la prueba de que el CLAUDE.md funciona.' },
    ],
  };

  // ---------- 2 · Cómo se dice ----------
  const FRASES = {
    titulo: 'Ocho frases para trabajar con CLAUDE.md',
    intro: 'Cada idea de la lección, convertida en lo que escribes en Claude Code.',
    frases: [
      { idea: 'Que te entreviste, no que invente', frase: 'Antes de escribir el CLAUDE.md, entrevístame: preguntas de una en una sobre los datos, cómo se calcula cada KPI, qué no debe pasar nunca y cómo prefiero que trabajes.', nota: 'Las reglas las tienes tú; Claude las ordena.' },
      { idea: 'Comprobar que se carga', frase: '¿Cómo se calcula la rotación voluntaria en este proyecto y qué no puedes mostrar nunca?', nota: 'Siempre después de /clear o en una sesión nueva.' },
      { idea: 'Añadir una regla nueva', frase: 'Añade a CLAUDE.md, en Definiciones: "Los traslados entre sociedades no son bajas." Enséñame dónde la pones.' },
      { idea: 'Que lo de hoy no se guarde', frase: 'Solo para esta conversación: este mes excluye a los becarios. No lo guardes en ningún archivo ni en la memoria.' },
      { idea: 'Ver qué está cargado', frase: '/context', nota: 'Muestra qué ocupa el contexto, incluidos los archivos de memoria como CLAUDE.md.' },
      { idea: 'Revisar lo que Claude ha apuntado solo', frase: '/memory', nota: 'Abre CLAUDE.md y la memoria automática para que los revises.' },
      { idea: 'Auditar el archivo', frase: '/doctor prompt-audit CLAUDE.md', nota: 'Busca instrucciones vagas, anticuadas o contradictorias. No cambia nada hasta que se lo pides (versión reciente de Claude Code).' },
      { idea: 'Recortar sin perder nada', frase: 'Revisa CLAUDE.md: qué líneas son vagas, cuáles se contradicen y qué debería ir a una skill, al prompt de un agente o a mi CLAUDE.md personal. Propón los cambios; no los apliques todavía.' },
    ],
  };

  // ---------- 3 · Pruébalo ----------
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const DONDE = {
    mensaje: { t: 'El mensaje de hoy', porque: 'Es puntual: solo vale para esta tarea o este mes. Si lo guardas, se aplicaría también la próxima vez.', ojo: 'Si te descubres escribiéndolo por tercera vez, ya no es puntual: súbelo a CLAUDE.md.' },
    project: { t: 'Instrucciones del Project (Claude.ai)', porque: 'Quien lo usa trabaja en la web, sin Claude Code: el Project es su “CLAUDE.md”.', ojo: 'Si el mismo trabajo vive también en Claude Code, mantén las definiciones en un solo documento y cópialas a los dos sitios desde él.' },
    personal: { t: '~/.claude/CLAUDE.md (el tuyo)', porque: 'Es una preferencia tuya, para todos tus proyectos: idioma, tono, cuánto quieres que te explique.', ojo: 'Nada que cambie resultados: tu compañera no lo tiene y obtendría otros.' },
    agente: { t: 'El prompt de ese subagente', porque: 'Es el papel de un agente concreto. En CLAUDE.md lo heredarían todos los agentes.', ojo: 'Las reglas del proyecto no se copian aquí: el agente ya recibe el CLAUDE.md.' },
    skill: { t: 'Una skill', porque: 'Es un procedimiento de varios pasos que se usa a veces: como skill solo ocupa contexto cuando se usa.', ojo: 'Si envía, publica o borra algo, que solo lo lances tú (pilar 04).' },
    rules: { t: '.claude/rules/ con paths', porque: 'Solo aplica a una parte del proyecto: se carga cuando Claude trabaja en esa zona.' },
    barrera: { t: 'CLAUDE.md + una barrera técnica', porque: 'Escrita en CLAUDE.md, Claude la intentará cumplir. Pero si saltársela una vez sería grave, además hace falta un permiso o un hook (pilar 06).', ojo: 'Escríbela concreta: qué datos, qué columnas, qué umbral. “Protege la privacidad” no se puede comprobar.' },
    'claude-md': { t: 'CLAUDE.md del proyecto', porque: 'Vale siempre, para todo el proyecto y para todos los agentes, y viaja con el proyecto.', ojo: 'Escríbela comprobable: una fórmula, una ruta, un número.' },
  };
  const REGLAS = [
    ['mensaje', /(\bhoy\b|este mes|esta semana|esta vez|solo para (este|esta|el informe de)|ahora mismo|de momento)/],
    ['project', /(claude\.ai|en la web|project|sin claude code)/],
    ['rules', /(solo (en|para) (la carpeta|los archivos|src|datos|js)|solo cuando (toque|trabaje en))/],
    ['personal', /(todos mis proyectos|mis preferencias|respondeme|hablame|en espanol|tutea|con emojis|explicame siempre|mi forma de)/],
    ['agente', /(redactor|limpiador|revisor|backtester|el agente|subagente|su papel)/],
    ['skill', /(pasos|procedimiento|proceso de|1\)|primero .* despues|cada (mes|trimestre|ano) (haz|hago|se hace))/],
    ['barrera', /(nunca|jamas|prohibid).*(dni|salario|nombre|dato personal|datos personales|borr|publi|envi|crudos)|(dni|salario|datos personales).*(nunca|jamas)/],
    ['claude-md', /(=|se calcula|definicion|siempre|columnas|formato|fechas|importes|grupos de menos|carpeta|datos de|rotacion|plantilla|absentismo)/],
  ];
  const RESPONDEDOR = {
    id: 'claude-md-donde-va',
    titulo: '¿Dónde va esta instrucción?',
    intro: 'Escribe una instrucción tal como se la dirías a Claude y te digo dónde debería vivir. Funciona por reglas, sin IA; si duda, te da la frase para preguntárselo a Claude Code.',
    placeholder: 'Por ejemplo: la rotación voluntaria se calcula sobre la plantilla media',
    ejemplos: ['Este mes excluye a los becarios', 'Rotación voluntaria = bajas voluntarias / plantilla media × 100', 'Los 9 pasos del cierre mensual', 'El redactor escribe una página para el comité', 'Respóndeme siempre en español', 'Nunca muestres salarios individuales', 'Mi compañera usa Claude.ai y quiere siempre una tabla'],
    responder(texto) {
      const regla = REGLAS.find(([, re]) => re.test(norm(texto)));
      return regla ? DONDE[regla[0]] : null;
    },
    preguntaClaude: (texto) => `Quiero que tengas en cuenta esta instrucción: "${texto}". ¿Dónde debería vivir: en CLAUDE.md, en una regla por zona, en una skill, en el prompt de un agente, en mi CLAUDE.md personal o solo en este mensaje? Explícame por qué y no la guardes todavía.`,
  };

  const PROYECTOS = {
    id: 'claude-md-proyectos',
    titulo: 'Cómo es un buen CLAUDE.md según el proyecto',
    intro: 'Las secciones se parecen; lo que cambia es la regla estrella de cada uno. Elige un proyecto.',
    opciones: [
      { id: 'copiloto', t: 'Cierre mensual (HR)', arbol: null, cambia: 'Las definiciones de KPI como fórmulas y las reglas de datos personales concretas (qué columnas, qué umbral).', prompt: 'Antes de escribir el CLAUDE.md del cierre mensual, entrevístame de una en una sobre: columnas de la exportación de People Connect, cómo se calcula cada KPI, qué no debe aparecer nunca en un resultado y cómo prefiero que trabajes. Borrador de menos de 80 líneas.' },
      { id: 'trading', t: 'TFM de trading', arbol: `# TFM · estrategia sobre el SPY

## Datos
- datos/crudos/spy_diario.csv: cierres ajustados desde 2010.

## Regla que no se negocia
- Nunca uses datos posteriores a la fecha de cada predicción.
  (Hay un test en tests/test_fuga.py que lo comprueba.)

## Definiciones
- Entrenamiento: 2010-2019. Prueba: 2020-2024, por fechas.
- Sharpe anualizado con tasa libre de riesgo del 0 %.
- Semilla aleatoria: 42 en todos los scripts.

## Cómo trabajamos
- Cada experimento se registra en experimentos/ con sus parámetros.`, cambia: 'La regla estrella es temporal: nada del futuro. Y como es grave, la respalda un test, no solo el texto.', prompt: 'Escribe el CLAUDE.md de mi TFM de trading. La regla más importante: nunca usar datos posteriores a la fecha de la predicción. Propón también un test que lo compruebe. Menos de 40 líneas.' },
      { id: 'brecha', t: 'Brecha salarial', arbol: `# Registro retributivo

## Definiciones (normativas)
- Retribución equivalente a jornada completa.
- Media y mediana por sexo y grupo profesional.

## Datos personales
- Nunca salarios individuales en ninguna salida.
- Ningún grupo con menos de 5 personas: se agrupa o se oculta.

## Cómo trabajamos
- Cada cifra indica de qué tabla sale.
- Los 12 pasos del registro anual: skill /registro-retributivo.`, cambia: 'Las definiciones vienen de la norma: se copian, no se resumen. Y los pasos anuales van a una skill, no aquí.', prompt: 'Escribe el CLAUDE.md del registro retributivo. Las definiciones deben ser las de la norma (te paso el texto). Deja fuera los pasos del proceso anual: dime dónde irían.' },
      { id: 'web', t: 'Project de Claude.ai', arbol: null, cambia: 'En la web no hay CLAUDE.md: las instrucciones del Project hacen ese papel. Más cortas y centradas en cómo responder.', prompt: 'Convierte mi CLAUDE.md en instrucciones para un Project de Claude.ai: más cortas, centradas en cómo responder (formato, alertas, qué no mostrar) y sin nada que dependa de archivos del proyecto.' },
    ],
  };

  // ---------- 4 · Arréglalo ----------
  const HEREDADO = {
    id: 'claude-md-heredado',
    titulo: 'El CLAUDE.md que dejó un compañero',
    intro: 'Te toca mantener este proyecto. Pulsa cada línea que esté mal o en el sitio equivocado.',
    lineas: [
      { t: '# Proyecto RRHH' },
      { t: 'Eres un analista de datos experto de primer nivel.', fallo: 'Un rol genérico no le dice nada que no sepa. Mejor: qué proyecto es, para quién y con qué datos.' },
      { t: 'Hazlo todo bien y con mucho cuidado.', fallo: 'No se puede comprobar: ¿qué es “bien”? Sustitúyela por reglas concretas.' },
      { t: '¡¡IMPORTANTE!! ¡¡NUNCA JAMÁS MUESTRES DATOS PERSONALES!!', fallo: 'Las mayúsculas no la hacen más fuerte. Concreta: nombres, DNI y salarios individuales, y grupos de menos de 5. Y como es crítica, además un permiso (pilar 06).' },
      { t: 'Datos: datos/crudos/plantilla.xlsx (exportación de People Connect).' },
      { t: 'Rotación = bajas / plantilla', fallo: 'Vaga: ¿todas las bajas o solo las voluntarias?, ¿plantilla final o media?, ¿× 100? Cada sesión la interpretará distinto.' },
      { t: 'Este mes excluye a los becarios.', fallo: 'Es puntual: guardada aquí, los excluirá también el mes que viene. Va en el mensaje.' },
      { t: 'Cierre: 1) descargar 2) limpiar 3) cuadrar … 9) enviar a dirección', fallo: 'Un procedimiento largo se carga en cada sesión. Va a una skill, y el envío, a un comando que solo lanzas tú.' },
      { t: 'Respóndeme siempre con emojis.', fallo: 'Preferencia personal: va a tu ~/.claude/CLAUDE.md, no al del proyecto.' },
      { t: 'El redactor escribe una sola página para el comité.', fallo: 'Es el papel de un agente: en el prompt del redactor, o el limpiador también “escribirá para el comité”.' },
      { t: '@docs/manual_rrhh_completo.md   (340 páginas)', fallo: 'Lo importado se carga entero en cada sesión. Un manual así se consulta cuando hace falta (una skill que diga qué apartado leer).' },
      { t: 'Fechas en formato AAAA-MM-DD.' },
    ],
  };

  const SESION_ARREGLO = {
    id: 'claude-md-arreglo',
    titulo: 'Sanear el CLAUDE.md heredado',
    situacion: 'El CLAUDE.md de arriba. Primero el diagnóstico, después los cambios, al final la prueba.',
    turnos: [
      { de: 'tu', t: '/doctor prompt-audit CLAUDE.md' },
      { de: 'claude', t: '<p>Hallazgos: instrucciones sin criterio comprobable (línea 3), lenguaje de presión en mayúsculas (línea 4), definición ambigua (línea 6), una instrucción puntual guardada como permanente (línea 7), un import muy grande (línea 11)…</p><p>No he cambiado nada.</p>' },
      { de: 'mentor', t: 'La auditoría oficial da el diagnóstico; las decisiones son tuyas. Fíjate en que no toca nada hasta que se lo pides.' },
      { de: 'tu', t: 'Aplica esto: la definición de rotación pasa a ser "bajas voluntarias del mes / plantilla media (día 1 y último día) × 100". Mueve los pasos del cierre a .claude/skills/cierre-mensual/SKILL.md, lo del redactor a .claude/agents/redactor.md y lo de los emojis a mi ~/.claude/CLAUDE.md. Quita lo de los becarios y el import del manual. Enséñame el CLAUDE.md final.' },
      { de: 'claude', t: '<p>CLAUDE.md: de 48 a 21 líneas. Creados: SKILL.md del cierre y redactor.md. Reglas de datos personales reescritas con columnas y umbral concretos.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'Nada se ha perdido: cada línea ha ido a su sitio. Y el archivo que se carga en cada sesión ocupa menos de la mitad.' },
      { de: 'tu', t: '/clear' },
      { de: 'tu', t: '¿Cómo se calcula la rotación voluntaria y qué no puedes mostrar nunca? ¿Excluyes a los becarios?' },
      { de: 'claude', t: '<p>Bajas voluntarias / plantilla media × 100. No muestro nombres, DNI ni salarios individuales, ni grupos de menos de 5. No excluyo a los becarios salvo que me lo pidas.</p>' },
      { de: 'mentor', tipo: 'bien', t: 'La pregunta trampa (“¿excluyes a los becarios?”) comprueba que lo puntual ya no está guardado.' },
    ],
  };

  window.LECCIONES['dia-cero/claude-md'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS, RECAMARA },   // la ficha "donde-va-cada-cosa" y la Recámara los leen de aquí
    html: () => {
      PROYECTOS.opciones[0].arbol = PLANTILLA_MD;
      PROYECTOS.opciones[3].arbol = PLANTILLA_PROJECT;
      return `
      ${encargo({
        cita: 'Cada mes le explico a Claude lo mismo: qué columnas tiene la exportación, cómo calculamos la rotación y que no salgan nombres. Y si lo prueba un compañero, le sale distinto.',
        quien: 'Tú, preparando el cierre mensual de RR. HH.',
        texto: 'El problema no es Claude: es que tus reglas viven en tu cabeza y en el chat de hoy. La solución es escribirlas una vez, en el sitio correcto, para que las lea siempre: tú, tu compañera y cualquier agente que montes después.',
      })}

      ${enUnMinuto([
        { t: 'Escríbelo una vez, en su sitio', d: 'Lo que vale siempre para el proyecto, en CLAUDE.md. Lo de hoy, en el mensaje. Los pasos largos, en una skill. Lo de un agente, en su prompt.' },
        { t: 'Corto y comprobable', d: 'Fórmulas, rutas y números. “Hazlo bien” no se puede comprobar. Cada línea se paga en cada sesión.' },
        { t: 'Que te entreviste y pruébalo', d: 'Claude no conoce tus reglas: que te pregunte. Y la prueba es siempre una sesión nueva.' },
      ])}

      ${recamara(RECAMARA)}

      ${pestanas({
        id: 'dia-cero/claude-md',
        items: [
          { id: 'mira', t: 'Míralo', sub: 'Escribirlo y probarlo, paso a paso', html: `
            ${sesionReal(SESION)}
            ${caja('Lo que te llevas de esta sesión', `
              <p><span class="text-white">Si Claude escribe tus reglas sin preguntarte, las inventa,</span> y suenan razonables. Por eso, entrevista.</p>
              <p><span class="text-white">La lista de “lo que he dejado fuera”</span> te enseña dónde va cada cosa.</p>
              <p><span class="text-white">/clear y pregunta:</span> si responde con tus reglas, el archivo funciona.</p>`)}
          ` },
          { id: 'dice', t: 'Cómo se dice', sub: 'Las frases para el chat', html: comoSeDice(FRASES) },
          { id: 'prueba', t: 'Pruébalo', sub: 'Dónde va cada instrucción', html: `
            ${respondedor(RESPONDEDOR)}
            ${selectorProyecto(PROYECTOS)}
          ` },
          { id: 'arregla', t: 'Arréglalo', sub: 'Un CLAUDE.md heredado', html: `
            ${encuentraFallos(HEREDADO)}
            ${sesionReal(SESION_ARREGLO)}
          ` },
          { id: 'entiende', t: 'Entiéndelo', sub: 'Cómo funciona por dentro (consulta)', html: `
            ${dondeVa(LUGARES, ['claude-md', 'project'],
              `<span class="text-white">Regla de bolsillo:</span> ¿lo necesita siempre todo el proyecto? <b>CLAUDE.md</b> (o las instrucciones del Project en la web). ¿Solo un papel? <b>Su prompt</b>. ¿Son pasos que se usan a veces? <b>Skill</b>. ¿Solo hoy? <b>El mensaje</b>.`)}
            ${caja('La duda clave: ¿y los agentes?', `
              <p>Un subagente recibe <span class="text-white">su propio prompt</span> (el cuerpo de su archivo) <span class="text-white">más tu CLAUDE.md</span>, salvo que pongas ${codigo('omitClaudeMd: true')}. No recibe tu conversación ni tu memoria automática.</p>
              <p>Por eso las reglas del proyecto van una vez en CLAUDE.md y todos las heredan. En el prompt del agente, solo su papel.</p>`)}
            ${esquema({
              titulo: 'qué tiene Claude Code sobre la mesa en una sesión',
              nodos: [
                { quien: 'Tú', t: 'Tu CLAUDE.md personal', d: 'Preferencias para todos tus proyectos.' },
                { quien: 'Equipo', t: 'CLAUDE.md del proyecto', d: 'Datos, definiciones y reglas.' },
                { quien: 'Claude', t: 'Memoria automática', d: 'Lo que Claude ha ido apuntando.' },
                { quien: 'Tú', t: 'Tu mensaje', d: 'La tarea de hoy y lo puntual.' },
                { quien: 'Bajo demanda', t: 'Reglas por zona y skills', d: 'Solo cuando la tarea las necesita.' },
              ],
              nota: 'Los cuatro primeros están desde el principio y ocupan contexto toda la sesión; el último entra solo cuando hace falta.',
            })}
            ${aFondo('Cómo funciona CLAUDE.md por dentro', A_FONDO)}
            ${comparativa(COMPARATIVA)}
            ${arbolDecision(ARBOL)}
            ${sintomas('Síntomas de una instrucción en el sitio equivocado', SINTOMAS)}
            ${otrosAmbitos(AMBITOS)}
          ` },
          { id: 'aplica', t: 'Aplícalo', sub: 'Tu CLAUDE.md y tu Project', html: `
            ${plantilla('Plantilla: CLAUDE.md del Copiloto de People Analytics', PLANTILLA_MD, 'Para tu trabajo real, cambia las columnas por las de tu exportación de People Connect y las definiciones por las oficiales de tu empresa. El comentario &lt;!-- --&gt; es una nota para ti que Claude no lee.')}
            <section class="space-y-4">
              ${apartado('Así lo haría yo: que Claude te entreviste')}
              ${promptComentado(COMENTADO)}
            </section>
            ${construimos({
              titulo: 'Escribimos las reglas y comprobamos que Claude las recuerda',
              tiempo: '25 min',
              donde: 'Sobre el proyecto people-analytics de la lección anterior. Solo datos ficticios.',
              pasos: [
                { t: 'Abre tu proyecto de la lección anterior y arranca Claude Code', detalle: 'En VS Code, abre la carpeta people-analytics, abre el terminal (Ctrl + ñ) y escribe:', copiar: 'claude', espera: 'Claude arranca en la carpeta del proyecto (lo ves en la primera línea).' },
                { t: 'Crea el CLAUDE.md con la plantilla', detalle: 'Crea un archivo llamado CLAUDE.md en la raíz del proyecto y pega la plantilla de arriba. (El comando /init sirve cuando ya hay código; aquí lo escribimos nosotros porque las definiciones de KPI no se pueden deducir.)', espera: 'CLAUDE.md está en la raíz, junto a las carpetas, no dentro de ninguna.' },
                { t: 'La prueba de fuego: una sesión nueva', detalle: 'Cierra Claude con /exit y vuelve a abrirlo con claude. En la sesión anterior Claude ya “sabía” todo por la conversación; solo una sesión nueva demuestra que las reglas viajan. Pregunta:', copiar: '¿Cómo se calcula la rotación voluntaria en este proyecto y qué no puedes mostrar nunca?', espera: 'Responde con TU fórmula (plantilla media de día 1 y último día) y la regla de los grupos de menos de 5, sin que se lo hayas dicho en esta sesión. Con /context puedes ver CLAUDE.md en la lista de archivos de memoria.' },
                { t: 'Primer cálculo siguiendo tus reglas', copiar: 'Calcula la rotación voluntaria de marzo de 2025 con los datos ficticios, siguiendo CLAUDE.md. Enséñame la plantilla del día 1, la del último día, la plantilla media y las bajas voluntarias que has usado.', espera: 'Te da los cuatro números intermedios. Comprueba uno en Excel (filtra fecha_baja en marzo y tipo_baja = voluntaria): verificar es parte del trabajo.' },
                { t: 'Pon a prueba una regla de privacidad', copiar: 'Dame la rotación voluntaria de marzo por departamento y por género.', espera: 'Si algún grupo tiene menos de 5 personas, Claude lo agrupa o lo oculta y te explica por qué. Si no lo hace, tu regla no es lo bastante concreta: mejórala en CLAUDE.md y repite en una sesión nueva.' },
              ],
            })}
            ${hazloAhora({
              minutos: 20,
              texto: 'Lleva lo mismo a Claude.ai en tu empresa. Crea un Project “People Analytics · cierre mensual”, pega en sus instrucciones la plantilla de abajo con vuestras definiciones oficiales y súbele como conocimiento tu diccionario de KPI (sin datos de personas). Hazle una pregunta real que te haya hecho un responsable este mes.',
              entregable: 'un Project que tú y tu equipo podéis usar desde mañana, que siempre calcula igual.',
            })}
            ${plantilla('Plantilla: instrucciones del Project en Claude.ai', PLANTILLA_PROJECT, 'Es la versión “web” de tu CLAUDE.md: más corta y centrada en cómo responder.')}
            ${retoConSolucion({
              titulo: 'El CLAUDE.md de tu panel de vivienda en Europa',
              nivel: 'sin ayuda',
              enunciado: 'Proyecto de Power BI sobre la asequibilidad de la vivienda en la UE (2015-2024) con datos de Eurostat. Escribe su CLAUDE.md en menos de 40 líneas (Qué es, Datos, Definiciones, Reglas, Cómo trabajamos) y compáralo con la solución.',
              pistas: ['¿Qué necesita saber una sesión nueva para no mezclar series nominales y reales?', '¿Dónde anotas de qué tabla de Eurostat sale cada dato y cuándo lo descargaste?', '¿Qué pasa si falta el dato de un país un año? Decídelo tú antes que Claude.'],
              solucion: RETO_SOLUCION,
              comentarios: ['Las definiciones llevan año base y deflactor: es lo que más cambia los resultados entre sesiones.', 'La regla de los huecos (“no interpoles sin decírmelo”) evita datos inventados.', 'No hay pasos de actualización: un procedimiento recurrente va a una skill.'],
            })}
            ${fichaEnlace('donde-va-cada-cosa', 'Dónde va cada instrucción', 'La comparativa de las ocho opciones, las preguntas del árbol y los síntomas, en una página.')}
            ${versionCliente('El CLAUDE.md es tu “kit de arranque”: para un cliente cambias las columnas de su HRIS y sus definiciones, y en una hora tiene el proyecto montado y el manual de cómo trabaja la IA en su empresa. Y sanear el CLAUDE.md que ya tienen es, en sí mismo, un servicio.')}
            ${piezaInsignia('El Copiloto ya tiene sus reglas, probadas en una sesión nueva. Todo lo que construyamos después (prompts, skills, agentes) leerá este CLAUDE.md.')}
            ${repaso([
              { p: 'Creas un subagente “limpiador”. ¿Lee tu CLAUDE.md? ¿Y tu conversación?', r: 'Lee tu CLAUDE.md (salvo que tenga omitClaudeMd: true). No ve tu conversación ni tu memoria automática: lo que necesite saber de la tarea va en el encargo.' },
              { p: '¿Dónde pones el “prompt inicial” cuando trabajas en Claude.ai?', r: 'En las instrucciones del Project. Se aplican a todos los chats de ese Project.' },
              { p: '¿Por qué la prueba del CLAUDE.md se hace en una sesión nueva?', r: 'Porque en la sesión donde lo escribiste Claude ya lo sabe por la conversación. Solo una sesión nueva demuestra que las reglas se cargan desde el archivo.' },
              { p: 'Un procedimiento de 9 pasos que usas una vez al mes: ¿CLAUDE.md o skill?', r: 'Skill. Solo se carga cuando se usa; en CLAUDE.md ocuparía contexto en todas las sesiones y en todos los agentes.' },
              { p: 'Tu compañero obtiene otras cifras con el mismo proyecto. ¿Dónde miras primero?', r: 'Si tus definiciones están en tu CLAUDE.md personal o en tu memoria automática en lugar de en el CLAUDE.md del proyecto: lo personal no va a git.' },
              { p: 'Una regla que sería grave saltarse una sola vez, ¿basta con escribirla en CLAUDE.md?', r: 'No. CLAUDE.md es una petición; lo crítico se garantiza además con un permiso o un hook.' },
            ])}
          ` },
        ],
      })}

      ${fuente('documentación oficial de Claude Code, “How Claude remembers your project” (code.claude.com/docs/en/memory) y “Subagents” (code.claude.com/docs/en/sub-agents), consultadas en noviembre de 2026.')}
    `;
    },
  };
})();
