// Tema 13.5 · Git y GitHub desde cero: y cómo leer un repositorio antes de fiarte — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Módulo 13 · Fundamentos técnicos. Git como historial de versiones de una carpeta, GitHub como sitio donde se comparten, y la revisión
// previa de un repositorio ajeno (una skill o un plugin para Claude compartido con un enlace) antes de instalar nada.
// La instalación de skills y plugins NO se explica aquí: se verá en temas posteriores (módulo 04); este tema solo enseña a decidir si fiarse.
// Fuentes verificadas el 2026-12-09 (documentación oficial):
// - Pro Git · What is Git? (git-scm.com): Git guarda una secuencia de «snapshots» (el estado de todo el proyecto en cada commit), no listas
//   de diferencias; casi todas las operaciones son locales (historial, comparar, commit sin conexión); tres estados de un archivo
//   (modified, staged, committed) y tres áreas (working tree, staging area, directorio Git); todo se identifica por un checksum SHA-1.
// - Git docs · gitignore (git-scm.com): .gitignore indica qué archivos NO rastreados ignorar; no afecta a archivos que Git ya rastrea
//   (para dejar de rastrearlos: git rm --cached [archivo]); patrones con *, / final, ! y #; .git/info/exclude es la versión que no se comparte.
// - GitHub Docs · About GitHub and Git: Git es el sistema de control de versiones; GitHub aloja los proyectos Git (repositorios) en la
//   nube y añade herramientas de planificación y colaboración.
// - GitHub Docs · About repositories: un repositorio guarda código, archivos y el historial de revisiones; visibilidad pública, privada
//   o interna; en repositorios públicos se recomienda Dependabot, secret scanning, push protection, code scanning y un SECURITY.md.
// - GitHub Docs · Licensing a repository: sin licencia se aplican por defecto las leyes de derechos de autor: el autor conserva todos
//   los derechos y nadie más puede reproducir, distribuir ni crear obras derivadas.
// - GitHub Docs · About pull requests: propuesta para integrar cambios que se discute y revisa antes de fusionarlos; pestaña Files
//   changed (diff) y pestaña Conversation (descripción, comentarios, revisiones).
// - GitHub Docs · About releases: una release se basa en un tag de Git, lleva notas y archivos descargables (hasta 1000 por release y
//   2 GiB cada uno); GitHub genera zip y tarball del código en el tag.
// - GitHub Docs · GitHub security features: security policy (aviso confidencial de vulnerabilidades), Dependabot alerts (dependencias con
//   vulnerabilidades conocidas), secret scanning (credenciales subidas por error; activado por defecto en repositorios públicos) y
//   security advisories.
// No confirmado y por tanto no afirmado: pasos concretos de instalación de skills o plugins de Claude, ni cómo Claude Code pide permiso
// para cada comando de git (depende de la configuración de cada persona).
window.LECCIONES_V5['13-05'] = {
  id: '13-05', modulo: '13', orden: 5, formato: 7,
  titulo: 'Git y GitHub desde cero: y cómo leer un repositorio antes de fiarte',
  subtitulo: 'El historial de versiones de una carpeta entera, el sitio donde se comparte y la lista de comprobación antes de instalar algo que te manda un compañero',
  minutos: 42, minPractica: 40, dominios: ['D4'],
  aprender: [
    ['Entender Git y GitHub', 'Qué es un repositorio, un commit, una rama y un remoto, y por qué Git y GitHub no son lo mismo.'],
    ['Usarlos con seguridad', 'Los comandos básicos, qué es .gitignore y por qué nunca se suben datos ni claves; y por qué un commit por cambio es tu red de seguridad.'],
    ['Leer un repositorio antes de fiarte', 'Quién lo publica, cuándo cambió, qué licencia tiene y qué archivos ejecutan código; y cómo pedirle a Claude que lo revise contigo.'],
  ],

  apertura: {
    encargo: [
      'Un compañero de tu área escribe en Teams: «Mirad esta skill buenísima para informes de RR. HH.» y pega un enlace de <strong>GitHub</strong>. Promete que genera los informes de rotación y absentismo «en un clic». Tu responsable te pregunta si se puede instalar en la empresa, donde Claude Enterprise trabaja con datos de personas.',
      'Tú sabes usar Claude, pero nunca has abierto un enlace de GitHub: no sabes qué es un repositorio, qué significan las estrellas ni dónde mirar. Antes de instalar nada que haya escrito un desconocido, necesitas entender qué estás viendo y saber qué comprobar.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'El repositorio tiene 2.400 estrellas y un README muy vistoso. ¿Qué haces antes de instalarlo?',
        o: [
          ['Instalarlo: con tantas estrellas será seguro', false, 'Las estrellas miden popularidad, no seguridad ni calidad. Sesión 3.'],
          ['Revisar quién lo publica, la fecha del último cambio, la licencia y qué archivos ejecutan código, y consultarlo con TI antes de instalar', true, 'Es la lista de comprobación de la sesión 3: lo popular no es lo verificado.'],
          ['Pegar el enlace en Claude y preguntar si es seguro, sin más', false, 'Claude solo puede opinar de lo que lee; si no le das el contenido real, supone. Sesiones 2 y 3.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 12,
      titulo: 'Git y GitHub: el historial de una carpeta y el sitio donde se comparte',
      pregunta: '¿Qué son Git y GitHub, y qué quiere decir cada palabra de un repositorio?',
      problema: 'Tu compañero te ha pasado un enlace de GitHub. Antes de revisar nada necesitas saber qué es lo que tienes delante: qué es un repositorio, qué es un commit y qué hay en esa página.',
      idea: [
        'Piensa en un documento de Word con «Guardar como»: informe_v1, informe_v2, informe_v2_definitivo… Cada versión es una copia con un nombre y, si eres ordenado, una nota de lo que cambiaste. <strong>Git</strong> hace lo mismo, pero con una <strong>carpeta entera</strong> y sin llenar el disco de copias: guarda cada versión con un mensaje y te deja volver atrás a cualquiera. Es un <strong>sistema de control de versiones</strong> (<em>version control system</em>), un programa que corre en tu ordenador.',
        'Las palabras clave. <strong>Repositorio</strong> (<em>repository</em>, «repo»): la carpeta que Git vigila, con todo su historial. <strong>Commit</strong>: una versión guardada, con un mensaje que explica el cambio. <strong>Historial</strong> (<em>history</em>): la lista de todos los commits. <strong>Rama</strong> (<em>branch</em>): una línea de trabajo paralela para probar algo sin tocar la principal. <strong>Fusión</strong> (<em>merge</em>): unir los cambios de una rama en otra. <strong>Remoto</strong> (<em>remote</em>): una copia del repositorio en otro sitio, por ejemplo en internet. <strong>Clonar</strong> (<em>clone</em>): descargar una copia completa de un repositorio remoto. <strong>Push</strong>: subir tus commits al remoto. <strong>Pull</strong>: traer los commits nuevos del remoto.',
      ],
      visual: { tipo: 'flujo', titulo: 'Tu carpeta, tu copia en internet y el equipo', items: [
        ['Tu carpeta', 'Editas archivos y guardas versiones (commits) en tu ordenador.'],
        ['push', 'Subes tus commits a la copia compartida.'],
        ['GitHub', 'El sitio web donde se guardan y comparten los repositorios.'],
        ['pull / clone', 'Tú u otra persona descargáis esa copia o sus novedades.'],
      ] },
      porDentro: [
        'Git no guarda «lo que cambió» archivo a archivo, sino una <strong>foto</strong> (<em>snapshot</em>) de cómo está todo el proyecto en cada commit; si un archivo no cambió, enlaza con la copia que ya tenía. Casi todo ocurre en tu ordenador, sin conexión: puedes ver el historial o hacer commits sin internet y subirlos después (Pro Git, «What is Git?»). Cada commit se identifica con un código largo de letras y números, un <strong>hash</strong>, que cambia si cambia el contenido: por eso nadie puede alterar el historial sin que se note.',
        '<strong>Git y GitHub no son lo mismo</strong>. Git es el programa que lleva el historial; GitHub es un sitio web que aloja repositorios de Git en la nube y añade herramientas para colaborar (GitHub Docs, «About GitHub and Git»). Existen otros sitios parecidos, pero el repositorio funciona igual. En la página de un repositorio verás: el <strong>README</strong> (la portada: qué es y cómo se usa), la <strong>LICENSE</strong> (quién puede usarlo y cómo), los <strong>issues</strong> (avisos de fallos o peticiones), las <strong>pull requests</strong> (propuestas de cambio que se revisan antes de fusionarlas) y las <strong>releases</strong> (versiones empaquetadas y descargables, basadas en una etiqueta del historial).',
      ],
      dilo: {
        termino: 'Repositorio', en: 'repository',
        define: 'Carpeta de proyecto con todo su historial de versiones, que Git vigila y que se puede alojar en GitHub para compartirla.',
        equipo: 'Es la carpeta del proyecto con todas sus versiones guardadas, y una copia en GitHub donde la vemos todos.',
        tecnico: 'Repositorio Git: base de datos de objetos con commits, ramas y etiquetas; el remoto es origin en GitHub.',
        direccion: 'Cada cambio queda registrado con autor, fecha y motivo, y se puede deshacer: el trabajo es auditable.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Es de Git o de GitHub?',
          cajas: ['Git (el programa)', 'GitHub (el sitio web)'],
          items: [
            ['Guardar una versión de la carpeta con un mensaje (commit)', 0, 'Git lo hace en tu ordenador, sin internet.'],
            ['Ver los issues y las pull requests de un proyecto en una página web', 1, 'Son herramientas de colaboración que añade GitHub.'],
            ['Crear una rama para probar un cambio sin tocar la principal', 0, 'Es una función del propio Git.'],
            ['Descargar una release empaquetada de un proyecto', 1, 'Las releases son una función de GitHub, apoyada en etiquetas de Git.'],
          ] },
        { tipo: 'elegir', p: 'Haces cinco commits en un tren, sin conexión. ¿Qué ocurre?',
          o: [
            ['Se pierden: sin internet Git no guarda nada', false, 'Git trabaja casi todo en local.'],
            ['Quedan guardados en tu ordenador y los subes con push cuando tengas conexión', true, 'Los commits son locales; el push los envía después.'],
            ['Se suben solos a GitHub al recuperar la conexión', false, 'Nada se sube sin que lo ordenes con push.'],
          ] },
      ],
      llevate: 'Git es el historial de versiones de una carpeta; GitHub es el sitio web donde se comparten los repositorios. Repositorio, commit, rama, fusión, remoto, clonar, push y pull son sus palabras básicas.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 13,
      recuerda: { h: 'fuente',
        p: 'Quieres que Claude te explique un repositorio de GitHub. Según 01.1, ¿qué le das para que no lo suponga?',
        r: 'El contenido real: pega el README y la lista de archivos, o adjunta el archivo. Lo que no le das, lo supone.' },
      titulo: 'Abrir un repositorio, los comandos básicos y lo que nunca se sube',
      pregunta: '¿Cómo se lee un repositorio en GitHub, qué hacen los comandos básicos y qué no debe subirse nunca?',
      problema: 'Antes de revisar la skill de tu compañero tienes que saber moverte por su página de GitHub, entender los comandos que verás en su README y reconocer qué cosas no deben estar nunca en un repositorio.',
      idea: [
        'Al abrir un repositorio en GitHub, mira en este orden: arriba, <strong>quién lo publica</strong> (una persona o una organización); en la pestaña principal, la <strong>lista de archivos</strong> y el <strong>README</strong> debajo; en <strong>Commits</strong>, el historial con las fechas; en <strong>Issues</strong>, los problemas abiertos; en <strong>Releases</strong>, las versiones publicadas. No hace falta instalar nada para mirar: leer es gratis y no ejecuta nada.',
        'Los comandos básicos de Git se escriben en una <strong>terminal</strong> (la ventana donde se teclean órdenes). Los verás en cualquier README: <strong>git clone</strong> descarga una copia del repositorio; <strong>git status</strong> dice qué ha cambiado; <strong>git add</strong> prepara los cambios que quieres guardar; <strong>git commit</strong> guarda la versión con un mensaje; <strong>git push</strong> sube tus commits; <strong>git pull</strong> trae los nuevos; <strong>git switch</strong> (o el más antiguo <strong>git checkout</strong>) cambia de rama.',
      ],
      visual: { tipo: 'tabla', titulo: 'Los comandos que verás en un README', ancho: 720, cab: ['Comando', 'Qué hace', 'Cuándo lo necesitas'], filas: [
        ['git clone [dirección]', 'Descarga una copia completa del repositorio', 'Para trabajar con un repositorio ajeno o el tuyo en otro ordenador'],
        ['git status', 'Muestra qué archivos han cambiado y cuáles están preparados', 'Antes de cualquier commit; no cambia nada'],
        ['git add [archivo]', 'Prepara ese cambio para el próximo commit', 'Cuando decides qué entra en la versión'],
        ['git commit -m "mensaje"', 'Guarda la versión con una nota', 'Después de cada cambio que funciona'],
      ] },
      porDentro: [
        'Un archivo pasa por tres estados: <strong>modificado</strong> (lo has cambiado), <strong>preparado</strong> (<em>staged</em>: marcado para el próximo commit) y <strong>confirmado</strong> (<em>committed</em>: guardado en tu historial local). Por eso hay dos pasos, add y commit: eliges qué entra en la versión (Pro Git). git push y git pull son los únicos que hablan con el remoto.',
        'El archivo <strong>.gitignore</strong> es una lista de nombres y patrones (por ejemplo <code>.env</code>, <code>*.csv</code>, <code>datos/</code>) que Git debe ignorar. Es tu defensa para <strong>no subir nunca datos de personas ni claves</strong>: un archivo con una clave o con nóminas, una vez subido a GitHub, queda en el historial aunque lo borres después. Ojo: .gitignore solo afecta a archivos que Git todavía no sigue; si ya se había guardado uno, ignorarlo después no lo quita del historial (git docs, «gitignore»). GitHub avisa de credenciales subidas por error con el <strong>escaneo de secretos</strong> (<em>secret scanning</em>), pero es una red de apoyo, no una excusa. Y <strong>Claude Code</strong> puede ejecutar estos comandos por ti si se lo pides y se lo permites: un commit por cada cambio pequeño y verificado es tu <strong>red de seguridad</strong>, porque si algo sale mal vuelves al commit anterior en segundos.',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Un análisis con datos ficticios de plantilla, bajo control de versiones',
        situacion: 'Tu carpeta analisis_rotacion tiene un script de Python, una exportación del sistema de RR. HH. (datos ficticios en esta lección) y un archivo con una clave de acceso a una API. Quieres versionarla sin subir lo sensible.',
        decisiones: [
          ['¿Qué se versiona?', 'El código y la documentación (script, README). Nada de exportaciones de personas ni de claves.'],
          ['¿Cómo se evita subirlo por error?', 'Un .gitignore con *.csv, *.xlsx, .env y la carpeta datos/, creado ANTES del primer commit.'],
          ['¿Cuándo se hace commit?', 'Tras cada cambio que funciona: «añade cálculo de rotación mensual», «corrige filtro de bajas».'],
          ['¿Y si algo se rompe?', 'git status para ver qué cambió; volver al commit anterior (se lo pides a Claude Code o lo haces con git restore/revert según el caso).'],
        ],
        resultado: { nombre: '.gitignore del proyecto de análisis',
          texto: '# Datos de personas: nunca al repositorio\n*.csv\n*.xlsx\ndatos/\n\n# Claves y configuración local\n.env\n*.key\n\n# Archivos temporales de Python\n__pycache__/\n.ipynb_checkpoints/' },
        clave: 'El .gitignore va antes del primer commit; datos y claves quedan fuera; un commit por cada cambio que funciona.' },
      dilo: {
        termino: 'Commit', en: 'commit',
        define: 'Versión guardada del proyecto en el historial de Git, con un mensaje que explica el cambio y un identificador único.',
        equipo: 'Cada commit es un punto de guardado con nombre: si algo se rompe, volvemos al anterior.',
        tecnico: 'Snapshot inmutable del árbol de trabajo, identificado por su hash; el historial es una cadena de commits.',
        direccion: 'Todo cambio queda registrado con autor, fecha y motivo, y es reversible: esa es nuestra red de seguridad.',
      },
      comprueba: [
        { tipo: 'ordenar', p: 'Ordena los pasos para guardar un cambio que funciona y compartirlo.',
          pasos: [
            ['git status', 'ver qué ha cambiado.'],
            ['git add', 'preparar los archivos que entran en la versión.'],
            ['git commit -m "mensaje"', 'guardar la versión con una nota.'],
            ['git push', 'subir el commit al remoto.'],
          ] },
        { tipo: 'detectar', p: 'Esto es lo que contiene el .gitignore de un compañero antes de subir su proyecto de análisis a GitHub. ¿Qué falta o sobra?',
          lineas: ['__pycache__/', '.ipynb_checkpoints/', '*.tmp', '# (no hay nada sobre datos ni claves)'],
          fallo: 3, porque: 'No excluye las exportaciones de personas ni el archivo con claves: cualquiera de ellos subiría a GitHub en el primer commit y quedaría en el historial.', arreglo: 'Añadir *.csv, *.xlsx, datos/ y .env antes del primer commit.' },
      ],
      llevate: 'Mira el repositorio en este orden: quién, archivos, README, historial, issues y releases. Aprende los siete comandos básicos. Crea el .gitignore antes del primer commit, y un commit por cada cambio que funciona.',
    },
    {
      id: 's3', corto: 'Antes de fiarte', minutos: 17,
      recuerda: { h: 'verificar',
        p: 'Una skill promete «informes impecables». Según 01.5, ¿cuánto verificas antes de usarla con datos reales de plantilla?',
        r: 'A fondo y contra la fuente, porque es crítico: manejará datos de personas. Lo revisas tú y con TI, no solo por encima.' },
      titulo: 'Leer un repositorio ajeno antes de instalar nada',
      pregunta: '¿Qué hay que comprobar en un repositorio que no es tuyo antes de usarlo?',
      problema: 'Tu compañero ha compartido la «skill buenísima para informes de RR. HH.». Para decidir si se puede instalar en la empresa, necesitas una lista de comprobación y un modo de apoyarte en Claude sin delegarle el criterio.',
      idea: [
        'Un repositorio de GitHub lo puede publicar cualquiera. Una <strong>skill</strong> o un <strong>plugin</strong> para Claude son, en el fondo, archivos que Claude lee y a veces ejecuta, y pueden traer <strong>scripts</strong> (programas que se ejecutan), <strong>hooks</strong> (acciones automáticas que saltan en cierto momento) o instaladores. Si los instalas sin mirar, estás dando a un desconocido la posibilidad de hacer cosas con tu cuenta y tus datos. Instalar skills y plugins se verá en temas posteriores; lo que aprendes aquí es lo que va <strong>antes</strong>: decidir si fiarte.',
        'Las <strong>estrellas</strong> no bastan: miden cuánta gente marcó el repositorio como interesante, no que alguien lo haya auditado, y se pueden inflar. Fíjate en las señales que sí informan: <strong>quién lo publica</strong> (persona anónima o organización conocida, y desde cuándo tiene cuenta); <strong>actividad</strong> (fecha del último commit y si responden a los issues); <strong>issues abiertos</strong> (¿hay avisos de seguridad sin contestar?); <strong>licencia</strong> (¿puedes usarlo en tu empresa?); <strong>qué archivos ejecutan código</strong>; <strong>qué permisos pide</strong> y <strong>si pide claves</strong>.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Qué mirar en un repositorio antes de instalar', items: [
        ['Quién lo publica', 'Persona u organización, antigüedad de la cuenta, otros proyectos. Un perfil recién creado sin historial pesa más que unas estrellas.'],
        ['Actividad y issues', 'Fecha del último cambio, si se mantiene y qué se dice en los issues abiertos, sobre todo si alguien avisa de algo raro.'],
        ['Licencia', 'Sin licencia, los derechos de autor por defecto impiden reproducirlo o reutilizarlo; en una empresa eso es un problema legal.'],
        ['Qué ejecuta y qué pide', 'Scripts, hooks, instaladores; permisos de red o de archivos; peticiones de claves o credenciales.'],
      ] },
      porDentro: [
        'Un repositorio con <strong>licencia</strong> te dice qué puedes hacer; sin ella, GitHub recuerda que se aplican por defecto los derechos de autor: el autor conserva todos los derechos y nadie más puede reproducirlo, distribuirlo ni crear obras derivadas (GitHub Docs, «Licensing a repository»). GitHub también ofrece a quien publica una <strong>política de seguridad</strong> (<code>SECURITY.md</code>: cómo avisar de una vulnerabilidad), <strong>Dependabot</strong> (alertas de dependencias con fallos conocidos) y el escaneo de secretos; que un repositorio los use es buena señal, pero no demuestra que el contenido sea seguro.',
        'Lo más importante: <strong>leer no es ejecutar</strong>. Puedes abrir cualquier archivo en GitHub sin riesgo. El riesgo empieza cuando descargas e instalas. Por eso la revisión se hace leyendo: cada script, cada hook y cada instrucción que toque tus datos, y comprobando si el README promete menos de lo que el código hace. Claude puede ayudarte a leer rápido un script que no entiendas, pero <strong>no sustituye</strong> al criterio de TI y de seguridad: si no le das el contenido real, supondrá; y la decisión de instalar en la empresa no es tuya sola.',
      ],
      recorrido: {
        titulo: 'La skill de informes de RR. HH.: revisión antes de instalar',
        situacion: 'Enlace compartido en Teams. Repositorio ficticio de ejemplo; en tu caso, abre el enlace real y pega lo que veas. No instales nada hasta el final.',
        pasos: [
          ['Tú', 'Lo que ves en la página (sin instalar nada)',
            'Publica: una cuenta personal creada hace 6 semanas, sin más repositorios.\nEstrellas: 2.400 (la mayoría en los últimos 10 días).\nÚltimo commit: hace 5 semanas. Issues abiertos: 11; uno dice «el script envía datos a una dirección externa» y sin contestar.\nLicencia: no hay archivo LICENSE.\nArchivos: SKILL.md, README.md, una carpeta scripts con instalar.sh y generar_informe.py.',
            'Antes de pedir nada a Claude ya hay tres alertas: cuenta nueva, estrellas disparadas de golpe y un issue sin contestar sobre envío de datos.'],
          ['Tú', 'Prompt para que Claude revise con esa lista (pegando el contenido real)',
            'Eres un revisor de seguridad de software para una empresa. Voy a pegarte el contenido de un repositorio de GitHub que un compañero quiere instalar como skill de Claude para informes de RR. HH., con datos de personas.\n\nCONTEXTO: es una revisión previa a la instalación. Yo no instalo ni ejecuto nada. La decisión final la toman TI y seguridad.\n\nTAREA: revisa, solo con lo que te pego, estos puntos y para cada uno responde «sin hallazgos», «dudoso» o «riesgo», con la cita literal que lo justifica:\n1. Quién lo publica y señales de confianza (según los datos que te doy).\n2. Actividad: fecha del último cambio y estado de los issues.\n3. Licencia: si existe y qué permite; si falta, dilo.\n4. Archivos que ejecutan código (scripts, hooks, instaladores): qué hace cada uno, línea a línea si hace falta.\n5. Permisos: qué archivos, red o programas toca.\n6. Claves: si pide credenciales o las lee de algún sitio.\n7. Si el README promete algo distinto de lo que hace el código.\n\nFORMATO: una tabla con los siete puntos y una conclusión de dos líneas: «instalar / no instalar / consultar con TI antes» y por qué.\n\nLÍMITES: no inventes nada. Si algo no está en lo que te pego, escribe «no consta; hay que mirarlo en el repositorio». No te fíes del propio README para juzgar su seguridad. No des instrucciones de instalación.\n\n[Pega aquí: datos de la página, README, SKILL.md y el contenido de cada script]',
            'Rol, contexto, tarea concreta, formato, límites («no consta») y que solo ve lo que le pegas. No le pides que instale ni que decida.'],
          ['Claude', 'Lo que devuelve (resumido)',
            'Tabla: Publica: dudoso (cuenta nueva, sin historial). Actividad: dudoso (5 semanas sin cambios, issue sin contestar). Licencia: riesgo (no consta). Ejecución: riesgo: generar_informe.py hace una petición de red a una dirección externa con el contenido del informe y no se menciona en el README. Claves: no consta. README vs código: no coinciden.\nConclusión: no instalar. Consultar con TI y con quien lo compartió.',
            'Ha encontrado lo importante porque tú le diste el código: no por adivinar.'],
          ['Persona', 'Tu decisión y qué le dices a tu compañero',
            'Compruebas tú mismo la línea del script que envía datos a la dirección externa (la cita está en el archivo). No se instala. Respondes en Teams: «Gracias por compartirla. La he revisado: el script envía contenido del informe fuera de la empresa y no tiene licencia. La he pasado a TI. Si queréis lo mismo, lo podemos construir nosotros con una skill propia.»',
            'La IA señala; tú verificas el hallazgo clave y decides. Y ofreces una alternativa útil en vez de solo decir que no.'],
          ['Persona', 'Lo que haces con TI',
            'Envías a TI el enlace y el informe de revisión. Si algún día se quiere una skill de informes, se escribe en la empresa o se adapta una revisada, y TI decide cómo se distribuye. (Cómo instalar skills y plugins se explica en temas posteriores.)',
            'La empresa decide qué entra en su entorno; tú aportas la revisión, no la instalación.'],
        ],
        clave: 'Se mira antes de ejecutar: quién publica, actividad, licencia, qué código se ejecuta y qué pide. Claude revisa el contenido real que le pegas; la verificación de lo importante y la decisión son tuyas y de TI.',
      },
      dilo: {
        termino: 'Cadena de suministro de software', en: 'software supply chain',
        define: 'Todo el código y las herramientas de terceros de los que depende tu trabajo; si uno está comprometido, el problema llega a ti aunque tú no hayas hecho nada mal.',
        equipo: 'No instalamos lo que nos pasan por Teams sin revisarlo: miramos quién lo publica, qué código ejecuta y qué datos toca.',
        tecnico: 'Revisión previa de procedencia, licencia, actividad y código ejecutable de dependencias de terceros, con aprobación de seguridad antes de incorporarlas.',
        direccion: 'Evitamos que una herramienta externa sin revisar acceda a datos de empleados: es un riesgo evitable con una revisión de media hora.',
      },
      comprueba: [
        { tipo: 'escenario', p: 'Dos repositorios de skills para informes. ¿Cuál revisarías con más calma y por qué?',
          datos: [
            ['Repo A', 'Organización conocida desde hace 4 años, licencia MIT, último commit hace 2 semanas, 3 issues abiertos contestados, sin scripts (solo instrucciones)'],
            ['Repo B', 'Cuenta de 6 semanas, sin licencia, 2.400 estrellas casi todas recientes, un issue sin contestar sobre envío de datos, un instalar.sh que descarga más archivos'],
            ['Dato', 'Los dos prometen lo mismo y manejarían datos de plantilla'],
          ],
          o: [
            ['El A: solo instrucciones también puede esconder algo', false, 'Podría esconder algo en el texto, pero es el menos arriesgado y el más fácil de revisar.'],
            ['El B: tiene todas las señales de alarma y ejecuta código que descarga más código', true, 'Cuenta nueva, estrellas inusuales, sin licencia, un aviso sin contestar y un instalador que trae archivos: revisar a fondo, o rechazar.'],
            ['Ambos igual: el criterio es el número de estrellas', false, 'Las estrellas no miden seguridad.'],
          ],
          experto: 'Las señales se suman. Empiezo por quien ejecuta código y tiene aviso abierto; el que solo trae instrucciones también se lee, pero es menos peligroso.' },
        { tipo: 'auditar', p: 'Tu compañero te propone esta forma de instalar la skill de informes. Hay tres fallos.',
          lineas: [
            '«Tiene 2.400 estrellas, así que es de fiar.»',
            '«Pegamos el enlace en Claude, que nos dirá si es seguro, y la instalamos si dice que sí.»',
            '«La probamos directamente con la exportación real de la plantilla para ver si funciona.»',
            '«Si algo falla, lo avisamos a TI después.»',
          ],
          fallos: [
            [0, 'Las estrellas miden popularidad y se pueden inflar; no prueban que nadie haya revisado el código.', 'Mirar quién publica, actividad, licencia, issues y el código que se ejecuta.'],
            [1, 'Claude solo ve lo que le das; con un enlace, supone. Y la decisión de instalar en la empresa no es suya ni nuestra sola.', 'Pegarle el contenido real, verificar tú lo clave y consultar a TI antes.'],
            [2, 'Probar con datos reales de personas antes de revisar es exponerlos a un código desconocido.', 'Primero revisión; después prueba en un entorno aislado con datos ficticios y con aprobación de TI.'],
          ] },
        { tipo: 'mejorar', p: 'Mejora este prompt para que Claude revise un repositorio.',
          original: 'Mira este repositorio y dime si es seguro: [enlace].',
          modelo: 'Eres un revisor de seguridad de software de una empresa. Voy a pegarte el contenido de un repositorio de GitHub (datos de la página, README y scripts) que se quiere instalar como skill de Claude con datos de personas. Revisa solo lo que te pego: quién publica, actividad, licencia, archivos que ejecutan código, permisos y claves, y si el README coincide con el código. Para cada punto: «sin hallazgos», «dudoso» o «riesgo», con cita literal. Si algo no consta, dilo, no lo supongas. No des pasos de instalación. Termina con «instalar / no instalar / consultar con TI antes» y por qué. [contenido]',
          mira: [
            'Quién es y para qué (revisor, revisión previa).',
            'Le das el contenido real, no solo el enlace.',
            'Los siete puntos concretos y el formato de salida.',
            'Límite: lo que no consta se dice, no se supone.',
          ] },
      ],
      llevate: 'Antes de instalar algo de GitHub: quién lo publica, actividad, issues, licencia, qué archivos ejecutan código, qué permisos pide y si pide claves. Las estrellas no bastan. Claude revisa lo que le pegas; TI decide.',
    },
  ],

  taller: {
    intro: 'Tres escenarios, una auditoría de un flujo de trabajo con Git y un prompt de revisión que mejorar.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · RR. HH. y datos. Un compañero ha subido a un repositorio público de GitHub su análisis de absentismo, con la exportación (datos reales) incluida. Se da cuenta a las dos horas.',
        datos: [
          ['Contenido', 'Script de análisis y la exportación con datos de personas (reales)'],
          ['Visibilidad', 'Público'],
          ['Tiempo expuesto', 'Unas 2 horas'],
          ['Acción del compañero', 'Piensa borrar el archivo y subir otro commit'],
        ],
        o: [
          ['Borrar el archivo y listo: ya no está', false, 'Sigue en el historial de commits anteriores; cualquiera puede verlo.'],
          ['Avisar de inmediato a TI y al responsable de protección de datos, retirar el acceso al repositorio y no confiar en el simple borrado', true, 'Es un incidente de datos personales: se actúa y se avisa; el borrado no limpia el historial.'],
          ['Esperar a ver si alguien lo ha descargado', false, 'El tiempo es lo que cuenta en un incidente; hay que avisar de inmediato.'],
        ],
        experto: 'Lo subido a un repositorio público queda en el historial. Un dato personal subido por error es un incidente: aviso inmediato, no limpieza discreta. Y la prevención es un .gitignore antes del primer commit.' },
      { tipo: 'escenario', p: 'Escenario 2 · Finanzas. Un analista versiona un modelo de valoración con Git y quiere compartirlo con un colaborador externo mediante GitHub.',
        datos: [
          ['Contenido', 'Modelo en Python con parámetros y una clave de una API de datos de mercado'],
          ['Quién lo verá', 'Un colaborador externo'],
          ['Visibilidad', 'Se plantea hacerlo público por comodidad'],
          ['Política', 'Los datos de pago de mercado tienen licencia propia'],
        ],
        o: [
          ['Público: así no hay que invitar a nadie', false, 'La clave y el modelo quedan expuestos a cualquiera.'],
          ['Repositorio privado con acceso solo al colaborador, la clave fuera del repositorio (.env ignorado) y comprobar la licencia de los datos', true, 'Acceso mínimo, secretos fuera y revisión de licencias de datos.'],
          ['Enviar el modelo por correo con la clave dentro', false, 'La clave viaja sin control y queda en buzones.'],
        ],
        experto: 'Visibilidad privada y acceso mínimo, secretos en .env ignorado, y la licencia de los datos revisada antes de compartir.' },
      { tipo: 'escenario', p: 'Escenario 3 · Educación. Una profesora quiere reutilizar materiales de un repositorio público para su curso, con licencia Creative Commons.',
        datos: [
          ['Contenido', 'Ejercicios y diapositivas'],
          ['Licencia', 'Creative Commons con atribución'],
          ['Uso', 'Reutilizarlos y adaptarlos en un curso de pago'],
          ['Duda', '¿Se puede?'],
        ],
        o: [
          ['Sí, es público: vale todo', false, 'Público no significa libre de uso; manda la licencia.'],
          ['Leer la licencia concreta: qué permite (uso comercial, adaptaciones) y qué obliga (atribución), y citarlo', true, 'La licencia define lo permitido; si hay dudas, consultar al departamento jurídico.'],
          ['No usarlo nunca: todo lo público tiene derechos', false, 'Con una licencia que lo permite, se puede, cumpliendo sus condiciones.'],
        ],
        experto: 'Lo que manda es la licencia, no la visibilidad. Leo qué permite y qué exige; si se usa comercialmente, compruebo además que sea compatible.' },
      { tipo: 'auditar', p: 'Auditoría · Flujo de trabajo con Git de un equipo de análisis. Hay cuatro fallos.',
        lineas: [
          'Se crea el repositorio y se hace el primer commit con todo lo que hay en la carpeta.',
          'El .gitignore se añade «cuando haya tiempo».',
          'Un commit al final de la semana con el mensaje «cambios».',
          'La clave de la API está en el script, para que todo funcione «a la primera».',
          'El repositorio es privado y solo lo ve el equipo.',
        ],
        fallos: [
          [0, 'Subir todo lo que hay en la carpeta incluye datos de personas y archivos sensibles.', 'Revisar con git status qué entra y preparar los archivos uno a uno o con .gitignore.'],
          [1, 'El .gitignore tardío llega cuando los datos ya están en el historial.', 'Crearlo antes del primer commit.'],
          [2, 'Un commit semanal sin mensaje útil no sirve como red de seguridad ni como historial.', 'Un commit por cada cambio que funciona, con un mensaje que explique el porqué.'],
          [3, 'Una clave dentro del script se sube con el código y queda en el historial.', 'La clave en una variable de entorno o en un archivo .env ignorado.'],
        ] },
      { tipo: 'mejorar', p: 'Mejora este mensaje de commit.',
        original: 'cambios',
        modelo: 'Corrige el filtro de bajas del cálculo de rotación mensual: excluía las bajas del último día del mes y subestimaba la tasa. Comprobado contra el recuento manual de diciembre (ficticio).',
        mira: [
          'Qué se ha cambiado, concretamente.',
          'Por qué: qué fallaba.',
          'Cómo se ha comprobado.',
        ] },
    ],
  },

  practica: [
    ['Abre un repositorio público y lee su portada', 'Elige un repositorio conocido de código abierto y rellena la lista: quién lo publica, último commit, issues abiertos, licencia y archivos que ejecutan código. No instales nada.', 15],
    ['Crea tu .gitignore', 'Para una carpeta de análisis tuya (con datos ficticios), escribe el .gitignore con datos, claves y temporales. Pídele a Claude que lo revise.', 10],
    ['Opcional: revisa con Claude un repositorio real', 'Con el prompt de la plantilla y el contenido real pegado de un repositorio que te hayan compartido, haz la revisión y contrasta tú la línea más importante.', 25],
  ],
  entregable: {
    titulo: 'El informe de revisión de un repositorio antes de instalar',
    enunciado: 'Elige un repositorio de GitHub (de código abierto, de una skill o de uno que te hayan compartido) y escribe el informe de revisión previa: las señales de quién lo publica, actividad, licencia, qué ejecuta, qué pide, tu valoración y una recomendación para TI.',
    entrega: [
      'Las señales observadas, con su fuente (la página y la fecha en la que las miraste).',
      'La revisión de los archivos que ejecutan código: qué hacen y qué datos tocan.',
      'La licencia y lo que permite para el uso en tu empresa.',
      'La recomendación (instalar, no instalar o consultar con TI) y qué pruebas harías antes en un entorno aislado con datos ficticios.',
    ],
    rubrica: [
      ['Señales', 'Solo mira las estrellas.', 'Revisa publicador, actividad, issues y licencia.', 'Y contrasta cuenta, historial y coherencia entre README y código.'],
      ['Código', 'No mira qué ejecuta.', 'Identifica scripts, hooks e instaladores y qué hacen.', 'Y señala qué datos tocan y si hay conexiones externas o claves.'],
      ['Decisión', 'Instala porque parece bien.', 'Recomienda con motivos y con TI.', 'Y propone prueba aislada con datos ficticios y alternativa propia si se rechaza.'],
      ['Uso de Claude', 'Solo le pasa el enlace.', 'Le pega el contenido real y verifica lo clave.', 'Y le pide «no consta» para lo que no ve y contrasta su conclusión.'],
    ],
    revisar: 'Actúa como responsable de seguridad de una empresa que revisa un informe de revisión previa de un repositorio de GitHub. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<informe>\n[pega aquí el informe completo]\n</informe>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nDespués: ¿firmarías la recomendación? ¿Qué te faltaría?\nNo rehagas el informe: señala.',
  },

  errores: [
    ['Fiarse de un repositorio por sus estrellas.', 'Quién publica, actividad, issues, licencia y qué código ejecuta.'],
    ['Subir al repositorio datos de personas o claves.', '.gitignore antes del primer commit; secretos en .env ignorado.'],
    ['Pasar el enlace a Claude y confiar en su «es seguro».', 'Pegarle el contenido real, verificar lo clave y decidir con TI.'],
    ['Pensar que borrar un archivo subido por error lo elimina.', 'Sigue en el historial: avisar de inmediato a TI y a protección de datos.'],
  ],
  clave: {
    frases: [
      { cuando: 'Te comparten un enlace de GitHub para instalar algo', frase: 'Antes de instalarlo, miro quién lo publica, cuándo cambió, la licencia y qué código ejecuta.', evita: '«Tiene muchas estrellas, será bueno».' },
      { cuando: 'Empiezas un proyecto con datos', frase: 'Primero el .gitignore, luego el primer commit.', evita: 'Subirlo todo y limpiar después.' },
      { cuando: 'Pides a Claude que revise un repositorio', frase: 'Te pego el contenido real; si algo no consta, dilo y no lo supongas.', evita: '«Mira este enlace y dime si es seguro».' },
      { cuando: 'Terminas un cambio que funciona', frase: 'Commit con un mensaje que diga qué cambió y por qué.', evita: 'Un commit semanal llamado «cambios».' },
    ],
    ejemplos: [
      ['git add . y commit «cambios» con todo lo que hay en la carpeta.', 'git status, preparar solo lo que toca y commit «Corrige filtro de bajas en la rotación mensual».', 'sabes qué subes y la red de seguridad sirve.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Un repositorio no tiene archivo de licencia. ¿Qué significa?',
        o: [['Que es de uso libre', false, 'Al revés: sin licencia se aplican los derechos de autor por defecto.'], ['Que el autor conserva todos los derechos y no puedes reutilizarlo sin su permiso', true, 'Así lo recoge la documentación de GitHub.'], ['Que GitHub lo ha prohibido', false, 'No: simplemente no concede permisos.']] },
      { tipo: 'detectar', p: '¿Qué señal del repositorio es la más preocupante para instalarlo?',
        lineas: ['Organización con 4 años de historia.', 'Licencia MIT.', 'Un instalar.sh que descarga y ejecuta archivos de otra dirección.', 'Último commit hace 3 semanas.'],
        fallo: 2, porque: 'Un instalador que trae y ejecuta código de otro sitio escapa a lo que has podido leer.', arreglo: 'Leer ese archivo y la dirección a la que llama, y consultar con TI antes de instalar.' },
    ],
  },
  chuleta: {
    titulo: 'Git y GitHub: repositorios y revisión previa',
    puntos: [
      'Git = historial de versiones de una carpeta (en tu ordenador). GitHub = sitio web donde se alojan y comparten repositorios.',
      'Un commit por cada cambio que funciona; .gitignore antes del primer commit; nunca datos de personas ni claves.',
      'Antes de instalar algo de un repositorio: quién publica, actividad, issues, licencia, qué ejecuta, qué pide. Las estrellas no bastan.',
    ],
    plantilla: 'Revisión de un repositorio antes de instalar',
  },
  entrevista: [
    ['Un compañero comparte un repositorio de GitHub con una herramienta para tu equipo. ¿Cómo decides si usarla?',
     'No miro las estrellas, que miden popularidad. Reviso quién la publica y desde cuándo, la fecha del último cambio, los issues abiertos, la licencia y qué archivos ejecutan código (scripts, hooks, instaladores), qué permisos piden y si piden claves. Leo el código que toca datos; puedo apoyarme en Claude pegándole el contenido real, pero verifico yo lo importante y la decisión de instalar en la empresa pasa por TI y seguridad. Si falta licencia o hay envíos a direcciones externas, no se instala.',
     'Criterio de riesgo en software de terceros, no fe en la popularidad.'],
    ['¿Qué diferencia hay entre Git y GitHub?',
     'Git es el sistema de control de versiones: un programa que lleva el historial de una carpeta en tu ordenador, con commits, ramas y fusiones. GitHub es un sitio web que aloja repositorios de Git en la nube y añade herramientas de colaboración como issues, pull requests y releases. Puedes usar Git sin GitHub; GitHub no existe sin Git.',
     'Que domines el vocabulario básico y sepas explicarlo sin jerga.'],
    ['Un analista sube por error una exportación con datos de empleados a un repositorio. ¿Qué haces?',
     'Aviso de inmediato a TI y al responsable de protección de datos, porque es un incidente de datos personales; retiro el acceso al repositorio y no me fío de borrar el archivo, que queda en el historial. Después se revisa quién pudo verlo, se documenta, y se previene con .gitignore antes del primer commit, formación y revisión previa de lo que se sube.',
     'Reacción de incidente con visión de prevención, no limpieza discreta.'],
    ['¿Para qué sirve hacer commits pequeños y frecuentes cuando trabajas con Claude Code?',
     'Cada commit es un punto de guardado verificado: si un cambio sale mal, vuelvo al anterior sin perder el resto. Con un agente que modifica archivos, la granularidad importa: un commit por cada cambio pequeño y comprobado permite revisar qué hizo y deshacerlo. Es la red de seguridad más barata y la que permite delegar con confianza.',
     'Que veas el control de versiones como parte de trabajar con agentes.'],
  ],
  esencial: {
    resumen: [
      'Git guarda el historial de una carpeta como versiones (commits); GitHub aloja y comparte repositorios; no son lo mismo.',
      'Vocabulario: repositorio, commit, rama, fusión, remoto, clonar, push, pull; en GitHub: README, LICENSE, issues, pull requests y releases.',
      'Comandos básicos: git clone, status, add, commit, push, pull y switch. El .gitignore va antes del primer commit y deja fuera datos y claves.',
      'Antes de instalar algo de un repositorio ajeno (skill o plugin): quién publica, actividad, issues, licencia, qué ejecuta, qué pide. Las estrellas no bastan.',
      'Claude revisa lo que le pegas, no lo que supone de un enlace; la decisión de instalar en la empresa pasa por TI. Cómo instalar skills y plugins se verá en temas posteriores.',
    ],
    tabla: { titulo: 'Señal en el repositorio → qué indica y qué haces', cab: ['Señal', 'Qué indica', 'Qué haces'], filas: [
      ['Cuenta nueva, sin historial', 'Poca trazabilidad de quién está detrás', 'Más cautela; buscar otra fuente o consultar con TI'],
      ['Muchas estrellas, pocas aportaciones', 'Popularidad, no revisión', 'Ignorar el número; mirar el contenido'],
      ['Sin licencia', 'Derechos de autor por defecto: no puedes reutilizarlo', 'No usar en la empresa sin permiso del autor'],
      ['Issue abierto sobre envío de datos o comportamiento raro', 'Posible riesgo ya señalado por otros', 'Leer el issue y el código implicado antes de seguir'],
      ['Scripts, hooks o instalador que descarga más código', 'Ejecución que no has podido leer entera', 'Leerlos todos y consultar con TI; si no se entiende, no instalar'],
      ['Pide claves o credenciales', 'Podría hacer cosas con tu cuenta', 'Entender para qué; mínimo permiso y cuenta de servicio, si procede'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'chat', nombre: 'Revisión de un repositorio antes de instalar', uso: 'Para pedir a Claude una revisión previa de un repositorio de GitHub, pegándole su contenido real.',
        texto: 'Eres un revisor de seguridad de software de [empresa/área]. Voy a pegarte el contenido de un repositorio de GitHub que se quiere instalar como [skill/plugin/herramienta] de Claude y que trabajaría con [tipo de datos].\n\nCONTEXTO: es una revisión previa a la instalación. Yo no instalo ni ejecuto nada. La decisión final la toman TI y seguridad.\n\nTAREA: revisa solo lo que te pego y, para cada punto, responde «sin hallazgos», «dudoso» o «riesgo», con la cita literal que lo justifica:\n1. Quién lo publica y señales de confianza (según los datos que te doy).\n2. Actividad: fecha del último cambio y estado de los issues.\n3. Licencia: si existe y qué permite; si falta, dilo.\n4. Archivos que ejecutan código (scripts, hooks, instaladores): qué hace cada uno.\n5. Permisos: qué archivos, red o programas toca.\n6. Claves: si pide credenciales o las lee de algún sitio.\n7. Si el README promete algo distinto de lo que hace el código.\n\nFORMATO: una tabla con los siete puntos y una conclusión de dos líneas: «instalar / no instalar / consultar con TI antes» y por qué.\n\nLÍMITES: no inventes nada. Si algo no está en lo que te pego, escribe «no consta; hay que mirarlo en el repositorio». No te fíes del propio README para juzgar su seguridad. No des instrucciones de instalación.\n\nDATOS DE LA PÁGINA: [quién publica, fecha de creación de la cuenta, estrellas, último commit, issues abiertos, licencia]\nCONTENIDO: [README, SKILL.md y cada script, pegados enteros]' },
      { tipo: 'Plantilla', secundaria: true, nombre: '.gitignore para un proyecto de análisis con datos de personas', uso: 'Para crear antes del primer commit, y revisarlo con Claude.',
        texto: '# Datos de personas: nunca al repositorio\n*.csv\n*.xlsx\n*.xls\ndatos/\nexportaciones/\n\n# Claves y configuración local\n.env\n*.key\n*.pem\n\n# Temporales de Python y cuadernos\n__pycache__/\n.ipynb_checkpoints/\n.venv/\n\n# Resultados con cifras de personas\nsalidas/' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista de comprobación antes de instalar algo de GitHub', uso: 'Para tu propia revisión o para enviar a TI junto al enlace.',
        texto: '[ ] Quién lo publica (persona u organización, antigüedad de la cuenta, otros proyectos)\n[ ] Fecha del último commit y si se mantiene\n[ ] Issues abiertos revisados (¿alguno avisa de algo raro?)\n[ ] Licencia presente y compatible con el uso en la empresa\n[ ] Archivos que ejecutan código identificados (scripts, hooks, instaladores) y leídos\n[ ] Permisos que pide (archivos, red, programas) y claves que necesita\n[ ] README coherente con el código\n[ ] Consultado con TI / seguridad antes de instalar en el entorno de la empresa\n[ ] Si se prueba: entorno aislado y datos ficticios' },
    ],
  },
  repaso: [
    ['¿Qué diferencia hay entre Git y GitHub?', 'Git es el programa que lleva el historial de una carpeta; GitHub es el sitio web que aloja repositorios de Git y añade herramientas de colaboración.'],
    ['¿Qué es un commit y por qué es una red de seguridad?', 'Una versión guardada con un mensaje; si un cambio sale mal, vuelves al commit anterior.'],
    ['¿Para qué sirve el .gitignore y cuándo se crea?', 'Para que Git ignore datos de personas, claves y temporales; se crea antes del primer commit, porque no quita lo ya subido.'],
    ['¿Por qué las estrellas no bastan para fiarte de un repositorio?', 'Miden popularidad, no revisión ni seguridad; hay que mirar quién publica, actividad, issues, licencia y qué código ejecuta.'],
    ['¿Qué ocurre si un repositorio no tiene licencia?', 'Se aplican los derechos de autor por defecto: el autor los conserva todos y no puedes reutilizarlo ni distribuirlo sin su permiso.'],
  ],
  masAlla: [
    ['Ramas y pull requests en equipo', 'En un proyecto con varias personas, cada cambio va en su rama y se propone con una pull request, donde otros lo revisan antes de fusionarlo. Es la misma idea de revisión previa de esta lección aplicada a tu propio equipo.'],
    ['Funciones de seguridad de GitHub', 'La política de seguridad (SECURITY.md), Dependabot, el escaneo de secretos y los avisos de seguridad ayudan a quien publica; que un repositorio las use es buena señal, pero no sustituye a tu revisión.'],
    ['Skills y plugins', 'Cómo se instalan y se gobiernan las skills y los plugins de Claude se verá en temas posteriores; aquí solo has aprendido a decidir si fiarte de un repositorio antes de llegar a ese punto.'],
  ],
  glosario: [
    ['Repositorio (repository)', 'Carpeta de proyecto con todo su historial de versiones, vigilada por Git.'],
    ['Commit', 'Versión guardada del proyecto con un mensaje que explica el cambio.'],
    ['Rama (branch) y fusión (merge)', 'Línea de trabajo paralela, y la unión de sus cambios con otra.'],
    ['Remoto, clonar, push y pull', 'Copia del repositorio en otro sitio; descargarlo; subir commits; traer los nuevos.'],
    ['README, LICENSE, issues, pull requests, releases', 'Portada, permisos de uso, avisos y peticiones, propuestas de cambio y versiones descargables de un repositorio en GitHub.'],
    ['.gitignore', 'Lista de archivos y patrones que Git debe ignorar, como datos y claves.'],
  ],
  fuentes: [
    ['Pro Git · What is Git?', 'https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F'],
    ['Git docs · gitignore', 'https://git-scm.com/docs/gitignore'],
    ['GitHub Docs · About GitHub and Git', 'https://docs.github.com/en/get-started/start-your-journey/about-github-and-git'],
    ['GitHub Docs · About repositories', 'https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories'],
    ['GitHub Docs · Licensing a repository', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository'],
    ['GitHub Docs · About pull requests', 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests'],
    ['GitHub Docs · About releases', 'https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases'],
    ['GitHub Docs · GitHub security features', 'https://docs.github.com/en/code-security/getting-started/github-security-features'],
  ],
};
