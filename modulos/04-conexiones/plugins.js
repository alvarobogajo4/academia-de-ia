// Pilar 04, lección "Plugin: el Copiloto que tu equipo instala con una línea" (formato v3)
// Fuentes: code.claude.com/docs/en/plugins, /plugins/create y /plugins/create-marketplace (ver docs/fuentes.md)
// Caso: empaquetar el método del cierre (comando + skill) en el plugin copiloto-hr para otros equipos.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso,
    promptComentado, esquema, otrosAmbitos, fichaEnlace, etapa, aFondo, comparativa, arbolDecision, sintomas, retoConSolucion } = window.Piezas;

  // ---------- Etapa 1 · Entender ----------
  const PARTES = [
    { id: 'manifiesto', donde: 'El manifiesto', ruta: 'copiloto-hr/.claude-plugin/plugin.json', quien: 'Da nombre al plugin.', cuando: 'Es lo único que va dentro de .claude-plugin/.' },
    { id: 'skills', donde: 'Skills y comandos', ruta: 'copiloto-hr/skills/<nombre>/SKILL.md', quien: 'Se usan con el prefijo del plugin: /copiloto-hr:cierre-mensual.', cuando: 'El método: kpi-hr y cierre-mensual.' },
    { id: 'agentes', donde: 'Subagentes', ruta: 'copiloto-hr/agents/', quien: 'Los añadirás en el pilar 05.', cuando: 'El limpiador, el analista y el redactor.' },
    { id: 'hooks', donde: 'Hooks', ruta: 'copiloto-hr/hooks/hooks.json', quien: 'Mismo formato que en settings.json.', cuando: 'La protección de datos personales del pilar 06.' },
    { id: 'mcp', donde: 'Servidores MCP', ruta: 'copiloto-hr/.mcp.json', quien: 'Se conectan mientras el plugin está activo.', cuando: 'Si el servidor viaja con el método y no con un proyecto concreto.' },
  ];

  const A_FONDO = [
    { t: 'Qué es un plugin', d: 'Una carpeta con un manifiesto (.claude-plugin/plugin.json) y las piezas en la raíz: skills/, agents/, hooks/hooks.json, .mcp.json. Claude Code la carga como una unidad.' },
    { t: 'Prefijo en todo', d: `El ${codigo('name')} del manifiesto es el prefijo de sus skills y agentes: ${codigo('/copiloto-hr:kpi-hr')}. Así dos plugins pueden tener una skill “hello” sin chocar.` },
    { t: 'Un plugin activo cuesta siempre', d: 'Las descripciones de sus skills y agentes que Claude puede invocar entran en cada mensaje, aunque no los uses. Sus hooks se ejecutan y sus servidores MCP arrancan en cada sesión.' },
    { t: 'Probar sin instalar', d: `${codigo('claude plugin validate ./copiloto-hr')} revisa el manifiesto y las cabeceras. ${codigo('claude --plugin-dir ./copiloto-hr')} lo carga solo en esa sesión; ${codigo('/reload-plugins')} recarga los cambios sin salir.` },
    { t: 'Marketplace: un catálogo, no una tienda', d: `Un repositorio (puede ser privado) con ${codigo('.claude-plugin/marketplace.json')}: nombre, propietario y la lista de plugins con su ruta. Tus compañeros lo añaden una vez e instalan por nombre.` },
    { t: 'Ámbitos de instalación', d: 'Usuario (tú, en todos tus proyectos), proyecto (todo el que trabaje en el repositorio, vía .claude/settings.json; cada uno lo instala en su máquina) o local (tú, en este repositorio).' },
  ];

  const MANIFIESTO = `{
  "name": "copiloto-hr",
  "description": "Cierre mensual de RR. HH.: comando de cierre y reglas de cálculo de KPI",
  "version": "0.1.0",
  "author": {
    "name": "[tu nombre]"
  }
}`;

  const MARKETPLACE = `{
  "name": "people-analytics-herramientas",
  "description": "Herramientas de IA del equipo de People Analytics",
  "owner": {
    "name": "[tu nombre]"
  },
  "plugins": [
    {
      "name": "copiloto-hr",
      "source": "./plugins/copiloto-hr",
      "description": "Cierre mensual de RR. HH. y reglas de cálculo de KPI"
    }
  ]
}`;

  // ---------- Etapa 2 · Decidir ----------
  const COMPARATIVA = {
    titulo: 'Cuatro formas de compartir tu método',
    cols: ['Cómo llega', 'Úsalo cuando', 'No lo uses cuando'],
    filas: [
      { nombre: '.claude/ en el repositorio', celdas: ['Con git pull, junto al código y los datos ficticios.', 'Todo el equipo trabaja en el mismo repositorio.', 'Otro equipo tiene su propio repositorio: copiarán archivos que se desactualizan.'] },
      { nombre: '~/.claude/skills/', celdas: ['Solo en tu ordenador, en todos tus proyectos.', 'Hábitos tuyos que no comparte nadie.', 'Otra persona debe usarlo.'] },
      { nombre: 'Carpeta o .zip del plugin', celdas: ['Se la pasas; la cargan con --plugin-dir.', 'Una o dos personas, para probar.', 'Quieres que reciban tus mejoras: cada versión es otro envío.'] },
      { nombre: 'Plugin en un marketplace', celdas: ['Lo añaden una vez e instalan por nombre; reciben versiones.', 'Varios equipos o clientes, con versiones.', 'Todo pasa en un repositorio: mantenimiento sin beneficio.'] },
    ],
    nota: 'La guía oficial: mantén la configuración suelta mientras sirva a un proyecto o solo a ti; haz un plugin para compartirla con otros equipos, instalarla en varios proyectos o publicar versiones.',
  };

  const ARBOL = {
    id: 'plugins-arbol',
    titulo: '¿Cómo comparto esto?',
    inicio: 'q1',
    preguntas: {
      q1: { p: '¿Solo lo vas a usar tú?', si: 'personal', no: 'q2' },
      q2: { p: '¿Todos los que lo usarán trabajan en el mismo repositorio?', ayuda: 'Marta haciendo el cierre en people-analytics.', si: 'repo', no: 'q3' },
      q3: { p: '¿Es para una o dos personas, de momento para probar?', si: 'carpeta', no: 'marketplace' },
    },
    resultados: {
      personal: { t: '~/.claude/skills/', porque: 'Disponible en todos tus proyectos sin empaquetar nada.', ojo: 'Si otra persona lo empieza a necesitar, vuelve a este árbol.' },
      repo: { t: 'Basta con .claude/ en el repositorio', porque: 'Comando, skills y .mcp.json ya viajan con git.', ojo: 'Un plugin aquí solo añadiría una copia más que mantener.' },
      carpeta: { t: 'Pasa la carpeta del plugin', porque: 'Lo prueban con --plugin-dir sin publicar nada.', ojo: 'Cada mejora es un envío nuevo: si funciona, pasa al marketplace.' },
      marketplace: { t: 'Plugin en un marketplace privado', porque: 'Instalación con una línea y versiones que llegan a todos.', ojo: 'Mantén igual el nombre en marketplace.json y en plugin.json, y separa método (plugin) de datos (cada repositorio).' },
    },
  };

  const SINTOMAS = [
    { sintoma: 'El plugin carga pero sus skills no aparecen.', causa: 'skills/ está dentro de .claude-plugin/.', arreglo: 'Muévelo a la raíz del plugin: en .claude-plugin/ solo va plugin.json.' },
    { sintoma: '“Plugin not found in marketplace” al instalar.', causa: 'El nombre en marketplace.json y en plugin.json no coincide.', arreglo: 'Usa el mismo nombre en los dos.' },
    { sintoma: 'Compensación usa una versión vieja de kpi-hr.', causa: 'Se copiaron los archivos a mano.', arreglo: 'Plugin en un marketplace: las versiones les llegan.' },
    { sintoma: 'La skill del plugin falla en otro repositorio.', causa: 'Depende de rutas o scripts que solo existen en people-analytics.', arreglo: 'Que la skill compruebe lo que necesita y pregunte si falta, en lugar de fallar.' },
    { sintoma: 'El hook de protección se ejecuta dos veces.', causa: 'Está en settings.json y también en el plugin.', arreglo: 'Tras comprobar el plugin, quita el original de settings.json.' },
  ];

  // ---------- Etapa 3 · Practicar ----------
  const OPCIONES = { personal: 'Solo en ~/.claude', repo: '.claude/ en el repositorio', carpeta: 'Pasar la carpeta', marketplace: 'Plugin en un marketplace' };
  const CASOS_1 = [
    { s: 'Marta hará el cierre en el mismo repositorio people-analytics.', ok: 'repo', por: 'Ya viaja con git. Un plugin solo añadiría mantenimiento.' },
    { s: 'El equipo de Compensación tiene su propio repositorio y quiere kpi-hr y tu forma de cerrar el mes.', ok: 'marketplace', por: 'Otro repositorio y mejoras que deben llegarles: marketplace.' },
    { s: 'Quieres que una compañera de Selección pruebe tu skill una semana antes de decidir.', ok: 'carpeta', por: 'Prueba corta con una persona: --plugin-dir, sin publicar.' },
    { s: 'Solo tú, en tu portátil, quieres kpi-hr en todos tus proyectos.', ok: 'personal', por: 'Para ti solo, ~/.claude/skills/ basta.' },
    { s: 'Quieres ofrecer el cierre mensual a dos pymes como servicio.', ok: 'marketplace', por: 'Tu método como producto: versionado, instalable y separado de sus datos.' },
  ];

  const CASOS_2 = [
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Tus skills de indicadores, solo para tu TFM.', ok: 'repo', por: 'Un repositorio, una persona: .claude/ en el proyecto (o personal si las usas en varios).' },
    { s: '<span class="text-tenue">Trading (TFM) ·</span> Tu tutor quiere revisar tu método una tarde.', ok: 'carpeta', por: 'Una persona, una vez: le pasas la carpeta.' },
    { s: '<span class="text-tenue">Vivienda ·</span> Tres investigadores de universidades distintas quieren el método del índice.', ok: 'marketplace', por: 'Varios repositorios y versiones del método.' },
    { s: '<span class="text-tenue">Brecha salarial ·</span> Tu forma de revisar convenios, que usas en todos tus proyectos.', ok: 'personal', por: 'Hábito propio, en varios proyectos tuyos.' },
  ];

  const OPCIONES_3 = { bien: 'Está bien', sobra: 'Sobra el plugin', datos: 'Mezcla método y datos', estructura: 'Estructura mal' };
  const CASOS_3 = [
    { s: '“Hemos hecho un plugin para el cierre, que solo se hace en people-analytics.”', ok: 'sobra', por: 'Un repositorio: .claude/ ya viaja con git.' },
    { s: '“El plugin copiloto-hr incluye datos/ficticios/ y src/ para que funcione en cualquier sitio.”', ok: 'datos', por: 'El plugin lleva el método; el pipeline y los datos son de cada repositorio.' },
    { s: '“Pusimos plugin.json y skills/ dentro de .claude-plugin/.”', ok: 'estructura', por: 'En .claude-plugin/ solo va el manifiesto; las skills no se cargan ahí.' },
    { s: '“Plugin validado, probado con --plugin-dir en otro repositorio y publicado en un marketplace privado.”', ok: 'bien', por: 'Validación, prueba fuera de casa y distribución con versiones.' },
  ];

  const RETO_SOLUCION = `copiloto-hr-pyme/
├── .claude-plugin/
│   └── plugin.json              name: copiloto-hr-pyme · version 1.0.0
├── skills/
│   ├── cierre-mensual/SKILL.md  pregunta por el pipeline del cliente si no encuentra src/cierre.py
│   ├── kpi-hr/
│   │   ├── SKILL.md
│   │   ├── definiciones.md       PLANTILLA: se adapta a cada cliente en la instalación
│   │   └── scripts/cuadre.py
│   └── informe-direccion/SKILL.md
├── hooks/hooks.json              bloqueo de datos personales (pilar 06)
└── README.md                     instalación, qué hace, qué no hace y cómo adaptar definiciones.md

Fuera del plugin (en el repositorio de cada cliente):
- datos/, src/ (pipeline adaptado a su HRIS), .mcp.json con su servidor de agregados

Marketplace privado por cliente, o uno general con acceso por invitación.`;

  // ---------- Etapa 4 · Aplicar ----------
  const COMENTADO = {
    titulo: 'Pedir a Claude que empaquete tu método como plugin',
    encargo: 'Compensación quiere lo mismo para sus informes.',
    planteamiento: [
      '<span class="text-white">¿Qué decisión apoya?</span> Si otro equipo puede usar tu método sin copiar archivos que se desactualizan.',
      '<span class="text-white">¿Qué no sabe Claude?</span> Qué es método (se comparte) y qué es específico de people-analytics (no). Se lo marco.',
      '<span class="text-white">¿Cómo se verifica?</span> Validando y cargándolo en un repositorio de prueba que no tenga las skills.',
      '<span class="text-white">¿Qué riesgo hay?</span> Que meta datos, src/ o rutas fijas de mi proyecto en el plugin.',
    ],
    partes: [
      { etiqueta: 'Contexto', texto: 'Quiero empaquetar como plugin el método del cierre de people-analytics para que otro equipo lo use en su propio repositorio.', por: 'El objetivo (otro repositorio) es lo que justifica el plugin.' },
      { etiqueta: 'La tarea', texto: 'Crea la carpeta copiloto-hr/ junto a people-analytics con .claude-plugin/plugin.json (te pego el manifiesto) y copia en copiloto-hr/skills/ las skills kpi-hr y cierre-mensual.', por: 'La estructura exacta evita el error más común: piezas dentro de .claude-plugin/.' },
      { etiqueta: 'Método sí, datos no', texto: 'No copies datos, src/ ni .mcp.json. Revisa las skills: donde dependan de rutas o scripts de people-analytics, cámbialas para que comprueben si existen y, si no, pregunten cómo se hace en ese proyecto.', por: 'Separa lo que se comparte de lo que es de cada equipo: el plugin funciona fuera de casa.' },
      { etiqueta: 'Verificación', texto: 'Al terminar, ejecuta claude plugin validate ./copiloto-hr y enséñame el resultado y el árbol de carpetas.', por: 'Validar antes de probar separa errores de estructura de errores de uso.' },
    ],
    descartado: '“Haz un plugin con mi proyecto.” Probablemente copiaría todo, datos ficticios incluidos, con rutas que solo funcionan en tu ordenador.',
    cierre: 'Vale para empaquetar cualquier método: cambia las skills que copias y el equipo destinatario.',
  };

  const AMBITOS = {
    intro: 'Empaquetar es igual en cualquier ámbito: el método viaja, los datos se quedan.',
    casos: [
      { ambito: 'Finanzas y mercados', caso: 'Tu método de backtest para otros estudiantes del máster.', cambia: 'El plugin lleva las skills de indicadores y evaluación; cada estudiante pone sus datos y su estrategia.', riesgo: 'Que alguien lo use con dinero real sin entender sus límites: el README debe decir qué no hace.' },
      { ambito: 'Vivienda y macroeconomía', caso: 'El método del índice para otros investigadores.', cambia: 'Versiones del plugin ligadas a versiones del método: 1.0 = metodología publicada.', riesgo: 'Una actualización que cambia el método sin avisar invalida comparaciones: anota los cambios en cada versión.' },
      { ambito: 'Brecha salarial', caso: 'El registro retributivo para varias empresas.', cambia: 'definiciones.md es una plantilla que se adapta al convenio de cada empresa.', riesgo: 'Que una empresa use las definiciones de otra: la instalación incluye adaptarlas.' },
    ],
  };

  window.LECCIONES['conexiones/plugins'] = {
    datos: { COMPARATIVA, ARBOL, SINTOMAS },   // los reutiliza la ficha "plugin-equipo"
    html: () => `
      ${encargo({
        cita: 'Compensación quiere lo mismo para sus informes. ¿Les puedes pasar lo tuyo?',
        quien: 'Tu responsable, en la reunión de equipo.',
        texto: 'Podrías mandarles una carpeta por correo. Al mes siguiente cambias una definición de KPI y su copia ya no cuadra con la tuya. Un plugin resuelve eso: tu método en un paquete con nombre y versión, que se instala con una línea y recibe tus mejoras. Pero antes, la pregunta de arquitecto: ¿lo necesitas de verdad?',
      })}

      ${etapa(1, 'Entender', 'Qué es un plugin, cómo es por dentro, cuánto cuesta tenerlo activo y cómo llega a otros.')}

      <section class="space-y-4">
        ${apartado('Cómo es un plugin por dentro')}
        ${dondeVa(PARTES, ['manifiesto', 'skills'], `Error típico: meter ${codigo('skills/')} dentro de ${codigo('.claude-plugin/')}. Ahí no se carga: solo va el manifiesto.`)}
        ${plantilla('copiloto-hr/.claude-plugin/plugin.json', MANIFIESTO, 'name es obligatorio, sin espacios, y será el prefijo de todo: /copiloto-hr:kpi-hr.')}
      </section>

      ${esquema({
        titulo: 'del método suelto al equipo',
        nodos: [
          { quien: 'Tú', t: 'Piezas en .claude/', d: 'Comando y skill funcionando en people-analytics.' },
          { quien: 'Código', t: 'Carpeta copiloto-hr', d: 'Manifiesto + skills, sin datos.' },
          { quien: 'Código', t: 'validate y --plugin-dir', d: 'Probado en otro repositorio.' },
          { quien: 'Datos', t: 'Marketplace privado', d: 'Un repositorio con marketplace.json.' },
          { quien: 'Tú', t: 'El equipo instala', d: 'claude plugin install copiloto-hr@…' },
        ],
        nota: 'Cada paso tiene su prueba. Si una pieza no funciona suelta, empaquetarla solo multiplica el problema.',
      })}

      ${aFondo('Cómo funcionan los plugins por dentro', A_FONDO)}

      ${etapa(2, 'Decidir', 'Primero, si hace falta un plugin. Después, cómo hacerlo llegar.')}

      ${comparativa(COMPARATIVA)}

      ${arbolDecision(ARBOL)}

      ${sintomas('Síntomas de un plugin mal planteado', SINTOMAS)}

      ${etapa(3, 'Practicar', 'Tres niveles y un reto: tu equipo, otros proyectos y plugins ajenos que corregir.')}

      <section class="space-y-4">
        ${apartado('Nivel 1 · Tu equipo')}
        ${decide({ id: 'plugins-1', titulo: 'Cinco situaciones', opciones: OPCIONES, casos: CASOS_1 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 2 · Otros proyectos')}
        ${decide({ id: 'plugins-2', titulo: 'Cuatro situaciones de otros proyectos', opciones: OPCIONES, casos: CASOS_2 })}
      </section>

      <section class="space-y-4">
        ${apartado('Nivel 3 · Diagnostica plugins ajenos')}
        ${decide({ id: 'plugins-3', titulo: 'Cuatro plugins de compañeros', opciones: OPCIONES_3, casos: CASOS_3 })}
      </section>

      ${retoConSolucion({
        titulo: 'El plugin del cierre como servicio para pymes',
        nivel: 'nivel 4, sin ayuda',
        enunciado: 'Diseña la estructura de copiloto-hr-pyme: qué va dentro del plugin, qué se queda en el repositorio de cada cliente, qué se adapta en la instalación y cómo se distribuye.',
        pistas: [
          '¿Qué parte cambia de un cliente a otro y cuál no?',
          '¿Dónde viven los datos y el servidor de agregados de cada cliente?',
        ],
        solucion: RETO_SOLUCION,
        comentarios: [
          'definiciones.md como plantilla es lo que convierte tu método en un producto adaptable.',
          'El servidor MCP se queda con el cliente: está ligado a su HRIS y a sus datos.',
          'El README dice qué no hace: un cliente que conoce los límites confía más.',
        ],
      })}

      ${etapa(4, 'Aplicar', 'Tu plugin copiloto-hr, validado, probado fuera de casa y publicado para el equipo.')}

      <section class="space-y-4">
        ${apartado('Así lo haría yo: empaquetar el método, no el proyecto')}
        ${promptComentado(COMENTADO)}
      </section>

      ${plantilla('.claude-plugin/marketplace.json (en un repositorio aparte)', MARKETPLACE, 'El catálogo puede ser un repositorio (GitHub para proyectos tuyos o de cliente; el servidor de la empresa si IT os da uno) o una carpeta. En la empresa, sin servidor de código: una carpeta en una biblioteca de SharePoint que tu equipo tenga sincronizada.')}

      ${construimos({
        titulo: 'El plugin copiloto-hr',
        tiempo: '40 min',
        donde: 'En tu portátil, en una carpeta junto a people-analytics (no dentro).',
        pasos: [
          { t: 'Crea la estructura y copia el método', detalle: 'Usa el prompt comentado de arriba.', espera: 'copiloto-hr/ con .claude-plugin/plugin.json y skills/ al mismo nivel, sin datos ni src/.' },
          { t: 'Valídalo', copiar: 'claude plugin validate ./copiloto-hr', espera: '✔ Validation passed. Si falla, cada línea dice qué campo corregir.' },
          { t: 'Pruébalo sin instalar', copiar: 'claude --plugin-dir ./copiloto-hr', detalle: 'Lánzalo desde un proyecto de prueba que no tenga las skills, para comprobar que vienen del plugin. Dentro de la sesión, escribe /copiloto-hr:kpi-hr.', espera: 'La skill aparece con el prefijo del plugin y funciona. Si editas un archivo, /reload-plugins lo recarga.' },
          { t: 'Publícalo para el equipo', detalle: 'Crea la carpeta people-analytics-herramientas con .claude-plugin/marketplace.json (plantilla de arriba) y el plugin en plugins/copiloto-hr, dentro de una biblioteca de SharePoint que tu equipo tenga sincronizada (sin datos: solo el método). Valídala.', espera: 'claude plugin validate pasa sobre esa carpeta.' },
          { t: 'Instálalo como lo haría Marta', detalle: 'Desde su ordenador, con la ruta de su carpeta sincronizada:', copiar: 'claude plugin marketplace add "C:\\Users\\marta\\Fluidra\\RRHH - Copiloto\\people-analytics-herramientas"', espera: 'Después, claude plugin install copiloto-hr@people-analytics-herramientas y claude plugin list lo muestra habilitado. Cuando publicas una versión nueva en esa carpeta, le llega con la sincronización.' },
        ],
      })}

      ${hazloAhora({
        minutos: 10,
        texto: 'Antes de ofrecer el plugin a otro equipo, pregunta a dos compañeros qué informe repiten cada mes. Si coincide con lo tuyo, ya tienes tus primeros usuarios. Si no, has descubierto la siguiente skill.',
        entregable: 'saber si tu herramienta resuelve un problema del equipo o solo el tuyo.',
      })}

      ${otrosAmbitos(AMBITOS)}

      ${fichaEnlace('plugin-equipo', 'Compartir tu método con un plugin', 'Cuándo hace falta un plugin, cómo hacerlo llegar y los síntomas de un plugin mal planteado.')}

      ${versionCliente('El plugin es tu producto: un nombre, una versión, un catálogo privado por cliente y actualizaciones que les llegan solas. Cobras la instalación, la adaptación de definiciones.md a su empresa y el mantenimiento de las versiones nuevas.')}

      ${piezaInsignia('El método del Copiloto es un plugin, copiloto-hr: validado, probado en otro repositorio y publicado en un marketplace privado del que tu equipo lo instala con una línea.')}

      ${repaso([
        { p: '¿Cuándo no hace falta un plugin?', r: 'Cuando todo pasa en un solo repositorio o solo lo usas tú.' },
        { p: '¿Qué es lo único que va dentro de .claude-plugin/?', r: 'El manifiesto, plugin.json.' },
        { p: '¿Cómo pruebas un plugin sin instalarlo?', r: 'claude plugin validate y claude --plugin-dir; /reload-plugins si cambias archivos con la sesión abierta.' },
        { p: '¿Qué lleva el plugin y qué se queda en cada repositorio?', r: 'El plugin lleva el método; los datos, el pipeline y el servidor de datos se quedan en cada repositorio.' },
        { p: '¿Qué cuesta tener un plugin activo aunque no lo uses?', r: 'Las descripciones de sus skills y agentes en cada mensaje, y sus hooks y servidores en cada sesión.' },
      ])}

      ${fuente('documentación oficial de Claude Code: “Plugins”, “Create a plugin” y “Create a marketplace” (code.claude.com/docs/en/plugins), consultadas en noviembre de 2026.')}
    `,
  };
})();
