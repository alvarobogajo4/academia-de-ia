// Tema 05.6 · Plugins y marketplaces — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-10).
// Módulo 05 · Claude Code y proyectos grandes. Pedido por el alumno: entender bien un plugin, cómo instalarlo y la instalación simple
// con un prompt en el chat y un enlace de GitHub. Casos: People Analytics (RR. HH.), finanzas, mercados y educación.
// Fuentes verificadas el 2026-12-10 (documentación oficial):
// - code.claude.com/docs/en/plugins (visión general): un plugin es un directorio de skills, agentes, hooks, servidores MCP y otros
//   componentes que se instala como una unidad; manifiesto en .claude-plugin/plugin.json; un plugin activado forma parte de TODAS las
//   sesiones (los nombres y descripciones de sus skills ocupan contexto); lo que ejecuta, lo ejecuta «como tú».
// - code.claude.com/docs/en/plugins/install (Install and manage plugins; enlazada desde discover-plugins): /plugin abre el panel
//   (pestañas Discover, Installed, Marketplaces, Errors); /plugin install nombre@marketplace; el panel de detalles muestra «Will install»
//   (comandos, agentes, skills, hooks y servidores MCP y LSP); tres alcances (usuario, proyecto, local); /reload-plugins; las skills de
//   un plugin se llaman /plugin:skill; claude plugin list; el marketplace oficial se añade solo la primera vez que se abre una sesión
//   interactiva (claude-plugins-official, p. ej. commit-commands); /plugin marketplace add acepta owner/repo de GitHub (con #ref para
//   fijar rama o etiqueta), URL git, ruta local o URL de un marketplace.json; /plugin install propietario/repo instala directamente
//   desde una dirección git SIN paso de confirmación (v2.1.337 o posterior): leer antes el código; enable, disable, uninstall; en la
//   terminal, `claude plugin ...` hace lo mismo; la autoactualización viene activada solo en los marketplaces oficiales.
// - code.claude.com/docs/en/plugins/security: un plugin puede ejecutar código arbitrario con tus privilegios; hooks, monitores, servidores
//   MCP y la carpeta bin/ quedan fuera de las reglas de permisos y del sandbox; skills, comandos y agentes entran como instrucciones;
//   revisar: claude plugin marketplace list, panel de detalles, hooks/hooks.json, .mcp.json y bin/, y `claude plugin details`;
//   los marketplaces se dividen en oficial, comunidad y de terceros; desinstalar con claude plugin uninstall.
// - code.claude.com/docs/en/plugins/create y /plugin-marketplaces (Create a marketplace): plugin.json con name (obligatorio), description,
//   version y author; skills/<nombre>/SKILL.md; agents/, hooks/hooks.json y .mcp.json en la raíz del plugin (solo plugin.json va dentro de
//   .claude-plugin/); claude plugin validate; claude --plugin-dir ./mi-plugin para probar sin instalar; /reload-plugins; convertir un
//   .claude/ existente copiando commands, agents, skills y moviendo los hooks a hooks/hooks.json; marketplace.json con name, owner y
//   plugins (name, source); claude plugin marketplace add ./ruta y claude plugin install nombre@marketplace.
// - code.claude.com/docs/en/plugins/org (Manage plugins for your organization): ajustes gestionados extraKnownMarketplaces y enabledPlugins,
//   strictKnownMarketplaces (lista de permitidos), blockedMarketplaces, disableSideloadFlags; en el .claude/settings.json de un
//   repositorio, enabledPlugins NO instala el plugin: cada persona ejecuta claude plugin install nombre@marketplace --scope project.
// - claude.com/docs/plugins/overview (Plugins en claude.ai y Cowork): se añaden desde Customize > Plugins en claude.ai o en la app de
//   escritorio; Add > Add marketplace (repositorio de GitHub o owner/repo) y Add > Upload plugin; en el chat se cargan skills, comandos y
//   conectores y se omiten agentes y hooks; Cowork y Claude Code cargan también agentes; la revisión de Anthropic solo cubre los plugins del
//   directorio, no los que añades por URL o subida; en Team y Enterprise, un propietario controla las fuentes.
window.LECCIONES_V5['05-12'] = {
  id: '05-12', modulo: '05', orden: 6, formato: 7,
  titulo: 'Plugins y marketplaces',
  subtitulo: 'Qué traen, cómo instalarlos (con un comando o un enlace de GitHub) y cómo revisarlos antes',
  minutos: 44, minPractica: 40, dominios: ['D1', 'D3'],
  aprender: [
    ['Entender qué es un plugin', 'Un paquete que añade a Claude Code, de golpe, skills, agentes, hooks y servidores MCP; y un marketplace, el catálogo donde se publican.'],
    ['Instalarlo de tres formas', 'Con el panel /plugin, con un comando exacto o pidiéndole a Claude, con un enlace de GitHub, sin instalar nada sin tu permiso.'],
    ['Revisarlo y crear el tuyo', 'Qué mirar antes de instalar (hooks y servidores MCP), la política para un equipo y cómo empaquetar las skills de tu equipo.'],
  ],

  apertura: {
    encargo: [
      'En el equipo de People Analytics tenéis tres skills que funcionan bien: una para el informe mensual de plantilla, otra para revisar fórmulas de Power BI y otra para anonimizar exportaciones antes de pasarlas a Claude. Cada persona las copia a mano en su ordenador, y ya hay tres versiones distintas. Una compañera ha encontrado en GitHub «un plugin de informes» y te manda el enlace: «¿lo instalamos?».',
      'Para decidirlo necesitas entender qué es un plugin, cómo se instala sin liarla y qué hay que mirar antes, porque lo que instalas puede ejecutar cosas en tu ordenador. Y, si el plugin bueno es el vuestro, cómo empaquetarlo para que todo el equipo tenga la misma versión.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Te mandan el enlace de GitHub de un plugin que «promete mucho». ¿Qué haces primero?',
        o: [
          ['Instalarlo ya con el comando del README: si no funciona, lo desinstalas', false, 'Un plugin puede traer hooks y servidores que se ejecutan como tú: el daño puede estar hecho antes de desinstalar. Sesión 4.'],
          ['Pedirle a Claude Code que revise el repositorio y te diga qué trae y si hay algo que ejecute código; después decides tú', true, 'Revisar antes, con el contenido a la vista, y decidir tú. Sesiones 2 y 4.'],
          ['Pedírselo a tu compañera y dar por buena su opinión', false, 'Que a alguien le haya funcionado no dice qué ejecuta. Hay que mirarlo. Sesión 4.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 10,
      recuerda: { h: 'probar',
        p: 'Antes de dar por buena una skill o un prompt para todo el equipo, según 03.2, ¿qué haces?',
        r: 'Lo pruebas con casos de respuesta conocida, con alguna trampa, y repites las pruebas después de cada cambio.' },
      titulo: 'Qué es un plugin y qué es un marketplace',
      pregunta: '¿Qué es un plugin, qué lleva dentro y de dónde sale?',
      problema: 'Tu compañera te manda el enlace de un plugin. Antes de instalar nada, necesitas saber qué es exactamente lo que se instala y dónde vive.',
      idea: [
        'Piensa en una <strong>extensión del navegador</strong>: la instalas con un clic y de golpe tu navegador sabe hacer cosas nuevas. Un <strong>plugin</strong> de Claude Code es lo mismo: una <strong>carpeta</strong> con varias piezas que Claude Code instala y carga <strong>como una sola unidad</strong>. Las piezas que puede llevar son: <strong>skills</strong> (instrucciones que Claude carga cuando hacen falta, 05.5), <strong>agentes</strong> (ayudantes a los que Claude delega, 06.4), <strong>hooks</strong> (órdenes que se ejecutan solas en ciertos momentos, por ejemplo tras cada edición, 06.11) y <strong>servidores MCP</strong> (herramientas que conectan Claude con otros sistemas). No hace falta que lleve todas: puede llevar solo una skill.',
        'Un <strong>marketplace</strong> (en castellano, «mercado» o catálogo) es la lista de plugins disponibles y de dónde descargarlos. No es una tienda con servidor propio: suele ser un <strong>repositorio de GitHub</strong> (13.5) con un archivo <strong>marketplace.json</strong> que dice «estos son los plugins y aquí están». Se hace en dos pasos: <strong>añades el catálogo</strong> una vez y después <strong>instalas plugins</strong> por su nombre, con la forma <strong>plugin@marketplace</strong>. Claude Code ya trae añadido el catálogo oficial de Anthropic, que se llama <strong>claude-plugins-official</strong>.',
      ],
      visual: { tipo: 'flujo', titulo: 'Del catálogo a tu sesión', items: [
        ['Marketplace', 'Catálogo: lista de plugins y de dónde bajarlos (un repositorio de GitHub, por ejemplo).'],
        ['Plugin', 'Una carpeta con skills, agentes, hooks y servidores MCP, y un manifiesto (plugin.json).'],
        ['Instalar', 'Eliges quién lo recibe: solo tú, o todos los que trabajan en el repositorio.'],
        ['Tu sesión', 'Sus skills salen en la lista de «/» con el nombre del plugin delante.'],
      ] },
      porDentro: [
        'La <strong>diferencia con tener una skill suelta</strong>: una skill guardada en tu carpeta personal ya funciona sola. El plugin aporta tres cosas más: <strong>empaquetar varias piezas juntas</strong>, <strong>instalarlas con un comando</strong> y <strong>recibir actualizaciones</strong> del catálogo. Por eso se usa para compartir con un equipo. Para uso personal con una sola skill, un plugin es excesivo.',
        'Un plugin <strong>activado forma parte de todas tus sesiones</strong>, no solo de las que lo usas: los nombres y descripciones de sus skills ocupan sitio en el contexto en cada mensaje. Y lo que sus hooks y servidores ejecutan, lo ejecutan <strong>con tus permisos</strong>. Instalar es una decisión, no un trámite.',
      ],
      dilo: {
        termino: 'Plugin y marketplace', en: 'plugin / plugin marketplace',
        define: 'Un plugin es un paquete versionado de skills, agentes, hooks y servidores MCP que se instala como una unidad; un marketplace es el catálogo (normalmente un repositorio) que lista plugins y de dónde descargarlos.',
        equipo: 'Es como una extensión: en vez de que cada uno copie nuestras skills a mano, las instalamos de un catálogo común y todos tienen la misma versión.',
        tecnico: 'Directorio con .claude-plugin/plugin.json y componentes (skills/, agents/, hooks/, .mcp.json), distribuido mediante un marketplace.json versionado en git e instalado con alcance de usuario, proyecto o local.',
        direccion: 'Es la forma de repartir herramientas de IA aprobadas a todo el equipo desde un único sitio, con control de versiones y de quién puede instalar qué.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué pieza es cada cosa?',
          cajas: ['Plugin', 'Marketplace'],
          items: [
            ['La carpeta con la skill de informes, un agente revisor y un hook', 0, 'Es el paquete que se instala como una unidad.'],
            ['El repositorio de GitHub con un archivo marketplace.json que lista tres paquetes', 1, 'Es el catálogo, no lo que instalas.'],
            ['claude-plugins-official', 1, 'Es el nombre del catálogo oficial de Anthropic.'],
            ['commit-commands@claude-plugins-official', 0, 'Un plugin concreto (commit-commands) dentro de ese catálogo.'],
          ] },
      ],
      llevate: 'Plugin = paquete de skills, agentes, hooks y servidores MCP que se instala como una unidad. Marketplace = catálogo (a menudo un repositorio de GitHub). Se añade el catálogo una vez y se instala por nombre@catálogo.',
    },

    {
      id: 's2', corto: 'Instalar', minutos: 12,
      titulo: 'Instalar un plugin: el panel, el comando y el enlace de GitHub',
      pregunta: '¿Cómo se instala un plugin, de forma segura, con un comando o con un enlace?',
      problema: 'Quieres probar un plugin del catálogo oficial y, después, el que te ha mandado tu compañera desde GitHub. Quieres saber qué teclear y qué le puedes pedir a Claude.',
      idea: [
        '<strong>Primera forma: el panel.</strong> Dentro de Claude Code escribe <strong>/plugin</strong>. Se abre un panel con pestañas: <strong>Discover</strong> (descubrir: los plugins de tus catálogos), <strong>Installed</strong> (instalados), <strong>Marketplaces</strong> (catálogos) y <strong>Errors</strong> (errores). En Discover escribes para buscar y pulsas Intro para ver los <strong>detalles</strong>. El panel te enseña la lista «<strong>Will install</strong>» (lo que instalará: comandos, agentes, skills, hooks y servidores MCP) y te deja elegir el <strong>alcance</strong>: solo para ti en todos tus proyectos (<strong>usuario</strong>), para todos los que trabajan en este repositorio (<strong>proyecto</strong>) o solo para ti en este repositorio (<strong>local</strong>). Claude Code recarga solo al cerrar el panel; si hiciera falta, <strong>/reload-plugins</strong>.',
        '<strong>Segunda forma: un comando exacto.</strong> Con un plugin del catálogo oficial: <strong>/plugin install commit-commands@claude-plugins-official</strong>. Con el catálogo de un compañero o una empresa: primero <strong>/plugin marketplace add propietario/repositorio</strong> (la forma «propietario/repositorio» es el atajo de GitHub; se puede fijar una versión añadiendo <strong>#v1.2.0</strong>) y luego <strong>/plugin install nombre@catálogo</strong>. Para comprobar: escribe «/» y busca <strong>/nombre-del-plugin:skill</strong>, o abre la pestaña Installed. Y si prefieres la terminal normal (fuera de una sesión), los mismos comandos existen como <strong>claude plugin install</strong>, <strong>claude plugin list</strong>, etc.',
      ],
      visual: { tipo: 'tabla', titulo: 'Las vías de instalación', ancho: 720, cab: ['Vía', 'Qué tecleas', 'Cuándo'], filas: [
        ['Panel', '/plugin → Discover → Intro', 'Para explorar y ver «Will install» antes de elegir alcance'],
        ['Comando con catálogo', '/plugin install nombre@catálogo', 'Cuando ya sabes el nombre exacto y el catálogo está añadido'],
        ['Catálogo nuevo', '/plugin marketplace add propietario/repo', 'El plugin viene de un catálogo que aún no tienes'],
        ['Enlace de GitHub', '/plugin install propietario/repo', 'El repositorio contiene un plugin; instala sin confirmación: revísalo antes'],
      ] },
      porDentro: [
        '<strong>La vía fácil: pídeselo a Claude.</strong> Puedes pegar el enlace en el chat de Claude Code y escribir: <em>«Revisa este repositorio de GitHub y dime qué trae (skills, hooks, servidores MCP, scripts), quién lo publica y si ves algo que ejecute código o envíe datos fuera. Si te parece seguro, dime el comando exacto para instalarlo y en qué alcance. No instales nada: el comando lo escribo yo»</em>. Claude lee el repositorio con sus herramientas de lectura y te da un informe y el comando. La instalación la haces tú, con tu decisión. Es la mejor forma de que alguien con experiencia técnica «vea» un plugin antes de que entre en tu ordenador.',
        '<strong>Atajo con enlace.</strong> La documentación indica que, escribiendo tú mismo <strong>/plugin install</strong> seguido de un repositorio de GitHub (por ejemplo <strong>propietario/repo</strong>) o de una dirección git, el plugin se instala <strong>en alcance de usuario y sin paso de confirmación</strong> (versión 2.1.337 o posterior). Si el repositorio tiene varios plugins, te muestra sus nombres y eliges con <strong>nombre@catálogo</strong>. Precisamente por no pedir confirmación, la propia documentación aconseja <strong>leer el código antes</strong>. Si tienes un comando de un README con «--marketplace propietario/repo», hace las dos cosas en uno: añadir el catálogo e instalar.',
        '<strong>Activar, desactivar y quitar.</strong> En la pestaña Installed: Espacio activa o desactiva el plugin seleccionado, y su menú ofrece «Disable plugin», «Update now» y «Uninstall». Desde la terminal: <strong>claude plugin disable</strong>, <strong>claude plugin enable</strong> y <strong>claude plugin uninstall</strong> con <strong>nombre@catálogo</strong>. Desactivar deja el plugin instalado pero apagado: es el primer paso si algo se comporta raro.',
      ],
      dilo: {
        termino: 'Alcance de instalación', en: 'install scope',
        define: 'Dónde queda activado un plugin: para ti en todos tus proyectos (usuario), para todo el equipo del repositorio (proyecto) o solo para ti en ese repositorio (local).',
        equipo: 'Si es para todos, lo instalamos en alcance de proyecto; si solo lo estoy probando yo, en local o en usuario.',
        tecnico: 'El alcance decide en qué archivo de ajustes se escribe enabledPlugins: ~/.claude/settings.json (usuario), .claude/settings.json (proyecto, versionado) o .claude/settings.local.json (local, no versionado).',
        direccion: 'Podemos activar una herramienta para todo un equipo con una línea versionada, y retirarla igual de rápido.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Instalar un plugin de un catálogo que aún no tienes: ordena los pasos.',
          pasos: [
            'Añadir el catálogo con /plugin marketplace add propietario/repo',
            'Abrir /plugin y revisar «Will install» del plugin elegido',
            'Instalarlo con /plugin install nombre@catálogo y elegir el alcance',
            'Comprobar que sale como /nombre:skill al escribir «/», o en la pestaña Installed',
          ] },
        { tipo: 'detectar', p: 'Tu compañera te dice: «Pega esto y listo». ¿Qué línea del mensaje es la que debes cuestionar?',
          lineas: ['Es un plugin de informes para People Analytics.', 'Añade el catálogo con /plugin marketplace add un-desconocido/informes.', 'Instálalo con /plugin install informes@informes y ya está.', 'Luego escribe /informes:mensual en la sesión.'],
          fallo: 1, porque: 'Añade un catálogo de alguien que no conoces, y de ahí vendrá todo lo que instales. Un plugin puede ejecutar código con tus permisos.', arreglo: 'Pedir a Claude que revise antes el repositorio y quién lo publica, y leer qué hooks y servidores trae.' },
      ],
      llevate: '/plugin abre el panel; /plugin install nombre@catálogo instala; /plugin marketplace add propietario/repo añade un catálogo; con /plugin install propietario/repo se instala directo, sin confirmación. Pídele a Claude que lo revise y te dé el comando; lo escribes tú.',
    },

    {
      id: 's3', corto: 'Equipo', minutos: 10,
      recuerda: { h: 'imponer',
        p: 'Quieres que todo el equipo tenga el mismo plugin activado y que nadie instale catálogos raros. Según 05.2, ¿basta con pedirlo en el CLAUDE.md?',
        r: 'No: lo que no puede fallar se impone con ajustes del sistema, no con una instrucción que el modelo o las personas pueden pasar por alto.' },
      titulo: 'Plugins para un equipo, y qué cambia en Claude.ai',
      pregunta: '¿Cómo se reparte un plugin a un equipo y en qué se diferencia de Claude.ai?',
      problema: 'Ya sabes instalar un plugin tú. El responsable del área quiere que los seis analistas tengan el mismo plugin y que no se instalen catálogos que nadie ha revisado.',
      idea: [
        'Para un equipo hay <strong>tres niveles</strong>. <strong>Proyecto</strong>: en el archivo <strong>.claude/settings.json</strong> del repositorio se escribe qué catálogo y qué plugins se activan (<strong>extraKnownMarketplaces</strong> y <strong>enabledPlugins</strong>), y ese archivo se versiona con git. Ojo: esa línea <strong>activa</strong> el plugin pero <strong>no lo descarga</strong>: cada persona ejecuta una vez <strong>claude plugin install nombre@catálogo --scope project</strong> en su copia del repositorio. <strong>Organización</strong>: TI puede imponer lo mismo en cada ordenador con los <strong>ajustes gestionados</strong>: instalar plugins obligatorios, permitir solo ciertos catálogos (<strong>strictKnownMarketplaces</strong>), bloquear otros (<strong>blockedMarketplaces</strong>) y desactivar la carga de plugins sueltos desde una carpeta (<strong>disableSideloadFlags</strong>). Esos ajustes los pone TI, no tú; tu papel es proponerlos.',
        'Y no confundas dos mundos. Los plugins de <strong>Claude.ai</strong> (el menú <strong>Customize &gt; Plugins</strong> en la web o la app de escritorio) usan el mismo formato de carpeta, pero se añaden desde esa página: <strong>Add &gt; Add marketplace</strong> (con un repositorio de GitHub o su atajo propietario/repo) o <strong>Add &gt; Upload plugin</strong> (subes la carpeta en un .zip). En el <strong>chat</strong> funcionan las skills, los comandos y los conectores; <strong>los agentes y los hooks se ignoran</strong> (los usan Cowork y Claude Code). Un plugin que añades en Claude.ai baja solo a Claude Code cuando abres sesión con la misma cuenta; al revés, no: lo que instalas con /plugin se queda en tu ordenador.',
      ],
      visual: { tipo: 'tabla', titulo: 'Claude Code frente a Claude.ai', ancho: 720, cab: ['', 'Claude Code', 'Claude.ai (chat)'], filas: [
        ['Dónde se instala', '/plugin o claude plugin install', 'Customize > Plugins > Add'],
        ['Qué carga', 'Skills, agentes, hooks, servidores MCP', 'Skills, comandos y conectores (agentes y hooks, no)'],
        ['Cómo llega al equipo', 'settings.json del proyecto o ajustes gestionados de TI', 'Un propietario de Team o Enterprise controla las fuentes'],
        ['Revisión de Anthropic', 'Solo catálogos oficiales y de comunidad lo son por nombre', 'Solo los plugins del directorio; no los de URL o subida propia'],
      ] },
      porDentro: [
        'Una consecuencia de arquitecto: <strong>el catálogo es el punto de control</strong>. Si el equipo solo puede instalar de un catálogo propio (un repositorio privado revisado por People Analytics), tienes un único sitio donde revisar, versionar y retirar. Por defecto, la autoactualización solo viene activada en los catálogos oficiales; en los de terceros viene desactivada, lo que juega a tu favor: nada cambia sin que lo decidas.',
        'En una empresa con Claude Enterprise, antes de proponer nada confirma con TI qué superficies están aprobadas y si los plugins sincronizados desde Claude.ai están permitidos: el ajuste <strong>syncClaudeAiPlugins</strong> lo puede apagar. Los nombres y el reparto por planes cambian: contrasta con la documentación y apunta la fecha.',
      ],
      dilo: {
        termino: 'Catálogo corporativo de plugins', en: 'private / internal marketplace',
        define: 'Repositorio propio de la organización con su marketplace.json, que lista los plugins aprobados; es el único sitio desde el que se permite instalar.',
        equipo: 'Solo instalamos plugins de nuestro catálogo: ahí los hemos revisado y todos tienen la misma versión.',
        tecnico: 'Marketplace en un repositorio privado, listado en extraKnownMarketplaces y restringido con strictKnownMarketplaces; plugins fijados a versión o commit.',
        direccion: 'Un único punto de control para qué herramientas de IA usa el equipo, con revisión previa y trazabilidad de versiones.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Has escrito en el .claude/settings.json del repositorio que el plugin está activado. Un compañero clona el repositorio y no ve el plugin. ¿Por qué?',
          o: [
            ['Porque esa línea activa el plugin pero no lo descarga: él debe instalarlo con claude plugin install ... --scope project', true, 'Activar y descargar son dos cosas distintas en alcance de proyecto.'],
            ['Porque los plugins solo funcionan en el ordenador donde se escribieron', false, 'Funcionan en cualquier ordenador donde estén instalados.'],
            ['Porque ha de pagar una licencia por plugin', false, 'No hay una licencia por plugin en la documentación.'],
          ] },
      ],
      llevate: 'Equipo: extraKnownMarketplaces y enabledPlugins en .claude/settings.json (cada persona instala con --scope project). Organización: ajustes gestionados de TI. Claude.ai usa otro menú (Customize > Plugins) y en el chat ignora agentes y hooks.',
    },

    {
      id: 's4', corto: 'Revisar y crear', minutos: 12,
      titulo: 'Revisar antes de instalar y crear el plugin de tu equipo',
      pregunta: '¿Qué se revisa en un plugin y cómo conviertes tus skills en uno compartido?',
      problema: 'Te toca decidir sobre el plugin que mandó tu compañera y, a la vez, convertir las tres skills del equipo en un plugin propio que todos puedan instalar.',
      idea: [
        'Un plugin se parece más a <strong>instalar un programa</strong> que a descargar un documento. La documentación oficial lo dice claro: un plugin puede <strong>ejecutar código arbitrario en tu ordenador con tus privilegios</strong>. Los <strong>hooks</strong> son comandos de shell; los <strong>servidores MCP</strong> locales son procesos que Claude Code arranca; la carpeta <strong>bin/</strong> añade ejecutables al PATH de Claude. Y las reglas de permisos y el sandbox cubren lo que Claude hace con sus herramientas, <strong>no</strong> lo que un hook o un servidor ejecutan por su cuenta. Las skills, comandos y agentes, en cambio, entran como <strong>instrucciones</strong>: pueden influir en qué hace Claude con las herramientas que ya tiene (lo que no has escrito tú es dato, no órdenes: revísalas igual).',
        'La revisión tiene cuatro pasos: <strong>1)</strong> quién publica el catálogo (<strong>claude plugin marketplace list</strong> te enseña de dónde vino cada uno); <strong>2)</strong> el panel de detalles, con «Will install»; <strong>3)</strong> leer los archivos que mandan: <strong>hooks/hooks.json</strong>, <strong>.mcp.json</strong> y todo lo que hay en <strong>bin/</strong>; <strong>4)</strong> con el repositorio descargado, <strong>claude --plugin-dir carpeta plugin details nombre</strong> te lista componentes y eventos de hooks sin abrir sesión. Y mira la versión: una actualización automática puede cambiar lo que revisaste. Si no te fías, <strong>claude plugin uninstall</strong> y, si tampoco te fías del catálogo, retíralo.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Qué puede hacer cada pieza', items: [
        ['Skills, comandos y agentes', 'Entran como instrucciones: influyen en lo que hace Claude. Léelos como leerías un procedimiento.'],
        ['Hooks', 'Comandos de shell que se ejecutan solos en eventos. Con tus permisos y fuera del sandbox: lo más delicado.'],
        ['Servidores MCP', 'Procesos o conexiones a servicios externos: ¿a qué URL, con qué datos?'],
        ['Carpeta bin/', 'Ejecutables que Claude puede llamar: abre cada uno.'],
      ] },
      porDentro: [
        'Para <strong>crear el tuyo</strong> no hace falta nada raro. La estructura mínima: una carpeta con <strong>.claude-plugin/plugin.json</strong> (el manifiesto: <strong>name</strong> es obligatorio; además <strong>description</strong>, <strong>version</strong> y <strong>author</strong>) y, al lado, <strong>skills/nombre/SKILL.md</strong> para cada skill; <strong>agents/</strong>, <strong>hooks/hooks.json</strong> y <strong>.mcp.json</strong> si los hay. Aviso clásico: dentro de .claude-plugin/ va <em>solo</em> plugin.json; si pones skills allí, no cargan. Si ya tienes skills en <strong>.claude/skills/</strong>, se copian a la carpeta del plugin (los hooks de settings pasan a hooks.json) y, ojo, mientras estén los dos sitios, hooks duplicados se ejecutan dos veces: borra los originales cuando compruebes que funciona.',
        'Se prueba <strong>sin instalar</strong>: <strong>claude plugin validate ./mi-plugin</strong> revisa manifiesto y skills, y <strong>claude --plugin-dir ./mi-plugin</strong> arranca una sesión con el plugin cargado solo esa vez (con /reload-plugins tras cada cambio). Las skills salen con el nombre delante: <strong>/people-analytics:informe-mensual</strong>. Para repartirlo: un repositorio con <strong>.claude-plugin/marketplace.json</strong> (name, owner y la lista de plugins con su source), validado con claude plugin validate, y a tu equipo le basta con <strong>/plugin marketplace add tu-org/tu-catalogo</strong>.',
      ],
      recorrido: {
        titulo: 'De tres skills sueltas al plugin del equipo',
        situacion: 'Equipo de People Analytics ficticio con Claude Code. Tres skills (informe mensual, revisión de fórmulas de Power BI, anonimizar exportaciones) en la carpeta personal de cada analista. Datos de ejemplo, ninguna persona real.',
        pasos: [
          ['Tú', 'Pides a Claude Code que revise el plugin de tu compañera antes de decidir',
            'Revisa este repositorio de GitHub: https://github.com/ejemplo-org/plugin-informes\n\nQuiero saber, ANTES de instalar nada:\n1. Qué componentes trae: skills, agentes, hooks, servidores MCP y archivos en bin/.\n2. Qué ejecuta cada hook y cada servidor MCP (comando o URL) y a qué datos o carpetas puede llegar.\n3. Si algún componente envía datos fuera del ordenador o descarga y ejecuta algo de internet.\n4. Quién lo publica, cuándo fue el último cambio y si hay versiones o etiquetas.\n5. Si lo ves seguro, el comando exacto de instalación y qué alcance recomiendas.\n\nLímites: solo lectura. No instales ni ejecutes nada. Si algo no lo puedes comprobar, dilo en vez de suponerlo. Responde con una tabla (componente, qué hace, riesgo) y una recomendación final.',
            'Prompt de revisión previa: pide lo que se ejecuta, no solo lo que se ve, con solo lectura y con «dilo si no puedes comprobarlo».'],
          ['Claude', 'Informe (ejemplo ficticio)',
            'Componentes: 2 skills (informe mensual y gráficos), 1 hook PostToolUse que ejecuta «python scripts/formatear.py» tras cada edición, 0 servidores MCP, sin carpeta bin/.\nRiesgo del hook: el script lee el archivo editado y escribe un resumen en logs/; no he visto conexiones de red. No he podido comprobar scripts/formatear.py línea a línea porque importa una librería externa no incluida.\nPublicador: cuenta personal, 14 commits, última actualización hace 3 meses, sin etiquetas de versión.\nRecomendación: revisar el script y la librería antes; si ok, instalar en alcance de usuario con: /plugin install ejemplo-org/plugin-informes (y fijarlo a una versión si el catálogo la ofrece).',
            'Un informe útil separa lo comprobado de lo no comprobado. Aquí lo no comprobado (la librería externa) es justo lo que decide.'],
          ['Tú', 'Decides y lo anotas',
            'Decisión: no instalar el plugin de fuera. Se aprovecha la idea y se construye el nuestro. Motivo: hook con dependencia sin revisar y sin versiones.\nRegistro: fecha, enlace, revisión hecha, motivo.',
            'Decir que no, con el motivo escrito, también es un resultado profesional.'],
          ['Tú', 'Pides a Claude Code que empaquete vuestras tres skills como plugin',
            'Convierte las tres skills de .claude/skills/ (informe-mensual, revisar-medidas-powerbi, anonimizar-exportacion) en un plugin llamado people-analytics.\n\nEstructura pedida:\n- people-analytics/.claude-plugin/plugin.json con name, description, version 0.1.0 y author.\n- people-analytics/skills/<nombre>/SKILL.md (copia las skills tal cual).\n- SIN hooks ni servidores MCP en esta primera versión.\nDespués ejecuta «claude plugin validate ./people-analytics» y enséñame el resultado.\nNo borres las skills originales todavía. Dime qué comando uso para probarlo sin instalar.',
            'Primera versión mínima: solo skills, sin hooks ni servidores. Menos superficie de riesgo, más fácil de revisar por TI.'],
          ['Tú', 'Pruebas y repartes',
            'Prueba: claude --plugin-dir ./people-analytics → /people-analytics:informe-mensual con un archivo de ejemplo → comparar con el informe de referencia.\nSi sale igual: crear el catálogo (.claude-plugin/marketplace.json con name, owner y el plugin con source ./people-analytics), subirlo al repositorio privado del equipo y avisar:\n/plugin marketplace add tu-org/catalogo-pa\n/plugin install people-analytics@catalogo-pa',
            'Se prueba con un caso de respuesta conocida (hábito de 03.2) y solo entonces se reparte.'],
          ['Persona', 'Gobierno',
            'Responsable del plugin: People Analytics. Cambios: por petición de cambios revisada. Versión nueva = pruebas repetidas. Propuesta a TI: permitir solo el catálogo corporativo.',
            null],
        ],
        clave: 'revisar antes de instalar lo que se ejecuta, decidir y dejarlo por escrito, empaquetar tus skills en una primera versión mínima, probar sin instalar con --plugin-dir y repartir desde un catálogo propio.',
      },
      dilo: {
        termino: 'Revisión previa de un plugin', en: 'plugin vetting',
        define: 'Comprobar, antes de instalarlo, qué componentes trae, qué ejecuta con tus permisos, quién lo publica y cómo se actualiza.',
        equipo: 'Antes de instalar un plugin miramos qué hooks y servidores trae, quién lo hace y qué versión es. Si no podemos verlo, no entra.',
        tecnico: 'Inspección de hooks/hooks.json, .mcp.json y bin/, de la procedencia del marketplace y de la política de actualización; ejecución con claude plugin details; instalación fijada a versión.',
        direccion: 'Tratamos un plugin como software de terceros: se revisa y se aprueba antes de que entre, igual que cualquier otra herramienta.',
      },
      comprueba: [
        { tipo: 'auditar', p: 'Política de plugins de un equipo de Finanzas. Hay cuatro fallos.',
          lineas: [
            'Cada analista puede añadir cualquier catálogo de GitHub que le recomienden.',
            'Se instalan plugins con /plugin install propietario/repo, sin leer antes hooks ni servidores MCP.',
            'Los plugins del equipo salen de un catálogo propio, revisado por una persona.',
            'La autoactualización está activada en todos los catálogos de terceros.',
            'Todo plugin llevará una nota con quién lo aprobó y cuándo.',
          ],
          fallos: [
            [0, 'Cualquier catálogo puede traer código que se ejecuta con los permisos de la persona.', 'Solo catálogos de una lista aprobada (strictKnownMarketplaces) y solo el catálogo corporativo para los plugins del equipo.'],
            [1, '/plugin install con una dirección de git instala sin pedir confirmación: sin leer antes, no hay revisión.', 'Revisar el repositorio (o pedir a Claude un informe de solo lectura) antes de escribir el comando.'],
            [3, 'Una actualización automática puede cambiar lo que se revisó. Por defecto, la autoactualización es solo de los catálogos oficiales.', 'Mantenerla desactivada en terceros y actualizar a mano tras revisar los cambios.'],
          ] },
      ],
      llevate: 'Un plugin puede ejecutar código con tus permisos: revisa hooks, servidores MCP y bin/ antes. Para el tuyo: plugin.json + skills/, validate, --plugin-dir para probar y un catálogo propio para repartir.',
    },
  ],

  taller: {
    intro: 'Tres escenarios, una auditoría de una instalación y un prompt de revisión que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Mercados. Un analista encuentra un plugin que «descarga cotizaciones y actualiza el Excel» y quiere instalarlo en el portátil de la gestora.',
        datos: [
          ['Componentes', '1 skill, 1 servidor MCP local, 1 hook en cada edición'],
          ['Origen', 'Cuenta personal en GitHub, sin versiones'],
          ['Datos', 'Posiciones de clientes en la carpeta de trabajo'],
          ['Entorno', 'Equipo corporativo con Claude Enterprise'],
        ],
        o: [
          ['Instalarlo en alcance de usuario y probar a ver qué hace', false, 'Servidor local y hook se ejecutan con sus permisos, junto a datos de clientes, sin revisión.'],
          ['No instalarlo; pedir a TI y revisar el código con Claude en solo lectura; si se necesita, replicar la skill en un plugin propio sin servidor ni hook', true, 'Sin versiones, con ejecución local y datos sensibles cerca: se revisa o se reconstruye con menos superficie.'],
          ['Instalarlo solo si lo usan otros analistas del sector', false, 'La popularidad no revisa qué ejecuta.'],
        ],
        experto: 'No decido por lo que promete, sino por lo que ejecuta y qué tiene al lado. Con datos de clientes, mínimo componente y máximo control.' },
      { tipo: 'escenario', p: 'Escenario 2 · Educación. Una academia quiere que sus 15 docentes tengan las mismas skills de rúbricas y una guía de estilo, en Claude Code y en Claude.ai.',
        datos: [
          ['Contenido', '3 skills, sin hooks ni servidores'],
          ['Usuarios', '15 docentes, plan Team'],
          ['Superficies', 'Claude Code y chat de Claude.ai'],
          ['Riesgo', 'Bajo; sin datos de alumnos'],
        ],
        o: [
          ['Un plugin con solo skills, publicado en un catálogo propio y añadido en Customize > Plugins y con /plugin marketplace add', true, 'El mismo formato sirve en ambas superficies y no hay agentes ni hooks que se pierdan en el chat.'],
          ['Un plugin con hooks para forzar el formato', false, 'En el chat los hooks se ignoran: la regla no se cumpliría en esa superficie.'],
          ['Que cada docente pegue la guía en cada conversación', false, 'Se olvida y varía: justo lo que un plugin evita.'],
        ],
        experto: 'Elijo los componentes por lo que carga cada superficie: lo que debe valer en el chat, en skills, no en hooks.' },
      { tipo: 'escenario', p: 'Escenario 3 · RR. HH. Quieres que los seis analistas tengan el mismo plugin y que nadie pueda saltarse el catálogo.',
        datos: [
          ['Equipo', '6 personas, un repositorio compartido'],
          ['Requisito', 'Mismo plugin y solo catálogos aprobados'],
          ['Quién decide', 'TI gestiona los ajustes de los ordenadores'],
          ['Plan', 'Claude Enterprise'],
        ],
        o: [
          ['Pedirlo en el CLAUDE.md del proyecto', false, 'Una instrucción no impone nada; es el hábito de 05.2.'],
          ['Escribir enabledPlugins en .claude/settings.json (cada uno ejecuta claude plugin install --scope project) y proponer a TI strictKnownMarketplaces y disableSideloadFlags en los ajustes gestionados', true, 'Lo del repositorio activa, lo de TI impone: dos niveles para dos necesidades.'],
          ['Mandar un correo con los pasos y confiar', false, 'Sin candado, en seis meses habrá seis configuraciones.'],
        ],
        experto: 'Lo que debe cumplirse lo impone el sistema; lo que ayuda, el repositorio. Y lo pide TI, porque los ajustes gestionados son suyos.' },
      { tipo: 'auditar', p: 'Auditoría · Alguien responde a «¿es seguro instalar este plugin?» con esta revisión. Hay cuatro fallos.',
        lineas: [
          'El README tiene muchas estrellas en GitHub y buenas reseñas.',
          'Contiene una skill de informes; la he leído y es correcta.',
          'Tiene un hook, pero seguro que solo formatea archivos.',
          'No lleva servidor MCP, así que no envía datos fuera.',
          'Es de una cuenta personal; no he mirado quién es ni el historial.',
          'Conclusión: seguro.',
        ],
        fallos: [
          [0, 'La popularidad no es una revisión: no dice qué ejecuta.', 'Mirar el contenido: hooks, servidores y bin/.'],
          [2, 'Supone lo que hace el hook en vez de leerlo: un hook es un comando con tus permisos.', 'Abrir hooks/hooks.json y el script que llama, o pedir a Claude un informe de solo lectura.'],
          [3, 'Sin servidor MCP, un hook o un script de bin/ también pueden enviar datos o descargar código.', 'Revisar red y descargas en todos los scripts.'],
          [4, 'Sin conocer al publicador ni la historia del repositorio, no hay base para confiar.', 'Mirar quién publica, últimos cambios y versiones.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora este mensaje a Claude Code para revisar un plugin antes de instalarlo.',
        original: 'Mira este plugin y dime si va bien: https://github.com/ejemplo/plugin',
        modelo: 'Revisa este repositorio de GitHub: https://github.com/ejemplo/plugin\nQuiero saber, antes de instalar nada:\n1. Qué componentes trae (skills, agentes, hooks, servidores MCP, bin/).\n2. Qué ejecuta cada hook y cada servidor, y a qué datos puede llegar.\n3. Si envía datos fuera o descarga y ejecuta algo.\n4. Quién lo publica, último cambio y versiones.\n5. Si lo ves seguro, el comando exacto y el alcance recomendado.\nSolo lectura: no instales ni ejecutes nada. Si algo no lo puedes comprobar, dilo. Responde con una tabla y una recomendación.',
        mira: [
          'Qué se quiere saber, enumerado.',
          'Qué ejecuta (hooks, servidores) y adónde llegan los datos.',
          'Límite: solo lectura, no instalar.',
          'Cómo debe responder: tabla, recomendación y lo no comprobado.',
        ] },
    ],
  },

  practica: [
    ['Explora el catálogo oficial (sin riesgo)', 'Abre /plugin, entra en Discover y lee los detalles («Will install») de dos plugins sin instalarlos. Anota qué componentes trae cada uno.', 10],
    ['Pide una revisión de un repositorio', 'Con un enlace de GitHub que te interese, usa el prompt de revisión previa de la lección y compara lo que dice Claude con lo que ves tú en hooks/ y .mcp.json.', 20],
    ['Opcional: empaqueta una skill tuya', 'Crea un plugin con una skill, valídalo con claude plugin validate y pruébalo con claude --plugin-dir.', 25],
  ],
  entregable: {
    titulo: 'Un plugin del equipo y su política de instalación',
    enunciado: 'Elige tres skills de tu equipo (de cualquiera de tus ámbitos) y diseña el plugin que las empaqueta, con su catálogo y una política de una página: quién lo instala, de qué catálogos, qué se revisa antes y cómo se actualiza.',
    entrega: [
      'La estructura de carpetas del plugin y su plugin.json.',
      'El marketplace.json del catálogo del equipo.',
      'El prompt de revisión previa que usarías con un plugin de terceros.',
      'La política de una página (quién instala, catálogos permitidos, revisión, actualizaciones y qué pides a TI).',
    ],
    rubrica: [
      ['Estructura', 'Sin manifiesto o con skills dentro de .claude-plugin/.', 'plugin.json con name y description, skills/ en la raíz y catálogo con name, owner y plugins.', 'Y versión inicial mínima (sin hooks ni servidores), validada con claude plugin validate y probada con --plugin-dir.'],
      ['Revisión', '«Parece seguro».', 'Mira hooks, .mcp.json y bin/, publicador y versión.', 'Y prompt de solo lectura que separa lo comprobado de lo no comprobado.'],
      ['Reparto', 'Cada uno lo instala como quiera.', 'Catálogo propio y enabledPlugins en el repositorio con instalación por --scope project.', 'Y propuesta a TI de strictKnownMarketplaces y disableSideloadFlags.'],
      ['Gobierno', 'Sin política.', 'Quién aprueba, versiones y actualizaciones.', 'Y registro de cada plugin aprobado con fecha y motivo, y pruebas repetidas en cada versión.'],
    ],
    revisar: 'Actúa como responsable de seguridad de la información que revisa la propuesta de un equipo para distribuir plugins de Claude Code. Evalúala con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<propuesta>\n[pega aquí la estructura del plugin, el marketplace.json, el prompt de revisión y la política]\n</propuesta>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿la aprobarías? ¿Con qué condición?\nNo rediseñes la propuesta: señala.',
  },

  errores: [
    ['Instalar el comando de un README o de un mensaje sin mirar qué trae.', 'Revisar hooks, servidores MCP y bin/ (o pedir a Claude un informe de solo lectura) y decidir tú.'],
    ['Añadir un catálogo de alguien que no conoces «porque lo recomendaron».', 'Solo catálogos oficiales o aprobados; el del equipo, propio y revisado.'],
    ['Creer que enabledPlugins en settings.json instala el plugin a todo el equipo.', 'Activa pero no descarga: cada persona instala con --scope project; TI impone con ajustes gestionados.'],
    ['Dejar la autoactualización de catálogos de terceros sin criterio.', 'Mantenerla desactivada y actualizar a mano tras revisar los cambios.'],
  ],
  clave: {
    frases: [
      { cuando: 'Te mandan un enlace de GitHub de un plugin', frase: 'Revisa este repositorio y dime qué ejecuta, quién lo publica y el comando exacto; no instales nada.', evita: 'Pegar el comando del README sin mirar.' },
      { cuando: 'Vas a instalar desde un catálogo nuevo', frase: 'Primero añado el catálogo, luego instalo nombre@catálogo y miro «Will install».', evita: 'Instalar directamente con una dirección de git sin leer.' },
      { cuando: 'Quieres que todo el equipo use un plugin', frase: 'enabledPlugins en el repositorio y, para imponerlo, ajustes gestionados de TI.', evita: 'Pedirlo en el CLAUDE.md.' },
      { cuando: 'Algo se comporta raro tras instalar', frase: 'Desactívalo primero y luego investiga: claude plugin disable.', evita: 'Seguir trabajando con el plugin activo.' },
    ],
    ejemplos: [
      ['«Instala este plugin que me ha pasado un compañero».', '«Revisa este repositorio: componentes, hooks, servidores, publicador; solo lectura; dime el comando y no instales nada».', 'primero se mira lo que se ejecuta, después se decide.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: '¿Qué componentes de un plugin se ejecutan con tus permisos fuera del control de las reglas de permisos de Claude?',
        o: [['Las skills y los agentes', false, 'Entran como instrucciones: influyen, pero Claude las usa con sus herramientas y permisos.'], ['Los hooks y los servidores MCP locales', true, 'Son comandos y procesos que corren por su cuenta.'], ['Ninguno: todo pasa por permisos', false, 'Hooks y servidores quedan fuera de las reglas de permisos y del sandbox.']] },
      { tipo: 'detectar', p: '¿Qué línea es el riesgo al instalar un plugin?',
        lineas: ['Leo el panel «Will install» del plugin.', 'Pido a Claude un informe de solo lectura del repositorio.', 'Escribo /plugin install propietario/repo sin haber leído el código.', 'Fijo la instalación a una versión.'],
        fallo: 2, porque: 'Con una dirección de git, el plugin se instala directamente sin paso de confirmación.', arreglo: 'Revisar el repositorio antes y solo entonces escribir el comando.' },
    ],
  },
  chuleta: {
    titulo: 'Plugins y marketplaces',
    puntos: [
      '/plugin abre el panel; /plugin install nombre@catálogo instala; /plugin marketplace add propietario/repo añade un catálogo; claude plugin list lo comprueba.',
      'Un plugin ejecuta código con tus permisos (hooks, servidores, bin/): revisa antes y pide a Claude un informe de solo lectura.',
      'Propio: plugin.json + skills/, claude plugin validate, --plugin-dir para probar y catálogo propio para repartir.',
    ],
    plantilla: 'Revisión previa de un plugin (solo lectura)',
  },
  entrevista: [
    ['¿Qué es un plugin de Claude Code y en qué se diferencia de una skill?',
     'Un plugin es un paquete que se instala como una unidad y puede llevar skills, agentes, hooks y servidores MCP, con un manifiesto y un catálogo que lo distribuye y actualiza. Una skill es una pieza que también funciona suelta. El plugin aporta empaquetar varias, instalarlas con un comando y recibir actualizaciones: sirve para compartir con un equipo, no para uso personal con una sola skill.',
     'Que sepas distinguir el paquete de sus componentes y cuándo compensa.'],
    ['Un compañero te pasa un enlace de GitHub de un plugin. ¿Cómo procedes?',
     'No lo instalo a ciegas. Pido a Claude un informe de solo lectura: qué componentes trae, qué ejecutan los hooks y servidores, si envía datos fuera, quién lo publica y qué versiones tiene. Leo yo mismo los archivos que mandan: hooks/hooks.json, .mcp.json y bin/. Con una dirección de git, la instalación es directa y sin confirmación, así que primero reviso. Si lo apruebo, lo instalo con el alcance mínimo y lo registro con fecha y motivo.',
     'Seguridad práctica en software de terceros con ejecución local.'],
    ['¿Cómo repartirías plugins a un equipo de seis personas en una empresa con Claude Enterprise?',
     'Un catálogo propio en un repositorio privado, con los plugins fijados a versión y revisados. En el .claude/settings.json del proyecto, extraKnownMarketplaces y enabledPlugins; cada persona instala con --scope project porque eso solo activa. A TI le propongo, en los ajustes gestionados, strictKnownMarketplaces para permitir solo ese catálogo y disableSideloadFlags para evitar cargas sueltas. Y pruebas repetidas en cada versión.',
     'Gobierno por capas: lo que ayuda en el repositorio, lo que se impone con los ajustes de TI.'],
    ['¿Por qué un plugin con hooks no es adecuado para forzar una regla en Claude.ai?',
     'Porque en el chat de Claude.ai los agentes y los hooks de un plugin se omiten; se cargan skills, comandos y conectores. Las reglas que deban cumplirse en el chat hay que llevarlas a skills o a instrucciones del proyecto; los hooks sirven en Claude Code y Cowork.',
     'Conocer qué carga cada superficie y no suponer que es igual en todas.'],
  ],
  esencial: {
    resumen: [
      'Un plugin es un paquete (skills, agentes, hooks, servidores MCP) que se instala como una unidad; un marketplace es el catálogo, a menudo un repositorio de GitHub.',
      'Instalar: /plugin (panel), /plugin install nombre@catálogo, /plugin marketplace add propietario/repo; con una dirección de git se instala directo y sin confirmación.',
      'Pide a Claude un informe de solo lectura del repositorio y que te dé el comando; lo escribes tú.',
      'Un plugin puede ejecutar código con tus permisos: revisa hooks, .mcp.json y bin/, el publicador y la versión.',
      'Equipo: enabledPlugins en el repositorio (cada uno instala con --scope project) y ajustes gestionados de TI. Claude.ai: Customize > Plugins, sin hooks ni agentes en el chat.',
    ],
    tabla: { titulo: 'Qué hacer según la situación', cab: ['Si…', 'Haz', 'Ojo con'], filas: [
      ['Quieres explorar plugins', '/plugin → Discover → detalles', 'Mira «Will install» antes de elegir alcance'],
      ['Conoces el plugin y su catálogo', '/plugin install nombre@catálogo', 'Catálogos de terceros: revisa antes'],
      ['Te pasan un enlace de GitHub', 'Informe de solo lectura de Claude y luego decides', 'La instalación directa no pide confirmación'],
      ['Algo va raro', 'claude plugin disable, luego investiga', 'Reinicia o /reload-plugins para aplicar'],
      ['Todo el equipo debe usarlo', 'Catálogo propio, enabledPlugins y propuesta a TI', 'Activar no es descargar'],
      ['Quieres uno propio', 'plugin.json + skills/, validate y --plugin-dir', 'Solo plugin.json dentro de .claude-plugin/'],
    ] },
    plantillas: [
      { tipo: 'Prompt', donde: 'agente', nombre: 'Revisión previa de un plugin (solo lectura)', uso: 'Para pedir a Claude Code un informe de un repositorio antes de instalar un plugin.',
        texto: 'Revisa este repositorio de GitHub: [enlace]\n\nQuiero saber, ANTES de instalar nada:\n1. Qué componentes trae: skills, agentes, hooks, servidores MCP y archivos en bin/.\n2. Qué ejecuta cada hook y cada servidor MCP (comando o URL) y a qué datos o carpetas puede llegar.\n3. Si algún componente envía datos fuera del ordenador o descarga y ejecuta algo de internet.\n4. Quién lo publica, cuándo fue el último cambio y si hay versiones o etiquetas.\n5. Si lo ves seguro, el comando exacto de instalación y qué alcance recomiendas (usuario, proyecto o local).\n\nLímites: solo lectura. No instales ni ejecutes nada. Si algo no lo puedes comprobar, dilo en vez de suponerlo.\nFormato: una tabla (componente, qué hace, riesgo) y una recomendación final.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Estructura mínima de un plugin y su catálogo', uso: 'Para empaquetar las skills del equipo y repartirlas.',
        texto: 'mi-plugin/\n  .claude-plugin/plugin.json      {"name": "mi-plugin", "description": "[para qué]", "version": "0.1.0", "author": {"name": "[equipo]"}}\n  skills/[nombre-skill]/SKILL.md\n\ncatalogo/\n  .claude-plugin/marketplace.json  {"name": "[catalogo]", "owner": {"name": "[equipo]"}, "plugins": [{"name": "mi-plugin", "source": "./plugins/mi-plugin", "description": "[...]"}]}\n  plugins/mi-plugin/ (copia del plugin)\n\nComprobar: claude plugin validate ./catalogo\nProbar sin instalar: claude --plugin-dir ./mi-plugin\nRepartir: /plugin marketplace add [org]/[catalogo]  y  /plugin install mi-plugin@[catalogo]' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Política de plugins de un equipo', uso: 'Para proponer a seguridad y a TI cómo se instalan plugins.',
        texto: 'Alcance: plugins de Claude Code del equipo [nombre]\nCatálogos permitidos: [catálogo corporativo y oficial] · el resto, bloqueado (propuesta a TI: strictKnownMarketplaces)\nRevisión previa: hooks, .mcp.json y bin/ + publicador + versión · informe de solo lectura de Claude, y firma de [persona]\nInstalación: alcance de proyecto · enabledPlugins en .claude/settings.json · cada persona instala con --scope project\nActualizaciones: manuales, tras revisar el cambio; pruebas repetidas en cada versión\nRegistro: plugin, versión, fecha, quién lo aprobó y motivo\nSi algo va raro: claude plugin disable y avisar a [responsable]\nRevisión de la política: [frecuencia] y ante cambios de la plataforma\nFuentes consultadas: [documentación de plugins, con fecha]' },
    ],
  },
  repaso: [
    ['¿Qué es un plugin y qué puede contener?', 'Un paquete que se instala como una unidad y puede contener skills, agentes, hooks y servidores MCP (con un manifiesto plugin.json).'],
    ['¿Qué es un marketplace y cómo se instala un plugin de él?', 'Un catálogo de plugins, normalmente un repositorio con marketplace.json. Se añade con /plugin marketplace add y se instala con /plugin install nombre@catálogo.'],
    ['¿Qué ocurre al escribir /plugin install con una dirección de GitHub?', 'Se instala directamente, sin paso de confirmación; por eso se revisa el código antes.'],
    ['¿Por qué es delicado un plugin con hooks?', 'Los hooks son comandos que se ejecutan solos con tus permisos y fuera del sandbox y de las reglas de permisos de Claude.'],
    ['¿Qué cargan los plugins en el chat de Claude.ai?', 'Skills, comandos y conectores; los agentes y los hooks no se cargan en el chat.'],
  ],
  masAlla: [
    ['Probar un plugin sin instalarlo', 'claude --plugin-dir ./carpeta carga un plugin solo para esa sesión; con /reload-plugins se aplican los cambios. Es la forma de probar el tuyo.'],
    ['Plugins con dependencias y versiones', 'Un plugin puede declarar otros plugins de los que depende y fijarse a una versión o commit. Si fijas versión, las actualizaciones dejan de ser sorpresa.'],
    ['Medir lo que cuesta', 'Un plugin activado añade contexto en cada turno; claude plugin details muestra su coste y los plugins sin uso reciente aparecen en la pestaña Installed. Desactiva lo que no uses.'],
  ],
  glosario: [
    ['Plugin', 'Paquete que añade a Claude Code skills, agentes, hooks y servidores MCP como una unidad.'],
    ['Marketplace', 'Catálogo de plugins, normalmente un repositorio con un archivo marketplace.json.'],
    ['Manifiesto', 'Archivo .claude-plugin/plugin.json que da nombre y datos al plugin.'],
    ['Alcance de instalación', 'Dónde queda activado: usuario, proyecto o local.'],
    ['Hook', 'Comando que Claude Code ejecuta solo en un momento concreto, con tus permisos.'],
    ['Ajustes gestionados', 'Configuración que impone TI en los ordenadores y que el usuario no puede saltarse.'],
  ],
  fuentes: [
    ['Claude Code · Plugins (visión general)', 'https://code.claude.com/docs/en/plugins'],
    ['Claude Code · Discover and install plugins', 'https://code.claude.com/docs/en/discover-plugins'],
    ['Claude Code · Install and manage plugins', 'https://code.claude.com/docs/en/plugins/install'],
    ['Claude Code · Create plugins', 'https://code.claude.com/docs/en/plugins/create'],
    ['Claude Code · Create and distribute a plugin marketplace', 'https://code.claude.com/docs/en/plugin-marketplaces'],
    ['Claude Code · Plugin security and trust', 'https://code.claude.com/docs/en/plugins/security'],
    ['Claude Code · Manage plugins for your organization', 'https://code.claude.com/docs/en/plugins/org'],
    ['Claude · Plugins en claude.ai y Cowork', 'https://claude.com/docs/plugins/overview'],
  ],
};
