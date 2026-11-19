// Pilar 01, lección "CLAUDE.md y el prompt inicial: dónde va cada cosa" (formato v2: aprender haciendo)
// Fuentes: code.claude.com/docs/en/memory y /sub-agents (ver docs/fuentes.md)
// Caso: el cierre mensual de People Analytics del alumno → primera pieza del proyecto insignia.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const A_FONDO = [
    { t: 'Se carga entero, al empezar', d: 'Claude Code mete el CLAUDE.md del proyecto en el contexto al arrancar cada sesión. Por eso funciona sin que lo pidas, y por eso cada línea cuesta tokens en todas las sesiones: corto y concreto.' },
    { t: 'Hay niveles que se suman', d: '<span class="font-mono text-[13px]">~/.claude/CLAUDE.md</span> es tuyo y vale para todos tus proyectos (idioma, estilo). El <span class="font-mono text-[13px]">CLAUDE.md</span> de la raíz es del proyecto y va a git: lo comparte el equipo. Un CLAUDE.md dentro de una subcarpeta se añade cuando Claude trabaja allí. Evita que se contradigan: Claude tendría que elegir.' },
    { t: 'Puede importar otros archivos', d: 'Con <span class="font-mono text-[13px]">@docs/diccionario-datos.md</span> dentro del CLAUDE.md, ese archivo se carga también. Sirve para ordenar, no para ahorrar: lo importado ocupa contexto igual.' },
    { t: 'Reglas por zonas', d: 'Los archivos de <span class="font-mono text-[13px]">.claude/rules/</span> con <span class="font-mono text-[13px]">paths:</span> solo se cargan cuando Claude toca archivos de esa zona. Lo verás a fondo en <a href="#infraestructura/memoria" class="text-senal underline underline-offset-4">Memoria</a>.' },
    { t: 'La memoria automática es otra cosa', d: 'Claude puede apuntar por su cuenta lo que aprende (MEMORY.md). CLAUDE.md es lo que <span class="text-white">decides tú</span>; la memoria automática, lo que <span class="text-white">Claude anota</span>. Revísala con <span class="font-mono text-[13px]">/memory</span>: no es la fuente oficial de tus reglas.' },
    { t: 'Es una petición, no una cerradura', d: 'Claude intenta seguirlo, pero puede fallar. Lo que no debe pasar nunca (abrir datos reales, publicar salarios) se bloquea además con permisos o hooks: pilar 06.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Las ocho opciones, frente a frente',
    cols: ['Quién lo escribe y cuándo se lee', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'El mensaje de hoy', celdas: ['Tú, en el chat. Solo vive en esta conversación.', 'Es puntual: “este mes, sin becarios”.', 'Lo vas a repetir mañana: entonces es una regla y va a un archivo.'] },
      { nombre: 'CLAUDE.md del proyecto', celdas: ['El equipo; va a git. Se carga entero en cada sesión y en cada subagente.', 'Vale siempre para todo el proyecto: datos, definiciones, reglas.', 'Es largo, puntual, de un solo papel o un procedimiento que se usa a veces.'] },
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
      'claude-md': { t: 'CLAUDE.md del proyecto', porque: 'Vale siempre, para todo el proyecto y para todos los agentes, y la comparte el equipo por git.', ojo: 'Escríbela comprobable (fórmula, ruta, número) y mantén el archivo por debajo de unas 200 líneas.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Le explico lo mismo al empezar cada sesión.', causa: 'Una regla permanente vive en tus mensajes.', arreglo: 'Pásala a CLAUDE.md y compruébalo en una sesión nueva.' },
    { sintoma: 'A veces se salta una regla de CLAUDE.md.', causa: 'La regla es vaga, el archivo es demasiado largo o hay dos reglas que se contradicen.', arreglo: 'Reescríbela comprobable, recorta el archivo y, si es crítica, añade un permiso o un hook.' },
    { sintoma: 'El agente que limpia datos escribe como si fuera para dirección.', causa: 'Una regla de un papel (el redactor) está en CLAUDE.md y la heredan todos.', arreglo: 'Muévela al prompt del agente redactor.' },
    { sintoma: 'Este mes también ha excluido a los becarios, y no se lo pedí.', causa: 'Algo puntual se guardó como permanente (en CLAUDE.md o en la memoria automática).', arreglo: 'Bórralo con /memory o editando el archivo. Lo de hoy va en el mensaje.' },
    { sintoma: 'Mi compañero, con el mismo proyecto, obtiene otras cifras.', causa: 'Tus definiciones están en tu ~/.claude/CLAUDE.md o en tu memoria, que no van a git.', arreglo: 'Muévelas al CLAUDE.md del proyecto y haz commit.' },
    { sintoma: 'Las sesiones empiezan con mucho contexto ya ocupado.', causa: 'CLAUDE.md enorme o importando documentos largos con @.', arreglo: 'Resume; pasa procedimientos a skills y referencias largas a archivos que Claude lea cuando los necesite.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const SITIOS_2 = { mensaje: 'Mensaje de hoy', 'claude-md': 'CLAUDE.md', personal: 'Tu CLAUDE.md personal', rules: 'Regla por zona', skill: 'Skill', agente: 'Prompt de agente', project: 'Project (web)' };
  const CASOS_2 = [
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> “Las series de precios van siempre deflactadas con el IPC armonizado, base 2015.”', ok: 'claude-md', por: 'Una definición que debe usarse siempre en todo el proyecto: si una sesión la olvida, compara peras con manzanas.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> “Para la nota de LinkedIn de hoy, tono divulgativo y sin tecnicismos.”', ok: 'mensaje', por: 'Es para un texto concreto. Mañana escribirás un informe técnico con otro tono.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Los 12 pasos del registro retributivo, que se hace una vez al año.', ok: 'skill', por: 'Procedimiento largo y poco frecuente: como skill no ocupa contexto los otros 364 días.' },
    { s: '<span class="text-tenue">Tú ·</span> “Explícame siempre la alternativa descartada y por qué”, en todos tus proyectos.', ok: 'personal', por: 'Es tu forma de aprender, no una regla de un proyecto concreto.' },
    { s: '<span class="text-tenue">Esta academia ·</span> “Los archivos de js/datos/ solo contienen datos, nunca lógica.”', ok: 'rules', por: 'Solo aplica a una carpeta: una regla con paths: js/datos/** se carga cuando Claude toca esos archivos.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> “El agente backtester ejecuta las pruebas pero nunca cambia los parámetros del modelo.”', ok: 'agente', por: 'Es el papel de un agente. El agente que optimiza parámetros sí debe poder cambiarlos.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Un compañero usa Claude en la web y quiere siempre el resumen de incidencias en una tabla.', ok: 'project', por: 'Trabaja en Claude.ai: sus reglas permanentes van en las instrucciones de su Project.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> “Nunca se publican grupos de menos de 5 personas.”', ok: 'claude-md', por: 'Regla de todo el proyecto. Y como es crítica, con datos reales necesita además una barrera técnica (pilar 06).' },
  ];

  const LINEAS_MALAS = { queda: 'Se queda tal cual', reescribir: 'Se queda, pero reescrita', mensaje: 'Al mensaje de hoy', skill: 'A una skill', personal: 'A tu CLAUDE.md personal', agente: 'Al prompt de un agente' };
  const CASOS_3 = [
    { s: '“Datos: datos/spy_diario.csv, precios de cierre ajustados desde 2010.”', ok: 'queda', por: 'Concreta y útil siempre: dónde están los datos y qué contienen.' },
    { s: '“Hazlo todo bien y con mucho cuidado.”', ok: 'reescribir', por: 'No se puede comprobar. ¿Qué es “bien”? Sustitúyela por reglas concretas: “toda métrica se calcula sobre el periodo fuera de muestra”.' },
    { s: '“Hoy céntrate solo en 2020.”', ok: 'mensaje', por: 'Puntual. Guardada, mañana seguiría analizando solo 2020.' },
    { s: '“Para reentrenar el modelo: 1) descargar datos, 2) limpiar… 8) generar informe.”', ok: 'skill', por: 'Procedimiento largo de uso ocasional: /reentrenar como skill.' },
    { s: '“Respóndeme en español y ve al grano.”', ok: 'personal', por: 'Preferencia tuya para todos tus proyectos.' },
    { s: '“Nunca uses datos posteriores a la fecha de cada predicción.”', ok: 'queda', por: 'La regla más importante de un proyecto de trading (evita la fuga de información del futuro). Concreta y del proyecto. Mejor aún con un test que lo compruebe.' },
    { s: '“El revisor solo lee el código, nunca lo modifica.”', ok: 'agente', por: 'Es el papel del agente revisor, no una regla para todos.' },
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

  // ---------- Etapa 4 · Aplicar ----------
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


  // Todos los sitios donde pueden vivir instrucciones para Claude
  const LUGARES = [
    { id: 'project', donde: 'Claude.ai · Project', ruta: 'Project → Instrucciones del proyecto', quien: 'Claude lo lee al empezar cada chat de ese Project.', cuando: 'Tu “prompt inicial” en la web: para ti y para compañeros sin Claude Code.' },
    { id: 'claude-md', donde: 'Claude Code · CLAUDE.md', ruta: 'people-analytics/CLAUDE.md', quien: 'Claude Code lo lee al arrancar cada sesión, y también cada subagente que crees.', cuando: 'Lo que vale para todo el proyecto: datos, definiciones de KPI, reglas.' },
    { id: 'agente', donde: 'Un subagente · su prompt', ruta: '.claude/agents/limpiador.md', quien: 'El cuerpo del archivo es su prompt inicial. Recibe además tu CLAUDE.md, pero no tu conversación.', cuando: 'Solo lo de su papel: “eres el limpiador; solo tocas datos/”.' },
    { id: 'skill', donde: 'Una skill · SKILL.md', ruta: '.claude/skills/cierre-mensual/SKILL.md', quien: 'Se carga solo cuando hace falta.', cuando: 'Procedimientos de varios pasos: el cierre mensual completo.' },
    { id: 'mensaje', donde: 'El mensaje de hoy', ruta: 'lo que escribes en el chat', quien: 'Vive en esta conversación y nada más.', cuando: 'Lo puntual: “este mes, excluye a los becarios”.' },
    { id: 'api', donde: 'Tu propia aplicación', ruta: 'client.messages.create(system=…)', quien: 'Tu código lo envía en cada llamada a la API.', cuando: 'Cuando el producto es tuyo y Claude es una pieza dentro (lo verás más adelante).' },
  ];

  // Ejercicio de colocación
  const SITIOS = { project: 'Instrucciones del Project', 'claude-md': 'CLAUDE.md', agente: 'Prompt del subagente', skill: 'Skill', mensaje: 'El mensaje de hoy' };
  const CASOS = [
    { s: 'Rotación voluntaria = bajas voluntarias del mes / plantilla media × 100.', ok: 'claude-md', por: 'Es una definición que todo el proyecto debe usar siempre, también los subagentes (que reciben el CLAUDE.md).' },
    { s: 'Eres el redactor: escribes para el comité de dirección, una página como máximo.', ok: 'agente', por: 'Es el papel de un solo agente. Si fuera al CLAUDE.md, el limpiador de datos también “escribiría para dirección”.' },
    { s: 'Los 9 pasos del cierre: descargar, limpiar, cuadrar plantilla, calcular, revisar, redactar…', ok: 'skill', por: 'Un procedimiento largo que se usa una vez al mes: como skill no ocupa contexto el resto del tiempo.' },
    { s: 'Este mes excluye a los becarios del cálculo.', ok: 'mensaje', por: 'Es solo para hoy. Si lo guardas, el mes que viene también los excluiría.' },
    { s: 'Tu compañera de selección usa Claude en la web y quiere siempre una tabla y tres alertas.', ok: 'project', por: 'Ella trabaja en Claude.ai: sus reglas permanentes van en las instrucciones de su Project.' },
    { s: 'No publicar nunca grupos de menos de 5 personas.', ok: 'claude-md', por: 'Debe cumplirse en todo el proyecto y en todos los agentes. (Y si los datos son reales, además una barrera técnica: pilar 06.)' },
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

  window.LECCIONES['dia-cero/claude-md'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "donde-va-cada-cosa" (una sola fuente)
    html: () => `
      ${encargo({
        cita: 'Cada mes le explico a Claude lo mismo: qué columnas tiene la exportación, cómo calculamos la rotación y que no salgan nombres. Y si lo prueba un compañero, le sale distinto.',
        quien: 'Tú, preparando el cierre mensual de RR. HH.',
        texto: 'El problema no es Claude: es que tus reglas viven en tu cabeza y en el chat de hoy. La solución es escribirlas una vez, en el sitio correcto, para que las lea siempre: tú, tu compañero y cualquier agente que montes después. Hoy ponemos la primera piedra de tu proyecto insignia.',
      })}

      ${etapa(1, 'Entender', 'Qué sitios existen para una instrucción, quién lee cada uno y cómo funciona la memoria de Claude por dentro.')}

      <section class="space-y-4">
        ${apartado('Primero: dónde puede ir una instrucción')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Hay seis sitios, y cada uno lo lee alguien distinto en un momento distinto. Saber elegir es la diferencia entre “usar Claude” y montar un sistema.</p>
        ${dondeVa(LUGARES, ['claude-md', 'project'],
          `<span class="text-white">Regla de bolsillo:</span> ¿lo necesita siempre todo el proyecto? <b>CLAUDE.md</b> (o las instrucciones del Project en la web). ¿Solo un papel? <b>Su prompt</b>. ¿Son pasos que se usan a veces? <b>Skill</b>. ¿Solo hoy? <b>El mensaje</b>.`)}
        ${caja('La duda clave: ¿y los agentes?', `
          <p>Cuando creas un subagente, este recibe <span class="text-white">su propio prompt inicial</span> (el cuerpo de su archivo) <span class="text-white">más tu CLAUDE.md</span>, salvo que pongas ${codigo('omitClaudeMd: true')}. No recibe tu conversación ni tu memoria automática.</p>
          <p>Por eso <span class="text-white">no copies las reglas del proyecto en cada agente</span>: van una vez en CLAUDE.md y todos las heredan. En el prompt del agente, solo su papel. Y lo de la tarea concreta, en el encargo que le hace Claude.</p>
        `)}
      </section>

      ${esquema({
        titulo: 'qué tiene Claude Code sobre la mesa en una sesión',
        nodos: [
          { quien: 'Tú', t: 'Tu CLAUDE.md personal', d: 'Preferencias para todos tus proyectos.' },
          { quien: 'Equipo', t: 'CLAUDE.md del proyecto', d: 'Datos, definiciones y reglas. Va a git.' },
          { quien: 'Claude', t: 'Memoria automática', d: 'Lo que Claude ha ido apuntando.' },
          { quien: 'Tú', t: 'Tu mensaje', d: 'La tarea de hoy y lo puntual.' },
          { quien: 'Bajo demanda', t: 'Reglas por zona y skills', d: 'Solo cuando la tarea las necesita.' },
        ],
        nota: 'Los cuatro primeros están desde el principio y ocupan contexto toda la sesión; el último entra solo cuando hace falta. Un subagente recibe su propio prompt y el CLAUDE.md del proyecto, pero no tu conversación ni tu memoria automática.',
      })}

      ${aFondo('Cómo funciona CLAUDE.md por dentro', A_FONDO)}

      ${etapa(2, 'Decidir', 'Lo difícil no es saber qué es cada cosa, sino elegir bien. Tres herramientas: comparar, preguntarte en orden y reconocer los síntomas de una mala elección.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una instrucción en el sitio equivocado', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles de dificultad y un reto sin ayuda. Los casos salen de People Analytics y también de otros ámbitos: el criterio es el mismo.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Tu cierre mensual')}
        ${decide({ id: 'claude-md', titulo: 'Seis instrucciones de tu cierre mensual', opciones: SITIOS, casos: CASOS })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos, más opciones')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Ahora con las siete opciones de la comparativa. Si dudas, recorre el árbol de decisión de arriba.</p>
        ${decide({ id: 'claude-md-2', titulo: 'Ocho instrucciones de cinco proyectos distintos', opciones: SITIOS_2, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Corrige un CLAUDE.md mal hecho')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Este es el CLAUDE.md que alguien escribió para su TFM de trading. Decide qué hacer con cada línea.</p>
        ${decide({ id: 'claude-md-3', titulo: 'Siete líneas del CLAUDE.md de un proyecto de trading', opciones: LINEAS_MALAS, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Escribe el CLAUDE.md de tu panel de vivienda en Europa',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Tienes un proyecto de Power BI que analiza la asequibilidad de la vivienda en la UE (2015-2024) con datos de Eurostat. Escribe su CLAUDE.md en menos de 40 líneas, con las secciones Qué es, Datos, Definiciones, Reglas y Cómo trabajamos. Después compáralo con la solución.',
        pistas: [
          '¿Qué tendría que saber una sesión nueva para no mezclar series nominales y reales?',
          '¿Dónde anotas de qué tabla de Eurostat sale cada dato y cuándo lo descargaste?',
          '¿Qué pasa si falta el dato de un país un año? Decídelo tú antes de que lo decida Claude.',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Las definiciones llevan año base y deflactor: es lo que más cambia los resultados entre sesiones.',
          'La regla de los huecos (“no interpoles sin decírmelo”) evita que Claude invente datos para que el gráfico quede bonito.',
          'No hay pasos para actualizar el panel: si es un procedimiento recurrente, va a una skill, no aquí.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora en tu proyecto: un buen CLAUDE.md, el prompt para escribirlo con Claude y la prueba de que funciona.')}

      <section class="space-y-4">
        ${apartado('Cómo es un buen CLAUDE.md de People Analytics')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Este es el de tu proyecto insignia. Fíjate en tres cosas: las <span class="text-white">definiciones de KPI</span> están escritas como fórmulas (así todos calculan igual), las <span class="text-white">reglas de datos personales</span> son concretas, y el comentario ${codigo('&lt;!-- --&gt;')} es una nota para ti que Claude no lee.</p>
        ${plantilla('Plantilla: CLAUDE.md del Copiloto de People Analytics', PLANTILLA_MD, 'Cópiala tal cual para el ejercicio. Para tu trabajo real, cambia las columnas por las de tu exportación y las definiciones por las oficiales de tu empresa.')}
        ${caja('Tres reglas para escribirlo', `
          <p><span class="text-white">Comprobable:</span> “plantilla media = (día 1 + último día) / 2” funciona; “calcula bien la rotación” no.</p>
          <p><span class="text-white">Corto:</span> menos de 200 líneas. Se carga entero en cada sesión y en cada agente: cada línea cuesta.</p>
          <p><span class="text-white">Es una petición, no una cerradura:</span> con datos reales, lo que no debe pasar nunca se bloquea además con permisos (pilar 06).</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Así lo haría yo: que Claude te ayude a escribirlo')}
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
        texto: 'Lleva lo mismo a Claude.ai en tu empresa. Crea un Project llamado “People Analytics · cierre mensual”, pega en sus instrucciones la plantilla de abajo con las definiciones oficiales de tu empresa, y súbele como conocimiento tu diccionario de KPI (sin datos de personas). Después hazle una pregunta real que te haya hecho un responsable este mes.',
        entregable: 'un Project que tú y tu equipo podéis usar desde mañana, que siempre calcula igual.',
      })}

      ${plantilla('Plantilla: instrucciones del Project en Claude.ai', PLANTILLA_PROJECT, 'Es la versión “web” de tu CLAUDE.md: más corta y centrada en cómo responder.')}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('donde-va-cada-cosa', 'Dónde va cada instrucción', 'La comparativa de las ocho opciones, las preguntas del árbol y los síntomas, en una página.')}

      ${versionCliente('Esta carpeta, con su CLAUDE.md y sus datos ficticios, es tu “kit de arranque”. Para un cliente cambias las columnas de su HRIS y sus definiciones: en una hora tiene el proyecto montado y, de regalo, el manual de cómo trabaja la IA en su empresa. Es lo primero que entregas.')}

      ${piezaInsignia('El Copiloto ya tiene sus reglas, probadas en una sesión nueva. Todo lo que construyamos después (prompts, skills, agentes) leerá este CLAUDE.md. Siguiente lección: el esqueleto del pipeline y el primer commit.')}

      ${repaso([
        { p: 'Creas un subagente “limpiador”. ¿Lee tu CLAUDE.md? ¿Y tu conversación?', r: 'Lee tu CLAUDE.md (salvo que tenga omitClaudeMd: true). No ve tu conversación ni tu memoria automática: lo que necesite saber de la tarea va en el encargo.' },
        { p: '¿Dónde pones el “prompt inicial” cuando trabajas en Claude.ai?', r: 'En las instrucciones del Project. Se aplican a todos los chats de ese Project.' },
        { p: '¿Por qué la prueba del CLAUDE.md se hace en una sesión nueva?', r: 'Porque en la sesión donde lo escribiste Claude ya lo sabe por la conversación. Solo una sesión nueva demuestra que las reglas se cargan desde el archivo.' },
        { p: 'Un procedimiento de 9 pasos que usas una vez al mes: ¿CLAUDE.md o skill?', r: 'Skill. Solo se carga cuando se usa; en CLAUDE.md ocuparía contexto en todas las sesiones y en todos los agentes.' },
        { p: 'Tu compañero obtiene otras cifras con el mismo proyecto. ¿Dónde miras primero?', r: 'Si tus definiciones están en tu CLAUDE.md personal o en tu memoria automática en lugar de en el CLAUDE.md del proyecto: lo personal no va a git.' },
        { p: 'Una regla que sería grave saltarse una sola vez, ¿basta con escribirla en CLAUDE.md?', r: 'No. CLAUDE.md es una petición; lo crítico se garantiza además con un permiso o un hook.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “How Claude remembers your project” (code.claude.com/docs/en/memory) y “Subagents” (code.claude.com/docs/en/sub-agents), consultadas en noviembre de 2026.')}
    `,

  };
})();
