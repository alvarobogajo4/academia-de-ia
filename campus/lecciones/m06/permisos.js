// Lección 06.12 · Permisos y sandbox — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: la política de permisos del proyecto de bajas, compartido con dos compañeros, en un portátil Windows.
// Fuentes verificadas el 2026-11-27: Claude Code · Permissions (deny → ask → allow, la primera coincidencia decide; un allow no abre
// excepciones en un deny; una regla deny o ask «no es una frontera de seguridad» alrededor del programa), Settings (prioridad:
// gestionados > línea de comandos > local del proyecto > compartido del proyecto > usuario; las listas de permisos se suman) y
// Sandboxing (macOS, Linux y WSL2; en Windows nativo los comandos van sin sandbox; cubre Bash, PowerShell y sus procesos, no las
// herramientas de archivos, los hooks ni los servidores MCP locales; en auto-permitir, deny sigue aplicando y los ask con contenido
// siguen preguntando; no es un aislamiento completo).
window.LECCIONES_V5['06-08'] = {
  id: '06-08', modulo: '06', orden: 12, formato: 7,
  titulo: 'Permisos y sandbox',
  subtitulo: 'Qué puede hacer el agente, qué tiene que preguntarte y qué no puede tocar aunque lo intente',
  minutos: 26, minPractica: 25, dominios: ['D2', 'D5'],
  aprender: [
    ['Escribir reglas allow, ask y deny', 'Con la sintaxis Herramienta(especificador) y en el archivo adecuado.'],
    ['Saber qué regla gana', 'Se evalúan en orden: denegar, preguntar y permitir. La primera que coincide decide.'],
    ['Entender el sandbox', 'Un límite del sistema operativo para los comandos de terminal: archivos y red.'],
  ],

  apertura: {
    encargo: [
      'Llevas una semana con el proyecto del <strong>análisis de bajas</strong> en Claude Code, en tu portátil de empresa con <strong>Windows</strong>. Cada vez que Claude preguntaba, pulsabas «Sí, no volver a preguntar». Hoy abres .claude/settings.local.json y tiene <strong>40 reglas</strong> que no recuerdas haber aprobado.',
      'La semana que viene se unen dos compañeros al proyecto. Necesitas una política de permisos que compartir, y alguien de TI te ha dicho que «actives el sandbox y listo».',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: '¿Te protege el sandbox en tu portátil?',
        o: [
          ['Sí: al activarlo, los comandos quedan aislados', false, 'En Windows nativo, el sandbox no funciona: los comandos se ejecutan sin él.'],
          ['No en Windows nativo: hace falta WSL2. Tu protección real son los permisos, los hooks y trabajar con copias', true, 'El sandbox funciona en macOS, Linux y WSL2. Sesión 3.'],
          ['Solo si además pones el modo de saltar permisos', false, 'Eso quitaría protección, no la añadiría.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'Las reglas', minutos: 9,
      recuerda: { h: 'permisos',
        p: "Aprobaste muchas reglas con «no volver a preguntar». Según 04.1, ¿qué debería quedar permitido sin preguntar?",
        r: "Leer lo necesario. Escribir o lo que no se puede deshacer, con aprobación; lo que no hace falta, bloqueado. Lo demás se revisa y se quita." },
      titulo: 'allow, ask y deny, y cuál gana',
      pregunta: '¿Cómo se escriben los permisos y en qué orden se aplican?',
      problema: 'Entre tus 40 reglas encuentras un deny de todo datos/ y, más abajo, un allow para leer datos/trabajo/. Claude sigue sin poder leer datos/trabajo/ y no entiendes por qué.',
      idea: [
        'Los <strong>permisos</strong> deciden si Claude puede usar una herramienta: <strong>allow</strong> (sin preguntar), <strong>ask</strong> (te pregunta) y <strong>deny</strong> (nunca). Se escriben como <code>Bash(git push *)</code> o <code>Read(./.env)</code>.',
        'El orden es fijo: primero se miran las de <strong>deny</strong>, luego las de <strong>ask</strong> y luego las de <strong>allow</strong>; la primera que coincide decide, sea más o menos concreta. Por eso <strong>un allow no puede abrir una excepción dentro de un deny</strong>: hay que reescribir el deny para que no incluya lo que quieres permitir.',
      ],
      porDentro: [
        'El orden se diseña al revés de como se suele pensar: empieza por lo que <strong>nunca</strong> debe pasar (deny), sigue con lo que quieres <strong>vigilar</strong> (ask) y termina con lo <strong>seguro y repetido</strong> (allow). Así lo peligroso queda cubierto aunque te equivoques en el resto.',
        'Las reglas de Bash comparan el texto del comando. La documentación avisa de que una regla deny o ask <strong>no es una frontera de seguridad</strong> alrededor del programa: un comando escrito de otra forma, o un script, puede hacer lo mismo sin coincidir con el patrón.',
      ],
      dilo: {
        termino: 'Precedencia de denegación', en: 'deny precedence',
        define: 'Regla de evaluación por la que una denegación siempre prevalece sobre cualquier permiso que coincida con la misma acción, con independencia de lo específico que sea.',
        equipo: 'Un deny manda siempre: si quieres permitir algo dentro, hay que reescribir el deny.',
        tecnico: 'Evaluación deny → ask → allow con primera coincidencia; no existen excepciones allow dentro de un deny.',
        direccion: 'Las prohibiciones de seguridad no se pueden saltar con permisos más concretos.',
      },
      comprueba: [
        { tipo: 'detectar', p: 'Tus reglas. ¿Cuál explica que Claude no pueda leer datos/trabajo/?',
          lineas: [
            'allow: Bash(python pruebas/cuadrar.py)',
            'deny: Read(./datos/**)',
            'allow: Read(./datos/trabajo/**)',
            'ask: Bash(git push *)',
          ],
          fallo: 1,
          porque: 'El deny de todo datos/ se evalúa antes y gana: el allow posterior no abre una excepción.',
          arreglo: 'Cambiar el deny a Read(./datos/originales/**) y dejar el allow de datos/trabajo/.' },
      ],
      llevate: 'deny → ask → allow; la primera coincidencia decide. Un allow no abre excepciones en un deny. Y las reglas de Bash no son una frontera de seguridad.',
    },
    {
      id: 's2', corto: 'Dónde se escriben', minutos: 8,
      recuerda: { h: 'sitio',
        p: "Unas reglas son del proyecto y otras solo tuyas, y llegan compañeros. Según 03.1, ¿dónde va cada una?",
        r: "Cada regla en el sitio más estrecho que le corresponde y en uno solo: lo del proyecto, compartido; lo tuyo, en tu archivo personal." },
      titulo: 'El archivo correcto para cada regla',
      pregunta: '¿Qué reglas comparto con el equipo y cuáles son mías?',
      problema: 'De tus 40 reglas, unas son del proyecto (no leer .env, preguntar antes de hacer push) y otras son tuyas (permitir el comando que abre tu editor). Dos compañeros van a usar el proyecto.',
      idea: [
        'Los permisos se escriben en varios archivos. <strong>.claude/settings.json</strong>: el del proyecto, se comparte en git con el equipo. <strong>.claude/settings.local.json</strong>: tuyo en este proyecto, no se comparte. <strong>~/.claude/settings.json</strong>: tuyo en todos los proyectos. Y los <strong>ajustes gestionados</strong>, que pone la empresa y no se pueden anular.',
        'Cuando un mismo ajuste está en varios, manda este orden: gestionados, después lo que se pase por línea de comandos, después el local del proyecto, el compartido del proyecto y por último el de usuario. Las listas de permisos, en cambio, se <strong>suman</strong> entre archivos.',
      ],
      porDentro: [
        'Los permisos también se mantienen. Pulsar «no volver a preguntar» añade reglas sin que las revises; al cabo de una semana, nadie sabe qué permite cada una. Revisa <strong>/permissions</strong> con regularidad: quita lo que sobra y sube al archivo del proyecto solo lo que debe compartir el equipo.',
      ],
      dilo: {
        termino: 'Configuración por capas', en: 'layered configuration',
        define: 'Sistema en el que los ajustes se definen en varios niveles (organización, proyecto, usuario, local) con un orden de prioridad conocido, de modo que cada regla vive en el nivel de su alcance.',
        equipo: 'Las reglas del proyecto, en el archivo compartido; las mías, en el local.',
        tecnico: 'Política de proyecto versionada en .claude/settings.json; preferencias en settings.local.json; la organización impone managed settings.',
        direccion: 'La empresa puede fijar reglas que nadie puede desactivar, y cada proyecto añade las suyas.',
      },
      comprueba: [
        { tipo: 'clasificar', p: '¿En qué archivo va cada regla?',
          cajas: ['.claude/settings.json (proyecto)', '.claude/settings.local.json (tuyo)', 'Ajustes gestionados (TI)'],
          items: [
            ['deny Read(./.env)', 0, 'Vale para todo el equipo del proyecto.'],
            ['allow del comando que abre tu editor', 1, 'Preferencia tuya.'],
            ['Prohibir en toda la empresa subir archivos a servicios externos', 2, 'Política de la organización.'],
            ['ask Bash(git push *)', 0, 'El equipo decide vigilar los push.'],
          ] },
      ],
      llevate: 'Proyecto en settings.json (compartido), lo tuyo en settings.local.json, la empresa en los gestionados. Revisa /permissions con regularidad.',
    },
    {
      id: 's3', corto: 'Sandbox', minutos: 9,
      titulo: 'Un límite del sistema, con sus huecos',
      pregunta: '¿Qué añade el sandbox a los permisos?',
      problema: 'TI te dijo «activa el sandbox y listo». Quieres entender qué protege, qué no, y qué pasa en tu portátil con Windows.',
      idea: [
        'El <strong>sandbox</strong> es otra capa: un límite que pone el sistema operativo a los comandos de terminal y a los procesos que lanzan. Por defecto pueden escribir solo en la carpeta de trabajo (y poco más) y salir a internet solo a los dominios que autorices. Funciona en <strong>macOS, Linux y WSL2</strong>; <strong>en Windows nativo los comandos se ejecutan sin sandbox</strong>.',
        'No lo cubre todo: las herramientas de archivos de Claude, los hooks y los servidores MCP locales se ejecutan <strong>fuera</strong> del sandbox; para ellos mandan los permisos. Y la documentación avisa de que <strong>no es un aislamiento completo</strong>: reduce el riesgo, no lo elimina.',
      ],
      porDentro: [
        'Con el sandbox en modo «auto-permitir», los comandos que se ejecutan dentro no preguntan. Las reglas deny siguen aplicando, y las ask que concretan el comando (como Bash(git push *)) siguen preguntando; una regla ask genérica de Bash, en cambio, deja de hacerlo.',
        'Para tu portátil de empresa con Windows, la conclusión práctica es clara: sin WSL2, tu protección real son los <strong>permisos deny</strong>, los <strong>hooks</strong> y trabajar con <strong>copias seudonimizadas</strong>. Si algún día usas Claude Code dentro de WSL2, el sandbox se suma a esas capas.',
      ],
      dilo: {
        termino: 'Sandbox', en: 'sandbox',
        define: 'Entorno restringido por el sistema operativo en el que se ejecutan procesos con acceso limitado a archivos y red, de modo que un comando no pueda afectar a lo que queda fuera de sus límites.',
        equipo: 'En Windows no tenemos sandbox: nos protegen los permisos, los hooks y trabajar con copias.',
        tecnico: 'Sandbox de SO para Bash y sus procesos en macOS/Linux/WSL2; no cubre file tools, hooks ni MCP locales; complementa, no sustituye, a las reglas deny.',
        direccion: 'Tenemos varias capas de protección; el aislamiento del sistema solo está disponible en algunos equipos.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Trabajas en tu portátil Windows sin WSL2. ¿Qué te protege de que un comando lea el .env?',
          o: [
            ['El sandbox, si lo activas', false, 'En Windows nativo los comandos se ejecutan sin sandbox.'],
            ['El permiso deny sobre .env, un hook si hace falta y no tener secretos reales en el proyecto', true, 'Son las capas que sí funcionan en Windows nativo.'],
            ['Nada: en Windows no se puede proteger', false, 'Los permisos y los hooks funcionan igual en Windows.'],
          ] },
      ],
      llevate: 'El sandbox limita comandos (macOS, Linux, WSL2; no Windows nativo) y no cubre herramientas de archivos, hooks ni MCP. No es un aislamiento completo: suma a los permisos, no los sustituye.',
    },
  ],

  taller: {
    intro: 'Primero, un settings.local.json desordenado para limpiar. Después, la política de tu proyecto.',
    comprueba: [
      { tipo: 'mejorar', p: 'Convierte estas reglas acumuladas en una política de proyecto para compartir.',
        original: 'allow: Bash(*)\nallow: Read(**)\nallow: Bash(code .)\nallow: Bash(git push *)\ndeny: Read(./datos/**)',
        modelo: '.claude/settings.json (proyecto, compartido):\n  deny: Read(./.env), Read(./.env.*), Bash(rm -rf *), Bash(git push --force *), Edit(./datos/originales/**)\n  ask: Bash(git commit *), Bash(git push *), Bash(pip install *)\n  allow: Bash(python pruebas/cuadrar.py), Bash(git status), Bash(git diff *)\n.claude/settings.local.json (solo tuyo):\n  allow: Bash(code .)',
        mira: [
          'Desaparecen Bash(*) y Read(**): permitían todo.',
          'El push pasa de allow a ask.',
          'El deny se ciñe a lo que no debe tocarse (originales y secretos), no a toda la carpeta de datos.',
          'Lo personal va al archivo local.',
        ] },
    ],
  },

  practica: [
    ['Audita tus permisos', 'Abre .claude/settings.json y settings.local.json de un proyecto: clasifica cada regla en «mantener», «mover» o «quitar».', 10],
    ['Escribe la política mínima', 'Con la plantilla, define deny, ask y allow para un proyecto con datos de RR. HH.', 10],
    ['Comprueba el orden', 'Añade un allow concreto dentro de un deny amplio en un proyecto de prueba y comprueba que gana el deny.', 5],
  ],
  entregable: {
    titulo: 'La política de permisos de un proyecto compartido',
    enunciado: 'Para un proyecto de Claude Code con datos de RR. HH. que vayas a compartir con más personas, escribe la política de permisos y explica qué protege cada capa en tu equipo (Windows, macOS o WSL2).',
    entrega: [
      'El .claude/settings.json con deny, ask y allow, y por qué cada regla.',
      'Qué va en settings.local.json y qué esperarías de los ajustes gestionados de tu empresa.',
      'Qué capas te protegen en tu equipo (permisos, hooks, sandbox, copias) y qué hueco queda.',
    ],
    rubrica: [
      ['Orden', 'Solo allow.', 'deny para lo inaceptable, ask para lo delicado, allow para lo seguro.', 'Y ningún allow intenta abrir una excepción dentro de un deny.'],
      ['Archivos', 'Todo en un archivo.', 'Equipo en settings.json; lo personal en local.', 'Y una fecha para revisar /permissions.'],
      ['Capas', 'Cree que una sola capa basta.', 'Sabe qué cubre cada capa en su sistema.', 'Y nombra el hueco que queda y cómo lo reduce.'],
    ],
    revisar: 'Actúa como responsable de seguridad de TI. Evalúa esta política de permisos de Claude Code con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<politica>\n[pega aquí los dos archivos de ajustes y la explicación de las capas]\n</politica>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime cómo podría un comando saltarse esta política.',
  },

  errores: [
    ['Aceptar «no volver a preguntar» a todo.', 'Revisar /permissions con regularidad.'],
    ['Intentar abrir una excepción dentro de un deny.', 'Deny gana siempre: reescribe la regla.'],
    ['Tomar las reglas de Bash como seguridad total.', 'No son una frontera: combinar con sandbox, hooks y copias.'],
    ['Suponer que hay sandbox en Windows.', 'Solo con WSL2.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Algo no debe hacerse nunca",
        "frase": "Regla deny: deny gana siempre sobre ask y allow.",
        "evita": "Creer que un allow abre una excepción dentro de un deny."
      },
      {
        "cuando": "Que nunca lea secretos",
        "frase": "deny Read(./.env) y Read(./.env.*).",
        "evita": "Claves expuestas."
      },
      {
        "cuando": "Que pregunte antes de publicar",
        "frase": "ask Bash(git push *).",
        "evita": "Publicaciones sin tu visto bueno."
      },
      {
        "cuando": "Cada cierto tiempo",
        "frase": "Revisa /permissions.",
        "evita": "Acumular «no volver a preguntar» sin darte cuenta."
      },
      {
        "cuando": "Quieres limitar de verdad los comandos",
        "frase": "Sandbox (macOS, Linux o WSL2), además de los permisos.",
        "evita": "Tomar las reglas de Bash como frontera de seguridad."
      }
    ],
    "ejemplos": [
      [
        "deny Read(./datos/**)\nallow Read(./datos/trabajo/**)   ← para abrir una excepción",
        "deny Read(./datos/originales/**)\n(y datos/trabajo queda permitido porque no está en el deny)",
        "deny gana siempre: la excepción se hace reescribiendo el deny."
      ],
      [
        "Las reglas en mi settings.local.json para que valgan para todo el equipo.",
        "Las reglas del proyecto en .claude/settings.json (compartido); las tuyas en settings.local.json; las de empresa, en los ajustes gestionados.",
        "el archivo correcto para cada regla."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "Tienes deny Read(./datos/**) y allow Read(./datos/trabajo/**). ¿Puede leer datos/trabajo/?",
        "o": [
          [
            "Sí, el allow es más concreto",
            false,
            "No funciona así."
          ],
          [
            "No: el deny gana siempre",
            true,
            "deny → ask → allow."
          ],
          [
            "Depende del modo",
            false,
            "El deny se aplica en todos los modos."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "Trabajas en Windows sin WSL2. ¿Tienes sandbox?",
        "o": [
          [
            "Sí",
            false,
            "El sandbox funciona en macOS, Linux y WSL2."
          ],
          [
            "No: solo con WSL2",
            true,
            "En Windows nativo no está disponible."
          ],
          [
            "Solo con permisos deny",
            false,
            "Los permisos no son el sandbox."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea de esta política no es buena idea. ¿Cuál?",
        "lineas": [
          "deny Read(./.env)",
          "ask Bash(git push *)",
          "allow Bash(*) para no tener interrupciones",
          "allow Bash(npm test)"
        ],
        "fallo": 2,
        "porque": "Permite cualquier comando sin preguntar.",
        "arreglo": "«allow solo del comando concreto de pruebas.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Permisos y sandbox",
    "puntos": [
      "deny → ask → allow, y deny gana siempre: un allow no abre excepciones dentro de un deny.",
      "Cada regla en su archivo: proyecto (compartido), personal (local) o empresa (gestionados). Revisa /permissions.",
      "Las reglas de Bash no son una frontera: suma sandbox, hooks y copias."
    ],
    "plantilla": "Política de permisos para un proyecto de RR. HH."
  },
  esencial: {
    resumen: [
      'allow, ask, deny con la sintaxis Herramienta(especificador). Orden: deny → ask → allow; la primera coincidencia decide.',
      'Archivos: gestionados > línea de comandos > local > proyecto > usuario; las listas de permisos se suman.',
      'Las reglas de Bash comparan texto: no son una frontera de seguridad.',
      'Sandbox: límite del sistema para comandos (macOS, Linux, WSL2; no Windows nativo); no cubre herramientas de archivos, hooks ni MCP.',
    ],
    tabla: { titulo: 'Qué regla usar', cab: ['Si quieres…', 'Usa'], filas: [
      ['Que nunca lea secretos', 'deny Read(./.env) y Read(./.env.*).'],
      ['Que pregunte antes de publicar', 'ask Bash(git push *).'],
      ['Menos interrupciones con las pruebas', 'allow del comando concreto de pruebas.'],
      ['Limitar de verdad qué tocan los comandos', 'Sandbox (macOS, Linux o WSL2).'],
      ['Imponer reglas a toda la empresa', 'Ajustes gestionados (los configura TI).'],
      ['Reglas más finas que un patrón', 'Hook PreToolUse (lección 06.11).'],
    ] },
    plantillas: [
      { tipo: 'Plantilla', nombre: 'Política de permisos para un proyecto de RR. HH.', uso: '.claude/settings.json',
        texto: '{\n  "permissions": {\n    "allow": [\n      "Bash(python pruebas/cuadrar.py)",\n      "Bash(git status)",\n      "Bash(git diff *)"\n    ],\n    "ask": [\n      "Bash(git commit *)",\n      "Bash(git push *)",\n      "Bash(pip install *)"\n    ],\n    "deny": [\n      "Read(./.env)",\n      "Read(./.env.*)",\n      "Edit(./datos/originales/**)",\n      "Bash(rm -rf *)",\n      "Bash(git push --force *)"\n    ]\n  }\n}' },
      { tipo: 'Esquema de prompt', donde: 'agente', secundaria: true, nombre: 'Revisar permisos con Claude', uso: 'Revisión periódica.',
        texto: 'Lee .claude/settings.json y .claude/settings.local.json.\nPara cada regla dime: qué permite o bloquea, si es demasiado amplia, si algún allow intenta abrir una excepción dentro de un deny y si debería estar en el otro archivo.\nPropón la versión mínima. No cambies nada sin que lo apruebe.' },
    ],
  },
  repaso: [
    ['¿En qué orden se evalúan las reglas?', 'Deny, después ask y después allow; la primera que coincide decide.'],
    ['¿Puede un allow concreto abrir una excepción en un deny amplio?', 'No: el deny gana siempre; hay que reescribirlo.'],
    ['¿Qué diferencia hay entre permisos y sandbox?', 'Los permisos deciden si una herramienta se usa; el sandbox limita lo que un comando en ejecución puede tocar.'],
    ['¿Funciona el sandbox en Windows nativo?', 'No: los comandos se ejecutan sin sandbox; hay que usar WSL2.'],
  ],
  masAlla: [
    ['Activarlo', 'Con /sandbox (pestañas de modo, excepciones y configuración) o en los ajustes. Los dominios permitidos empiezan vacíos: hay que autorizar cada uno, y uno amplio puede abrir una vía de salida de datos.'],
    ['Lo gestionado manda', 'Si tu empresa configura ajustes gestionados, ningún archivo del proyecto ni tuyo puede anularlos. Pregunta a TI si existen antes de diseñar tu política.'],
  ],
  glosario: [
    ['allow / ask / deny', 'Listas de reglas para permitir sin preguntar, preguntar o prohibir.'],
    ['Sandbox', 'Límite del sistema operativo que restringe qué archivos y qué red usan los comandos.'],
    ['Ajustes gestionados', 'Configuración que impone la organización y no se puede anular.'],
    ['Precedencia de denegación', 'Una denegación prevalece siempre sobre cualquier permiso.'],
  ],
  fuentes: [
    ['Claude Code · Permissions', 'https://code.claude.com/docs/en/permissions'],
    ['Claude Code · Settings', 'https://code.claude.com/docs/en/settings'],
    ['Claude Code · Sandboxing', 'https://code.claude.com/docs/en/sandboxing'],
  ],
};
