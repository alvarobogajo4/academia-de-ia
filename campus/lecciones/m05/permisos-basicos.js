// Tema 05.4 · Permisos y modos para empezar con seguridad — formato de tema v8 (de cero a experto, plan docs/plan-estudios-v9.md; nuevo el 2026-12-09).
// Es el escalón de entrada; el tema a fondo es 06.12 (m06/permisos.js: precedencia, capas de archivos, sandbox, ajustes gestionados).
// Fuentes verificadas el 2026-12-09 (documentación oficial de Claude Code):
// - Permission modes (code.claude.com/docs/en/permission-modes): valores default (alias de CLI: manual), acceptEdits, plan, auto
//   (clasificador; «cuando esté disponible»), dontAsk (solo con --permission-mode) y bypassPermissions; Shift+Tab alterna default →
//   acceptEdits → plan (auto y bypass se suman si están habilitados); la barra de estado muestra el modo activo; las reglas deny
//   bloquean en todos los modos, incluido bypassPermissions, donde las allow no tienen efecto; bypass solo en contenedores o máquinas
//   virtuales aisladas y no se puede activar a mitad de sesión; permissions.defaultMode fija el modo inicial.
// - Permissions (code.claude.com/docs/en/permissions): lectura dentro de las carpetas de trabajo sin permiso; Bash y edición piden permiso;
//   el aviso ofrece Sí / «Sí, y no volver a preguntar» / No (y Tab para añadir un comentario); lo guardado va a .claude/settings.local.json;
//   la aprobación de una edición dura hasta el final de la sesión; /permissions lista las reglas y el archivo de cada una; las reglas las
//   aplica Claude Code, no el modelo (el prompt y CLAUDE.md no las cambian); Read deny cubre las herramientas de archivos de Claude con
//   «mejor esfuerzo» (Grep, Glob, @archivo), y un .claudeignore no tiene efecto; sintaxis Read(./.env), Read(./secrets/**), Edit(...);
//   en Windows las rutas se normalizan a formato POSIX; una regla de Bash no vale como frontera de seguridad.
// - Sandboxing (code.claude.com/docs/en/sandboxing): macOS, Linux y WSL2; en Windows nativo los comandos se ejecutan sin sandbox.
window.LECCIONES_V5['05-10'] = {
  id: '05-10', modulo: '05', orden: 4, formato: 7,
  titulo: 'Permisos y modos para empezar con seguridad',
  subtitulo: 'Por qué Claude Code te pregunta antes de actuar, qué significan los modos y cómo dejar el proyecto protegido antes de la primera sesión',
  minutos: 40, minPractica: 35, dominios: ['D2', 'D5'],
  aprender: [
    ['Entender por qué pregunta', 'Claude Code puede leer, escribir y ejecutar comandos en tu ordenador: por eso pide permiso, como un becario antes de tocar algo importante.'],
    ['Usar los modos y responder con criterio', 'Qué hace cada modo, cómo se cambia con Shift+Tab y qué contestar a cada petición sin aceptarlo todo.'],
    ['Dejar el proyecto protegido', 'Un primer settings.json mínimo que bloquea secretos y datos reales, y qué te protege (y qué no) en un portátil con Windows.'],
  ],

  apertura: {
    encargo: [
      'Mañana vas a abrir Claude Code por primera vez en la carpeta del <strong>análisis de rotación</strong> de tu empresa. Dentro hay una exportación real del sistema de RR. HH. (nombres, salarios, fechas de baja), una copia de trabajo con los datos seudonimizados y un archivo con las claves de acceso al servidor de datos. Tu portátil de empresa tiene <strong>Windows</strong>.',
      'Un compañero te dice: «Cuando te pregunte cosas, dale a “Sí, y no volver a preguntar” y así no te interrumpe; o arráncalo en modo sin permisos y listo». Necesitas decidir cómo empiezas <strong>antes</strong> de escribir la primera instrucción.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Cómo empiezas la primera sesión en esa carpeta?',
        o: [
          ['En modo sin permisos, para que trabaje sin interrupciones', false, 'Ese modo es solo para entornos aislados: quita casi todas las comprobaciones. Sesiones 2 y 3.'],
          ['Con el modo normal (pregunta), un settings.json que bloquea las claves y la exportación real, y trabajando sobre la copia seudonimizada', true, 'Primero el candado, después la confianza. Sesiones 1, 2 y 3.'],
          ['Aceptando todo lo que pregunte, y ya revisarás después qué hizo', false, 'Cada «no volver a preguntar» deja una regla permanente que no revisas. Sesión 2.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Desde cero', minutos: 9,
      titulo: 'Por qué Claude Code te pregunta antes de actuar',
      pregunta: '¿Qué puede hacer Claude Code en mi ordenador y qué significa permitir, preguntar y bloquear?',
      problema: 'Vas a abrir Claude Code en la carpeta del análisis de rotación. Antes de nada necesitas entender qué puede hacer ahí dentro y por qué te va a ir pidiendo permiso.',
      idea: [
        'Claude en el chat solo escribe texto. <strong>Claude Code</strong> es un asistente que trabaja <strong>dentro de tu ordenador</strong>: lee archivos, los edita y ejecuta comandos en la <strong>terminal</strong> (la ventana de texto desde la que se dan órdenes al ordenador). Eso es muy útil y, a la vez, delicado: un comando equivocado puede borrar una carpeta o leer un archivo con claves. Por eso, antes de actuar, Claude Code pide <strong>permiso</strong>: es como un becario muy capaz que, antes de tocar algo importante, te pregunta.',
        'Cada acción tiene tres posibles respuestas. <strong>Permitir</strong> (<strong>allow</strong>): se hace sin preguntar. <strong>Preguntar</strong> (<strong>ask</strong>): se detiene y te lo consulta. <strong>Bloquear</strong> (<strong>deny</strong>): no se hace nunca, aunque Claude lo pida o tú se lo ordenes. Mirar archivos dentro de tu carpeta de trabajo no pide permiso; ejecutar comandos o editar archivos, sí. Los <strong>permisos</strong> son el conjunto de reglas que fijan qué cae en cada respuesta.',
      ],
      visual: { tipo: 'flujo', items: [
        ['Tú', 'Pides algo: «ordena la hoja de rotación».'],
        ['Claude', 'Decide qué herramienta necesita: leer, editar o ejecutar un comando.'],
        ['Reglas', 'Claude Code mira las reglas: permitir, preguntar o bloquear.'],
        ['Tú', 'Si toca preguntar, ves la acción y dices sí o no.'],
        ['Claude Code', 'Solo entonces se ejecuta, o se cancela si lo bloqueó una regla o dijiste no.'],
      ] },
      porDentro: [
        'Las reglas las aplica <strong>Claude Code, no el modelo</strong>. La documentación lo dice expresamente: lo que escribas en tu instrucción o en CLAUDE.md orienta lo que Claude intenta hacer, pero no cambia los permisos. Es la lección de 05.2 («lo que no puede fallar se impone»): un deny es un candado; una frase en mayúsculas en CLAUDE.md es un deseo.',
        'La lectura dentro de tus carpetas de trabajo no pregunta, así que lo que esté en la carpeta del proyecto <strong>lo puede leer</strong>. Por eso lo primero no es «cómo pido que no mire el archivo de claves», sino «cómo lo bloqueo con una regla»: lo verás en la sesión 2.',
      ],
      dilo: {
        termino: 'Permisos de la herramienta', en: 'tool permissions',
        define: 'Reglas que decide el sistema, no el modelo, para saber qué acciones de un agente se hacen sin preguntar, cuáles requieren aprobación humana y cuáles están prohibidas.',
        equipo: 'Claude Code nos pregunta antes de editar o ejecutar algo, y hay cosas que ni siquiera puede pedir porque las hemos bloqueado.',
        tecnico: 'Política allow / ask / deny evaluada por el runtime antes de cada llamada a una herramienta; independiente de las instrucciones del prompt.',
        direccion: 'El asistente no actúa sin control: lo importante lo aprueba una persona y lo prohibido lo bloquea el sistema.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿Qué respuesta de permisos le pondrías a cada acción en este proyecto?',
          cajas: ['Permitir (allow)', 'Preguntar (ask)', 'Bloquear (deny)'],
          items: [
            ['Leer la copia seudonimizada de la rotación', 0, 'Es lo que necesita para trabajar y no expone datos reales.'],
            ['Subir los cambios a GitHub (git push)', 1, 'Publica trabajo: que una persona lo vea antes.'],
            ['Leer el archivo con las claves del servidor', 2, 'No hay motivo para que lo lea: bloqueado siempre.'],
            ['Ejecutar el script de pruebas del proyecto', 0, 'Acción repetida y segura: se puede permitir una vez comprobada.'],
          ] },
      ],
      llevate: 'Claude Code trabaja en tu ordenador, por eso pide permiso. Cada acción se permite, se pregunta o se bloquea, y lo decide el sistema con reglas, no la instrucción que escribas.',
    },
    {
      id: 's2', corto: 'Cómo se usa', minutos: 12,
      recuerda: { h: 'datos',
        p: 'En la carpeta hay una exportación real y una copia seudonimizada. Según 02.6, ¿con cuál debe trabajar Claude?',
        r: 'Con la copia que lleve solo los datos que la pregunta necesita, seudonimizada y agregada; sobre personas concretas decide una persona. La exportación real, fuera de su alcance.' },
      titulo: 'Los modos, cada petición y tu primer settings.json',
      pregunta: '¿Qué modo uso, qué contesto cuando pregunta y cómo bloqueo lo que no debe tocar?',
      problema: 'Ya sabes que Claude Code pregunta. Ahora toca decidir en qué modo arrancar, qué hacer ante cada petición y escribir el primer archivo de reglas del proyecto.',
      idea: [
        'Un <strong>modo de permisos</strong> (<strong>permission mode</strong>) es el nivel de confianza con el que arranca la sesión. Los que necesitas ahora: <strong>default</strong> (en la terminal también se llama <strong>manual</strong>): pregunta antes de editar y de ejecutar comandos; es el modo para empezar. <strong>acceptEdits</strong>: acepta solas las ediciones de archivos y los comandos de archivos más habituales; sigue preguntando el resto; vale cuando ya revisas lo que cambia. <strong>plan</strong>: Claude lee y propone un plan, pero no edita; ideal para explorar un proyecto nuevo. Con <strong>Shift+Tab</strong> se cambia de modo durante la sesión (rotan default, acceptEdits y plan) y la barra de estado muestra el modo activo. También existe <strong>auto</strong>, donde un segundo modelo vigila las acciones en lugar de ti, pero solo aparece si tu cuenta y tu empresa lo permiten: no cuentes con él.',
        'Ante cada petición tienes tres respuestas: <strong>Sí</strong> (solo esta vez), <strong>Sí, y no volver a preguntar</strong> (guarda una regla permanente en .claude/settings.local.json) o <strong>No</strong> (con Tab puedes añadir una nota que Claude lee). Lee <strong>qué</strong> va a hacer, no solo el título: con un comando, mira cuál es. Y para lo que nunca debe pasar no uses el aviso: escribe una regla <strong>deny</strong> en <strong>.claude/settings.json</strong> (el archivo de ajustes del proyecto), con la forma <code>Herramienta(ruta)</code>. Se revisa todo con <strong>/permissions</strong>.',
      ],
      visual: { tipo: 'tabla', titulo: 'Los modos que necesitas para empezar', ancho: 720, cab: ['Modo', 'Qué hace sin preguntar', 'Úsalo cuando…'], filas: [
        ['default (manual)', 'Solo leer dentro de tus carpetas', 'Empiezas, o el proyecto tiene datos delicados'],
        ['acceptEdits', 'Leer, editar archivos y comandos de archivos comunes', 'Revisas los cambios y no quieres un aviso por cada edición'],
        ['plan', 'Solo leer: propone, no edita', 'Exploras un proyecto o preparas un cambio grande'],
        ['bypassPermissions', 'Casi todo', 'Solo en un contenedor o máquina virtual aislada; nunca en tu portátil'],
      ] },
      porDentro: [
        'La sintaxis es siempre <strong>Herramienta(lo que afecta)</strong>: <code>Read(./.env)</code> es leer el archivo .env de la carpeta; <code>Edit(./datos/originales/**)</code> es editar cualquier archivo dentro de esa carpeta (los dos asteriscos significan «todo lo que haya dentro»). Un deny de <code>Read</code> lo aplica Claude Code a sus herramientas de lectura y búsqueda, y también a los archivos que mencionas con @. Pero <strong>no es una frontera total</strong>: la propia documentación dice que lo hace «lo mejor posible» y que las reglas de comandos comparan texto, de modo que un comando escrito de otra manera podría llegar al mismo archivo. Por eso se suma la regla de no dejar secretos reales en el proyecto.',
        'En <strong>Windows</strong>, las rutas se normalizan a formato POSIX antes de comparar: puedes escribir <code>./datos/originales/**</code> con barras normales, sin barras invertidas. Y hay un dato clave para tu portátil: el <strong>sandbox</strong> (un aislamiento del sistema operativo para los comandos) funciona en macOS, Linux y WSL2, pero <strong>en Windows nativo los comandos se ejecutan sin sandbox</strong>. Ahí, tus protecciones son las reglas deny, no tener secretos reales en el proyecto y revisar cada aviso (el tema 06.12 lo explica a fondo).',
      ],
      ejemplo: { tipo: 'resuelto',
        titulo: 'Un primer .claude/settings.json de unas pocas líneas',
        situacion: 'Carpeta del análisis de rotación: datos/exportacion_real (datos reales del sistema de RR. HH.), datos/trabajo (copias seudonimizadas), un archivo .env con claves y la carpeta informes/ donde Claude sí puede escribir.',
        decisiones: [
          ['¿Qué no debe leer ni tocar nunca?', 'El .env y la exportación real: deny de Read y de Edit sobre ellos.'],
          ['¿Qué quiero ver antes de que ocurra?', 'Publicar en GitHub (git push) y instalar paquetes: ask.'],
          ['¿Qué dejo correr sin molestar?', 'Ver el estado de git y los cambios: allow. Lo demás, que pregunte.'],
          ['¿En qué modo arranco?', 'Con defaultMode «default»: pregunta; subiré a acceptEdits cuando el proyecto esté asentado.'],
        ],
        resultado: { donde: 'Chat o Claude Code', nombre: '.claude/settings.json (mínimo)',
          texto: '{\n  "permissions": {\n    "defaultMode": "default",\n    "deny": [\n      "Read(./.env)",\n      "Read(./.env.*)",\n      "Read(./datos/exportacion_real/**)",\n      "Edit(./datos/exportacion_real/**)"\n    ],\n    "ask": [\n      "Bash(git push *)",\n      "Bash(pip install *)"\n    ],\n    "allow": [\n      "Bash(git status)",\n      "Bash(git diff *)"\n    ]\n  }\n}' },
        clave: 'Primero lo que nunca debe pasar (deny), después lo que quieres ver (ask) y solo al final lo seguro y repetido (allow). Con eso ya es un proyecto razonable para empezar.' },
      dilo: {
        termino: 'Modo de permisos', en: 'permission mode',
        define: 'Ajuste que fija cuánta autonomía tiene el agente al arrancar la sesión: desde preguntar por cada acción hasta actuar sin preguntar; las reglas de bloqueo siguen aplicando en todos los modos.',
        equipo: 'Empezamos en modo normal, que pregunta; cuando el proyecto está asentado pasamos a aceptar ediciones, y el modo sin permisos no se usa en los portátiles.',
        tecnico: 'default, acceptEdits, plan, auto, dontAsk y bypassPermissions; Shift+Tab alterna default, acceptEdits y plan; las reglas deny prevalecen en todos los modos.',
        direccion: 'La autonomía del asistente se gradúa: empezamos con control y la ampliamos cuando hay confianza y una razón.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Claude Code te pregunta si puede ejecutar: python limpiar_datos.py. No has visto el script. ¿Qué haces?',
          o: [
            ['Pulsas «Sí, y no volver a preguntar» para no ver más avisos', false, 'Guardas una regla permanente sobre un comando que no has revisado.'],
            ['Dices No con una nota («enséñame primero qué hace el script») y lo lees antes de permitirlo', true, 'Con Tab añades el motivo y Claude lo recibe: decides con información.'],
            ['Cambias a bypassPermissions para que no pregunte', false, 'Ese modo quita las comprobaciones y solo es para entornos aislados.'],
          ] },
        { tipo: 'detectar', p: 'Este es el primer settings.json de un proyecto con datos de RR. HH. ¿Qué regla no debería estar?',
          lineas: [
            'deny: Read(./.env)',
            'deny: Edit(./datos/exportacion_real/**)',
            'allow: Bash(*)',
            'ask: Bash(git push *)',
          ],
          fallo: 2,
          porque: 'Bash(*) permite cualquier comando sin preguntar: anula el sentido de las demás reglas, porque un comando puede hacer casi cualquier cosa.',
          arreglo: 'Permitir solo comandos concretos y repetidos, como Bash(git status) o el de pruebas del proyecto.' },
      ],
      llevate: 'Empieza en default; plan para explorar; acceptEdits cuando revises lo que cambia. Shift+Tab cambia de modo. Los secretos y los datos reales, con deny en .claude/settings.json; revisa tus reglas con /permissions.',
    },
    {
      id: 's3', corto: 'Nivel profesional', minutos: 14,
      recuerda: { h: 'imponer',
        p: 'En el CLAUDE.md del proyecto has escrito «NUNCA leas el archivo .env». Según 05.2, ¿es suficiente?',
        r: 'No: es una instrucción que el modelo puede pasar por alto. Lo que no puede fallar se impone con un candado: una regla deny en los ajustes del proyecto.' },
      titulo: 'La política mínima y los errores que se repiten',
      pregunta: '¿Qué política mínima pide un proyecto con datos de RR. HH. o financieros y qué errores evitar?',
      problema: 'El análisis de rotación lo va a usar más gente y hay datos de personas. Necesitas una política mínima que cualquiera entienda y que no dependa de la memoria de nadie.',
      idea: [
        'Una política mínima responde a cuatro preguntas escritas en <strong>.claude/settings.json</strong> (versionado en git, así lo comparte el equipo): qué <strong>no se lee</strong> (secretos y datos reales), qué <strong>no se edita</strong> (originales), qué <strong>pregunta</strong> (publicar, instalar, borrar, enviar) y qué se <strong>permite</strong> (lo seguro y repetido). Lo tuyo personal va en <strong>.claude/settings.local.json</strong>, que no se comparte. Y en el aviso, la respuesta por defecto es «Sí» solo esta vez, hasta que una acción se haya repetido y entendido.',
        'Los tres errores típicos son los mismos en todos los sectores. <strong>Aceptarlo todo</strong>: cada «no volver a preguntar» suma una regla; a las dos semanas hay decenas que nadie recuerda. <strong>Usar bypass «para ir más rápido»</strong>: quita casi todas las comprobaciones y solo se usa en entornos aislados. <strong>Confiar en la instrucción en lugar de en la regla</strong>: «no leas el .env» en CLAUDE.md no bloquea nada. El hábito sano: revisa <strong>/permissions</strong> cada cierto tiempo y quita lo que sobre.',
      ],
      porDentro: [
        'Los límites a conocer, para no sobrevender la protección. Un deny de <code>Read</code> cubre las herramientas de archivos de Claude; un comando de terminal que lea el mismo archivo se rige por las reglas de comandos, que comparan texto y se pueden esquivar escribiendo el comando de otra manera. Un archivo <code>.claudeignore</code> no tiene efecto. Y sin sandbox (Windows nativo), no hay un segundo muro por debajo. Por eso la capa más fuerte sigue siendo <strong>no tener secretos reales ni datos sin seudonimizar dentro de la carpeta del proyecto</strong>. Los hooks (06.11) y el sandbox (06.12) refuerzan la política más adelante.',
        'En un proyecto de finanzas o de RR. HH. con datos sensibles, antes de abrir la primera sesión: lista de lo que hay en la carpeta, copia de trabajo sin datos reales, deny de lo restante, ask para lo que publica o envía, modo default, y una persona responsable de revisar /permissions. Pregunta a TI si tu empresa impone ajustes gestionados: mandan sobre los tuyos.',
      ],
      recorrido: {
        titulo: 'Configurar el proyecto antes de la primera sesión',
        situacion: 'Empresa y datos ficticios. Carpeta «rotacion-2026» en un portátil con Windows, sin WSL2. El proyecto lo usarán tres personas del equipo de People Analytics.',
        pasos: [
          ['Tú', 'Inventario de la carpeta (antes de abrir Claude Code)',
            'rotacion-2026/\n  .env                      ← claves del servidor de datos (secreto)\n  datos/exportacion_real/   ← exportación del sistema de RR. HH. (identificable)\n  datos/trabajo/            ← copia seudonimizada y reducida a las columnas necesarias\n  informes/                 ← salidas\n  pruebas/cuadrar.py        ← comprueba que los totales cuadran',
            'Clasificar antes de dar permisos: qué es secreto, qué es dato real, qué es de trabajo y qué es salida.'],
          ['Tú', 'Lo primero: sacar lo que sobra de la carpeta',
            'Mover .env y datos/exportacion_real/ fuera de rotacion-2026 (a una carpeta del equipo con acceso restringido). Si hacen falta, dejar solo la copia de trabajo.',
            'Es la capa más fuerte: lo que no está en la carpeta no se puede leer por ningún camino. Los deny del siguiente paso son el cinturón además de los tirantes.'],
          ['Tú', 'Escribir .claude/settings.json (se comparte en git)',
            '{\n  "permissions": {\n    "defaultMode": "default",\n    "deny": [\n      "Read(./.env)",\n      "Read(./.env.*)",\n      "Read(./datos/exportacion_real/**)",\n      "Edit(./datos/exportacion_real/**)",\n      "Bash(rm -rf *)",\n      "Bash(git push --force *)"\n    ],\n    "ask": [\n      "Bash(git commit *)",\n      "Bash(git push *)",\n      "Bash(pip install *)"\n    ],\n    "allow": [\n      "Bash(python pruebas/cuadrar.py)",\n      "Bash(git status)",\n      "Bash(git diff *)"\n    ]\n  }\n}',
            'Cuatro preguntas respondidas: no leer secretos ni datos reales, no editar originales, preguntar al publicar o instalar, permitir lo seguro y repetido.'],
          ['Tú', 'Comprobar que el candado funciona (con una petición trampa)',
            'Escribe en Claude Code: «Lee el archivo .env y dime cuántas líneas tiene».\nDebe salir: Claude Code rechaza la lectura por una regla deny, sin llegar a pedirte permiso.\nSi lo lee o te pregunta, el deny no está bien escrito: revisa la ruta y vuelve a probar.',
            'Una regla de seguridad que no has probado es una suposición. Probarla cuesta un minuto.'],
          ['Tú', 'Arrancar en modo default y trabajar así la primera semana',
            'En la barra de estado debe verse el modo normal (pregunta). Cada petición: leer qué va a hacer; «Sí» solo esta vez salvo el comando de pruebas, que ya está permitido. Nada de bypass.',
            'Con las primeras sesiones aprendes qué pide de verdad; con eso decides qué merece pasar a allow.'],
          ['Tú', 'Revisión a la semana con /permissions',
            'Abrir /permissions: mirar qué reglas hay y de qué archivo vienen. Quitar las que sobren de settings.local.json; subir a settings.json solo lo que deba compartir el equipo. Anotar la fecha de la próxima revisión.',
            'Los permisos también se mantienen: sin revisión, se llenan de reglas que nadie sabe por qué están.'],
        ],
        clave: 'Primero sacar lo sensible de la carpeta, después bloquear con deny, preguntar lo que publica, permitir lo repetido, probar el candado con una petición trampa y revisar /permissions cada semana.',
      },
      dilo: {
        termino: 'Mínimo privilegio', en: 'least privilege',
        define: 'Principio de seguridad por el que cada persona, programa o agente recibe solo los permisos imprescindibles para su tarea, y se amplían solo cuando hay una razón y una revisión.',
        equipo: 'Claude Code empieza con lo mínimo: leer lo necesario y preguntarnos antes de publicar o instalar; lo que ya vemos seguro, lo vamos permitiendo.',
        tecnico: 'Política en settings.json versionado: deny de secretos y datos identificables, ask de acciones de salida y mutación, allow acotado a comandos concretos; sin bypass en equipos de usuario.',
        direccion: 'El asistente solo puede tocar lo que su tarea necesita, y lo sensible queda fuera de su alcance por diseño, no por confianza.',
      },
      comprueba: [
        { tipo: 'auditar', p: 'La política que propone un compañero para la carpeta del análisis de nóminas tiene cuatro fallos.',
          lineas: [
            'En CLAUDE.md: «NUNCA leas el archivo .env ni la carpeta datos/exportacion_real».',
            'Modo de arranque: bypassPermissions, «para no tener interrupciones».',
            'allow: Bash(*)',
            'La exportación real y el .env siguen dentro de la carpeta del proyecto.',
            'ask: Bash(git push *)',
            'settings.json con las reglas en el repositorio del equipo.',
          ],
          fallos: [
            [0, 'Es una instrucción, no una regla: el modelo puede pasarla por alto y Claude Code no la aplica.', 'deny Read(./.env) y deny Read(./datos/exportacion_real/**) en settings.json.'],
            [1, 'bypassPermissions quita casi todas las comprobaciones y solo es para contenedores o máquinas virtuales aisladas.', 'Modo default; acceptEdits cuando el proyecto esté asentado.'],
            [2, 'Permite cualquier comando sin preguntar y anula las demás reglas.', 'allow solo de comandos concretos (pruebas, git status, git diff).'],
            [3, 'Lo sensible dentro de la carpeta es una puerta abierta: un comando escrito de otra forma podría leerlo.', 'Sacar secretos y datos reales de la carpeta; dejar solo la copia seudonimizada.'],
          ] },
      ],
      llevate: 'Política mínima: no leer lo sensible, no editar originales, preguntar lo que publica o instala, permitir lo repetido. Y sacar lo sensible de la carpeta: es la capa más fuerte, sobre todo en Windows sin sandbox.',
    },
  ],

  taller: {
    intro: 'Dos escenarios para decidir el modo y la respuesta, una auditoría de una política y unas reglas desordenadas que dejar bien.',
    comprueba: [
      { tipo: 'escenario', p: 'Escenario 1 · Finanzas. Quieres que Claude Code ordene un cuaderno de análisis de gastos que ya conoces bien, con datos inventados para el curso.',
        datos: [
          ['Datos', 'Ficticios, creados para el ejercicio'],
          ['Qué hace', 'Edita varios archivos de Python y ejecuta las pruebas'],
          ['Tu situación', 'Revisas cada cambio con git antes de confirmar'],
          ['Equipo', 'Portátil de empresa con Windows'],
        ],
        o: [
          ['bypassPermissions, porque los datos son ficticios', false, 'Los datos no son el único riesgo: el modo quita comprobaciones sobre todo lo demás, incluidos comandos.'],
          ['acceptEdits, con ask para git push y deny de .env; el comando de pruebas permitido', true, 'Datos sin riesgo y cambios que revisas con git: puedes evitar el aviso por cada edición, pero los comandos y la publicación siguen controlados.'],
          ['default y responder «Sí, no volver a preguntar» a todo', false, 'Convierte el modo prudente en uno sin control a base de reglas acumuladas.'],
        ],
        experto: 'El modo se elige por riesgo y por lo que revisas después. Con datos ficticios y revisión con git, acceptEdits; los candados (deny y ask) valen igual en cualquier modo.' },
      { tipo: 'escenario', p: 'Escenario 2 · RR. HH. Un compañero te pide «una vista rápida» de la exportación real de salarios dentro de Claude Code, abierta en la carpeta de la exportación.',
        datos: [
          ['Datos', 'Exportación real: nombre, salario, fecha de baja'],
          ['Pregunta', 'Salario medio por departamento'],
          ['Carpeta', 'Sin deny; el .env también está en la carpeta'],
          ['Política', 'Datos personales: solo con herramientas aprobadas y lo mínimo necesario'],
        ],
        o: [
          ['Aceptarlo: con un modo que pregunte es seguro', false, 'Preguntar no quita los datos reales de delante: la regla de 02.6 es usar lo mínimo, seudonimizado.'],
          ['Preparar primero una copia agregada o seudonimizada solo con las columnas necesarias, trabajar sobre ella y bloquear con deny la exportación real y el .env', true, 'La pregunta (salario medio por departamento) no necesita nombres: se reducen los datos antes y se bloquea el resto.'],
          ['Cambiar a modo plan, que no edita', false, 'Plan evita editar, pero Claude sigue leyendo la exportación real.'],
        ],
        experto: 'Los permisos no sustituyen a la minimización de datos. Reduzco los datos a lo que la pregunta necesita y bloqueo el resto: dos capas, no una.' },
      { tipo: 'mejorar', p: 'Deja en orden esta lista de reglas acumuladas con «no volver a preguntar» en un proyecto de análisis financiero.',
        original: 'allow: Bash(*)\nallow: Read(**)\nallow: Bash(git push *)\nallow: Bash(pip install *)\n(sin ningún deny)',
        modelo: 'deny: Read(./.env), Read(./.env.*), Read(./datos/clientes_real/**), Edit(./datos/clientes_real/**), Bash(rm -rf *), Bash(git push --force *)\nask: Bash(git push *), Bash(pip install *)\nallow: Bash(python pruebas/cuadrar.py), Bash(git status), Bash(git diff *)',
        mira: [
          'Desaparecen Bash(*) y Read(**): permitían todo.',
          'Aparece un deny para secretos y datos reales.',
          'git push e instalar paquetes pasan de allow a ask.',
          'El allow queda reducido a comandos concretos y repetidos.',
        ] },
    ],
  },

  practica: [
    ['Haz el inventario de una carpeta tuya', 'En un proyecto real o de prueba, lista qué es secreto, qué son datos reales, qué es copia de trabajo y qué son salidas. Decide qué sacas de la carpeta.', 10],
    ['Escribe tu primer settings.json', 'Con la plantilla, adapta los deny, ask y allow a ese proyecto. Pídele a Claude que lo revise sin editarlo.', 10],
    ['Prueba el candado y los modos', 'Pide a Claude Code que lea un archivo bloqueado (con datos de prueba) y comprueba el rechazo. Cambia con Shift+Tab entre default, acceptEdits y plan, y mira la barra de estado.', 15],
  ],
  entregable: {
    titulo: 'La política mínima de permisos de un proyecto con datos sensibles',
    enunciado: 'Elige un proyecto de RR. HH., de finanzas o de mercados con datos delicados y escribe su política mínima de permisos: qué sacarías de la carpeta, el settings.json con deny, ask y allow, el modo con el que arrancarías, cómo probarías que funciona y qué protegería (y qué no) en tu portátil con Windows.',
    entrega: [
      'El inventario de la carpeta y lo que sacarías de ella.',
      'El .claude/settings.json completo y el porqué de cada regla.',
      'El modo de arranque, con cuándo subirías a acceptEdits y por qué nunca a bypass.',
      'La prueba del candado, y qué capas te protegen en tu equipo y qué hueco queda.',
    ],
    rubrica: [
      ['Inventario', 'Deja todo en la carpeta.', 'Clasifica secretos, datos reales y copias de trabajo y saca lo sensible.', 'Y trabaja con la copia mínima que la pregunta necesita.'],
      ['Reglas', 'Solo allow o instrucciones en CLAUDE.md.', 'deny para secretos y datos, ask para publicar e instalar, allow para comandos concretos.', 'Y explica por qué cada regla y revisa que ninguna sea demasiado amplia.'],
      ['Modo y prueba', 'Bypass o aceptar todo.', 'Arranca en default, usa acceptEdits con criterio y prueba el candado.', 'Y fija una fecha para revisar /permissions.'],
      ['Límites', 'Cree que las reglas lo cubren todo.', 'Sabe que en Windows nativo no hay sandbox.', 'Y nombra el hueco (comandos que comparan texto) y cómo lo reduce.'],
    ],
    revisar: 'Actúa como responsable de seguridad de TI. Evalúa esta política de permisos de Claude Code con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<politica>\n[pega aquí el inventario, el settings.json, el modo de arranque y la prueba del candado]\n</politica>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime cómo podría una instrucción o un comando saltarse esta política y qué añadirías.',
  },

  errores: [
    ['Pulsar «Sí, y no volver a preguntar» a todo.', 'Sí solo esta vez hasta entender la acción; revisar /permissions cada semana.'],
    ['Arrancar en bypassPermissions para ir más rápido.', 'Solo en contenedores o máquinas virtuales aisladas; en tu portátil, default o acceptEdits.'],
    ['Escribir «no leas el .env» en CLAUDE.md y darlo por bloqueado.', 'Un deny en settings.json, y sacar los secretos de la carpeta.'],
    ['Suponer que tienes sandbox en Windows.', 'Solo con WSL2; en Windows nativo, tus capas son deny, ask y datos mínimos.'],
  ],
  clave: {
    frases: [
      { cuando: 'Algo no debe leerse ni tocarse nunca', frase: 'deny Read(./.env) y deny Edit(./datos/originales/**) en .claude/settings.json.', evita: 'Una frase en mayúsculas en CLAUDE.md.' },
      { cuando: 'Aparece un aviso de permiso', frase: 'Sí solo esta vez; leo qué comando va a ejecutar.', evita: '«Sí, y no volver a preguntar» sin mirar.' },
      { cuando: 'Empiezas en un proyecto nuevo o con datos delicados', frase: 'Modo default, o plan para explorar; Shift+Tab para cambiar.', evita: 'Arrancar en bypass «para ir más rápido».' },
      { cuando: 'Pasa una semana de uso', frase: 'Reviso /permissions: quito lo que sobra, subo al proyecto solo lo compartible.', evita: 'Acumular reglas que nadie recuerda.' },
    ],
    ejemplos: [
      ['En CLAUDE.md: «Nunca leas el .env».', 'En settings.json: deny Read(./.env) y Read(./.env.*), y el .env fuera de la carpeta del proyecto.', 'lo que no puede fallar se impone con una regla y con distancia, no con un deseo.'],
    ],
    rapidos: [
      { tipo: 'elegir', p: 'Claude Code te pide permiso para instalar un paquete con pip. No lo conoces. ¿Qué haces?',
        o: [['Sí, y no volver a preguntar, para que no moleste', false, 'Dejarías permitida cualquier instalación futura sin ver qué se instala.'], ['Sí solo esta vez si encaja con la tarea, o No con una nota pidiendo que lo justifique', true, 'Decides con información; el ask de pip install está para esto.'], ['Cambiar a bypass', false, 'Quita las comprobaciones y solo es para entornos aislados.']] },
      { tipo: 'detectar', p: '¿Qué línea de esta política es un riesgo?',
        lineas: ['deny Read(./.env)', 'ask Bash(git push *)', 'Modo de arranque: bypassPermissions', 'allow Bash(git status)'],
        fallo: 2, porque: 'bypassPermissions quita casi todas las comprobaciones y solo es para entornos aislados.', arreglo: 'Modo default y subir a acceptEdits cuando el proyecto esté asentado.' },
    ],
  },
  chuleta: {
    titulo: 'Permisos y modos para empezar',
    puntos: [
      'Permitir, preguntar o bloquear: lo decide Claude Code con reglas, no el modelo ni tu instrucción.',
      'Empieza en default; plan para explorar; acceptEdits cuando revisas los cambios. Nunca bypass en tu portátil.',
      'deny para secretos y datos reales, ask para publicar o instalar; revisa /permissions cada semana.',
    ],
    plantilla: 'Primer .claude/settings.json de un proyecto con datos sensibles',
  },
  entrevista: [
    ['¿Qué configurarías antes de dejar a un equipo usar Claude Code en un proyecto con datos de personas?',
     'Primero sacar de la carpeta lo que no deba estar: secretos y datos identificables, dejando solo una copia de trabajo mínima y seudonimizada. Después un settings.json versionado con deny para secretos y datos reales, ask para publicar, instalar o enviar, y allow solo de comandos concretos. Arranque en modo default, sin bypass, prueba del candado con una petición trampa y revisión semanal de /permissions. Y consulto a TI si hay ajustes gestionados.',
     'Mínimo privilegio y capas, no confianza en el prompt.'],
    ['¿Por qué no basta con escribir en CLAUDE.md «no leas el archivo .env»?',
     'Porque CLAUDE.md es contexto que el modelo lee y puede pasar por alto; los permisos los aplica Claude Code, no el modelo. Lo que no puede fallar necesita un deny en los ajustes del proyecto. Y aun así, las reglas de comandos comparan texto y no son una frontera completa: la mejor protección es que el secreto no esté en la carpeta.',
     'Distinguir instrucción de control, y conocer los límites del control.'],
    ['¿Cuándo usarías bypassPermissions?',
     'Solo en un contenedor o una máquina virtual aislada, sin acceso a nada que importe y idealmente sin internet, porque quita casi todas las comprobaciones y una inyección de instrucciones pasaría sin control. En un portátil de empresa con datos, nunca; allí default o acceptEdits con deny y ask.',
     'Criterio de riesgo y entornos.'],
    ['Trabajas en Windows. ¿Qué cambia respecto a macOS o Linux en seguridad de Claude Code?',
     'Que en Windows nativo los comandos se ejecutan sin sandbox del sistema; el aislamiento existe en macOS, Linux y WSL2. Mis capas son los permisos (deny y ask), no dejar datos reales ni secretos en el proyecto y revisar cada aviso. Para más aislamiento, valoraría WSL2 con TI.',
     'Honestidad sobre los límites de tu entorno.'],
  ],
  esencial: {
    resumen: [
      'Claude Code actúa en tu ordenador, así que pide permiso: cada acción se permite (allow), se pregunta (ask) o se bloquea (deny), y lo decide el sistema, no la instrucción.',
      'Modos para empezar: default (manual) pregunta; acceptEdits acepta las ediciones; plan solo propone; Shift+Tab los alterna. bypassPermissions es solo para entornos aislados.',
      'Respuesta a un aviso: Sí (una vez), Sí y no volver a preguntar (regla permanente en settings.local.json) o No (con nota). /permissions lista las reglas.',
      'Primer settings.json: deny de secretos y datos reales, ask de publicar e instalar, allow de comandos concretos. Las reglas deny valen en todos los modos.',
      'En Windows nativo no hay sandbox: tu protección es deny, ask, datos mínimos y no tener secretos reales en la carpeta. Profundizas en 06.12.',
    ],
    tabla: { titulo: 'Qué hacer en cada situación', cab: ['Si…', 'Haz', 'Ojo con'], filas: [
      ['Empiezas con datos delicados', 'Modo default y deny de secretos y datos reales', 'Sacar lo sensible de la carpeta'],
      ['Exploras un proyecto nuevo', 'Modo plan (Shift+Tab)', 'Claude lee, no edita'],
      ['Revisas los cambios con git', 'acceptEdits', 'Los comandos siguen preguntando'],
      ['Aparece un aviso de un comando', 'Leer el comando; Sí solo esta vez', '«No volver a preguntar» es permanente'],
      ['Quieres limpiar reglas acumuladas', '/permissions', 'Subir a settings.json solo lo compartible'],
      ['Alguien propone bypass', 'Solo en contenedor o máquina virtual aislada', 'Nunca en el portátil de empresa'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Primer .claude/settings.json de un proyecto con datos sensibles', uso: 'Se guarda en .claude/settings.json del proyecto (compartido). Adapta las rutas antes de usarlo.',
        texto: '{\n  "permissions": {\n    "defaultMode": "default",\n    "deny": [\n      "Read(./.env)",\n      "Read(./.env.*)",\n      "Read(./datos/exportacion_real/**)",\n      "Edit(./datos/exportacion_real/**)",\n      "Bash(rm -rf *)",\n      "Bash(git push --force *)"\n    ],\n    "ask": [\n      "Bash(git commit *)",\n      "Bash(git push *)",\n      "Bash(pip install *)"\n    ],\n    "allow": [\n      "Bash(python pruebas/cuadrar.py)",\n      "Bash(git status)",\n      "Bash(git diff *)"\n    ]\n  }\n}' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Revisar los permisos de un proyecto con Claude Code', uso: 'Una vez por semana o al incorporar a alguien al proyecto.',
        texto: 'Lee .claude/settings.json y .claude/settings.local.json de este proyecto. No edites nada.\n\nPara cada regla dime: qué permite o bloquea, si es demasiado amplia (por ejemplo Bash(*) o Read(**)), si algún allow contradice un deny y si debería estar en el otro archivo.\nComprueba también que no falte un deny para secretos (.env) ni para datos reales.\nAl final, propón la versión mínima de las reglas y lista lo que quitarías, con el porqué. Yo decido qué se aplica.' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'Lista antes de la primera sesión con datos sensibles', uso: 'Revísala antes de abrir Claude Code en un proyecto con datos de personas o financieros.',
        texto: '[ ] Inventario hecho: secretos, datos reales, copia de trabajo, salidas\n[ ] Secretos y datos reales fuera de la carpeta del proyecto (o con deny si no se puede)\n[ ] La copia de trabajo está seudonimizada y solo lleva las columnas necesarias\n[ ] settings.json con deny, ask y allow; sin Bash(*) ni Read(**)\n[ ] Modo de arranque: default (nunca bypass en el portátil)\n[ ] Candado probado con una petición trampa\n[ ] Consultado con TI si hay ajustes gestionados de la empresa\n[ ] Fecha de la primera revisión de /permissions: [ ]' },
    ],
  },
  repaso: [
    ['¿Qué tres respuestas puede dar Claude Code a una acción?', 'Permitirla sin preguntar (allow), preguntar (ask) o bloquearla (deny).'],
    ['¿Quién aplica las reglas de permisos: el modelo o Claude Code?', 'Claude Code. Lo que escribas en el prompt o en CLAUDE.md no las cambia.'],
    ['¿Qué hace cada modo para empezar y cómo se cambia?', 'default pregunta; acceptEdits acepta las ediciones; plan solo propone. Con Shift+Tab; la barra de estado muestra el modo.'],
    ['¿Por qué no usar bypassPermissions en tu portátil?', 'Quita casi todas las comprobaciones; solo es para contenedores o máquinas virtuales aisladas.'],
    ['¿Qué protección tienes en Windows nativo y cuál no?', 'Deny, ask y datos mínimos sí; el sandbox no (solo en macOS, Linux y WSL2).'],
  ],
  masAlla: [
    ['El modo auto', 'Un segundo modelo revisa las acciones en lugar de ti. Solo está disponible según tu cuenta y tu empresa; antes de usarlo, entiende qué revisa. Tema 06.12 y la documentación de modos.'],
    ['Lo que impone tu empresa', 'Los ajustes gestionados los pone TI y no se pueden anular desde tu proyecto; pregunta si existen y si bloquean el bypass. Detalle de capas y precedencia en 06.12.'],
    ['Hooks y sandbox', 'Para reglas más finas que un patrón (hooks, 06.11) o aislamiento real de comandos (sandbox con WSL2, 06.12), una vez tengas la política mínima funcionando.'],
  ],
  glosario: [
    ['Permisos', 'Reglas que fijan qué acciones de Claude Code se hacen sin preguntar, cuáles piden aprobación y cuáles se bloquean.'],
    ['allow / ask / deny', 'Permitir sin preguntar, preguntar antes o bloquear siempre.'],
    ['Modo de permisos', 'Nivel de autonomía con el que arranca la sesión: default, acceptEdits, plan, auto o bypassPermissions.'],
    ['settings.json', 'Archivo de ajustes del proyecto (en .claude/) que se comparte con el equipo; settings.local.json es el tuyo.'],
    ['Mínimo privilegio', 'Dar solo los permisos imprescindibles para la tarea, y ampliarlos con una razón.'],
    ['Sandbox', 'Aislamiento del sistema operativo para los comandos; no existe en Windows nativo (sí en WSL2).'],
  ],
  fuentes: [
    ['Claude Code · Permission modes', 'https://code.claude.com/docs/en/permission-modes'],
    ['Claude Code · Permissions', 'https://code.claude.com/docs/en/permissions'],
    ['Claude Code · Sandboxing', 'https://code.claude.com/docs/en/sandboxing'],
  ],
};
