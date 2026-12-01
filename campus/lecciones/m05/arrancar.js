// Lección 05.1 · Arrancar un proyecto — formato v7 (docs/plan-v7.md, 2026-11-27).
// Encargo que recorre la lección: la encuesta de clima, una carpeta con 14 Excel sueltos que vas a trabajar seis semanas con Claude Code.
// Fuentes verificadas el 2026-11-27: Claude Code · Best practices (/init y recortar; Read(./.env) no frena un script que abre el archivo)
// y Claude Code · Memory (ubicaciones de CLAUDE.md; CLAUDE.local.md se añade a mano al .gitignore; menos de 200 líneas).
window.LECCIONES_V5['05-01'] = {
  id: '05-01', modulo: '05', orden: 1, formato: 7,
  titulo: 'Arrancar un proyecto',
  subtitulo: 'Quince minutos de preparación que ahorran semanas: carpetas, CLAUDE.md, git y permisos desde el primer día',
  minutos: 26, minPractica: 25, dominios: ['D2'],
  aprender: [
    ['Montar el esqueleto', 'Carpetas con un papel claro: originales que no se tocan, trabajo, salidas y pruebas.'],
    ['Escribir el primer CLAUDE.md', 'Generarlo con /init y recortarlo a lo que Claude no puede deducir.'],
    ['Proteger desde el día uno', 'Git como punto de vuelta, secretos fuera y permisos que bloquean lo peligroso.'],
  ],

  apertura: {
    encargo: [
      'Dirección quiere el informe de la <strong>encuesta de clima</strong> por áreas y centros, con comparación frente al año pasado y los comentarios abiertos resumidos. Vas a trabajarlo con <strong>Claude Code</strong> durante unas seis semanas.',
      'Abres la carpeta Escritorio/encuesta-clima y encuentras <strong>14 Excel sueltos</strong> (resultados_v2.xlsx, resultados_final_BUENO.xlsx…), la exportación de plantilla del sistema de RR. HH., un script de Python que dejó una compañera y un archivo de texto con la contraseña de la herramienta de encuestas. Tienes ganas de escribir «analiza esto» y empezar.',
    ],
    preguntas: [
      { tipo: 'elegir', diferida: true, p: 'Antes de pedir el primer análisis, ¿qué es lo más urgente?',
        o: [
          ['Pedirle a Claude que lea todos los Excel y decida cuál es el bueno', false, 'Claude elegirá uno con criterio propio, y en la siguiente sesión quizá otro. Primero hay que fijar qué es original y qué no.'],
          ['Separar los originales en una carpeta que no se toca, sacar la contraseña a un sitio protegido y guardar un primer punto de vuelta con git', true, 'Es lo que no tiene arreglo si sale mal: un original sobrescrito o una contraseña en el repositorio. Las sesiones 1 y 3 lo explican.'],
          ['Escribir un CLAUDE.md muy completo que describa los 14 archivos', false, 'Describir archivos que Claude puede leer alarga el CLAUDE.md sin ayudar. Lo verás en la sesión 2.'],
        ] },
    ],
  },

  sesiones: [
    {
      id: 's1', corto: 'El esqueleto', minutos: 9,
      titulo: 'Cada archivo, con un papel',
      pregunta: '¿Por qué ordenar las carpetas antes de pedir nada?',
      problema: 'En tu carpeta conviven los datos tal como llegaron, copias retocadas a mano, resultados de un año anterior y el script. Si Claude trabaja ahí, no sabrá qué puede modificar y qué no.',
      idea: [
        'Claude trabaja mucho mejor en un proyecto que ya sabe dónde va cada cosa. Si ese orden no existe, lo improvisa en cada sesión, y cada sesión lo improvisa distinto: hoy toma resultados_v2 como fuente, mañana resultados_final_BUENO.',
        'El orden mínimo tiene cuatro zonas: <strong>originales</strong> (los datos tal como llegaron, en solo lectura), <strong>trabajo</strong> (copias con las que opera Claude), <strong>salidas</strong> (lo que se genera) y <strong>pruebas</strong> (lo que comprueba que las cifras cuadran). A esta estructura inicial se le llama el <strong>esqueleto</strong> del proyecto.',
      ],
      visual: { tipo: 'tarjetas', numeros: false, titulo: 'Las cuatro zonas del esqueleto', items: [
        ['datos/originales', 'Tal como llegaron. Nadie los modifica.', 'La exportación de la encuesta y la del sistema de RR. HH.'],
        ['datos/trabajo', 'Copias limpias con las que opera Claude.', 'Resultados unidos a plantilla, sin nombres'],
        ['salidas', 'Lo que se genera y se puede volver a generar.', 'El informe y los gráficos'],
        ['pruebas', 'Lo que demuestra que las cifras cuadran.', 'Total de respuestas = total de la exportación'],
      ] },
      porDentro: [
        'Un agente como Claude Code lee y escribe archivos con las mismas herramientas en toda la carpeta. Si el original y la copia están juntos y se llaman parecido, nada le impide «limpiar» el original. Separarlos, y marcar los originales como de solo lectura, convierte una buena costumbre en una barrera física.',
        'Hay un segundo motivo: la <strong>reproducibilidad</strong>. Si los originales están intactos y todo lo demás se genera a partir de ellos, cualquiera puede borrar salidas y trabajo y obtener el mismo informe. Es lo que permite responder a dirección cuando pregunta «¿de dónde sale este 62 %?».',
      ],
      dilo: {
        termino: 'Reproducibilidad', en: 'reproducibility',
        define: 'Propiedad de un análisis que, partiendo de los mismos datos originales y siguiendo los mismos pasos, da siempre el mismo resultado, sea quien sea quien lo ejecute.',
        equipo: 'Los originales no se tocan: todo lo demás se puede volver a generar desde ellos.',
        tecnico: 'Separamos datos de entrada inmutables de los artefactos derivados; cualquier salida se regenera desde la fuente.',
        direccion: 'Cada cifra del informe se puede rehacer desde los datos de origen; si hay una duda, la comprobamos en minutos.',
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
      ],
      llevate: 'Originales en solo lectura, trabajo con copias, salidas que se regeneran y pruebas que demuestran. Así el análisis es reproducible.',
    },
    {
      id: 's2', corto: 'El CLAUDE.md', minutos: 9,
      recuerda: { h: 'fuente',
        p: "El CLAUDE.md generado describe cada carpeta, pero no dice cómo se calcula el indicador clave. Según 01.1, ¿qué es lo que Claude no puede deducir?",
        r: "Lo de tu empresa: definiciones, convenciones y trampas. Lo que no le das, lo supone. Eso es justo lo que tiene que decir un CLAUDE.md." },
      titulo: 'Un CLAUDE.md corto: lo que Claude no puede deducir',
      pregunta: '¿Qué escribo en las instrucciones permanentes del proyecto?',
      problema: 'Ejecutas /init y Claude genera un CLAUDE.md de 140 líneas que describe cada carpeta y cada Excel. Parece muy completo. Pero no dice lo único que importa: que «favorable» en tu empresa es la suma de las respuestas 4 y 5.',
      idea: [
        '<strong>CLAUDE.md</strong> es el archivo de instrucciones que Claude Code lee al empezar cada sesión en la carpeta. Lo que pongas ahí se carga siempre, así que cada línea compite por su atención con las demás.',
        'La guía de Claude Code propone generarlo con <strong>/init</strong> y después, sobre todo, <strong>quitar líneas</strong>. Para cada una, dos preguntas: ¿podría encontrar esto leyendo el proyecto?, ¿iría a mirarlo? Si las dos respuestas son sí, sobra. Lo que queda son tres tipos de cosas: <strong>comandos</strong> (cómo se ejecuta y se prueba), <strong>convenciones</strong> con su porqué y <strong>trampas</strong> que no se ven leyendo los archivos.',
      ],
      porDentro: [
        'La documentación de memoria de Claude Code recomienda que cada CLAUDE.md tenga <strong>menos de 200 líneas</strong>: los archivos largos ocupan más contexto y reducen el cumplimiento. Es la misma mecánica que viste en la lección 01.3: cuanto más texto compite, menos peso tiene cada instrucción.',
        'Hay varios niveles de CLAUDE.md que se suman: el de la organización (lo gestiona la empresa), el tuyo de usuario (~/.claude/CLAUDE.md, para todos tus proyectos), el del proyecto (se comparte en git) y CLAUDE.local.md (tus preferencias en este proyecto; la documentación indica que lo añadas tú al .gitignore para que no se suba).',
      ],
      ejemplo: { tipo: 'antesDespues', items: [
        ['## Estructura\n- datos/ contiene los datos\n- resultados_v2.xlsx: resultados de la encuesta\n- script.py: script de análisis\n[… 130 líneas más describiendo archivos …]',
         '## Comandos\n- Preparar datos: python src/preparar.py\n- Comprobar cifras: python pruebas/cuadrar.py\n## Convenciones\n- Favorable = respuestas 4 y 5 de 5, porque es la definición del comité.\n- No mostrar grupos de menos de 5 respuestas, para proteger el anonimato.\n## Trampas\n- La exportación trae el centro como código (C01…); la tabla de centros está en datos/originales/centros.csv.',
         'desaparece lo que Claude ve leyendo la carpeta y quedan la definición, la regla de anonimato y la trampa del código de centro, que no podría deducir.'],
      ] },
      dilo: {
        termino: 'Instrucciones persistentes', en: 'persistent instructions',
        define: 'Indicaciones que se cargan automáticamente al inicio de cada sesión de trabajo (en Claude Code, los archivos CLAUDE.md) y que por eso deben ser pocas, estables y no deducibles del propio proyecto.',
        equipo: 'En CLAUDE.md solo va lo que Claude no puede adivinar leyendo la carpeta: cómo se ejecuta, nuestras definiciones y las trampas.',
        tecnico: 'Mantenemos el CLAUDE.md por debajo de 200 líneas y lo podamos con un criterio: si es descubrible leyendo el repositorio, no va.',
        direccion: 'Las reglas del análisis (definiciones del comité, anonimato) están escritas en el proyecto y se aplican en cada sesión.',
      },
      comprueba: [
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
      llevate: '/init para empezar y después recortar: comandos, convenciones con su porqué y trampas. Menos de 200 líneas.',
    },
    {
      id: 's3', corto: 'Proteger', minutos: 8,
      recuerda: { h: 'datos',
        p: "En la carpeta hay una contraseña y datos de cada persona. Según 02.6, ¿qué datos debería tener a mano el agente?",
        r: "Solo los que la tarea necesita, sobre una copia seudonimizada o agregada. Los secretos, fuera de su alcance: esta sesión enseña cómo." },
      titulo: 'Git, secretos fuera y permisos',
      pregunta: '¿Qué protejo el primer día, antes de que algo salga mal?',
      problema: 'En la carpeta hay un contrasena.txt con el acceso a la herramienta de encuestas y datos con área, centro y antigüedad de cada persona. Y todavía no hay ningún punto al que volver si Claude estropea algo.',
      idea: [
        'Tres protecciones desde el primer día. <strong>Git</strong>: cada commit es una fotografía del proyecto a la que puedes volver; el primero se hace antes de la primera tarea. <strong>Secretos fuera</strong>: las claves y contraseñas van en un archivo .env que el .gitignore deja fuera del repositorio, igual que los datos personales.',
        'Y <strong>permisos</strong>: en .claude/settings.json se escribe qué no puede hacer Claude (leer .env, borrar en masa) y qué debe preguntarte antes (un commit, un push). A diferencia de una línea en CLAUDE.md, un permiso no depende de que el modelo se acuerde: lo aplica el sistema.',
      ],
      porDentro: [
        'Los permisos comparan acciones concretas. La guía de Claude Code lo explica con su propio ejemplo: una regla que prohíbe Read(./.env) frena que Claude lea el archivo, pero no un script que lo abra por su cuenta. Para lo crítico, la misma guía propone sumar el <strong>sandbox</strong>, que aísla los comandos que se ejecutan.',
        'Por eso las capas se combinan: el .gitignore evita que el secreto viaje al repositorio, el permiso evita que Claude lo lea y el sandbox limita lo que puede hacer un programa. Ninguna sola es suficiente; juntas, un error deja de ser un desastre.',
      ],
      dilo: {
        termino: 'Defensa en profundidad', en: 'defense in depth',
        define: 'Estrategia de seguridad que superpone varias barreras independientes, de modo que si una falla, otra sigue protegiendo.',
        equipo: 'No confiamos en una sola protección: la contraseña está fuera de git, Claude tiene prohibido leerla y lo peligroso pide confirmación.',
        tecnico: 'Combinamos .gitignore, reglas deny en settings.json y sandbox; cada capa cubre un fallo distinto.',
        direccion: 'Los datos y accesos del proyecto tienen varias protecciones desde el primer día, no solo buena voluntad.',
      },
      comprueba: [
        { tipo: 'elegir', p: 'Has puesto un permiso que prohíbe a Claude leer .env. ¿Está ya protegida la contraseña?',
          o: [
            ['Sí: con el permiso, nada puede leer .env', false, 'El permiso frena la acción de leer de Claude, no a un programa que abra el archivo por su cuenta.'],
            ['En parte: frena que Claude lo lea, pero conviene también dejarlo fuera de git y, para lo crítico, usar el sandbox', true, 'Defensa en profundidad: cada capa cubre un fallo distinto.'],
            ['No sirve de nada: hay que poner la contraseña en CLAUDE.md con un aviso', false, 'Al revés: CLAUDE.md se comparte en git y lo lee el modelo. Es el peor sitio para un secreto.'],
          ] },
      ],
      llevate: 'Primer commit antes de la primera tarea, secretos en .env fuera de git y permisos que bloquean lo peligroso. Varias capas, no una.',
    },
  ],

  taller: {
    intro: 'Primero, un CLAUDE.md generado para recortar. Después, el esqueleto de un proyecto tuyo.',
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
    ],
  },

  practica: [
    ['Monta el esqueleto de un proyecto real', 'Elige un informe que repites y crea su estructura con la plantilla. Mueve los archivos sueltos a su sitio.', 15],
    ['Genera y recorta tu CLAUDE.md', 'Con /init en Claude Code (o a mano). Quita todo lo que Claude pueda deducir. Apunta cuántas líneas quedan.', 5],
    ['Pon los permisos', 'Copia el settings.json mínimo y prueba a pedir que lea .env: debe negarse.', 5],
  ],
  entregable: {
    titulo: 'El esqueleto de tu proyecto',
    enunciado: 'Elige un análisis que vayas a trabajar durante semanas (la encuesta de clima, el informe de plantilla, el plan de formación) y arráncalo bien en Claude Code, con datos ficticios que imiten tus exportaciones del sistema de RR. HH.',
    entrega: [
      'El árbol de carpetas, con originales, trabajo, salidas y pruebas.',
      'Tu CLAUDE.md recortado y cuántas líneas tenía antes de recortarlo.',
      'El .gitignore, el settings.json y la prueba de que Claude no puede leer .env.',
    ],
    rubrica: [
      ['Esqueleto', 'Archivos mezclados en una carpeta.', 'Cuatro zonas con papel claro.', 'Y originales en solo lectura, con una prueba que cuadra las cifras.'],
      ['CLAUDE.md', 'Generado sin recortar o describe carpetas.', 'Comandos, convenciones y trampas.', 'Y cada convención lleva su porqué.'],
      ['Protección', 'Sin git o con secretos en el proyecto.', 'Primer commit, .env fuera y permisos de denegación.', 'Y explica qué capa cubre qué fallo.'],
    ],
    revisar: 'Actúa como tech lead que revisa el arranque de un proyecto de análisis con datos de RR. HH. Evalúalo con esta rúbrica:\n\n<rubrica>\n{rubrica}\n</rubrica>\n\n<arranque>\n[pega aquí el árbol de carpetas, el CLAUDE.md, el .gitignore y el settings.json]\n</arranque>\n\nPara cada criterio: nivel (insuficiente, competente o experto), una cita que lo justifique y una mejora concreta.\nAl final, dime qué es lo primero que podría salir mal en este proyecto y qué lo evitaría.',
  },

  errores: [
    ['Empezar a pedir sin estructura.', 'Quince minutos de esqueleto antes de la primera tarea.'],
    ['Originales mezclados con el trabajo.', 'datos/originales en solo lectura y copias en datos/trabajo.'],
    ['Un CLAUDE.md generado y sin recortar.', 'Comandos, convenciones y trampas; menos de 200 líneas.'],
    ['Claves en el código o en CLAUDE.md.', 'En .env, fuera de git y con lectura prohibida.'],
  ],
  // Lo clave en 2 minutos y chuleta del botón «Antes de un prompt» (2026-11-29)
  clave: {
    "frases": [
      {
        "cuando": "Antes de la primera tarea",
        "frase": "Quince minutos de esqueleto: datos/originales, datos/trabajo, salidas y pruebas.",
        "evita": "Un proyecto en el que nada se puede reproducir."
      },
      {
        "cuando": "Tus datos de origen",
        "frase": "En datos/originales, en solo lectura; Claude trabaja con copias.",
        "evita": "Perder o estropear el original."
      },
      {
        "cuando": "Escribes el CLAUDE.md",
        "frase": "Solo lo que Claude no puede deducir: comandos, convenciones con su porqué y trampas. Menos de 200 líneas.",
        "evita": "Un archivo largo que nadie lee."
      },
      {
        "cuando": "Tienes claves o contraseñas",
        "frase": "En .env, fuera de git y con lectura prohibida.",
        "evita": "Secretos en el código o en el repositorio."
      },
      {
        "cuando": "Empiezas el trabajo",
        "frase": "Primer commit antes de la primera tarea.",
        "evita": "No tener un punto al que volver."
      }
    ],
    "ejemplos": [
      [
        "Todo en una carpeta: los originales, los cálculos y los informes mezclados.",
        "datos/originales (solo lectura) · datos/trabajo (copias) · salidas (se regeneran) · pruebas (demuestran que las cifras cuadran).",
        "cada archivo con su papel: el análisis se puede repetir."
      ],
      [
        "CLAUDE.md generado con /init y sin tocar (400 líneas).",
        "CLAUDE.md recortado: cómo se ejecuta, convenciones con su porqué y trampas del proyecto. Menos de 200 líneas.",
        "solo lo que Claude no puede deducir por sí mismo."
      ]
    ],
    "rapidos": [
      {
        "tipo": "elegir",
        "p": "¿Dónde van las claves de acceso a un servicio?",
        "o": [
          [
            "En el CLAUDE.md, para que las tenga a mano",
            false,
            "Quedarían en el repositorio."
          ],
          [
            "En .env, fuera de git y con lectura prohibida",
            true,
            "Varias capas: fuera del repositorio y bloqueadas."
          ],
          [
            "En el código",
            false,
            "Es el sitio más peligroso."
          ]
        ]
      },
      {
        "tipo": "elegir",
        "p": "¿Qué va en el CLAUDE.md?",
        "o": [
          [
            "Todo lo que sabes del proyecto",
            false,
            "Se vuelve largo y nadie lo lee."
          ],
          [
            "Lo que Claude no puede deducir: comandos, convenciones y trampas",
            true,
            "Corto y útil."
          ],
          [
            "Tus preferencias personales",
            false,
            "Esas van en CLAUDE.local.md."
          ]
        ]
      },
      {
        "tipo": "detectar",
        "p": "Una línea del plan de arranque es un error. ¿Cuál?",
        "lineas": [
          "Crear datos/originales en solo lectura.",
          "Hacer el primer commit antes de la primera tarea.",
          "Pedir a Claude que limpie directamente los archivos originales.",
          "Poner .env en el .gitignore."
        ],
        "fallo": 2,
        "porque": "Los originales no se tocan: si algo sale mal, no hay vuelta atrás.",
        "arreglo": "«Trabaja con copias en datos/trabajo.»"
      }
    ]
  },
  chuleta: {
    "titulo": "Arrancar un proyecto",
    "puntos": [
      "Originales en solo lectura, trabajo con copias, salidas que se regeneran y pruebas que demuestran.",
      "CLAUDE.md corto: comandos, convenciones con su porqué y trampas.",
      "Primer commit antes de empezar; secretos en .env fuera de git; permisos que bloquean lo peligroso."
    ],
    "plantilla": "Crear el esqueleto de un proyecto"
  },
  esencial: {
    resumen: [
      'Cuatro piezas de arranque: carpetas con papel claro, CLAUDE.md corto, git y permisos.',
      'Originales en solo lectura y separados; Claude trabaja con copias. Así el análisis es reproducible.',
      'CLAUDE.md con /init y recortado: comandos, convenciones y trampas que Claude no puede deducir.',
      'Defensa en profundidad: secretos en .env fuera de git, permisos que prohíben leerlos y sandbox para lo crítico.',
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
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Crear el esqueleto de un proyecto', uso: 'Primer mensaje en Claude Code para un proyecto nuevo.',
        texto: 'Vamos a arrancar el proyecto [nombre]: [objetivo en una frase].\nCrea esta estructura: CLAUDE.md, SPEC.md, progreso.md, datos/originales, datos/trabajo, salidas, pruebas y .claude/settings.json.\nCrea un .gitignore que deje fuera .env, datos/, salidas/ y CLAUDE.local.md.\nInicia git y haz el primer commit «Esqueleto del proyecto».\nNo toques nada fuera de esta carpeta. Al terminar, enséñame el árbol de carpetas.' },
      { tipo: 'Plantilla', secundaria: true, nombre: '.gitignore para proyectos con datos', uso: 'Para que ni secretos ni datos personales lleguen al repositorio.',
        texto: '# Secretos: nunca al repositorio\n.env\n.env.*\n\n# Datos personales y exportaciones\ndatos/\n\n# Lo que se genera\nsalidas/\n\n# Preferencias personales\nCLAUDE.local.md\n.claude/settings.local.json' },
      { tipo: 'Plantilla', secundaria: true, nombre: 'settings.json mínimo (permisos)', uso: 'Permisos de proyecto en .claude/settings.json.',
        texto: '{\n  "permissions": {\n    "ask": [\n      "Bash(git commit *)",\n      "Bash(git push *)"\n    ],\n    "deny": [\n      "Bash(rm -rf *)",\n      "Bash(git push --force *)",\n      "Read(./.env)",\n      "Read(./.env.*)"\n    ]\n  }\n}' },
    ],
  },
  repaso: [
    ['¿Por qué separar datos/originales de datos/trabajo?', 'Para que los originales no se modifiquen nunca: Claude trabaja con copias y siempre puedes regenerar todo desde la fuente.'],
    ['¿Qué criterio usas para recortar un CLAUDE.md?', 'Si Claude podría encontrarlo leyendo el proyecto y lo iría a mirar, sobra. Quedan comandos, convenciones y trampas.'],
    ['¿Qué diferencia hay entre CLAUDE.md y CLAUDE.local.md?', 'CLAUDE.md son las reglas del proyecto y se comparten en git; CLAUDE.local.md son tus preferencias y lo añades al .gitignore.'],
    ['¿Basta un permiso que prohíbe leer .env?', 'No del todo: frena a Claude, no a un script. Se combina con .gitignore y, para lo crítico, sandbox.'],
  ],
  masAlla: [
    ['Los permisos de proyecto son del equipo', 'El archivo .claude/settings.json se sube al repositorio y aplica a todas las personas del proyecto; tus ajustes personales van en .claude/settings.local.json, que no se comparte.'],
    ['Instrucciones de la organización', 'Según la documentación de memoria, una empresa puede gestionar un CLAUDE.md de organización que se carga en todos los proyectos de sus equipos. Si existe en tu portátil de empresa, tu CLAUDE.md se suma a él, no lo sustituye.'],
    ['Este mismo proyecto', 'La academia que estás usando arrancó así: CLAUDE.md, permisos que prohíben borrar en masa y leer .env, un hook que comprueba cada archivo JavaScript y git desde el primer día. Lo verás en la lección 05.A1.'],
  ],
  glosario: [
    ['Esqueleto', 'Estructura inicial de un proyecto: carpetas, archivos de instrucciones, git y permisos.'],
    ['Reproducibilidad', 'Que un análisis dé el mismo resultado partiendo de los mismos originales y pasos.'],
    ['.gitignore', 'Lista de archivos y carpetas que git no debe subir al repositorio.'],
    ['Defensa en profundidad', 'Varias barreras independientes, para que si una falla otra siga protegiendo.'],
  ],
  fuentes: [
    ['Claude Code · Best practices', 'https://code.claude.com/docs/en/best-practices'],
    ['Claude Code · How Claude remembers your project (CLAUDE.md)', 'https://code.claude.com/docs/en/memory'],
  ],
};
