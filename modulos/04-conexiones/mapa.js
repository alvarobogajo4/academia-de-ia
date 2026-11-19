// Pilar 04, lección "Mapa: comando, skill, MCP, subagente y plugin" (formato v3: entender, decidir, practicar, aplicar)
// Fuentes: code.claude.com/docs/en/features-overview, /plugins y /mcp (ver docs/fuentes.md)
// Caso: decidir qué pieza necesita cada parte del cierre mensual antes de construir ninguna.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const LUGARES = [
    { id: 'claude-md', donde: 'CLAUDE.md', ruta: 'people-analytics/CLAUDE.md', quien: 'Siempre cargado.', cuando: 'Reglas de “haz siempre X”: definiciones cortas, convenciones, lo que nunca se hace.' },
    { id: 'comando', donde: 'Comando', ruta: '.claude/skills/cierre-mensual/SKILL.md', quien: 'Lo lanzas tú con /nombre.', cuando: 'Un flujo de pasos que repites y que tú decides cuándo empieza.' },
    { id: 'skill', donde: 'Skill', ruta: '.claude/skills/kpi-hr/SKILL.md', quien: 'Claude la carga sola cuando el tema aparece.', cuando: 'Conocimiento o método que solo hace falta a veces.' },
    { id: 'mcp', donde: 'Servidor MCP', ruta: '.mcp.json + src/mcp_kpi.py', quien: 'Le da a Claude herramientas nuevas.', cuando: 'Datos o acciones de un sistema que Claude no ve: una base de datos, una API, People Connect.' },
    { id: 'subagente', donde: 'Subagente', ruta: '.claude/agents/limpiador.md', quien: 'Trabaja en su propio contexto y te trae un resumen.', cuando: 'Trabajo pesado o lateral que inundaría tu conversación (pilar 05).' },
    { id: 'hook', donde: 'Hook', ruta: '.claude/settings.json → hooks', quien: 'Lo ejecuta Claude Code, no el modelo.', cuando: 'Lo que debe pasar siempre, sin excepción (pilar 06).' },
    { id: 'plugin', donde: 'Plugin', ruta: 'copiloto-hr/.claude-plugin/plugin.json', quien: 'Empaqueta varias de las piezas anteriores.', cuando: 'Cuando otro proyecto, equipo o cliente necesita lo mismo.' },
  ];

  const A_FONDO = [
    { t: 'Comando y skill son el mismo archivo', d: `En Claude Code los dos son un ${codigo('SKILL.md')}. Lo que cambia es quién puede lanzarlo: tú con /nombre, Claude cuando el tema encaja, o ambos. Por eso la decisión real no es “comando o skill”, sino “quién decide cuándo empieza”.` },
    { t: 'Cada pieza se paga de forma distinta', d: 'CLAUDE.md entra entero en cada mensaje. De una skill solo está siempre su descripción; el cuerpo entra al usarla. Un comando que solo lanzas tú no ocupa nada hasta que lo lanzas. Un servidor MCP carga los nombres de sus herramientas y busca la definición cuando la necesita.' },
    { t: 'Lo que el modelo interpreta y lo que no', d: 'CLAUDE.md, skills y comandos son instrucciones: Claude las lee y las sigue casi siempre. Un hook o una regla de permisos los aplica Claude Code: se cumplen siempre. Lo que no puede fallar nunca no va en un texto.' },
    { t: 'MCP es la única pieza que trae algo de fuera', d: 'Las demás reorganizan lo que Claude ya puede hacer. Un servidor MCP le da herramientas nuevas: consultar una base de datos, una API o un sistema como People Connect. Y como lo escribes tú, decide qué datos salen.' },
    { t: 'El subagente aísla, no ahorra por sí solo', d: 'Trabaja en su propio contexto y te devuelve un resumen: tu conversación queda limpia. Pero gasta su propio uso. Sirve para trabajo pesado cuyo detalle no necesitas ver.' },
    { t: 'El plugin no añade capacidad', d: 'Solo empaqueta piezas que ya funcionan para llevarlas a otro sitio. Si todo pasa en un repositorio, .claude/ ya viaja con git y el plugin sobra.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Las siete piezas, frente a frente',
    cols: ['Qué es', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'CLAUDE.md', celdas: ['Instrucciones que se cargan siempre.', 'Normas cortas que valen en todo el proyecto.', 'Es largo y solo hace falta a veces (skill), o no puede fallar nunca (hook o permiso).'] },
      { nombre: 'Comando', celdas: ['Un SKILL.md que solo lanzas tú.', 'Un flujo que repites y cuyo inicio decides tú, sobre todo si tiene consecuencias.', 'Es algo puntual, o Claude debería aplicarlo solo sin que te acuerdes.'] },
      { nombre: 'Skill', celdas: ['Conocimiento o método que Claude carga cuando encaja.', 'Reglas extensas que solo hacen falta en ciertas tareas.', 'Es una norma de una línea (CLAUDE.md) o una acción con consecuencias (comando).'] },
      { nombre: 'Servidor MCP', celdas: ['Herramientas que conectan con un sistema externo.', 'Copias a mano datos de un sitio que Claude no ve.', 'Los datos ya están en un archivo del proyecto, o no puedes controlar qué devuelve.'] },
      { nombre: 'Subagente', celdas: ['Un trabajador con su propio contexto.', 'Trabajo pesado o lateral del que solo quieres el resultado.', 'Necesitas ver cada paso, o la tarea es corta: el traspaso cuesta más que lo que ahorra.'] },
      { nombre: 'Hook', celdas: ['Un comando que Claude Code ejecuta en un evento.', 'Algo debe pasar siempre, sin depender de que Claude se acuerde.', 'Requiere criterio: un hook no razona, solo ejecuta.'] },
      { nombre: 'Plugin', celdas: ['Un paquete de las piezas anteriores.', 'Otro repositorio, equipo o cliente necesita lo mismo.', 'Todo pasa en un repositorio o solo lo usas tú.'] },
    ],
    nota: 'La regla de oro: la pieza más sencilla que resuelve la necesidad. Un comando antes que un agente; una línea en CLAUDE.md antes que una skill; nada, antes que algo que no se va a reutilizar.',
  };

  const ARBOL = {
    id: 'mapa-arbol',
    titulo: '¿Qué pieza necesita esta necesidad?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Ya funciona en tu proyecto y otro repositorio, equipo o cliente necesita lo mismo?', ayuda: 'Compensación quiere tu forma de cerrar el mes en su propio repositorio.', si: 'plugin', no: 'q2' },
      q2: { p: '¿Debe pasar siempre, sin excepción, aunque nadie se acuerde?', ayuda: 'Bloquear datos personales, comprobar sintaxis tras cada edición.', si: 'hook', no: 'q3' },
      q3: { p: '¿Necesitas datos o acciones de un sistema que Claude no ve?', ayuda: 'Plantilla de People Connect, una base de datos, una API.', si: 'mcp', no: 'q4' },
      q4: { p: '¿Es una norma corta que vale en todo el proyecto?', si: 'claudemd', no: 'q5' },
      q5: { p: '¿Es trabajo pesado del que solo quieres el resultado, no cada paso?', ayuda: 'Revisar 3.000 comentarios, leer 40 documentos.', si: 'subagente', no: 'q6' },
      q6: { p: '¿Es un flujo de pasos que repites y cuyo inicio decides tú?', si: 'comando', no: 'q7' },
      q7: { p: '¿Es conocimiento o método extenso que solo hace falta en ciertas tareas?', si: 'skill', no: 'nada' },
    },
    resultados: {
      plugin: { t: 'Plugin', porque: 'Empaqueta lo que ya funciona para instalarlo en otro sitio, con nombre y versión.', ojo: 'Primero que funcione suelto en tu repositorio. Un plugin no arregla piezas mal hechas: las multiplica.' },
      hook: { t: 'Hook (o regla de permisos)', porque: 'Lo aplica Claude Code, no el modelo: se cumple siempre.', ojo: 'Un hook no razona. Si la decisión necesita criterio, combínalo con una instrucción.' },
      mcp: { t: 'Servidor MCP', porque: 'Es la única pieza que trae datos o acciones de fuera. Si lo escribes tú, decides qué datos salen.', ojo: 'Verifica cada servidor antes de conectarlo y devuelve lo mínimo: totales mejor que filas.' },
      claudemd: { t: 'Una línea en CLAUDE.md', porque: 'Corta y siempre vigente: no merece otra pieza.', ojo: 'Si crece a varias páginas o solo aplica a veces, pásala a una skill.' },
      subagente: { t: 'Subagente', porque: 'Hace el trabajo en su contexto y te devuelve solo el resumen.', ojo: 'Gasta su propio uso. Para tareas cortas, el traspaso cuesta más que lo que ahorra (pilar 05).' },
      comando: { t: 'Comando', porque: 'Una receta con nombre que lanzas tú: no se salta pasos ni arranca sola.', ojo: 'Si tiene consecuencias (enviar, publicar, borrar), añade disable-model-invocation: true.' },
      skill: { t: 'Skill', porque: 'Claude sabe que existe y la carga solo cuando el tema encaja.', ojo: 'Su descripción debe decir qué hace, cuándo usarla y cuándo no.' },
      nada: { t: 'Nada: pídelo en el mensaje', porque: 'Si no se repite ni es una norma, cualquier pieza es complejidad sin beneficio.', ojo: 'Si lo pides por tercera vez, vuelve a este árbol.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Mi CLAUDE.md tiene ocho páginas y Claude ignora parte de lo que pone.', causa: 'Métodos largos que solo hacen falta a veces viven en lo que se carga siempre.', arreglo: 'Deja en CLAUDE.md las normas cortas y pasa los métodos a skills.' },
    { sintoma: 'Cada mes el cierre sale un poco distinto.', causa: 'El flujo vive en tu memoria y en mensajes sueltos.', arreglo: 'Conviértelo en un comando con los pasos numerados.' },
    { sintoma: 'Le pido a Claude que no lea la carpeta de datos personales y a veces la lee.', causa: 'Una norma que no puede fallar está escrita como instrucción.', arreglo: 'Pásala a una regla de permisos o a un hook: lo aplica Claude Code, no el modelo.' },
    { sintoma: 'Pego en el chat las cifras que veo en otra aplicación.', causa: 'Claude no tiene acceso a ese sistema.', arreglo: 'Un servidor MCP que consulte esos datos, devolviendo solo lo necesario.' },
    { sintoma: 'He montado un plugin, tres agentes y un servidor para un informe que hago dos veces al año.', causa: 'Elegir la pieza llamativa en vez de la sencilla.', arreglo: 'Pasa cada necesidad por el árbol. A veces la respuesta es “nada”.' },
    { sintoma: 'Mi conversación se llena de texto que no leo y Claude pierde el hilo.', causa: 'Trabajo pesado hecho en la conversación principal.', arreglo: 'Delega en un subagente y quédate solo con su resumen.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { 'claude-md': 'CLAUDE.md', comando: 'Comando', skill: 'Skill', mcp: 'MCP', subagente: 'Subagente', hook: 'Hook', plugin: 'Plugin', nada: 'Nada' };

  const CASOS_1 = [
    { s: 'Cada mes escribes los mismos seis mensajes para hacer el cierre, siempre en el mismo orden.', ok: 'comando', por: 'Un flujo que se repite y cuyo inicio decides tú. Señal oficial: el mismo procedimiento pegado por tercera vez.' },
    { s: 'Claude contó como bajas los traslados entre sociedades. Las reglas de cálculo ocupan tres páginas.', ok: 'skill', por: 'Conocimiento extenso que solo hace falta al calcular KPI. Como skill no ocupa contexto el resto del tiempo.' },
    { s: 'Copias a mano en el chat las cifras de plantilla que ves en People Connect.', ok: 'mcp', por: 'Datos de un sistema que Claude no ve: la señal de MCP.' },
    { s: 'Los ficheros del proyecto se nombran siempre con AAAA-MM al principio.', ok: 'claude-md', por: 'Norma corta para todo y siempre: una línea en CLAUDE.md.' },
    { s: 'Revisar 3.000 comentarios uno a uno llena tu conversación de texto que no necesitas leer.', ok: 'subagente', por: 'Trabajo pesado del que solo quieres el resultado (pilar 05).' },
    { s: 'Ningún archivo con DNI debe salir nunca del ordenador, aunque Claude se equivoque.', ok: 'hook', por: 'Algo que no puede fallar: lo aplica Claude Code, no una instrucción (pilar 06).' },
    { s: 'Compensación, con su propio repositorio, quiere tu comando de cierre y tus definiciones de KPI.', ok: 'plugin', por: 'Otro repositorio necesita lo mismo: señal oficial de plugin.' },
  ];

  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Cada día pegas en el chat el cierre del SPY que ves en tu bróker.', ok: 'mcp', por: 'Datos de un sistema externo: un servidor MCP de cotizaciones (o un script que descargue los datos a un archivo).' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> “Nunca uses datos posteriores a la fecha de la señal”, en todo el proyecto.', ok: 'claude-md', por: 'Norma corta y permanente. Y como es grave, compruébala además con un test del backtest.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Cada trimestre: descargar Eurostat, limpiar, recalcular asequibilidad y actualizar el panel.', ok: 'comando', por: 'Flujo repetido que empiezas tú cuando sale el dato nuevo.' },
    { s: '<span class="text-tenue">Vivienda en Europa ·</span> Cómo se construye el índice de asequibilidad: fuentes, ajustes por país y excepciones. Cuatro páginas.', ok: 'skill', por: 'Método extenso que solo hace falta al calcular el índice.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Leer 60 convenios para extraer las tablas salariales.', ok: 'subagente', por: 'Trabajo pesado y lateral: quieres las tablas, no leer cada convenio en tu conversación.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Hoy, una vez, renombrar cinco informes antiguos.', ok: 'nada', por: 'No se repite: cualquier pieza es complejidad sin beneficio.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Tras cada edición de un script, ejecutar los tests automáticamente.', ok: 'hook', por: 'Debe pasar siempre, sin depender de que Claude se acuerde.' },
  ];

  const OPCIONES_3 = { bien: 'Decisión correcta', sobra: 'Sobra: hay algo más sencillo', equivocada: 'Pieza equivocada', barrera: 'Falta una barrera de verdad' };
  const CASOS_3 = [
    { s: '“Hemos montado un plugin para que Marta haga el cierre en nuestro mismo repositorio.”', ok: 'sobra', por: 'En el mismo repositorio, .claude/ ya viaja con git. El plugin solo añade mantenimiento.' },
    { s: '“Pusimos en CLAUDE.md: NUNCA leas datos/crudos/.”', ok: 'barrera', por: 'Es una instrucción: casi siempre se cumple, pero no siempre. Lo que no puede fallar va a permisos (deny) o a un hook.' },
    { s: '“Las reglas de cálculo de KPI están en una skill y la definición corta, en CLAUDE.md.”', ok: 'bien', por: 'Lo corto y permanente, siempre; lo extenso, solo cuando se calcula.' },
    { s: '“El envío del informe a dirección es una skill que Claude lanza cuando cree que el informe está listo.”', ok: 'equivocada', por: 'Enviar tiene consecuencias: debe ser un comando que solo lanzas tú.' },
    { s: '“Un agente con su propio contexto renombra cada mes las tres exportaciones.”', ok: 'sobra', por: 'Tarea corta y simple: un paso dentro del comando, o un script.' },
    { s: '“Le pasamos a Claude la exportación completa de People Connect para que calcule la rotación.”', ok: 'barrera', por: 'Ve a cada persona sin necesitarlo. Un servidor MCP que devuelva solo totales minimiza lo que ve.' },
  ];

  const RETO_SOLUCION = `# Arquitectura · informe trimestral de absentismo

| Necesidad | Pieza | Por qué esta y no otra |
|---|---|---|
| Lanzar el informe del trimestre siempre igual | Comando /absentismo-trimestral | Lo empiezo yo cuando cierra el trimestre |
| Qué cuenta como ausencia y qué no (vacaciones, permisos…) | Skill (o la kpi-hr ampliada) | Reglas extensas que solo hacen falta al calcular |
| Horas de ausencia por centro desde People Connect | Servidor MCP (hr-kpi ampliado) | Datos de fuera; solo totales por centro |
| Ningún dato médico en lo que ve Claude | Permisos / hook (pilar 06) | No puede fallar: no basta con pedirlo |
| “Las cifras siempre con dos decimales” | Línea en CLAUDE.md | Norma corta y permanente |

## Lo que NO construyo
- Un subagente: el volumen es pequeño, el traspaso costaría más que lo que ahorra.
- Un plugin: de momento solo lo uso yo en este repositorio.`;

  // ---------- Etapa 4 · Aplicar ----------
  const COMENTADO = {
    titulo: 'Pedir una propuesta de arquitectura, no una construcción',
    encargo: 'Quiero que Marta pueda hacer el cierre si yo no estoy.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Qué piezas construyo en las próximas lecciones y cuáles descarto. La leerá mi responsable si pregunta por qué lo monto así.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Qué repito de verdad cada mes. Está en docs/proceso-actual.md: se lo señalo.',
      '<span class="text-white">¿Cómo se verifica?</span> Cada propuesta debe justificar por qué esa pieza y no una más sencilla. Si no lo hace, la descarto.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que Claude se entusiasme y proponga agentes para todo, o que empiece a crear archivos. Le pido solo la propuesta.',
    ],
    partes: [
      { etiqueta: 'Contexto', texto: 'Lee docs/proceso-actual.md y CLAUDE.md. Quiero que el cierre mensual de RR. HH. lo pueda hacer otra persona del equipo sin mí.', por: 'El objetivo (que lo haga otra persona) cambia la propuesta: prioriza lo que quita dependencia de mi memoria.' },
      { etiqueta: 'La tarea', texto: 'Para cada cosa que repito en el cierre, propón qué pieza de Claude Code la resuelve: CLAUDE.md, comando, skill, servidor MCP, subagente, hook o plugin.', por: 'Darle la lista cerrada de piezas evita respuestas vagas (“automatízalo”) y obliga a elegir.' },
      { etiqueta: 'El criterio', texto: 'Justifica cada elección diciendo por qué no basta con una pieza más sencilla. Si algo no merece ninguna pieza, dilo. Lo que no pueda fallar nunca (datos personales) márcalo aparte.', por: 'Es el filtro del arquitecto: lo más sencillo que funciona. Y separa lo que es instrucción de lo que necesita una barrera.' },
      { etiqueta: 'Límites y formato', texto: 'No crees ningún archivo todavía. Devuelve una tabla: necesidad | pieza | archivo | por qué esta y no otra.', por: 'Decidir antes de construir. La tabla se convierte directamente en docs/arquitectura.md.' },
    ],
    descartado: '“Automatiza mi cierre mensual con Claude Code.” Claude empezaría a crear archivos con la primera idea que tenga, probablemente más compleja de lo necesario, y sin que tú hayas decidido nada.',
    cierre: 'Sirve para cualquier proceso que quieras sacar de tu cabeza: cambia el documento del proceso y el objetivo.',
  };

  const ARQUITECTURA = `# Arquitectura del Copiloto (pilar 04)

| Necesidad | Pieza | Archivo | Por qué esta y no otra |
|---|---|---|---|
| Ejecutar el cierre de un mes siempre igual | Comando | .claude/skills/cierre-mensual/SKILL.md | Lo lanzo yo cuando cierra el mes; no debe arrancar solo |
| Reglas de cálculo de los KPI | Skill | .claude/skills/kpi-hr/ | Extensas; solo hacen falta al calcular |
| Consultar plantilla y bajas sin ver personas | MCP | .mcp.json + src/mcp_kpi.py | Claude recibe agregados, nunca filas |
| Normas cortas del proyecto | CLAUDE.md | CLAUDE.md | Valen siempre |
| Que lo use otro equipo | Plugin | copiloto-hr/ | Sale de este repositorio |

## Lo que debe cumplirse siempre (barreras, pilar 06)
- [ejemplo: Claude no lee datos/crudos/]

## Lo que NO construimos (y por qué)
- [ejemplo: un comando para renombrar archivos: se hace una vez]`;

  const AMBITOS = {
    intro: 'El mapa es el mismo en cualquier proyecto: qué se repite, qué es norma, qué viene de fuera y qué no puede fallar.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu TFM de trading sobre el SPY.', cambia: 'La pieza de fuera son los precios (MCP o script de descarga) y la norma clave es temporal: nada posterior a la señal.', riesgo: 'La fuga de información del futuro no se arregla con una instrucción: necesita un test que la detecte.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Panel de asequibilidad con Eurostat.', cambia: 'Casi todo es comando (actualización trimestral) y skill (método del índice). No hace falta MCP si descargas a archivos.', riesgo: 'Cambios de metodología de la fuente: la skill debe decir de qué versión de los datos parte.' },
      { ambito: 'Brecha salarial', caso: 'Registro retributivo anual.', cambia: 'El servidor MCP es aún más importante: los salarios individuales nunca deben llegar a Claude.', riesgo: 'Grupos pequeños por puesto y género: cualquier tabla puede identificar a alguien. Supresión en el servidor, no en el prompt.' },
    ],
  };

  window.LECCIONES['conexiones/mapa'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "piezas-claude"
    html: () => `
      ${encargo({
        cita: 'Quiero que Marta pueda hacer el cierre si tú no estás.',
        quien: 'Tu responsable. Y tú, con cinco ideas a la vez: un comando, una skill, conectar People Connect, un agente, un plugin…',
        texto: 'El error típico al descubrir estas piezas es usarlas todas a la vez, o la más llamativa para todo. Un arquitecto primero hace el mapa: qué necesita el cierre y qué pieza resuelve cada necesidad con el menor coste. Esta lección no construye nada en código: decide qué se construye en las siguientes.',
      })}

      ${etapa(1, 'Entender', 'Siete piezas, qué hace cada una, dónde vive y cuánto cuesta tenerla.')}

      <section class="space-y-4">
        ${apartado('Siete piezas, una frase cada una')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">La documentación oficial lo resume así: CLAUDE.md da el contexto que vale siempre, las <span class="text-white">skills</span> el conocimiento y los flujos bajo demanda, <span class="text-white">MCP</span> las conexiones externas, los <span class="text-white">subagentes</span> el aislamiento y los <span class="text-white">hooks</span> la automatización. Un <span class="text-white">plugin</span> las empaqueta para llevarlas a otro sitio.</p>
        ${dondeVa(LUGARES, ['comando', 'skill', 'mcp', 'plugin'], `Este pilar construye las cuatro resaltadas. Los subagentes son el pilar 05 y los hooks, el 06.`)}
      </section>

      ${esquema({
        titulo: 'el cierre mensual con las piezas de este pilar',
        nodos: [
          { quien: 'Tú', t: '/cierre-mensual 2026-10', d: 'Un comando: empieza cuando tú decides.' },
          { quien: 'Claude', t: 'Aplica la skill kpi-hr', d: 'Carga vuestras reglas de cálculo al ver que toca calcular.' },
          { quien: 'Código', t: 'Servidor MCP hr-kpi', d: 'Consulta los datos y devuelve solo totales.' },
          { quien: 'Claude', t: 'Redacta el borrador', d: 'Con cifras que ya vienen agregadas y cuadradas.' },
          { quien: 'Tú', t: 'Revisas y envías', d: 'Nada sale sin tu visto bueno.' },
        ],
        nota: 'El plugin no aparece en el flujo: es la caja en la que el comando y la skill viajan a otro equipo.',
      })}

      ${aFondo('Cómo funcionan por dentro', A_FONDO)}

      ${caja('Lo que ocupa cada pieza en cada mensaje', `
        <div class="overflow-x-auto">
          <table class="w-full min-w-[30rem] text-left text-sm">
            <thead class="text-tenue"><tr><th class="py-2 pr-4 font-medium">Pieza</th><th class="py-2 pr-4 font-medium">Siempre</th><th class="py-2 font-medium">Cuando se usa</th></tr></thead>
            <tbody class="text-tinta/90">
              <tr class="border-t border-borde"><td class="py-2 pr-4">CLAUDE.md</td><td class="pr-4">Todo el archivo</td><td>—</td></tr>
              <tr class="border-t border-borde"><td class="py-2 pr-4">Skill</td><td class="pr-4">Su nombre y descripción</td><td>El cuerpo de SKILL.md</td></tr>
              <tr class="border-t border-borde"><td class="py-2 pr-4">Comando solo para ti</td><td class="pr-4">Nada</td><td>El cuerpo de SKILL.md</td></tr>
              <tr class="border-t border-borde"><td class="py-2 pr-4">Servidor MCP</td><td class="pr-4">Los nombres de sus herramientas</td><td>La definición y el resultado</td></tr>
              <tr class="border-t border-borde"><td class="py-2 pr-4">Subagente</td><td class="pr-4">Su descripción</td><td>Solo el resumen que devuelve</td></tr>
              <tr class="border-t border-borde"><td class="py-2 pr-4">Hook</td><td class="pr-4">Nada</td><td>Solo si devuelve un mensaje</td></tr>
            </tbody>
          </table>
        </div>
        <p>Lo comprobaste en el pilar 02: lo que está siempre cargado se paga en cada mensaje.</p>
      `)}

      ${etapa(2, 'Decidir', 'La pregunta no es qué pieza es más potente, sino cuál es la más sencilla que resuelve la necesidad.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una pieza mal elegida', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto: tu cierre, otros proyectos y decisiones ajenas que corregir.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Las necesidades del Copiloto')}
        ${decide({ id: 'mapa-1', titulo: 'Siete necesidades del cierre', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Si dudas, recorre el árbol de decisión de arriba.</p>
        ${decide({ id: 'mapa-2', titulo: 'Siete necesidades de cuatro proyectos', opciones: OPCIONES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica arquitecturas ajenas')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Un equipo te cuenta cómo lo ha montado. ¿Está bien?</p>
        ${decide({ id: 'mapa-3', titulo: 'Seis decisiones de un equipo', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'El mapa del informe trimestral de absentismo',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Dirección quiere un informe trimestral de absentismo por centro. Haz su mapa: cada necesidad, la pieza que la resuelve y por qué no una más sencilla. Incluye al menos una cosa que no construirías y una que necesita una barrera de verdad.',
        pistas: [
          '¿Qué datos de People Connect necesita, y cuáles no debe ver nunca (pista: bajas médicas)?',
          '¿Quién decide cuándo empieza el informe?',
          '¿Hay volumen suficiente para justificar un subagente?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'Reutilizar kpi-hr y hr-kpi en lugar de crear piezas nuevas: la arquitectura crece ampliando lo que ya funciona.',
          'Los datos médicos son el riesgo propio de este informe: barrera técnica, no instrucción.',
          'Decir qué no se construye es parte del mapa.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Ahora con tu proceso real: el prompt para pedir la propuesta y el documento que la deja escrita.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: pedir la arquitectura antes que el código')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'El mapa de arquitectura del Copiloto',
        tiempo: '20 min',
        donde: 'En people-analytics, con Claude Code.',
        pasos: [
          { t: 'Lista lo que repites', detalle: 'Abre docs/proceso-actual.md (pilar 01) y piensa en el último cierre: ¿qué pegaste o explicaste a mano más de una vez?', espera: 'Tres a cinco cosas concretas: “le expliqué otra vez qué es una baja voluntaria”, “le copié las cifras de People Connect”…' },
          { t: 'Pide la propuesta', detalle: 'Usa el prompt comentado de arriba.', espera: 'Una tabla con una pieza por necesidad y al menos una cosa que no merece construirse.' },
          { t: 'Pasa cada propuesta por el árbol', detalle: 'Por cada fila, recorre el árbol de decisión. Si llegas a una pieza más sencilla que la propuesta, cámbiala.', espera: 'Quitas o simplificas al menos una propuesta.' },
          { t: 'Guarda la decisión', copiar: 'Crea docs/arquitectura.md con la tabla final, siguiendo la plantilla que te pego, y haz un commit con el mensaje "Mapa de arquitectura del Copiloto (pilar 04)".', espera: 'Un documento que justifica cada pieza. Es lo que enseñarás cuando te pregunten por qué lo has montado así.' },
        ],
      })}

      ${plantilla('Plantilla: docs/arquitectura.md', ARQUITECTURA)}

      ${hazloAhora({
        minutos: 10,
        texto: 'Durante el día, apunta cada vez que expliques a Claude (o a un compañero) algo que ya habías explicado. Al final, pasa cada una por el árbol de decisión.',
        entregable: 'tu lista de candidatos reales a comando o skill, sacada de tu trabajo y no de un ejemplo.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('piezas-claude', 'Qué pieza de Claude Code usar', 'Las siete piezas frente a frente, las preguntas para decidir y los síntomas de una pieza mal elegida.')}

      ${versionCliente('Con un cliente, el mapa es el primer entregable: antes de presupuestar, enseñas qué piezas tendrá su sistema, qué hace cada una y qué has descartado. Un cliente que entiende por qué no le vendes un “agente” para todo confía más en ti.')}

      ${piezaInsignia('El Copiloto tiene su mapa de arquitectura (docs/arquitectura.md): qué pieza resuelve cada necesidad del cierre, qué necesita una barrera de verdad y qué se ha descartado.')}

      ${repaso([
        { p: '¿Qué diferencia hay entre un comando y una skill en Claude Code?', r: 'Son el mismo archivo SKILL.md. Cambia quién lo lanza: tú con /nombre, Claude cuando el tema encaja, o ambos.' },
        { p: '¿Cuál es la señal de que necesitas un servidor MCP?', r: 'Que copias a mano datos de un sistema que Claude no ve.' },
        { p: '¿Por qué un método largo va a una skill y no al CLAUDE.md?', r: 'Porque CLAUDE.md se paga en cada mensaje; de la skill solo está siempre la descripción.' },
        { p: '¿Qué tienen en común un hook y una regla de permisos, frente a CLAUDE.md?', r: 'Los aplica Claude Code, no el modelo: se cumplen siempre. CLAUDE.md es una instrucción que casi siempre se sigue.' },
        { p: '¿Cuándo sobra un plugin?', r: 'Cuando todo pasa en un repositorio o solo lo usas tú: .claude/ ya viaja con git.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “Extend Claude Code” (code.claude.com/docs/en/features-overview), “Plugins” y “MCP”, consultadas en noviembre de 2026.')}
    `,
  };
})();
