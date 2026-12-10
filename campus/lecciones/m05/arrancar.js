// Tema 05.1 · Qué es Claude Code, instalarlo y arrancar un proyecto — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; rehecho el 2026-12-10 desde «Arrancar un proyecto», v7 de 2026-11-27).
// Módulo 05 · Claude Code y proyectos grandes. Conserva lo útil de la versión anterior (esqueleto de cuatro zonas, CLAUDE.md recortado,
// git, .gitignore y permisos mínimos) y añade, desde cero, qué es una terminal, qué es Claude Code, dónde se usa, cómo se instala en Windows y macOS,
// cómo se inicia sesión, /init y cómo pedir la aprobación a TI.
// Fuentes verificadas el 2026-12-10 (documentación oficial):
// - code.claude.com/docs/en/overview: Claude Code es una herramienta de programación agéntica que lee el código, edita archivos y ejecuta
//   comandos; se usa en terminal (CLI), extensión de VS Code, plugin de JetBrains, app de escritorio (pestaña Code) y web (claude.ai/code);
//   todas conectan con el mismo motor, así que CLAUDE.md, ajustes y servidores MCP valen en todas.
// - code.claude.com/docs/en/quickstart y setup: instalación nativa recomendada. macOS/Linux/WSL: curl -fsSL https://claude.ai/install.sh | bash;
//   Windows PowerShell: irm https://claude.ai/install.ps1 | iex; Windows CMD: curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd;
//   alternativas: Homebrew (brew install --cask claude-code) y WinGet (winget install Anthropic.ClaudeCode; no se actualizan solos). El instalador
//   no muestra progreso; después se abre una terminal nueva y se comprueba con claude --version; claude doctor da un diagnóstico de solo lectura.
//   Requisitos: macOS 13+, Windows 10 1809+, 4 GB de RAM, internet. En Windows nativo, Git for Windows es opcional pero recomendado (da el Bash tool;
//   sin él se usa PowerShell). Las instalaciones nativas se actualizan solas. Requiere cuenta Pro, Max, Ultra, Team, Enterprise o Console (el plan gratis
//   de claude.ai no incluye Claude Code) o un proveedor en la nube compatible. Primer uso: cd a la carpeta y escribir claude; abre el navegador para
//   iniciar sesión; /login cambia de cuenta; /help, /clear y /exit; Esc interrumpe; Shift+Tab cambia el modo de permisos.
// - code.claude.com/docs/en/terminal-guide: abrir PowerShell con Win + X (o Terminal); en macOS, Cmd + Espacio y escribir Terminal; el prompt
//   «PS C:\Users\...>» indica PowerShell y «C:\Users\...>» indica CMD; en la terminal no se hace clic, se usan las flechas.
// - code.claude.com/docs/en/memory: /init genera un CLAUDE.md inicial analizando el proyecto (si ya existe, sugiere mejoras en lugar de
//   sobrescribirlo); objetivo de menos de 200 líneas por archivo; ubicaciones ~/.claude/CLAUDE.md (usuario), ./CLAUDE.md (proyecto) y
//   ./CLAUDE.local.md (personal; se añade al .gitignore); /memory lista los archivos de memoria; cada sesión empieza con un contexto nuevo.
// - code.claude.com/docs/en/security: arquitectura basada en permisos; en modo manual pide permiso para editar o ejecutar y trae una lista de comandos de solo lectura;
//   límite de la carpeta de trabajo; diálogo de confianza al abrir una carpeta nueva; el límite de carpeta es un aviso, no un cerrojo (un comando aprobado puede
//   escribir donde tu usuario pueda); sandbox opcional; el usuario es responsable de revisar lo que aprueba; ajustes gestionados para organizaciones.
// - code.claude.com/docs/en/data-usage: Team, Enterprise y API (términos comerciales): Anthropic no entrena modelos con el código ni los prompts enviados a
//   Claude Code salvo que el cliente lo decida; retención estándar de 30 días; retención cero solo para cuentas cualificadas de Enterprise, por organización;
//   los prompts y las salidas viajan cifrados (TLS); las transcripciones de sesión se guardan en local en ~/.claude/projects/ (30 días por defecto).
// - code.claude.com/docs/en/desktop-quickstart: la app de escritorio (Windows y macOS) incluye Claude Code en la pestaña Code, sin terminal; requiere plan de pago.
// - code.claude.com/docs/en/best-practices (verificada el 2026-11-27): recortar el CLAUDE.md; una regla Read(./.env) no frena un script que abre el archivo.
// No afirmado por no poder confirmarlo: con qué modo de permisos arranca tu instalación concreta (la documentación indica que depende de la versión,
// la superficie y los ajustes: se mira con Shift+Tab y se verá en 05.4) ni los límites de uso de tu plan de empresa.
window.LECCIONES_V5['05-01'] = {
  id: '05-01', modulo: '05', orden: 1, formato: 7,
  titulo: 'Qué es Claude Code, instalarlo y arrancar un proyecto',
  subtitulo: 'Qué es una terminal, qué es un agente que trabaja en tu ordenador, cómo se instala en Windows y macOS y cómo se arranca un proyecto con carpetas, CLAUDE.md, git y permisos',
  minutos: 44, minPractica: 45, dominios: ['D2'],
  aprender: [
    ['Entender qué es Claude Code y una terminal', 'Un agente que trabaja en una carpeta de tu ordenador, y la pantalla de texto desde la que se le lanza. Sin nada por sabido.'],
    ['Instalarlo y hacer tu primera sesión', 'Instalación en Windows y macOS, inicio de sesión, abrir una carpeta, primera pregunta y /init.'],
    ['Arrancar un proyecto con cabeza y pedir permiso a TI', 'Esqueleto de carpetas, CLAUDE.md corto, git y permisos desde el día uno; cuándo Claude Code y cuándo otra cosa; y cómo se justifica ante TI.'],
  ],

  apertura: {
    encargo: [
      'Dirección quiere el informe de la <strong>encuesta de clima</strong> por áreas y centros, con comparación frente al año pasado y los comentarios abiertos resumidos. Es un trabajo de unas seis semanas. Tu responsable te dice: «<strong>usa Claude Code, que trabaja directamente sobre los archivos</strong>». Tú llevas meses con Claude en el chat, pero nunca has abierto una terminal para esto.',
      'Abres la carpeta Escritorio/encuesta-clima y encuentras <strong>14 Excel sueltos</strong> (resultados_v2.xlsx, resultados_final_BUENO.xlsx…), la exportación de plantilla del sistema de RR. HH., un script de Python que dejó una compañera y un archivo de texto con la contraseña de la herramienta de encuestas. Tienes ganas de escribir «analiza esto» y empezar. Antes de eso hay tres preguntas: qué es exactamente Claude Code, cómo se instala y qué hay que dejar preparado para no estropear nada.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Con Claude Code recién instalado, antes de pedir el primer análisis, ¿qué es lo más urgente?',
        o: [
          ['Pedirle que lea todos los Excel y decida cuál es el bueno', false, 'Elegirá uno con criterio propio, y en la siguiente sesión quizá otro. Primero hay que fijar qué es original y qué no.'],
          ['Separar los originales en una carpeta que no se toca, sacar la contraseña a un sitio protegido, guardar un primer punto de vuelta con git y abrir Claude Code solo en esa carpeta', true, 'Es lo que no tiene arreglo si sale mal: un original sobrescrito o una contraseña en el repositorio. Las sesiones 3 y 4 lo explican.'],
          ['Escribir un CLAUDE.md larguísimo que describa los 14 archivos', false, 'Describir archivos que Claude puede leer alarga el CLAUDE.md sin ayudar. Lo verás en la sesión 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Qué es', minutos: 12,
      recuerda: { h: 'donde',
        p: 'Según 01.0, cuando lo que necesitas es que se creen o cambien archivos de una carpeta, ¿a dónde va el encargo?',
        r: 'A un agente: respuesta o texto, al chat; archivos creados o cambiados, a un agente; algo que se repite solo, a un sistema. Claude Code es ese agente.' },
      titulo: 'Un agente en tu ordenador, y la terminal desde la que se le habla',
      pregunta: '¿Qué es Claude Code y qué es una terminal?',
      problema: 'Tu responsable dice «usa Claude Code» como si fuera obvio. Tú conoces Claude.ai, donde escribes en una página web. No sabes qué es una terminal, ni dónde «vive» Claude Code, ni qué cambia respecto al chat.',
      idea: [
        'Empieza por la comparación. En el <strong>chat</strong> (Claude.ai) eres como alguien que habla por teléfono con un consultor muy listo: le cuentas el problema, te contesta, y tú haces el trabajo con tus manos (copiar, pegar, probar). <strong>Claude Code</strong> es ese mismo consultor sentado <strong>en tu despacho, delante de tu carpeta de trabajo</strong>: abre los archivos, los lee, los cambia, ejecuta comprobaciones y te enseña lo que ha hecho. Es un <strong>agente</strong>, una IA que no solo responde sino que <strong>actúa</strong> con herramientas en un bucle hasta terminar una tarea (lo viste en 01.5). Y trabaja <strong>dentro de una carpeta</strong>: lo que hay ahí es su mundo.',
        'Falta explicar dónde se le habla. La <strong>terminal</strong> (o <strong>línea de comandos</strong>, <strong>CLI</strong> por <em>command-line interface</em>) es una ventana de solo texto en la que escribes órdenes y el ordenador responde también con texto, en lugar de hacer clic en iconos. En Windows suele ser <strong>PowerShell</strong>; en macOS, la app <strong>Terminal</strong>. No es más que otra forma de manejar el ordenador, como hablar en lugar de señalar. Cada orden se escribe tras el <strong>prompt</strong> (la línea que te espera, con la ruta de la carpeta donde estás) y se envía con Intro. Con <code>cd</code> (de <em>change directory</em>) cambias de carpeta, y <code>claude</code> arranca Claude Code <strong>en la carpeta donde estás</strong>. Eso es todo lo que hace falta saber hoy.',
        'Claude Code no vive solo en la terminal. Según la documentación oficial, es el mismo motor en varios sitios, llamados <strong>superficies</strong>: la <strong>terminal</strong> (la versión completa), una <strong>extensión de VS Code</strong> (un editor de código) y un plugin de JetBrains, la <strong>app de escritorio</strong> (pestaña «Code», sin terminal, solo con plan de pago) y la <strong>web</strong> (claude.ai/code, que ejecuta en la nube). Como el motor es el mismo, tu CLAUDE.md y tus ajustes valen en todas. En este módulo usamos la terminal porque es donde mejor se ve qué ocurre; si te resulta más cómodo, la app de escritorio sirve para la mayor parte.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Claude.ai frente a Claude Code', items: [
        ['Claude.ai (chat)', 'Una página web: tú pegas o adjuntas, él responde con texto o con un archivo que descargas. Tú ejecutas y copias.', 'Resumir un documento'],
        ['Claude Code (agente)', 'Un programa en tu ordenador: abre la carpeta, lee y cambia archivos, ejecuta comandos y comprueba. Tú apruebas.', 'Preparar el informe en 14 archivos'],
        ['La terminal', 'La ventana de texto desde la que lo lanzas con la orden claude. No es Claude: es el sitio donde se le habla.', 'PowerShell o Terminal'],
        ['La carpeta de trabajo', 'El mundo de Claude Code en esa sesión: lo que hay dentro lo ve; lo de fuera pide permiso.', 'Escritorio/encuesta-clima'],
      ] },
      porDentro: [
        'Que Claude Code se ejecute <strong>en tu ordenador</strong> no significa que el modelo esté en él. Como viste en 13.6, el modelo sigue en la nube: Claude Code manda por internet tus mensajes y los trozos de archivos que necesita, y recibe la respuesta. Lo que corre en local es el <strong>agente</strong> (el programa que lee archivos, ejecuta comandos y te pide permiso). Por eso hace falta conexión a internet y por eso la pregunta «qué datos ve» importa tanto: lo que lee se envía al modelo. Lo retomamos en la sesión 4.',
        'En la web (claude.ai/code) la diferencia es otra: el trabajo se ejecuta en una máquina virtual de Anthropic con una copia del repositorio, no en tu portátil. Sirve para tareas largas que siguen aunque cierres el ordenador, pero tus archivos locales no están ahí. Para datos de la empresa que viven en tu equipo, el sitio es la terminal, el editor o la app de escritorio.',
      ],
      dilo: {
        termino: 'Agente de programación', en: 'coding agent',
        define: 'Programa con IA que trabaja directamente sobre una carpeta de proyecto: lee y edita archivos, ejecuta comandos y usa lo que ve para decidir el siguiente paso, pidiendo permiso según el nivel de autonomía que le des.',
        equipo: 'Claude Code no me devuelve un texto para copiar: abre la carpeta, hace los cambios y comprueba que funcionan. Yo reviso y apruebo.',
        tecnico: 'Agente de bucle cerrado sobre el sistema de archivos y la shell, con modelo remoto y ejecución local de herramientas, y modelo de permisos por acción.',
        direccion: 'Es la herramienta con la que mantenemos y corregimos nuestros análisis más rápido, con cada cambio revisable y sin que los datos salgan de los canales aprobados.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué sería cada cosa de la comparación?',
          cajas: ['Claude.ai', 'Claude Code', 'La terminal', 'La carpeta de trabajo'],
          items: [
            ['Una ventana de texto en la que escribes órdenes y el ordenador contesta con texto', 2, 'Es el sitio donde se habla; Claude Code se lanza desde ahí con la orden claude.'],
            ['Lee y cambia archivos de tu proyecto, ejecuta comandos y comprueba lo que hace', 1, 'Es el agente: el consultor sentado en tu despacho.'],
            ['Una página web donde conversas y adjuntas documentos', 0, 'El consultor por teléfono: tú ejecutas y copias.'],
            ['Escritorio/encuesta-clima, donde abres Claude Code', 3, 'El mundo de Claude Code en esa sesión: lo de fuera pide permiso.'],
          ] },
        { tipo: 'elegir', p: 'Necesitas que Claude Code trabaje con los archivos de un proyecto que están en tu portátil de empresa. ¿Qué superficie es la adecuada?',
          o: [
            ['La web claude.ai/code, porque no hay que instalar nada', false, 'La web ejecuta en una máquina virtual con una copia del repositorio: tus archivos locales no están ahí.'],
            ['La terminal, la extensión del editor o la app de escritorio: trabajan sobre tu carpeta local', true, 'Mismo motor, mismo CLAUDE.md; la elección es de comodidad.'],
            ['El chat de Claude.ai, que también puede crear archivos', false, 'En el chat tú descargas y colocas los archivos: no trabaja dentro de tu carpeta.'],
          ] },
      ],
      llevate: 'Claude Code es un agente que trabaja dentro de una carpeta de tu ordenador: lee, cambia, ejecuta y comprueba. Se lanza escribiendo claude en una terminal (también hay editor, escritorio y web). El modelo sigue en la nube.',
    },
    {
      id: 's2', corto: 'Instalar y arrancar', minutos: 13,
      titulo: 'Instalar, iniciar sesión y la primera conversación',
      pregunta: '¿Cómo se instala Claude Code en Windows y en macOS, y qué hago en la primera sesión?',
      problema: 'Tienes el portátil de empresa con Windows y un Mac personal. Quieres Claude Code funcionando en la carpeta de la encuesta y comprobar que de verdad lee tus archivos antes de confiarle nada.',
      idea: [
        '<strong>Instalar</strong> un programa es copiarlo al ordenador y dejarlo accesible desde la terminal. Anthropic ofrece una <strong>instalación nativa</strong> con una sola línea que copias, pegas y envías con Intro. En Windows se hace desde PowerShell; en macOS, desde Terminal. El instalador <strong>no muestra progreso</strong> mientras descarga: hay que esperar a que termine. Después, abre una terminal nueva y escribe <code>claude --version</code>: si imprime un número de versión, está instalado.',
        'Para <strong>iniciar sesión</strong>, te colocas en la carpeta del proyecto con <code>cd</code> y escribes <code>claude</code>. La primera vez se abre el navegador para que entres con tu cuenta. Sirven los planes Pro, Max, Ultra, Team o Enterprise de Claude, o una cuenta de la consola de Anthropic (API con crédito de pago); el plan gratuito de claude.ai no incluye Claude Code. En tu empresa, lo normal es entrar con la cuenta de empresa aprobada. Si la primera vez Claude Code te pregunta si <strong>confías en la carpeta</strong>, es una medida de seguridad: confía solo en carpetas tuyas.',
        'Ya dentro, <strong>habla como lo harías con un compañero</strong>. Empieza con preguntas, no con cambios: «¿qué hay en esta carpeta?». Después, <code>/init</code>: un <strong>comando de barra</strong> (una orden que empieza por <code>/</code> y se escribe dentro de Claude Code) que analiza el proyecto y propone un <strong>CLAUDE.md</strong>, el archivo de instrucciones permanentes que Claude lee al empezar cada sesión. Si ya existe uno, <code>/init</code> sugiere mejoras en lugar de sobrescribirlo. Cada sesión empieza con la memoria vacía: el CLAUDE.md es lo que se la devuelve (lo trabajas a fondo en 05.2).',
      ],
      visual: { tipo: 'flujo', titulo: 'De cero a la primera respuesta', items: [
        ['Abrir la terminal', 'Windows: Win + X y PowerShell (o Terminal). macOS: Cmd + Espacio y escribir Terminal.'],
        ['Instalar con una línea', 'Se pega la línea de tu sistema y se espera sin ver progreso.'],
        ['Comprobar', 'En una terminal nueva: claude --version.'],
        ['Entrar en la carpeta y arrancar', 'cd a tu carpeta y claude; la primera vez se inicia sesión en el navegador.'],
        ['Preguntar antes de pedir', '«Explícame qué hay en esta carpeta». Después /init.'],
      ] },
      porDentro: [
        'Tres detalles de Windows, según la documentación. <strong>Uno</strong>: necesitas Windows 10 versión 1809 o posterior y 4 GB de memoria; en macOS, la versión 13 o posterior. <strong>Dos</strong>: <strong>Git for Windows</strong> es opcional pero recomendable, porque da a Claude Code el shell Bash; sin él usa PowerShell. Es el mismo programa de git que usarás en la sesión 3 (13.5). <strong>Tres</strong>: si PowerShell dice que «claude no se reconoce», la carpeta de instalación aún no está en el <strong>PATH</strong> (la lista de sitios donde Windows busca programas); la guía oficial da el comando para añadirla. Si el aviso dice que <code>irm</code> no se reconoce, estás en CMD y no en PowerShell (el prompt de PowerShell empieza por <code>PS</code>).',
        'Las instalaciones nativas se <strong>actualizan solas</strong>; las de Homebrew y WinGet, no (hay que lanzar <code>brew upgrade claude-code</code> o <code>winget upgrade Anthropic.ClaudeCode</code>). En un portátil de empresa, quien decide qué método se permite suele ser TI: pueden fijar versión o canal con ajustes gestionados. Y <code>claude doctor</code> imprime un diagnóstico de solo lectura de tu instalación, útil cuando algo no va.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Tu primera sesión, con los comandos de cada sistema',
        situacion: 'Una carpeta de pruebas con datos ficticios, sin tocar todavía los archivos reales de la encuesta. Lo que escribes va tras el prompt de la terminal; las líneas con # son comentarios para ti.',
        decisiones: [
          ['¿Qué línea de instalación uso?', 'La nativa de tu sistema: PowerShell en Windows, Terminal en macOS. Si no puedes ejecutar scripts descargados en el equipo de empresa, pregunta a TI antes: hay alternativas (WinGet en Windows, Homebrew en macOS).'],
          ['¿Con qué archivos pruebo?', 'Con una carpeta nueva y datos inventados, no con la encuesta real. Primero compruebas que lee y que pide permiso; después, con datos reales.'],
          ['¿Qué pido primero?', 'Una pregunta sin cambios («qué hay en la carpeta»). Si contesta bien, sabes que lee. Después /init, y revisas el CLAUDE.md que propone antes de aceptarlo.'],
        ],
        resultado: { nombre: 'Instalar, arrancar y primera pregunta (Windows y macOS)',
          texto: '# 1. Instalar (una sola vez). Copia solo la línea de tu sistema.\n# Windows, en PowerShell (el prompt empieza por PS):\nirm https://claude.ai/install.ps1 | iex\n# macOS, en Terminal:\ncurl -fsSL https://claude.ai/install.sh | bash\n\n# 2. Abre una terminal NUEVA y comprueba:\nclaude --version\n\n# 3. Crea una carpeta de pruebas y entra en ella (igual en los dos sistemas):\nmkdir prueba-clima\ncd prueba-clima\n\n# 4. Arranca Claude Code. La primera vez se abre el navegador para iniciar sesión:\nclaude\n\n# 5. Ya dentro de Claude Code, tus primeras frases:\nExplícame qué hay en esta carpeta y qué podrías hacer aquí. No cambies nada.\n/init\n\n# 6. Para salir: /exit (o Ctrl + D dos veces).\n# Otras útiles: /help (comandos), /clear (conversación nueva), Esc (interrumpir), Shift+Tab (cambiar el modo de permisos).' },
        clave: 'Instalar es una línea y esperar sin ver progreso; entrar es cd y claude. Primero pregunta, después pide; y /init propone el CLAUDE.md, que revisas tú.' },
      dilo: {
        termino: 'Comando de barra', en: 'slash command',
        define: 'Orden que se escribe dentro de Claude Code empezando por «/» (por ejemplo /init, /clear o /help) para hacer algo concreto sin redactar un mensaje largo.',
        equipo: 'Dentro de Claude Code, lo que empieza por barra es una orden: /init crea las instrucciones del proyecto y /clear empieza una conversación limpia.',
        tecnico: 'Comandos integrados de la sesión interactiva; los hay propios y también se añaden con skills y plugins (lo verás en 05.5).',
        direccion: 'La herramienta se maneja con órdenes cortas y repetibles, no con un menú que cambia: es más fácil de documentar y de formar a un equipo.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena el camino desde cero hasta la primera sesión.',
          pasos: [
            ['Abrir la terminal (PowerShell en Windows, Terminal en macOS)', 'es el sitio desde el que se instala y se lanza.'],
            ['Pegar la línea de instalación de tu sistema y esperar', 'no muestra progreso: no la interrumpas.'],
            ['Abrir una terminal nueva y escribir claude --version', 'si imprime un número, está instalado.'],
            ['Con cd entrar en la carpeta del proyecto y escribir claude, e iniciar sesión en el navegador', 'la primera vez te pide la cuenta.'],
            ['Preguntar qué hay en la carpeta y después ejecutar /init', 'primero leer, luego proponer el CLAUDE.md.'],
          ] },
        { tipo: 'elegir', p: 'En PowerShell pegas la línea de instalación de CMD y sale «The token && is not a valid statement separator». ¿Qué pasa?',
          o: [
            ['Que Claude Code no es compatible con tu Windows', false, 'No: es compatible con Windows 10 1809 o posterior. El error es de la línea que has pegado.'],
            ['Que estás en PowerShell y has pegado la línea de CMD: usa la de PowerShell (irm … | iex)', true, 'Cada terminal tiene su línea. El prompt con «PS» indica PowerShell.'],
            ['Que hay que instalar antes Python', false, 'Claude Code no necesita Python ni Node para instalarse con el método nativo.'],
          ] },
      ],
      llevate: 'Se instala con una línea (PowerShell en Windows, curl en macOS), se comprueba con claude --version y se arranca con cd y claude; la primera vez inicias sesión en el navegador. Primero preguntas, luego /init y revisas el CLAUDE.md.',
    },
    {
      id: 's3', corto: 'Esqueleto y protección', minutos: 10,
      recuerda: { h: 'sitio',
        p: 'Según 03.1, ¿en qué sitio va una regla que solo vale para este proyecto y no quieres repetir en cada conversación?',
        r: 'En el sitio más estrecho que no te obligue a repetirla: el CLAUDE.md del proyecto, no tu perfil ni cada mensaje; y en un solo sitio, revisada.' },
      titulo: 'Un esqueleto de carpetas, un CLAUDE.md corto y git desde el primer día',
      pregunta: '¿Qué dejo preparado antes de pedir la primera tarea real?',
      problema: 'En la carpeta conviven los datos tal como llegaron, copias retocadas a mano, resultados del año pasado, un script ajeno y un contrasena.txt. Si Claude Code trabaja ahí, no sabrá qué puede modificar y, si estropea algo, no habrá punto al que volver.',
      idea: [
        'Claude Code trabaja mucho mejor en un proyecto que ya sabe dónde va cada cosa. El orden mínimo, el <strong>esqueleto</strong>, tiene cuatro zonas: <strong>originales</strong> (los datos tal como llegaron, en solo lectura), <strong>trabajo</strong> (copias con las que opera Claude), <strong>salidas</strong> (lo que se genera y se puede regenerar) y <strong>pruebas</strong> (lo que comprueba que las cifras cuadran). Con eso el análisis es <strong>reproducible</strong> (<em>reproducibility</em>): partiendo de los mismos originales y pasos, cualquiera obtiene el mismo resultado. Es lo que permite responder «¿de dónde sale este 62 %?».',
        'El <strong>CLAUDE.md</strong> que genera <code>/init</code> es un buen borrador, pero hay que <strong>recortarlo</strong>. Para cada línea, dos preguntas: ¿podría Claude encontrarlo leyendo el proyecto?, ¿iría a mirarlo? Si ambas son sí, sobra. Se queda lo que no se puede deducir: <strong>comandos</strong> (cómo se ejecuta y se prueba), <strong>convenciones con su porqué</strong> («favorable = respuestas 4 y 5, definición del comité») y <strong>trampas</strong>. La documentación pide menos de 200 líneas por archivo: más texto compite por la atención y se cumple peor. Las preferencias personales van en <code>CLAUDE.local.md</code>, que tú añades al .gitignore.',
        '<strong>Git</strong> (13.5) guarda «fotografías» del proyecto, llamadas <strong>commits</strong>, a las que se puede volver. El primer commit se hace <strong>antes</strong> de la primera tarea. Y las <strong>claves y contraseñas</strong> no viven en el proyecto: van en un archivo <code>.env</code> que el <code>.gitignore</code> (la lista de lo que git no sube) deja fuera, igual que los datos personales. Por último, <strong>permisos</strong> en <code>.claude/settings.json</code>: qué no puede hacer Claude (leer .env, borrar en masa) y qué debe preguntarte antes (un commit, un push). Un permiso lo aplica el sistema; una línea en CLAUDE.md depende de que el modelo se acuerde.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las cuatro zonas del esqueleto', items: [
        ['datos/originales', 'Tal como llegaron. Nadie los modifica.', 'La exportación de la encuesta y la del sistema de RR. HH.'],
        ['datos/trabajo', 'Copias limpias con las que opera Claude.', 'Resultados unidos a plantilla, sin nombres'],
        ['salidas', 'Lo que se genera y se puede volver a generar.', 'El informe y los gráficos'],
        ['pruebas', 'Lo que demuestra que las cifras cuadran.', 'Total de respuestas = total de la exportación'],
      ] },
      porDentro: [
        'Un agente lee y escribe archivos con las mismas herramientas en toda la carpeta: si el original y la copia están juntos y se llaman parecido, nada le impide «limpiar» el original. Separarlos y marcar los originales como de solo lectura (en Windows, clic derecho, Propiedades y Solo lectura; en macOS, <code>chmod -R a-w datos/originales</code>) convierte una buena costumbre en una barrera física.',
        'Los permisos comparan acciones concretas. La guía oficial lo ilustra con su propio ejemplo: una regla que prohíbe <code>Read(./.env)</code> frena que Claude lea el archivo, pero no un script que lo abra por su cuenta; y el límite de «solo la carpeta de trabajo» es un aviso, no un cerrojo, porque un comando que aprobaste puede escribir donde tu usuario pueda. Por eso las capas se combinan: .gitignore evita que el secreto viaje, el permiso evita que Claude lo lea y el <strong>sandbox</strong> (aislamiento de comandos, que en Windows nativo no está disponible y sí en WSL 2) limita lo que puede hacer un programa. Es la <strong>defensa en profundidad</strong>: varias barreras independientes, para que si una falla otra siga protegiendo.',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['## Estructura\n- datos/ contiene los datos\n- resultados_v2.xlsx: resultados de la encuesta\n- script.py: script de análisis\n[… 130 líneas más describiendo archivos …]',
         '## Comandos\n- Preparar datos: python src/preparar.py\n- Comprobar cifras: python pruebas/cuadrar.py\n## Convenciones\n- Favorable = respuestas 4 y 5 de 5, porque es la definición del comité.\n- No mostrar grupos de menos de 5 respuestas, para proteger el anonimato.\n## Trampas\n- La exportación trae el centro como código (C01…); la tabla de centros está en datos/originales/centros.csv.',
         'desaparece lo que Claude ve con solo listar la carpeta y quedan la definición, la regla de anonimato y la trampa del código de centro, que no podría deducir.'],
      ] },
      dilo: {
        termino: 'Defensa en profundidad', en: 'defense in depth',
        define: 'Estrategia de seguridad que superpone varias barreras independientes, de modo que si una falla, otra sigue protegiendo.',
        equipo: 'No confiamos en una sola protección: la contraseña está fuera de git, Claude tiene prohibido leerla y lo peligroso pide confirmación.',
        tecnico: 'Combinamos .gitignore, reglas deny en settings.json y sandbox donde esté disponible; cada capa cubre un fallo distinto.',
        direccion: 'Los datos y los accesos del proyecto tienen varias protecciones desde el primer día, no solo buena voluntad.',
      },
      comprueba: [
        { tipo: 'clasificar', p: 'Archivos de tu carpeta. ¿Dónde va cada uno?',
          cajas: ['datos/originales', 'datos/trabajo', 'salidas', 'pruebas'],
          items: [
            ['La exportación de la herramienta de encuestas, tal como la descargaste', 0, 'Es la fuente: no se modifica nunca.'],
            ['resultados_unidos.csv: respuestas unidas a área y centro, sin nombres', 1, 'Copia preparada con la que trabaja Claude.'],
            ['informe_clima_2026.pptx', 2, 'Se genera: si se borra, se vuelve a crear.'],
            ['cuadrar.py: comprueba que las respuestas suman lo que dice la exportación', 3, 'Demuestra que las cifras son correctas.'],
            ['La exportación de plantilla del sistema de RR. HH.', 0, 'También es una fuente original.'],
          ] },
        { tipo: 'detectar', p: 'Este es tu CLAUDE.md recortado. Una línea sobra. ¿Cuál?',
          lineas: [
            'Comprobar cifras: python pruebas/cuadrar.py',
            'Favorable = respuestas 4 y 5 de 5, porque es la definición del comité.',
            'La carpeta salidas/ contiene los archivos de salida.',
            'Los comentarios abiertos pueden incluir nombres: resúmelos sin citarlos literalmente.',
          ],
          fallo: 2,
          porque: 'Claude lo ve con solo listar la carpeta: no aporta nada y ocupa sitio.',
          arreglo: 'Borrarla.' },
      ],
      llevate: 'Cuatro zonas (originales en solo lectura, trabajo, salidas, pruebas), CLAUDE.md recortado a comandos, convenciones con porqué y trampas, primer commit antes de la primera tarea, secretos en .env fuera de git y permisos que bloquean lo peligroso. Varias capas, no una.',
    },
    {
      id: 's4', corto: 'Con criterio', minutos: 11,
      titulo: 'Cuándo Claude Code, cuándo otra cosa, y cómo se pide permiso a TI',
      pregunta: '¿Cuándo uso Claude Code, cómo lo justifico en la empresa y cómo se ve un arranque completo?',
      problema: 'Tu responsable da por hecho que todo va a Claude Code. Pero hay tareas que no lo necesitan, y antes de abrirlo sobre datos de plantilla TI y protección de datos querrán saber qué ve, qué envía y qué coste tiene.',
      idea: [
        'La regla es la del 01.0 hecha concreta. <strong>Claude.ai</strong> (chat) cuando necesitas una respuesta, un análisis sobre algo que pegas o adjuntas, o un texto. <strong>Cowork</strong> (el agente de escritorio de Claude, 03.10) cuando quieres delegar trabajo sobre archivos con un entorno pensado para no programadores. <strong>Claude Code</strong> cuando el trabajo <strong>vive en una carpeta durante semanas</strong>: hay scripts, varios archivos relacionados, pruebas que ejecutar, versiones que guardar y cambios que revisar. Si la tarea cabe en una conversación, no necesitas montar un proyecto.',
        'Para <strong>pedir la aprobación a TI</strong>, llega con respuestas en vez de con un entusiasmo. Cuatro bloques: <strong>qué hace</strong> (lee y cambia archivos de una carpeta concreta y ejecuta comandos, siempre con tu permiso), <strong>qué datos salen</strong> (los prompts y los fragmentos de archivos que lee viajan cifrados al modelo; con Team o Enterprise, la documentación indica que no se entrena con ellos y que la retención estándar es de 30 días; la retención cero es opcional y solo para cuentas cualificadas), <strong>qué controles tiene</strong> (permisos por acción, lista de bloqueo, sandbox opcional y ajustes gestionados que la organización puede imponer) y <strong>qué coste y qué riesgo</strong> (uso por plan o por consumo; el riesgo principal es aprobar a ciegas). Lo importante: <strong>tu empresa ya tiene Claude aprobado</strong>, así que normalmente la pregunta no es «¿se puede?» sino «¿con qué datos y con qué ajustes?».',
      ],
      porDentro: [
        'Algunos datos de la documentación que TI agradece que conozcas: las transcripciones de las sesiones se guardan en tu propio equipo, en texto plano, en <code>~/.claude/projects/</code> (en Windows, dentro de tu carpeta de usuario) durante 30 días por defecto; las claves se guardan en el almacén de credenciales de macOS o, en Windows, en un archivo que hereda los permisos de tu perfil; el comando <code>/feedback</code> envía una copia de la conversación a Anthropic, así que no se usa con datos reales sin decidirlo antes; y existen ajustes de telemetría y de tráfico no esencial que la organización puede desactivar.',
        'Un matiz importante: <strong>los controles técnicos no sustituyen a las decisiones de datos</strong>. Que Claude Code sea seguro no autoriza a abrirlo sobre una exportación con nombres, salarios o datos de salud. Como en 02.6, el agente debe ver solo lo que la tarea necesita: una copia seudonimizada o agregada en datos/trabajo, y los originales fuera de su alcance. Y el usuario sigue siendo responsable de revisar lo que aprueba: es el hábito de verificar (01.5) aplicado a un agente.',
      ],
      recorrido: {
        titulo: 'Arrancar el análisis de absentismo, de principio a fin',
        situacion: 'Encargo: un informe trimestral de absentismo por área con una exportación del sistema de RR. HH. Las columnas y los datos son ficticios (id_persona seudonimizado, area, centro, fecha_inicio, fecha_fin, tipo_ausencia). Se trabaja en el portátil de empresa con Windows, en una carpeta que nunca se sube a ningún sitio público.',
        pasos: [
          ['Tú', 'Decides si necesitas Claude Code',
            'Pregunta: ¿esto cabe en una conversación? No: son 12 meses de exportaciones, un script de limpieza, una prueba que cuadre horas y un informe que se repite cada trimestre. Vive en una carpeta durante semanas. Decisión: Claude Code, en el portátil de empresa, con la cuenta de empresa aprobada.',
            'La pregunta que ahorra montar un proyecto donde no hace falta: si cabe en una conversación, es chat.'],
          ['Tú', 'Esqueleto y primer commit (PowerShell, Windows)',
            'mkdir informe-absentismo\ncd informe-absentismo\nmkdir datos\\originales, datos\\trabajo, salidas, pruebas, src\ngit init\n# (en macOS o Linux: mkdir -p datos/originales datos/trabajo salidas pruebas src)\n\nCopia la exportación ficticia a datos\\originales y márcala como solo lectura (clic derecho, Propiedades, Solo lectura).\nCrea el .gitignore y el .claude\\settings.json de la plantilla de esta lección.\ngit add .gitignore .claude\ngit commit -m "Esqueleto del proyecto"',
            'El primer commit se hace antes de la primera tarea. Se suben solo el .gitignore y los permisos, no los datos.'],
          ['Tú', 'Primera sesión: leer sin tocar, y /init',
            'claude\n\nPrompt: Estás en la carpeta de un proyecto de análisis de absentismo con datos ficticios. Lee la estructura y la exportación de datos/originales (solo lectura; no la modifiques nunca) y dime: qué columnas hay, qué parece una fecha o un código, qué problemas de calidad ves (vacíos, duplicados, fechas incoherentes) y qué preguntas me harías antes de calcular nada. No crees ni cambies archivos.\n\nDespués: /init',
            'Primero pregunta, luego /init. La pregunta de «qué me harías antes de calcular» es la que destapa los supuestos.'],
          ['Claude', 'Devuelve un diagnóstico y un CLAUDE.md propuesto (resumen del resultado)',
            'Columnas: id_persona (texto), area, centro (códigos C01…C12), fecha_inicio, fecha_fin, tipo_ausencia (códigos A, B, C sin descripción).\nProblemas: 38 filas con fecha_fin anterior a fecha_inicio; 112 filas duplicadas exactas; fecha_fin vacía en 214 filas (¿ausencia abierta?).\nPreguntas: ¿qué significan A, B y C?, ¿cuenta la ausencia abierta hasta hoy o hasta fin de trimestre?, ¿días naturales o laborables?\nCLAUDE.md propuesto: 74 líneas, con descripción de carpetas, estructura del Excel y «buenas prácticas de Python».',
            'Dos cosas útiles: los hallazgos (verificables) y las preguntas (decisiones que son tuyas, no de Claude).'],
          ['Tú', 'Recortas el CLAUDE.md y contestas a las preguntas',
            'Del CLAUDE.md propuesto borras: la descripción de carpetas, la estructura del Excel y las «buenas prácticas» genéricas (74 líneas pasan a 14). Añades lo que Claude no podía saber:\n\n## Comandos\n- Limpiar: python src\\limpiar.py · Comprobar: python pruebas\\cuadrar.py\n## Convenciones\n- Absentismo = días naturales de ausencia / días naturales del periodo, porque así lo mide el sistema de RR. HH.\n- Ausencia abierta: se cuenta hasta el último día del trimestre.\n- No mostrar grupos de menos de 5 personas (anonimato).\n## Trampas\n- tipo_ausencia: A = enfermedad común, B = accidente, C = permiso retribuido (excluir del absentismo).',
            'Cada línea que sobrevive es algo que Claude no podía deducir. La definición del indicador y la regla de anonimato son las más valiosas.'],
          ['Tú', 'Primera tarea, en el modo que pregunta, con criterio de terminado',
            'Prompt: Crea src\\limpiar.py que lea datos\\originales\\ausencias.csv y escriba datos\\trabajo\\ausencias_limpias.csv: elimina duplicados exactos, deja fecha_fin vacía según el CLAUDE.md y marca (no borres) las filas con fecha_fin anterior a fecha_inicio en una columna «revisar». Después crea pruebas\\cuadrar.py que compruebe que filas originales = filas limpias + duplicados eliminados.\nTerminado cuando: ejecutes ambos scripts y me enseñes la salida. No toques datos\\originales. Al acabar, resume qué archivos has creado y propón el mensaje de commit sin hacerlo.',
            'Tiene criterio de terminado, qué no tocar y evidencia ejecutada: el hábito de 01.0. Y revisas cada permiso que pida en lugar de aceptar todo.'],
          ['Tú', 'Verificas y guardas',
            'Compruebas por tu cuenta que 12 600 filas originales = 12 342 limpias + 112 duplicados + 146 de otra razón que Claude no mencionó. Preguntas: «la cuenta no cuadra: ¿qué pasa con las 146?». Resulta que descartaba filas con tipo C. Lo acordáis: se conservan y se excluyen en el cálculo, no en la limpieza.\nCorriges, vuelves a ejecutar cuadrar.py y haces: git add src pruebas; git commit -m "Limpieza de ausencias con prueba de cuadre".',
            'La prueba cazó una decisión que Claude habría tomado en silencio. El commit guarda la versión que cuadra.'],
        ],
        clave: 'Decidir si hace falta un proyecto, esqueleto y primer commit, primera sesión de solo leer, CLAUDE.md recortado con lo que Claude no puede saber, primera tarea con criterio de terminado y verificación propia antes de guardar.',
      },
      dilo: {
        termino: 'Minimización de datos', en: 'data minimisation',
        define: 'Principio de protección de datos según el cual una herramienta solo debe tratar los datos estrictamente necesarios para la tarea; con un agente, se aplica eligiendo qué carpeta ve y en qué forma (agregada o seudonimizada).',
        equipo: 'Claude Code solo ve la carpeta de trabajo con copias sin nombres; los originales y las claves quedan fuera de su alcance.',
        tecnico: 'Minimización: datos seudonimizados en datos/trabajo, originales en solo lectura, deny sobre .env y credenciales, sandbox cuando exista y ajustes gestionados de la organización.',
        direccion: 'La herramienta está aprobada, pero cada proyecto decide qué datos ve; eso queda escrito y es auditable.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Escenario 1 · Finanzas. Tienes que montar en una semana la conciliación de un extracto bancario con el libro de ventas: un Excel de 2.000 filas y una pregunta puntual de un auditor. ¿Qué usas?',
          datos: [
            ['Duración', 'Una semana, una sola vez'],
            ['Forma del trabajo', 'Dos archivos, un cruce y una explicación de diferencias'],
            ['Datos', 'Movimientos con importes y referencias, sin datos personales'],
            ['Revisa', 'Tú, con el auditor delante'],
          ],
          o: [
            ['Claude Code: crear un proyecto con esqueleto, git, CLAUDE.md y permisos', false, 'Montaje desproporcionado: el trabajo cabe en una conversación y dura una semana.'],
            ['Claude.ai con los dos archivos adjuntos (o Cowork si quieres que trabaje sobre la carpeta), pidiendo el cruce y la lista de diferencias que verificas tú', true, 'Una tarea puntual y acotada no necesita proyecto. Se verifica con el extracto a mano.'],
            ['Agent SDK con un agente desatendido', false, 'Es el escalón más alto para un trabajo de una vez. Se sube de escalón solo cuando el anterior se queda corto (01.4).'],
          ],
          experto: 'Claude Code compensa cuando el trabajo vive semanas en una carpeta con scripts, pruebas y versiones. Una tarea de una conversación no necesita proyecto.' },
        { tipo: 'escenario', p: 'Escenario 2 · RR. HH. Tu equipo (cinco personas) va a mantener durante un año el informe mensual de rotación y plantilla: scripts, una prueba que cuadre con el sistema de RR. HH., cambios que otras personas deben revisar.',
          datos: [
            ['Duración', 'Un año, cinco personas'],
            ['Forma del trabajo', 'Scripts, pruebas, informes que cambian cada mes'],
            ['Datos', 'Exportaciones con datos personales: se trabaja con copias seudonimizadas'],
            ['Riesgo', 'Que cada persona trabaje a su manera y nadie sepa qué cambió'],
          ],
          o: [
            ['Que cada persona use su propio chat de Claude.ai y se pase los resultados por correo', false, 'Sin carpeta, sin versiones ni pruebas compartidas: nadie sabe qué cambió ni por qué.'],
            ['Un repositorio compartido con CLAUDE.md del proyecto, permisos del equipo en .claude/settings.json, pruebas y git; cada persona usa Claude Code en su copia', true, 'Es el caso de Claude Code: carpeta viva, reglas compartidas (el CLAUDE.md y los permisos se comparten por git) y cambios revisables.'],
            ['Un único agente desatendido que lo haga todo por la noche sin revisión', false, 'Quita a las personas del bucle sin que el proceso lo necesite; añade riesgo y no resuelve el problema de coordinación.'],
          ],
          experto: 'Lo compartido (CLAUDE.md, permisos, pruebas) va al repositorio; lo personal (CLAUDE.local.md, settings.local.json) queda fuera. Ese reparto es lo que hace que un equipo trabaje igual.' },
        { tipo: 'auditar', p: 'Este es el arranque de un compañero con datos de bajas ficticios. Hay cuatro fallos.',
          lineas: [
            'Carpeta: encuesta/ con resultados_v2.xlsx, resultados_final_BUENO.xlsx, script.py y contrasena.txt, todo mezclado',
            'Primer mensaje: «Analiza todo lo que hay en la carpeta y deja el informe terminado»',
            '.gitignore: *.log',
            'CLAUDE.md: 410 líneas generadas con /init, sin tocar, con una línea que dice «la contraseña de la herramienta es Clima2026»',
            'Modo de trabajo: aceptar todo lo que propone sin leerlo, «para ir más rápido»',
          ],
          fallos: [
            [0, 'Originales, copias y secretos mezclados: Claude no sabe qué puede cambiar y la contraseña está en el proyecto.', 'Esqueleto de cuatro zonas, originales en solo lectura y la contraseña fuera, en .env.'],
            [1, 'Sin criterio de terminado, sin qué no tocar y sin plan: delega el criterio y el riesgo.', 'Pedir primero que lea y proponga un plan; fijar cuándo está terminado y qué no se toca.'],
            [3, 'CLAUDE.md largo, con lo deducible, y con una contraseña dentro, que además se comparte por git.', 'Recortar a comandos, convenciones y trampas; sacar la contraseña y rotarla si estuvo expuesta.'],
            [4, 'Aprobar sin leer anula la protección principal de un agente: tu revisión.', 'Revisar cada cambio y cada comando; subir de autonomía (05.4) solo con plan aprobado y git.'],
          ] },
      ],
      llevate: 'Claude Code compensa cuando el trabajo vive semanas en una carpeta; una tarea de una conversación va al chat. Ante TI, respondes qué hace, qué datos salen, qué controles tiene y cuánto cuesta, y minimizas lo que el agente ve.',
    },
  ],

  taller: {
    intro: 'Primero, un CLAUDE.md generado para recortar. Después, un primer mensaje a un agente que mejorar y el esqueleto de un proyecto tuyo.',
    comprueba: [
      { tipo: 'mejorar', p: 'Recorta este CLAUDE.md para que solo quede lo que Claude no puede deducir.',
        original: '# Proyecto encuesta de clima\nEste proyecto analiza la encuesta de clima. La carpeta datos tiene los datos. La carpeta salidas tiene las salidas. Usamos Python. El archivo preparar.py prepara los datos. El archivo cuadrar.py comprueba las cifras. Es muy importante hacerlo bien. La contraseña de la herramienta es Clima2026. Favorable son las respuestas 4 y 5. Los grupos pequeños no se muestran.',
        modelo: '## Comandos\n- Preparar datos: python src/preparar.py\n- Comprobar cifras: python pruebas/cuadrar.py\n## Convenciones\n- Favorable = respuestas 4 y 5 de 5, porque es la definición del comité.\n- No mostrar grupos de menos de 5 respuestas, para proteger el anonimato.\n## Trampas\n- El centro viene como código; la tabla está en datos/originales/centros.csv.',
        mira: [
          'Desaparece la descripción de carpetas: Claude la ve.',
          'La contraseña sale del archivo: va en .env, fuera de git y con lectura prohibida.',
          '«Grupos pequeños» se concreta (menos de 5) y lleva su porqué.',
          '«Es muy importante» sobra: no añade una instrucción.',
        ] },
      { tipo: 'mejorar', p: 'Reescribe este primer mensaje para tu primera sesión con una exportación nueva.',
        original: 'Analiza los datos de la carpeta y haz el informe.',
        modelo: 'Estás en la carpeta de un proyecto de [análisis] con datos ficticios o seudonimizados. Primero lee la estructura y [archivo] en datos/originales (solo lectura: no lo modifiques) y dime qué columnas hay, qué problemas de calidad ves y qué preguntas me harías antes de calcular nada. No crees ni cambies archivos todavía.\nCuando te conteste, propondrás un plan por fases con los archivos que tocarás y cómo comprobaremos cada fase.',
        mira: [
          'Primero lee y pregunta: nada de cambios en la primera respuesta.',
          'Los originales, en solo lectura y con prohibición explícita de tocarlos.',
          'Pide las preguntas que tendría antes de calcular, que destapan los supuestos.',
          'Un plan por fases con comprobación, antes de actuar.',
        ] },
    ],
  },

  practica: [
    ['Instala Claude Code y haz una primera sesión de prueba', 'En una carpeta nueva con datos inventados (no la real): instala con la línea de tu sistema, comprueba claude --version, arranca, pregunta qué hay en la carpeta y ejecuta /init. Apunta qué dijo y qué cambió (nada, si todo fue bien). Si el portátil de empresa restringe la instalación, haz esto en el personal o usa la app de escritorio, y apunta qué tendrías que pedir a TI.', 15],
    ['Monta el esqueleto de un proyecto real y recorta su CLAUDE.md', 'Elige un informe que repites y crea sus cuatro zonas con datos ficticios. Genera el CLAUDE.md con /init y recórtalo a comandos, convenciones con su porqué y trampas. Apunta cuántas líneas tenía y cuántas quedan.', 20],
    ['Opcional: prepara el mensaje a TI', 'Con la plantilla, escribe en media página cómo justificarías Claude Code sobre un proyecto de tu área: qué hace, qué datos ve (y cuáles no), qué controles tiene, qué coste tiene y qué te falta saber. Marca lo que no puedas afirmar sin preguntar.', 10],
  ],
  entregable: {
    titulo: 'El arranque de tu proyecto con Claude Code, listo para enseñar a TI',
    enunciado: 'Elige un análisis que vayas a trabajar durante semanas (la encuesta de clima, el informe de plantilla, el plan de formación, una conciliación periódica) y arráncalo bien en Claude Code, con datos ficticios que imiten tus exportaciones. Entrega el arranque y una nota breve para TI.',
    entrega: [
      'La decisión de herramienta: por qué Claude Code y no Claude.ai o Cowork para este trabajo, y qué descartaste.',
      'El árbol de carpetas (originales, trabajo, salidas y pruebas), el CLAUDE.md recortado con cuántas líneas tenía antes, el .gitignore y el settings.json.',
      'La captura o el texto de tu primera sesión: la pregunta de solo leer y qué contestó.',
      'La nota para TI: qué hace, qué datos ve y cuáles no, qué controles hay y qué dudas siguen abiertas.',
    ],
    rubrica: [
      ['Decisión de herramienta', 'Elige Claude Code porque suena potente.', 'Elige por la forma del trabajo (carpeta viva, semanas) y descarta el chat.', 'Y razona qué cambiaría si fuera una tarea puntual o un equipo.'],
      ['Esqueleto y CLAUDE.md', 'Archivos mezclados o CLAUDE.md sin recortar.', 'Cuatro zonas con papel claro y CLAUDE.md de comandos, convenciones y trampas.', 'Y cada convención lleva su porqué y los originales están en solo lectura con una prueba que cuadra.'],
      ['Protección', 'Sin git o con secretos en el proyecto.', 'Primer commit, .env fuera y permisos de denegación.', 'Y explica qué capa cubre qué fallo.'],
      ['Nota para TI', 'Entusiasmo sin datos concretos.', 'Qué hace, qué datos ve, qué controles hay y qué coste.', 'Y separa lo verificado en la documentación de lo que falta preguntar, con datos minimizados.'],
    ],
    revisar: 'Actúa como tech lead y responsable de seguridad que revisa el arranque de un proyecto de análisis con datos de RR. HH. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<arranque>\n[pega aquí la decisión de herramienta, el árbol de carpetas, el CLAUDE.md, el .gitignore, el settings.json, la primera sesión y la nota para TI]\n</arranque>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué es lo primero que podría salir mal en este proyecto y qué lo evitaría. No rehagas el arranque: señala.',
  },

  errores: [
    ['Confundir la terminal con Claude: instalar y no saber dónde se escribe qué.', 'La terminal es la ventana; claude es la orden que arranca el agente; lo que escribes después va a Claude, no a la terminal.'],
    ['Empezar a pedir sin estructura y sobre los datos originales.', 'Esqueleto antes de la primera tarea: originales en solo lectura y Claude trabaja con copias.'],
    ['Aceptar el CLAUDE.md de /init sin recortarlo, o poner claves dentro.', 'Comandos, convenciones con su porqué y trampas; menos de 200 líneas; secretos en .env.'],
    ['Abrir Claude Code sobre datos personales sin decidir antes qué ve.', 'Copia seudonimizada o agregada en datos/trabajo, y los originales y los secretos fuera de su alcance.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (rehecho el 2026-12-10)
  clave: {
    frases: [
      { cuando: 'Antes de abrir Claude Code', frase: '¿Esto cabe en una conversación? Si sí, chat; si vive semanas en una carpeta, Claude Code.', evita: 'Montar un proyecto para una tarea puntual.' },
      { cuando: 'Tu primera sesión en una carpeta', frase: 'Lee la carpeta y dime qué hay y qué preguntas tendrías. No cambies nada todavía.', evita: 'Pedir cambios antes de saber si lee bien.' },
      { cuando: 'Escribes el CLAUDE.md', frase: 'Solo lo que Claude no puede deducir: comandos, convenciones con su porqué y trampas. Menos de 200 líneas.', evita: 'Un archivo largo que nadie lee.' },
      { cuando: 'Tus datos de origen y tus claves', frase: 'Originales en solo lectura y claves en .env, fuera de git y con lectura prohibida.', evita: 'Perder el original o filtrar un secreto.' },
      { cuando: 'Empiezas el trabajo', frase: 'Primer commit antes de la primera tarea.', evita: 'No tener un punto al que volver.' },
    ],
    ejemplos: [
      ['Analiza los datos de la carpeta y haz el informe.', 'Lee la estructura y la exportación (solo lectura, no la modifiques) y dime columnas, problemas y preguntas. No cambies nada; luego, un plan por fases.', 'primero leer y preguntar, después planificar; los originales, intocables.'],
      ['CLAUDE.md generado con /init y sin tocar (400 líneas).', 'CLAUDE.md recortado: cómo se ejecuta, convenciones con su porqué y trampas del proyecto. Menos de 200 líneas.', 'solo lo que Claude no puede deducir por sí mismo.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: '¿Qué escribes para arrancar Claude Code sobre tu proyecto?',
        o: [
          ['claude, estando en la carpeta del proyecto (tras cd)', true, 'Arranca el agente en la carpeta donde estás: esa es su carpeta de trabajo.'],
          ['claude desde cualquier carpeta, y él ya buscará el proyecto', false, 'Trabajará en la carpeta donde lo arranques. Entra primero con cd.'],
          ['pip install claude', false, 'No es un paquete de Python. Se instala con la línea del instalador nativo.'],
        ] },
      { tipo: 'detectar', p: 'Una línea del plan de arranque es un error. ¿Cuál?',
        lineas: [
          'Crear datos/originales en solo lectura.',
          'Hacer el primer commit antes de la primera tarea.',
          'Pedir a Claude que limpie directamente los archivos originales.',
          'Poner .env en el .gitignore.',
        ],
        fallo: 2,
        porque: 'Los originales no se tocan: si algo sale mal, no hay vuelta atrás.',
        arreglo: '«Trabaja con copias en datos/trabajo.»' },
    ],
  },
  chuleta: {
    titulo: 'Claude Code: arrancar un proyecto',
    puntos: [
      'Claude Code es un agente que trabaja en una carpeta de tu ordenador (terminal, editor, escritorio o web); se lanza con claude tras cd. El modelo sigue en la nube.',
      'Primero preguntar y leer, luego /init y recortar el CLAUDE.md: comandos, convenciones con su porqué y trampas.',
      'Antes de la primera tarea: originales en solo lectura, primer commit, secretos en .env fuera de git y permisos que bloquean lo peligroso.',
    ],
    plantilla: 'Primer mensaje en una carpeta nueva (solo leer)',
  },
  entrevista: [
    ['¿Qué es Claude Code y en qué se diferencia de usar Claude en el chat?',
     'Claude Code es un agente de programación que se ejecuta en tu equipo y trabaja dentro de una carpeta: lee y edita archivos, ejecuta comandos y comprueba el resultado, con permisos que apruebas tú. El chat devuelve texto y tú ejecutas y copias. El modelo es el mismo y sigue en la nube; lo que cambia es dónde trabaja y cuánta autonomía le das. Lo uso cuando el trabajo vive semanas en una carpeta con scripts y pruebas; para algo puntual, el chat.',
     'Que distingas la herramienta por la forma del trabajo, sin mitificar ni confundir el modelo con el agente.'],
    ['Tu empresa tiene dudas sobre abrir Claude Code sobre datos de plantilla. ¿Qué le cuentas a TI?',
     'Cuatro cosas: qué hace (lee y cambia archivos de una carpeta concreta y ejecuta comandos con permiso por acción), qué datos salen (prompts y fragmentos de archivos viajan cifrados al modelo; con el plan comercial no se entrena con ellos y la retención estándar es de 30 días, según la documentación), qué controles hay (permisos, deny, sandbox opcional y ajustes gestionados) y qué coste. Y mi compromiso: minimizar lo que ve, con copias seudonimizadas o agregadas y los originales y los secretos fuera de su alcance, y revisar cada acción.',
     'Que sepas dar respuestas concretas y verificables, y que entiendas que la seguridad técnica no sustituye a la decisión sobre los datos.'],
    ['Acabas de instalarlo y vas a empezar un proyecto de seis semanas. ¿Qué haces antes de la primera tarea?',
     'Monto el esqueleto con originales en solo lectura, copias de trabajo, salidas y pruebas; hago el primer commit; saco las claves a un .env fuera de git y fijo permisos que prohíban leerlo; y arranco con una sesión de solo leer, donde le pido que describa la carpeta y me haga las preguntas que tendría. Después, /init y recorto el CLAUDE.md a lo que no puede deducir.',
     'Orden de trabajo de alguien que ha tenido que deshacer un original sobrescrito: protección primero, tareas después.'],
    ['¿Terminal, extensión del editor, app de escritorio o web? ¿Cómo eliges?',
     'Es el mismo motor, así que el CLAUDE.md y los ajustes valen en todas. Terminal si quiero la versión completa y ver qué ocurre; el editor si trabajo con código a diario y quiero ver los cambios en contexto; la app de escritorio si prefiero evitar la terminal; la web para tareas largas en un repositorio de la nube, sabiendo que no ve mis archivos locales. En datos de la empresa que están en mi equipo, una de las tres locales.',
     'Que entiendas qué cambia de verdad entre superficies (dónde se ejecuta y qué ve) y no solo la interfaz.'],
  ],
  esencial: {
    resumen: [
      'Claude Code es un agente que trabaja dentro de una carpeta de tu ordenador: lee y cambia archivos, ejecuta comandos y comprueba; tú apruebas. El modelo sigue en la nube.',
      'Se usa desde la terminal (la versión completa), una extensión del editor, la app de escritorio (pestaña Code) o la web (en la nube). Mismo motor: el CLAUDE.md vale en todas.',
      'Instalación nativa: PowerShell (irm …) en Windows, curl en macOS. Se comprueba con claude --version y se arranca con cd y claude; la primera vez se inicia sesión en el navegador. En Windows, Git for Windows es opcional pero recomendable.',
      'Primero preguntar, después /init y recortar el CLAUDE.md. Antes de la primera tarea: cuatro zonas de carpetas, primer commit, secretos en .env fuera de git y permisos de denegación.',
      'Chat para lo puntual; Claude Code para el trabajo que vive semanas en una carpeta. Ante TI: qué hace, qué datos salen, qué controles hay y cuánto cuesta, con datos minimizados.',
    ],
    tabla: { titulo: 'Archivos de arranque', cab: ['Archivo', 'Para qué', '¿En git?'], filas: [
      ['CLAUDE.md', 'Reglas del proyecto: comandos, convenciones y trampas', 'Sí, lo comparte el equipo'],
      ['CLAUDE.local.md', 'Tus preferencias personales en este proyecto', 'No: añádelo tú al .gitignore'],
      ['~/.claude/CLAUDE.md', 'Tus reglas en todos tus proyectos', 'No: vive en tu usuario'],
      ['.claude/settings.json', 'Permisos y hooks del proyecto', 'Sí'],
      ['.env', 'Claves y contraseñas', 'Nunca'],
      ['.gitignore', 'Qué no se sube al repositorio', 'Sí'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Primer mensaje en una carpeta nueva (solo leer)', uso: 'Primera frase en Claude Code sobre un proyecto que aún no conoce, antes de pedir ningún cambio.',
        texto: 'Estás en la carpeta de un proyecto de [tipo de análisis: p. ej., absentismo, encuesta de clima, conciliación] con datos [ficticios / seudonimizados].\n\nLEE: la estructura de carpetas y [archivo] en datos/originales (solo lectura: no lo modifiques nunca).\n\nDIME:\n1. Qué columnas hay y qué parece una fecha, un código o un identificador.\n2. Qué problemas de calidad ves (vacíos, duplicados, fechas incoherentes).\n3. Qué preguntas me harías antes de calcular nada.\n\nLÍMITES: no crees ni cambies archivos todavía. Si algo no se puede saber leyendo, dilo y no lo supongas.' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Crear el esqueleto de un proyecto', uso: 'Primer mensaje en Claude Code para montar las carpetas y el primer commit.',
        texto: 'Vamos a arrancar el proyecto [nombre]: [objetivo en una frase].\nCrea esta estructura: CLAUDE.md, SPEC.md, progreso.md, datos/originales, datos/trabajo, salidas, pruebas y .claude/settings.json.\nCrea un .gitignore que deje fuera .env, datos/, salidas/ y CLAUDE.local.md.\nInicia git y haz el primer commit «Esqueleto del proyecto».\nNo toques nada fuera de esta carpeta. Al terminar, enséñame el árbol de carpetas.' },
      { tipo: 'Plantilla', secundaria: true, nombre: '.gitignore para proyectos con datos', uso: 'Para que ni secretos ni datos personales lleguen al repositorio.',
        texto: '# Secretos: nunca al repositorio\n.env\n.env.*\n\n# Datos personales y exportaciones\ndatos/\n\n# Lo que se genera\nsalidas/\n\n# Preferencias personales\nCLAUDE.local.md\n.claude/settings.local.json' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'settings.json mínimo (permisos)', uso: 'Permisos de proyecto en .claude/settings.json.',
        texto: '{\n  "permissions": {\n    "ask": [\n      "Bash(git commit *)",\n      "Bash(git push *)"\n    ],\n    "deny": [\n      "Bash(rm -rf *)",\n      "Bash(git push --force *)",\n      "Read(./.env)",\n      "Read(./.env.*)"\n    ]\n  }\n}' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Nota para TI: usar Claude Code en un proyecto', uso: 'Para pedir la aprobación o la configuración de Claude Code con datos concretos.',
        texto: 'Asunto: Uso de Claude Code en [proyecto] (datos [ficticios / seudonimizados])\n\n1. QUÉ HACE: agente que se ejecuta en mi equipo, lee y edita archivos de una carpeta concreta y ejecuta comandos; cada acción requiere mi permiso según el modo que fijemos.\n2. QUÉ DATOS VE: solo la carpeta [ruta]. Contendrá [copias seudonimizadas / agregados]; los originales y las claves quedan fuera.\n3. QUÉ SALE DEL EQUIPO: mis mensajes y los fragmentos de archivos que lea viajan cifrados al modelo de Anthropic. Con la cuenta de empresa [Team / Enterprise] aplican los términos comerciales (a confirmar: retención y uso de datos de nuestro contrato).\n4. CONTROLES: permisos en .claude/settings.json (deny sobre .env y borrados masivos), git desde el primer día, sin saltar permisos; y los ajustes gestionados que TI decida.\n5. COSTE Y LÍMITES: [por plan / por consumo; a confirmar].\n6. DUDAS ABIERTAS: [lista].\n7. QUÉ NECESITO DE TI: [versión permitida, método de instalación, ajustes gestionados].' },
    ],
  },
  repaso: [
    ['¿Qué es Claude Code y en qué se diferencia del chat?', 'Un agente que trabaja dentro de una carpeta de tu ordenador: lee y cambia archivos, ejecuta comandos y comprueba, con tu permiso. El chat devuelve texto y tú haces el trabajo. El modelo sigue en la nube.'],
    ['¿Qué es una terminal y cómo arrancas Claude Code?', 'Una ventana de solo texto donde escribes órdenes. Con cd entras en la carpeta del proyecto y con claude arrancas el agente; la primera vez inicias sesión en el navegador.'],
    ['¿Qué haces primero en una carpeta que Claude Code no conoce?', 'Le pides que la lea y te cuente qué hay y qué preguntas tendría, sin cambiar nada; después, /init, y recortas el CLAUDE.md.'],
    ['¿Por qué separar datos/originales de datos/trabajo, y qué es la defensa en profundidad?', 'Para que los originales no se modifiquen nunca y todo se pueda regenerar. Defensa en profundidad: .gitignore, permisos y sandbox superpuestos para que si una falla otra proteja.'],
    ['¿Cuándo Claude Code y cuándo el chat?', 'Chat para lo que cabe en una conversación; Claude Code cuando el trabajo vive semanas en una carpeta con scripts, pruebas y versiones.'],
  ],
  masAlla: [
    ['Los permisos de proyecto son del equipo', 'El archivo .claude/settings.json se sube al repositorio y aplica a todas las personas del proyecto; tus ajustes personales van en .claude/settings.local.json, que no se comparte.'],
    ['Instrucciones de la organización y ajustes gestionados', 'Según la documentación, una empresa puede gestionar un CLAUDE.md de organización y ajustes gestionados (canal de versión, versión mínima, qué se permite). Si existen en tu portátil de empresa, los tuyos se suman a ellos, no los sustituyen.'],
    ['Memoria automática', 'Además de tu CLAUDE.md, Claude Code puede guardar notas propias sobre tus correcciones en ~/.claude/projects/<proyecto>/memory/; el comando /memory las lista y permite editarlas o desactivarlas. Se trabaja en 05.2.'],
    ['Este mismo proyecto', 'La academia que estás usando arrancó así: CLAUDE.md, permisos que prohíben borrar en masa y leer .env, un hook que comprueba cada archivo JavaScript y git desde el primer día. Lo verás en 05.A1.'],
  ],
  glosario: [
    ['Claude Code', 'Agente de programación de Anthropic que trabaja dentro de una carpeta de tu ordenador: lee y edita archivos, ejecuta comandos y comprueba.'],
    ['Terminal (CLI)', 'Ventana de solo texto en la que se escriben órdenes; en Windows suele ser PowerShell y en macOS, Terminal.'],
    ['Superficie', 'Sitio desde el que usas Claude Code: terminal, editor, app de escritorio o web. Todas usan el mismo motor.'],
    ['Comando de barra', 'Orden que se escribe dentro de Claude Code empezando por «/», como /init o /clear.'],
    ['Esqueleto', 'Estructura inicial de un proyecto: carpetas, archivos de instrucciones, git y permisos.'],
    ['Reproducibilidad', 'Que un análisis dé el mismo resultado partiendo de los mismos originales y pasos.'],
    ['.gitignore', 'Lista de archivos y carpetas que git no debe subir al repositorio.'],
    ['Defensa en profundidad', 'Varias barreras independientes, para que si una falla otra siga protegiendo.'],
  ],
  fuentes: [
    ['Claude Code · Overview', 'https://code.claude.com/docs/en/overview'],
    ['Claude Code · Quickstart', 'https://code.claude.com/docs/en/quickstart'],
    ['Claude Code · Advanced setup', 'https://code.claude.com/docs/en/setup'],
    ['Claude Code · Terminal guide for new users', 'https://code.claude.com/docs/en/terminal-guide'],
    ['Claude Code · How Claude remembers your project (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
    ['Claude Code · Security', 'https://code.claude.com/docs/en/security'],
    ['Claude Code · Data usage', 'https://code.claude.com/docs/en/data-usage'],
    ['Claude Code · Desktop quickstart', 'https://code.claude.com/docs/en/desktop-quickstart'],
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
  ],
};
