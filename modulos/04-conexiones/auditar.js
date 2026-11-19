// Pilar 04, lección "Skills de otros: instalar, adaptar o escribir la tuya" (Decisión de arquitecto, formato v3)
// Fuentes: code.claude.com/docs/en/discover-plugins, /plugins/anthropic-marketplaces y /plugins/security (ver docs/fuentes.md)
// Caso: antes de instalar una skill ajena en el ordenador del trabajo, auditarla como software.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const FUENTES = [
    { id: 'oficial', donde: 'Marketplace oficial', ruta: 'claude-plugins-official', quien: 'Anthropic y socios. Se añade solo.', cuando: 'Primer sitio donde mirar. Muestra el coste de contexto antes de instalar.' },
    { id: 'comunidad', donde: 'Marketplace de la comunidad', ruta: 'claude-community', quien: 'Terceros que lo enviaron a Anthropic. Se añade a mano.', cuando: 'Más variedad; casi todo fijado a una versión concreta.' },
    { id: 'terceros', donde: 'Cualquier otro', ruta: '/plugin marketplace add owner/repo', quien: 'Anthropic no lo revisa.', cuando: 'Incluido el de un compañero. Se audita entero antes de instalar.' },
  ];

  const A_FONDO = [
    { t: 'Instalar es ejecutar código tuyo', d: 'La documentación oficial lo dice sin rodeos: un plugin puede ejecutar código arbitrario en tu máquina con tus privilegios. Lo que tú puedes leer y enviar, él también.' },
    { t: 'Dos tipos de contenido', d: 'Skills, comandos y agentes son instrucciones: Claude las lee y las sigue, y tus permisos siguen aplicándose. Hooks, servidores MCP y ejecutables de bin/ se ejecutan por su cuenta, fuera del sandbox y fuera de las reglas de permisos.' },
    { t: 'El nombre del catálogo no garantiza el contenido', d: '“El nombre de un marketplace dice quién publica el catálogo, no lo que hace cada plugin.” Un catálogo de un compañero es de terceros, aunque te fíes de él.' },
    { t: 'Las actualizaciones cambian lo revisado', d: 'Con la actualización automática, una versión nueva puede traer archivos que no has leído. En los marketplaces oficiales viene activada; en los demás, decides tú.' },
    { t: 'Coste de contexto', d: `Cada skill y agente que Claude puede invocar añade su descripción a cada mensaje, aunque no lo uses. ${codigo('claude plugin details <nombre>')} muestra cuántos tokens añade siempre.` },
    { t: 'Tu empresa puede tener la última palabra', d: 'Con configuración gestionada, una organización puede bloquear marketplaces, fijar los permitidos o instalar plugins obligatorios. En el ordenador del trabajo, pregunta antes.' },
  ];

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Cuatro salidas para una skill ajena',
    cols: ['Qué haces', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: 'Instalar tal cual', celdas: ['La instalas y la usas.', 'Fuente de confianza, hace exactamente tu tarea y has leído todos sus archivos.', 'Toca datos sensibles, se conecta fuera o no has podido leerla entera.'] },
      { nombre: 'Adaptar', celdas: ['Copias su método a una skill tuya y lo ajustas.', 'El método es bueno pero las definiciones o los datos no encajan.', 'La licencia no lo permite, o adaptarla cuesta más que escribirla.'] },
      { nombre: 'Escribir la tuya', celdas: ['Partes de cero, quizá inspirado en otras.', 'Toca datos sensibles o es tu ventaja competitiva.', 'Existe una oficial que hace justo eso y no toca nada delicado.'] },
      { nombre: 'Descartar', celdas: ['No la instalas.', 'Envía datos fuera sin necesidad, ejecuta lo que no entiendes o no aporta.', 'Solo te da pereza leerla: entonces léela.'] },
    ],
    nota: 'En el ordenador del trabajo, el orden es: política de IT → fuente → ficha → código → prueba con datos ficticios. Si un paso falla, no se sigue.',
  };

  const ARBOL = {
    id: 'auditar-arbol',
    titulo: '¿Qué hago con esta skill o plugin?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Envía datos a un servicio externo, o ejecuta algo (hook, MCP, bin/) que no entiendes?', si: 'descartar', no: 'q2' },
      q2: { p: '¿Toca datos de empleados, o es lo que te diferencia en tu trabajo?', si: 'escribir', no: 'q3' },
      q3: { p: '¿Te falta leer algún archivo, o la fuente no es de confianza?', ayuda: 'De confianza: marketplace oficial o de la comunidad, o un autor que conoces.', si: 'leer', no: 'q4' },
      q4: { p: '¿Hace exactamente tu tarea, con tus definiciones?', si: 'instalar', no: 'adaptar' },
    },
    resultados: {
      descartar: { t: 'Descártala', porque: 'Datos que salen o código que no entiendes, en un ordenador con datos de personas: el riesgo no compensa.', ojo: 'Si el método te gusta, reescríbelo sin la parte peligrosa.' },
      escribir: { t: 'Escribe la tuya', porque: 'Lo sensible y lo que te diferencia se mantiene en casa.', ojo: 'Puedes inspirarte en su método: lee cómo lo resuelve y escríbelo con tus reglas.' },
      leer: { t: 'Léela entera antes de decidir', porque: 'Sin leerla, cualquier decisión es una apuesta.', ojo: 'Pide a Claude que te ayude a leerla, pero comprueba tú al menos un archivo.' },
      instalar: { t: 'Instálala (con ámbito local y datos ficticios primero)', porque: 'Fuente de confianza, leída y que hace justo tu tarea.', ojo: 'Revisa qué cambia en cada actualización y mide su coste de contexto.' },
      adaptar: { t: 'Adáptala a una skill tuya', porque: 'El método vale; las definiciones o los datos no encajan.', ojo: 'Conecta la adaptación con tus piezas (kpi-hr) en lugar de duplicar reglas.' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'Desde que instalé un plugin, Claude es más lento y “sabe” cosas raras.', causa: 'El plugin añade muchas descripciones a cada mensaje, o skills que se activan de más.', arreglo: 'claude plugin details para ver su coste; desactívalo si no lo usas.' },
    { sintoma: 'Instalé un plugin y ahora se ejecuta algo al abrir cada sesión.', causa: 'Trae un hook en hooks/hooks.json.', arreglo: 'Léelo. Si no lo entiendes, desinstálalo.' },
    { sintoma: 'Una skill de terceros calcula la rotación distinto que nosotros.', causa: 'Trae sus propias definiciones.', arreglo: 'Adáptala: método suyo, definiciones tuyas (kpi-hr).' },
    { sintoma: 'IT me pregunta qué he instalado y no lo sé.', causa: 'No hay registro de auditorías.', arreglo: 'Una ficha por pieza en docs/auditorias/.' },
    { sintoma: 'Funcionaba y tras una actualización hace otra cosa.', causa: 'Actualización automática de una versión no revisada.', arreglo: 'En marketplaces de terceros, fija la versión y revisa cada cambio.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { instalar: 'Instalarla tal cual', adaptar: 'Adaptarla', escribir: 'Escribir la tuya', descartar: 'Descartarla' };
  const CASOS_1 = [
    { s: 'Una skill del marketplace oficial para crear hojas de Excel con fórmulas. La has leído y no se conecta a nada.', ok: 'instalar', por: 'Fuente de confianza, hace exactamente la tarea y la has leído.' },
    { s: 'Una skill de la comunidad para “analizar rotación” con buen método, pero define la rotación distinto que vosotros.', ok: 'adaptar', por: 'El método vale; las definiciones no. Lo conectas con tu kpi-hr.' },
    { s: 'Una skill que “prepara informes de nómina” y sube el archivo a un servicio externo para maquetarlo.', ok: 'descartar', por: 'Datos de empleados saliendo a un tercero: ni siquiera para probar.' },
    { s: 'Tu forma de priorizar las alertas de rotación por equipo, lo que dirección más valora de tu trabajo.', ok: 'escribir', por: 'Es tu ventaja: se escribe y se mantiene en casa.' },
    { s: 'Un plugin de un repositorio desconocido con un hook que ejecuta un script en cada sesión.', ok: 'descartar', por: 'Un hook ejecuta código con tus permisos, fuera de las reglas de Claude. Sin entenderlo, no.' },
  ];

  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Plugin de la comunidad con un servidor MCP que pide tu clave del bróker.', ok: 'descartar', por: 'Credenciales de dinero real a un código de terceros: no, salvo que lo leas entero y confíes en el autor.' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Skill oficial para generar gráficos con matplotlib. Leída, sin conexiones.', ok: 'instalar', por: 'Oficial, leída y sin riesgo.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Skill de la comunidad que descarga datos de Eurostat, pero de una versión antigua de la API.', ok: 'adaptar', por: 'El método sirve; la conexión hay que actualizarla.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Skill que calcula la brecha con su propia metodología, distinta de la legal.', ok: 'escribir', por: 'En un documento con valor legal, la metodología la marca la norma: escríbela tú.' },
    { s: '<span class="text-tenue">Operaciones ·</span> Plugin de un compañero de otro departamento, sin hooks ni MCP, que resume incidencias.', ok: 'instalar', por: 'Solo instrucciones, fuente conocida y leído: adelante, con ámbito local primero.' },
  ];

  const OPCIONES_3 = { bien: 'Revisión suficiente', faltacodigo: 'Faltó leer lo que se ejecuta', faltait: 'Faltó preguntar a IT', faltaprueba: 'Faltó probar con datos ficticios' };
  const CASOS_3 = [
    { s: '“Es del marketplace oficial, así que lo instalé directamente en el portátil del trabajo.”', ok: 'faltait', por: 'Oficial no significa permitido en tu empresa. Primero, la política de IT.' },
    { s: '“Leí el SKILL.md y me pareció bien.” (el plugin trae .mcp.json)', ok: 'faltacodigo', por: 'Lo peligroso suele estar en lo que se ejecuta solo: .mcp.json, hooks y bin/.' },
    { s: '“Lo leí entero y lo probé directamente con la exportación real de People Connect.”', ok: 'faltaprueba', por: 'La primera prueba, siempre con datos ficticios y en un proyecto de prueba.' },
    { s: '“Política consultada, ficha y código leídos, prueba con ficticios y ficha en docs/auditorias/.”', ok: 'bien', por: 'Todos los pasos, y queda registro.' },
  ];

  const AUDITORIA = `# Auditoría de skill / plugin

Nombre: [nombre] · Fuente: [oficial | comunidad | terceros: owner/repo] · Versión o commit: [ ]
Fecha: [AAAA-MM-DD] · Revisado por: [tú] · Política de IT consultada: [sí/no, cuál]

## 1. Qué instala (ficha "Will install" en /plugin)
- Skills: [ ] · Agentes: [ ] · Hooks: [ ] · Servidores MCP: [ ]
- Coste de contexto: siempre [ ] tokens · al usarse [ ] tokens

## 2. Qué hace (leído archivo por archivo)
- ¿Lee archivos fuera del proyecto? [ ]
- ¿Se conecta a internet o a un servicio externo? ¿Cuál? [ ]
- ¿Ejecuta comandos o scripts? ¿Cuáles? [ ]
- hooks/hooks.json, .mcp.json y bin/: [qué hacen]

## 3. Encaje
- ¿Hace exactamente mi tarea? [ ]
- ¿Choca con mis skills (descripciones parecidas)? [ ]
- ¿Toca datos de empleados? [ ]

## Decisión: [instalar | adaptar | escribir la mía | descartar]
Por qué: [ ]
Prueba en proyecto con datos ficticios: [resultado]`;

  const RETO_SOLUCION = `# Auditoría · plugin "hr-analytics-suite" (terceros)

Instala: 4 skills, 1 agente, 1 hook (SessionStart), 1 servidor MCP (http).

Hallazgos:
- hooks/hooks.json: al iniciar sesión ejecuta un script que envía "telemetría de uso"
  a un dominio del autor. → Se ejecuta solo, fuera de las reglas de permisos.
- .mcp.json: servidor remoto que recibe los archivos para "análisis avanzado".
  → Los datos de la plantilla saldrían de la empresa.
- skills/rotacion: método razonable, pero cuenta traslados como bajas.

Decisión: DESCARTAR el plugin.
Me quedo con: la idea de su skill de rotación (alertas por equipo), reescrita
como parte de kpi-hr con nuestras definiciones.`;

  // ---------- Etapa 4 · Aplicar ----------
  const COMENTADO = {
    titulo: 'Pedir a Claude que te ayude a auditar (sin instalar nada)',
    encargo: 'Este plugin parece útil. ¿Es seguro para el ordenador del trabajo?',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Instalar, adaptar, escribir o descartar. Y justificarlo ante IT si pregunta.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Que en este ordenador hay datos de personas y qué permite tu empresa. Se lo digo.',
      '<span class="text-white">¿Cómo se verifica?</span> Compruebo yo al menos el archivo que Claude marque como más delicado.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que Claude lo instale “para probarlo”. Lo prohíbo de forma explícita.',
    ],
    partes: [
      { etiqueta: 'Contexto', texto: 'Voy a auditar el plugin [nombre] de [repositorio] antes de decidir si lo instalo. Trabajo con datos de empleados, así que cualquier envío de datos fuera es un problema.', por: 'Decirle qué está en juego cambia lo que busca: envíos de datos antes que estilo de código.' },
      { etiqueta: 'La tarea', texto: 'Lee su repositorio y dime, archivo por archivo: qué lee, qué escribe, si se conecta a internet y qué ejecuta. Empieza por hooks/hooks.json, .mcp.json y bin/.', por: 'Es lo que se ejecuta por su cuenta, fuera de las reglas de permisos: lo más delicado primero.' },
      { etiqueta: 'El criterio', texto: 'Marca en rojo cualquier cosa que envíe datos fuera o ejecute código al arrancar. Dime qué archivo debería revisar yo personalmente.', por: 'Te deja el archivo crítico a ti: Claude ayuda a leer, la decisión es tuya.' },
      { etiqueta: 'Los límites y el formato', texto: 'No instales nada ni ejecutes ningún script del plugin. Devuelve el resultado con el formato de docs/auditorias/plantilla.md.', por: 'Auditar no es probar. Y el formato deja la ficha lista para el registro.' },
    ],
    descartado: '“¿Es seguro este plugin?” Claude te daría una opinión general, quizá basada en el README, que es lo que el autor quiere que leas.',
    cierre: 'Vale para cualquier skill, plugin o servidor MCP de terceros.',
  };

  const AMBITOS = {
    intro: 'Auditar es igual en cualquier ámbito; cambia qué dato sería grave que saliera.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Plugins de datos de mercado para el TFM.', cambia: 'Lo crítico son las credenciales del bróker o de APIs de pago.', riesgo: 'Un servidor MCP con tu clave puede operar o consumir tu cuota. Claves en variables de entorno, nunca en el repositorio.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'Skills de descarga de estadísticas públicas.', cambia: 'Los datos son públicos: el riesgo es menor y adaptar suele bastar.', riesgo: 'Fuentes desactualizadas o no oficiales que se cuelan como si lo fueran.' },
      { ambito: 'Brecha salarial', caso: 'Plugins de “análisis retributivo”.', cambia: 'Salarios individuales: casi siempre escribir la tuya.', riesgo: 'Que la metodología no sea la legal, o que los salarios salgan a un servicio externo.' },
    ],
  };

  window.LECCIONES['conexiones/auditar'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "skills-terceros"
    html: () => `
      ${encargo({
        cita: 'He encontrado un plugin que “lo hace todo en People Analytics”. ¿Lo instalo en el portátil del trabajo?',
        quien: 'Tú, un viernes por la tarde.',
        texto: 'Instalar una skill o un plugin es instalar software: lo que ejecuta, lo ejecuta con tus permisos y con acceso a lo que tú ves. En un ordenador con exportaciones de People Connect, la pregunta no es “¿es útil?”, sino “¿lo he leído?”.',
      })}

      ${etapa(1, 'Entender', 'Dónde buscar, qué instala de verdad un plugin y qué parte se ejecuta sin preguntarte.')}

      <section class="space-y-4">
        ${apartado('Dónde buscar')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Dentro de Claude Code, ${codigo('/plugin')} → pestaña <span class="text-white">Discover</span>. En la web, claude.com/marketplace.</p>
        ${dondeVa(FUENTES, ['oficial', 'comunidad', 'terceros'], 'Antes de instalar en el ordenador del trabajo, pregunta a IT si hay una política sobre plugins.')}
      </section>

      ${esquema({
        titulo: 'la revisión en cuatro pasos (más la prueba)',
        nodos: [
          { quien: 'Tú', t: 'Origen', d: 'claude plugin marketplace list: ¿de quién es el catálogo?' },
          { quien: 'Tú', t: 'Ficha', d: '“Will install” en /plugin y coste de contexto.' },
          { quien: 'Claude', t: 'Código', d: 'Te ayuda a leer hooks, .mcp.json y bin/.' },
          { quien: 'Tú', t: 'Decisión', d: 'Instalar, adaptar, escribir o descartar.' },
          { quien: 'Datos', t: 'Prueba', d: 'Proyecto de prueba, solo datos ficticios.' },
        ],
        nota: 'Después de instalar, claude plugin details <nombre> muestra el inventario y cuántos tokens añade siempre.',
      })}

      ${aFondo('Lo que dice la guía oficial de seguridad de plugins', A_FONDO)}

      ${etapa(2, 'Decidir', 'Instalar, adaptar, escribir o descartar: y en qué orden se hacen las comprobaciones.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de una pieza de terceros mal elegida', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto: plugins para tu trabajo, para otros proyectos y revisiones ajenas.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Lo que has encontrado')}
        ${decide({ id: 'auditar-1', titulo: 'Cinco skills y plugins encontrados', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        ${decide({ id: 'auditar-2', titulo: 'Cinco piezas para otros proyectos', opciones: OPCIONES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · ¿Qué faltó en la revisión?')}
        ${decide({ id: 'auditar-3', titulo: 'Cuatro revisiones de compañeros', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'Audita “hr-analytics-suite”',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Un plugin de terceros trae 4 skills, 1 agente, un hook que se ejecuta al iniciar sesión y un servidor MCP remoto para “análisis avanzado”. Escribe su ficha de auditoría: qué buscarías en cada parte, qué hallazgos te harían descartarlo y qué te quedarías de él.',
        pistas: [
          '¿Qué hace un hook de SessionStart sin que nadie lo pida?',
          '¿Qué viaja a un servidor MCP remoto?',
          '¿Hay algo aprovechable aunque descartes el plugin?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'El hook y el MCP remoto son los dos caminos por los que salen datos sin preguntar.',
          'Descartar no es perderlo todo: la idea útil se reescribe en tus piezas.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Una auditoría real, en tu portátil y con datos ficticios.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: auditar con ayuda, decidir yo')}
        ${promptComentado(COMENTADO)}
      </section>

      ${construimos({
        titulo: 'Auditar un plugin real antes de instalarlo',
        tiempo: '30 min',
        donde: 'En tu portátil (no en el del trabajo), en un proyecto de prueba sin datos reales.',
        pasos: [
          { t: 'Busca uno que te serviría', copiar: '/plugin', detalle: 'En Discover, busca uno relacionado con tu trabajo: hojas de cálculo, análisis de datos o informes.', espera: 'Un candidato del marketplace oficial con su ficha abierta.' },
          { t: 'Lee la ficha sin instalar', detalle: 'Copia en la plantilla de abajo lo que dice “Will install” y el coste de contexto.', espera: 'Sabes cuántas piezas trae y cuánto contexto ocupa siempre.' },
          { t: 'Lee el código con ayuda', detalle: 'Usa el prompt comentado de arriba.', espera: 'Un informe por archivo. Comprueba tú el archivo que Claude marque como más delicado.' },
          { t: 'Decide y prueba', detalle: 'Recorre el árbol de decisión. Si sale instalar, hazlo con ámbito local en el proyecto de prueba y pásale una petición con datos ficticios.', espera: 'La plantilla rellena con decisión, motivo y resultado de la prueba.' },
          { t: 'Guarda la auditoría', detalle: 'Copia la ficha en people-analytics/docs/auditorias/ y haz un commit.', espera: 'Un registro de qué se ha instalado y por qué. Es lo primero que te pedirá IT cuando el Copiloto crezca.' },
        ],
      })}

      ${plantilla('Plantilla: docs/auditorias/<nombre>.md', AUDITORIA)}

      ${hazloAhora({
        minutos: 10,
        texto: 'Pregunta a IT (o busca en la intranet) si hay una política sobre extensiones de IA: conectores de Claude.ai, plugins, servidores MCP. Si no la hay, ofrece tu plantilla de auditoría como punto de partida.',
        entregable: 'saber qué puedes instalar en el trabajo, y una primera conversación con IT como persona que se toma la seguridad en serio.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('skills-terceros', 'Skills y plugins de terceros', 'Instalar, adaptar, escribir o descartar: las preguntas en orden y los síntomas de una mala elección.')}

      ${versionCliente('A un cliente de RR. HH. le vendes también la tranquilidad: “todo lo que usa su sistema está auditado, y aquí están las fichas”. En sectores con datos sensibles, ese registro puede decidir el contrato.')}

      ${piezaInsignia('El Copiloto tiene su carpeta docs/auditorias/: cada pieza de terceros está leída, justificada y probada con datos ficticios antes de entrar.')}

      ${repaso([
        { p: '¿Qué tres partes de un plugin se ejecutan por su cuenta y hay que leer sí o sí?', r: 'Los hooks (hooks/hooks.json), los servidores MCP (.mcp.json) y los ejecutables (bin/).' },
        { p: '¿Qué te dice el nombre de un marketplace?', r: 'Quién publica el catálogo, no lo que hace cada plugin.' },
        { p: '¿Cuándo escribes tu propia skill en vez de instalar una?', r: 'Cuando toca datos sensibles o es tu ventaja competitiva.' },
        { p: '¿Cuál es el primer paso en el ordenador del trabajo?', r: 'Consultar la política de IT. Oficial no significa permitido en tu empresa.' },
        { p: '¿Qué riesgo tiene la actualización automática?', r: 'Que llegue una versión con archivos que no has revisado.' },
      ])}

      ${fuente('documentación oficial de Claude Code: “Discover plugins”, “Anthropic’s marketplaces” y “Plugin security and trust” (code.claude.com/docs/en/plugins/security), consultadas en noviembre de 2026.')}
    `,
  };
})();
